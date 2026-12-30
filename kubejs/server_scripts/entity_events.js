const TICKS_PER_DAY = 24000
const UNLOCK_DAY = 120
const BLOOD_MOON_ONLY_MOBS = [
  "mutantmonsters:mutant_creeper",
  "mutantmonsters:mutant_skeleton",
  "mutantmonsters:mutant_zombie",
  "mutantmonsters:mutant_enderman",
]

EntityEvents.checkSpawn((event) => {
  let { entity, level } = event
  let spawnType = event.type + ""
  let entityType = entity.type + ""

  if (level.isClientSide()) return

  if (BLOOD_MOON_ONLY_MOBS.includes(entityType)) {
    // Only restrict NATURAL world spawns (allows spawners, spawn eggs, commands, etc.)
    if (spawnType !== "NATURAL") {
      return
    }

    let currentDay = Math.floor(level.getDayTime() / TICKS_PER_DAY)
    if (currentDay < UNLOCK_DAY) {
      event.cancel()
      return
    }

    if (getActiveLunarEvent(event.level) !== "blood") {
      event.cancel()
    }
  }
})

EntityEvents.death((event) => {
  let { entity, server } = event
  let entityType = entity.type + ""
  if (global.bosses.has(entityType)) {
    let entityName = entityType.split(":").pop()
    server.runCommandSilent(
      `give @a[team=Meat] treasurebags:treasure_bag[treasurebags:bag_type="meatsalad:${entityName}",silentlib:loot_container={loot_table:"meatsalad:bags/${entityName}"},rarity="rare"]`
    )
  }
})

EntityEvents.drops((event) => {
  let entityType = event.entity.type + ""
  if (global.bosses.has(entityType)) {
    event.cancel()
  }
})

const DAMAGE_TYPES = Object.freeze({
  PHYSICAL: 0,
  RANGED: 1,
  MAGIC: 2,
  OTHER: 3,
})

const getDamageType = (damageSource) => {
  // 1. PROJECTILE / RANGED DAMAGE
  // Checks #minecraft:is_projectile (arrows, tridents, fireballs, wind charges, modded projectiles)
  // Also checks if the direct hitting entity differs from the attacker (e.g., an arrow shot by a skeleton)
  if (
    damageSource["is(net.minecraft.resources.ResourceKey)"]("minecraft:is_projectile") ||
    (damageSource.immediate != null && damageSource.actual != null && damageSource.immediate != damageSource.actual)
  ) {
    return DAMAGE_TYPES.RANGED
  }

  // 2. MAGIC DAMAGE
  // Checks #minecraft:witch_resistant_to (magic, indirect_magic, thorns, dragon_breath)
  // Optional: include #neoforge:is_magic if your modpack uses NeoForge's common magic tag
  if (
    damageSource["is(net.minecraft.tags.TagKey)"]("minecraft:witch_resistant_to") ||
    damageSource["is(net.minecraft.resources.ResourceKey)"]("minecraft:magic") ||
    damageSource["is(net.minecraft.resources.ResourceKey)"]("minecraft:indirect_magic") ||
    damageSource["is(net.minecraft.tags.TagKey)"]("neoforge:is_magic")
  ) {
    return DAMAGE_TYPES.MAGIC
  }

  // 3. PHYSICAL / MELEE DAMAGE
  // Standard direct attacks (player_attack, mob_attack, mace_smash, sting, etc.)
  if (
    damageSource["is(net.minecraft.resources.ResourceKey)"]("minecraft:player_attack") ||
    damageSource["is(net.minecraft.resources.ResourceKey)"]("minecraft:mob_attack") ||
    damageSource["is(net.minecraft.resources.ResourceKey)"]("minecraft:mob_attack_no_aggro") ||
    damageSource["is(net.minecraft.resources.ResourceKey)"]("minecraft:mace_smash") ||
    (damageSource.immediate != null && damageSource.immediate == damageSource.actual)
  ) {
    return DAMAGE_TYPES.PHYSICAL
  }

  return DAMAGE_TYPES.OTHER
}

const modifyDamageFromPlayer = (damageSource, targetEntity, damage) => {
  let player = damageSource.player
  let damageSourceType = getDamageType(damageSource)
  let damageAdjustment = 0.0

  if (AStages.playerHasStage(player, "berserk") && damageSourceType == DAMAGE_TYPES.PHYSICAL) {
    let healthPercent = player.health / player.maxHealth
    if (healthPercent <= 0.25) {
      damageAdjustment += 0.25
    } else if (healthPercent <= 0.5) {
      damageAdjustment += 0.1
    }
  }

  if (
    AStages.playerHasStage(player, "opening_strike") &&
    damageSourceType == DAMAGE_TYPES.PHYSICAL &&
    targetEntity.health >= targetEntity.maxHealth
  ) {
    damageAdjustment += 0.15
  }

  if (AStages.playerHasStage(player, "farshot") && damageSourceType == DAMAGE_TYPES.RANGED) {
    let distanceFromTarget = player.distanceToEntity(targetEntity)
    if (distanceFromTarget >= 32) {
      damageAdjustment += 0.25
    } else if (distanceFromTarget >= 15) {
      damageAdjustment += 0.1
    }
  }

  if (damageAdjustment != 0.0) {
    return damage * (1 + damageAdjustment)
  } else {
    return damage
  }
}

const countNegativeEffects = (player) => {
  let count = 0

  player.activeEffects.forEach((effectInstance) => {
    if (effectInstance.value().category.name() === "HARMFUL") {
      count++
    }
  })

  return count
}

// const $CuriosApi = Java.loadClass("top.theillusivec4.curios.api.CuriosApi")

const getPlayerDamageModifier = (damageSource, player) => {
  let damageModifier = 1.0

  if (damageSource.getType() !== "fall") {
    if (AStages.playerHasStage(player, "damage_control")) {
      let healthPercent = player.health / player.maxHealth
      if (healthPercent <= 0.25) {
        damageModifier -= 0.25
      } else if (healthPercent <= 0.5) {
        damageModifier -= 0.1
      }
    }

    if (AStages.playerHasStage(player, "iron_will")) {
      let negativeEffectsOnPlayer = Math.min(countNegativeEffects(player), 5)
      damageModifier -= negativeEffectsOnPlayer * 0.03
    }
  } else {
    // $CuriosApi.getCuriosInventory(player).ifPresent((handler) => {
    //   if (handler.findFirstCurio("meatsalad:prismatic_feather").isPresent()) {
    //     damageModifier = 0.0
    //   } else if (handler.findFirstCurio("meatsalad:gilded_feather").isPresent()) {
    //     damageModifier -= 0.5
    //   }
    // })
  }

  return damageModifier
}

const DAMAGE_CAP_BOSS_EXCLUSIONS = new Set(["minecraft:ender_dragon", "minecraft:wither"])

EntityEvents.beforeHurt((event) => {
  let entity = event.entity
  if (!entity.isLiving()) return
  let entityType = event.entity.type + ""

  let incomingDamage = event.damage
  let outgoingDamage = incomingDamage
  if (event.source.player) {
    outgoingDamage = modifyDamageFromPlayer(event.source, entity, outgoingDamage)
  }

  if (entity.isPlayer()) {
    // Additional player defense here
    let damageModifier = getPlayerDamageModifier(event.source, entity)
    if (damageModifier === 0.0) {
      event.cancel()
      return
    }
    outgoingDamage *= damageModifier
  } else {
    // Handle boss damage caps
    if (
      // Exclude /kill (generic_kill), void damage (out_of_world), and world border damage
      !event.source["is(net.minecraft.tags.TagKey)"]("minecraft:bypasses_invulnerability") &&
      // Entity type must be one of the bosses
      global.bosses.has(entityType) &&
      // Entity type must be a boss that isn't excluded from damage caps
      !DAMAGE_CAP_BOSS_EXCLUSIONS.has(entityType)
    ) {
      let maxHp = entity.maxHealth

      // 1.0% pre-armor soft cap -> ~0.83% post-armor damage (~120 hits)
      let softCap = Math.max(35.0, maxHp * 0.01)

      if (outgoingDamage > softCap) {
        let excess = outgoingDamage - softCap
        let curveScale = Math.sqrt(softCap) * 0.4
        outgoingDamage = softCap + Math.sqrt(excess) * curveScale
      }
    }
  }

  if (incomingDamage != outgoingDamage) {
    event.setDamage(outgoingDamage)
  }
})

const $MagicData = Java.loadClass("io.redspace.ironsspellbooks.api.magic.MagicData")

const onPlayerHurt = (player, damage) => {
  if (AStages.playerHasStage(player, "mp_rage")) {
    let playerMagicData = $MagicData.getPlayerMagicData(player)
    playerMagicData.addMana(damage)
  }
}

EntityEvents.afterHurt((event) => {
  let entity = event.entity
  let damageSource = event.source
  if (entity.isPlayer()) {
    onPlayerHurt(entity, event.damage)
  }

  // Check if the true attacker exists and is a player
  if (damageSource.actual && damageSource.actual.isPlayer()) {
    let player = damageSource.actual
    let damageSourceType = getDamageType(damageSource)

    if (AStages.playerHasStage(player, "bowmaster_surge") && damageSourceType == DAMAGE_TYPES.RANGED) {
      if (player.hasEffect("meatsalad:bowmaster_surge")) {
        let currentAmplifier = player.getEffect("meatsalad:bowmaster_surge").getAmplifier()
        if (currentAmplifier < 4) {
          player.potionEffects.add(
            "meatsalad:bowmaster_surge",
            20 * (currentAmplifier + 4),
            currentAmplifier + 1,
            false,
            true
          )
        }
      } else {
        player.potionEffects.add("meatsalad:bowmaster_surge", 60, 0, false, true)
      }
    }
  }
})
