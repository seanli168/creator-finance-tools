"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

const SITE_ORIGIN = "https://creatorfinancehub.com";
const SITE_HOSTS = new Set(["creatorfinancehub.com", "www.creatorfinancehub.com"]);
type CanonicalLinkProps = ComponentProps<typeof NextLink>;

function normalizeInternalHref(href: CanonicalLinkProps["href"]): CanonicalLinkProps["href"] {
  if (typeof href !== "string") {
    return href;
  }

  const isRootRelative = href.startsWith("/") && !href.startsWith("//");
  const isSiteAbsolute = /^(?:https?:)?\/\/(?:www\.)?creatorfinancehub\.com(?:[/:?#]|$)/i.test(href);

  if (!isRootRelative && !isSiteAbsolute) {
    return href;
  }

  try {
    const url = new URL(href, SITE_ORIGIN);
    if (!SITE_HOSTS.has(url.hostname.toLowerCase())) {
      return href;
    }

    const pathname = url.pathname.toLowerCase();
    const isFile = /\.[^/]+$/.test(pathname);
    const isWellKnown = pathname.startsWith("/.well-known/");
    url.protocol = "https:";
    url.hostname = "creatorfinancehub.com";
    url.port = "";
    url.pathname =
      isFile || isWellKnown || pathname === "/"
        ? pathname
        : pathname.replace(/\/+$/, "") + "/";
    const suffix = url.search + url.hash;

    return isRootRelative ? url.pathname + suffix : url.origin + url.pathname + suffix;
  } catch {
    return href;
  }
}

export default function CanonicalLink(props: CanonicalLinkProps) {
  return <NextLink {...props} href={normalizeInternalHref(props.href)} />;
}
