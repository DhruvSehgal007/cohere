export function getLinkedInPost(value: string | undefined) {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !["www.linkedin.com", "linkedin.com", "lnkd.in"].includes(url.hostname)) {
      return null;
    }

    const urn = /urn:li:(?:activity|share|ugcPost):\d+/i.exec(
      url.searchParams.get("highlightedUpdateUrn") ?? decodeURIComponent(url.pathname)
    )?.[0];
    const permalink = /-(activity|share|ugcPost)-(\d+)(?:-|\/|$)/i.exec(url.pathname);
    const postId = urn ?? (permalink ? `urn:li:${permalink[1]}:${permalink[2]}` : undefined);
    if (!postId && url.hostname !== "lnkd.in" && !url.pathname.startsWith("/posts/")) return null;

    return {
      href: url.href,
      embed: postId ? `https://www.linkedin.com/embed/feed/update/${postId}` : undefined,
    };
  } catch {
    return null;
  }
}

export const defaultExpertisePost = {
  href: "https://lnkd.in/p/dcYgG-q8",
  embed: "https://www.linkedin.com/embed/feed/update/urn:li:activity:7495371057818841088",
};

