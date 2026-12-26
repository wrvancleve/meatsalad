ServerEvents.recipes((event) => {
  let createUltimateSingularityRecipe = (ingredients) => {
    const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

    if (ingredients.length > characters.length) {
      throw new Error(`Maximum of ${characters.length} ingredients supported.`)
    }

    const key = {}
    const pattern = []

    ingredients.forEach((ingredient, index) => {
      key[characters[index]] = Ingredient.of(ingredient)
    })

    for (let i = 0; i < 9; i++) {
      pattern.push(characters.slice(i * 9, Math.min((i + 1) * 9, ingredients.length)).padEnd(9, " "))
    }

    return { pattern: pattern, key: key }
  }

  // event
  //   .shaped("4x meatsalad:dimensional_shard", ["deg", "irX", "qCc"], {
  //     d: "#c:gems/diamond",
  //     e: "#c:gems/emerald",
  //     g: "#c:ingots/gold",
  //     i: "#c:ingots/iron",
  //     r: "minecraft:redstone",
  //     X: "minecraft:glowstone_dust",
  //     q: "#c:gems/quartz",
  //     C: "minecraft:prismarine_shard",
  //     c: "#c:gems/amethyst",
  //   })
  //   .id("meatsalad:dimensional_shard")

  // event
  //   .shaped("meatsalad:aurorium_dust", ["rfp", "tud", "sgc"], {
  //     r: "#c:dusts/ruby",
  //     f: "#c:dusts/fluorite",
  //     p: "#c:dusts/peridot",
  //     t: "#c:dusts/starmetal",
  //     u: "allthemodium:ancient_soulberries",
  //     d: "meatsalad:dimensional_shard_dust",
  //     s: "#c:dusts/sapphire",
  //     g: "#silentgear:grader_catalysts/tier3",
  //     c: "#c:dusts/cinnabar",
  //   })
  //   .id("meatsalad:aurorium_dust")

  // event
  //   .shaped("meatsalad:stellarium_dust", ["cda", "sss", "gfp"], {
  //     c: "#c:dusts/cinnabar",
  //     d: "meatsalad:dimensional_shard_dust",
  //     a: "#c:gems/amethyst",
  //     s: "#c:dusts/starmetal",
  //     g: "#c:dusts/glowstone",
  //     f: "#c:dusts/fluorite",
  //     p: "#c:dusts/peridot",
  //   })
  //   .id("meatsalad:stellarium_dust")

  event
    .custom({
      type: "minecraft:smithing_transform",
      addition: Ingredient.of("apothic_enchanting:infused_breath"),
      base: Ingredient.of("apotheosis:sigil_of_socketing"),
      result: Item.of("meatsalad:sigil_of_greater_socketing"),
      template: Ingredient.of("apotheosis:gem_fused_slate"),
    })
    .id("meatsalad:sigil_of_greater_socketing_smithing")

  event
    .custom({
      type: "minecraft:smithing_transform",
      addition: Ingredient.of("meatsalad:manifest_illusion"),
      base: Ingredient.of("meatsalad:sigil_of_greater_socketing"),
      result: Item.of("meatsalad:sigil_of_superior_socketing"),
      template: Ingredient.of("apotheosis:gem_fused_slate"),
    })
    .id("meatsalad:sigil_of_superior_socketing_smithing")

  event
    .shaped("apotheosis:sigil_of_supremacy", ["aea", "csc", "ama"], {
      a: "meatsalad:nebula_dust",
      e: "meatsalad:exodium",
      c: "ancientreforging:celestial_material",
      s: "apotheosis:gem_fused_slate",
      m: "meatsalad:manifest_illusion",
    })
    .id("meatsalad:sigil_of_supremacy")

  event
    .custom({
      type: "minecraft:smithing_transform",
      addition: Ingredient.of("meatsalad:genesis_crystal_fragment"),
      base: Ingredient.of("apotheosis:sigil_of_supremacy"),
      result: Item.of("apotheosis:sigil_of_sovereignty"),
      template: Ingredient.of("apotheosis:gem_fused_slate"),
    })
    .id("meatsalad:sigil_of_sovereignty_smithing")

  event
    .custom({
      type: "extendedcrafting:shaped_table",
      pattern: ["  eee  ", " eggge ", "epnLnae", "epnHnae", "epnEnae", " essse ", "  eee  "],
      key: {
        e: Ingredient.of("minecraft:ender_pearl"),
        g: Ingredient.of("minecraft:glow_ink_sac"),
        p: Ingredient.of("#c:gems/prismarine"),
        n: Ingredient.of("meatsalad:nebula_dust"),
        L: Ingredient.of("meatsalad:luminite"),
        a: Ingredient.of("#c:gems/amethyst"),
        H: Ingredient.of("minecraft:heart_of_the_sea"),
        E: Ingredient.of("meatsalad:empowered_remnant"),
        s: Ingredient.of("minecraft:echo_shard"),
      },
      result: Item.of("meatsalad:pearl_of_the_firmament"),
    })
    .id("meatsalad:pearl_of_the_firmament")

  event
    .shaped("2x meatsalad:pearl_of_the_firmament", ["AgA", "pFa", "AeA"], {
      e: "minecraft:echo_shard",
      p: "#c:gems/prismarine",
      F: "meatsalad:pearl_of_the_firmament",
      A: "meatsalad:nebula_dust",
      a: "#c:gems/amethyst",
      g: "minecraft:glow_ink_sac",
    })
    .id("meatsalad:pearl_of_the_firmament_duplication")

  event
    .shaped("meatsalad:sentient_processor", ["AgA", "pFa", "AeA"], {
      e: "minecraft:echo_shard",
      p: "#c:gems/prismarine",
      F: "meatsalad:empowered_remnant",
      A: "meatsalad:nebula_dust",
      a: "#c:gems/amethyst",
      g: "minecraft:glow_ink_sac",
    })
    .id("meatsalad:sentient_processor")

  // energize(
  //   event,
  //   [
  //     Ingredient.of("meatsalad:mystery_goo"),
  //     Ingredient.of("meatsalad:lost_illusion"),
  //     Ingredient.of("meatsalad:dimensional_shard"),
  //     Ingredient.of("meatsalad:dimensional_shard"),
  //     Ingredient.of("meatsalad:dark_matter"),
  //   ],
  //   20000,
  //   Item.of("meatsalad:ascendant_essence")
  // )

  // energize(
  //   event,
  //   [
  //     Ingredient.of("meatsalad:ascendant_essence"),
  //     Ingredient.of("meatsalad:manifest_illusion"),
  //     Ingredient.of("#c:ingots/starmetal"),
  //     Ingredient.of("#c:ingots/starmetal"),
  //     Ingredient.of("meatsalad:genesis_crystal_fragment"),
  //   ],
  //   20000,
  //   Item.of("meatsalad:transcendent_essence")
  // )

  energize(
    event,
    [
      Ingredient.of("meatsalad:heart_of_the_forgotten"),
      Ingredient.of("meatsalad:uu_matter"),
      Ingredient.of("meatsalad:dark_matter"),
    ],
    2500000,
    Item.of("apotheosis:mythic_material"),
    "mythic_material_from_heart_of_the_forgotten"
  )

  energize(
    event,
    [
      Ingredient.of("meatsalad:heart_of_the_forgotten"),
      Ingredient.of("meatsalad:uu_matter"),
      Ingredient.of("irons_spellbooks:arcane_ingot"),
    ],
    2500000,
    Item.of("irons_spellbooks:legendary_ink"),
    "legendary_ink_from_heart_of_the_forgotten"
  )

  nucleosynthesize(event, Ingredient.of("meatsalad:mystery_goo"), Item.of("meatsalad:uu_matter"))

  nucleosynthesize(
    event,
    Ingredient.of("meatsalad:exodium"),
    Item.of("extendedcrafting:ultimate_singularity"),
    12500,
    1000
  )

  draconicInfusion(event, "meatsalad:dark_matter", "meatsalad:infused_dark_matter")

  event
    .custom(
      Object.assign(
        {
          type: "extendedcrafting:shaped_table",
          result: Item.of("extendedcrafting:ultimate_singularity"),
        },
        createUltimateSingularityRecipe([
          'extendedcrafting:singularity[extendedcrafting:singularity_id="extendedcrafting:coal"]',
          'extendedcrafting:singularity[extendedcrafting:singularity_id="extendedcrafting:copper"]',
          'extendedcrafting:singularity[extendedcrafting:singularity_id="extendedcrafting:iron"]',
          'extendedcrafting:singularity[extendedcrafting:singularity_id="extendedcrafting:gold"]',
          'extendedcrafting:singularity[extendedcrafting:singularity_id="extendedcrafting:redstone"]',
          'extendedcrafting:singularity[extendedcrafting:singularity_id="extendedcrafting:lapis_lazuli"]',
          'extendedcrafting:singularity[extendedcrafting:singularity_id="extendedcrafting:diamond"]',
          'extendedcrafting:singularity[extendedcrafting:singularity_id="extendedcrafting:emerald"]',
          "#c:storage_blocks/aluminum",
          "#c:storage_blocks/lead",
          "#c:storage_blocks/nickel",
          "#c:storage_blocks/osmium",
          "#c:storage_blocks/platinum",
          "#c:storage_blocks/silver",
          "#c:storage_blocks/tin",
          "#c:storage_blocks/uranium",
          "#c:storage_blocks/zinc",
          "#c:storage_blocks/iridium",
          "#c:storage_blocks/steel",
          "#c:storage_blocks/invar",
          "#c:storage_blocks/electrum",
          "#c:storage_blocks/bronze",
          "#c:storage_blocks/brass",
          "#c:storage_blocks/enderium",
          "#c:storage_blocks/lumium",
          "#c:storage_blocks/signalum",
          "#c:storage_blocks/constantan",
          "#c:storage_blocks/ruby",
          "#c:storage_blocks/peridot",
          "#c:storage_blocks/sapphire",
          "#c:storage_blocks/cinnabar",
          "#c:storage_blocks/fluorite",
          "#c:storage_blocks/allthemodium",
          "#c:storage_blocks/vibranium",
          "#c:storage_blocks/unobtainium",
          "#c:storage_blocks/certus_quartz",
          "#c:storage_blocks/refined_obsidian",
          "#c:storage_blocks/refined_glowstone",
          "#c:storage_blocks/crimson_steel",
          "#c:storage_blocks/blaze_gold",
          "#c:storage_blocks/azure_electrum",
          "#c:storage_blocks/tyrian_steel",
          "cataclysm:monstrous_horn",
          "cataclysm:witherite_block",
          "cataclysm:ignitium_block",
          "cataclysm:ancient_metal_block",
          "cataclysm:cursium_block",
          "cataclysm:abyssal_egg",
          "cataclysm:essence_of_the_storm",
          "apothic_enchanting:warden_tendril",
          "minecraft:dragon_egg",
          "quark:dragon_scale",
          "legendary_monsters:corrupted_soul",
          "legendary_monsters:air_rune",
        ])
      )
    )
    .id("meatsalad:ultimate_singularity")

  event
    .custom({
      type: "extendedcrafting:shaped_table",
      pattern: [
        "    a    ",
        "   ala   ",
        "a allla a",
        "aaedLEeaa",
        "aeeRUHeea",
        "aaeNMdeaa",
        " aasssaa ",
        "   asa   ",
        "    a    ",
      ],
      key: {
        a: Ingredient.of("meatsalad:nebula_dust"),
        U: Ingredient.of("extendedcrafting:ultimate_singularity"),
        L: Ingredient.of("meatsalad:lost_illusion"),
        M: Ingredient.of("meatsalad:manifest_illusion"),
        H: Ingredient.of("meatsalad:heart_of_the_forgotten"),
        N: Ingredient.of("minecraft:nether_star"),
        E: Ingredient.of("meatsalad:ender_star"),
        e: Ingredient.of("meatsalad:exodium"),
        l: Ingredient.of("meatsalad:luminite"),
        s: Ingredient.of("meatsalad:sanguinite"),
        d: Ingredient.of("meatsalad:dark_matter"),
        R: Ingredient.of("meatsalad:empowered_remnant"),
      },
      result: Item.of("meatsalad:genesis_crystal"),
    })
    .id("meatsalad:genesis_crystal")

  event
    .custom({
      type: "mekanism:crushing",
      input: Ingredient.of("meatsalad:genesis_crystal"),
      output: Item.of("meatsalad:genesis_crystal_fragment", 32),
    })
    .id("meatsalad:crushing/genesis_crystal_fragment")

  packAndUnpack(event, "meatsalad:adamantite_block", "meatsalad:adamantite_ingot")
  packAndUnpack(event, "meatsalad:cobalt_block", "meatsalad:cobalt_ingot")
  packAndUnpack(event, "meatsalad:titanium_block", "meatsalad:titanium_ingot")
  // packAndUnpack(event, "meatsalad:ender_star", "meatsalad:ender_star_fragment")
  packAndUnpack(event, "meatsalad:infinity_fabric", "meatsalad:infinity_fiber")

  // event
  //   .shaped("meatsalad:cosmic_heart", ["pnu", "lhm", "aeb"], {
  //     p: "#c:dusts/platinum",
  //     n: "minecraft:nether_star",
  //     u: "#c:dusts/uranium",
  //     l: "meatsalad:lost_illusion",
  //     h: "minecraft:heart_of_the_sea",
  //     m: "meatsalad:manifest_illusion",
  //     a: "#c:dusts/azure_silver",
  //     e: "meatsalad:ender_star",
  //     b: "#c:dusts/blaze_gold",
  //   })
  //   .id("meatsalad:cosmic_heart")

  // event
  //   .shaped("meatsalad:enigmatic_eye_dormant", ["spc", "ehe", "cps"], {
  //     s: "minecraft:echo_shard",
  //     p: "minecraft:phantom_membrane",
  //     c: "meatsalad:nebula_dust",
  //     e: "minecraft:ender_eye",
  //     h: "meatsalad:nebula_dust",
  //   })
  //   .id("meatsalad:enigmatic_eye_dormant")

  event
    .custom({
      type: "extendedcrafting:shaped_table",
      pattern: ["ggggggggg", "gduuduudg", "gudduddug", "gduuduudg", "ggggggggg"],
      key: {
        g: Ingredient.of("meatsalad:genesis_crystal_fragment"),
        u: Ingredient.of("meatsalad:uu_matter"),
        d: Ingredient.of("meatsalad:infused_dark_matter"),
      },
      result: Item.of("meatsalad:infinity_fabric"),
    })
    .id("meatsalad:infinity_fabric")

  event
    .shaped("pipez:infinity_upgrade", ["ABA", "BCB", "ABA"], {
      A: "#c:ingots/unobtainium",
      B: "minecraft:redstone_block",
      C: "pipez:ultimate_upgrade",
    })
    .id("meatsalad:pipez_infinity_upgrade")
  event
    .shaped("powah:energy_cell_creative", ["UIU", "CDC", "UIU"], {
      U: "#c:storage_blocks/unobtainium",
      I: "meatsalad:infinity_fiber",
      C: "powah:energy_cell_nitro",
      D: "powah:dielectric_casing",
    })
    .id("meatsalad:powah_energy_cell_creative")
  event
    .shaped("mekanism:creative_fluid_tank", ["ISI", "SUS", "ISI"], {
      I: "meatsalad:infinity_fiber",
      S: "#c:ingots/iron",
      U: "mekanism:ultimate_fluid_tank",
    })
    .id("meatsalad:mekanism_creative_fluid_tank")
  event
    .shaped("mekanism:creative_chemical_tank", ["ISI", "SUS", "ISI"], {
      I: "meatsalad:infinity_fiber",
      S: "#c:ingots/osmium",
      U: "mekanism:ultimate_chemical_tank",
    })
    .id("meatsalad:mekanism_creative_chemical_tank")
  // event.shaped('refinedstorage:creative_storage_disk', [
  //   'GIG',
  //   'IDI',
  //   'QQQ'
  // ], {
  //   G: '#c:glass',
  //   I: 'meatsalad:infinity_fiber',
  //   D: 'refinedstorage:64k_storage_disk',
  //   Q: 'refinedstorage:quartz_enriched_iron',
  // }).id('meatsalad:creative_storage_disk')
  // event.shaped('refinedstorage:creative_fluid_storage_disk', [
  //   'GIG',
  //   'IDI',
  //   'QQQ'
  // ], {
  //   G: '#c:glass',
  //   I: 'meatsalad:infinity_fiber',
  //   D: 'refinedstorage:4096k_fluid_storage_disk',
  //   Q: 'refinedstorage:quartz_enriched_iron',
  // }).id('meatsalad:creative_fluid_storage_disk')
  event
    .custom({
      type: "create:mechanical_crafting",
      pattern: ["CLC", "HSH", "LGL"],
      key: {
        C: Ingredient.of("create:cogwheel"),
        L: Ingredient.of("create:large_cogwheel"),
        H: Ingredient.of("create:shaft"),
        S: Ingredient.of("meatsalad:infinity_fabric"),
        G: Ingredient.of("create:gearbox"),
      },
      result: Item.of("create:creative_motor"),
      accept_mirrored: false,
    })
    .id("meatsalad:creative_motor")
  event
    .custom({
      type: "create:mixing",
      ingredients: [Ingredient.of("create:blaze_cake"), Ingredient.of("meatsalad:infinity_fabric")],
      results: [Item.of("create:creative_blaze_cake")],
      heat_requirement: "superheated",
    })
    .id("meatsalad:creative_blaze_cake")
})
