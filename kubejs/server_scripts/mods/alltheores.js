// ServerEvents.tags("block", (event) => {
//   event.removeAll("forge:ore_bearing_ground/netherrack")
//   event.removeAll("forge:ore_bearing_ground/ancient_stone")
//   event.removeAll("forge:ore_bearing_ground/end_stone")
//   event.removeAll("forge:ores_in_ground/netherrack")
//   event.removeAll("forge:ores_in_ground/ancient_stone")
//   event.removeAll("forge:ores_in_ground/end_stone")
// })

ServerEvents.tags("item", (event) => {
  event.remove("irons_jewelry:lootable_gems", "alltheores:peridot")
  event.remove("irons_jewelry:lootable_gems", "alltheores:ruby")
  event.remove("irons_jewelry:lootable_gems", "alltheores:sapphire")
  // event.removeAll("forge:ore_bearing_ground/netherrack")
  // event.removeAll("forge:ore_bearing_ground/ancient_stone")
  // event.removeAll("forge:ore_bearing_ground/end_stone")
  // event.removeAll("forge:ores_in_ground/netherrack")
  // event.removeAll("forge:ores_in_ground/ancient_stone")
  // event.removeAll("forge:ores_in_ground/end_stone")
})

ServerEvents.recipes((event) => {
  event.remove({ input: "#alltheores:ore_hammers" })

  event
    .shapeless("4x alltheores:enderium_dust", [
      "#c:dusts/lead",
      "#c:dusts/lead",
      "#c:dusts/lead",
      "#c:dusts/diamond",
      "#c:ender_pearls",
      "#c:ender_pearls",
    ])
    .id("meatsalad:enderium_dust")
})
