//priority: 900000000

Platform.mods.kubejs.name = "Meatsalad"
Platform.setModName("meatsalad", "Meatsalad")

global.getReadableText = (text) => {
  return String(text)
    .split("_")
    .map((word) => `${word[0].toUpperCase()}${word.slice(1)}`)
    .join(" ")
}

global.randomGet = (list) => {
  return list[Math.floor(Math.random() * list.length)]
}

global.isSpecificSG = (stack, gear, part) => {
  if (stack.getId() != `silentgear:${gear}`) return false
  const modelKey = stack.get("silentgear:model_key")
  if (modelKey == null) return false
  return modelKey.includes(part)
}

global.isApothGem = (stack, gem, purity) => {
  if (stack.getId() != "apotheosis:gem") return false
  console.log(stack.get("apotheosis:gem").toString())
  console.log(stack.get("apotheosis:purity").toString())
  if (stack.get("apotheosis:gem").get().getId().toString() != gem) return false
  if (purity != null && stack.get("apotheosis:purity").getName() != purity.toUpperCase()) return false
  return true
}

global.containsApothGem = (stack, gem, purity) => {
  const socketedGems = stack.get("apotheosis:socketed_gems")
  if (socketedGems == null) return false
  for (let socketedGem of socketedGems.nonEmptyItems()) {
    if (global.isApothGem(socketedGem, gem, purity)) {
      return true
    }
  }
  return false
}

global.bosses = new Set([
  "cataclysm:ancient_remnant",
  "legendary_monsters:cloud_golem",
  "irons_spellbooks:dead_king",
  "minecraft:ender_dragon",
  "cataclysm:ender_guardian",
  "cataclysm:ignis",
  "cataclysm:maledictus",
  "cataclysm:netherite_monstrosity",
  "legendary_monsters:posessed_paladin",
  "cataclysm:scylla",
  "cataclysm:the_harbinger",
  "cataclysm:the_leviathan",
  "legendary_monsters:the_obliterator",
  "minecraft:wither",
])
