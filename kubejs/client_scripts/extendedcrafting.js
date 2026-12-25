RecipeViewerEvents.removeCategories((event) => {
  event.remove("extendedcrafting:advanced_crafting")
  event.remove("extendedcrafting:basic_crafting")
  event.remove("extendedcrafting:elite_crafting")
})

RecipeViewerEvents.removeEntriesCompletely("item", (event) => {
  hideItems(event, [
    "extendedcrafting:luminessence_block",
    "extendedcrafting:black_iron_block",
    "extendedcrafting:redstone_ingot_block",
    "extendedcrafting:enhanced_redstone_ingot_block",
    "extendedcrafting:ender_ingot_block",
    "extendedcrafting:enhanced_ender_ingot_block",
    "extendedcrafting:crystaltine_block",
    "extendedcrafting:the_ultimate_block",
    "extendedcrafting:nether_star_block",
    "extendedcrafting:flux_star_block",
    "extendedcrafting:ender_star_block",
    "extendedcrafting:frame",
    "extendedcrafting:pedestal",
    "extendedcrafting:crafting_core",
    "extendedcrafting:basic_table",
    "extendedcrafting:advanced_table",
    "extendedcrafting:elite_table",
    "extendedcrafting:basic_auto_table",
    "extendedcrafting:advanced_auto_table",
    "extendedcrafting:elite_auto_table",
    "extendedcrafting:luminessence",
    "extendedcrafting:black_iron_ingot",
    "extendedcrafting:redstone_ingot",
    "extendedcrafting:enhanced_redstone_ingot",
    "extendedcrafting:ender_ingot",
    "extendedcrafting:enhanced_ender_ingot",
    "extendedcrafting:crystaltine_ingot",
    "extendedcrafting:the_ultimate_ingot",
    "extendedcrafting:black_iron_nugget",
    "extendedcrafting:redstone_nugget",
    "extendedcrafting:enhanced_redstone_nugget",
    "extendedcrafting:ender_nugget",
    "extendedcrafting:enhanced_ender_nugget",
    "extendedcrafting:crystaltine_nugget",
    "extendedcrafting:the_ultimate_nugget",
    "extendedcrafting:black_iron_slate",
    "extendedcrafting:basic_catalyst",
    "extendedcrafting:advanced_catalyst",
    "extendedcrafting:elite_catalyst",
    "extendedcrafting:ultimate_catalyst",
    "extendedcrafting:redstone_catalyst",
    "extendedcrafting:enhanced_redstone_catalyst",
    "extendedcrafting:ender_catalyst",
    "extendedcrafting:enhanced_ender_catalyst",
    "extendedcrafting:crystaltine_catalyst",
    "extendedcrafting:the_ultimate_catalyst",
    "extendedcrafting:basic_component",
    "extendedcrafting:advanced_component",
    "extendedcrafting:elite_component",
    "extendedcrafting:ultimate_component",
    "extendedcrafting:redstone_component",
    "extendedcrafting:enhanced_redstone_component",
    "extendedcrafting:ender_component",
    "extendedcrafting:enhanced_ender_component",
    "extendedcrafting:crystaltine_component",
    "extendedcrafting:the_ultimate_component",
    "extendedcrafting:flux_star",
    "extendedcrafting:ender_star",
    "extendedcrafting:handheld_table",
    Item.of('patchouli:guide_book[patchouli:book="extendedcrafting:guide"]'),
  ])
})

ItemEvents.modifyTooltips((event) => {
  event.modify("extendedcrafting:ultimate_table", (tooltip) => {
    tooltip.removeLine(1)
  })
  event.modify("extendedcrafting:ultimate_auto_table", (tooltip) => {
    tooltip.removeLine(1)
  })
})
