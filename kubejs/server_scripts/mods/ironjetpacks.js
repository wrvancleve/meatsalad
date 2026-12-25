ServerEvents.tags("item", (event) => {
  event.remove("curios:body", "ironjetpacks:jetpack")
  event.add("curios:back", "ironjetpacks:jetpack")
})

ServerEvents.recipes((event) => {
  let createCellRecipe = (name, material, material_type, coil) => {
    event
      .shaped(Item.of(`ironjetpacks:cell[ironjetpacks:jetpack_id="ironjetpacks:${name}"]`), [" R ", "MCM", " R "], {
        M: `#c:${material_type}s/${material}`,
        C: coil,
        R: "#c:dusts/redstone",
      })
      .id(`meatsalad:${name}_cell`)
  }
  let createThrusterRecipe = (name, material, material_type, coil) => {
    event
      .shaped(Item.of(`ironjetpacks:thruster[ironjetpacks:jetpack_id="ironjetpacks:${name}"]`), ["MCM", "CFC", "MFM"], {
        M: `#c:${material_type}s/${material}`,
        C: coil,
        F: "minecraft:fire_charge",
      })
      .id(`meatsalad:${name}_thruster`)
  }

  createCellRecipe("diamond", "diamond", "gem", "ironjetpacks:basic_coil")
  createCellRecipe("netherite", "netherite", "ingot", "ironjetpacks:basic_coil")
  createCellRecipe("palladium", "allthemodium", "ingot", "ironjetpacks:advanced_coil")
  createCellRecipe("vibranium", "vibranium", "ingot", "ironjetpacks:elite_coil")
  createCellRecipe("unobtainium", "unobtainium", "ingot", "ironjetpacks:ultimate_coil")
  createThrusterRecipe("diamond", "diamond", "gem", "ironjetpacks:basic_coil")
  createThrusterRecipe("netherite", "netherite", "ingot", "ironjetpacks:basic_coil")
  createThrusterRecipe("palladium", "allthemodium", "ingot", "ironjetpacks:advanced_coil")
  createThrusterRecipe("vibranium", "vibranium", "ingot", "ironjetpacks:elite_coil")
  createThrusterRecipe("unobtainium", "unobtainium", "ingot", "ironjetpacks:ultimate_coil")

  event
    .custom({
      type: "cataclysm:weapon_fusion",
      base: Ingredient.of('ironjetpacks:jetpack[ironjetpacks:jetpack_id="ironjetpacks:unobtainium"]'),
      addition: Ingredient.of("meatsalad:infinity_fabric"),
      result: Item.of('ironjetpacks:jetpack[ironjetpacks:jetpack_id="ironjetpacks:creative",rarity="epic"]'),
    })
    .id("meatsalad:fusion/creative_jetpack")
})
