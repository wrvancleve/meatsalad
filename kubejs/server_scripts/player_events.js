const addTeamStage = (stage) => {
  if (AStages.serverHasStage(stage)) return false
  AStages.addStageToServer(stage)
  return true
}

const addSummonStage = (server, stage) => {
  if (addTeamStage(stage)) {
    server.runCommandSilent(
      `tellraw @a[team=Meat] "§6Team Meat has unlocked the ability to resummon ${global.getReadableText(stage)} at the Summoning Altar"`
    )
  }
}

const PROGRESSION_ORDER = ["haven", "frontier", "ascent", "summit", "pinnacle"]
const PROGRESSION_STAGES = {
  ascent: "the_nether",
  summit: "the_other",
  pinnacle: "the_end",
}

const getProgressionRank = (progression) => {
  for (let rank = 0; rank < PROGRESSION_ORDER.length; rank++) {
    if (PROGRESSION_ORDER[rank] == progression) return rank + 1
  }
  return 0
}

const syncProgression = (server, player) => {
  const serverProgression = server.persistentData.getString("progression")
  const playerProgression = player.persistentData.getString("progression")
  if (serverProgression == playerProgression) return

  const serverRank = getProgressionRank(serverProgression)
  for (let currentRank = 1; currentRank <= serverRank; currentRank++) {
    server.runCommandSilent(
      `advancement grant ${player.username} only apotheosis:progression/${PROGRESSION_ORDER[currentRank - 1]}`
    )
  }
  server.runCommandSilent(`apoth set_world_tier ${player.username} ${serverProgression}`)
  player.persistentData.putString("progression", serverProgression)
}

const advanceProgression = (server, progression) => {
  let currentRank = getProgressionRank(server.persistentData.getString("progression"))
  let targetRank = getProgressionRank(progression)
  if (targetRank > currentRank) {
    for (let rank = 1; rank <= targetRank; rank++) {
      server.runCommandSilent(
        `advancement grant @a[team=Meat] only apotheosis:progression/${PROGRESSION_ORDER[rank - 1]}`
      )
      let gameStage = PROGRESSION_STAGES[PROGRESSION_ORDER[rank - 1]]
      if (gameStage != null) {
        addTeamStage(gameStage)
      }
    }
    server.players.forEach((player) => {
      server.runCommandSilent(`apoth set_world_tier ${player.username} ${progression}`)
      player.persistentData.putString("progression", progression)
    })
    server.persistentData.putString("progression", progression)
  }
}

PlayerEvents.loggedIn((event) => {
  const player = event.player
  const level = event.level
  if (!player.isOnScoreboardTeam("Meat")) {
    event.server.runCommandSilent(`team join Meat ${player.username}`)
  }

  syncProgression(event.server, player)

  const playerData = player.persistentData
  if (!playerData.getBoolean("classInitialized")) {
    PufferfishSkills.setLevel(player, "meatsalad:class", 1)
    playerData.putBoolean("classInitialized", true)
  }

  if (level.dimension != "minecraft:overworld" || getActiveLunarEvent(level) !== "blue") {
    revertBlueMoonBuffs(player)
  } else {
    applyBlueMoonBuffs(player)
  }
})

PlayerEvents.respawned((event) => {
  const player = event.player
  const level = player.level
  if (level.dimension != "minecraft:overworld" || getActiveLunarEvent(level) !== "blue") {
    revertBlueMoonBuffs(player)
  } else {
    applyBlueMoonBuffs(player)
  }
})

PlayerEvents.inventoryChanged((event) => {
  const { player, item, server } = event
  switch (item.id) {
    // case 'gateways:gate_pearl':
    //   const gateId = item.nbt.gateway
    //   if (gateId in GATES) {
    //     const gateName = gateId.split(':').pop().split('/').pop()
    //     const gateStage = `${gateName}_gate`
    //     addCraftStage(server, gateStage)
    //   }
    //   break
    case "minecraft:netherite_upgrade_smithing_template":
      addTeamStage("netherite_upgrade")
      break
    case "meatsalad:uu_matter":
      addTeamStage("uu_matter")
      break
  }
})

ISSEvents.spellOnCast((event) => {
  if (!event.player) return
  const player = event.player

  if (
    AStages.playerHasStage(player, "arcane_reserve") &&
    player.getMagicData().getMana() >= player.getAttributeValue("irons_spellbooks:max_mana")
  ) {
    event.setSpellLevel(event.getSpellLevel() + 1)
  }
})

PlayerEvents.advancement((event) => {
  const server = event.server
  const advancement = event.getAdvancement() + ""
  switch (advancement) {
    case "cataclysm:kill_ender_guardian":
      addSummonStage(server, "ender_guardian")
      break
    case "cataclysm:kill_harbinger":
      addSummonStage(server, "the_harbinger")
      break
    case "cataclysm:kill_ignis":
      addSummonStage(server, "ignis")
      break
    case "cataclysm:kill_maledictus":
      addSummonStage(server, "maledictus")
      break
    case "cataclysm:kill_monstrosity":
      addSummonStage(server, "netherite_monstrosity")
      break
    case "cataclysm:kill_remnant":
      addSummonStage(server, "ancient_remnant")
      break
    case "minecraft:story/enter_the_nether":
      advanceProgression(server, "ascent")
      break
    case "meatsalad:enter_the_other":
      advanceProgression(server, "summit")
      break
    case "minecraft:end/kill_dragon":
      advanceProgression(server, "pinnacle")
      break
  }
})

const addClass = (server, player, className) => {
  const currentClassLevel = player.persistentData.getInt("currentClassLevel")
  const classId = `meatsalad:${className}`

  PufferfishSkills.unlockCategory(player, classId)
  if (currentClassLevel) {
    PufferfishSkills.setLevel(player, classId, currentClassLevel)
  }
  player.persistentData.putString("className", className)
}

const updateCuriosSlot = (server, player, slot, defaultCount, stages) => {
  let count = defaultCount
  for (let stage of stages) {
    if (AStages.playerHasStage(player, stage)) {
      count += 1
    }
  }
  server.runCommandSilent(`curios set ${slot} ${player.username} ${count}`)
}

const updateCuriosSlots = (server, player) => {
  updateCuriosSlot(server, player, "ring", 1, ["extra_ring_1"])
  updateCuriosSlot(server, player, "charm", 1, ["extra_charm_1"])
}

AStageEvents.added((event) => {
  const stage = event.stage
  switch (stage) {
    case "warrior_class":
    case "archer_class":
    case "guardian_class":
    case "mage_class":
      addClass(event.server, event.player, stage.slice(0, -6))
      break
  }
  updateCuriosSlots(event.server, event.player)
})

PufferfishSkillsEvents.skillUnlock((event) => {
  const player = event.getPlayer()
  const categoryId = event.getCategoryId()
  if (categoryId != "meatsalad:class") return
  const skillId = event.getSkillId()
  AStages.addStageToPlayer(player, `${skillId}_class`)
})

const removeClass = (server, player, className) => {
  const classId = `meatsalad:${className}`
  const currentClassLevel = PufferfishSkills.getLevel(player, classId)

  player.persistentData.putInt("currentClassLevel", currentClassLevel)
  PufferfishSkills.eraseCategory(player, classId)
  PufferfishSkills.lockCategory(player, classId)
  player.persistentData.putString("className", "")
  PufferfishSkills.resetSkills(player, "meatsalad:class")
}

AStageEvents.removed((event) => {
  const stage = event.stage
  switch (stage) {
    case "warrior_class":
    case "archer_class":
    case "guardian_class":
    case "mage_class":
      removeClass(event.server, event.player, stage.slice(0, -6))
      break
  }
  updateCuriosSlots(event.server, event.player)
})
