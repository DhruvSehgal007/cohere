"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./sidebar";
import Topbar from "./topbar";
import styles from "../dashboard.module.css";

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { drawer.current?.close(); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) drawer.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <div className={`${styles.dashboard} min-h-screen bg-[#F7F9F8]`}>
      <div className="hidden lg:block"><Sidebar /></div>
      <dialog
        ref={drawer}
        id="dashboard-navigation"
        aria-label="Dashboard navigation"
        onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[280px] max-w-[calc(100%-3rem)] border-0 p-0 backdrop:bg-black/40"
      >
        <Sidebar mobile onClose={() => drawer.current?.close()} />
      </dialog>
      <Topbar menuOpen={open} onMenuClick={() => { drawer.current?.showModal(); setOpen(true); }} />
      <main className={`${styles.content} min-h-screen min-w-0 pt-[72px] lg:ml-[260px] lg:pt-[82px]`}>
        {children}
      </main>
    </div>
  );
}
