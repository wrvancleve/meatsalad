ServerEvents.tags("item", (event) => {
  removeTags(event, [
    "bhc:heart_amulet",
    "bhc:soul_heart_amulet",
    "bhc:blade_of_vitality",
    "bhc:vigor_bow",
    "bhc:relic_apple",
  ])

  event.add("curios:necklace", "bhc:heart_amulet")
  event.add("curios:necklace", "bhc:soul_heart_amulet")
})

ServerEvents.recipes((event) => {
  removeUsages(event, [
    "bhc:red_heart_melted",
    "bhc:yellow_heart_melted",
    "bhc:green_heart_melted",
    "bhc:blue_heart_melted",
    "bhc:red_heartpulse_belt",
    "bhc:yellow_heartpulse_belt",
    "bhc:green_heartpulse_belt",
    "bhc:blue_heartpulse_belt",
    "bhc:blue_heart_canister",
    "bhc:blade_of_vitality",
    "bhc:vigor_bow",
  ])
  removeRecipes(event, ["bhc:canister", "bhc:relic_apple", "bhc:relic_apple_rotated"])

  replaceShaped(
    event,
    ["iii", "ahb", "iii"],
    {
      i: "#c:ingots/iron",
      a: "#c:wither_bones",
      h: "bhc:red_heart",
      b: "minecraft:golden_apple",
    },
    Item.of("bhc:red_heart_canister")
  )
  replaceShaped(
    event,
    ["iii", "ahb", "iii"],
    {
      i: "#c:ingots/iron",
      a: "minecraft:ghast_tear",
      h: "bhc:yellow_heart",
      b: "minecraft:glistering_melon_slice",
    },
    Item.of("bhc:yellow_heart_canister")
  )
  replaceShaped(
    event,
    ["iii", "ahb", "iii"],
    {
      i: "#c:ingots/iron",
      a: "minecraft:nether_star",
      h: "bhc:green_heart",
      b: "minecraft:enchanted_golden_apple",
    },
    Item.of("bhc:green_heart_canister")
  )
  replaceShaped(
    event,
    ["iii", "ahb", "iii"],
    {
      i: "#c:ingots/iron",
      a: "meatsalad:ender_star",
      h: "bhc:blue_heart",
      // b: "meatsalad:enchanted_golden_nether_banana",
      b: "silentgear:golden_nether_banana",
    },
    Item.of("bhc:blue_heart_canister")
  )
  event
    .shaped(Item.of("bhc:soul_heart_canister"), [" p ", "sht", " p "], {
      p: "minecraft:echo_shard",
      s: "meatsalad:sanguinite",
      h: "bhc:blue_heart_canister",
      t: "minecraft:totem_of_undying",
    })
    .id("meatsalad:soul_heart_canister")
})
