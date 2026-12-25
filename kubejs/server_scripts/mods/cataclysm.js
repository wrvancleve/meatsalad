ServerEvents.tags("item", (event) => {
  removeTags(event, [
    // "cataclysm:blazing_grips",
    // "cataclysm:chitin_claw",
    // "cataclysm:sticky_gloves",
    "cataclysm:belt_of_beginner",
  ])

  event.add("curios:belt", "cataclysm:belt_of_beginner")

  event.remove("curios:rings", "cataclysm:ring_of_grudged")
  event.add("curios:ring", "cataclysm:ring_of_grudged")
})

ServerEvents.recipes((event) => {
  // removeRecipes(event, ["cataclysm:blazing_grips", "cataclysm:sticky_gloves"])
})
