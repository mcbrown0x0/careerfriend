import type { AnchorHTMLAttributes } from "react";

/**
 * A normal link that opens in a new tab when it points off-site
 * (e.g. a booking page) and stays put for anchors and mailto: links.
 */
export function SmartLink({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const external = /^https?:\/\//i.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
