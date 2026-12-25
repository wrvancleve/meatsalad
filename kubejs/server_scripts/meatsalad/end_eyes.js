ServerEvents.tags("item", (event) => {
  event.add("c:eyes_of_ender", "minecraft:ender_eye")
  END_EYES.forEach((eye) => {
    event.add("c:eyes_of_ender", `endrem:${eye}_eye`)
    event.add("endrem:eyes_of_ender", `endrem:${eye}_eye`)
  })
})

ServerEvents.recipes((event) => {
  removeRecipes(event, ["endrem:exotic_eye", "endrem:undead_eye", "endrem:witch_eye"])

  energize(event, [Ingredient.of("#endrem:eyes_of_ender")], 20000, Item.of("meatsalad:mystery_goo"))

  // Switch to dark matter?
  nucleosynthesize(event, Ingredient.of("#c:eyes_of_ender"), Item.of("meatsalad:mystery_goo"))
})

LootJS.modifiers((event) => {
  // event.removeGlobalModifiers("endrem:abandoned_mineshaft")
  // event.removeGlobalModifiers("endrem:bastion_treasure")
  // event.removeGlobalModifiers("endrem:buried_treasure")
  // event.removeGlobalModifiers("endrem:desert_pyramid")
  // event.removeGlobalModifiers("endrem:elder_guardian")
  // event.removeGlobalModifiers("endrem:evoker")
  // event.removeGlobalModifiers("endrem:igloo_chest")
  // event.removeGlobalModifiers("endrem:jungle_temple")
  // event.removeGlobalModifiers("endrem:nether_bridge")
  // event.removeGlobalModifiers("endrem:pillager_outpost")
  // event.removeGlobalModifiers("endrem:shipwreck_treasure")
  // event.removeGlobalModifiers("endrem:simple_dungeon")
  // event.removeGlobalModifiers("endrem:skeleton_horse")
  // event.removeGlobalModifiers("endrem:witch")
  // event.removeGlobalModifiers("endrem:wither")
  // event.removeGlobalModifiers("endrem:woodland_mansion")
  event.removeGlobalModifiers(/endrem:.*/)
})
