ServerEvents.recipes((event) => {
  replaceShaped(
    event,
    ["ioi", "oeo", "ioi"],
    {
      i: "#c:storage_blocks/iron",
      o: "minecraft:obsidian",
      e: "minecraft:ender_pearl",
    },
    Item.of("chunkloaders:basic_chunk_loader", 1)
  )
  replaceShaped(
    event,
    ["bgb", "gcg", "bgb"],
    {
      b: "minecraft:blaze_rod",
      g: "#c:storage_blocks/gold",
      c: "chunkloaders:basic_chunk_loader",
    },
    Item.of("chunkloaders:advanced_chunk_loader", 1)
  )
  replaceShaped(
    event,
    ["rdr", "eae", "rdr"],
    {
      r: "#c:storage_blocks/redstone",
      d: "#c:storage_blocks/diamond",
      e: "minecraft:ender_pearl",
      a: "chunkloaders:advanced_chunk_loader",
    },
    Item.of("chunkloaders:ultimate_chunk_loader", 1)
  )
})
