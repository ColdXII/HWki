import type { CharacterDetails } from "../types";

export const clara: CharacterDetails = {
  skins: [
    {
      id: "clara-s1",
      name: "Dream of a Secret Love",
      portrait: "/characters/clara/clara-s1p.webp",
      fullBody: "/characters/clara/clara-s1.webp",
      fullBodyCensored: "/characters/clara/clara-s1c.webp",
      sources: [
        {
          type: "battlepass",
          available: false,
        },
      ],
      pv: [
        {
          source: "youtube",
          url: "https://youtube.com/shorts/ZzfRtOi3QTI?si=HHvUWb25_cgCZiNX",
          title: "Official PV",
        },
        {
          source: "x",
          url: "https://x.com/_horizonwalker/status/2132732539840389181",
          title: "X PV",
        },
      ],
    },
  ],

  builds: [
    {
      id: "late-game",
      name: "Late Game",
      recommended: true,
      note: "Substats Priority:\n1. Crit Rate",
      weapon: { id: "unwavering-oath", level: 60, dupe: 5 },
      stigmas: [
        {
          set: "jesters-mask-ex", slot: "top", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ex", slot: "left", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ex", slot: "right", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ex", slot: "bottom", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
      ],
      generalTraits: [],
    },
    {
      id: "mid-game",
      name: "Mid Game",
      note: "Substats Priority:\n1. Crit Rate",
      weapon: { id: "unwavering-oath", level: 60, dupe: 5 },
      stigmas: [
        {
          set: "jesters-mask-ss", slot: "top", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ss", slot: "left", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ss", slot: "right", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "jesters-mask-ss", slot: "bottom", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
      ],
      generalTraits: [],
    },
  ],


  skills: [
    {
      id: "silver-streak",
      name: "Silver Streak",
      type: "Active",
      ap: 20,
      cooldown: 0,
      icon: "/skills/clara/ba.webp",
      description: `Dashes forward and slashes the enemy.
      Deals Slash DMG equal to {damage}% of Melee ATK to the enemy.`,
      damage: { stat: "meleeAtk", percent: [120, 132, 144, 156, 168, 180, 192, 204, 216, 228], damageType: "Slash" },
    },
    {
      id: "scattering-blade",
      name: "Scattering Blade",
      type: "Active",
      ap: 60,
      cooldown: 0,
      icon: "/skills/clara/s1.webp",
      description: `Deals Slash DMG equal to {damage}% of Melee ATK to enemies within a 6m radius.
      On a successful hit, applies [Traces of Mana] for 1 R.

      - [Traces of Mana]: When hit, applies [Mana Fracture] for 1R.
      - [Mana Fracture]: When Clara attacks the affected target, it takes Additional Slash DMG equal to {damage2}% of her Melee ATK. This effect and [Traces of Mana] are then removed.
      This damage increases by up to 300% when Clara's Crit Rate reaches 300%.
      
      At EX2, the Additional Slash DMG from [Mana Fracture] increases by an amount equal to 50% of Melee ATK.`,
      damage: [
        { stat: "meleeAtk", percent: [300, 330, 360, 390, 420, 450, 480, 510, 540, 570], damageType: "Slash" },
        { stat: "meleeAtk", percent: [250, 250, 250, 250, 250, 250, 250, 250, 250, 250], damageType: "Slash", label: "Additional Slash DMG" },
      ],
    },
    {   
      id: "take-a-breather",
      name: "Take a Breather",
      type: "Passive",
      icon: "/skills/clara/p.webp",
      description: `Using [Standby] grants 1 stack of [Take a Breather] per point of current AP, then sets AP to 0 .
      At the start of another ally's turn, recovers AP equal to {apRecovery}% of the number of [Take a Breather] stacks.

      This effect can activate up to twice per round.

      At EX4, it can activate 1 additional time per round.`,
      values: {
        apRecovery: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
      },
    },
    {
      id: "myth-cleaver",
      name: "Myth Cleaver",
      type: "Active",
      ap: 150,
      cooldown: 0,
      icon: "/skills/clara/s2.webp",
      description: `Channels all her strength into a massive sword and strikes.
      Deals Slash DMG equal to {damage}% of Melee ATK to the target.
      Then consumes all remaining AP to deal Additional Slash DMG equal to {damage2}% of Melee ATK to enemies within a 3m radius.

      This Additional DMG increases by 20% per AP consumed by this skill.
      On a critical hit, the radius of the Additional Slash DMG increases to 7m.

      At EX6, the Additional Slash DMG increases by an amount equal to 20% of Melee ATK.`,
      damage: [
        { stat: "meleeAtk", percent: [600, 660, 720, 780, 840, 900, 960, 1020, 1080, 1140], damageType: "Slash" },
        { stat: "meleeAtk", percent: [80, 90, 100, 110, 120, 130, 140, 150, 160, 170], damageType: "Slash", label: "Additional Slash DMG" },
      ],
    },
  ],

  weaponType: "Mana Shard",

  basic: { str: 16, tec: 8, int: 7, vit: 8, agi: 14 },

  gradeGains: {
    EX1: { str: 3, tec: 1 },
    EX2: { tec: 1, vit: 1, agi: 1 },
    EX3: { str: 4, tec: 1 },
    EX4: { tec: 1, vit: 1, agi: 1 },
    EX5: { str: 5, tec: 1 },
    EX6: { tec: 1, vit: 1, agi: 1 },
  },

  traits: [
    "royal-bond-clara",
    "master-and-disciple",
    "iris",
    "interested-slash",
    "competent",
    "sturdy",
    "strong",
  ],

  manual: {
    spd: 72,
    startApSeen: { value: 122, grade: "EX" },
  },

  profile: {
    age: "???",
    race: "Bio-Construct Model: Iris",
    homeland: "Noctis Nebula, Kaisersberg Empire",
    height: "177cm",
    birthday: "May, 10th",
    bwh: "87(H)-52-102",
    story: `Clara has served three generations of the Kaisersberg imperial family as both maid and protector. She belongs to a long line of imperial maids bearing the designation Bio-Construct Model: Iris, widely regarded as one of the crowning achievements of arcane engineering in Noctis Nebula. Her distinctive style of swordsmanship sees her wield two blades at once, a greatsword for felling colossal beasts and monsters and a longsword for facing humanoid foes.

    Clara is as gifted an instructor as she is a swordswoman. Princess Maximilia, who would one day lead the defense of the Empire, was still a child when she first took up the sword under Clara's tutelage. Once the princess came of age, Clara was assigned to guard the Palace of the Spring Breeze, one of the imperial family's private residences.

    Impeccably courteous and meticulous in all she does, Clara seldom gives away what she is feeling. At times, she fails to recognize her own emotions, and even when she does, she scarcely knows what to make of them. Yet every so often, a fleeting smile betrays a warmth she so rarely allows to surface.

    Clara now calls the Human God her master and serves at his side in the Federation as both maid and Vanguard.`,
    pv: [
      {
        source: "youtube",
        url: "https://youtu.be/fWY3AmFIe6I?si=0RyfqzxUN-dAUxZc",
        title: "Official PV",
      },
      {
        source: "x",
        url: "https://x.com/_horizonwalker/status/2132400345359978607",
        title: "X PV 1",
      },
      {
        source: "x",
        url: "https://x.com/_horizonwalker/status/2132733136572448939",
        title: "X PV 2",
      },
    ],
 },

  gifts: [
    { gift: "magical-fairy-tale-book", value: 30 },
    { gift: "human-gods-hair", value: 70 },
  ],
};
