"use client";

import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

import SocialPostCard from "@/components/common/SocialPostCard";
import LinkedinImage from "@/assets/images/homepage/linkdin-post.png";

// same post data, one set per platform — swap in real Instagram content/images
// once you have them; for now Instagram reuses the same post text/image as a placeholder
const linkedinPosts = [
  {
    id: 1,
    title: "Cohere Compliance",
    username: "@coherecompliance",
    text: "Training, audits, and advisory built around your teams—so respect, safety, and accountability become everyday defaults.",
    likes: 550,
    image: LinkedinImage,
    date: "10:30 AM May 21, 2024",
  },
  {
    id: 2,
    title: "Cohere Compliance",
    username: "@coherecompliance",
    text: "Training, audits, and advisory built around your teams—so respect, safety, and accountability become everyday defaults.",
    likes: 412,
    image: LinkedinImage,
    date: "10:30 AM May 21, 2024",
  },
  {
    id: 3,
    title: "Cohere Compliance",
    username: "@coherecompliance",
    text: "Training, audits, and advisory built around your teams—so respect, safety, and accountability become everyday defaults.",
    likes: 389,
    image: LinkedinImage,
    date: "10:30 AM May 21, 2024",
  },
  {
    id: 4,
    title: "Cohere Compliance",
    username: "@coherecompliance",
    text: "Training, audits, and advisory built around your teams—so respect, safety, and accountability become everyday defaults.",
    likes: 601,
    image: LinkedinImage,
    date: "10:30 AM May 21, 2024",
  },
];

const instagramPosts = [
  {
    id: 1,
    title: "Cohere Compliance",
    username: "@coherecompliance",
    text: "Training, audits, and advisory built around your teams—so respect, safety, and accountability become everyday defaults.",
    likes: 720,
    image: LinkedinImage,
    date: "10:30 AM May 21, 2024",
  },
  {
    id: 2,
    title: "Cohere Compliance",
    username: "@coherecompliance",
    text: "Training, audits, and advisory built around your teams—so respect, safety, and accountability become everyday defaults.",
    likes: 498,
    image: LinkedinImage,
    date: "10:30 AM May 21, 2024",
  },
  {
    id: 3,
    title: "Cohere Compliance",
    username: "@coherecompliance",
    text: "Training, audits, and advisory built around your teams—so respect, safety, and accountability become everyday defaults.",
    likes: 355,
    image: LinkedinImage,
    date: "10:30 AM May 21, 2024",
  },
  {
    id: 4,
    title: "Cohere Compliance",
    username: "@coherecompliance",
    text: "Training, audits, and advisory built around your teams—so respect, safety, and accountability become everyday defaults.",
    likes: 512,
    image: LinkedinImage,
    date: "10:30 AM May 21, 2024",
  },
];

const GAP = 24;
const REPEATS = 9;
const TRANSITION_MS = 700;
const AUTO_MS = 4000;

export default function SocialFeedSection() {
  const [platform, setPlatform] = useState<"linkedin" | "instagram">("linkedin");

  // --- DYNAMIC DATA FETCHING WITH FALLBACK ---
  const [dynamicPosts, setDynamicPosts] = useState<{
    linkedin: any[];
    instagram: any[];
  }>({ linkedin: [], instagram: [] });
  const [expandedIds, setExpandedIds] = useState<Record<string | number, boolean>>({});

  const toggleExpand = (id: string | number) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    let isMounted = true;
    async function fetchSocialPosts() {
      try {
        const res = await fetch("/api/social-feed");
        const data = await res.json();
        if (
          isMounted &&
          data.success &&
          Array.isArray(data.posts) &&
          data.posts.length > 0
        ) {
          const li: any[] = [];
          const ig: any[] = [];

          data.posts.forEach((p: any, idx: number) => {
            const urnMatch = p.postUrl?.match(/urn:li:(share|activity|ugcPost):\d+/i);
            const actMatch = p.postUrl?.match(/activity-?(\d+)/i);
            const detectedEmbed =
              p.embedUrl ||
              (urnMatch
                ? `https://www.linkedin.com/embed/feed/update/${urnMatch[0]}`
                : actMatch
                ? `https://www.linkedin.com/embed/feed/update/urn:li:activity:${actMatch[1]}`
                : "");

            const formatted = {
              id: p.postId || idx + 1,
              platform: p.platform || "linkedin",
              title: p.title || (p.platform === "instagram" ? "Cohere Compliance" : "Cohere Compliance"),
              username: p.username || "@coherecompliance",
              avatar: p.avatar || "",
              text: p.text,
              likes: p.likes || 0,
              image: p.image || LinkedinImage,
              date: p.date,
              postUrl: p.postUrl,
              embedUrl: detectedEmbed,
            };

            if (p.platform === "instagram") {
              ig.push(formatted);
            } else {
              li.push(formatted);
            }
          });

          setDynamicPosts({ linkedin: li, instagram: ig });
        }
      } catch (err) {
        console.error("Failed to load dynamic social posts:", err);
      }
    }

    fetchSocialPosts();
    return () => {
      isMounted = false;
    };
  }, []);

  const fallbackPosts = platform === "instagram" ? instagramPosts : linkedinPosts;
  const currentPlatformPosts = dynamicPosts[platform];
  const posts =
    currentPlatformPosts && currentPlatformPosts.length > 0
      ? currentPlatformPosts
      : fallbackPosts;
  const N = posts.length;
  const START = Math.floor(REPEATS / 2) * N;
  const loop = Array.from({ length: REPEATS }, () => posts).flat();

  const [position, setPosition] = useState(START);
  const positionRef = useRef(position);
  const trackRef = useRef<HTMLDivElement>(null);
  const resetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepRef = useRef(0); // measured card width + gap, updates per breakpoint

  const measureStep = () => {
    const track = trackRef.current;
    if (!track || !track.children[0]) return;
    const cardEl = track.children[0] as HTMLElement;
    stepRef.current = cardEl.getBoundingClientRect().width + GAP;
  };

  const applyTransform = (pos: number, animate: boolean) => {
    const el = trackRef.current;
    if (!el) return;
    const offset = (pos - 1) * stepRef.current;
    el.style.transition = animate
      ? `transform ${TRANSITION_MS}ms ease`
      : "none";
    el.style.transform = `translate3d(${-offset}px,0,0)`;
  };

  const goTo = (nextPosition: number) => {
    setPosition(nextPosition);
    applyTransform(nextPosition, true);

    if (resetTimeout.current) clearTimeout(resetTimeout.current);
    resetTimeout.current = setTimeout(() => {
      setPosition((p) => {
        if (Math.abs(p - START) < N) return p;
        const safe = START + (((p - START) % N) + N) % N;
        applyTransform(safe, false);
        return safe;
      });
    }, TRANSITION_MS + 20);
  };

  useEffect(() => {
    positionRef.current = position;
  }, [position]);

  // reset the slider whenever the platform is switched, and (re)measure
  // the card width — content differs slightly per platform/breakpoint
  useEffect(() => {
    const newStart = Math.floor(REPEATS / 2) * N;
    setPosition(newStart);
    measureStep();
    applyTransform(newStart, false);

    const onResize = () => {
      measureStep();
      applyTransform(positionRef.current, false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform, N]);

  useEffect(() => {
    const id = setInterval(() => {
      goTo(positionRef.current + 1);
    }, AUTO_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform, N]);

  const activeIndex = (((position - START) % N) + N) % N;

  return (
    <section className="w-full bg-white pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom  px-4 sm:px-6">
        {/* Header */}
        












<div className="mb-10">
  <div className="flex flex-col gap-6 md:gap-10 md:flex-row md:items-end md:justify-between">

    {/* LEFT CONTENT */}
    <div className="w-full md:w-1/2">

      {/* LABEL */}
      <div className="inline-flex items-center bg-[#439897] px-3 py-1.5 rounded-tr-[8px] rounded-br-[8px]">
        <span className="font-avenir text-[12px] sm:text-[14px] uppercase tracking-[0.2px] text-white">
          SOCIAL FEED
        </span>
      </div>

      {/* HEADING */}
      <h2
        className="
          mt-3
          w-full
          font-avenir
          font-extrabold
          leading-[1.15]
          text-[#101C1C]
          md:mt-4
          lg:max-w-[600px]
          text-[32px]
          sm:text-[36px]
          md:text-[40px]
        "
      >
        Follow Our Social Feed
      </h2>
    </div>

    {/* RIGHT CONTENT */}
    <div className="flex w-full flex-col items-start gap-4 md:w-auto md:items-end">

      {/* DESCRIPTION - FIRST ON MOBILE */}
      <p
        className="
          order-1
          md:order-2
          w-full
          max-w-[524px]
          font-nunito-sans
          font-normal
          text-[16px]
          sm:text-[18px]
          md:text-[20px]
          leading-[1.5]
          text-[#2E262E]
          text-left
          md:text-right
        "
      >
        Stay updated with the latest insights, tips, and company
        updates. Connect with us on our social channels.
      </p>

      {/* PLATFORM TOGGLE BUTTONS - LINKEDIN & INSTAGRAM */}
      <div className="order-2 md:order-1 flex gap-3">
        <button
          type="button"
          onClick={() => setPlatform("linkedin")}
          aria-label="LinkedIn feed"
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            platform === "linkedin"
              ? "bg-[#439897] text-white shadow-md scale-105"
              : "bg-[#F3F3F3] text-[#737373] hover:bg-[#EBEBEB] hover:text-[#0A66C2]"
          }`}
        >
          <FaLinkedinIn size={18} />
        </button>
        <button
          type="button"
          onClick={() => setPlatform("instagram")}
          aria-label="Instagram feed"
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            platform === "instagram"
              ? "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-md scale-105"
              : "bg-[#F3F3F3] text-[#737373] hover:bg-[#EBEBEB] hover:text-[#ee2a7b]"
          }`}
        >
          <FaInstagram size={18} />
        </button>
      </div>
    </div>
  </div>
</div>

































        {/* Slider */}
        <div className="relative overflow-hidden w-full">
          <div ref={trackRef} className="flex gap-6 items-stretch">
            {loop.map((post, i) => {
              const isActive = i % N === activeIndex;
              const isExpanded = Boolean(expandedIds[post.id]);

              return (
                <SocialPostCard
                  key={`${platform}-${i}`}
                  post={post}
                  platform={platform}
                  isActive={isActive}
                  isExpanded={isExpanded}
                  onToggleExpand={() => toggleExpand(post.id)}
                  className="w-full min-[600px]:w-[calc(50%-12px)] min-[1024px]:w-[calc((100%-48px)/3)]"
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
