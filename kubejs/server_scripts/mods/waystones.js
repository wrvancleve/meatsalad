ServerEvents.recipes((event) => {
  removeUsages(event, ["waystones:warp_dust"])

  replaceShaped(
    event,
    ["PPP", "GTG", "PPP"],
    {
      P: "#c:paper",
      G: "#c:nuggets/gold",
      T: "mekanism:teleportation_core",
    },
    Item.of("waystones:return_scroll")
  )
  replaceShaped(
    event,
    ["PPP", "FTF", "PPP"],
    {
      P: "#c:paper",
      F: "#c:feathers",
      T: "mekanism:teleportation_core",
    },
    Item.of("waystones:blank_scroll")
  )
  replaceShaped(
    event,
    ["PPP", "ETE", "PPP"],
    {
      P: "#c:paper",
      E: "minecraft:echo_shard",
      T: "mekanism:teleportation_core",
    },
    Item.of("waystones:warp_scroll")
  )

  replaceShaped(
    event,
    ["STS"],
    {
      S: "minecraft:stone_bricks",
      T: "mekanism:teleportation_core",
    },
    Item.of("waystones:warp_plate")
  )
  replaceShaped(
    event,
    ["AEA", "ETE", "AEA"],
    {
      A: "#c:gems/amethyst",
      E: "minecraft:echo_shard",
      T: "mekanism:teleportation_core",
    },
    Item.of("waystones:warp_stone")
  )

  replaceShaped(
    event,
    [" S ", "SLS", "SWS"],
    {
      S: "minecraft:stone_bricks",
      W: "waystones:warp_stone",
      L: "minecraft:lodestone",
    },
    Item.of("waystones:waystone")
  )
  replaceShaped(
    event,
    [" S ", "SLS", "SWS"],
    {
      S: "minecraft:mossy_stone_bricks",
      W: "waystones:warp_stone",
      L: "minecraft:lodestone",
    },
    Item.of("waystones:mossy_waystone")
  )
  replaceShaped(
    event,
    [" S ", "SLS", "SWS"],
    {
      S: "minecraft:chiseled_sandstone",
      W: "waystones:warp_stone",
      L: "minecraft:lodestone",
    },
    Item.of("waystones:sandy_waystone")
  )
  replaceShaped(
    event,
    [" S ", "SLS", "SWS"],
    {
      S: "minecraft:deepslate",
      W: "waystones:warp_stone",
      L: "minecraft:lodestone",
    },
    Item.of("waystones:deepslate_waystone")
  )
  replaceShaped(
    event,
    [" S ", "SLS", "SWS"],
    {
      S: "minecraft:blackstone",
      W: "waystones:warp_stone",
      L: "minecraft:lodestone",
    },
    Item.of("waystones:blackstone_waystone")
  )
  replaceShaped(
    event,
    [" S ", "SLS", "SWS"],
    {
      S: "minecraft:end_stone_bricks",
      W: "waystones:warp_stone",
      L: "minecraft:lodestone",
    },
    Item.of("waystones:end_stone_waystone")
  )
})
