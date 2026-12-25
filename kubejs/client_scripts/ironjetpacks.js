RecipeViewerEvents.removeEntriesCompletely("item", (event) => {
  hideItems(event, [
    Item.of('ironjetpacks:cell[ironjetpacks:jetpack_id="ironjetpacks:creative"]'),
    Item.of('ironjetpacks:thruster[ironjetpacks:jetpack_id="ironjetpacks:creative"]'),
    Item.of('ironjetpacks:capacitor[ironjetpacks:jetpack_id="ironjetpacks:creative"]'),
  ])
})
