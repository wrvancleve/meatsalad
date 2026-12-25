ServerEvents.recipes((event) => {
  // New Golden Foods
  // const NEW_GOLDEN_FOODS = [
  //   "baked_potato",
  //   "beetroot",
  //   "beetroot_soup",
  //   "bread",
  //   "chorus_fruit",
  //   "cooked_beef",
  //   "cooked_chicken",
  //   "cooked_cod",
  //   "cooked_mutton",
  //   "cooked_porkchop",
  //   "cooked_rabbit",
  //   "cooked_salmon",
  //   "cookie",
  //   "dried_kelp",
  //   "glow_berries",
  //   "melon_slice",
  //   "mushroom_stew",
  //   "pumpkin_pie",
  //   "rabbit_stew",
  //   "sweet_berries",
  // ]

  // NEW_GOLDEN_FOODS.forEach((food) => {
  //   event
  //     .shaped(`meatsalad:golden_${food}`, ["GGG", "GFG", "GGG"], {
  //       G: "#c:ingots/gold",
  //       F: `minecraft:${food}`,
  //     })
  //     .id(`meatsalad:golden_${food}`)
  // })

  // Golden Apple -> Enchanted Golden Apple
  event
    .custom({
      type: "cataclysm:amethyst_bless",
      ingredient: Ingredient.of("minecraft:golden_apple"),
      result: Item.of("minecraft:enchanted_golden_apple"),
      time: 120,
    })
    .id("meatsalad:amethyst_bless/enchanted_golden_apple")

  // Remove other Enchanted Golden Apple Recipes
  removeRecipes(event, [
    "bhc:enchanted_golden_apple",
    "cognition:filling/golden_apple_filling",
    "mekanism:nucleosynthesizing/enchanted_golden_apple",
  ])

  // Golden Carrot -> Enchanted Golden Carrot
  // event
  //   .custom({
  //     type: "cataclysm:amethyst_bless",
  //     ingredient: Ingredient.of("minecraft:golden_carrot"),
  //     result: Item.of("meatsalad:enchanted_golden_carrot"),
  //     time: 120,
  //   })
  //   .id("meatsalad:amethyst_bless/enchanted_golden_carrot")

  // New Golden Foods -> Enchanted Golden Foods
  // NEW_GOLDEN_FOODS.forEach((food) => {
  //   event
  //     .custom({
  //       type: "cataclysm:amethyst_bless",
  //       ingredient: Ingredient.of(`meatsalad:golden_${food}`),
  //       result: Item.of(`meatsalad:enchanted_golden_${food}`),
  //       time: 120,
  //     })
  //     .id(`meatsalad:amethyst_bless/enchanted_golden_${food}`)
  // })

  // Golden Nether Banana -> Enchanted Golden Nether Banana
  // event
  //   .custom({
  //     type: "cataclysm:amethyst_bless",
  //     ingredient: Ingredient.of("silentgear:golden_nether_banana"),
  //     result: Item.of("meatsalad:enchanted_golden_nether_banana"),
  //     time: 120,
  //   })
  //   .id("meatsalad:amethyst_bless/enchanted_golden_nether_banana")
})
