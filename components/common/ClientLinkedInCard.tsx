"use client";

import { useEffect, useState } from "react";
import SocialPostCard, { type SocialPostCardData } from "@/components/common/SocialPostCard";
import { defaultExpertisePost } from "@/utils/linkedinExpertise";

export default function ClientLinkedInCard() {
  const [post, setPost] = useState<SocialPostCardData | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function loadPost() {
      let link = defaultExpertisePost;
      try {
        const response = await fetch("/api/social-feed/expertise", { cache: "no-store", signal: controller.signal });
        if (response.ok) link = await response.json();
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Unable to load Experts LinkedIn post:", error);
      }

      const base = { title: "LinkedIn post", postUrl: link.href };
      if (controller.signal.aborted) return;
      setPost(base);

      try {
        const response = await fetch("/api/social-feed/fetch-preview", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: link.embed || link.href }),
          signal: controller.signal,
        });
        if (!response.ok) return;

        const { data } = await response.json();
        if (data?.fetched && !controller.signal.aborted) {
          setPost({ ...data, title: data.title || base.title, postUrl: link.href });
        }
      } catch (error) {
        if (!controller.signal.aborted) console.error("Unable to load LinkedIn post preview:", error);
      }
    }

    void loadPost();
    return () => controller.abort();
  }, []);

  return (
    <SocialPostCard
      post={post ?? { title: "LinkedIn post" }}
      platform="linkedin"
      isActive
      isExpanded={expanded}
      onToggleExpand={() => setExpanded((previous) => !previous)}
      useCohereBranding={false}
    />
  );
}
