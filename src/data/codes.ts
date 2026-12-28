export type CodeReward = {
  name: string;
  amount: number;
  icon?: string; // image path, for example "/rewards/gems.webp". Leave out to show text only
};

export type RedeemCode = {
  code: string;
  expires?: string; // "YYYY-MM-DD", the last day it works. Leave out if it never expires
  expired?: boolean; // true = mark it expired by hand (for example if it stopped early)
  rewards: CodeReward[];
};

// Newest first is nice, but the page sorts them anyway
export const codes: RedeemCode[] = [
  {
    code: "crowncast1221",
    expires: "2027-01-31",
    rewards: [
      { name: "FairyNet Multi-Search Ticket", amount: 3 },
    ],
  },
  {
    code: "winterpalacex",
    expires: "2027-01-31",
    rewards: [
      { name: "Ch5 Vanguards Selector", amount: 1 },
      { name: "Large Rift Stone Box", amount: 5 },
      { name: "Legendary Memory-Forged Equipment", amount: 5 },
      { name: "Queen's Tiara", amount: 5 },
    ],
  },
  {
    code: "maxinmaids",
    expires: "2027-01-31",
    rewards: [
      { name: "Ch5 Weapons Selector", amount: 1 },
      { name: "Paint of Alteration", amount: 3 },
      { name: "Soul Shear", amount: 2 },
      { name: "Large Sacred Blood Paint Box", amount: 5 },
    ],
  },
  {
    code: "crowncast1221e",
    expires: "2027-01-31",
    rewards: [
      { name: "FairyNet Multi-Search Ticket", amount: 3 },
    ],
  },
  {
    code: "winterpalacexe",
    expires: "2027-01-31",
    rewards: [
      { name: "Ch5 Vanguards Selector", amount: 1 },
      { name: "Large Rift Stone Box", amount: 5 },
      { name: "Legendary Memory-Forged Equipment", amount: 5 },
      { name: "Queen's Tiara", amount: 5 },
    ],
  },
  {
    code: "maxinmaidse",
    expires: "2027-01-31",
    rewards: [
      { name: "Ch5 Weapons Selector", amount: 1 },
      { name: "Paint of Alteration", amount: 3 },
      { name: "Soul Shear", amount: 2 },
      { name: "Large Sacred Blood Paint Box", amount: 5 },
    ],
  },
  {
    code: "in100HWDR",
    expires: "2026-12-31",
    rewards: [
      { name: "EX Rank Contract Ticket", amount: 1 },
      { name: "SS Rank Contract Ticket", amount: 1 },
    ],
  },
  {
    code: "in100HWDRe",
    expires: "2026-12-31",
    rewards: [
      { name: "EX Rank Contract Ticket", amount: 1 },
      { name: "SS Rank Contract Ticket", amount: 1 },
    ],
  },
  {
    code: "26HAPPYHW",
    expires: "2026-11-30",
    rewards: [
      { name: "Soul Shear", amount: 1 },
      { name: "Soul Stone", amount: 3 },
      { name: "FairyNet Multi-Search Ticket", amount: 3 },
      { name: "Large Rift Stone Box", amount: 5 },
      { name: "Legendary Memory-Forged Equipment", amount: 300 },
      { name: "Queen's Tiara", amount: 3 },
    ],
  },
  {
    code: "26HAPPYHWE",
    expires: "2026-11-30",
    rewards: [
      { name: "Soul Shear", amount: 1 },
      { name: "Soul Stone", amount: 3 },
      { name: "FairyNet Multi-Search Ticket", amount: 3 },
      { name: "Large Rift Stone Box", amount: 5 },
      { name: "Legendary Memory-Forged Equipment", amount: 300 },
      { name: "Queen's Tiara", amount: 3 },
    ],
  },
];
