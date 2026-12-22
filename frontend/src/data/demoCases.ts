import type { CaseItem, UserDossier } from "../types/journal";

/**
 * Clearly marked frontend demo data used in Phase 1 while the
 * backend database and authentication API are built in a later phase.
 */
export const DEMO_DOSSIER: UserDossier = {
  name: "Dean Winchester",
  role: "HUNTER",
  rank: "Veteran",
  activeCasesCount: 3,
  solvedCasesCount: 18,
};

export const DEMO_CASES: CaseItem[] = [
  {
    id: "blackwood-murders",
    title: "The Blackwood Murders",
    category: "Criminal",
    status: "IN_PROGRESS",
    location: "Oregon",
    difficulty: 4,
    reportedDate: "14 Jul 2026",
    leadHunter: "Dean Winchester",
    summary:
      "Several disappearances have been reported inside Blackwood Forest. Local authorities found abandoned campsites and unusual symbols carved into nearby cedar trunks.",
    fieldNotes: [
      "Carvings match regional surveyor trail markers altered with iron-rich pigment.",
      "Ranger station logs show power outages coinciding with each disappearance.",
      "Cross-reference witness statements from Highway 26 milepost 44.",
    ],
    evidenceCount: 6,
  },
  {
    id: "hollow-creek",
    title: "Hollow Creek",
    category: "Folklore",
    status: "OPEN",
    location: "Washington",
    difficulty: 3,
    reportedDate: "09 Jul 2026",
    leadHunter: "Unassigned",
    summary:
      "Residents along Hollow Creek report low-frequency humming beneath the covered bridge after midnight and livestock refusing to cross the dry streambed.",
    fieldNotes: [
      "Citizen Alex submitted three audio clips recorded near the north abutment.",
      "Local county archives mention a collapsed 1912 mining shaft upstream.",
    ],
    evidenceCount: 3,
  },
  {
    id: "st-marys-hospital",
    title: "St. Mary's Hospital",
    category: "Cold Case",
    status: "IN_PROGRESS",
    location: "Illinois",
    difficulty: 5,
    reportedDate: "28 Jun 2026",
    leadHunter: "Sam Winchester",
    summary:
      "Decommissioned east-wing records vanished during the 1984 closure. Night watchmen report unlocked basement doors despite welded exterior latches.",
    fieldNotes: [
      "Blueprint archive shows an unindexed sub-basement boiler corridor.",
      "Original intake ledger recovered from Cook County storage vault.",
    ],
    evidenceCount: 9,
  },
  {
    id: "lake-cabin",
    title: "Lake Cabin",
    category: "Criminal",
    status: "OPEN",
    location: "Minnesota",
    difficulty: 2,
    reportedDate: "02 Jul 2026",
    leadHunter: "Unassigned",
    summary:
      "A remote caretaker cabin on Crane Lake was found bolted from the inside with every clock stopped at 03:17 and a coded journal left on the hearth.",
    fieldNotes: [
      "Handwriting sample photographed for cipher comparison.",
      "Dock boat mooring rope cut cleanly with a serrated blade.",
    ],
    evidenceCount: 4,
  },
  {
    id: "red-forest",
    title: "Red Forest",
    category: "Historical Mystery",
    status: "SOLVED",
    location: "Maine",
    difficulty: 4,
    reportedDate: "11 May 2026",
    leadHunter: "Bobby Singer",
    summary:
      "Compass needles consistently deflected twelve degrees east inside a three-mile timber tract. Investigation uncovered buried iron-ore survey caches from 1898.",
    fieldNotes: [
      "Magnetometer sweep confirmed high-density magnetite deposits under ridge.",
      "Case verified and transferred to the permanent historical archives.",
    ],
    evidenceCount: 11,
  },
];
