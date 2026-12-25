const MobGatewayRecipe = (item) => {
  return {
    pattern: ["III", "IGI", "III"],
    key: {
      I: item,
      G: "meatsalad:mystery_goo",
    },
  }
}

const GATES = [
  {
    type: "mob",
    id: "gateways:basic/slime",
    recipe: MobGatewayRecipe("minecraft:slime_ball"),
  },
  {
    type: "mob",
    id: "gateways:basic/blaze",
    recipe: MobGatewayRecipe("minecraft:blaze_rod"),
    conditions: getWorldStageCondition({ nether: true }),
  },
  {
    type: "mob",
    id: "gateways:basic/enderman",
    recipe: MobGatewayRecipe("minecraft:ender_pearl"),
    conditions: END_STAGE_CONDITION,
  },
  {
    type: "mob",
    id: "meatsalad:breeze",
    recipe: MobGatewayRecipe("minecraft:breeze_rod"),
  },
  {
    type: "mob",
    id: "meatsalad:creeper",
    recipe: MobGatewayRecipe("minecraft:gunpowder"),
  },
  {
    type: "mob",
    id: "meatsalad:skeleton",
    recipe: MobGatewayRecipe("minecraft:bone"),
  },
  {
    type: "mob",
    id: "meatsalad:spider",
    recipe: MobGatewayRecipe("minecraft:spider_eye"),
  },
  {
    type: "mob",
    id: "meatsalad:magma_cube",
    recipe: MobGatewayRecipe("minecraft:magma_cream"),
    conditions: getWorldStageCondition({ nether: true }),
  },
  {
    type: "mob",
    id: "meatsalad:shulker",
    recipe: MobGatewayRecipe("minecraft:shulker_shell"),
    conditions: END_STAGE_CONDITION,
  },
  {
    type: "mob",
    id: "meatsalad:wither_skeleton",
    recipe: MobGatewayRecipe("minecraft:wither_skeleton_skull"),
    conditions: getWorldStageCondition({ nether: true }),
  },
  {
    type: "mob",
    id: "meatsalad:zombie",
    recipe: MobGatewayRecipe("minecraft:rotten_flesh"),
  },
  {
    type: "structure",
    id: "gateways:hellish_fortress",
    recipe: {
      pattern: ["BEB", "GeG", "NNN"],
      key: {
        B: "minecraft:blaze_rod",
        E: "minecraft:wither_skeleton_skull",
        G: "#c:storage_blocks/gold",
        e: "meatsalad:mystery_goo",
        N: "minecraft:nether_bricks",
      },
    },
  },
  {
    type: "structure",
    id: "meatsalad:magic",
    recipe: {
      pattern: ["AAA", "GeG", "AAA"],
      key: {
        A: "irons_spellbooks:arcane_essence",
        G: "#c:storage_blocks/copper",
        e: "meatsalad:mystery_goo",
      },
    },
  },
  {
    type: "structure",
    id: "meatsalad:otherside",
    recipe: {
      pattern: ["BWB", "GeG", "SSS"],
      key: {
        B: "bhc:wither_bone",
        W: "minecraft:wither_skeleton_skull",
        G: "#c:storage_blocks/diamond",
        e: "meatsalad:mystery_goo",
        S: "allthemodium:ancient_stone",
      },
    },
  },
  {
    type: "structure",
    id: "meatsalad:outer_end",
    recipe: {
      pattern: ["PSP", "DGD", "EEE"],
      key: {
        P: "minecraft:popped_chorus_fruit",
        S: "minecraft:shulker_shell",
        D: "#c:storage_blocks/diamond",
        G: "meatsalad:mystery_goo",
        E: "minecraft:end_stone",
      },
    },
  },
  {
    type: "rarity",
    id: "apotheosis:tiered/frontier",
  },
  {
    type: "rarity",
    id: "apotheosis:tiered/ascent",
  },
  {
    type: "rarity",
    id: "apotheosis:tiered/summit",
  },
  {
    type: "rarity",
    id: "apotheosis:tiered/pinnacle",
    recipe: {
      pattern: ["SWS", "DPD", "GGG"],
      key: {
        S: "minecraft:shulker_shell",
        W: "apothic_enchanting:warden_tendril",
        D: "apothic_enchanting:infused_breath",
        P: "apotheosis:godforged_pearl",
        G: "apotheosis:gem_dust",
      },
    },
  },
  {
    type: "rarity",
    id: "apotheosis:endless_invader",
  },
  {
    type: "rarity",
    id: "meatsalad:ancient",
    recipe: {
      type: "extendedcrafting:shaped_table",
      pattern: ["  eee  ", " eeeee ", "eeASAee", "eeNGEee", "eeADAee", " eeeee ", "  eee  "],
      // ["   eee   ", " eeeeeee ", " eeeeeee ", "eeASAee", "eeNGEee", "eeADAee", " eeeeeee ", " eeeeeee ", "   eee   "],
      key: {
        e: Ingredient.of("minecraft:ender_pearl"),
        A: Ingredient.of("meatsalad:nebula_dust"),
        S: Ingredient.of("minecraft:netherite_scrap"),
        N: Ingredient.of("minecraft:nether_star"),
        E: Ingredient.of("meatsalad:ender_star"),
        G: Ingredient.of("meatsalad:mystery_goo"),
        D: Ingredient.of("meatsalad:dark_matter"),
      },
    },
  },
  {
    type: "rarity",
    id: "meatsalad:celestial",
    recipe: {
      type: "extendedcrafting:shaped_table",
      pattern: ["  eee  ", " eeeee ", "eeASAee", "eeNGEee", "eeADAee", " eeeee ", "  eee  "],
      key: {
        e: Ingredient.of("minecraft:ender_pearl"),
        A: Ingredient.of("meatsalad:nebula_dust"),
        S: Ingredient.of("meatsalad:sanguinite"),
        N: Ingredient.of("minecraft:nether_star"),
        E: Ingredient.of("meatsalad:ender_star"),
        G: Ingredient.of("meatsalad:mystery_goo"),
        D: Ingredient.of("meatsalad:dark_matter"),
      },
    },
  },
  {
    type: "rarity",
    id: "meatsalad:empyrean",
    recipe: {
      type: "extendedcrafting:shaped_table",
      pattern: ["  eee  ", " eeeee ", "eeALAee", "eeNGEee", "eeADAee", " eeeee ", "  eee  "],
      key: {
        e: Ingredient.of("minecraft:ender_pearl"),
        A: Ingredient.of("meatsalad:nebula_dust"),
        L: Ingredient.of("meatsalad:luminite"),
        N: Ingredient.of("minecraft:nether_star"),
        E: Ingredient.of("meatsalad:ender_star"),
        G: Ingredient.of("meatsalad:mystery_goo"),
        D: Ingredient.of("meatsalad:dark_matter"),
      },
    },
  },
]

ServerEvents.recipes((event) => {
  removeRecipes(event, [
    "gateways:basic/blaze",
    "gateways:basic/slime",
    "gateways:basic/enderman",
    "gateways:endless/blaze",
    // "gateways:emerald_grove",
    "gateways:hellish_fortress", // Flesh, Skull, Gold, Blaze Rod
    // "gateways:overworldian_nights", // Glowstone, Spider Eye, Gunpowder, Bone, Flesh
    "apotheosis:gateways/tiered/pinnacle",
  ])

  const gatePearls = []
  for (let gate of GATES) {
    let gateId = gate.id
    let gateName = gateId.split(":").pop().split("/").pop()
    let gatePearlId = `gateways:gate_pearl[gateways:gateway="${gateId}"]`
    if (gate.recipe != null) {
      if (gate.recipe.type == null) {
        event.shaped(Item.of(gatePearlId), gate.recipe.pattern, gate.recipe.key).id(`meatsalad:${gateName}_gate`)
      } else {
        event.custom(Object.assign({ result: Item.of(gatePearlId) }, gate.recipe)).id(`meatsalad:${gateName}_gate`)
      }
    }
    gatePearls.push(Ingredient.of(gatePearlId))
  }

  event
    .custom({
      type: "apotheosis:salvaging",
      input: gatePearls,
      outputs: [
        {
          max_count: 1,
          min_count: 1,
          stack: {
            count: 1,
            id: "meatsalad:mystery_goo",
          },
        },
      ],
    })
    .id("meatsalad:salvaging/gateways")
})

LootJS.lootTables((event) => {
  const TABLES = {
    gates: {
      random: GATES.filter((gate) => gate.type == "mob").map((gate) =>
        CUSTOM_LOOT.entries.gates.specific(gate.id, gate.conditions ? { conditions: gate.conditions } : undefined)
      ),
    },
    gateway_resources: {
      random: [CUSTOM_LOOT.entries.gates.random(), CUSTOM_LOOT.entries.mysteryGoo({ weight: 2 })],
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
