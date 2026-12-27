ClientEvents.lang("en_us", (event) => {
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:boss/blood_tyrant", "Gem of the Blood Tyrant")
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:boss/fallen_warrior", "Gem of the Fallen Warrior")
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:boss/guardian_of_hell", "Gem of the Guardian of Hell")
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:boss/infernal_overlord", "Gem of the Infernal Overlord")
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:boss/ruler_of_abyss", "Gem of the Ruler of Abyss")
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:boss/void_guardian", "Gem of the Void Guardian")
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:boss/withered_sentinel", "Gem of the Withered Sentinel")
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:boss/howling_storm", "Gem of the Howling Storm")
  event.add("apotheosis", "item.apotheosis.gem.meatsalad:core/prosperity", "Prosperity Gem")
  // event.add('apotheosis', 'item.apotheosis.gem.meatsalad:class/aegis', 'Gem of the Aegis')
  // event.add('apotheosis', 'item.apotheosis.gem.meatsalad:class/archmage', 'Gem of the Archmage')
  // event.add('apotheosis', 'item.apotheosis.gem.meatsalad:class/marksman', 'Gem of the Marksman')
  // event.add('apotheosis', 'item.apotheosis.gem.meatsalad:class/titan', 'Gem of the Titan')

  event.add("apotheosis", "rarity.apotheosis:ancient", "Ancient")
  event.add("apotheosis", "rarity.apotheosis:celestial", "Celestial")
  event.add("apotheosis", "rarity.apotheosis:empyrean", "Empyrean")
  event.add("apotheosis", "affix.apotheosis:melee/attribute/experienced", "Experienced")
  event.add("apotheosis", "affix.apotheosis:melee/attribute/experienced.suffix", "of the Scholar")
  event.add("apotheosis", "affix.apotheosis:breaker/effect/excavating", "Excavating")
  event.add("apotheosis", "affix.apotheosis:breaker/effect/excavating.suffix", "of the Earthbreaker")
  event.add("apotheosis", "affix.apotheosis:breaker/effect/excavating.desc", "This tool breaks in a %sx%s area.")
  event.add("apotheosis", "affix.apotheosis:breaker/ability/quarrying", "Quarrying")
  event.add("apotheosis", "affix.apotheosis:breaker/ability/quarrying.suffix", "of the World-Breaker")
  event.add("apotheosis", "affix.apotheosis:breaker/ability/quarrying.desc", "This tool breaks in a %sx%s area.")

  event.add("apotheosis", "advancements.apotheosis.progression.ascent.criteria.custom_trigger", "Enter The Nether")
  event.add("apotheosis", "advancements.apotheosis.progression.summit.criteria.custom_trigger", "Enter The Other")
  event.add(
    "apotheosis",
    "advancements.apotheosis.progression.pinnacle.criteria.custom_trigger",
    "Slay the Ender Dragon"
  )
})

ItemEvents.modifyTooltips((event) => {
  event.modify("apotheosis:sigil_of_socketing", (tooltip) => {
    tooltip.removeLine(1)
    tooltip.insert(1, Text.gray("Adds one socket to an item (up to 2)"))
  })
})
