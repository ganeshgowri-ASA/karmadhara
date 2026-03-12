# Changelog

All notable changes to KarmaDhara Enterprise Portal are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.2.0] - 2026-03-12 *(Upcoming — PR #3)*

### Added
- Version tracking and semantic versioning (`CHANGELOG.md`, `package.json` version field)
- Version display in portal footer (visible on every page)
- `/portal/about` info page accessible from the Sitemap link — shows current version, full changelog, build date, and tech stack
- Version badge in `README.md`

### Fixed
- Non-responsive buttons across portal pages (click/touch handlers now wired up)
- Mock behaviors added for actions that previously had no feedback

---

## [1.1.0] - 2026-02-28 *(PR #2)*

### Added
- Centralized portal configuration in `src/config/portal-config.ts`
- White-labeling support: company name, abbreviation, logo URL, portal name, subtitle, and copyright text are all config-driven
- Configurable theme colors (`primary`, `primaryLight`, `emergency`)
- Configurable contact details, emergency contacts (shift rotation), useful links, and demo credentials

### Changed
- Removed all hard-coded RIL / Reliance branding from source files
- All configurable values now live exclusively in `portal-config.ts` — no other source files need editing for typical white-label deployments

---

## [1.0.0] - 2026-02-14 *(PR #1)*

### Added
- Initial KarmaDhara Enterprise Portal built with Next.js 14 (App Router)
- SAP-Fiori-inspired portal shell with primary/secondary navigation tabs
- **My Home** module: Overview, My Approvals, Download Center
- **My Work** module: Health & Safety, 3D Printing, Fiori Launchpad, Incident Management dashboards (EWPL & RP2)
- **My EHS** module: My Workitems, IM Dashboard, MoC Dashboard, HITRA Dashboard, Location Maintenance, Incident Reclassification, Internal LFI
- Login page with session-based auth guard
- Browser history navigation (back / forward / history dropdown)
- Full-screen toggle
- Emergency contacts modal (shift rotation)
- Tailwind CSS styling with Radix UI components
