/**
 * An illustrated, gently animated portrait for a team member: a bust in the brand
 * colours on a navy disc, with rings that turn slowly and a coral dot in orbit.
 *
 * Deliberately not a photo. A stock face next to a real name tells a client they
 * will meet that face; an illustration makes no such promise. The look is derived
 * from the name, so each person keeps the same portrait everywhere on the site.
 * Movement stops for anyone who has asked their system for reduced motion.
 */

const NAVY = "#1E2660";
const NAVY_DEEP = "#10153a";
const CORAL = "#F85C70";
const PURPLE = "#8B3FA0";

/** Small deterministic random generator seeded from a string. */
function seeded(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/*
 * Each portrait gets its own jumper colour. Faces and hair use one stylised palette
 * for everyone, so the illustrations make no claim about what anyone looks like.
 */
const FACE = "#EADCF0";
const HAIR = "#2A1F45";
const looks = [PURPLE, CORAL, "#4B5BD6", "#2F8F83", "#D9A441"].map((top) => ({ top, skin: FACE, hair: HAIR }));

export type Hair = "crop" | "side" | "long" | "bun" | "wave";

function HairShape({ kind, fill }: { kind: Hair; fill: string }) {
  switch (kind) {
    case "crop":
      return <path d="M40 50 Q40 28 60 28 Q80 28 80 50 Q76 38 60 37 Q44 38 40 50 Z" fill={fill} />;
    case "side":
      return <path d="M39 52 Q37 27 62 27 Q83 29 81 50 Q74 36 52 40 Q44 42 39 52 Z" fill={fill} />;
    case "wave":
      return <path d="M38 50 Q38 26 60 26 Q82 26 82 50 Q78 40 72 41 Q66 34 60 40 Q54 34 48 41 Q42 40 38 50 Z" fill={fill} />;
    case "long":
      // The fall of hair behind the head is drawn before the face; this is the fringe.
      return <path d="M39 52 Q38 28 60 28 Q82 28 81 52 Q74 38 60 38 Q46 38 39 52 Z" fill={fill} />;
    case "bun":
      return (
        <>
          <circle cx="60" cy="22" r="9" fill={fill} />
          <path d="M40 50 Q40 28 60 28 Q80 28 80 50 Q76 37 60 36 Q44 37 40 50 Z" fill={fill} />
        </>
      );
  }
}

export function PersonMark({
  name,
  hair,
  index,
  size = 72,
  className,
}: {
  name: string;
  /** Optional: pick the hair shape rather than letting the name decide. */
  hair?: Hair;
  /** Position in the team list, so neighbours never share a colourway. */
  index?: number;
  size?: number;
  className?: string;
}) {
  const r = seeded(name);
  const pick = Math.floor(r() * looks.length);
  const look = looks[index === undefined ? pick : index % looks.length];
  const hairs: Hair[] = ["crop", "side", "wave", "long", "bun"];
  const kind = hair ?? hairs[Math.floor(r() * hairs.length)];
  const glowX = Math.round(20 + r() * 60);
  const glowY = Math.round(10 + r() * 40);
  const spin = Math.round(28 + r() * 20);
  const orbit = Math.round(9 + r() * 6);
  const start = Math.round(r() * 360);
  const id = `pm-${name.toLowerCase().replace(/[^a-z0-9]/g, "")}`;

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={`bmk-person-mark shrink-0 ${className ?? ""}`}
      role="img"
      aria-label={`Illustrated portrait of ${name}`}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <circle cx="60" cy="60" r="60" />
        </clipPath>
        <radialGradient id={`${id}-glow`} cx={`${glowX}%`} cy={`${glowY}%`} r="80%">
          <stop offset="0%" stopColor={look.top} stopOpacity="0.55" />
          <stop offset="100%" stopColor={NAVY} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect width="120" height="120" fill={NAVY} />
        <rect width="120" height="120" fill={`url(#${id}-glow)`} />
        <g className="bmk-pm-rings" style={{ animationDuration: `${spin}s` }}>
          {[22, 34, 46, 58].map((rad) => (
            <circle key={rad} cx="60" cy="60" r={rad} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" strokeDasharray="3 5" />
          ))}
        </g>
        {/* Shoulders, neck and head */}
        <path d="M18 124 Q20 86 60 84 Q100 86 102 124 Z" fill={look.top} />
        <path d="M18 124 Q20 86 60 84 Q100 86 102 124 Z" fill={NAVY_DEEP} opacity="0.18" />
        <rect x="53" y="68" width="14" height="18" rx="6" fill={look.skin} />
        {kind === "long" && <path d="M37 80 Q33 30 60 27 Q87 30 83 80 Z" fill={look.hair} />}
        <circle cx="40.5" cy="54" r="3.5" fill={look.skin} />
        <circle cx="79.5" cy="54" r="3.5" fill={look.skin} />
        <circle cx="60" cy="52" r="20" fill={look.skin} />
        {/* A simple, friendly face */}
        <circle cx="53" cy="53" r="1.8" fill={NAVY_DEEP} />
        <circle cx="67" cy="53" r="1.8" fill={NAVY_DEEP} />
        <path d="M54.5 60.5 Q60 65 65.5 60.5" fill="none" stroke={NAVY_DEEP} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="49" cy="59" r="2.6" fill={CORAL} opacity="0.22" />
        <circle cx="71" cy="59" r="2.6" fill={CORAL} opacity="0.22" />
        <HairShape kind={kind} fill={look.hair} />
        {/* Collar line, so the jumper reads as clothing */}
        <path d="M48 87 Q60 96 72 87" fill="none" stroke={NAVY_DEEP} strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="bmk-pm-orbit" style={{ animationDuration: `${orbit}s`, ["--pm-start" as string]: `${start}deg` }}>
        <circle cx="60" cy="5" r="4" fill={CORAL} />
      </g>
      <circle cx="60" cy="60" r="59" fill="none" stroke={CORAL} strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>
  );
}
