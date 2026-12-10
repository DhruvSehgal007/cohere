export const documentSections = {
  advisories: { heading: "Advisory", label: "Advisory", plural: "Advisories", source: "Source", publicPath: "/advisories" },
  resources: { heading: "Resources", label: "Resource", plural: "Resources", source: "Copyright", publicPath: "/resources/downloadable" },
  judgments: { heading: "Judgments", label: "Judgment", plural: "Judgments", source: "Court and citation", publicPath: "/judgments" },
} as const;

export type DocumentSection = keyof typeof documentSections;

export function documentFileUrl(section: DocumentSection, id: string, file: string) {
  return `/api/${section}/${id}/${file}`;
}
