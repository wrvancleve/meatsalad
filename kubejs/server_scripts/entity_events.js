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

const TagKey = Java.loadClass("net.minecraft.tags.TagKey")
const Registries = Java.loadClass("net.minecraft.core.registries.Registries")
const IS_BYPASSES_INVULNERABILITY = TagKey.create(Registries.DAMAGE_TYPE, "minecraft:bypasses_invulnerability")
const DAMAGE_CAP_BOSS_EXCLUSIONS = new Set(["minecraft:ender_dragon", "minecraft:wither"])

const modifyDamageFromPlayer = (damageSource, targetEntity, damage) => {
  const player = damageSource.player
  let damageAdjustment = 0.0

  if (AStages.playerHasStage(player, "berserk")) {
    // Probably should only have physical damage?
    //  && global.getDamageType(event.source) == global.DAMAGE_TYPES.PHYSICAL
    const healthPercent = player.health / player.maxHealth
    if (healthPercent <= 0.25) {
      damageAdjustment += 0.25
    } else if (healthPercent <= 0.5) {
      damageAdjustment += 0.1
    }
  }

  if (
    damageSource.immediate &&
    // Is arrow type
    damageSource.immediate.type.includes("arrow") &&
    AStages.playerHasStage(player, "farshot")
  ) {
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

  if (damageAdjustment != 0.0) {
    return damage * (1 + damageAdjustment)
  } else {
    return damage
  }
}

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
  if (entity.isPlayer()) {
    onPlayerHurt(entity, event.damage)
  }
})
