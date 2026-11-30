import Link from "next/link";
import type { LinkValue } from "@/sanity/lib/utils";
import { linkResolver } from "@/sanity/lib/utils";

interface ResolvedLinkProps {
  children: React.ReactNode;
  className?: string;
  link?: LinkValue | null;
}

export default function ResolvedLink({
  link,
  children,
  className,
}: ResolvedLinkProps) {
  // resolveLink() is used to determine the type of link and return the appropriate URL.
  const resolvedLink = linkResolver(link);

  if (typeof resolvedLink === "string") {
    return (
      <Link
        className={className}
        href={resolvedLink}
        rel={link?.openInNewTab ? "noopener noreferrer" : undefined}
        target={link?.openInNewTab ? "_blank" : undefined}
      >
        {children}
      </Link>
    );
  }
  return <>{children}</>;
}
