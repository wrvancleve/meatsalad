ServerEvents.tags("item", (event) => {
  removeTags(event, ["irons_spellbooks:rotten_spell_book"])
})

ServerEvents.recipes((event) => {
  removeUsages(event, ["irons_spellbooks:rotten_spell_book"])

  event.blasting("irons_spellbooks:mithril_scrap", "#c:ores/mithril").id("meatsalad:mithril_scrap_from_ore")
  event
    .custom({
      type: "mekanism:enriching",
      input: Ingredient.of("#c:ores/mithril"),
      output: Item.of("2x irons_spellbooks:mithril_scrap"),
    })
    .id("meatsalad:enriching/mithril_scrap_from_ore")

  replaceShaped(
    event,
    ["Taa", "Bpp", "BBT"],
    {
      a: "irons_spellbooks:arcane_essence",
      T: "#c:ingots/copper",
      p: "#c:paper",
      B: "minecraft:leather",
    },
    Item.of("irons_spellbooks:copper_spell_book")
  )
  replaceShaped(
    event,
    ["Taa", "Bpp", "BBT"],
    {
      a: "irons_spellbooks:arcane_essence",
      T: "#c:ingots/iron",
      p: "#c:paper",
      B: "minecraft:leather",
    },
    Item.of("irons_spellbooks:iron_spell_book")
  )
  replaceShaped(
    event,
    ["Taa", "Bpp", "BBT"],
    {
      a: "irons_spellbooks:arcane_essence",
      T: "#c:ingots/gold",
      p: "#c:paper",
      B: "irons_spellbooks:hogskin",
    },
    Item.of("irons_spellbooks:gold_spell_book")
  )
  replaceShaped(
    event,
    ["Tsi", "Bpp", "BBT"],
    {
      i: "irons_spellbooks:arcane_ingot",
      s: "irons_spellbooks:mithril_weave",
      T: "#c:gems/diamond",
      p: "irons_spellbooks:magic_cloth",
      B: "irons_spellbooks:hogskin",
    },
    Item.of("irons_spellbooks:diamond_spell_book")
  )
  replaceShaped(
    event,
    ["Tsi", "Bpp", "BBT"],
    {
      i: "irons_spellbooks:arcane_ingot",
      s: "irons_spellbooks:mithril_weave",
      T: "#c:rods/blaze",
      p: "irons_spellbooks:magic_cloth",
      B: "irons_spellbooks:hogskin",
    },
    Item.of("irons_spellbooks:blaze_spell_book")
  )
  replaceShaped(
    event,
    ["Tsi", "Bpp", "BBg"],
    {
      i: "irons_spellbooks:arcane_ingot",
      s: "irons_spellbooks:mithril_weave",
      T: "minecraft:honey_bottle",
      p: "irons_spellbooks:magic_cloth",
      B: "irons_spellbooks:hogskin",
      g: "minecraft:glow_ink_sac",
    },
    Item.of("irons_spellbooks:druidic_spell_book")
  )
  replaceShaped(
    event,
    ["Tsi", "Bpp", "BBb"],
    {
      i: "irons_spellbooks:arcane_ingot",
      s: "irons_spellbooks:mithril_weave",
      T: "#c:gems/emerald",
      p: "irons_spellbooks:magic_cloth",
      B: "irons_spellbooks:hogskin",
      b: "minecraft:bell",
    },
    Item.of("irons_spellbooks:villager_spell_book")
  )
  replaceShaped(
    event,
    ["Tsi", "Bbp", "BBT"],
    {
      i: "irons_spellbooks:arcane_ingot",
      s: "irons_spellbooks:mithril_weave",
      T: "#c:ingots/netherite",
      p: "irons_spellbooks:magic_cloth",
      b: "irons_spellbooks:ruined_book",
      B: "irons_spellbooks:hogskin",
    },
    Item.of("irons_spellbooks:netherite_spell_book")
  )
  replaceShaped(
    event,
    ["Tsi", "Bbp", "BBD"],
    {
      i: "irons_spellbooks:arcane_ingot",
      s: "irons_spellbooks:mithril_weave",
      D: "quark:dragon_scale",
      p: "irons_spellbooks:magic_cloth",
      b: "irons_spellbooks:ruined_book",
      B: "irons_spellbooks:hogskin",
      T: "#c:ingots/netherite",
    },
    Item.of("irons_spellbooks:dragonskin_spell_book")
  )
})
