RecipeViewerEvents.removeEntriesCompletely("item", (event) => {
  hideItems(event, [
    "endrem:corrupted_eye",
    "endrem:cryptic_eye",
    "endrem:rogue_eye",
    "endrem:undead_soul",
    "endrem:witch_eye",
    "endrem:witch_pupil",
  ])
})

ClientEvents.lang("en_us", (event) => {
  event.add(
    "endrem",
    "item.endrem.old_eye.description",
    "§7§oLegends say this eye once belonged to ancient builders who succumbed to a terrible virus"
  )
})
