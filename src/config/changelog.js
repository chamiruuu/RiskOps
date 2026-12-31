// src/config/changelog.js

// Change this single line whenever you release a new update!
export const APP_VERSION = "1.0.43";

// Add your newest updates to the TOP of this list
export const VERSION_HISTORY_ITEMS = [
  {
    version: "1.0.43",
    date: "31 Dec 2026",
    notes: "Dark Mode: Added a dark navy theme with a sun/moon switch in the top bar and on the login pages. The app follows your Windows setting until you choose, then remembers your choice on that computer.",
  },
  {
    version: "1.0.42",
    date: "31 Dec 2026",
    notes: "PG Soft (Z) Update: Added a Within 1 week completion option that copies the provider message and marks the ticket as 1 WEEK, plus a 1 Week status filter in the archive history.",
  },
  {
    version: "1.0.41",
    date: "21 Dec 2026",
    notes: "PG Soft (Z) SOP: Updated submission to the Zenith Customer Service portal, added the SOP screenshot and portal limits/defaults, removed the script preview, and aligned loss confirmations with PG Soft.",
  },
  {
    version: "1.0.40",
    date: "15 Dec 2026",
    notes: "PG Soft (Z) Update: Updated the generated query script to use Operator Name ZF18321001WIN.",
  },
  {
    version: "1.0.39",
    date: "18 Nov 2026",
    notes: "Providers Added: Added Gemini(GMS) and PG Soft (Z) with their integration groups and generated query scripts.",
  },
  {
    version: "1.0.38",
    date: "27 Oct 2026",
    notes: "PG Soft Update: Removed the Time Period field from the PG Soft query form and generated script.",
  },
  {
    version: "1.0.37",
    date: "07 Oct 2026",
    notes: "Provider Added: Added AskMeSlot with AskMeSlot | 368Cash | TMG CW submission guidance, mandatory Provider Account ID, Game Name, Round ID, and bet date/time fields, plus a generated query script.",
  },
  {
    version: "1.0.36",
    date: "07 Oct 2026",
    notes: "Update Audit Notes: Synchronized edit and delete lockouts with shift boundaries and manual or automatic handover timestamps, while keeping the six-hour window and role-based permissions intact.",
  },
  {
    version: "1.0.35",
    date: "05 Oct 2026",
    notes: "Audit Notes: Added creation and edit timestamps, a three-hour author edit window, leader/admin override access, edited indicators, and strict local/persisted handover lockout for regular users.",
  },
  {
    version: "1.0.34",
    date: "28 Sep 2026",
    notes: "Feature: Added an explicit GMT+8 label to the provider time-period script.",
  },
  {
    version: "1.0.33",
    date: "04 Sep 2026",
    notes: [
      "UI: Upgraded the Handover Flow (H.F) column to use a clean History icon with a strict, minimal hover tooltip.",
      "Feature: Added Roster-synced Shift Indicators (M/A/N) to both the H.F tooltip and the Audit Notes.",
      "Logic: Fixed Night Shift tracking in Audit Notes by moving the 'Midnight Rollover' to 07:00 AM.",
      "Logic: Extended Audit Note edit/delete window to 6 hours with strict Handover Lockout for normal users (Admins/Leaders bypass).",
      "UI: Added intelligent color-coding to the Handover Trail (Start=Green, Middle=Black, End=Red only if completed).",
      "Fix: Synchronized the new H.F tooltip UI flawlessly into the Archived Investigations table."
    ].join(" "),
  },
  {
    version: "1.0.31",
    date: "2026-08",
    notes:
      "Fixed handove tooltip: ensured activeRoster is passed and trimmed handover names so shift letters (M/A/N) display correctly.",
  },
  {
    version: "1.0.30",
    date: "2026-08",
    notes:
      "Updated audit note shift labels to use the Morning, Afternoon, and Night ranges of 07:10-14:39, 14:40-22:39, and 22:40-07:09.",
  },
  {
    version: "1.0.28",
    date: "2026-07",
    notes:
      "Added ticket indexing and handover history tracking for better ticket traceability and shift handover visibility.",
  },
  {
    version: "1.0.26",
    date: "2026-07",
    notes:
      "SOP Update: PP Casino inquiries now use the PP CASINO ticket system Player Activity Check flow instead of Teams group submission.",
  },
  {
    version: "1.0.25",
    date: "2026-07",
    notes:
      "Provider Added: added FC Gaming with FC Service Group query workflow and generated script support.",
  },
  {
    version: "1.0.24",
    date: "2026-07",
    notes:
      "Provider Rename: updated FatPanda to PP POP across provider selection and generated script provider naming.",
  },
  {
    version: "1.0.23",
    date: "2026-06",
    notes:
      "Provider Rename: updated PA Casino to Choice Casino across provider selection, strict provider checks, manual BO check guidance, and script copy behavior.",
  },
  {
    version: "1.0.22",
    date: "2026-06",
    notes:
      "Ticket Tracking and Form Cleanup: kept handed-over tickets visible after completion until the next shift cleanup, separated tracking follow-up scripts by duty account and provider, blocked duplicate tracking numbers within the same provider, and cleared ticket form inputs when switching providers.",
  },
  {
    version: "1.0.21",
    date: "2026-06",
    notes:
      "Shift Duty Reset and QQ288 IC3 Override: added automatic duty selector redirect after shift hard lock or stale saved duty, fixed duty memory clearing, added a centered duty access countdown on the selector screen, and added an IC3-only QQ288 cross-duty confirmation flow with cleaner warning and confirmed states.",
  },
  {
    version: "1.0.20",
    date: "2026-05",
    notes:
      "Updated scripts for providers PP POP, Pragmatic Play and PP Casino",
  },
  {
    version: "1.0.19",
    date: "2026-05",
    notes:
      "Add '@' for PP POP for the script copy",
  },
  {
    version: "1.0.18",
    date: "2026-05",
    notes:
      "Added SBO query policy confirmation gate to the ticket generator. And add '@' for Pragmatic Play for the script copy",
  },
  {
    version: "1.0.17",
    date: "2026-05",
    notes:
      "Bug Fixed",
  },
  {
    version: "1.0.16",
    date: "2026-05",
    notes:
      "Implemented new feature for enhanced user experience.",
  },
  {
    version: "1.0.15",
    date: "2026-05",
    notes:
      "Ticket delete permissions updated to allow authenticated users to delete tickets they created, in addition to admins and leaders. This change enhances user control while maintaining necessary oversight.",
  },
  {
    version: "1.0.15",
    date: "2026-05",
    notes:
      "Ticket delete permissions updated to allow authenticated users to delete tickets they created, in addition to admins and leaders. This change enhances user control while maintaining necessary oversight.",
  },
  {
    version: "1.0.14",
    date: "2026-05",
    notes:
      "Fixed the auto ticket vanish behavior after completing a handover ticket and added a silent duty-memory clear to ensure the next shift selects duty fresh.",
  },
  {
    version: "1.0.14",
    date: "2026-05",
    notes:
      "Fixed the auto ticket vanish behavior after completing a handover ticket and added a silent duty-memory clear to ensure the next shift selects duty fresh.",
  },
  {
    version: "1.0.13",
    date: "2026-05",
    notes:
      "Added password reset feature; requests must be submitted to a Leader or Carmen.",
  },
  {
    version: "1.0.13",
    date: "2026-05",
    notes:
      "Added password reset feature; requests must be submitted to a Leader or Carmen.",
  },
  {
    version: "1.0.12",
    date: "2026-05",
    notes:
      "Added QC role.",
  },
  {
    version: "1.0.11",
    date: "2026-05",
    notes:
      "Fixed completed handover timestamps so updated_at refreshes on completion, and aligned the auto-sweeper and ticket visibility checks to GMT+8 comparisons.",
  },
  {
    version: "1.0.10",
    date: "2026-05",
    notes:
      "Added silent duty-memory clear after confirmed shift handover so the next shift must select duty fresh.",
  },
  {
    version: "1.0.9",
    date: "2026-04",
    notes:
      "Fixed Allbet Zapport log-in field and when typing in the input fields no space can be added",
  },
  {
    version: "1.0.8",
    date: "2026-04",
    notes:
      "Fixed the auto vanish behavior of a handover ticket right after completing that ticket",
  },
  {
    version: "1.0.7",
    date: "2026-04",
    notes:
      "Version updated to 1.0.7 (TESTING OF UPDATE FEATURE).",
  },
  {
    version: "1.0.6",
    date: "2026-04",
    notes:
      "Bug fixing the update ready to install state and ensuring the restart button only works when an update is ready.",
  },
  {
    version: "1.0.5",
    date: "2026-04",
    notes:
      "Updated the auto-update behavior and related updater flow.",
  },
  {
    version: "1.0.4",
    date: "2026-04",
    notes:
      "Updated the updater token ID.",
  },
  {
    version: "1.0.3",
    date: "2026-03",
    notes:
      "Implemented updater status handling in the UI and main process.",
  },
  {
    version: "1.0.2",
    date: "2026-03",
    notes:
      "Bumped the application version to 1.0.2 in package.json and package-lock.json.",
  },
  {
    version: "1.0.1",
    date: "2026-03",
    notes:
      "Updated the document title to reflect version 1.0.0.",
  },
  {
    version: "1.0.0",
    date: "2026-03",
    notes:
      "Reverted deep linking and restored the web setup flow.",
  },
  {
    version: "0.1.10",
    date: "2026-03",
    notes:
      "Reverted deep linking and restored the web setup flow.",
  },
  {
    version: "0.1.9",
    date: "2026-03",
    notes:
      "Updated the version to 0.1.9 and fixed a DeepLinkListener navigation typo.",
  },
  {
    version: "0.1.8",
    date: "2026-03",
    notes:
      "Implemented deep linking support with DesktopRouter for secure token transfer and user prompts.",
  },
  {
    version: "0.1.7",
    date: "2026-03",
    notes:
      "Added delete-user handling with CORS support and authorization checks.",
  },
  {
    version: "0.1.6",
    date: "2026-03",
    notes:
      "Updated the version to 0.1.6 and removed commented-out ticket fields in TicketForm.",
  },
  {
    version: "0.1.5",
    date: "2026-03",
    notes:
      "Added redirect handling for invite links so users land on the Set Password page instead of the dashboard.",
  },
  {
    version: "0.1.4",
    date: "2026-03",
    notes:
      "Bumped the application version to 0.1.4 in package.json and package-lock.json.",
  },
  {
    version: "0.1.3",
    date: "2026-03",
    notes:
      "Bumped the version to 0.1.3 and improved time checks and notifications across the app.",
  },
  {
    version: "0.1.2",
    date: "2026-03",
    notes:
      "Removed Playwright tests and related dependencies.",
  },
  {
    version: "0.1.1",
    date: "2026-03",
    notes:
      "Updated the currency prefix format in providerConfig.js.",
  },
  {
    version: "0.1.0",
    date: "2026-03",
    notes:
      "Updated provider conditions and withdrawal reasons in providerConfig.js.",
  },
  {
    version: "0.0.20",
    date: "2026-03",
    notes:
      "Bumped the version to 0.0.20 and added audio notifications for handover reminders with improved toast messaging.",
  },
  {
    version: "0.0.19",
    date: "2026-03",
    notes:
      "Updated loss script button visibility based on provider type.",
  },
  {
    version: "0.0.18",
    date: "2026-03",
    notes:
      "Updated the version to 0.0.18 in package.json and package-lock.json.",
  },
  {
    version: "0.0.17",
    date: "2026-03",
    notes:
      "Refactored the code structure for readability and maintainability.",
  },
  {
    version: "0.0.16",
    date: "2026-03",
    notes:
      "Implemented handover-enabled notifications with toast and system alerts.",
  },
  {
    version: "0.0.15",
    date: "2026-03",
    notes:
      "Enhanced handover notifications with system alerts and improved checks.",
  },
  {
    version: "0.0.14",
    date: "2026-03",
    notes:
      "Updated Google Sheets response validation to check updatedRows, updatedColumns, and updatedCells.",
  },
  {
    version: "0.0.13",
    date: "2026-03",
    notes:
      "Updated the version to 0.0.13 in package.json and package-lock.json.",
  },
  {
    version: "0.0.12",
    date: "2026-03",
    notes:
      "Updated the version to 0.0.12 in package.json and package-lock.json.",
  },
  {
    version: "0.0.11",
    date: "2026-03",
    notes:
      "Updated the version to 0.0.11 and removed the version from the document title in index.html.",
  },
  {
    version: "0.0.10",
    date: "2026-03",
    notes:
      "Added a comprehensive development guide covering critical issues and implementation steps.",
  },
  {
    version: "0.0.9",
    date: "2026-03",
    notes:
      "Bumped the version to 0.0.9 and improved the presence update mechanism with a heartbeat interval.",
  },
  {
    version: "0.0.8",
    date: "2026-03",
    notes:
      "Improved real-time ticket sync with better subscription management and error handling.",
  },
  {
    version: "0.0.7",
    date: "2026-03",
    notes:
      "Enhanced ticket appending logic to handle empty inputs and deduplicate entries.",
  },
  {
    version: "0.0.6",
    date: "2026-03",
    notes:
      "Updated the version number to 0.0.6 in package.json and package-lock.json.",
  },
  {
    version: "0.0.5",
    date: "2026-03",
    notes:
      "Updated appId and productName in package.json for consistency.",
  },
  {
    version: "0.0.4",
    date: "2026-03",
    notes:
      "Updated appId and productName in package.json for consistency.",
  },
  {
    version: "0.0.3",
    date: "2026-03",
    notes:
      "Updated appId and productName in package.json for consistency.",
  },
  {
    version: "0.0.2",
    date: "2026-02",
    notes:
      "Improved shift transition logic, fixed incoming shift unlock behavior, adjusted target shift calculation, and suspended auto-archiving during shared windows.",
  },
  {
    version: "0.0.1",
    date: "2026-01",
    notes:
      "Added ticket visibility enhancements during shift overlaps, plus installer and release pipeline improvements.",
  },
  {
    version: "0.0.0",
    date: "2025-12",
    notes:
      "Initial production release with core shift handover, Google Sheets integration, ticket management, and real-time duty roster.",
  },
];
