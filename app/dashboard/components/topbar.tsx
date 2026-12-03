"use client";

import {
  Bell,
  Search,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Topbar({ onMenuClick, menuOpen }: { onMenuClick: () => void; menuOpen: boolean }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 h-[72px] border-b border-[#439897] bg-white lg:left-[260px] lg:h-[82px]">
      <div className="flex h-full items-center justify-between gap-2 px-3 sm:px-6 xl:px-8">
        
        {/* Left Side */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          {/* Mobile Menu */}
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="dashboard-navigation"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#0d1e1e] hover:bg-[#439897]/10 lg:hidden"
          >
            <Menu size={20} />
          </button>

          <div>
            <p className="hidden text-[12px] font-medium text-[#0d1e1e] sm:block">
              Content Management
            </p>

            <h2 className="mt-[2px] text-[18px] font-semibold text-[#0d1e1e]">
              Dashboard
            </h2>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3 xl:gap-5">
          
          {/* Search */}
          <div className="relative hidden xl:block">
            <Search
              size={17}
              strokeWidth={1.8}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0d1e1e]"
            />

            <input
              type="text"
              placeholder="Search..."
              className="h-[40px] w-[230px] rounded-[9px] border border-[#439897] bg-white pl-10 pr-4 text-[13px] text-[#0d1e1e] outline-none transition-all placeholder:text-[#0d1e1e] focus:border-[#439897] focus:bg-white"
            />
          </div>

          {/* Notification */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-[40px] w-[40px] items-center justify-center rounded-[9px] text-[#0d1e1e] transition-colors hover:bg-[#439897]/10 hover:text-[#439897]"
          >
            <Bell size={19} strokeWidth={1.8} />

            {/* Notification Dot */}
            <span className="absolute right-[9px] top-[8px] h-[6px] w-[6px] rounded-full bg-[#439897]" />
          </button>

          {/* Divider */}
          <div className="h-[34px] w-px bg-[#439897]" />

          {/* Profile */}
          <button
            type="button"
            aria-label="Administrator profile"
            className="flex items-center gap-3 rounded-[9px] px-2 py-1.5 transition-colors hover:bg-[#439897]/10"
          >
            <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#439897] text-[13px] font-semibold text-white">
              A
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-[13px] font-semibold leading-tight text-[#0d1e1e]">
                Admin
              </p>

              <p className="mt-[3px] text-[11px] text-[#0d1e1e]">
                Administrator
              </p>
            </div>

            <ChevronDown
              size={16}
              strokeWidth={1.8}
              className="text-[#0d1e1e]"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
