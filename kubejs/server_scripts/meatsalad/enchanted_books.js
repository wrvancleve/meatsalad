const ENCHANTS = [
  { id: "minecraft:aqua_affinity", rarity: "rare", treasure: false },
  { id: "minecraft:bane_of_arthropods", rarity: "uncommon", treasure: false, currentMax: 10, newMax: 15 },
  { id: "minecraft:blast_protection", rarity: "rare", treasure: false, currentMax: 9, newMax: 13 },
  { id: "apothic_enchanting:boon_of_the_earth", rarity: "very_rare", treasure: true, currentMax: 5, newMax: 8 },
  { id: "minecraft:breach", rarity: "very_rare", treasure: false, currentMax: 8, newMax: 12 },
  { id: "create:capacity", rarity: "uncommon", treasure: false, currentMax: 6, newMax: 9 },
  { id: "apothic_spawners:capturing", rarity: "very_rare", treasure: true, currentMax: 7, newMax: 10 },
  { id: "minecraft:channeling", rarity: "very_rare", treasure: false },
  { id: "apothic_enchanting:chromatic", rarity: "very_rare", treasure: false },
  { id: "apothic_enchanting:crescendo_of_bolts", rarity: "very_rare", treasure: true, currentMax: 5, newMax: 8 },
  { id: "minecraft:density", rarity: "rare", treasure: false, currentMax: 10, newMax: 15 },
  { id: "minecraft:depth_strider", rarity: "rare", treasure: false, currentMax: 7, newMax: 10 },
  { id: "minecraft:efficiency", rarity: "common", treasure: false, currentMax: 9, newMax: 13 },
  { id: "apothic_enchanting:endless_quiver", rarity: "very_rare", treasure: true },
  { id: "minecraft:feather_falling", rarity: "uncommon", treasure: false, currentMax: 11, newMax: 16 },
  { id: "minecraft:fire_aspect", rarity: "rare", treasure: false, currentMax: 5, newMax: 8 },
  { id: "minecraft:fire_protection", rarity: "uncommon", treasure: false, currentMax: 9, newMax: 13 },
  { id: "minecraft:flame", rarity: "rare", treasure: false },
  { id: "minecraft:fortune", rarity: "very_rare", treasure: false, currentMax: 8, newMax: 12 },
  { id: "minecraft:frost_walker", rarity: "rare", treasure: true, currentMax: 7, newMax: 10 },
  { id: "apothic_enchanting:growth_serum", rarity: "very_rare", treasure: false },
  { id: "apothic_enchanting:icy_thorns", rarity: "rare", treasure: true, currentMax: 5, newMax: 8 },
  { id: "minecraft:impaling", rarity: "rare", treasure: false, currentMax: 10, newMax: 15 },
  { id: "minecraft:infinity", rarity: "very_rare", treasure: false },
  { id: "minecraft:knockback", rarity: "uncommon", treasure: false, currentMax: 5, newMax: 8 },
  { id: "apothic_enchanting:knowledge_of_the_ages", rarity: "rare", treasure: true, currentMax: 3, newMax: 5 },
  { id: "minecraft:looting", rarity: "rare", treasure: false, currentMax: 8, newMax: 12 },
  { id: "minecraft:loyalty", rarity: "uncommon", treasure: false, currentMax: 9, newMax: 13 },
  { id: "minecraft:luck_of_the_sea", rarity: "rare", treasure: false, currentMax: 8, newMax: 12 },
  { id: "minecraft:lure", rarity: "rare", treasure: false, currentMax: 8, newMax: 12 },
  { id: "minecraft:mending", rarity: "very_rare", treasure: true },
  { id: "minecraft:multishot", rarity: "rare", treasure: false },
  { id: "apothic_enchanting:natures_blessing", rarity: "rare", treasure: false, currentMax: 7, newMax: 10 },
  { id: "minecraft:piercing", rarity: "rare", treasure: false, currentMax: 8, newMax: 12 },
  { id: "create:potato_recovery", rarity: "uncommon", treasure: false, currentMax: 6, newMax: 9 },
  { id: "minecraft:power", rarity: "common", treasure: false, currentMax: 9, newMax: 13 },
  { id: "minecraft:projectile_protection", rarity: "uncommon", treasure: false, currentMax: 11, newMax: 16 },
  { id: "minecraft:protection", rarity: "common", treasure: false, currentMax: 8, newMax: 12 },
  { id: "minecraft:punch", rarity: "rare", treasure: false, currentMax: 5, newMax: 8 },
  { id: "minecraft:quick_charge", rarity: "uncommon", treasure: false, currentMax: 5, newMax: 8 },
  { id: "apothic_enchanting:rebounding", rarity: "rare", treasure: true, currentMax: 5, newMax: 8 },
  { id: "apothic_enchanting:reflective_defenses", rarity: "rare", treasure: true, currentMax: 7, newMax: 10 },
  { id: "minecraft:respiration", rarity: "very_rare", treasure: false, currentMax: 7, newMax: 10 },
  { id: "minecraft:riptide", rarity: "rare", treasure: false, currentMax: 9, newMax: 13 },
  { id: "apothic_enchanting:scavenger", rarity: "very_rare", treasure: true, currentMax: 3, newMax: 5 },
  { id: "minecraft:sharpness", rarity: "common", treasure: false, currentMax: 9, newMax: 13 },
  { id: "apothic_enchanting:shield_bash", rarity: "rare", treasure: false, currentMax: 7, newMax: 10 },
  { id: "minecraft:silk_touch", rarity: "very_rare", treasure: false },
  { id: "minecraft:smite", rarity: "uncommon", treasure: false, currentMax: 10, newMax: 15 },
  { id: "minecraft:soul_speed", rarity: "very_rare", treasure: true, currentMax: 7, newMax: 10 },
  { id: "soulbound:soulbound", rarity: "very_rare", treasure: true },
  { id: "apothic_enchanting:stable_footing", rarity: "rare", treasure: false },
  { id: "minecraft:sweeping_edge", rarity: "rare", treasure: false, currentMax: 8, newMax: 12 },
  { id: "minecraft:swift_sneak", rarity: "very_rare", treasure: true, currentMax: 5, newMax: 8 },
  { id: "apothic_enchanting:tempting", rarity: "rare", treasure: false },
  { id: "minecraft:thorns", rarity: "very_rare", treasure: false, currentMax: 5, newMax: 8 },
  { id: "minecraft:unbreaking", rarity: "uncommon", treasure: false, currentMax: 8, newMax: 12 },
  { id: "minecraft:wind_burst", rarity: "uncommon", treasure: true, currentMax: 8, newMax: 12 },
  { id: "apothic_enchanting:worker_exploitation", rarity: "rare", treasure: false },
]

ServerEvents.tags("enchantment", (event) => {
  const NEW_TREASURE_ENCHANTS = [
    "apothic_enchanting:boon_of_the_earth",
    "apothic_spawners:capturing",
    "apothic_enchanting:crescendo_of_bolts",
    "apothic_enchanting:endless_quiver",
    "apothic_enchanting:icy_thorns",
    "apothic_enchanting:knowledge_of_the_ages",
    "apothic_enchanting:scavenger",
    "apothic_enchanting:rebounding",
    "apothic_enchanting:reflective_defenses",
  ]
  NEW_TREASURE_ENCHANTS.forEach((enchant) => {
    event.remove("minecraft:non_treasure", enchant)
    event.add("minecraft:treasure", enchant)
  })

  removeTags(event, [
    "apothic_enchanting:berserkers_fury",
    "apothic_enchanting:chainsaw",
    "apothic_enchanting:life_mending",
    "apothic_enchanting:miners_fervor",
  ])

  ENCHANTS.forEach((enchant) => {
    if (!enchant.treasure) {
      event.add(`meatsalad:non_treasure/${enchant.rarity}`, enchant.id)
    }
    event.add(`meatsalad:treasure/${enchant.rarity}`, enchant.id)
  })
})

ServerEvents.recipes((event) => {
  const elevateEnchant = (enchant, inputLevel, outputLevel, isTranscending, recipeId) => {
    // elevate(
    //   event,
    //   `minecraft:enchanted_book[stored_enchantments={levels:{"${enchant}":${inputLevel}}}]`,
    //   1,
    //   `minecraft:enchanted_book[stored_enchantments={levels:{"${enchant}":${outputLevel}}}]`,
    //   1,
    //   isTranscending,
    //   recipeId
    // )

    const addition = isTranscending ? "meatsalad:luminite" : "#c:gems/lapis"
    const recipeType = isTranscending ? "transcendence" : "ascension"
    event
      .custom({
        type: "minecraft:smithing_transform",
        addition: Ingredient.of(addition),
        base: Ingredient.of(`minecraft:enchanted_book[stored_enchantments={levels:{"${enchant}":${inputLevel}}}]`),
        result: Item.of(`minecraft:enchanted_book[stored_enchantments={levels:{"${enchant}":${outputLevel}}}]`),
        template: Ingredient.of("meatsalad:pearl_of_the_firmament"),
      })
      .id(`meatsalad:${recipeType}/${recipeId}`)
  }

  for (let enchant of ENCHANTS) {
    if (enchant.currentMax == null) continue

    let enchantName = enchant.id.split(":").pop()
    let currentMax = enchant.currentMax
    let newMax = enchant.newMax

    for (let level = 1; level < newMax; level += 1) {
      let isTranscendent = level >= currentMax

      if (!isTranscendent) {
        // If less than current max
        // elevateEnchant(
        //   enchant.id,
        //   level,
        //   level + 1, // Ascendant Essence upgrades by 1
        //   false,
        //   `${enchantName}_${level + 1}_from_${enchantName}_${level}`
        // )

        if (level == currentMax - 1) continue // Transcendent Essence Upgrade at that level is useless

        elevateEnchant(
          enchant.id,
          level,
          currentMax, // Transcendent Essence upgrades to current max
          true,
          `${enchantName}_${currentMax}_from_${enchantName}_${level}`
        )
      } else {
        // Greater than or equal to current max
        elevateEnchant(
          enchant.id,
          level,
          level + 1, // Transcendent Essence upgrades by 1
          true,
          `${enchantName}_${level + 1}_from_${enchantName}_${level}`
        )
      }
    }
  }
})

LootJS.lootTables((event) => {
  const createEnchantedBook = (weight, quality, options) => {
    return ItemLootEntry("minecraft:book", {
      weight: weight,
      quality: quality,
      functions: [
        {
          function: "minecraft:enchant_randomly",
          options: options,
        },
      ],
    })
  }

  const TABLES = {
    random_single: [
      createEnchantedBook(400.0, 0.0, "#meatsalad:non_treasure/common"),
      createEnchantedBook(200.0, 5.0, "#meatsalad:non_treasure/uncommon"),
      createEnchantedBook(100.0, 10.0, "#meatsalad:non_treasure/rare"),
      createEnchantedBook(50.0, 15.0, "#meatsalad:non_treasure/very_rare"),
    ],
    random_single_treasure: [
      createEnchantedBook(400.0, 0.0, "#meatsalad:treasure/common"),
      createEnchantedBook(200.0, 5.0, "#meatsalad:treasure/uncommon"),
      createEnchantedBook(100.0, 10.0, "#meatsalad:treasure/rare"),
      createEnchantedBook(50.0, 15.0, "#meatsalad:treasure/very_rare"),
    ],
  }

  for (const [tableName, entries] of Object.entries(TABLES)) {
    event.create(`meatsalad:enchanted_books/${tableName}`).createPool((pool) => {
      addEntriesToPool(pool, entries)
    })
  }
})
