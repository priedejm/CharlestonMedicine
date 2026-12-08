/**
 * Every swappable image / video on the site.
 *
 * !! KEEP IN SYNC with public/api/_slots.php - the server only accepts uploads
 * !! for slot ids listed there (that list is the security allow-list).
 *
 * Types:
 *   single - one image; an upload replaces the bundled original
 *   list   - a gallery of photos and/or videos; client can add, delete, hide originals and reorder
 *   video  - background video clips (mp4 or webm); uploads are added and play one after another
 *
 * Images that belong to a text record (team member photos, IV menu photos) are
 * NOT slots - they live in the content itself as "static:<key>" or an
 * "/uploads/content/..." URL. STATIC_IMAGES below maps those keys.
 */
import type { SlotDef } from "@/cms/types";

import wordmark from "@/assets/thumbnail_Logo 1 from Lea.svg";
import whiteGlove from "@/assets/whiteGloves.png";
import homeTeam from "@/assets/hero-team.jpg";
import homeVideoWebm from "@/assets/waterAndCityAerial-web.webm";
import homeVideoMp4 from "@/assets/waterAndCityAerial-web.mp4";
import conciergeVideoWebm from "@/assets/citySkyline-web.webm";
import conciergeVideoMp4 from "@/assets/citySkyline-web.mp4";
import physicalVideoWebm from "@/assets/MarinaAndWater-web.webm";
import physicalVideoMp4 from "@/assets/MarinaAndWater-web.mp4";
import practitionerPatient from "@/assets/PractionerWithPatient.png";
import drExamRoom from "@/assets/DRinExamRoom.jpg";
import clinicalTeam from "@/assets/ClinicalTeam.jpg";
import staffGroup from "@/assets/teamgroup3.jpg";
import bhHero from "@/assets/BehavioralHealthHero.jpg";
import bhBoardroom from "@/assets/boardroom.jpg";
import bhBullets from "@/assets/BehavioralHealthBulletPoints.jpg";
import womens from "@/assets/WomensHealth.jpg";
import ivVideoWebm from "@/assets/iv.webm";
import ivVideoMp4 from "@/assets/iv.mp4";
import nad1 from "@/assets/nad-1.jpg";
import nad3 from "@/assets/nad-3.jpg";
import nad5 from "@/assets/nad-5.jpg";
import ownerBg from "@/assets/ownerBackground.jpg";
import groupMain from "@/assets/TeamGroup (2).jpg";
import group1 from "@/assets/teamGroup.jpg";
import group3 from "@/assets/teamgroup3.jpg";
import group4 from "@/assets/teamgroup4.jpg";
import group5 from "@/assets/teramgroup5.jpg";

import ivMenu1 from "@/assets/iv-menu-1.jpg";
import ivMenu2 from "@/assets/iv-menu-2.jpg";
import ivMenu3 from "@/assets/iv-menu-3.jpg";
import ivMenu4 from "@/assets/iv-menu-4.jpg";
import ivMenu5 from "@/assets/iv-menu-5.jpg";
import ivMenu6 from "@/assets/iv-menu-6.jpg";
import rodney from "@/assets/Rodney.png";
import sarah from "@/assets/Sarah.jpg";
import caroline from "@/assets/Caroline.jpg";
import katie from "@/assets/Katie.jpg";
import emma from "@/assets/Emma.jpg";
import marion from "@/assets/Marion.jpg";
import emmie from "@/assets/Emmie.png";

/** Bundled images referenced from content as "static:<key>". */
export const STATIC_IMAGES: Record<string, string> = {
  ivMenu1,
  ivMenu2,
  ivMenu3,
  ivMenu4,
  ivMenu5,
  ivMenu6,
  rodney,
  sarah,
  caroline,
  katie,
  emma,
  marion,
  emmie,
};

const PHOTO_HINT = "JPG, PNG or WebP. Landscape photos around 1600px wide work best.";
const VIDEO_HINT = "MP4 or WebM, muted. Add as many clips as you like: they play one after another in this order, then start over. Keep each clip short (10-30s) and under ~40MB so it loads fast.";

export const MEDIA_SLOTS = {
  // Site-wide
  "site-logo": {
    group: "Site-wide",
    type: "single",
    label: "Logo",
    hint: "Used in the header, footer and White Glove banner. A transparent PNG works best (SVG uploads aren't allowed).",
    fallback: wordmark,
  },
  "white-glove": {
    group: "Site-wide",
    type: "single",
    label: "White Glove Service banner photo",
    hint: PHOTO_HINT,
    settings: "site.photos.whiteGlove",
    fallback: whiteGlove,
  },

  // Home
  "home-hero-video": {
    group: "Home",
    type: "video",
    label: "Top-of-page background video",
    hint: VIDEO_HINT,
    fallback: { webm: homeVideoWebm, mp4: homeVideoMp4 },
  },
  "home-team-photo": {
    group: "Home",
    type: "single",
    label: "\"Meet the Team\" photo",
    hint: PHOTO_HINT,
    settings: "home.photos.team",
    fallback: homeTeam,
  },

  // Concierge
  "concierge-hero-video": {
    group: "Concierge Medicine",
    type: "video",
    label: "Top-of-page background video",
    hint: VIDEO_HINT,
    fallback: { webm: conciergeVideoWebm, mp4: conciergeVideoMp4 },
  },

  // Physical health
  "physical-hero-video": {
    group: "Physical Health",
    type: "video",
    label: "Top-of-page background video",
    hint: VIDEO_HINT,
    fallback: { webm: physicalVideoWebm, mp4: physicalVideoMp4 },
  },
  "physical-photo-1": {
    group: "Physical Health",
    type: "single",
    label: "Photo beside the intro text",
    hint: PHOTO_HINT,
    settings: "physical.photos.intro",
    fallback: practitionerPatient,
  },
  "physical-photo-2": {
    group: "Physical Health",
    type: "single",
    label: "Bottom photo - left (large)",
    hint: PHOTO_HINT,
    settings: "physical.photos.examRoom",
    fallback: drExamRoom,
  },
  "physical-photo-3": {
    group: "Physical Health",
    type: "single",
    label: "Bottom photo - right top",
    hint: PHOTO_HINT,
    settings: "physical.photos.clinicalTeam",
    fallback: clinicalTeam,
  },
  "physical-photo-4": {
    group: "Physical Health",
    type: "single",
    label: "Bottom photo - right bottom",
    hint: PHOTO_HINT,
    settings: "physical.photos.staff",
    fallback: staffGroup,
  },

  // Behavioral health
  "bh-photo-1": {
    group: "Behavioral Health",
    type: "single",
    label: "Top photo (beside the intro)",
    hint: PHOTO_HINT,
    settings: "behavioral.photos.intro",
    fallback: bhHero,
  },
  "bh-photo-2": {
    group: "Behavioral Health",
    type: "single",
    label: "Conditions - first photo",
    hint: PHOTO_HINT,
    settings: "behavioral.photos.boardroom",
    fallback: bhBoardroom,
  },
  "bh-photo-3": {
    group: "Behavioral Health",
    type: "single",
    label: "Conditions - second photo",
    hint: PHOTO_HINT,
    settings: "behavioral.photos.team",
    fallback: bhBullets,
  },

  // Women's health
  "womens-photo": {
    group: "Women's Health",
    type: "single",
    label: "Arched portrait photo",
    hint: "Portrait (taller than wide) photos work best.",
    settings: "womens.photos.portrait",
    fallback: womens,
  },

  // IV
  "iv-hero-video": {
    group: "IV Drip Services",
    type: "video",
    label: "Top-of-page background video",
    hint: VIDEO_HINT,
    fallback: { webm: ivVideoWebm, mp4: ivVideoMp4 },
  },
  "nad-photos": {
    group: "IV Drip Services",
    type: "list",
    label: "NAD+ photo row",
    hint: "Shown three across. Photos or short MP4/WebM videos (videos play muted on a loop). Landscape (3:2) works best. The IV menu photos (and their color) are edited with each drip under IV Drip Services -> IV drip menu.",
    settings: "iv.photos.nad",
    fallback: [
      { key: "nad1", url: nad1 },
      { key: "nad3", url: nad3 },
      { key: "nad5", url: nad5 },
    ],
  },

  // Team
  "team-group": {
    group: "The Team",
    type: "list",
    label: "Group photo slideshow",
    hint: "Photos or videos, shown one at a time in this order: photos stay 5 seconds, videos play to the end. Team member portraits (and their color) are edited with each person under The Team -> Team members.",
    settings: "team.photos.group",
    fallback: [
      { key: "groupMain", url: groupMain },
      { key: "group3", url: group3 },
      { key: "group5", url: group5 },
      { key: "group1", url: group1 },
      { key: "group4", url: group4 },
    ],
  },
  "team-owner-bg": {
    group: "The Team",
    type: "single",
    label: "Background behind the owner's portrait",
    hint: "Shows behind any team member marked \"Show owner background\".",
    settings: "team.photos.ownerBg",
    fallback: ownerBg,
  },
} satisfies Record<string, SlotDef>;

export type MediaSlotId = keyof typeof MEDIA_SLOTS;
