# Changelog

All notable changes to KarmaDhara Enterprise Portal are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.3.0] - 2026-03-13

### Added
- **JMS Tracker Dashboard** — Comprehensive Joint Measurement Sheet approval workflow tracker
  - Dashboard tab with interactive slicers (Purchasing Group, Plant, Status, Contractor)
  - Horizontal bar chart showing Net Amount by Status
  - Summary KPI cards: Total Count, Total Net Amount
  - Contractor breakdown table with Max Aging
  - Status summary table with Count & Net Amount
  - Full detail table with all aging columns and pagination
- **Level Wise Tracker** — A1/A2/QSD approver tables with aging breakdowns
  - Status × Purchasing Group × Plant matrix
  - Bar charts for count by status and net amount by PG
  - Approver summary tables with ≤7d / 8-14d / >14d aging buckets
- **Detailed View** — Full data table with all 20 columns
  - Search by sheet number, contractor, approver, invoice number
  - Filterable by Status, Purchasing Group, A1 Approver
  - Sortable on every column with pagination (15 rows/page)
  - A1/A2/QSD/A3 name breakdowns, Purchasing Group summary, Contractor summary
- **A1 Report** — Gauge charts for aging ≤7d, 8-14d, >14d; A1 approver table; contractor table
- **A2 Report** — Same layout as A1 for A2 approvers
- **QSD Report** — Same layout for QSD officers
- **Invoice Report** — Invoice upload aging gauges; A3 name table; contractor aging table
- **Scroll Status** — Interactive A3/Contractor slicers; scroll status summary; contractor detail table
- **200+ mock JMS records** with realistic data distributions across 9 statuses, 6 purchasing groups, 16 plants, 15 contractors, and multiple approvers
- **DAX-equivalent TypeScript utilities** — `jms-utils.ts` with `applyFilters`, `agingBuckets`, `statusDistribution`, `approverBreakdown`, `contractorBreakdown`, `scrollStatusBreakdown`, and formatters
- **Reusable JMS components** — `GaugeChart` (SVG semicircle), `HorizontalBarChart`, `KPICard`, `JMSSlicer`, `QRPlaceholder`
- **JMS Tracker** added to My Work tab navigation
- **About page** at `/portal/about` with changelog, tech stack, and build info
- **Version tracking** — version shown in portal footer; Sitemap header links to About page
- `CHANGELOG.md` (this file)

### Changed
- `package.json` version bumped to `1.3.0`
- Navigation updated: JMS Tracker added to My Work secondary tabs
- PortalShell: footer now shows portal version; Sitemap button links to About page
- Sitemap sections updated to include JMS Tracker entry

---

## [1.2.0] - 2026-03-12

### Fixed
- All non-responsive buttons and links now have mock behavior with toast feedback
- Server Selection modal: server switching works with toast confirmation
- ASK modal: search submission triggers toast notification
- Options dropdown items respond with "future release" toast
- My Approvals, Download Center, Health & Safety, and EHS pages: all buttons functional
- SAP Fiori Launchpad page: launch button opens with toast
- Emergency Contacts button in Overview page now functional
- All form submissions in Health & Safety (Report Event, Near Miss, Safety Observation) show toast on submit

---

## [1.1.0] - 2026-03-12

### Changed
- Genericized all branding — extracted every RIL/Reliance-specific hardcoded value
- Added `portal-config.ts` as the single source of truth for company name, logo, colors, contacts, and credentials
- Replaced hardcoded color values with `themeColors` references throughout `PortalShell`
- Emergency contacts table now sourced from `emergencyContacts` config array
- Logo rendering now supports `logoUrl` image or text abbreviation fallback
- Copyright text auto-updates with current year

---

## [1.0.0] - 2026-03-12

### Added
- Initial release of KarmaDhara Enterprise Portal
- Next.js 14 App Router architecture with TypeScript
- Portal Shell with header, primary/secondary navigation, breadcrumbs, and footer
- Three primary tabs: **My Home**, **My Work**, **My EHS**
- My Home: Overview page, My Approvals, Download Center
- My Work: Health & Safety (full incident management), 3D Printing placeholder, Fiori Launchpad integration, Incident Mgmt Dashboards (EWPL & RP2)
- My EHS: My Workitems, IM Dashboard, MoC Dashboard, HITRA Dashboard, Location Maintenance, Incident Reclassification, Internal LFI
- Authentication system (localStorage-based demo auth)
- Toast notification system
- Server Selection modal
- ASK help modal
- Sitemap modal
- Emergency Contacts modal with shift rotation table
- SAP Fiori Launchpad integration page
- Portal config system (`portal-config.ts`) for white-label customization
- Tailwind CSS theming with portal navy (#003399) brand color
- Responsive design with Radix UI components

---

[1.3.0]: https://github.com/ganeshgowri-ASA/karmadhara/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/ganeshgowri-ASA/karmadhara/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/ganeshgowri-ASA/karmadhara/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ganeshgowri-ASA/karmadhara/releases/tag/v1.0.0
