ServerEvents.tags("block", (event) => {
  event.removeAll("silentgear:incorrect_for_amethyst_tools")
  event.removeAll("silentgear:incorrect_for_azure_electrum_tools")
  event.removeAll("silentgear:incorrect_for_azure_silver_tools")
  event.removeAll("silentgear:incorrect_for_bamboo_tools")
  event.removeAll("silentgear:incorrect_for_basalt_tools")
  event.removeAll("silentgear:incorrect_for_blackstone_tools")
  event.removeAll("silentgear:incorrect_for_blaze_gold_tools")
  event.removeAll("silentgear:incorrect_for_bone_tools")
  event.removeAll("silentgear:incorrect_for_bronze_tools")
  event.removeAll("silentgear:incorrect_for_copper_tools")
  event.removeAll("silentgear:incorrect_for_crimson_iron_tools")
  event.removeAll("silentgear:incorrect_for_crimson_steel_tools")
  event.removeAll("silentgear:incorrect_for_diamond_tools")
  event.removeAll("silentgear:incorrect_for_dimerald_tools")
  event.removeAll("silentgear:incorrect_for_emerald_tools")
  event.removeAll("silentgear:incorrect_for_end_stone_tools")
  event.removeAll("silentgear:incorrect_for_flint_tools")
  event.removeAll("silentgear:incorrect_for_gold_tools")
  event.removeAll("silentgear:incorrect_for_high_carbon_steel_tools")
  event.removeAll("silentgear:incorrect_for_iron_tools")
  event.removeAll("silentgear:incorrect_for_lapis_lazuli_tools")
  event.removeAll("silentgear:incorrect_for_netherrack_tools")
  event.removeAll("silentgear:incorrect_for_netherwood_tools")
  event.removeAll("silentgear:incorrect_for_obsidian_tools")
  event.removeAll("silentgear:incorrect_for_quartz_tools")
  event.removeAll("silentgear:incorrect_for_sandstone_tools")
  event.removeAll("silentgear:incorrect_for_stone_tools")
  event.removeAll("silentgear:incorrect_for_terracotta_tools")
  event.removeAll("silentgear:incorrect_for_tyrian_steel_tools")
  event.removeAll("silentgear:incorrect_for_wood_tools")

  event.remove("neoforge:needs_netherite_tool", "#c:ores/azure_silver")
  event.add("c:needs_vibranium_tool", "#c:ores/azure_silver")
})

ServerEvents.tags("item", (event) => {
  event.remove("silentgear:grader_catalysts", "silentgear:glowing_dust")
  event.remove("silentgear:grader_catalysts/tier1", "silentgear:glowing_dust")
  event.remove("silentgear:grader_catalysts", "silentgear:blazing_dust")
  event.remove("silentgear:grader_catalysts/tier2", "silentgear:blazing_dust")
  event.remove("silentgear:grader_catalysts", "silentgear:glittery_dust")
  event.remove("silentgear:grader_catalysts/tier3", "silentgear:glittery_dust")

  event.remove("silentgear:starlight_charger_catalysts", "silentgear:blaze_gold_dust")
  event.remove("silentgear:starlight_charger_catalysts/tier1", "silentgear:blaze_gold_dust")
  event.remove("silentgear:starlight_charger_catalysts", "silentgear:azure_silver_dust")
  event.remove("silentgear:starlight_charger_catalysts/tier2", "silentgear:azure_silver_dust")
  event.remove("silentgear:starlight_charger_catalysts", "silentgear:starmetal_dust")
  event.remove("silentgear:starlight_charger_catalysts/tier3", "silentgear:starmetal_dust")
})

ServerEvents.recipes((event) => {
  removeRecipes(event, [
    "silentgear:stone_anvil",
    "silentgear:material_grader",
    "silentgear:starlight_charger",
    "silentgear:alloy_forge",
    "silentgear:recrystallizer",
    "silentgear:refabricator",
    "silentgear:crude_mixer",
    "silentgear:super_mixer",
    "silentgear:metal_press",
    "silentgear:glowing_dust",
    "silentgear:blazing_dust",
    "silentgear:glittery_dust",
    "silentgear:paint_mixer",

    "silentgear:starmetal_dust",
    "silentgear:jeweler_tools",
    "silentgear:bracelet_template",
    "silentgear:bracelet_blueprint",
    "silentgear:ring_template",
    "silentgear:ring_blueprint",
    "silentgear:necklace_template",
    "silentgear:necklace_blueprint",
    "silentgear:coating_template",
    "silentgear:coating_blueprint",
    "silentgear:coating_smithing_template",
    "silentgear:coating_smithing_template_duplication",
  ])

  // replaceShaped(
  //   event,
  //   ["NII", "APB", "IIE"],
  //   {
  //     N: "silentgear:nether_star_fragment",
  //     I: "#c:dusts/iron",
  //     A: "#c:dusts/azure_electrum",
  //     P: "#c:dusts/platinum",
  //     B: "#c:dusts/blaze_gold",
  //     E: "meatsalad:ender_star_fragment",
  //   },
  //   Item.of("silentgear:starmetal_dust")
  // )
})
