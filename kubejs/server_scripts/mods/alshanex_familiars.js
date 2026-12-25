ServerEvents.recipes((event) => {
  removeRecipes(event, [
    "alshanex_familiars:ritual_recipes/dragon_warrior_shard",
    "alshanex_familiars:ritual_recipes/magic_power_tier_3",
    "alshanex_familiars:ritual_recipes/magic_resist_tier_3",
  ])

  replaceShaped(
    event,
    ["DDD", "DGD", "DDD"],
    {
      D: "quark:dragon_scale",
      G: "alshanex_familiars:life_fruit_tier_2",
    },
    Item.of("alshanex_familiars:life_fruit_tier_3"),
    "health_tier_3"
  )

  event
    .custom({
      type: "alshanex_familiars:ritual_recipe",
      central_item: {
        item: "minecraft:sniffer_egg",
      },
      inputs: [
        {
          ingredient: {
            item: "quark:dragon_scale",
          },
          count: 1,
          consume: true,
        },
        {
          ingredient: {
            item: "alshanex_familiars:pet_soul",
          },
          count: 1,
          consume: true,
        },
        {
          ingredient: {
            item: "irons_spellbooks:ender_rune",
          },
          count: 1,
          consume: true,
        },
        {
          ingredient: {
            item: "minecraft:dragon_breath",
          },
          count: 1,
          consume: true,
        },
      ],
      result: {
        id: "familiarslib:familiar_egg",
        components: { "familiarslib:familiar_type": "alshanex_familiars:dragon_warrior_pet" },
      },
      particle_type: "irons_spellbooks:unstable_ender",
    })
    .id(`meatsalad:ritual_recipes/dragon_warrior_shard`)

  event
    .custom({
      type: "alshanex_familiars:ritual_recipe",
      central_item: {
        item: "alshanex_familiars:magic_power_tier_2",
      },
      inputs: [
        {
          ingredient: {
            item: "irons_spellbooks:divine_soulshard",
          },
          count: 1,
          consume: false,
        },
        {
          ingredient: {
            item: "minecraft:end_crystal",
          },
          count: 1,
          consume: true,
        },
        {
          ingredient: {
            item: "minecraft:end_rod",
          },
          count: 1,
          consume: true,
        },
        {
          ingredient: {
            item: "quark:dragon_scale",
          },
          count: 1,
          consume: true,
        },
      ],
      result: {
        id: "alshanex_familiars:magic_power_tier_3",
      },
      particle_type: "irons_spellbooks:cleanse",
    })
    .id(`meatsalad:ritual_recipes/magic_power_tier_3`)

  event
    .custom({
      type: "alshanex_familiars:ritual_recipe",
      central_item: {
        item: "alshanex_familiars:magic_resist_tier_2",
      },
      inputs: [
        {
          ingredient: {
            item: "irons_spellbooks:divine_soulshard",
          },
          count: 1,
          consume: false,
        },
        {
          ingredient: {
            item: "minecraft:popped_chorus_fruit",
          },
          count: 1,
          consume: true,
        },
        {
          ingredient: {
            item: "minecraft:crying_obsidian",
          },
          count: 1,
          consume: true,
        },
        {
          ingredient: {
            item: "quark:dragon_scale",
          },
          count: 1,
          consume: true,
        },
      ],
      result: {
        id: "alshanex_familiars:magic_resist_tier_3",
      },
      particle_type: "irons_spellbooks:unstable_ender",
    })
    .id(`meatsalad:ritual_recipes/magic_resist_tier_3`)
})
