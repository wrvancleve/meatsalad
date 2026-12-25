ServerEvents.tags("block", (event) => {
  removeTags(event, [
    "powah:deepslate_uraninite_ore_poor",
    "powah:deepslate_uraninite_ore",
    "powah:deepslate_uraninite_ore_dense",
    "powah:uraninite_ore_poor",
    "powah:uraninite_ore",
    "powah:uraninite_ore_dense",
  ])
})

ServerEvents.tags("item", (event) => {
  removeTags(event, [
    "powah:uraninite_raw",
    "powah:deepslate_uraninite_ore_poor",
    "powah:deepslate_uraninite_ore",
    "powah:deepslate_uraninite_ore_dense",
    "powah:uraninite_ore_poor",
    "powah:uraninite_ore",
    "powah:uraninite_ore_dense",
  ])
})

ServerEvents.recipes((event) => {
  removeRecipes(event, [
    "powah:energizing/uraninite_from_ore_poor",
    "powah:energizing/uraninite_from_ore",
    "powah:energizing/uraninite_from_ore_dense",
    "powah:energizing/uraninite_from_raw",
    "powah:smelting/uraninite_from_raw_blasting",
    "powah:smelting/uraninite_from_raw",
  ])

  energize(
    event,
    [Ingredient.of("#c:raw_materials/uranium")],
    2000,
    Item.of("powah:uraninite", 2),
    "uraninite_from_raw"
  )
  energize(event, [Ingredient.of("#c:ores/uranium")], 50000, Item.of("powah:uraninite", 5), "uraninite_from_ore")
})
