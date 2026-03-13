export type PrimaryTab = "my-home" | "my-work" | "my-ehs";

export interface NavItem {
  label: string;
  href: string;
}

export const primaryTabs: Array<{ id: PrimaryTab; label: string }> = [
  { id: "my-home", label: "My Home" },
  { id: "my-work", label: "My Work" },
  { id: "my-ehs", label: "My EHS" },
];

export const secondaryTabs: Record<PrimaryTab, NavItem[]> = {
  "my-home": [
    { label: "Overview", href: "/portal/my-home/overview" },
    { label: "My Approvals", href: "/portal/my-home/approvals" },
    { label: "Download Center", href: "/portal/my-home/downloads" },
  ],
  "my-work": [
    { label: "Health and Safety", href: "/portal/my-work/health-safety" },
    { label: "3D Printing", href: "/portal/my-work/3d-printing" },
    { label: "Fiori Launchpad", href: "/fiori" },
    {
      label: "Incident Mgmt Dashboard EWPL",
      href: "/portal/my-work/incident-ewpl",
    },
    {
      label: "Incident Mgmt Dashboard RP2",
      href: "/portal/my-work/incident-rp2",
    },
    {
      label: "JMS Tracker",
      href: "/portal/jms-tracker/dashboard",
    },
  ],
  "my-ehs": [
    { label: "My Workitems", href: "/portal/my-ehs/workitems" },
    { label: "IM Dashboard", href: "/portal/my-ehs/im-dashboard" },
    { label: "MoC Dashboard", href: "/portal/my-ehs/moc-dashboard" },
    { label: "HITRA Dashboard", href: "/portal/my-ehs/hitra-dashboard" },
    {
      label: "Location Maintenance",
      href: "/portal/my-ehs/location-maintenance",
    },
    {
      label: "Incident Reclassification",
      href: "/portal/my-ehs/incident-reclassification",
    },
    { label: "Internal LFI", href: "/portal/my-ehs/internal-lfi" },
  ],
};

export function getPrimaryTabFromPath(path: string): PrimaryTab {
  if (path.startsWith("/portal/my-work")) return "my-work";
  if (path.startsWith("/portal/jms-tracker")) return "my-work";
  if (path.startsWith("/portal/my-ehs")) return "my-ehs";
  return "my-home";
}
