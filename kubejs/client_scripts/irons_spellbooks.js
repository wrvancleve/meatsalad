RecipeViewerEvents.removeEntriesCompletely("item", (event) => {
  hideItems(event, ["irons_spellbooks:dragonskin", "irons_spellbooks:rotten_spell_book"])
})

ClientEvents.lang("en_us", (event) => {
  event.add("irons_spellbooks", "item.irons_spellbooks.dragonskin_spell_book", "Dragon Scale Spell Book")
})
