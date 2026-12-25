ServerEvents.recipes((event) => {
  removeRecipes(event, [
    //   'industrialforegoing:diamond_gear',
    //   'industrialforegoing:gold_gear',
    //   'industrialforegoing:iron_gear',
    //   'industrialforegoing:pitiful_generator',
    //   //'industrialforegoing:plastic',
    //   //'industrialforegoing:bioreactor',
    //   'industrialforegoing:dryrubber',
    //   'industrialforegoing:biofuel_generator',
    //   'industrialforegoing:mycelial_furnace',
    //   'industrialforegoing:mycelial_potion',
    //   'industrialforegoing:mycelial_culinary',
    //   'industrialforegoing:mycelial_slimey',
    //   'industrialforegoing:mycelial_disenchantment',
    //   'industrialforegoing:mycelial_ender',
    //   'industrialforegoing:mycelial_explosive',
    //   'industrialforegoing:mycelial_frosty',
    //   'industrialforegoing:mycelial_halitosis',
    //   'industrialforegoing:mycelial_magma',
    //   'industrialforegoing:mycelial_pink',
    //   'industrialforegoing:mycelial_death',
    //   'industrialforegoing:mycelial_netherstar',
    //   'industrialforegoing:dissolution_chamber/mycelial_reactor',
    //   'industrialforegoing:mycelial_rocket',
    //   'industrialforegoing:mycelial_crimed',
    //   'industrialforegoing:mycelial_meatallurgic',
    //   'industrialforegoing:material_stonework_factory',
    //   'industrialforegoing:washing_factory',
    //   'industrialforegoing:fluid_sieving_machine',
    //   'industrialforegoing:fermentation_station',
    "industrialforegoing:infinity_backpack",
    "industrialforegoing:dissolution_chamber/infinity_drill",
    "industrialforegoing:dissolution_chamber/infinity_hammer",
    "industrialforegoing:dissolution_chamber/infinity_launcher",
    "industrialforegoing:dissolution_chamber/infinity_nuke",
    "industrialforegoing:dissolution_chamber/infinity_saw",
    "industrialforegoing:dissolution_chamber/infinity_trident",
  ])

  replaceShaped(
    event,
    ["PNP", "IMI", "VRV"],
    {
      P: "#c:plastics",
      N: "minecraft:netherite_pickaxe",
      I: "#c:ores/iron",
      M: "#industrialforegoing:machine_frame/advanced",
      V: "#c:gears/netherite",
      R: "#c:circuits/advanced",
    },
    Item.of("industrialforegoing:ore_laser_base")
  )
  replaceShaped(
    event,
    ["PNP", "SMS", "DRD"],
    {
      P: "#c:plastics",
      N: "#c:gears/netherite",
      S: "minecraft:piston",
      M: "#industrialforegoing:machine_frame/simple",
      D: "#c:gears/diamond",
      R: "#c:circuits/basic",
    },
    Item.of("industrialforegoing:laser_drill")
  )
  replaceShaped(
    event,
    ["PNP", "BMB", "VRV"],
    {
      P: "#c:plastics",
      N: "minecraft:netherite_pickaxe",
      B: "minecraft:bucket",
      M: "#industrialforegoing:machine_frame/advanced",
      V: "#c:gears/netherite",
      R: "#c:circuits/advanced",
    },
    Item.of("industrialforegoing:fluid_laser_base")
  )

  replaceShaped(
    event,
    ["PPP", "CNC", "RMR"],
    {
      P: "#c:plastic",
      C: "#c:circuits/advanced",
      N: "#c:gears/netherite",
      R: "#c:storage_blocks/redstone",
      M: "#industrialforegoing:machine_frame/advanced",
    },
    Item.of("industrialforegoing:infinity_charger")
  )

  event
    .shaped(
      Item.of(
        'industrialforegoing:infinity_backpack[industrialforegoing:infinity_item_power=0L,industrialforegoing:infinity_item_special=false,industrialforegoing:infinity_item_selected_tier="poor",industrialforegoing:infinity_can_charge=true]'
      ),
      ["CNC", "BPB", "DDD"],
      {
        C: "#c:chests/wooden",
        N: "#c:gears/netherite",
        B: "minecraft:bucket",
        P: "minecraft:ender_pearl",
        D: "#c:gears/diamond",
      }
    )
    .id("meatsalad:infinity_backpack")

  event
    .custom({
      type: "industrialforegoing:dissolution_chamber",
      input: [
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("minecraft:netherite_shovel"),
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("industrialforegoing:range_addon_tier_11"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
      ],
      inputFluid: {
        amount: 2000,
        fluid: "industrialforegoing:pink_slime",
      },
      processingTime: 400,
      output: Item.of(
        'industrialforegoing:infinity_drill[industrialforegoing:infinity_item_power=0L,industrialforegoing:infinity_item_special=false,industrialforegoing:infinity_item_selected_tier="poor",industrialforegoing:infinity_can_charge=true]'
      ),
    })
    .id("meatsalad:dissolution_chamber/infinity_drill")
  event
    .custom({
      type: "industrialforegoing:dissolution_chamber",
      input: [
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("minecraft:netherite_sword"),
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("minecraft:netherite_axe"),
        Ingredient.of("industrialforegoing:range_addon_tier_11"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
      ],
      inputFluid: {
        amount: 2000,
        fluid: "industrialforegoing:pink_slime",
      },
      processingTime: 400,
      output: Item.of(
        'industrialforegoing:infinity_hammer[industrialforegoing:infinity_item_power=0L,industrialforegoing:infinity_item_special=false,industrialforegoing:infinity_item_selected_tier="poor",industrialforegoing:infinity_can_charge=true,industrialforegoing:infinity_hammer_beheading=0]'
      ),
    })
    .id("meatsalad:dissolution_chamber/infinity_hammer")
  event
    .custom({
      type: "industrialforegoing:dissolution_chamber",
      input: [
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("minecraft:bow"),
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("industrialforegoing:mob_imprisonment_tool"),
        Ingredient.of("industrialforegoing:range_addon_tier_11"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
      ],
      inputFluid: {
        amount: 2000,
        fluid: "industrialforegoing:pink_slime",
      },
      processingTime: 400,
      output: Item.of(
        'industrialforegoing:infinity_launcher[industrialforegoing:infinity_item_power=0L,industrialforegoing:infinity_item_special=false,industrialforegoing:infinity_item_selected_tier="poor",industrialforegoing:infinity_can_charge=true,industrialforegoing:configuration_action="RELEASE"]'
      ),
    })
    .id("meatsalad:dissolution_chamber/infinity_launcher")
  event
    .custom({
      type: "industrialforegoing:dissolution_chamber",
      input: [
        Ingredient.of("minecraft:tnt"),
        Ingredient.of("minecraft:tnt"),
        Ingredient.of("minecraft:tnt"),
        Ingredient.of("minecraft:tnt"),
        Ingredient.of("industrialforegoing:range_addon_tier_11"),
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("minecraft:nether_star"),
        Ingredient.of("minecraft:nether_star"),
      ],
      inputFluid: {
        amount: 2000,
        fluid: "industrialforegoing:pink_slime",
      },
      processingTime: 400,
      output: Item.of(
        'industrialforegoing:infinity_nuke[industrialforegoing:infinity_item_power=0L,industrialforegoing:infinity_item_special=false,industrialforegoing:infinity_item_selected_tier="poor",industrialforegoing:infinity_can_charge=true]'
      ),
    })
    .id("meatsalad:dissolution_chamber/infinity_nuke")
  event
    .custom({
      type: "industrialforegoing:dissolution_chamber",
      input: [
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("minecraft:netherite_pickaxe"),
        Ingredient.of("minecraft:netherite_axe"),
        Ingredient.of("minecraft:netherite_axe"),
        Ingredient.of("industrialforegoing:range_addon_tier_11"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
      ],
      inputFluid: {
        amount: 2000,
        fluid: "industrialforegoing:pink_slime",
      },
      processingTime: 400,
      output: Item.of(
        'industrialforegoing:infinity_saw[industrialforegoing:infinity_item_power=0L,industrialforegoing:infinity_item_special=false,industrialforegoing:infinity_item_selected_tier="poor",industrialforegoing:infinity_can_charge=true]'
      ),
    })
    .id("meatsalad:dissolution_chamber/infinity_saw")
  event
    .custom({
      type: "industrialforegoing:dissolution_chamber",
      input: [
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("minecraft:trident"),
        Ingredient.of("#c:storage_blocks/netherite"),
        Ingredient.of("minecraft:netherite_hoe"),
        Ingredient.of("industrialforegoing:range_addon_tier_11"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
        Ingredient.of("#c:gears/diamond"),
      ],
      inputFluid: {
        amount: 2000,
        fluid: "industrialforegoing:pink_slime",
      },
      processingTime: 400,
      output: Item.of(
        'industrialforegoing:infinity_trident[industrialforegoing:infinity_item_power=0L,industrialforegoing:infinity_item_special=false,industrialforegoing:infinity_item_selected_tier="poor",industrialforegoing:infinity_can_charge=true,industrialforegoing:infinity_trident_loyalty=0,industrialforegoing:infinity_trident_riptide=0,industrialforegoing:infinity_trident_channeling=false]'
      ),
    })
    .id("meatsalad:dissolution_chamber/infinity_trident")
})
