/**
 * Portal Configuration
 *
 * This file centralizes all branding, contact, and configurable values for the
 * KarmaDhara Enterprise Portal. To white-label or customize the portal for a
 * specific organization, update the values in this file only.
 *
 * See the README for a full customization guide.
 */

// ---------------------------------------------------------------------------
// Version
// ---------------------------------------------------------------------------

/** Current semantic version of the portal (mirrors package.json) */
export const appVersion = "1.2.0";

/** ISO date string of the most recent release */
export const buildDate = "2026-03-12";

// ---------------------------------------------------------------------------
// Company / Branding
// ---------------------------------------------------------------------------

export const companyName = "Your Company";

/** Short abbreviation shown in the logo badge (2-4 characters recommended) */
export const companyAbbreviation = "CO";

/**
 * URL of the company logo image.
 * When set, the image is displayed instead of the text abbreviation badge.
 * Leave empty string to use the text badge fallback.
 */
export const logoUrl = "";

/** Human-readable name of the portal application */
export const portalName = "KarmaDhara";

/** Sub-title shown beneath the portal name in the header */
export const portalSubtitle = "Enterprise Portal";

/** Copyright line rendered in the login page footer */
export const copyrightText = `© ${new Date().getFullYear()} Your Company. All rights reserved.`;

// ---------------------------------------------------------------------------
// Theme Colors
// ---------------------------------------------------------------------------

export const themeColors = {
  /** Primary brand color — used for headers, active tabs, links */
  primary: "#003399",
  /** Lighter accent of the primary color */
  primaryLight: "#0044CC",
  /** Color used for emergency / alert sections */
  emergency: "#CC0000",
};

// ---------------------------------------------------------------------------
// Contact Details
// ---------------------------------------------------------------------------

export const contactDetails = {
  /** Corporate security helpline (shown on the Overview page) */
  securityHelpline: "000-0000 0000",
  /** Corporate security toll-free number */
  securityTollFree: "1800 000 0000",
  /** IT / Global Service Desk contact number */
  serviceDesk: "000-0000 0000",
  /** Primary support email address */
  supportEmail: "support@company.com",
  /** Admin / portal admin email */
  adminEmail: "admin@company.com",
};

// ---------------------------------------------------------------------------
// Emergency Contacts (Shift Rotation)
// ---------------------------------------------------------------------------

export interface EmergencyContact {
  dept: string;
  morning: string;
  evening: string;
  night: string;
}

export const emergencyContacts: EmergencyContact[] = [
  {
    dept: "IT Support",
    morning: "Contact Name - 0000000000",
    evening: "Contact Name - 0000000001",
    night: "Contact Name - 0000000002",
  },
  {
    dept: "Operations",
    morning: "Contact Name - 0000000003",
    evening: "Contact Name - 0000000004",
    night: "Contact Name - 0000000005",
  },
  {
    dept: "Finance",
    morning: "Contact Name - 0000000006",
    evening: "Contact Name - 0000000007",
    night: "Contact Name - 0000000008",
  },
  {
    dept: "Logistics",
    morning: "Contact Name - 0000000009",
    evening: "Contact Name - 0000000010",
    night: "Contact Name - 0000000011",
  },
  {
    dept: "EHS",
    morning: "Contact Name - 0000000012",
    evening: "Contact Name - 0000000013",
    night: "Contact Name - 0000000014",
  },
];

// ---------------------------------------------------------------------------
// Welcome / Display Name
// ---------------------------------------------------------------------------

/**
 * Prefix shown in the header next to the logged-in user's name.
 * e.g. "Welcome, John Doe"
 */
export const welcomePrefix = "Welcome,";

/**
 * Fallback display name when no user session is found.
 */
export const defaultUserDisplayName = "User";

// ---------------------------------------------------------------------------
// Useful Links (Overview Page)
// ---------------------------------------------------------------------------

export interface UsefulLink {
  label: string;
  href: string;
}

export const usefulLinks: UsefulLink[] = [
  { label: "ESS", href: "#" },
  { label: "SAP Logon", href: "#" },
  { label: "Analytics Launchpad", href: "#" },
  { label: "Service Catalog", href: "#" },
  { label: "Company Intranet", href: "#" },
  { label: "IT Service Desk", href: "#" },
  { label: "Mass Circular", href: "#" },
];

// ---------------------------------------------------------------------------
// Demo / Development Credentials
// Replace or remove these in a production deployment.
// ---------------------------------------------------------------------------

export const demoCredentials = {
  username: "admin",
  password: "demo123",
  displayName: "Admin User",
};
