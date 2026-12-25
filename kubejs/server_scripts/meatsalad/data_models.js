ServerEvents.recipes((event) => {
  const DATA_MODELS = [
    { id: "hostilenetworks:allthemodium/piglich", augmentedId: "meatsalad:augmented/allthemodium/piglich" },
    { id: "hostilenetworks:blaze", augmentedId: "meatsalad:augmented/blaze" },
    { id: "hostilenetworks:breeze", augmentedId: "meatsalad:augmented/breeze" },
    { id: "hostilenetworks:chicken", augmentedId: "meatsalad:augmented/chicken" },
    { id: "hostilenetworks:cod", augmentedId: "meatsalad:augmented/cod" },
    { id: "hostilenetworks:cow", augmentedId: "meatsalad:augmented/cow" },
    { id: "hostilenetworks:creeper", augmentedId: "meatsalad:augmented/creeper" },
    { id: "hostilenetworks:drowned", augmentedId: "meatsalad:augmented/drowned" },
    { id: "hostilenetworks:elder_guardian", augmentedId: "meatsalad:augmented/elder_guardian", maxData: 9216 },
    { id: "hostilenetworks:enderman", augmentedId: "meatsalad:augmented/enderman" },
    { id: "hostilenetworks:ender_dragon", augmentedId: "meatsalad:augmented/ender_dragon" },
    { id: "hostilenetworks:evoker", augmentedId: "meatsalad:augmented/evoker" },
    { id: "hostilenetworks:ghast", augmentedId: "meatsalad:augmented/ghast" },
    { id: "hostilenetworks:glow_squid", augmentedId: "meatsalad:augmented/glow_squid" },
    { id: "hostilenetworks:guardian", augmentedId: "meatsalad:augmented/guardian" },
    { id: "hostilenetworks:hoglin", augmentedId: "meatsalad:augmented/hoglin" },
    { id: "hostilenetworks:iron_golem", augmentedId: "meatsalad:augmented/iron_golem" },
    { id: "hostilenetworks:magma_cube", augmentedId: "meatsalad:augmented/magma_cube" },
    { id: "hostilenetworks:mooshroom", augmentedId: "meatsalad:augmented/mooshroom" },
    { id: "hostilenetworks:phantom", augmentedId: "meatsalad:augmented/phantom" },
    { id: "hostilenetworks:pig", augmentedId: "meatsalad:augmented/pig" },
    { id: "hostilenetworks:polar_bear", augmentedId: "meatsalad:augmented/polar_bear" },
    { id: "hostilenetworks:rabbit", augmentedId: "meatsalad:augmented/rabbit" },
    { id: "hostilenetworks:sheep", augmentedId: "meatsalad:augmented/sheep" },
    { id: "hostilenetworks:shulker", augmentedId: "meatsalad:augmented/shulker" },
    { id: "hostilenetworks:skeleton", augmentedId: "meatsalad:augmented/skeleton" },
    { id: "hostilenetworks:slime", augmentedId: "meatsalad:augmented/slime" },
    { id: "hostilenetworks:snow_golem", augmentedId: "meatsalad:augmented/snow_golem" },
    { id: "hostilenetworks:spider", augmentedId: "meatsalad:augmented/spider" },
    { id: "hostilenetworks:squid", augmentedId: "meatsalad:augmented/squid" },
    { id: "hostilenetworks:vindicator", augmentedId: "meatsalad:augmented/vindicator" },
    { id: "hostilenetworks:warden", augmentedId: "meatsalad:augmented/warden" },
    { id: "hostilenetworks:witch", augmentedId: "meatsalad:augmented/witch" },
    { id: "hostilenetworks:wither", augmentedId: "meatsalad:augmented/wither" },
    { id: "hostilenetworks:wither_skeleton", augmentedId: "meatsalad:augmented/wither_skeleton" },
    { id: "hostilenetworks:zombie", augmentedId: "meatsalad:augmented/zombie" },
    { id: "hostilenetworks:zombified_piglin", augmentedId: "meatsalad:augmented/zombified_piglin" },
    { id: "hostilenetworks:bee", augmentedId: "meatsalad:augmented/bee" },
    { id: "hostilenetworks:endermite", augmentedId: "meatsalad:augmented/endermite" },
    { id: "hostilenetworks:horse", augmentedId: "meatsalad:augmented/horse" },
    { id: "hostilenetworks:llama", augmentedId: "meatsalad:augmented/llama" },
    { id: "hostilenetworks:pillager", augmentedId: "meatsalad:augmented/pillager" },
    { id: "hostilenetworks:pufferfish", augmentedId: "meatsalad:augmented/pufferfish" },
    { id: "hostilenetworks:ravager", augmentedId: "meatsalad:augmented/ravager" },
    { id: "hostilenetworks:salmon", augmentedId: "meatsalad:augmented/salmon" },
    { id: "hostilenetworks:skeleton_horse", augmentedId: "meatsalad:augmented/skeleton_horse" },
    { id: "hostilenetworks:sniffer", augmentedId: "meatsalad:augmented/sniffer" },
    { id: "hostilenetworks:tropical_fish", augmentedId: "meatsalad:augmented/tropical_fish" },
    { id: "hostilenetworks:turtle", augmentedId: "meatsalad:augmented/turtle" },
    { id: "hostilenetworks:zombie_horse", augmentedId: "meatsalad:augmented/zombie_horse" },
    {
      id: "meatsalad:enders_cataclysm/amethyst_crab",
      augmentedId: "meatsalad:augmented/enders_cataclysm/amethyst_crab",
      maxData: 4096,
    },
    {
      id: "meatsalad:enders_cataclysm/ancient_remnant",
      augmentedId: "meatsalad:augmented/enders_cataclysm/ancient_remnant",
      maxData: 16384,
    },
    {
      id: "meatsalad:enders_cataclysm/aptrgangr",
      augmentedId: "meatsalad:augmented/enders_cataclysm/aptrgangr",
      maxData: 4096,
    },
    { id: "meatsalad:enders_cataclysm/cindaria", augmentedId: "meatsalad:augmented/enders_cataclysm/cindaria" },
    {
      id: "meatsalad:enders_cataclysm/clawdian",
      augmentedId: "meatsalad:augmented/enders_cataclysm/clawdian",
      maxData: 6144,
    },
    {
      id: "meatsalad:enders_cataclysm/coral_golem",
      augmentedId: "meatsalad:augmented/enders_cataclysm/coral_golem",
      maxData: 6144,
    },
    {
      id: "meatsalad:enders_cataclysm/coralssus",
      augmentedId: "meatsalad:augmented/enders_cataclysm/coralssus",
      maxData: 6144,
    },
    {
      id: "meatsalad:enders_cataclysm/deepling",
      augmentedId: "meatsalad:augmented/enders_cataclysm/deepling",
      maxData: 6144,
    },
    { id: "meatsalad:enders_cataclysm/draugr", augmentedId: "meatsalad:augmented/enders_cataclysm/draugr" },
    { id: "meatsalad:enders_cataclysm/drowned_host", augmentedId: "meatsalad:augmented/enders_cataclysm/drowned_host" },
    {
      id: "meatsalad:enders_cataclysm/elite_draugr",
      augmentedId: "meatsalad:augmented/enders_cataclysm/elite_draugr",
      maxData: 6144,
    },
    { id: "meatsalad:enders_cataclysm/endermaptera", augmentedId: "meatsalad:augmented/enders_cataclysm/endermaptera" },
    { id: "meatsalad:enders_cataclysm/hippocamtus", augmentedId: "meatsalad:augmented/enders_cataclysm/hippocamtus" },
    {
      id: "meatsalad:enders_cataclysm/ignis",
      augmentedId: "meatsalad:augmented/enders_cataclysm/ignis",
      maxData: 16384,
    },
    {
      id: "meatsalad:enders_cataclysm/ignited_berserker",
      augmentedId: "meatsalad:augmented/enders_cataclysm/ignited_berserker",
      maxData: 6144,
    },
    {
      id: "meatsalad:enders_cataclysm/ignited_revenant",
      augmentedId: "meatsalad:augmented/enders_cataclysm/ignited_revenant",
      maxData: 6144,
    },
    {
      id: "meatsalad:enders_cataclysm/kobolediator",
      augmentedId: "meatsalad:augmented/enders_cataclysm/kobolediator",
      maxData: 6144,
    },
    { id: "meatsalad:enders_cataclysm/koboleton", augmentedId: "meatsalad:augmented/enders_cataclysm/koboleton" },
    { id: "meatsalad:enders_cataclysm/lionfish", augmentedId: "meatsalad:augmented/enders_cataclysm/lionfish" },
    {
      id: "meatsalad:enders_cataclysm/maledictus",
      augmentedId: "meatsalad:augmented/enders_cataclysm/maledictus",
      maxData: 16384,
    },
    {
      id: "meatsalad:enders_cataclysm/netherite_monstrosity",
      augmentedId: "meatsalad:augmented/enders_cataclysm/netherite_monstrosity",
      maxData: 16384,
    },
    {
      id: "meatsalad:enders_cataclysm/royal_draugr",
      augmentedId: "meatsalad:augmented/enders_cataclysm/royal_draugr",
      maxData: 6144,
    },
    {
      id: "meatsalad:enders_cataclysm/scylla",
      augmentedId: "meatsalad:augmented/enders_cataclysm/scylla",
      maxData: 16384,
    },
    { id: "meatsalad:enders_cataclysm/symbiocto", augmentedId: "meatsalad:augmented/enders_cataclysm/symbiocto" },
    {
      id: "meatsalad:enders_cataclysm/the_harbinger",
      augmentedId: "meatsalad:augmented/enders_cataclysm/the_harbinger",
      maxData: 16384,
    },
    { id: "meatsalad:enders_cataclysm/the_prowler", augmentedId: "meatsalad:augmented/enders_cataclysm/the_prowler" },
    { id: "meatsalad:enders_cataclysm/the_watcher", augmentedId: "meatsalad:augmented/enders_cataclysm/the_watcher" },
    { id: "meatsalad:enders_cataclysm/urchinkin", augmentedId: "meatsalad:augmented/enders_cataclysm/urchinkin" },
    {
      id: "meatsalad:enders_cataclysm/wadjet",
      augmentedId: "meatsalad:augmented/enders_cataclysm/wadjet",
      maxData: 6144,
    },
    {
      id: "meatsalad:irons_spellbooks/ancient_knight",
      augmentedId: "meatsalad:augmented/irons_spellbooks/ancient_knight",
    },
    { id: "meatsalad:irons_spellbooks/apothecarist", augmentedId: "meatsalad:augmented/irons_spellbooks/apothecarist" },
    { id: "meatsalad:irons_spellbooks/archevoker", augmentedId: "meatsalad:augmented/irons_spellbooks/archevoker" },
    { id: "meatsalad:irons_spellbooks/cryomancer", augmentedId: "meatsalad:augmented/irons_spellbooks/cryomancer" },
    { id: "meatsalad:irons_spellbooks/dead_king", augmentedId: "meatsalad:augmented/irons_spellbooks/dead_king" },
    { id: "meatsalad:irons_spellbooks/ice_spider", augmentedId: "meatsalad:augmented/irons_spellbooks/ice_spider" },
    { id: "meatsalad:irons_spellbooks/necromancer", augmentedId: "meatsalad:augmented/irons_spellbooks/necromancer" },
    { id: "meatsalad:irons_spellbooks/priest", augmentedId: "meatsalad:augmented/irons_spellbooks/priest" },
    { id: "meatsalad:irons_spellbooks/pyromancer", augmentedId: "meatsalad:augmented/irons_spellbooks/pyromancer" },
    { id: "meatsalad:quark/crab", augmentedId: "meatsalad:augmented/quark/crab" },
    { id: "meatsalad:quark/forgotten", augmentedId: "meatsalad:augmented/quark/forgotten" },
    { id: "meatsalad:quark/foxhound", augmentedId: "meatsalad:augmented/quark/foxhound" },
    { id: "meatsalad:quark/stoneling", augmentedId: "meatsalad:augmented/quark/stoneling" },
    { id: "meatsalad:quark/toretoise", augmentedId: "meatsalad:augmented/quark/toretoise" },
    { id: "meatsalad:quark/wraith", augmentedId: "meatsalad:augmented/quark/wraith" },
  ]
  for (const model of DATA_MODELS) {
    let maxData = model.maxData > 0 ? model.maxData : 1254
    let modelName = model.id.split(":")[1].replace(/\//g, "_")
    event
      .custom({
        type: "minecraft:smithing_transform",
        addition: Ingredient.of("meatsalad:empowered_remnant"),
        base: Ingredient.of(`hostilenetworks:data_model[hostilenetworks:data_model="${model.id}"]`),
        result: Item.of(
          `hostilenetworks:data_model[hostilenetworks:data_model="${model.id}",hostilenetworks:data=${maxData}]`
        ),
        template: Ingredient.of("meatsalad:sentient_processor"),
      })
      .id(`meatsalad:transcendence/self_aware_${modelName}_model_from_${modelName}_model`)
    event
      .custom({
        type: "minecraft:smithing_transform",
        addition: Ingredient.of("meatsalad:sanguinite"),
        base: Ingredient.of(
          `hostilenetworks:data_model[hostilenetworks:data_model="${model.id}",hostilenetworks:data=${maxData}]`
        ),
        result: Item.of(
          `hostilenetworks:data_model[hostilenetworks:data_model="${model.augmentedId}",hostilenetworks:data=${maxData}]`
        ),
        template: Ingredient.of("meatsalad:sentient_processor"),
      })
      .id(`meatsalad:transcendence/self_aware_${modelName}_augmented_model_from_${modelName}_model`)
  }
})
