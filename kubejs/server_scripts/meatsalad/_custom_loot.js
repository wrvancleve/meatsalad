const CUSTOM_LOOT = {}

CUSTOM_LOOT.lootQuality = {
  basic: {
    tier1: { weight: 600, quality: 0 },
    tier2: { weight: 320, quality: 2 },
    tier3: { weight: 80, quality: 4 },
  },
  standard: {
    tier1: { weight: 500, quality: 0 },
    tier2: { weight: 400, quality: 5 },
    tier3: { weight: 100, quality: 7 },
  },
  enhanced: {
    tier1: { weight: 300, quality: 0 },
    tier2: { weight: 450, quality: 6 },
    tier3: { weight: 250, quality: 7 },
  },
  advanced: {
    tier1: { weight: 150, quality: 0 },
    tier2: { weight: 450, quality: 18 },
    tier3: { weight: 400, quality: 22 },
  },
  superior: {
    tier1: { weight: 100, quality: 0 },
    tier2: { weight: 350, quality: 23 },
    tier3: { weight: 550, quality: 27 },
  },
  premium: {
    tier1: { weight: 20, quality: 0 },
    tier2: { weight: 180, quality: 9 },
    tier3: { weight: 800, quality: 91 },
  },
}

const createLootEntryFactory = (createEntry, defaultProps) => {
  const defaults = Object.assign({}, defaultProps || {})
  return (props) => {
    const entryProps = Object.assign({}, defaults, props || {})
    return createEntry(entryProps)
  }
}
const createItemLootEntryFactory = (id, defaultProps) => {
  return createLootEntryFactory((props) => ItemLootEntry(id, props), defaultProps)
}
const createModTableLootEntryFactory = (type, name, defaultProps) => {
  return createLootEntryFactory((props) => ModTableLootEntry(type, name, props), defaultProps)
}

CUSTOM_LOOT.entries = {
  affixMaterials: {
    common: createItemLootEntryFactory("apotheosis:common_material", { count: [2, 6] }),
    uncommon: createItemLootEntryFactory("apotheosis:uncommon_material", { count: [2, 6] }),
    rare: createItemLootEntryFactory("apotheosis:rare_material", { count: [2, 6] }),
    epic: createItemLootEntryFactory("apotheosis:epic_material", { count: [2, 6] }),
    mythic: createItemLootEntryFactory("apotheosis:mythic_material", { count: [2, 6] }),
    basic: createModTableLootEntryFactory("affix_materials", "basic"),
    standard: createModTableLootEntryFactory("affix_materials", "standard"),
    enhanced: createModTableLootEntryFactory("affix_materials", "enhanced"),
    advanced: createModTableLootEntryFactory("affix_materials", "advanced"),
    superior: createModTableLootEntryFactory("affix_materials", "superior"),
    premium: createModTableLootEntryFactory("affix_materials", "premium"),
  },
  gems: {
    basic: createModTableLootEntryFactory("gems", "basic"),
    standard: createModTableLootEntryFactory("gems", "standard"),
    enhanced: createModTableLootEntryFactory("gems", "enhanced"),
    advanced: createModTableLootEntryFactory("gems", "advanced"),
    superior: createModTableLootEntryFactory("gems", "superior"),
    premium: createModTableLootEntryFactory("gems", "premium"),
    basicMagic: createModTableLootEntryFactory("gems", "basic_magic"),
    standardMagic: createModTableLootEntryFactory("gems", "standard_magic"),
    enhancedMagic: createModTableLootEntryFactory("gems", "enhanced_magic"),
    advancedMagic: createModTableLootEntryFactory("gems", "advanced_magic"),
    superiorMagic: createModTableLootEntryFactory("gems", "superior_magic"),
    premiumMagic: createModTableLootEntryFactory("gems", "premium_magic"),
  },
  enchantedBooks: {
    randomSingle: createModTableLootEntryFactory("enchanted_books", "random_single"),
    randomSingleTreasure: createModTableLootEntryFactory("enchanted_books", "random_single_treasure"),
  },
  ink: {
    common: createItemLootEntryFactory("irons_spellbooks:common_ink"),
    uncommon: createItemLootEntryFactory("irons_spellbooks:uncommon_ink"),
    rare: createItemLootEntryFactory("irons_spellbooks:rare_ink"),
    epic: createItemLootEntryFactory("irons_spellbooks:epic_ink"),
    legendary: createItemLootEntryFactory("irons_spellbooks:legendary_ink"),
    basic: createModTableLootEntryFactory("ink", "basic"),
    standard: createModTableLootEntryFactory("ink", "standard"),
    enhanced: createModTableLootEntryFactory("ink", "enhanced"),
    advanced: createModTableLootEntryFactory("ink", "advanced"),
    superior: createModTableLootEntryFactory("ink", "superior"),
    premium: createModTableLootEntryFactory("ink", "premium"),
  },
  spellResources: {
    basic: createModTableLootEntryFactory("spell_resources", "basic"),
    standard: createModTableLootEntryFactory("spell_resources", "standard"),
    enhanced: createModTableLootEntryFactory("spell_resources", "enhanced"),
    advanced: createModTableLootEntryFactory("spell_resources", "advanced"),
    superior: createModTableLootEntryFactory("spell_resources", "superior"),
    premium: createModTableLootEntryFactory("spell_resources", "premium"),
  },
  runeStone: createItemLootEntryFactory("irons_spellbooks:blank_rune"),
  exp: createItemLootEntryFactory("create:experience_nugget", { count: [1, 4] }),
  meritCoin: createItemLootEntryFactory("meatsalad:merit_coin"),
  hearts: {
    red: createItemLootEntryFactory("bhc:red_heart"),
  },
  gates: {
    random: createModTableLootEntryFactory("gates", "random"),
    specific: (id, props) => {
      props = Object.assign({}, props || {})
      const setComponentsFunction = getSetComponentsFunction({
        "gateways:gateway": id,
      })
      props.functions = (props.functions || []).concat([setComponentsFunction])
      return ItemLootEntry("gateways:gate_pearl", props)
    },
  },
  forgottenHeart: createItemLootEntryFactory("meatsalad:heart_of_the_forgotten"),
  mysteryGoo: createItemLootEntryFactory("meatsalad:mystery_goo"),
  gatewayResources: {
    random: createModTableLootEntryFactory("gateway_resources", "random"),
  },
  nebulaDust: createItemLootEntryFactory("meatsalad:nebula_dust", { count: [2, 8] }),
  darkMatter: createItemLootEntryFactory("meatsalad:dark_matter"),
  illusion: {
    lost: createItemLootEntryFactory("meatsalad:lost_illusion"),
    manifest: createItemLootEntryFactory("meatsalad:manifest_illusion"),
  },
  sanguinite: createItemLootEntryFactory("meatsalad:sanguinite"),
  luminite: createItemLootEntryFactory("meatsalad:luminite"),
  exodium: createItemLootEntryFactory("meatsalad:exodium"),
}

CUSTOM_LOOT.entryGroups = {
  bonus: {
    basic: [
      CUSTOM_LOOT.entries.exp(),
      CUSTOM_LOOT.entries.affixMaterials.basic(),
      CUSTOM_LOOT.entries.enchantedBooks.randomSingleTreasure(),
      CUSTOM_LOOT.entries.gems.basic(),
      CUSTOM_LOOT.entries.spellResources.basic(),
      CUSTOM_LOOT.entries.hearts.red(),
      CUSTOM_LOOT.entries.forgottenHeart(),
    ],
    standard: [
      CUSTOM_LOOT.entries.exp(),
      CUSTOM_LOOT.entries.affixMaterials.standard(),
      CUSTOM_LOOT.entries.enchantedBooks.randomSingleTreasure(),
      CUSTOM_LOOT.entries.gems.standard(),
      CUSTOM_LOOT.entries.spellResources.standard(),
      CUSTOM_LOOT.entries.hearts.red(),
      CUSTOM_LOOT.entries.forgottenHeart(),
      CUSTOM_LOOT.entries.gatewayResources.random(),
    ],
    enhanced: [
      CUSTOM_LOOT.entries.exp(),
      CUSTOM_LOOT.entries.affixMaterials.enhanced(),
      CUSTOM_LOOT.entries.enchantedBooks.randomSingleTreasure(),
      CUSTOM_LOOT.entries.gems.enhanced(),
      CUSTOM_LOOT.entries.spellResources.enhanced(),
      CUSTOM_LOOT.entries.hearts.red(),
      CUSTOM_LOOT.entries.forgottenHeart(),
      CUSTOM_LOOT.entries.gatewayResources.random(),
    ],
    advanced: [
      CUSTOM_LOOT.entries.exp(),
      CUSTOM_LOOT.entries.affixMaterials.advanced(),
      CUSTOM_LOOT.entries.enchantedBooks.randomSingleTreasure(),
      CUSTOM_LOOT.entries.gems.advanced(),
      CUSTOM_LOOT.entries.spellResources.advanced(),
      CUSTOM_LOOT.entries.hearts.red(),
      CUSTOM_LOOT.entries.forgottenHeart(),
      CUSTOM_LOOT.entries.gatewayResources.random(),
      CUSTOM_LOOT.entries.nebulaDust(),
      CUSTOM_LOOT.entries.darkMatter(),
    ],
    superior: [
      CUSTOM_LOOT.entries.exp(),
      CUSTOM_LOOT.entries.affixMaterials.superior(),
      CUSTOM_LOOT.entries.enchantedBooks.randomSingleTreasure(),
      CUSTOM_LOOT.entries.gems.superior(),
      CUSTOM_LOOT.entries.spellResources.superior(),
      CUSTOM_LOOT.entries.hearts.red(),
      CUSTOM_LOOT.entries.forgottenHeart(),
      CUSTOM_LOOT.entries.gatewayResources.random(),
      CUSTOM_LOOT.entries.nebulaDust(),
      CUSTOM_LOOT.entries.darkMatter(),
    ],
    premium: [
      CUSTOM_LOOT.entries.exp(),
      CUSTOM_LOOT.entries.affixMaterials.premium(),
      CUSTOM_LOOT.entries.enchantedBooks.randomSingleTreasure(),
      CUSTOM_LOOT.entries.gems.premium(),
      CUSTOM_LOOT.entries.spellResources.premium(),
      CUSTOM_LOOT.entries.hearts.red(),
      CUSTOM_LOOT.entries.forgottenHeart(),
      CUSTOM_LOOT.entries.gatewayResources.random(),
      CUSTOM_LOOT.entries.nebulaDust(),
      CUSTOM_LOOT.entries.darkMatter(),
    ],
  },
}

const createLootPoolFactory = (entries, defaultProps) => {
  defaultProps = defaultProps || {}
  return (props) => {
    props = props || {}
    const poolProps = Object.assign({}, defaultProps, props)
    return WeightedLootPool(entries, poolProps)
  }
}
const createChanceLootPoolFactory = (entry, defaultProps) => {
  const defaults = Object.assign({}, defaultProps || {})
  const defaultChance = defaults.chance
  const defaultChanceQuality = defaults.chanceQuality
  delete defaults.chance
  delete defaults.chanceQuality

  return (props) => {
    props = Object.assign({}, props || {})
    const chance = props.chance || defaultChance
    delete props.chance
    const chanceQuality = props.chanceQuality || defaultChanceQuality
    delete props.chanceQuality
    const entryChanceProps = { weight: chance }
    if (chanceQuality != null) entryChanceProps.quality = chanceQuality
    const poolProps = Object.assign({}, defaults, props)
    return ChanceLootPool([Object.assign(entry, entryChanceProps)], poolProps)
  }
}
const createGatewayResourcesWithGatePoolFactory = (defaultProps) => {
  defaultProps = defaultProps || {}
  return (gatewayId, props) => {
    props = props || {}
    const entries = [
      CUSTOM_LOOT.entries.gates.specific(gatewayId),
      CUSTOM_LOOT.entries.gates.random(),
      CUSTOM_LOOT.entries.mysteryGoo({ weight: 4 }),
    ]
    const poolProps = Object.assign({}, defaultProps, props)
    return WeightedLootPool(entries, poolProps)
  }
}
const createChanceGatewayResourcesWithGatePoolFactory = (defaultProps) => {
  const defaults = Object.assign({}, defaultProps || {})
  const defaultChance = defaults.chance
  const defaultChanceQuality = defaults.chanceQuality

  delete defaults.chance
  delete defaults.chanceQuality

  return (gatewayId, props) => {
    props = Object.assign({}, props || {})

    const chance = props.chance !== undefined ? props.chance : defaultChance
    const chanceQuality = props.chanceQuality !== undefined ? props.chanceQuality : defaultChanceQuality

    delete props.chance
    delete props.chanceQuality

    const createEntryProps = (weight) => {
      const entryProps = { weight: weight }
      if (chanceQuality != null) entryProps.quality = chanceQuality
      return entryProps
    }

    const entries = [
      CUSTOM_LOOT.entries.gates.specific(gatewayId, createEntryProps(chance / 6)),
      CUSTOM_LOOT.entries.gates.random(createEntryProps(chance / 6)),
      CUSTOM_LOOT.entries.mysteryGoo(createEntryProps(chance * (2 / 3))),
    ]

    const poolProps = Object.assign({}, defaults, props)
    return ChanceLootPool(entries, poolProps)
  }
}

CUSTOM_LOOT.pools = {
  affixMaterials: {
    basic: createLootPoolFactory([CUSTOM_LOOT.entries.affixMaterials.basic()]),
    basicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.affixMaterials.basic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    standard: createLootPoolFactory([CUSTOM_LOOT.entries.affixMaterials.standard()]),
    standardChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.affixMaterials.standard(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    enhanced: createLootPoolFactory([CUSTOM_LOOT.entries.affixMaterials.enhanced()]),
    enhancedChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.affixMaterials.enhanced(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    advanced: createLootPoolFactory([CUSTOM_LOOT.entries.affixMaterials.advanced()]),
    advancedChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.affixMaterials.advanced(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    superior: createLootPoolFactory([CUSTOM_LOOT.entries.affixMaterials.superior()]),
    superiorChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.affixMaterials.superior(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    premium: createLootPoolFactory([CUSTOM_LOOT.entries.affixMaterials.premium()]),
    premiumChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.affixMaterials.premium(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
  },
  gems: {
    basic: createLootPoolFactory([CUSTOM_LOOT.entries.gems.basic()]),
    basicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.basic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    standard: createLootPoolFactory([CUSTOM_LOOT.entries.gems.standard()]),
    standardChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.standard(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    enhanced: createLootPoolFactory([CUSTOM_LOOT.entries.gems.enhanced()]),
    enhancedChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.enhanced(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    advanced: createLootPoolFactory([CUSTOM_LOOT.entries.gems.advanced()]),
    advancedChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.advanced(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    superior: createLootPoolFactory([CUSTOM_LOOT.entries.gems.superior()]),
    superiorChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.superior(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    premium: createLootPoolFactory([CUSTOM_LOOT.entries.gems.premium()]),
    premiumChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.premium(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    basicMagic: createLootPoolFactory([CUSTOM_LOOT.entries.gems.basicMagic()]),
    basicMagicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.basicMagic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    standardMagic: createLootPoolFactory([CUSTOM_LOOT.entries.gems.standardMagic()]),
    standardMagicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.standardMagic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    enhancedMagic: createLootPoolFactory([CUSTOM_LOOT.entries.gems.enhancedMagic()]),
    enhancedMagicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.enhancedMagic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    advancedMagic: createLootPoolFactory([CUSTOM_LOOT.entries.gems.advancedMagic()]),
    advancedMagicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.advancedMagic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    superiorMagic: createLootPoolFactory([CUSTOM_LOOT.entries.gems.superiorMagic()]),
    superiorMagicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.superiorMagic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    premiumMagic: createLootPoolFactory([CUSTOM_LOOT.entries.gems.premiumMagic()]),
    premiumMagicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gems.premiumMagic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
  },
  enchantedBooks: {
    randomSingle: createLootPoolFactory([CUSTOM_LOOT.entries.enchantedBooks.randomSingle()]),
    randomSingleChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.enchantedBooks.randomSingle(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    randomSingleTreasure: createLootPoolFactory([CUSTOM_LOOT.entries.enchantedBooks.randomSingleTreasure()]),
    randomSingleTreasureChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.enchantedBooks.randomSingleTreasure(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
  },
  ink: {
    basic: createLootPoolFactory([CUSTOM_LOOT.entries.ink.basic()]),
    basicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.ink.basic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    standard: createLootPoolFactory([CUSTOM_LOOT.entries.ink.standard()]),
    standardChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.ink.standard(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    enhanced: createLootPoolFactory([CUSTOM_LOOT.entries.ink.enhanced()]),
    enhancedChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.ink.enhanced(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    advanced: createLootPoolFactory([CUSTOM_LOOT.entries.ink.advanced()]),
    advancedChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.ink.advanced(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    superior: createLootPoolFactory([CUSTOM_LOOT.entries.ink.superior()]),
    superiorChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.ink.superior(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    premium: createLootPoolFactory([CUSTOM_LOOT.entries.ink.premium()]),
    premiumChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.ink.premium(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
  },
  spellResources: {
    basic: createLootPoolFactory([CUSTOM_LOOT.entries.spellResources.basic()]),
    basicChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.spellResources.basic(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    standard: createLootPoolFactory([CUSTOM_LOOT.entries.spellResources.standard()]),
    standardChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.spellResources.standard(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    enhanced: createLootPoolFactory([CUSTOM_LOOT.entries.spellResources.enhanced()]),
    enhancedChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.spellResources.enhanced(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    advanced: createLootPoolFactory([CUSTOM_LOOT.entries.spellResources.advanced()]),
    advancedChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.spellResources.advanced(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    superior: createLootPoolFactory([CUSTOM_LOOT.entries.spellResources.superior()]),
    superiorChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.spellResources.superior(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    premium: createLootPoolFactory([CUSTOM_LOOT.entries.spellResources.premium()]),
    premiumChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.spellResources.premium(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
  },
  runeStone: {
    chance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.runeStone(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    guaranteed: createLootPoolFactory([CUSTOM_LOOT.entries.runeStone()]),
  },
  exp: {
    chance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.exp(), {
      chance: 15.0,
      chanceQuality: 0.5,
    }),
    guaranteed: createLootPoolFactory([CUSTOM_LOOT.entries.exp()]),
  },
  meritCoin: {
    guaranteed: createLootPoolFactory([CUSTOM_LOOT.entries.meritCoin()]),
  },
  hearts: {
    red: createChanceLootPoolFactory(CUSTOM_LOOT.entries.hearts.red(), {
      chance: 15.0,
      chanceQuality: 0.5,
    }),
    yellow: createLootPoolFactory([ItemLootEntry("bhc:yellow_heart")]),
    green: createLootPoolFactory([ItemLootEntry("bhc:green_heart")]),
    blue: createLootPoolFactory([ItemLootEntry("bhc:blue_heart")]),
  },
  endEyes: {},
  forgottenHeart: {
    chance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.forgottenHeart(), {
      chance: 20.0,
      chanceQuality: 0.5,
    }),
    guaranteed: createLootPoolFactory([CUSTOM_LOOT.entries.forgottenHeart()]),
  },
  gates: {
    random: createLootPoolFactory([CUSTOM_LOOT.entries.gates.random()]),
    randomChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gates.random(), {
      chance: 15.0,
      chanceQuality: 0.5,
    }),
  },
  mysteryGoo: createLootPoolFactory([CUSTOM_LOOT.entries.mysteryGoo()]),
  gatewayResources: {
    random: createLootPoolFactory([CUSTOM_LOOT.entries.gatewayResources.random()]),
    randomChance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.gatewayResources.random(), {
      chance: 25.0,
      chanceQuality: 0.5,
    }),
    randomWithGate: createGatewayResourcesWithGatePoolFactory(),
    randomChanceWithGate: createChanceGatewayResourcesWithGatePoolFactory({
      chance: 25.0,
      chanceQuality: 0.5,
    }),
  },
  darkMatter: {
    chance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.darkMatter(), {
      chance: 10.0,
      chanceQuality: 0.5,
    }),
    guaranteed: createLootPoolFactory([CUSTOM_LOOT.entries.darkMatter()]),
  },
  nebulaDust: {
    chance: createChanceLootPoolFactory(CUSTOM_LOOT.entries.nebulaDust(), {
      chance: 35.0,
      chanceQuality: 0.5,
    }),
    guaranteed: createLootPoolFactory([CUSTOM_LOOT.entries.nebulaDust()]),
  },
  illusion: {
    lost: createLootPoolFactory([CUSTOM_LOOT.entries.illusion.lost()]),
    manifest: createLootPoolFactory([CUSTOM_LOOT.entries.illusion.manifest()]),
  },
  bonusLoot: {
    basic: createLootPoolFactory(CUSTOM_LOOT.entryGroups.bonus.basic, {
      rolls: [1, 2],
      bonusRolls: 0.05,
    }),
    standard: createLootPoolFactory(CUSTOM_LOOT.entryGroups.bonus.standard, {
      rolls: [1, 2],
      bonusRolls: 0.05,
    }),
    enhanced: createLootPoolFactory(CUSTOM_LOOT.entryGroups.bonus.enhanced, {
      rolls: [1, 2],
      bonusRolls: 0.05,
    }),
    advanced: createLootPoolFactory(CUSTOM_LOOT.entryGroups.bonus.advanced, {
      rolls: [1, 2],
      bonusRolls: 0.05,
    }),
    superior: createLootPoolFactory(CUSTOM_LOOT.entryGroups.bonus.superior, {
      rolls: [1, 2],
      bonusRolls: 0.05,
    }),
    premium: createLootPoolFactory(CUSTOM_LOOT.entryGroups.bonus.premium, {
      rolls: [1, 2],
      bonusRolls: 0.05,
    }),
  },
  sanguinite: createLootPoolFactory([CUSTOM_LOOT.entries.sanguinite()]),
  luminite: createLootPoolFactory([CUSTOM_LOOT.entries.luminite()]),
  exodium: createLootPoolFactory([CUSTOM_LOOT.entries.exodium()]),
}

END_EYES.forEach((eye) => {
  if (["old", "nether"].includes(eye)) {
    CUSTOM_LOOT.pools.endEyes[eye] = createChanceLootPoolFactory(ItemLootEntry(`endrem:${eye}_eye`), {
      chance: 35.0,
      chanceQuality: 1.0,
    })
  } else {
    CUSTOM_LOOT.pools.endEyes[eye] = createLootPoolFactory([ItemLootEntry(`endrem:${eye}_eye`)])
  }
})

CUSTOM_LOOT.poolGroups = {
  general: {
    basic: [],
    standard: [],
    enhanced: [],
    advanced: [],
    superior: [],
    premium: [],
  },
  injections: {
    wither: [
      // ItemLootPool("minecraft:nether_star"),
      CUSTOM_LOOT.pools.endEyes.wither(),
      CUSTOM_LOOT.pools.hearts.yellow(),
      CUSTOM_LOOT.pools.meritCoin.guaranteed(),
    ],
  },
}
