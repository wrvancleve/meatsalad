StartupEvents.registry("item", (event) => {
  const TYPE_PROPERTIES = {
    raw_material: {
      registry_name: "raw_{0}",
      display_name: "Raw {0}",
      type_tag: "c:raw_materials",
      material_tag: "{0}",
    },
    ingot: {
      registry_name: "{0}_ingot",
      display_name: "{0} Ingot",
      type_tag: "c:ingots",
      material_tag: "{0}",
    },
    gem: {
      registry_name: "{0}",
      display_name: "{0}",
      type_tag: "c:gems",
      material_tag: "{0}",
    },
    dust: {
      registry_name: "{0}_dust",
      display_name: "{0} Dust",
      type_tag: "c:dusts",
      material_tag: "{0}",
    },
    nugget: {
      registry_name: "{0}_nugget",
      display_name: "{0} Nugget",
      type_tag: "c:nuggets",
      material_tag: "{0}",
    },
    gear: {
      registry_name: "{0}_gear",
      display_name: "{0} Gear",
      type_tag: "c:gears",
      material_tag: "{0}",
    },
    plate: {
      registry_name: "{0}_plate",
      display_name: "{0} Plate",
      type_tag: "c:plates",
      material_tag: "{0}",
    },
    dirty_dust: {
      registry_name: "{0}_dirty_dust",
      display_name: "{0} Dirty Dust",
      type_tag: "mekanism:dirty_dusts",
      material_tag: "{0}",
    },
    shard: {
      registry_name: "{0}_shard",
      display_name: "{0} Shard",
      type_tag: "mekanism:shards",
      material_tag: "{0}",
    },
    crystal: {
      registry_name: "{0}_crystal",
      display_name: "{0} Crystal",
      type_tag: "mekanism:crystals",
      material_tag: "{0}",
    },
    clump: {
      registry_name: "{0}_clump",
      display_name: "{0} Clump",
      type_tag: "mekanism:clumps",
      material_tag: "{0}",
    },
    golden_food: {
      registry_name: "golden_{0}",
      display_name: "Golden {0}",
      type_tag: "c:foods",
      material_tag: "golden",
    },
    enchanted_golden_food: {
      registry_name: "enchanted_golden_{0}",
      display_name: "Enchanted Golden {0}",
      type_tag: "c:foods",
      material_tag: "golden",
    },
  }

  let createItem = (name, rarity, glow, display_name) => {
    let registry_name = `meatsalad:${name}`
    if (rarity == null) rarity = "common"
    if (glow == null) glow = false
    if (display_name == null) display_name = global.getReadableText(name)

    return event.create(registry_name).rarity(rarity).glow(glow).displayName(display_name)
  }

  let createTaggedItem = (material, type, rarity, glow) => {
    let type_properties = TYPE_PROPERTIES[type]
    let item_name = type_properties.registry_name.replace("{0}", material)
    let display_name = type_properties.display_name.replace("{0}", global.getReadableText(material))
    let type_tag = type_properties.type_tag
    let material_tag = type_properties.material_tag.replace("{0}", material)
    if (material_tag == null) material_tag = material

    return createItem(item_name, rarity, glow, display_name).tag(type_tag).tag(`${type_tag}/${material_tag}`)
  }

  const createMaterials = (materials) => {
    materials.forEach((material) => {
      let material_name = material.name
      let types = material.types ?? ["ingot", "nugget"]
      let rarity = material.rarity
      let glow = material.glow
      types.forEach((type) => {
        createTaggedItem(material_name, type, rarity, glow)
      })
    })
  }

  const createGoldenFoods = (foods) => {
    foods.forEach((foodProps) => {
      createTaggedItem(foodProps.name, "golden_food", "rare")
        .tag("minecraft:piglin_loved")
        .food((food) => {
          food.nutrition(foodProps.nutrition)
          food.saturation(foodProps.saturation)
          food.alwaysEdible()
        })
      createTaggedItem(foodProps.name, "enchanted_golden_food", "epic", true)
        .tag("minecraft:piglin_loved")
        .texture(`meatsalad:item/golden_${foodProps.name}`)
        .food((food) => {
          food.nutrition(foodProps.nutrition)
          food.saturation(foodProps.saturation)
          food.alwaysEdible()
        })
    })
  }

  // Materials
  // createTaggedItem("dimensional_shard", "gem")
  // createTaggedItem("dimensional_shard", "dust")
  createMaterials([
    { name: "adamantite", types: ["ingot"] },
    { name: "cobalt", types: ["ingot"] },
    { name: "titanium", types: ["ingot"] },
  ])
  createItem("merit_coin")
  createItem("mystery_goo", "rare")
  createItem("heart_of_the_forgotten", "rare")
  createItem("empowered_remnant", "rare")
  createItem("nebula_dust", "rare")
  createItem("dark_matter", "rare")
  createItem("infused_dark_matter", "epic", true)
  createItem("ender_star", "rare", true)
  // createItem("ender_star_fragment", "rare")
  // createMaterials([
  // {name: 'aquamarine', types: ['gem', 'dust'] },
  // {name: 'jade', types: ['gem', 'dust'] },
  // {name: 'topaz', types: ['gem', 'dust'] },
  // { name: "starmetal", rarity: "rare", types: ["ingot"] },
  // {name: 'neutronium', rarity: 'epic' },
  // { name: "abiding_alloy", rarity: "epic", types: ["ingot"] },
  // ])
  createItem("sanguinite", "epic")
  createItem("luminite", "epic")
  createItem("exodium", "epic")
  createItem("pearl_of_the_firmament", "epic")
  createItem("lost_illusion", "epic", true)
  createItem("manifest_illusion", "epic", true)
  // createItem("chaos_shard", "rare", true)
  // createItem("chaos_crystal", "rare", true)
  createItem("uu_matter", "epic", true, "UU-Matter")
  createItem("genesis_crystal", "epic")
  createItem("genesis_crystal_fragment", "epic")
  createItem("infinity_fabric", "epic", true)
  createItem("infinity_fiber", "epic", true)

  // Essences
  createItem("potential_essence", "uncommon", false, "Essence of Potential")
  // createItem("ascendant_essence", "rare", false, "Essence of Ascendance")
  // createItem("transcendent_essence", "epic", false, "Essence of Transcendence")

  // Endgame Items
  // createItem("fortis_stone", "epic")
  // createItem("fortis_fragment", "epic")
  // createItem("aegiris_stone", "epic")
  // createItem("aegiris_fragment", "epic")
  // createItem("sagittis_stone", "epic")
  // createItem("sagittis_fragment", "epic")
  // createItem("arcanis_stone", "epic")
  // createItem("arcanis_fragment", "epic")
  // createItem("cosmic_heart", "epic", false, "Heart of the Cosmos")
  // createItem("bestiary_heart", "epic")
  // createItem("all_seeing_eye", "epic")
  // createItem("ambrosia", "epic")
  // createItem("asgardandelion", "epic")
  // createItem("enigmatic_eye_dormant", "epic", false, "Dormant Enigmatic Eye")
  // createItem("enigmatic_eye_dormant_1", "epic", false, "Dormant Enigmatic Eye")
  // createItem("enigmatic_eye", "epic")
  // createItem("enigmatic_cube_inactive", "epic", false, "§kInfinity Reliquary§k")
  // createItem("enigmatic_cube", "epic", true, "§kInfinity Reliquary§k")
  createItem("zenith_stone", "epic")
  // createItem("tachyon", "epic")

  // createItem("veinseeker_charm", "rare")
  //   .maxStackSize(1)
  //   .tag("curios:charm")
  //   .attachCuriosCapability(
  //     CuriosJSCapabilityBuilder.create()
  //       .modifyFortuneLevel((ctx, loot, stack) => 1)
  //       .addAttribute(
  //         "minecraft:generic.max_health",
  //         "meatsalad:veinseeker_charm_missing_speed",
  //         0.3,
  //         "add_multiplied_base"
  //       )
  //       .curioTick((slotContext, stack) => {
  //         const wearer = typeof slotContext.entity === "function" ? slotContext.entity() : slotContext.entity
  //         if (!wearer || wearer.level.clientSide || wearer.level.time % 20 !== 0) return

  //         // Grant Night Vision everywhere except when submerged in water or lava
  //         if (!wearer.isInWaterOrBubble() && !wearer.isInLava()) {
  //           wearer.potionEffects.add("minecraft:night_vision", 300, 0, false, false)
  //         }
  //       })
  //       .onUnequip((slotContext, oldStack, newStack) => {
  //         const entity = slotContext.entity()
  //         if (entity && !entity.level.clientSide) {
  //           entity.removeEffect("minecraft:night_vision")
  //         }
  //       })
  //   )
  // createItem("gilded_feather", "rare").maxStackSize(1).tag("curios:charm")
  // createItem("prismatic_feather", "rare").maxStackSize(1).tag("curios:charm")

  // Essence Upgrade Items
  /*
  createItem("ascendant_tome", "rare", false, "Tome of Ascendance")
  createItem("transcendent_tome", "epic", false, "Tome of Transcendence")
  createItem("ascendant_aetherstone", "rare", false, "Aetherstone of Ascendance")
  createItem("transcendent_aetherstone", "epic", false, "Aetherstone of Transcendence")
  createItem("ascendant_prism", "rare", false, "Prism of Ascendance")
  createItem("transcendent_prism", "epic", false, "Prism of Transcendence")
  createItem("ascendant_resonance", "rare", false, "Resonance of Ascendance")
  createItem("transcendent_resonance", "epic", false, "Resonance of Transcendence")
  createItem("ascendant_scroll", "rare", false, "Scroll of Ascendance Potency")
  createItem("transcendent_scroll", "epic", false, "Scroll of Transcendence Potency")
  createItem("lyra_shifting_star", "rare")
  createItem("cygnus_shifting_star", "rare")
  createItem("aquila_shifting_star", "rare")
  createItem("orion_shifting_star", "rare")
  createItem("draco_shifting_star", "epic")
  createItem("phoenix_shifting_star", "epic")
  createItem("sentient_processor", "rare")
  */

  // Mod Expansions
  /*
  createItem("spirit_ash")
  createItem("aurorium_dust", "rare")
  createItem("eternity_dust", "epic", true)
  */
  createItem("sigil_of_greater_socketing", "rare", false, "Sigil of Greater Socketing")
  createItem("sigil_of_superior_socketing", "epic", false, "Sigil of Superior Socketing")
  createItem("sentient_processor", "rare")

  // Golden Foods
  // createTaggedItem("carrot", "enchanted_golden_food", "epic", true)
  //   .tag("minecraft:piglin_loved")
  //   .texture(`minecraft:item/golden_carrot`)
  //   .food((food) => {
  //     food.nutrition(6)
  //     food.saturation(2.4)
  //     food.alwaysEdible()
  //   })
  // createGoldenFoods([
  //   { name: "baked_potato", nutrition: 4, saturation: 2.4 },
  //   { name: "beetroot", nutrition: 4, saturation: 2.4 },
  //   { name: "beetroot_soup", nutrition: 4, saturation: 2.4 },
  //   { name: "bread", nutrition: 4, saturation: 2.4 },
  //   { name: "chorus_fruit", nutrition: 4, saturation: 2.4 },
  //   { name: "cooked_beef", nutrition: 4, saturation: 2.4 },
  //   { name: "cooked_chicken", nutrition: 4, saturation: 2.4 },
  //   { name: "cooked_cod", nutrition: 4, saturation: 2.4 },
  //   { name: "cooked_mutton", nutrition: 4, saturation: 2.4 },
  //   { name: "cooked_porkchop", nutrition: 4, saturation: 2.4 },
  //   { name: "cooked_rabbit", nutrition: 4, saturation: 2.4 },
  //   { name: "cooked_salmon", nutrition: 4, saturation: 2.4 },
  //   { name: "cookie", nutrition: 4, saturation: 2.4 },
  //   { name: "dried_kelp", nutrition: 4, saturation: 2.4 },
  //   { name: "glow_berries", nutrition: 4, saturation: 2.4 },
  //   { name: "melon_slice", nutrition: 4, saturation: 2.4 },
  //   { name: "mushroom_stew", nutrition: 4, saturation: 2.4 },
  //   { name: "pumpkin_pie", nutrition: 4, saturation: 2.4 },
  //   { name: "rabbit_stew", nutrition: 4, saturation: 2.4 },
  //   { name: "sweet_berries", nutrition: 4, saturation: 2.4 },
  // ])
  // createTaggedItem("nether_banana", "enchanted_golden_food", "epic", true)
  //   .tag("minecraft:piglin_loved")
  //   .texture(`silentgear:item/golden_nether_banana`)
  //   .food((food) => {
  //     food.nutrition(10)
  //     food.saturation(1.0)
  //     food.alwaysEdible()
  //   })
})
