import { createFileRoute } from "@tanstack/react-router";
import { AdminApp, type AdminConfig } from "@/cms/admin/AdminApp";
import { resolveImage } from "@/cms/SiteData";
import { DEFAULTS } from "@/content/defaults";
import { MEDIA_SLOTS } from "@/content/media";
import { LABELS } from "@/content/labels";

const CONFIG: AdminConfig = {
  siteName: "Charleston Medicine",
  defaults: DEFAULTS as unknown as Record<string, unknown>,
  labels: LABELS,
  slots: MEDIA_SLOTS,
  resolveImage,
  accent: "var(--color-blue)",
  heroSlot: "home-team-photo",
};

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Site Admin | Charleston Medicine" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: () => <AdminApp config={CONFIG} />,
});
