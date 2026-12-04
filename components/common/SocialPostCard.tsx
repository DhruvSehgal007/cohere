"use client";

import type { StaticImageData } from "next/image";
import { FaInstagram } from "react-icons/fa";
import Image from "next/image";
import LinkedinImage from "@/assets/images/homepage/linkdin-post.png";
import CohereLogo from "@/assets/images/homepage/cohere-linkdin-logo.png";
import LinkedinIcon from "@/assets/images/homepage/linkdinicon.svg";
import Likeicon from "@/assets/images/homepage/Like-icon.svg";
import arrowsocial from "@/assets/images/homepage/arrow-social.svg";

export type SocialPostCardData = {
  title: string;
  username?: string;
  avatar?: string;
  text?: string;
  likes?: number;
  image?: string | StaticImageData;
  date?: string;
  postUrl?: string;
};

type Props = {
  post: SocialPostCardData;
  platform: "linkedin" | "instagram";
  isActive: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  className?: string;
  useCohereBranding?: boolean;
};

export default function SocialPostCard({
  post, platform, isActive, isExpanded, onToggleExpand, className = "", useCohereBranding = true,
}: Props) {
  const isLongText = (post.text?.length ?? 0) > 120;
  const postUrl = /^https?:\/\//i.test(post.postUrl ?? "") ? post.postUrl : undefined;

  return (
    <div
      className={`cards relative isolate shrink-0 bg-white rounded-[16px] border border-[#ECECEC] overflow-hidden shadow-sm flex flex-col justify-between ${className}`}
    >
      <div className="p-4 md:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* HEADER */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden shrink-0 border border-[#E5E5E5] bg-gray-50">
                {post.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.avatar}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                ) : useCohereBranding ? (
                  <Image
                    src={CohereLogo}
                    alt="Cohere Compliance"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span aria-hidden="true" className="flex h-full items-center justify-center font-bold text-[#439897]">{post.title.charAt(0)}</span>
                )}
              </div>
              <div>
                <h4 className="font-avenir font-bold text-[16px] md:text-[18px] leading-tight text-[#2E262E]">
                  {post.title}
                </h4>
                <p className="font-nunito-sans text-[13px] md:text-[14px] font-normal text-[#777777] mt-0.5">
                  {post.username}
                </p>
              </div>
            </div>

            {platform === "instagram" ? (
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shrink-0 shadow-xs">
                <FaInstagram size={14} />
              </div>
            ) : (
              <Image
                src={LinkedinIcon}
                alt="LinkedIn"
                className="w-6 h-6 md:w-7 md:h-7 object-contain shrink-0"
              />
            )}
          </div>

          {/* POST TEXT WITH FIXED LENGTH + EXPAND */}
          <p
            className={`mt-4 font-nunito-sans text-[15px] md:text-[16px] font-normal leading-relaxed text-[#2E262E] transition-all duration-200 ${
              isExpanded ? "" : "line-clamp-3 min-h-[4.2rem]"
            }`}
          >
            {post.text}
          </p>

          {/* READ MORE / SHOW LESS */}
          {isLongText && (
            <button
              type="button"
              onClick={onToggleExpand}
              className="relative z-10 mt-2 text-[13px] md:text-[14px] font-semibold text-[#439897] hover:underline cursor-pointer"
            >
              {isExpanded ? "Show less" : "Read more..."}
            </button>
          )}
        </div>

        <span className="mt-4 block font-nunito-sans text-[13px] md:text-[14px] font-normal text-[#777777]">
          {post.date}
        </span>
      </div>

      {/* POST IMAGE */}
      {(post.image || useCohereBranding) && (
        <div className="w-full aspect-[4/3] overflow-hidden shrink-0 bg-gray-100 mt-auto">
          {typeof post.image === "string" && post.image.startsWith("http") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.image}
              alt={post.title}
              className={`w-full h-full object-cover object-top transition-opacity duration-500 ${
                isActive ? "opacity-100" : "opacity-85"
              }`}
            />
          ) : (
            <Image
              src={post.image || LinkedinImage}
              alt={post.title || ""}
              className={`w-full h-full object-cover object-top transition-opacity duration-500 ${
                isActive ? "opacity-100" : "opacity-85"
              }`}
            />
          )}
        </div>
      )}

      {/* FOOTER: LIKES & SHARE */}
      <div className="flex items-center justify-between border-t border-[#F2F2F2] px-6 py-3.5 bg-white">
        {/* LIKES */}
        <div className="flex items-center gap-2 text-[#3A3A3A]">
          <Image
            src={Likeicon}
            alt="Likes"
            width={20}
            height={20}
            className="h-5 w-5 shrink-0 object-contain"
          />
          <span className="font-nunito-sans text-[15px] md:text-[17px] font-normal text-[#3A3A3A]">
            {post.likes ?? <span aria-label="Reaction count unavailable">&mdash;</span>}
          </span>
        </div>

        {/* SHARE */}
        {postUrl ? (
          <a
            href={postUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${post.title || "original"} post on ${platform === "instagram" ? "Instagram" : "LinkedIn"} (opens in a new tab)`}
            className="flex items-center gap-1.5 font-nunito-sans text-[14px] md:text-[15px] font-medium text-[#3A3A3A] transition-colors hover:text-[#024948] after:absolute after:inset-0 after:cursor-pointer focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#439897]"
          >
            <span>Share</span>
            <Image
              src={arrowsocial}
              alt=""
              className="h-3.5 w-3.5 shrink-0 object-contain"
            />
          </a>
        ) : (
          <div className="flex items-center gap-1.5 font-nunito-sans text-[14px] md:text-[15px] font-medium text-[#3A3A3A]">
            <span>Share</span>
            <Image
              src={arrowsocial}
              alt=""
              className="h-3.5 w-3.5 shrink-0 object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );
}
