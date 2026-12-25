const GEM_PURITIES = new OrderedEnum([
  { name: "cracked" },
  { name: "chipped" },
  { name: "flawed" },
  { name: "normal" },
  { name: "flawless" },
  { name: "perfect" },
])

const GEMS = {
  core: [
    { id: "apotheosis:core/ballast", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/brawlers", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/breach", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/combatant", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/guardian", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/lightning", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/lunar", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/samurai", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/slipstream", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/solar", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/splendor", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/tyrannical", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:core/warlord", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    { id: "meatsalad:core/prosperity", minPurity: GEM_PURITIES.FLAWED, perfectAddition: "meatsalad:dark_matter" },
  ],
  special: [
    { id: "apotheosis:overworld/earth", minPurity: GEM_PURITIES.FLAWED, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:overworld/royalty", minPurity: GEM_PURITIES.FLAWED, perfectAddition: "meatsalad:dark_matter" },
    {
      id: "apotheosis:overworld/verdant_ruin",
      minPurity: GEM_PURITIES.FLAWED,
      perfectAddition: "meatsalad:luminite",
    },
    { id: "apotheosis:the_end/endersurge", minPurity: GEM_PURITIES.FLAWLESS, perfectAddition: "meatsalad:dark_matter" },
    { id: "apotheosis:the_end/mageslayer", minPurity: GEM_PURITIES.NORMAL, perfectAddition: "meatsalad:dark_matter" },
    {
      id: "apotheosis:the_nether/blood_lord",
      minPurity: GEM_PURITIES.FLAWED,
      perfectAddition: "meatsalad:luminite",
    },
    { id: "apotheosis:the_nether/inferno", minPurity: GEM_PURITIES.FLAWED, perfectAddition: "meatsalad:dark_matter" },
    {
      id: "apotheosis:the_nether/molten_breach",
      minPurity: GEM_PURITIES.FLAWED,
      perfectAddition: "meatsalad:luminite",
    },
  ],
  magic: [
    {
      id: "irons_apothic:core/bloody_pearl",
      minPurity: GEM_PURITIES.CRACKED,
      perfectAddition: "meatsalad:luminite",
    },
    {
      id: "irons_apothic:core/celsius_tear",
      minPurity: GEM_PURITIES.CRACKED,
      perfectAddition: "meatsalad:luminite",
    },
    {
      id: "irons_apothic:core/charged_lodestone",
      minPurity: GEM_PURITIES.CRACKED,
      perfectAddition: "meatsalad:luminite",
    },
    {
      id: "irons_apothic:core/dragonfire_spessartite",
      minPurity: GEM_PURITIES.CRACKED,
      perfectAddition: "meatsalad:luminite",
    },
    {
      id: "irons_apothic:core/effervescent_brimstone",
      minPurity: GEM_PURITIES.CRACKED,
      perfectAddition: "meatsalad:luminite",
    },
    { id: "irons_apothic:core/golems_onyx", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    {
      id: "irons_apothic:core/luminous_opal",
      minPurity: GEM_PURITIES.CRACKED,
      perfectAddition: "meatsalad:luminite",
    },
    { id: "irons_apothic:core/mossy_agate", minPurity: GEM_PURITIES.CRACKED, perfectAddition: "meatsalad:dark_matter" },
    {
      id: "irons_apothic:core/void_umbalite",
      minPurity: GEM_PURITIES.CRACKED,
      perfectAddition: "meatsalad:luminite",
    },
    {
      id: "irons_apothic:core/whispering_tentaculite",
      minPurity: GEM_PURITIES.CRACKED,
      perfectAddition: "meatsalad:luminite",
    },
  ],
  /*
  { id: "meatsalad:boss/blood_tyrant", minPurity: GEM_PURITIES.NORMAL, perfectAddition: "meatsalad:dark_matter" },
  { id: "meatsalad:boss/fallen_warrior", minPurity: GEM_PURITIES.NORMAL, perfectAddition: "meatsalad:dark_matter" },
  { id: "meatsalad:boss/guardian_of_hell", minPurity: GEM_PURITIES.NORMAL, perfectAddition: "meatsalad:dark_matter" },
  { id: "meatsalad:boss/howling_storm", minPurity: GEM_PURITIES.NORMAL, perfectAddition: "meatsalad:dark_matter" },
  { id: "meatsalad:boss/ruler_of_abyss", minPurity: GEM_PURITIES.NORMAL, perfectAddition: "meatsalad:dark_matter" },
  { id: "meatsalad:boss/void_guardian", minPurity: GEM_PURITIES.NORMAL, perfectAddition: "meatsalad:dark_matter" },
  { id: "meatsalad:boss/withered_sentinel", minPurity: GEM_PURITIES.NORMAL, perfectAddition: "meatsalad:dark_matter" },
  */
}

ServerEvents.tags("item", (event) => {
  event.add("meatsalad:non_superior_sigils_of_socketing", [
    "apotheosis:sigil_of_socketing",
    "meatsalad:sigil_of_greater_socketing",
  ])
  event.add("apotheosis:sigils_of_socketing", [
    "#meatsalad:non_superior_sigils_of_socketing",
    "meatsalad:sigil_of_superior_socketing",
  ])
})

ServerEvents.recipes((event) => {
  const elevateGem = (gem, inputPurity, outputPurity, isTranscending) => {
    elevate(
      event,
      `apotheosis:gem[apotheosis:gem="${gem.id}",apotheosis:purity="${inputPurity.name}"]`,
      1,
      `apotheosis:gem[apotheosis:gem="${gem.id}",apotheosis:purity="${outputPurity.name}"]`,
      1,
      isTranscending,
      `${outputPurity.name}_${gem.name}_from_${inputPurity.name}_${gem.name}`
    )
  }
  const transcendGem = (gem, inputPurity, outputPurity) => {
    event
      .custom({
        type: "minecraft:smithing_transform",
        addition: Ingredient.of(gem.perfectAddition),
        base: Ingredient.of(`apotheosis:gem[apotheosis:gem="${gem.id}",apotheosis:purity="${inputPurity.name}"]`),
        result: Item.of(`apotheosis:gem[apotheosis:gem="${gem.id}",apotheosis:purity="${outputPurity.name}"]`),
        template: Ingredient.of("meatsalad:pearl_of_the_firmament"),
      })
      .id(`meatsalad:transcendence/${outputPurity.name}_${gem.name}_from_${inputPurity.name}_${gem.name}`)
  }
  const nucleosynthesizeGem = (gem, inputPurity, outputPurity) => {
    nucleosynthesize(
      event,
      Ingredient.of(`apotheosis:gem[apotheosis:gem="${gem.id}",apotheosis:purity="${inputPurity.name}"]`),
      Item.of(`apotheosis:gem[apotheosis:gem="${gem.id}",apotheosis:purity="${outputPurity.name}"]`),
      null,
      null,
      `${outputPurity.name}_${gem.name}_from_${inputPurity.name}_${gem.name}`
    )
  }
  const zenithGem = (gem) => {
    zenith(
      event,
      `apotheosis:gem[apotheosis:gem="${gem.id}"]`,
      `apotheosis:gem[apotheosis:gem="${gem.id}",apotheosis:purity="${GEM_PURITIES.PERFECT.name}"]`,
      `${GEM_PURITIES.PERFECT.name}_${gem.name}_from_${gem.name}`
    )
  }

  const allGems = [].concat.apply([], Object.values(GEMS))
  for (let gem of allGems) {
    gem.name = gem.id.split(":")[1].split("/").pop()
    for (const purity of GEM_PURITIES.between(gem.minPurity, GEM_PURITIES.FLAWLESS)) {
      if (purity <= GEM_PURITIES.NORMAL) {
        // TODO: Maybe allow ascension upgrade to next rarity?
        // Upgrade gem to next purity with Ascendant Essence (stop after NORMAL -> FLAWLESS)
        // elevateGem(gem, purity, purity.next(), false)
      }

      // TODO: Maybe allow transcendence upgrade to some rarity?
      // Upgrade gem to PERFECT with Transcendent Essence
      // elevateGem(gem, purity, PURITY.PERFECT, true)
      if (purity < GEM_PURITIES.FLAWLESS) {
        transcendGem(gem, purity, GEM_PURITIES.FLAWLESS)
      }

      // TODO: Maybe allow nucleosynthesize to some rarity?
      // Upgrade gem to PERFECT with Nucleosynthesizer
      // nucleosynthesizeGem(gem, purity, PURITY.PERFECT)
    }

    transcendGem(gem, GEM_PURITIES.FLAWLESS, GEM_PURITIES.PERFECT)

    zenithGem(gem)
  }

  // More gem slots
  event
    .custom({
      type: "apotheosis:add_sockets",
      input: Ingredient.of("meatsalad:sigil_of_greater_socketing"),
      max_sockets: 3,
    })
    .id("meatsalad:sigil_of_greater_socketing_add_sockets")
  event
    .custom({
      type: "apotheosis:add_sockets",
      input: Ingredient.of("meatsalad:sigil_of_superior_socketing"),
      max_sockets: 4,
    })
    .id("meatsalad:sigil_of_superior_socketing_add_sockets")

  zenith(
    event,
    "#meatsalad:non_superior_sigils_of_socketing",
    "meatsalad:sigil_of_superior_socketing",
    "sigil_of_superior_socketing_from_sigils_of_socketing"
  )
})

LootJS.lootTables((event) => {
  const GEM_CATEGORY_PROPS = {
    core: {
      weight: 12.0,
      quality: 1.25,
    },
    special: {
      weight: 5.0,
      quality: 1.0,
    },
    magic: {
      weight: 1.0,
      quality: 0.5,
    },
  }

  GEM_PURITIES.to(GEM_PURITIES.FLAWLESS).forEach((gemPurity) => {
    let nonEmptyCategories = []
    for (const [category, categoryGems] of Object.entries(GEMS)) {
      let entries = []
      categoryGems.forEach((gem) => {
        if (gemPurity >= gem.minPurity) {
          entries.push(
            ItemLootEntry("apotheosis:gem", {
              functions: [
                getSetComponentsFunction({
                  "apotheosis:gem": gem.id,
                  "apotheosis:purity": gemPurity.name,
                }),
              ],
            })
          )
        }
      })
      if (entries.length > 0) {
        event.create(`meatsalad:gems/${gemPurity.name}/${category}`).createPool((pool) => {
          addEntriesToPool(pool, entries)
        })
        nonEmptyCategories.push(category)
      }
    }

    event.create(`meatsalad:gems/${gemPurity.name}/random`).createPool((pool) => {
      addEntriesToPool(
        pool,
        nonEmptyCategories.map((category) =>
          ModTableLootEntry("gems", `${gemPurity.name}/${category}`, GEM_CATEGORY_PROPS[category])
        )
      )
    })
  })

  const ROOT_TABLES = {
    basic: [
      ModTableLootEntry("gems", "cracked/random", CUSTOM_LOOT.lootQuality.basic.tier1),
      ModTableLootEntry("gems", "chipped/random", CUSTOM_LOOT.lootQuality.basic.tier2),
      ModTableLootEntry("gems", "flawed/random", CUSTOM_LOOT.lootQuality.basic.tier3),
    ],
    standard: [
      ModTableLootEntry("gems", "chipped/random", CUSTOM_LOOT.lootQuality.standard.tier1),
      ModTableLootEntry("gems", "flawed/random", CUSTOM_LOOT.lootQuality.standard.tier2),
      ModTableLootEntry("gems", "normal/random", CUSTOM_LOOT.lootQuality.standard.tier3),
    ],
    enhanced: [
      ModTableLootEntry("gems", "chipped/random", CUSTOM_LOOT.lootQuality.enhanced.tier1),
      ModTableLootEntry("gems", "flawed/random", CUSTOM_LOOT.lootQuality.enhanced.tier2),
      ModTableLootEntry("gems", "normal/random", CUSTOM_LOOT.lootQuality.enhanced.tier3),
    ],
    advanced: [
      ModTableLootEntry("gems", "flawed/random", CUSTOM_LOOT.lootQuality.advanced.tier1),
      ModTableLootEntry("gems", "normal/random", CUSTOM_LOOT.lootQuality.advanced.tier2),
      ModTableLootEntry("gems", "flawless/random", CUSTOM_LOOT.lootQuality.advanced.tier3),
    ],
    superior: [
      ModTableLootEntry("gems", "flawed/random", CUSTOM_LOOT.lootQuality.superior.tier1),
      ModTableLootEntry("gems", "normal/random", CUSTOM_LOOT.lootQuality.superior.tier2),
      ModTableLootEntry("gems", "flawless/random", CUSTOM_LOOT.lootQuality.superior.tier3),
    ],
    premium: [
      ModTableLootEntry("gems", "flawed/random", CUSTOM_LOOT.lootQuality.premium.tier1),
      ModTableLootEntry("gems", "normal/random", CUSTOM_LOOT.lootQuality.premium.tier2),
      ModTableLootEntry("gems", "flawless/random", CUSTOM_LOOT.lootQuality.premium.tier3),
    ],
    basic_magic: [
      ModTableLootEntry("gems", "cracked/magic", CUSTOM_LOOT.lootQuality.basic.tier1),
      ModTableLootEntry("gems", "chipped/magic", CUSTOM_LOOT.lootQuality.basic.tier2),
      ModTableLootEntry("gems", "flawed/magic", CUSTOM_LOOT.lootQuality.basic.tier3),
    ],
    standard_magic: [
      ModTableLootEntry("gems", "chipped/magic", CUSTOM_LOOT.lootQuality.standard.tier1),
      ModTableLootEntry("gems", "flawed/magic", CUSTOM_LOOT.lootQuality.standard.tier2),
      ModTableLootEntry("gems", "normal/magic", CUSTOM_LOOT.lootQuality.standard.tier3),
    ],
    enhanced_magic: [
      ModTableLootEntry("gems", "chipped/magic", CUSTOM_LOOT.lootQuality.enhanced.tier1),
      ModTableLootEntry("gems", "flawed/magic", CUSTOM_LOOT.lootQuality.enhanced.tier2),
      ModTableLootEntry("gems", "normal/magic", CUSTOM_LOOT.lootQuality.enhanced.tier3),
    ],
    advanced_magic: [
      ModTableLootEntry("gems", "flawed/magic", CUSTOM_LOOT.lootQuality.advanced.tier1),
      ModTableLootEntry("gems", "normal/magic", CUSTOM_LOOT.lootQuality.advanced.tier2),
      ModTableLootEntry("gems", "flawless/magic", CUSTOM_LOOT.lootQuality.advanced.tier3),
    ],
    superior_magic: [
      ModTableLootEntry("gems", "flawed/magic", CUSTOM_LOOT.lootQuality.superior.tier1),
      ModTableLootEntry("gems", "normal/magic", CUSTOM_LOOT.lootQuality.superior.tier2),
      ModTableLootEntry("gems", "flawless/magic", CUSTOM_LOOT.lootQuality.superior.tier3),
    ],
    premium_magic: [
      ModTableLootEntry("gems", "flawed/magic", CUSTOM_LOOT.lootQuality.premium.tier1),
      ModTableLootEntry("gems", "normal/magic", CUSTOM_LOOT.lootQuality.premium.tier2),
      ModTableLootEntry("gems", "flawless/magic", CUSTOM_LOOT.lootQuality.premium.tier3),
    ],
  }

  for (const [rootTableName, entries] of Object.entries(ROOT_TABLES)) {
    event.create(`meatsalad:gems/${rootTableName}`).createPool((pool) => {
      addEntriesToPool(pool, entries)
    })
  }
})
