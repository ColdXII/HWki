import type { CharacterDetails } from "../types";

export const samarika: CharacterDetails = {
  skins: [
    {
      id: "samarika-s1",
      name: "Swamp Elf Traditional Costume",
      portrait: "/characters/samarika/samarika-s1p.webp",
      fullBody: "/characters/samarika/samarika-s1.webp",
      fullBodyCensored: "/characters/samarika/samarika-s1c.webp",
      sources: [
        {
          type: "shop",
          price: 500,
          available: true,
        },
      ],
    },
    {
      id: "samarika-s3",
      name: "Stillheart Maid",
      portrait: "/characters/samarika/samarika-s3p.webp",
      fullBody: "/characters/samarika/samarika-s3.webp",
      fullBodyCensored: "/characters/samarika/samarika-s3c.webp",
      sources: [
        {
          type: "shop",
          price: 500,
          available: true,
        },
      ],
      pv: [
        {
          source: "youtube",
          url: "https://youtu.be/jar2ouyBAdI",
          title: "Official PV",
        },
      ],
    },
    {
      id: "samarika-s4",
      name: "Sentinel Noir",
      portrait: "/characters/samarika/samarika-s4p.webp",
      fullBody: "/characters/samarika/samarika-s4.webp",
      fullBodyCensored: "/characters/samarika/samarika-s4c.webp",
      sources: [
        {
          type: "shop",
          price: 500,
          available: true,
        },
      ],
      pv: [
        {
          source: "youtube",
          url: "https://youtu.be/X1MYggbjEf4",
          title: "Official PV",
        },
        {
          source: "x",
          url: "https://x.com/_horizonwalker/status/2066394566123786312",
          title: "X PV",
        },
      ],
    },
  ],

  builds: [
    {
      id: "late-game-1",
      name: "Late Game 1: DemiGod",
      recommended: true,
      note: "Substats Priority: \n1. Evade",
      weapon: { id: "nocturnal-watcher", level: 60, dupe: 5 },
      stigmas: [
        {
          set: "reckoning-of-sin-ex",
          slot: "top",
          level: 25,
          subs: [
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "reckoning-of-sin-ex",
          slot: "left",
          level: 25,
          subs: [
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "reckoning-of-sin-ex",
          slot: "bottom",
          level: 25,
          subs: [
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "reckoning-of-sin-ex",
          slot: "right",
          level: 25,
          subs: [
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
      ],
      generalTraits: [],
      might: [
        { id: "distortion", level: 5 },
        { id: "shattering", level: 5, optional: true },
      ],
    },
    {
      id: "late-game-2",
      name: "Late Game 2: DemiGod",
      note: "Substats Priority: \n1. Evade",
      weapon: { id: "nocturnal-watcher", level: 60, dupe: 5 },
      stigmas: [
        {
          set: "reckoning-of-sin-ex",
          slot: "top",
          level: 25,
          subs: [
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "the-knight-of-seven-petals",
          slot: "left",
          level: 25,
          subs: [
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "the-knight-of-seven-petals",
          slot: "bottom",
          level: 25,
          subs: [
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "the-blacksmith-gods-blessing",
          slot: "right",
          level: 25,
          subs: [
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
      ],
      generalTraits: [],
      might: [
        { id: "distortion", level: 5 },
        { id: "shattering", level: 5, optional: true },
      ],
    },
    {
      id: "mid-game",
      name: "Mid Game",
      note: "Substats Priority: \n1. Crit Rate (60%)\n2. Evade\n3. Crit Damage",
      weapon: { id: "nocturnal-watcher", level: 60, dupe: 5 },
      stigmas: [
        {
          set: "jesters-mask-ss",
          slot: "top",
          level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ss",
          slot: "left",
          level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ss",
          slot: "bottom",
          level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ss",
          slot: "right",
          level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
            { stat: "evade", type: "percent", value: 5 },
          ],
        },
      ],
      generalTraits: [],
    },
  ],

  skills: [
    {
      id: "harpe-art",
      name: "Harpe Art",
      type: "Active",
      ap: 30,
      cooldown: 0,
      icon: "/skills/samarika/ba.webp",
      description: `The swamp elf extends their long arms and swiftly swings the harpe.
      Deals Slash DMG equal to {damage}% of Melee ATK.`,
      damage: {
        stat: "meleeAtk",
        percent: [60, 66, 72, 78, 84, 90, 96, 102, 108, 114],
        damageType: "Slash",
      },
    },
    {
      id: "hunter-on-the-vine",
      name: "Hunter on the Vine",
      type: "Passive",
      icon: "/skills/samarika/p.webp",
      description: `Increases SPD by {spd}. Additionally, when attacking, temporarily increases Melee ATK based on the straight-line distance moved.
      At 10m, Melee ATK increases by up to {meleeAtk}%.`,
      values: {
        spd: [20, 23, 26, 29, 32, 35, 38, 41, 44, 47],
        meleeAtk: [60, 66, 72, 78, 84, 90, 96, 102, 108, 114],
      },
    },
    {
      id: "swamps-arrest",
      name: "Swamp's Arrest",
      type: "Active",
      ap: 60,
      cooldown: 2,
      icon: "/skills/samarika/s1.webp",
      description: `Leaps over the target while throwing a swamp trap.
      Deals Slash DMG equal to {damage}% of Melee ATK and has a {chance}% chance to apply [Slow] effect for 2R.
      Then gains [Beast of the Night] for 1R.
      Weak Point attacks cannot be performed with this skill.

      - [Slow]: Reduces SPD by 40%.
      - [Beast of the Night]: Increases Evade by {evade}%.`,
      damage: {
        stat: "meleeAtk",
        percent: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
        damageType: "Slash",
      },
      values: {
        chance: [50, 55, 60, 65, 70, 75, 80, 85, 90, 100],
        evade: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
      },
    },
    {
      id: "fang-of-the-swamp",
      name: "Fang of the Swamp",
      type: "Active",
      ap: 90,
      cooldown: 2,
      icon: "/skills/samarika/s2.webp",
      description: `Leaps low toward the enemy, slashing past them with a deadly dual strike from both Harpes.
      Deals Slash DMG equal to {damage}% of Melee ATK while vaulting over the target.
      Against a target affected by [Slow], deals Additional Slash DMG equal to {damage2}% of the combined Melee ATK and Evade.
      
      [SIGNATURE WEAPON EFFECT]:
      During battle, after using [Fang of the Swamp], reduces its cooldown by 2R and refunds 55 AP. The cooldown reduction and AP refund can activate up to 2 times per round.`,
      damage: [
        {
          stat: "meleeAtk",
          percent: [135, 149, 162, 176, 189, 203, 216, 230, 243, 257],
          damageType: "Slash",
        },
        {
          stat: "meleeAtk",
          percent: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
          damageType: "Slash",
        },
      ],
    },
  ],

  demiGod: {
    effect: {
      name: "Shadow of All Creation",
      icon: "/skills/samarika/shadow-of-all-creation.webp",
      description: `During battle, increases All ATK by {allAtk}% of Base Evade.
      When attacking a target affected by[Slow], the following effects activate:

      Until the end of the turn, increases Slash Boost, Poison Boost, and Crit DMG by {buff}% of Base Evade and performs a Support ATK.
      Refunds 50% of the AP spent on the skill and reduces the cooldown of all skills by 1R.
      If the attack targeted a single enemy, additionally increases Final DMG by {finalDmg}% until the end of the turn.

      Gains [Shadow Veil] for 1R.
      
      - [Shadow Veil]: While active, your attacks ignore all Counterattacks, increases Evasion by {evade}% and Crit DMG by {critDmg}%. On a successful Evade, gains {ap} AP.`,
      values: {
        allAtk: [30, 60, 90, 120, 150, 180, 210],
        buff: [20, 25, 30, 35, 40, 45, 50],
        finalDmg: [30, 60, 90, 120, 150, 180, 210],
        critDmg: [30, 60, 90, 120, 150, 180, 210],
        evade: [30, 60, 90, 120, 150, 180, 210],
        ap: [4, 5, 6, 7, 8, 9, 10],
      },
    },
  },

  weaponType: "Twin Swords",

  basic: { str: 11, tec: 8, int: 5, vit: 8, agi: 14 },

  gradeGains: {
    B: { str: -1 },
    A: { agi: -1 },
    SS: { agi: 1 },
    EX: { vit: 1 },
    EX1: { str: 1 },
    EX2: { agi: 1 },
    EX3: { str: 1 },
    EX4: { agi: 1 },
    EX5: { vit: 1 },
    EX6: { str: 1 },
  },

  traits: [
    "vigilante-of-justice",
    "swamp-hunting",
    "swamp-elf",
    "interested-melee",
    "masterful",
    "scorching",
  ],

  manual: {
    spd: 143,
    startApSeen: { value: 113, grade: "S" },
  },

  profile: {
    age: "241",
    race: "Swamp Elf",
    homeland: "Azuremarsh Kingdom, Miora Forest",
    height: "176cm",
    birthday: "March 28th",
    bwh: "88(J)-51-105",
    story: `For Samarika, her older sister Kalina was a figure of both love and hatred. This sentiment had taken root when she was very young, as Kalina, under the pretext of training her, used all of the renowned swamp elf hero Elkalin's combat techniques on her. Naturally, she was nothing more than a sparring target for Kalina, and her resentment only grew.

    The tipping point came when Kalina applied for and secured the position of Swamp Ranger officer that Samarika had set her eyes on. To Samarika, who dreamed of living independently from Kalina, this was a bolt from the blue.

    Having experienced multiple conflicts over time, Samarika no longer wanted to be subordinate to her sister after moving to Earth. Inspired by her insights from the East Asian Federation, she left her sister's vigilante group and established her own, gaining quite a reputation under the name "Hanseong Owls."`,
    pv: [
      {
        source: "x",
        url: "https://x.com/_horizonwalker/status/1939934934845542774",
        title: "Affection PV",
      },
    ],
  },

  gifts: [
    { gift: "glazed-fruit-stick", value: 30 },
    { gift: "mangrove-leaf", value: 20 },
    { gift: "sports-sneakers", value: 20 },
  ],
};
