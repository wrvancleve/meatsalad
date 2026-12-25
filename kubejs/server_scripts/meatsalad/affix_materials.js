const AFFIX_RARITIES = new OrderedEnum([
  { name: "common", item: "apotheosis:common_material" },
  {
    name: "uncommon",
    item: "apotheosis:uncommon_material",
    catalyst: "#c:ingots/copper",
    minAffixCount: 2,
  },
  {
    name: "rare",
    item: "apotheosis:rare_material",
    catalyst: "#c:gems/diamond",
    minAffixCount: 2,
  },
  {
    name: "epic",
    item: "apotheosis:epic_material",
    catalyst: "minecraft:netherite_scrap",
    minAffixCount: 2,
  },
  {
    name: "mythic",
    item: "apotheosis:mythic_material",
    catalyst: "meatsalad:dark_matter",
    minAffixCount: 3,
  },
  {
    name: "ancient",
    item: "ancientreforging:ancient_material",
    catalyst: "meatsalad:sanguinite",
    minAffixCount: 3,
  },
  {
    name: "celestial",
    item: "ancientreforging:celestial_material",
    catalyst: "meatsalad:luminite",
    minAffixCount: 3,
  },
  {
    name: "empyrean",
    item: "ancientreforging:empyrean_material",
    catalyst: "meatsalad:genesis_crystal_fragment",
    minAffixCount: 3,
  },
])

ServerEvents.tags("item", (event) => {
  AFFIX_RARITIES.to(AFFIX_RARITIES.CELESTIAL).forEach((rarity) =>
    event.add("meatsalad:non_empyrean_rarity_materials", rarity.item)
  )
})

ServerEvents.recipes((event) => {
  const elevateRarityMaterial = (inputRarity, outputRarity, isTranscending) => {
    let inputItemId = inputRarity.item
    let resultItemId = outputRarity.item
    let resultCount = outputRarity.minAffixCount

    elevate(
      event,
      inputItemId,
      resultCount,
      resultItemId,
      resultCount,
      isTranscending,
      `${resultItemId.split(":")[1]}_from_${inputItemId.split(":")[1]}`
    )
  }
  const nucleosynthesizeRarityMaterial = (inputRarity) => {
    nucleosynthesize(
      event,
      Ingredient.of(inputRarity.item),
      Item.of(AFFIX_RARITIES.EMPYREAN.item),
      null,
      null,
      `empyrean_material_from_${inputRarity.item.split(":")[1]}`
    )
  }

  // Upgrade affix materials with Catalyst
  for (let rarity of AFFIX_RARITIES.to(AFFIX_RARITIES.CELESTIAL)) {
    let nextRarity = rarity.next()

    // TODO: Maybe allow ascension upgrade to next rarity?
    // if (rarity < RARITY.CELESTIAL) {
    //   elevateRarityMaterial(rarity, nextRarity, false)
    // }

    energize(
      event,
      Array(nextRarity.minAffixCount).fill(Ingredient.of(rarity.item)).concat(Ingredient.of(nextRarity.catalyst)),
      20000,
      Item.of(`${nextRarity.minAffixCount}x ${nextRarity.item}`)
    )

    // TODO: Maybe allow nucleosynthesize to some rarity?
    // nucleosynthesizeRarityMaterial(rarity)
  }

  // TODO: Maybe allow transcendence upgrade to some rarity?
  // elevate(
  //   event,
  //   "#apotheosis:rarity_materials",
  //   3,
  //   "ancientreforging:ancient_material",
  //   3,
  //   true,
  //   "ancient_material_from_rarity_materials"
  // )

  zenith(
    event,
    "#meatsalad:non_empyrean_rarity_materials",
    AFFIX_RARITIES.EMPYREAN.item,
    "empyrean_material_from_rarity_materials"
  )

  zenith(
    event,
    "apotheosis:sigil_of_supremacy",
    "apotheosis:sigil_of_sovereignty",
    "sigil_of_sovereignty_from_sigil_of_supremacy"
  )
})

LootJS.lootTables((event) => {
  const TABLES = {
    basic: [
      CUSTOM_LOOT.entries.affixMaterials.common(CUSTOM_LOOT.lootQuality.basic.tier1),
      CUSTOM_LOOT.entries.affixMaterials.uncommon(CUSTOM_LOOT.lootQuality.basic.tier2),
      CUSTOM_LOOT.entries.affixMaterials.rare(CUSTOM_LOOT.lootQuality.basic.tier3),
    ],
    standard: [
      CUSTOM_LOOT.entries.affixMaterials.uncommon(CUSTOM_LOOT.lootQuality.standard.tier1),
      CUSTOM_LOOT.entries.affixMaterials.rare(CUSTOM_LOOT.lootQuality.standard.tier2),
      CUSTOM_LOOT.entries.affixMaterials.epic(CUSTOM_LOOT.lootQuality.standard.tier3),
    ],
    enhanced: [
      CUSTOM_LOOT.entries.affixMaterials.uncommon(CUSTOM_LOOT.lootQuality.enhanced.tier1),
      CUSTOM_LOOT.entries.affixMaterials.rare(CUSTOM_LOOT.lootQuality.enhanced.tier2),
      CUSTOM_LOOT.entries.affixMaterials.epic(CUSTOM_LOOT.lootQuality.enhanced.tier3),
    ],
    advanced: [
      CUSTOM_LOOT.entries.affixMaterials.rare(CUSTOM_LOOT.lootQuality.advanced.tier1),
      CUSTOM_LOOT.entries.affixMaterials.epic(CUSTOM_LOOT.lootQuality.advanced.tier2),
      CUSTOM_LOOT.entries.affixMaterials.mythic(CUSTOM_LOOT.lootQuality.advanced.tier3),
    ],
    superior: [
      CUSTOM_LOOT.entries.affixMaterials.rare(CUSTOM_LOOT.lootQuality.superior.tier1),
      CUSTOM_LOOT.entries.affixMaterials.epic(CUSTOM_LOOT.lootQuality.superior.tier2),
      CUSTOM_LOOT.entries.affixMaterials.mythic(CUSTOM_LOOT.lootQuality.superior.tier3),
    ],
    premium: [
      CUSTOM_LOOT.entries.affixMaterials.rare(CUSTOM_LOOT.lootQuality.premium.tier1),
      CUSTOM_LOOT.entries.affixMaterials.epic(CUSTOM_LOOT.lootQuality.premium.tier2),
      CUSTOM_LOOT.entries.affixMaterials.mythic(CUSTOM_LOOT.lootQuality.premium.tier3),
    ],
  }

  for (const [tableName, entries] of Object.entries(TABLES)) {
    event.create(`meatsalad:affix_materials/${tableName}`).createPool((pool) => {
      addEntriesToPool(pool, entries)
    })
  }
})
