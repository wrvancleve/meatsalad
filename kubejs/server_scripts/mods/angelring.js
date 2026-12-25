ServerEvents.recipes((event) => {
  replaceShaped(
    event,
    ["IPI", "PDP", "UPU"],
    {
      I: "meatsalad:infinity_fiber",
      P: "#c:storage_blocks/allthemodium",
      D: "angelring:diamond_ring",
      U: Item.of('ironjetpacks:thruster[ironjetpacks:jetpack_id="ironjetpacks:unobtainium"]'),
    },
    Item.of("angelring:angel_ring")
  )
})
