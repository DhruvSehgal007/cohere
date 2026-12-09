"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  CalendarDays,
  LayoutDashboard,
  MessageSquareQuote,
  BriefcaseBusiness,
  Users,
  Building2,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  BarChart3,
  HelpCircle,
  Share2,
  Mail,
} from "lucide-react";

import cohereLogo from "@/assets/images/logos/cohere-logo.png";

const menuItems = [
  { label: "Enquiries", href: "/dashboard/enquiries", icon: Mail },
  { label: "Newsletter mails", href: "/dashboard/newsletter", icon: Mail },
  { label: "Events", href: "/dashboard/events", icon: CalendarDays },
  { label: "Blogs", href: "/dashboard/blogs", icon: FileText },
  { label: "Advisory", href: "/dashboard/advisories", icon: FileText },
  { label: "Programmes", href: "/dashboard/programmes", icon: CalendarDays },
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  // --- ADDED FOR SOCIAL FEED MANAGEMENT ---
  {
    label: "Social Feed",
    href: "/dashboard/social-feed",
    icon: Share2,
  },
  // --- END ADDED ---
  {
    label: "Testimonials",
    href: "/dashboard/testimonials",
    icon: MessageSquareQuote,
  },
  {
    label: "Services",
    href: "/dashboard/services",
    icon: BriefcaseBusiness,
  },
  {
    label: "Our Team",
    href: "/dashboard/team",
    icon: Users,
  },
  {
    label: "Clients",
    href: "/dashboard/clients",
    icon: Building2,
  },
  {
    label: "Case Study",
    href: "/dashboard/case-studies",
    icon: FileText,
  },
  {
  label: "Stats",
  href: "/dashboard/stats",
  icon: BarChart3,
},
{
  label: "FAQs",
  href: "/dashboard/faqs",
  icon: HelpCircle,
},
];
const handleLogout = async () => {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    window.location.href = "/login";
  }
};
export default function Sidebar({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className={`flex flex-col border-r border-[#439897] bg-white ${mobile ? "h-full w-full" : "fixed left-0 top-0 z-50 h-screen w-[260px]"}`}>
      {/* Logo */}
      <div className="flex h-[82px] items-center border-b border-[#439897] px-7">
        <div>
          <Image
            src={cohereLogo}
            alt="Cohere Consultants"
            width={145}
            height={60}
            className="h-auto w-[125px] object-contain"
            priority
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-7">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-[#0d1e1e]">
          Overview
        </p>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            if (item.href === "/dashboard/events") {
              return (
                <div key={item.href}>
                  <Link href={item.href} onClick={onClose} className={`flex h-[46px] items-center gap-3 rounded-[10px] px-3 text-[16px] font-medium ${isActive ? "bg-[#439897] text-white" : "text-[#0d1e1e] hover:bg-[#439897]/10"}`}>
                    <Icon size={18} /><span>Events</span>
                  </Link>
                  <div className="ml-5 mt-1 space-y-1 border-l border-[#439897]/25 pl-3">
                    {[
                      { label: "All Events", href: "/dashboard/events" },
                      { label: "Add Event", href: "/dashboard/events/add" },
                    ].map(child => (
                      <Link key={child.href} href={child.href} onClick={onClose} aria-current={pathname === child.href ? "page" : undefined} className={`block rounded-lg px-3 py-2 text-[14px] ${pathname === child.href ? "bg-[#439897]/15 font-semibold text-[#367f7e]" : "text-[#0d1e1e] hover:bg-[#439897]/10"}`}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`group flex h-[46px] items-center gap-3 rounded-[10px] px-3 text-[16px] font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#439897] text-[#ffffff]"
                    : "text-[#0d1e1e] hover:bg-[#439897]/10 hover:text-[#0d1e1e]"
                }`}
              >
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  className={`transition-colors ${
                    isActive
                      ? "text-[#ffffff]"
                      : "text-[#0d1e1e]"
                  }`}
                />

                <span>{item.label}</span>

                {isActive && (
                  <span className="ml-auto h-[6px] w-[6px] rounded-full bg-[#ffffff]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Settings */}
        <div className="mt-8">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-[#0d1e1e]">
            System
          </p>

          <Link
            href="/dashboard/settings"
            onClick={onClose}
            className={`group flex h-[46px] items-center gap-3 rounded-[10px] px-3 text-[14px] font-medium transition-all duration-200 ${
              pathname.startsWith("/dashboard/settings")
                ? "bg-[#439897] text-[#ffffff]"
                : "text-[#0d1e1e] hover:bg-[#439897]/10 hover:text-[#0d1e1e]"
            }`}
          >
            <Settings
              size={18}
              strokeWidth={1.8}
              className={
                pathname.startsWith("/dashboard/settings")
                  ? "text-[#ffffff]"
                  : "text-[#0d1e1e]"
              }
            />

            <span>Settings</span>
          </Link>
        </div>
      </div>

      {/* Bottom User Area */}
      <div className="border-t border-[#439897] p-4">
        <div className="mb-3 flex items-center gap-3 rounded-[10px] bg-[#439897]/10 p-3">
          <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#439897] text-[13px] font-semibold text-white">
            A
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-[#0d1e1e]">
              Admin
            </p>

            <p className="truncate text-[11px] text-[#0d1e1e]">
              Administrator
            </p>
          </div>

          <ChevronLeft
            size={16}
            className="rotate-180 text-[#0d1e1e]"
          />
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex h-[42px] w-full items-center gap-3 rounded-[9px] px-3 text-[13px] font-medium text-[#0d1e1e] transition-colors hover:bg-[#439897]/10 hover:text-[#0d1e1e]"
        >
          <LogOut size={17} strokeWidth={1.8} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
