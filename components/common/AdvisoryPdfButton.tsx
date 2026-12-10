"use client";

import { useState, type ReactNode } from "react";

type Props = {
  url: string;
  title: string;
  className: string;
  children: ReactNode;
};

export default function AdvisoryPdfButton({ url, title, className, children }: Props) {
  const [blocked, setBlocked] = useState(false);

  function openPdf() {
    const tab = window.open("about:blank", "_blank");
    if (!tab) {
      setBlocked(true);
      return;
    }

    setBlocked(false);
    tab.opener = null;
    const doc = tab.document;
    doc.title = title;
    doc.body.style.margin = "0";

    const viewer = doc.createElement("iframe");
    viewer.title = title;
    viewer.src = new URL(url, window.location.origin).href;
    viewer.style.cssText = "display:block;width:100%;height:100vh;border:0";
    doc.body.replaceChildren(viewer);
  }

  return (
    <div>
      <button type="button" onClick={openPdf} className={className}>
        {children}
      </button>
      {blocked && <p role="alert" className="mt-2 text-sm text-red-700">Allow new tabs for this site, then select the PDF again.</p>}
    </div>
  );
}
