ItemEvents.rightClicked((event) => {
  const player = event.player
  switch (event.item) {
    case "meatsalad:potential_essence":
      let playerClassName = player.persistentData.getString("className")
      if (playerClassName) {
        SkillExperience.levelUp(player, `meatsalad:${playerClassName}`)
        if (!player.isCreative()) {
          event.item.count--
        }
      }
      event.cancel()
      break
    case "meatsalad:enigmatic_cube":
      if (player.shiftKeyDown) {
        // event.player.setHeldItem(event.hand, 'minecraft:apple')
        if (!player.isCreative()) {
          event.item.count--
        }
        player.tell(Text.darkPurple("The cube resonates..."))

        // Get item to return
        let luck = player.getAttributeValue("minecraft:generic.luck") || 0
        let itemCount = 1
        // let itemId = global.randomGet(["meatsalad:zenith_stone", "meatsalad:tachyon"])
        let itemId = global.randomGet(["meatsalad:zenith_stone"])
        let item = Item.of(`${itemCount}x ${itemId}`)

        event.server.scheduleInTicks(20 * 1.5, () => {
          player.tell(Text.darkPurple("The fabric of reality bends..."))

          player.give(item)
          player.tell(Text.join([Text.gold("You received: "), Text.white(`${itemCount} `), Text.of(item.displayName)]))
        })
      }
      event.cancel()
      break
  }
})
