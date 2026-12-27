LootJS.lootTables((event) => {
  const TABLE_REMOVAL_FILTERS = {
    "minecraft:entities/evoker": ["minecraft:totem_of_undying"],
    "minecraft:entities/wither_skeleton": ["minecraft:bone"],
    "quark:entities/forgotten": ["quark:forgotten_hat"],
  }
  const TABLE_REMOVALS = [
    "allthemodium:chest/library_loot",
    "mutantmonsters:entities/mutant_skeleton/limb",
    "mutantmonsters:entities/mutant_skeleton/pelvis",
    "mutantmonsters:entities/mutant_skeleton/rib",
    "mutantmonsters:entities/mutant_skeleton/shoulder_pad",
    "mutantmonsters:entities/mutant_skeleton/skull",
    "mutantmonsters:entities/mutant_zombie",
  ]

  for (const [table, tableRemovalFilters] of Object.entries(TABLE_REMOVAL_FILTERS)) {
    let lootTable = event.getLootTable(table)
    tableRemovalFilters.forEach((filter) => {
      lootTable = lootTable.removeItem(filter)
    })
  }
  TABLE_REMOVALS.forEach((table) => {
    event.getLootTable(table).clear()
  })
})

LootJS.modifiers((event) => {
  const modifiersToDelete = [
    "apotheosis:affix_conversion",
    "apotheosis:affix_loot_injection",
    "apotheosis:gem_loot_injection",
    "apotheosis:gem_entity_drops",
    "apotheosis:gem_entity_drops_from_real_players",
    "apotheosis:affix_hook",
    // "irons_spellbooks:entity_drops/evoker_modifier",
    // "irons_spellbooks:entity_drops/blaze_modifier",
    "irons_spellbooks:entity_drops/ender_dragon_modifier",
    // "irons_spellbooks:chest_loot/end_city_modifier",
    // "irons_spellbooks:chest_loot/stronghold_library_modifier",
    // "irons_spellbooks:chest_loot/ancient_city_modifier",
    // "irons_spellbooks:chest_loot/nether_loot_modifier",
    // "irons_spellbooks:chest_loot/vanilla_generic_loot_modifier",
    // "irons_spellbooks:chest_loot/compat_generic_loot_modifier",
    // "irons_spellbooks:chest_loot/compat_good_loot_modifier",
    // "irons_spellbooks:chest_loot/compat_treasure_loot_modifier",
    "irons_spellbooks:trial_chamber_modifiers/pot_modifier",
    "irons_spellbooks:trial_chamber_modifiers/generic_chest_modifier",
    "irons_spellbooks:trial_chamber_modifiers/ominous_vault_modifier",
    "irons_spellbooks:trial_chamber_modifiers/regular_vault_modifier",
    // "irons_spellbooks:trial_chamber_modifiers/regular_spawner_consumable_modifier",
    // "irons_spellbooks:trial_chamber_modifiers/ominous_spawner_consumable_modifier",
  ]
  modifiersToDelete.forEach((modifier) => event.removeGlobalModifiers(modifier))
})
