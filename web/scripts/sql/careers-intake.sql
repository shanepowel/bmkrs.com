-- Apply as a migration before enabling the site submission form.
create table if not exists careers_rate_windows (
  bucket text primary key,
  hits integer not null check (hits >= 1),
  expires_at timestamptz not null,
  submission_key text
);

create index if not exists careers_rate_windows_expiry
  on careers_rate_windows (expires_at);

create or replace function careers_reserve_submission(ip_key text, email_key text, request_key text)
returns boolean language plpgsql as $$
declare
  hour_bucket bigint := floor(extract(epoch from now()) / 3600)::bigint;
  day_bucket bigint := floor(extract(epoch from now()) / 86400)::bigint;
  consumed integer;
begin
  -- Limit by network address before claiming the recipient slot. Capped
  -- UPSERTs are atomic, including across concurrent serverless invocations.
  insert into careers_rate_windows (bucket, hits, expires_at)
    values ('ip:' || ip_key || ':' || hour_bucket, 1, to_timestamp((hour_bucket + 1) * 3600))
    on conflict (bucket) do update set hits = careers_rate_windows.hits + 1
      where careers_rate_windows.hits < 5
    returning hits into consumed;
  if consumed is null then
    return false;
  end if;

  insert into careers_rate_windows (bucket, hits, expires_at, submission_key)
    values ('email:' || email_key || ':' || day_bucket, 1, to_timestamp((day_bucket + 1) * 86400), request_key)
    -- Same payload and request ID can retry with identical Resend idempotency keys.
    on conflict (bucket) do update set hits = careers_rate_windows.hits
      where careers_rate_windows.submission_key = excluded.submission_key
    returning hits into consumed;
  return consumed is not null;
end;
$$;

-- Schedule this housekeeping SQL on the same approved database:
-- delete from careers_rate_windows where expires_at < now() - interval '1 day';
