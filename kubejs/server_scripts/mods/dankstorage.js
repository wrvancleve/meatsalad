ServerEvents.recipes((event) => {
  replaceShaped(
    event,
    ["iii", "i i", "iii"],
    {
      i: "meatsalad:infinity_fiber",
    },
    Item.of("dankstorage:6_to_7")
  )

  replaceShaped(
    event,
    ["iii", "idi", "iii"],
    {
      i: "meatsalad:infinity_fiber",
      d: "dankstorage:dank_6",
    },
    Item.of("dankstorage:dank_7")
  )
})
