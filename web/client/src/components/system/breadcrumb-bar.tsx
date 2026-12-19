import * as React from "react";
import Link from "next/link";
import { Container } from "./container";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function BreadcrumbBar({
  items,
  className,
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <div className={cn("border-b border-[#DCD7CA] bg-[#ECE8DD]/80 py-3.5", className)} data-no-print="true">
      <Container>
        <nav aria-label="Breadcrumb" className="font-mono text-xs">
          <ol className="flex min-w-0 flex-wrap items-center gap-2 text-[#5A607A]">
            {items.map((item, index) => {
              const isLast = index === items.length - 1;
              return (
                <React.Fragment key={`${item.label}-${index}`}>
                  {index > 0 ? <li aria-hidden="true">/</li> : null}
                  <li className={cn("truncate max-w-[28rem]", isLast && "font-medium text-[#0D122B]")}>
                    {item.href && !isLast ? (
                      <Link href={item.href} className="hover:text-[#0D122B] hover:underline">
                        {item.label}
                      </Link>
                    ) : (
                      item.label
                    )}
                  </li>
                </React.Fragment>
              );
            })}
          </ol>
        </nav>
      </Container>
    </div>
  );
}
