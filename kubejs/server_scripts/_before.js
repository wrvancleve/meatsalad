//priority: 400

function OrderedValue(index, key, name, enumRef, data) {
  this.index = index
  this.key = key
  this.name = name
  this.enum = enumRef
  if (data) Object.assign(this, data)
}
OrderedValue.prototype.valueOf = function () {
  return this.index
}
OrderedValue.prototype.toString = function () {
  return this.name
}
OrderedValue.prototype.greaterThan = function (other) {
  return this.index > other.index
}
OrderedValue.prototype.lessThan = function (other) {
  return this.index < other.index
}
OrderedValue.prototype.greaterThanOrEqual = function (other) {
  return this.index >= other.index
}
OrderedValue.prototype.lessThanOrEqual = function (other) {
  return this.index <= other.index
}
OrderedValue.prototype.next = function () {
  return this.enum.list[this.index + 1] ?? null
}
OrderedValue.prototype.previous = function () {
  return this.enum.list[this.index - 1] ?? null
}

function OrderedEnum(definitions) {
  this.list = []
  for (let i = 0; i < definitions.length; i++) {
    let def = definitions[i]
    let name = def.name
    let key = name.toUpperCase()
    let value = new OrderedValue(i, key, name, this, def)
    this.list.push(value)
    this[key] = value
  }
}
OrderedEnum.prototype.between = function (min, max) {
  return this.list.slice(min.index, max.index + 1)
}
OrderedEnum.prototype.from = function (min) {
  return this.list.slice(min.index)
}
OrderedEnum.prototype.to = function (max) {
  return this.list.slice(0, max.index + 1)
}
OrderedEnum.prototype.all = function () {
  return this.list.slice()
}

const removeTags = (event, ids) => {
  ids.forEach((id) => {
    event.removeAllTagsFrom(id)
  })
}

const removeRecipes = (event, ids) => {
  ids.forEach((id) => {
    event.remove({ id: id })
  })
}

const removeUsages = (event, ids) => {
  ids.forEach((id) => {
    event.remove([{ input: id }, { output: id }])
  })
}

const replaceShaped = (event, pattern, key, result, oldRecipeId) => {
  let [mod, itemId] = result.getId().split(":")
  if (oldRecipeId == null) oldRecipeId = itemId
  event.remove({ id: `${mod}:${oldRecipeId || itemId}` })
  event.shaped(result, pattern, key).id(`meatsalad:${itemId}`)
}

const ItemLootEntry = (item, props) => {
  return Object.assign({ type: "item", name: item }, props || {})
}

const TableLootEntry = (table, props) => {
  return Object.assign({ type: "table", name: table }, props || {})
}

const ModTableLootEntry = (type, name, props) => {
  return TableLootEntry(`meatsalad:${type}/${name}`, props)
}

const EmptyLootEntry = (props) => {
  return Object.assign({ type: "empty" }, props || {})
}

const addEntryToPool = (pool, entry) => {
  let lootEntry
  switch (entry.type) {
    case "item":
      lootEntry = LootEntry.of(entry.name, entry.count || 1)
      break
    case "table":
      lootEntry = LootEntry.reference(entry.name)
      break
    case "empty":
      lootEntry = LootEntry.empty()
      break
    default:
      throw new Error(`Unsupported entry type: ${entry.type}`)
  }
  if (entry.weight != null) lootEntry = lootEntry.withWeight(entry.weight)
  if (entry.quality != null) lootEntry = lootEntry.withQuality(entry.quality)
  if (entry.conditions != null) lootEntry = lootEntry.when(entry.conditions)
  if (entry.functions != null) {
    entry.functions.forEach((f) => (lootEntry = lootEntry.jsonFunction(f)))
  }
  pool.addEntry(lootEntry)
}

const addEntriesToPool = (pool, entries) => {
  entries.forEach((entry) => addEntryToPool(pool, entry))
}

const fillChanceEntries = (entries) => {
  const totalWeight = entries.reduce((sum, entry) => sum + (entry.weight ?? 1), 0)
  const remainingWeight = 100 - totalWeight
  return remainingWeight > 0 ? entries.concat(EmptyLootEntry({ weight: remainingWeight })) : entries
}

/**
 * Adds entries, then pads the pool with an empty entry so the weights total 100.
 * Weights act as "percent chance to drop". Entries with no weight count as 1.
 */
const addChanceEntriesToPool = (pool, entries) => {
  addEntriesToPool(pool, fillChanceEntries(entries))
}

const LootPool = (entries, props) => {
  props = props || {}
  const type = props.type || "weighted"
  delete props.type
  return Object.assign({ type: type, entries: entries }, props)
}

const ChanceLootPool = (entries, props) => {
  return LootPool(entries, Object.assign({ type: "chance" }, props || {}))
}

const WeightedLootPool = (entries, props) => {
  return LootPool(entries, Object.assign({ type: "weighted" }, props || {}))
}

const ItemLootPool = (item, props) => {
  return LootPool([ItemLootEntry(item)], props || {})
}

const TableLootPool = (table, props) => {
  return LootPool([TableLootEntry(table)], props || {})
}

const configurePool = (pool, poolProps) => {
  if (poolProps.rolls != null) pool.rolls(poolProps.rolls)
  if (poolProps.bonusRolls != null) pool.bonusRolls(poolProps.bonusRolls)
  if (poolProps.conditions != null) pool.when(poolProps.conditions)
  if (poolProps.type == "chance") {
    poolProps.entries = fillChanceEntries(poolProps.entries)
  }
  addEntriesToPool(pool, poolProps.entries)
}

const getStageCondition = (name, value) => {
  const stageCondition = {
    condition: "minecraft:entity_properties",
    entity: "this",
    predicate: {
      type_specific: {
        type: "player",
        advancements: {},
      },
    },
  }
  stageCondition.predicate.type_specific.advancements[name] = value
  return stageCondition
}

const HashSet = Java.loadClass("java.util.HashSet")

const getWorldStageCondition = (worldStageFlags) => {
  const requiredStages = new HashSet()
  const prohibitedStages = new HashSet()

  if (typeof worldStageFlags == "boolean") {
    if (worldStageFlags) {
      requiredStages.add("the_nether")
      requiredStages.add("the_other")
      requiredStages.add("the_end")
    } else {
      prohibitedStages.add("the_nether")
      prohibitedStages.add("the_other")
      prohibitedStages.add("the_end")
    }
  } else {
    if (worldStageFlags.nether != null) {
      if (worldStageFlags.nether) {
        requiredStages.add("the_nether")
      } else {
        prohibitedStages.add("the_nether")
      }
    }
    if (worldStageFlags.other != null) {
      if (worldStageFlags.other) {
        requiredStages.add("the_other")
      } else {
        prohibitedStages.add("the_other")
      }
    }
    if (worldStageFlags.end != null) {
      if (worldStageFlags.end) {
        requiredStages.add("the_end")
      } else {
        prohibitedStages.add("the_end")
      }
    }
  }

  return (conditions) => {
    conditions.matchPlayerCustom((player) => {
      if (requiredStages.length > 0 && !AStages.serverHasAllStages(requiredStages)) {
        return false
      }
      if (prohibitedStages.length > 0 && AStages.serverHasAtLeastOneStage(prohibitedStages)) {
        return false
      }
      return true
    })
  }
}

const EARLY_STAGE_CONDITION = getWorldStageCondition(false)
const MID_STAGE_CONDITION = getWorldStageCondition({ nether: true, other: false, end: false })
const LATE_STAGE_CONDITION = getWorldStageCondition({ other: true, end: false })
const END_STAGE_CONDITION = getWorldStageCondition({ end: true })

const getSetComponentsFunction = (components) => {
  return {
    function: "minecraft:set_components",
    components: components,
  }
}

const packAndUnpack = (event, single, multi) => {
  const singleName = single.split(":")[1]
  const multiName = multi.split(":")[1]
  event.shapeless(`9x ${multi}`, [single]).id(`meatsalad:${multiName}s_from_${singleName}`)
  event
    .shaped(single, ["NNN", "NNN", "NNN"], {
      N: multi,
    })
    .id(`meatsalad:${singleName}_from_${multiName}s`)
}

const energize = (event, ingredients, energy, result, recipeId) => {
  if (recipeId == null) recipeId = result.getId().split(":")[1]
  event
    .custom({
      type: "powah:energizing",
      ingredients: ingredients,
      energy: energy,
      result: result,
    })
    .id(`meatsalad:energizing/${recipeId}`)
}

const METAMORPHER_PROCESSING_TIERS = new OrderedEnum([
  { name: "minimal", xp: 16, time: 20 },
  { name: "low", xp: 55, time: 40 },
  { name: "medium", xp: 160, time: 60 },
  { name: "high", xp: 315, time: 100 },
  { name: "very_high", xp: 1395, time: 200 },
])

const metamorpher = (
  event,
  ingredient1,
  count1,
  ingredient2,
  count2,
  ingredient3,
  count3,
  result,
  processingTier,
  recipeId
) => {
  event.custom({
    type: "cognition:molecular_metamorphosis",
    ingredient1: Ingredient.of(ingredient1),
    count1: count1,
    ingredient2: Ingredient.of(ingredient2),
    count2: count2,
    ingredient3: ingredient3 != null ? Ingredient.of(ingredient3) : [],
    count3: count3,
    result: Item.of(result),
    cost: processingTier.xp,
    processTime: processingTier.time,
    id: `meatsalad:metamorpher/${recipeId}`,
  })
}

const draconicInfusion = (event, input, result) => {
  event
    .custom({
      type: "apothic_enchanting:infusion",
      input: Ingredient.of(input),
      max_requirements: {
        arcana: 37.5,
        eterna: 100.0,
        quanta: 13.5,
      },
      requirements: {
        arcana: 32.5,
        eterna: 100.0,
        quanta: 8.5,
      },
      result: Item.of(result),
    })
    .id(`meatsalad:infusion/${result.split(":")[1]}`)
}

const fusion = (event, base, addition, result, recipeId) => {
  event
    .custom({
      type: "cataclysm:weapon_fusion",
      base: Ingredient.of(base),
      addition: Ingredient.of(addition),
      result: Item.of(result),
    })
    .id(`meatsalad:fusion/${recipeId}`)
}

const elevate = (event, input, inputCount, output, outputCount, isTranscending, recipeId) => {
  let result = `${outputCount}x ${output}`
  let inputs = Array(inputCount).fill(input)
  inputs.push(isTranscending ? "meatsalad:transcendent_essence" : "meatsalad:ascendant_essence")
  const recipeType = isTranscending ? "transcendence" : "ascension"
  if (recipeId == null) {
    recipeId = `${output.split(":")[1]}_from_${input.split(":")[1]}`
  }
  event.shapeless(result, inputs).id(`meatsalad:${recipeType}/${recipeId}`)
}

const zenith = (event, input, output, recipeId) => {
  if (recipeId == null) {
    recipeId = `${output.split(":")[1]}_from_${input.split(":")[1]}`
  }
  event
    .custom({
      type: "minecraft:smithing_transform",
      addition: Ingredient.of("meatsalad:nebula_dust"),
      base: Ingredient.of(input),
      result: Item.of(output),
      template: Ingredient.of("meatsalad:zenith_stone"),
    })
    .id(`meatsalad:zenith/${recipeId}`)
}

const nucleosynthesize = (event, input, output, duration, chemicalAmount, recipeId) => {
  if (duration == null) duration = 1250
  if (chemicalAmount == null) chemicalAmount = 5
  if (recipeId == null) recipeId = output.getId().split(":")[1]

  event
    .custom({
      type: "mekanism:nucleosynthesizing",
      chemical_input: {
        amount: chemicalAmount,
        chemical: "mekanism:antimatter",
      },
      duration: duration,
      item_input: input,
      output: output,
      per_tick_usage: false,
    })
    .id(`meatsalad:nucleosynthesizing/${recipeId}`)
}

const END_EYES = [
  "black",
  "cold",
  "cursed",
  "evil",
  "exotic",
  "guardian",
  "lost",
  "magical",
  "nether",
  "old",
  "undead",
  "wither",
]

const EnhancedCelestials = Java.loadClass("dev.corgitaco.enhancedcelestials2core.EnhancedCelestials")
const BLOOD_MOON_IDS = [
  "enhancedcelestials2defaultlunarevents:blood_moon",
  "enhancedcelestials2defaultlunarevents:super_blood_moon",
]
const BLUE_MOON_IDS = [
  "enhancedcelestials2defaultlunarevents:blue_moon",
  "enhancedcelestials2defaultlunarevents:super_blue_moon",
]

const getLunarEvent = (level) => {
  let worldDataOpt = EnhancedCelestials.lunarForecastWorldData(level)
  if (!worldDataOpt || !worldDataOpt.isPresent()) {
    return false
  }

  let eventHolder = worldDataOpt.get().currentLunarEventHolder()
  if (eventHolder == null || !eventHolder.unwrapKey().isPresent()) {
    return false
  }

  let eventId = String(eventHolder.unwrapKey().get().location())
  if (BLOOD_MOON_IDS.includes(eventId)) {
    return "blood"
  } else if (BLUE_MOON_IDS.includes(eventId)) {
    return "blue"
  } else {
    return "none"
  }
}

const getActiveLunarEvent = (level) => {
  let totalTime = level.getDayTime()
  let dayTime = totalTime % 24000

  // 1. Fast exit if daytime or not a full moon phase
  if (dayTime < 12500 || level.getMoonPhase() !== 0) {
    return "none"
  }

  let currentDay = Math.floor(totalTime / 24000)
  let lData = level.persistentData

  // 2. Return cached event string if already checked tonight
  if (lData.contains("moonCheckDay") && lData.getInt("moonCheckDay") === currentDay) {
    return lData.getString("moonEventType")
  }

  // 3. Run mod class check once for tonight and save the event string
  let eventType = getLunarEvent(level) // 'blue', 'blood', or 'none'
  lData.putInt("moonCheckDay", currentDay)
  lData.putString("moonEventType", eventType)

  return eventType
}

const BLUE_MOON_BUFFS = [
  { id: "meatsalad:blue_moon_luck_boost", attribute: "minecraft:generic.luck", value: 10, operation: "add_value" },
  {
    id: "meatsalad:blue_moon_exp_boost",
    attribute: "apothic_attributes:experience_gained",
    value: 3,
    operation: "add_value",
  },
]

const applyBlueMoonBuffs = (player) => {
  BLUE_MOON_BUFFS.forEach((buff) => {
    player.modifyAttribute(buff.attribute, buff.id, buff.value, buff.operation)
  })
}

const revertBlueMoonBuffs = (player) => {
  BLUE_MOON_BUFFS.forEach((buff) => {
    player.removeAttribute(buff.attribute, buff.id)
  })
}
