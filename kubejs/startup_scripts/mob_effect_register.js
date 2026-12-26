StartupEvents.registry("mob_effect", (event) => {
  event
    .create("meatsalad:bowmaster_surge")
    .displayName("Bowmaster's Surge")
    .modifyAttribute(
      "apothic_attributes:draw_speed",
      "meatsalad:bowmaster_draw_speed_boost",
      0.05,
      "add_multiplied_base"
    )
    .modifyAttribute(
      "minecraft:generic.movement_speed",
      "meatsalad:bowmaster_draw_move_boost",
      0.05,
      "add_multiplied_base"
    )
    .beneficial()
    .color(0x9c9c9c)
})
