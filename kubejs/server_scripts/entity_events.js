const TagKey = Java.loadClass("net.minecraft.tags.TagKey")
const Registries = Java.loadClass("net.minecraft.core.registries.Registries")

EntityEvents.death((event) => {
  const { entity, server } = event
  if (global.bosses.has(entity.type)) {
    const entityName = entity.type.split(":").pop()
    server.runCommandSilent(
      `give @a[team=Meat] treasurebags:treasure_bag[treasurebags:bag_type="meatsalad:${entityName}",silentlib:loot_container={loot_table:"meatsalad:bags/${entityName}"},rarity="rare"]`
    )
  }
})

EntityEvents.drops((event) => {
  if (global.bosses.has(event.entity.type)) {
    event.cancel()
  }
})

const DAMAGE_TYPES = Object.freeze({
  PHYSICAL: 0,
  RANGED: 1,
  MAGIC: 2,
  OTHER: 3,
})

const IS_PROJECTILE = TagKey.create(Registries.DAMAGE_TYPE, "minecraft:is_projectile")
const IS_WITCH_RESISTANT_TO = TagKey.create(Registries.DAMAGE_TYPE, "minecraft:witch_resistant_to")
const IS_NEO_MAGIC = TagKey.create(Registries.DAMAGE_TYPE, "neoforge:is_magic")

const getDamageType = (damageSource) => {
  // 1. PROJECTILE / RANGED DAMAGE
  // Checks #minecraft:is_projectile (arrows, tridents, fireballs, wind charges, modded projectiles)
  // Also checks if the direct hitting entity differs from the attacker (e.g., an arrow shot by a skeleton)
  if (
    damageSource.is(IS_PROJECTILE) ||
    (damageSource.immediate != null && damageSource.actual != null && damageSource.immediate != damageSource.actual)
  ) {
    return DAMAGE_TYPES.RANGED
  }

  // 2. MAGIC DAMAGE
  // Checks #minecraft:witch_resistant_to (magic, indirect_magic, thorns, dragon_breath)
  // Optional: include #neoforge:is_magic if your modpack uses NeoForge's common magic tag
  if (
    damageSource.is(IS_WITCH_RESISTANT_TO) ||
    damageSource.is("minecraft:magic") ||
    damageSource.is("minecraft:indirect_magic") ||
    damageSource.is(IS_NEO_MAGIC)
  ) {
    return global.DAMAGE_TYPES.MAGIC
  }

  // 3. PHYSICAL / MELEE DAMAGE
  // Standard direct attacks (player_attack, mob_attack, mace_smash, sting, etc.)
  if (
    damageSource.is("minecraft:player_attack") ||
    damageSource.is("minecraft:mob_attack") ||
    damageSource.is("minecraft:mob_attack_no_aggro") ||
    damageSource.is("minecraft:mace_smash") ||
    (damageSource.immediate != null && damageSource.immediate == damageSource.actual)
  ) {
    return global.DAMAGE_TYPES.PHYSICAL
  }

  return global.DAMAGE_TYPES.OTHER
}

const modifyDamageFromPlayer = (damageSource, targetEntity, damage) => {
  const player = damageSource.player
  const damageSourceType = getDamageType(damageSource)
  let damageAdjustment = 0.0

  if (AStages.playerHasStage(player, "berserk") && damageSourceType == DAMAGE_TYPES.PHYSICAL) {
    const healthPercent = player.health / player.maxHealth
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
    const distanceFromTarget = player.distanceToEntity(targetEntity)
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

const modifyDamageToPlayer = (player, damage) => {
  let damageAdjustment = 0.0

  if (AStages.playerHasStage(player, "damage_control")) {
    const healthPercent = player.health / player.maxHealth
    if (healthPercent <= 0.25) {
      damageAdjustment -= 0.25
    } else if (healthPercent <= 0.5) {
      damageAdjustment -= 0.1
    }
  }

  if (AStages.playerHasStage(player, "iron_will")) {
    const negativeEffectsOnPlayer = Math.min(countNegativeEffects(player), 5)
    damageAdjustment -= negativeEffectsOnPlayer * 0.03
  }

  if (damageAdjustment != 0.0) {
    return damage * (1 + damageAdjustment)
  } else {
    return damage
  }
}

const IS_BYPASSES_INVULNERABILITY = TagKey.create(Registries.DAMAGE_TYPE, "minecraft:bypasses_invulnerability")
const DAMAGE_CAP_BOSS_EXCLUSIONS = new Set(["minecraft:ender_dragon", "minecraft:wither"])

EntityEvents.beforeHurt((event) => {
  const entity = event.entity
  if (!entity.isLiving()) return

  let incomingDamage = event.damage
  let outgoingDamage = incomingDamage
  if (event.source.player) {
    outgoingDamage = modifyDamageFromPlayer(event.source, entity, outgoingDamage)
  }

  if (entity.isPlayer()) {
    // Additional player defense here
    outgoingDamage = modifyDamageToPlayer(entity, outgoingDamage)
  } else {
    // Handle boss damage caps
    if (
      // Exclude /kill (generic_kill), void damage (out_of_world), and world border damage
      !event.source.is(IS_BYPASSES_INVULNERABILITY) &&
      // Entity type must be one of the bosses
      global.bosses.has(event.entity.type) &&
      // Entity type must be a boss that isn't excluded from damage caps
      !DAMAGE_CAP_BOSS_EXCLUSIONS.has(event.entity.type)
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
    const playerMagicData = $MagicData.getPlayerMagicData(player)
    playerMagicData.addMana(damage)
  }
}

EntityEvents.afterHurt((event) => {
  const entity = event.entity
  const damageSource = event.source
  if (entity.isPlayer()) {
    onPlayerHurt(entity, event.damage)
  }

  // Check if the true attacker exists and is a player
  if (damageSource.actual && damageSource.actual.isPlayer()) {
    const player = damageSource.actual
    const damageSourceType = getDamageType(damageSource)

    if (AStages.playerHasStage(player, "bowmaster_surge") && damageSourceType == DAMAGE_TYPES.RANGED) {
      if (player.hasEffect("meatsalad:bowmaster_surge")) {
        const currentAmplifier = player.getEffect("meatsalad:bowmaster_surge").getAmplifier()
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
