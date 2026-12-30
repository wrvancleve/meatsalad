const scheduleNextMoonEvent = (server, currentDay) => {
  // Replace these IDs with the exact lunar event resource locations in your pack
  const cycle = [
    "enhancedcelestials2core:default", // Normal Moon (Index 0)
    "enhancedcelestials2defaultlunarevents:super_blue_moon", // Blue Moon   (Index 1)
    "enhancedcelestials2defaultlunarevents:super_blood_moon", // Blood Moon  (Index 2)
  ]

  // 1. Remove all scheduled full moon events from 0 to 96 days ahead (includes removing Day 0)
  for (let daysAhead = 0; daysAhead <= 96; daysAhead += 8) {
    server.runCommandSilent(`enhancedcelestials2core scheduleLunarEvent remove day ${daysAhead}`)
  }

  // 2. On Day 0, leave today empty (already removed above) and start scheduling at Day 8
  let startOffset = currentDay === 0 ? 8 : 0

  // 3. Schedule the rolling 96-day window alternating through Normal -> Blue -> Blood
  for (let daysAhead = startOffset; daysAhead <= 96; daysAhead += 8) {
    let targetWorldDay = currentDay + daysAhead
    let fullMoonIndex = Math.floor(targetWorldDay / 8)
    let eventId = cycle[(fullMoonIndex - 1) % 3]

    server.runCommandSilent(`enhancedcelestials2core scheduleLunarEvent insert ${eventId} ${daysAhead}`)
  }
}

LevelEvents.tick((event) => {
  let { level } = event

  if (level.isClientSide() || level.dimension != "minecraft:overworld") return
  if (level.time % 20 !== 0) return

  let lData = level.persistentData
  let dayTime = level.dayTime()
  let currentDay = Math.floor(dayTime / 24000)

  // --- 1. FULL MOON SCHEDULER (Runs once per full moon day) ---
  if (currentDay % 8 === 0) {
    // Check if we already scheduled the next moon on this day
    // Uses -1 as default so Day 0 still triggers properly
    let lastScheduledDay = lData.contains("lastMoonScheduledDay") ? lData.getInt("lastMoonScheduledDay") : -1

    if (lastScheduledDay !== currentDay) {
      scheduleNextMoonEvent(event.server, currentDay)
      lData.putInt("lastMoonScheduledDay", currentDay)
    }
  }

  // --- 2. BLUE MOON BUFF MANAGER (Runs every second) ---
  let activeLunarEvent = getActiveLunarEvent(level)
  let isBlueMoonNight = activeLunarEvent === "blue"
  let hasActiveBoosts = lData.getBoolean("hasActiveMoonBoosts")

  // Fast exit if tonight isn't a Blue Moon AND no cleanup is needed
  if (!isBlueMoonNight && !hasActiveBoosts) return

  // Morning / non-Blue Moon cleanup pass
  if (!isBlueMoonNight) {
    level.players.forEach((player) => revertBlueMoonBuffs(player))
    lData.remove("moonCheckDay")
    lData.remove("moonEventType")
    lData.remove("hasActiveMoonBoosts")
    return
  }

  level.players.forEach((player) => applyBlueMoonBuffs(player))
  if (!hasActiveBoosts) {
    lData.putBoolean("hasActiveMoonBoosts", true)
  }
})
