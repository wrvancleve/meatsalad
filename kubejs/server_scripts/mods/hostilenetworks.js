ServerEvents.recipes((event) => {
  replaceShaped(
    event,
    ["OGO", "RCR", "OGO"],
    {
      O: "#c:obsidian",
      G: "#c:glass_panes",
      R: "#c:dusts/redstone",
      C: "#c:circuits/ultimate",
    },
    Item.of("hostilenetworks:deep_learner")
  )

  replaceShaped(
    event,
    ["OTO", "MCM", "ORO"],
    {
      O: "#c:obsidian",
      T: "mekanism:teleportation_core",
      M: "meatsalad:mystery_goo",
      C: "#c:circuits/ultimate",
      R: "minecraft:comparator",
    },
    Item.of("hostilenetworks:sim_chamber")
  )
  replaceShaped(
    event,
    ["ONO", "GCG", "ORO"],
    {
      O: "#c:obsidian",
      N: "#c:ingots/netherite",
      G: "#c:ingots/blaze_gold",
      C: "#c:circuits/ultimate",
      R: "minecraft:comparator",
    },
    Item.of("hostilenetworks:loot_fabricator")
  )

  // Extra Nether Prediction Usages
  // event
  //   .shapeless("silentgear:crimson_iron_ingot", [
  //     "minecraft:magma_cream",
  //     "minecraft:blaze_powder",
  //     "#forge:ingots/iron",
  //     "hostilenetworks:nether_prediction",
  //   ])
  //   .id("meatsalad:crimson_iron_ingot")
  // event
  //   .shapeless("irons_spellbooks:cinder_essence", [
  //     "irons_spellbooks:arcane_essence",
  //     "hostilenetworks:nether_prediction",
  //   ])
  //   .id("meatsalad:cinder_essence")

  // Extra End Prediction Usages
  // event
  //   .shapeless("silentgear:azure_silver_ingot", [
  //     "minecraft:ender_pearl",
  //     "minecraft:ender_pearl",
  //     "#forge:ingots/silver",
  //     "hostilenetworks:end_prediction",
  //   ])
  //   .id("meatsalad:azure_silver_ingot")
  // event
  //   .shaped("minecraft:dragon_head", ["AAA", "BPB", "AAA"], {
  //     A: "hostilenetworks:end_prediction",
  //     P: Item.of("hostilenetworks:prediction", '{data_model:{id:"hostilenetworks:ender_dragon"}}').strongNBT(),
  //     B: "minecraft:dragon_breath",
  //   })
  //   .id("meatsalad:dragon_head")
})
