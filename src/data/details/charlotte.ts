import type { CharacterDetails } from "../types";

export const charlotte: CharacterDetails = {
  skins: [
    {
      id: "charlotte-s1",
      name: "Dream of a Cherished Wish",
      portrait: "/characters/charlotte/charlotte-s1p.webp",
      fullBody: "/characters/charlotte/charlotte-s1.webp",
      fullBodyCensored: "/characters/charlotte/charlotte-s1c.webp",
      sources: [
        {
          type: "battlepass",
          available: false,
        },
      ],
      pv: [
        {
          source: "youtube",
          url: "https://youtube.com/shorts/99Ov_EVAIQU?si=fALORfTOVPn9t5XU",
          title: "Official PV",
        },
        {
          source: "x",
          url: "https://x.com/_horizonwalker/status/2132733023548547165",
          title: "X PV",
        },
      ],
    },
  ],

  builds: [
    {
      id: "late-game-1",
      name: "Late Game 1",
      recommended: true,
      note: "Substats Priority:\n1. Crit Rate",
      weapon: { id: "unfading-compassion", level: 60, dupe: 5 },
      stigmas: [
        {
          set: "phantom-banquet", slot: "top", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "phantom-banquet", slot: "left", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "phantom-banquet", slot: "right", level: 25,
          subs: [
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
            { stat: "critRate", type: "percent", value: 5 },
          ],
        },
        {
          set: "phantom-banquet", slot: "bottom", level: 25,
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
      id: "late-game-2",
      name: "Late Game 2",
      note: "Substats Priority:\n1. Crit Rate",
      weapon: { id: "unfading-compassion", level: 60, dupe: 5 },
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
      weapon: { id: "unfading-compassion", level: 60, dupe: 5 },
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
      id: "swift-assistance",
      name: "Swift Assistance",
      type: "Active",
      ap: 25,
      cooldown: 0,
      icon: "/skills/charlotte/ba.webp",
      description: `A barrage of flying tableware wounds the enemy.
      Deals Slash DMG equal to {damage}% of Melee ATK to the enemy.

      On a successful hit, if the target has [Traces of Mana], applies [Mana Disruption] to enemies within a 6m radius for 1R.
      
      - [Traces of Mana]: When hit, applies [Mana Fracture] for 1R. This effect for Clara.
      - [Mana Disruption]: Reduces Slash DEF by {slashDef} and prevents counterattacks.
      Stacks up to 5 times. This effect increases by up to 2000% when Crit Rate reaches 200%.

      At EX2, [Mana Disruption] reduces Slash DEF by an additional 20.`,
      damage: { stat: "meleeAtk", percent: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190], damageType: "Slash" },
      values: {
        slashDef: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
      },
    },
    {
      id: "what-a-mess",
      name: "What a Mess!",
      type: "Active",
      ap: 60,
      cooldown: 0,
      icon: "/skills/charlotte/s1.webp",
      description: `A torrent of mysterious objects spills out from within.
      Deals Slash DMG equal to {damage}% of Melee ATK to enemies within a 6m radius.

      On a successful hit, applies [Traces of Mana] to enemies for 1R and [Mana Refinement] to all allies for 1R.
      
      - [Traces of Mana]: When hit, applies [Mana Fracture] for 1R. This effect for Clara.
      - [Mana Refinement]: Increases Crit Rate by {critRate}%. Stacks up to 200 times.`,
      damage: { stat: "meleeAtk", percent: [240, 264, 288, 312, 336, 360, 384, 408, 432, 456], damageType: "Slash" },
      values: {
        critRate: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
      },
    },
    {   
      id: "devastating-cleanup",
      name: "Devastating Cleanup",
      type: "Passive",
      icon: "/skills/charlotte/p.webp",
      description: `On attack, deals Additional Slash DMG equal to {damage}% of Melee ATK to all enemies with 5 stacks of [Mana Disruption].

      [BASIC ATTACK]
      - [Mana Disruption]: Reduces Slash DEF by {slashDef} and prevents counterattacks.
      Stacks up to 5 times. This effect increases by up to 2000% when Crit Rate reaches 200%. 

      At EX4, the Additional Slash DMG increases by an amount equal to 100% of Melee ATK.`,
      damage: { stat: "meleeAtk", percent: [100, 120, 140, 160, 180, 200, 220, 240, 260, 280], damageType: "Slash", label: "Additional Slash DMG" },
    },
    {
      id: "devoted-love",
      name: "Devoted Love",
      type: "Active",
      ap: 0,
      cooldown: 0,
      icon: "/skills/charlotte/s2.webp",
      description: `Grants an ally AP equal to {ap}% of the user's AP. Then gains [Resting].
      
      - [Resting]: AP is fixed at 0 until the end of the round.

      At EX6, grants additional AP equal to 50% of the user's AP.`,
      values: {
        ap: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
      },
    },
  ],

  weaponType: "Mana Shard",

  basic: { str: 11, tec: 8, int: 9, vit: 10, agi: 5 },

  gradeGains: {
    EX1: { str: 3, tec: 1 },
    EX2: { tec: 1, vit: 1, agi: 1 },
    EX3: { str: 4, tec: 1 },
    EX4: { tec: 1, vit: 1, agi: 1 },
    EX5: { str: 5, tec: 1 },
    EX6: { tec: 1, vit: 1, agi: 1 },
  },

  traits: [
    "royal-bond-charlotte",
    "nannys-heart",
    "iris",
    "interested-slash",
    "berserking",
    "doom",
    "desperate",
  ],

  manual: {
    spd: 50,
    startApSeen: { value: 100, grade: "EX" },
  },

  profile: {
    age: "???",
    race: "Bio-Construct Model: Iris",
    homeland: "Noctis Nebula, Kaisersberg Empire",
    height: "158cm",
    birthday: "April, 11th",
    bwh: "96(M)-49-96",
    story: `Charlotte was one of the Bio-Construct Model: Iris maids created through the Empire’s arcane engineering to serve the imperial family. As a senior maid, she was entrusted with raising the imperial children.

    With her sunny disposition and gentle voice, Charlotte had a way of making every child in her care feel loved. The warmth and understanding she showed her young charges made her a role model for her fellow maids.

    Despite her seniority, Charlotte was always quick to offer her sisters a hand with the housework whenever she had a moment to spare. Her sisters were usually just as quick to talk her out of it. So hopeless was Charlotte at housekeeping that a room somehow always needed more cleaning after she’d taken a broom to it.

    When the Empire fell to the Abominations, Maximilia entrusted the Palace of the Spring Breeze to Charlotte before leading the refugees to safety. Charlotte and her sisters stayed behind to defend the palace.

    Some time later, Charlotte was finally reunited with Maximilia. She accompanied Clara to Neo Seoul, where she became one of the Human God’s Vanguards. Now, at the Sanctuary, Charlotte spends her days happily fussing over the Human God and the princesses, every bit the loving, scatterbrained mother she’s always been. For Charlotte, it feels as though those days at the palace, the happiest of her life, have come again.`,
    pv: [
      {
        source: "youtube",
        url: "https://youtu.be/5ftjOtRddOo?si=9jmoEI2kL7QJiQAy",
        title: "Official PV",
      },
      {
        source: "x",
        url: "https://x.com/_horizonwalker/status/2132400385449164892",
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
    { gift: "anti-aging-skincare-product", value: 40 },
    { gift: "luxury-bag", value: 60 },
  ],
};
