ServerEvents.recipes((event) => {
  removeRecipes(event, ["minecraft:netherite_upgrade_smithing_template"])
  event
    .shaped("minecraft:netherite_upgrade_smithing_template", ["nnn", "nNn", "nnn"], {
      n: "minecraft:netherrack",
      N: "#c:ingots/netherite",
    })
    .id("meatsalad:netherite_upgrade_smithing_template")
  event
    .shaped("2x minecraft:netherite_upgrade_smithing_template", ["nnn", "nNn", "nnn"], {
      n: "minecraft:netherrack",
      N: "minecraft:netherite_upgrade_smithing_template",
    })
    .id("meatsalad:netherite_upgrade_smithing_template_copy")
})


