"use client";

import type { ReactNode } from "react";
import { resourceFileUrl } from "@/utils/advisories";

type Props = {
  resourceId: string;
  fileId: string;
  filename: string;
  className: string;
  children: ReactNode;
};

export default function ResourceDownloadButton({ resourceId, fileId, filename, className, children }: Props) {
  function downloadPdf() {
    const link = document.createElement("a");
    link.href = resourceFileUrl(resourceId, fileId);
    link.download = filename;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
  }

  return <button type="button" className={className} onClick={downloadPdf}>{children}</button>;
}
