RecipeViewerEvents.removeEntriesCompletely("item", (event) => {
  hideItems(event, ["irons_jewelry:ruby", "irons_jewelry:sapphire", "irons_jewelry:peridot"])
})

ClientEvents.lang("en_us", (event) => {
  event.add("irons_jewelry", "material.irons_jewelry.allthemodium", "Palladium")
})
