ServerEvents.loaded((event) => {
  const serverData = event.server.persistentData

  if (!serverData.getBoolean("worldInitialized")) {
    event.server.runCommandSilent("ftbteams server create Meat")
    event.server.runCommandSilent("team add Meat")
    event.server.runCommandSilent("team modify Meat friendlyFire false")
    serverData.putBoolean("worldInitialized", true)
    serverData.putString("progression", "frontier")
  }
})

ServerEvents.commandRegistry((event) => {
  const { commands: Commands } = event

  event.register(
    Commands.literal("meatsalad")
      .then(
        Commands.literal("switch_class").executes((ctx) => {
          const player = ctx.source.player

          // Guard against console or command blocks running the command
          if (!player) {
            ctx.source.sendFailure(Component.red("This command can only be run by a player."))
            return 0
          }

          const currentClass = player.persistentData.getString("className")
          AStages.removeStageFromPlayer(player, `${currentClass}_class`)
          return 1
        })
      )
      .then(
        Commands.literal("reset_class").executes((ctx) => {
          const player = ctx.source.player

          // Guard against console or command blocks running the command
          if (!player) {
            ctx.source.sendFailure(Component.red("This command can only be run by a player."))
            return 0
          }

          const currentClass = player.persistentData.getString("className")
          PufferfishSkills.resetSkills(player, `meatsalad:${currentClass}`)
          return 1
        })
      )
  )
})
