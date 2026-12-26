AStages.customizeStage("the_nether")
  .serverOnly()
  .whenGranted((event) => {
    event.server.players.forEach((player) => {
      player.unlockAdvancement("meatsalad:stage/the_nether")
    })
  })

AStages.customizeStage("the_other")
  .serverOnly()
  .whenGranted((event) => {
    event.server.players.forEach((player) => {
      player.unlockAdvancement("meatsalad:stage/the_other")
    })
  })

AStages.customizeStage("the_end")
  .serverOnly()
  .whenGranted((event) => {
    event.server.players.forEach((player) => {
      player.unlockAdvancement("meatsalad:stage/the_end")
    })
  })
AStages.addRestrictionForStructure("meatsalad/the_end_structures", "the_end", [
  "legendary_monsters:cloudy_temple",
  "legendary_monsters:collapsed_kingdom",
]).denyEnter()

// Recipe Stages
AStages.customizeStage("netherite_upgrade").serverOnly()
AStages.addRestrictionForRecipe(
  "meatsalad/netherite_upgrade",
  "netherite_upgrade",
  "minecraft:crafting",
  "meatsalad:netherite_upgrade_smithing_template"
)
AStages.addRestrictionForRecipe(
  "meatsalad/netherite_upgrade_copy",
  "netherite_upgrade",
  "minecraft:crafting",
  "meatsalad:netherite_upgrade_smithing_template_copy"
)
AStages.customizeStage("uu_matter").serverOnly()

// Class Stages
AStages.customizeStage("warrior_class")
  .chatMessageOnRemove((stage) =>
    Component.literal("Your previous class has been cleared! Open the class selection to pick a new one!")
  )
  .playerOnly()
AStages.customizeStage("archer_class")
  .chatMessageOnRemove((stage) =>
    Component.literal("Your previous class has been cleared! Open the class selection to pick a new one!")
  )
  .playerOnly()
AStages.customizeStage("guardian_class")
  .chatMessageOnRemove((stage) =>
    Component.literal("Your previous class has been cleared! Open the class selection to pick a new one!")
  )
  .playerOnly()
AStages.customizeStage("mage_class")
  .chatMessageOnRemove((stage) =>
    Component.literal("Your previous class has been cleared! Open the class selection to pick a new one!")
  )
  .playerOnly()

// Class Skills
AStages.customizeStage("extra_ring_1").playerOnly()
AStages.customizeStage("extra_charm_1").playerOnly()

// Class Passives
AStages.customizeStage("berserk").playerOnly()
AStages.customizeStage("opening_strike").playerOnly()
AStages.customizeStage("farshot").playerOnly()
AStages.customizeStage("bowmaster_surge").playerOnly()
AStages.customizeStage("damage_control").playerOnly()
AStages.customizeStage("iron_will").playerOnly()
AStages.customizeStage("mp_rage").playerOnly()
AStages.customizeStage("arcane_reserve").playerOnly()
