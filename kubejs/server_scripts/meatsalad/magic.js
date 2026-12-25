const INK_RARITIES = new OrderedEnum([
  { name: "common", item: "irons_spellbooks:common_ink" },
  { name: "uncommon", item: "irons_spellbooks:uncommon_ink" },
  { name: "rare", item: "irons_spellbooks:rare_ink" },
  { name: "epic", item: "irons_spellbooks:epic_ink" },
  { name: "legendary", item: "irons_spellbooks:legendary_ink" },
  { name: "ancient", item: "forbidden_tiers:ancient_ink" },
  { name: "celestial", item: "forbidden_tiers:celestial_ink" },
  { name: "empyrean", item: "forbidden_tiers:empyrean_ink" },
])

ServerEvents.tags("item", (event) => {
  INK_RARITIES.all().forEach((rarity) => {
    if (rarity < INK_RARITIES.EMPYREAN) {
      event.add("meatsalad:non_empyrean_ink", rarity.item)
    }
    event.add("irons_spellbooks:ink", rarity.item)
  })
})

ServerEvents.recipes((event) => {
  const elevateInk = (inputRarity, outputRarity, isTranscending) => {
    elevate(
      event,
      inputRarity.item,
      1,
      outputRarity.item,
      1,
      isTranscending,
      `${outputRarity.name}_ink_from_${inputRarity.name}_ink`
    )
  }
  const nucleosynthesizeInk = (inputRarity, outputRarity) => {
    nucleosynthesize(
      event,
      Ingredient.of(inputRarity.item),
      Item.of(outputRarity.item),
      null,
      null,
      `${outputRarity.name}_ink_from_${inputRarity.name}_ink`
    )
  }

  for (let rarity of INK_RARITIES.to(INK_RARITIES.LEGENDARY)) {
    if (rarity < INK_RARITIES.LEGENDARY) {
      // TODO: Maybe allow ascension upgrade to next rarity?
      // Upgrade ink to next rarity with Ascendant Essence (stop after Epic -> Legendary)
      // elevateInk(rarity, rarity.next(), false)
    }

    // TODO: Maybe allow transcendence upgrade to some rarity?
    // Upgrade ink to ANCIENT with Transcendent Essence
    // elevateInk(rarity, RARITY.ANCIENT, true)

    // TODO: Maybe allow nucleosynthesize to some rarity?
    // Upgrade ink to ANCIENT with Nucleosynthesizer
    // nucleosynthesizeInk(rarity, RARITY.EMPYREAN)
  }

  zenith(event, "#meatsalad:non_empyrean_ink", INK_RARITIES.EMPYREAN.item, "empyrean_ink_from_inks")

  //   const RARITY = new OrderedEnum([
  //     { name: "common" },
  //     { name: "uncommon" },
  //     { name: "rare" },
  //     { name: "epic" },
  //     { name: "legendary" },
  //     { name: "ancient" },
  //     { name: "celestial" },
  //     { name: "empyrean" },
  //   ])
  //   const elevateSpell = (spellId, inputLevel, outputLevel, isTranscending, recipeId) => {
  //     elevate(
  //       event,
  //       `irons_spellbooks:scroll[irons_spellbooks:spell_container={data:[{id:"${spellId}",index:0,level:${inputLevel},locked:1b}],maxSpells:1,mustEquip:0b,spellWheel:0b}]`,
  //       1,
  //       `irons_spellbooks:scroll[irons_spellbooks:spell_container={data:[{id:"${spellId}",index:0,level:${outputLevel},locked:1b}],maxSpells:1,mustEquip:0b,spellWheel:0b}]`,
  //       1,
  //       isTranscending,
  //       recipeId
  //     )
  //   }
  //   const nucleosynthesizeSpell = (spellId, inputLevel, outputLevel, recipeId) => {
  //     nucleosynthesize(
  //       event,
  //       Ingredient.of(
  //         `irons_spellbooks:scroll[irons_spellbooks:spell_container={data:[{id:"${spellId}",index:0,level:${inputLevel},locked:1b}],maxSpells:1,mustEquip:0b,spellWheel:0b}]`
  //       ),
  //       Item.of(
  //         `irons_spellbooks:scroll[irons_spellbooks:spell_container={data:[{id:"${spellId}",index:0,level:${outputLevel},locked:1b}],maxSpells:1,mustEquip:0b,spellWheel:0b}]`
  //       ),
  //       null,
  //       null,
  //       recipeId
  //     )
  //   }
  //   const zenithSpell = (spellId, ancientMaxLevel, recipeId) => {
  //     zenith(
  //       event,
  //       `irons_spellbooks:scroll[irons_spellbooks:spell_container={data:[{id:"${spellId}",index:0,locked:1b}],maxSpells:1,mustEquip:0b,spellWheel:0b}]`,
  //       `irons_spellbooks:scroll[irons_spellbooks:spell_container={data:[{id:"${spellId}",index:0,level:${ancientMaxLevel},locked:1b}],maxSpells:1,mustEquip:0b,spellWheel:0b}]`,
  //       recipeId
  //     )
  //   }

  //   const SPELL_LEVELS = new Map()
  //   const addSpellLevel = (spell, rarity, levels) => {
  //     if (!SPELL_LEVELS.has(spell)) SPELL_LEVELS.set(spell, new Map())
  //     SPELL_LEVELS.get(spell).set(rarity.name, levels)
  //   }
  //   const getSpellRarityConfig = (spell, rarity) => {
  //     if (!SPELL_LEVELS.has(spell)) return -1
  //     const spellLevelConfig = SPELL_LEVELS.get(spell)
  //     if (!spellLevelConfig.has(rarity.name)) return -1
  //     const spellRarityConfig = spellLevelConfig.get(rarity.name)
  //     const [spellRarityMinLevel, spellRarityMaxLevel] = Array.isArray(spellRarityConfig)
  //       ? [spellRarityConfig[0], spellRarityConfig[1] ?? spellRarityConfig[0]]
  //       : [spellRarityConfig, spellRarityConfig]
  //     return {
  //       min: spellRarityMinLevel,
  //       max: spellRarityMaxLevel,
  //     }
  //   }

  //   addSpellLevel("irons_spellbooks:counterspell", RARITY.RARE, 1)
  //   addSpellLevel("irons_spellbooks:dragon_breath", RARITY.COMMON, [1, 3])
  //   addSpellLevel("irons_spellbooks:dragon_breath", RARITY.UNCOMMON, [4, 5])
  //   addSpellLevel("irons_spellbooks:dragon_breath", RARITY.RARE, [6, 7])
  //   addSpellLevel("irons_spellbooks:dragon_breath", RARITY.EPIC, [8, 9])
  //   addSpellLevel("irons_spellbooks:dragon_breath", RARITY.LEGENDARY, 10)
  //   addSpellLevel("irons_spellbooks:dragon_breath", RARITY.ANCIENT, [11, 12])
  //   addSpellLevel("irons_spellbooks:dragon_breath", RARITY.CELESTIAL, [13, 14])
  //   addSpellLevel("irons_spellbooks:dragon_breath", RARITY.EMPYREAN, [15, 16])
  //   addSpellLevel("irons_spellbooks:evasion", RARITY.EPIC, [1, 3])
  //   addSpellLevel("irons_spellbooks:evasion", RARITY.LEGENDARY, [4, 5])
  //   addSpellLevel("irons_spellbooks:evasion", RARITY.ANCIENT, 6)
  //   addSpellLevel("irons_spellbooks:evasion", RARITY.CELESTIAL, 7)
  //   addSpellLevel("irons_spellbooks:evasion", RARITY.EMPYREAN, 8)

  //   for (const [spellId, spellLevelConfig] of SPELL_LEVELS) {
  //     if (spellLevelConfig.size === 1) continue

  //     let spellName = spellId.split(":")[1]

  //     let spellAncientRarityConfig = getSpellRarityConfig(spellId, RARITY.ANCIENT)
  //     let ancientStartLevel = spellAncientRarityConfig.min
  //     let ancientMaxLevel = spellAncientRarityConfig.max

  //     for (let rarity of RARITY.to(RARITY.ANCIENT)) {
  //       if (!spellLevelConfig.has(rarity.name)) continue

  //       let spellRarityConfig = getSpellRarityConfig(spellId, rarity)
  //       let spellRarityMinLevel = spellRarityConfig.min
  //       let spellRarityMaxLevel = spellRarityConfig.max

  //       let spellNextRarityConfig = rarity < RARITY.ANCIENT ? getSpellRarityConfig(spellId, rarity.next()) : null
  //       let nextRarityStartLevel = rarity < RARITY.ANCIENT ? spellNextRarityConfig.min : null

  //       for (let spellLevel = spellRarityMinLevel; spellLevel <= spellRarityMaxLevel; spellLevel++) {
  //         if (rarity < RARITY.ANCIENT) {
  //           let ascendResultLevel = rarity < RARITY.LEGENDARY ? nextRarityStartLevel : spellLevel + 1

  //           // TODO: Maybe allow ascension upgrade to next rarity?
  //           // if (rarity < RARITY.LEGENDARY ? nextRarityStartLevel >= 0 : ascendResultLevel <= spellRarityMaxLevel) {
  //           //   elevateSpell(
  //           //     spellId,
  //           //     spellLevel,
  //           //     ascendResultLevel,
  //           //     false,
  //           //     `${spellName}_${ascendResultLevel}_from_${spellName}_${spellLevel}`
  //           //   )
  //           // }
  //         }

  //         if (rarity < RARITY.ANCIENT) {
  //           // TODO: Maybe allow transcendence upgrade to some rarity? (current max in this case)
  //           // elevateSpell(
  //           //   spellId,
  //           //   spellLevel,
  //           //   ancientStartLevel,
  //           //   true,
  //           //   `${spellName}_${ancientStartLevel}_from_${spellName}_${spellLevel}`
  //           // )
  //         } else if (spellLevel < spellRarityMaxLevel) {
  //           // TODO: Maybe allow transcendence upgrade to some rarity? (next max in this case)
  //           // elevateSpell(
  //           //   spellId,
  //           //   spellLevel,
  //           //   spellLevel + 1,
  //           //   true,
  //           //   `${spellName}_${spellLevel + 1}_from_${spellName}_${spellLevel}`
  //           // )
  //         }

  //         // TODO: Maybe allow nucleosynthesize to some rarity?
  //         // if (spellLevel < ancientMaxLevel) {
  //         //   nucleosynthesizeSpell(
  //         //     spellId,
  //         //     spellLevel,
  //         //     ancientMaxLevel,
  //         //     `${spellName}_${ancientMaxLevel}_from_${spellName}_${spellLevel}`
  //         //   )
  //         // }
  //       }
  //     }

  //     // Doesn't work without spell level in nbt string
  //     // zenithSpell(spellId, ancientMaxLevel, `${spellName}_${ancientMaxLevel}_from_${spellName}`)
  //   }
})

LootJS.lootTables((event) => {
  const TABLES = {
    ink: {
      basic: [
        CUSTOM_LOOT.entries.ink.common(CUSTOM_LOOT.lootQuality.basic.tier1),
        CUSTOM_LOOT.entries.ink.uncommon(CUSTOM_LOOT.lootQuality.basic.tier2),
        CUSTOM_LOOT.entries.ink.rare(CUSTOM_LOOT.lootQuality.basic.tier3),
      ],
      standard: [
        CUSTOM_LOOT.entries.ink.uncommon(CUSTOM_LOOT.lootQuality.standard.tier1),
        CUSTOM_LOOT.entries.ink.rare(CUSTOM_LOOT.lootQuality.standard.tier2),
        CUSTOM_LOOT.entries.ink.epic(CUSTOM_LOOT.lootQuality.standard.tier3),
      ],
      enhanced: [
        CUSTOM_LOOT.entries.ink.uncommon(CUSTOM_LOOT.lootQuality.enhanced.tier1),
        CUSTOM_LOOT.entries.ink.rare(CUSTOM_LOOT.lootQuality.enhanced.tier2),
        CUSTOM_LOOT.entries.ink.epic(CUSTOM_LOOT.lootQuality.enhanced.tier3),
      ],
      advanced: [
        CUSTOM_LOOT.entries.ink.rare(CUSTOM_LOOT.lootQuality.advanced.tier1),
        CUSTOM_LOOT.entries.ink.epic(CUSTOM_LOOT.lootQuality.advanced.tier2),
        CUSTOM_LOOT.entries.ink.legendary(CUSTOM_LOOT.lootQuality.advanced.tier3),
      ],
      superior: [
        CUSTOM_LOOT.entries.ink.rare(CUSTOM_LOOT.lootQuality.superior.tier1),
        CUSTOM_LOOT.entries.ink.epic(CUSTOM_LOOT.lootQuality.superior.tier2),
        CUSTOM_LOOT.entries.ink.legendary(CUSTOM_LOOT.lootQuality.superior.tier3),
      ],
      premium: [
        CUSTOM_LOOT.entries.ink.rare(CUSTOM_LOOT.lootQuality.premium.tier1),
        CUSTOM_LOOT.entries.ink.epic(CUSTOM_LOOT.lootQuality.premium.tier2),
        CUSTOM_LOOT.entries.ink.legendary(CUSTOM_LOOT.lootQuality.premium.tier3),
      ],
    },
    spell_resources: {
      basic: [CUSTOM_LOOT.entries.ink.basic(), CUSTOM_LOOT.entries.runeStone()],
      standard: [CUSTOM_LOOT.entries.ink.standard(), CUSTOM_LOOT.entries.runeStone()],
      enhanced: [CUSTOM_LOOT.entries.ink.enhanced(), CUSTOM_LOOT.entries.runeStone()],
      advanced: [CUSTOM_LOOT.entries.ink.advanced(), CUSTOM_LOOT.entries.runeStone()],
      superior: [CUSTOM_LOOT.entries.ink.superior(), CUSTOM_LOOT.entries.runeStone()],
      premium: [CUSTOM_LOOT.entries.ink.premium(), CUSTOM_LOOT.entries.runeStone()],
    },
  }

  for (const [type, typeTables] of Object.entries(TABLES)) {
    for (const [tableName, entries] of Object.entries(typeTables)) {
      event.create(`meatsalad:${type}/${tableName}`).createPool((pool) => {
        addEntriesToPool(pool, entries)
      })
    }
  }
})
