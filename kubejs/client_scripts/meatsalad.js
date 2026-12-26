RecipeViewerEvents.removeEntriesCompletely("item", (event) => {
  const augmentedModels = [
    "meatsalad:augmented/allthemodium/piglich",
    "meatsalad:augmented/bee",
    "meatsalad:augmented/blaze",
    "meatsalad:augmented/breeze",
    "meatsalad:augmented/chicken",
    "meatsalad:augmented/cod",
    "meatsalad:augmented/cow",
    "meatsalad:augmented/creeper",
    "meatsalad:augmented/drowned",
    "meatsalad:augmented/elder_guardian",
    "meatsalad:augmented/ender_dragon",
    "meatsalad:augmented/enderman",
    "meatsalad:augmented/endermite",
    "meatsalad:augmented/enders_cataclysm/amethyst_crab",
    "meatsalad:augmented/enders_cataclysm/ancient_remnant",
    "meatsalad:augmented/enders_cataclysm/aptrgangr",
    "meatsalad:augmented/enders_cataclysm/cindaria",
    "meatsalad:augmented/enders_cataclysm/clawdian",
    "meatsalad:augmented/enders_cataclysm/coral_golem",
    "meatsalad:augmented/enders_cataclysm/coralssus",
    "meatsalad:augmented/enders_cataclysm/deepling",
    "meatsalad:augmented/enders_cataclysm/draugr",
    "meatsalad:augmented/enders_cataclysm/drowned_host",
    "meatsalad:augmented/enders_cataclysm/elite_draugr",
    "meatsalad:augmented/enders_cataclysm/endermaptera",
    "meatsalad:augmented/enders_cataclysm/hippocamtus",
    "meatsalad:augmented/enders_cataclysm/ignis",
    "meatsalad:augmented/enders_cataclysm/ignited_berserker",
    "meatsalad:augmented/enders_cataclysm/ignited_revenant",
    "meatsalad:augmented/enders_cataclysm/kobolediator",
    "meatsalad:augmented/enders_cataclysm/koboleton",
    "meatsalad:augmented/enders_cataclysm/lionfish",
    "meatsalad:augmented/enders_cataclysm/maledictus",
    "meatsalad:augmented/enders_cataclysm/netherite_monstrosity",
    "meatsalad:augmented/enders_cataclysm/royal_draugr",
    "meatsalad:augmented/enders_cataclysm/scylla",
    "meatsalad:augmented/enders_cataclysm/symbiocto",
    "meatsalad:augmented/enders_cataclysm/the_harbinger",
    "meatsalad:augmented/enders_cataclysm/the_prowler",
    "meatsalad:augmented/enders_cataclysm/the_watcher",
    "meatsalad:augmented/enders_cataclysm/urchinkin",
    "meatsalad:augmented/enders_cataclysm/wadjet",
    "meatsalad:augmented/evoker",
    "meatsalad:augmented/ghast",
    "meatsalad:augmented/glow_squid",
    "meatsalad:augmented/guardian",
    "meatsalad:augmented/hoglin",
    "meatsalad:augmented/horse",
    "meatsalad:augmented/iron_golem",
    "meatsalad:augmented/irons_spellbooks/ancient_knight",
    "meatsalad:augmented/irons_spellbooks/apothecarist",
    "meatsalad:augmented/irons_spellbooks/archevoker",
    "meatsalad:augmented/irons_spellbooks/cryomancer",
    "meatsalad:augmented/irons_spellbooks/dead_king",
    "meatsalad:augmented/irons_spellbooks/ice_spider",
    "meatsalad:augmented/irons_spellbooks/necromancer",
    "meatsalad:augmented/irons_spellbooks/priest",
    "meatsalad:augmented/irons_spellbooks/pyromancer",
    "meatsalad:augmented/llama",
    "meatsalad:augmented/magma_cube",
    "meatsalad:augmented/mooshroom",
    "meatsalad:augmented/phantom",
    "meatsalad:augmented/pig",
    "meatsalad:augmented/pillager",
    "meatsalad:augmented/polar_bear",
    "meatsalad:augmented/pufferfish",
    "meatsalad:augmented/quark/crab",
    "meatsalad:augmented/quark/forgotten",
    "meatsalad:augmented/quark/foxhound",
    "meatsalad:augmented/quark/stoneling",
    "meatsalad:augmented/quark/toretoise",
    "meatsalad:augmented/quark/wraith",
    "meatsalad:augmented/rabbit",
    "meatsalad:augmented/ravager",
    "meatsalad:augmented/salmon",
    "meatsalad:augmented/sheep",
    "meatsalad:augmented/shulker",
    "meatsalad:augmented/skeleton",
    "meatsalad:augmented/skeleton_horse",
    "meatsalad:augmented/slime",
    "meatsalad:augmented/sniffer",
    "meatsalad:augmented/snow_golem",
    "meatsalad:augmented/spider",
    "meatsalad:augmented/squid",
    "meatsalad:augmented/tropical_fish",
    "meatsalad:augmented/turtle",
    "meatsalad:augmented/vindicator",
    "meatsalad:augmented/warden",
    "meatsalad:augmented/witch",
    "meatsalad:augmented/wither",
    "meatsalad:augmented/wither_skeleton",
    "meatsalad:augmented/zombie",
    "meatsalad:augmented/zombie_horse",
    "meatsalad:augmented/zombified_piglin",
  ]
  for (const modelId of augmentedModels) {
    event.remove(Item.of(`hostilenetworks:data_model[hostilenetworks:data_model="${modelId}"]`))
    event.remove(Item.of(`hostilenetworks:prediction[hostilenetworks:data_model="${modelId}"]`))
  }

  // hideItems(event, ["meatsalad:enigmatic_cube_inactive", "meatsalad:enigmatic_cube"])
})

ClientEvents.lang("en_us", (event) => {
  // Gates
  event.add("meatsalad", "meatsalad.ancient", "Gateway of the Ancient Crucible")
  event.add("meatsalad", "meatsalad.breeze", "Breeze Gateway")
  event.add("meatsalad", "meatsalad.celestial", "Gateway of the Celestial Convergence")
  event.add("meatsalad", "meatsalad.creeper", "Creeper Gateway")
  event.add("meatsalad", "meatsalad.empyrean", "Gateway of the Eternal Ascendancy")
  event.add("meatsalad", "meatsalad.magic", "Magic Gateway")
  event.add("meatsalad", "meatsalad.magma_cube", "Magma Cube Gateway")
  event.add("meatsalad", "meatsalad.otherside", "Otherside Gateway")
  event.add("meatsalad", "meatsalad.outer_end", "Outer End Gateway")
  event.add("meatsalad", "meatsalad.shulker", "Shulker Gateway")
  event.add("meatsalad", "meatsalad.skeleton", "Skeleton Gateway")
  event.add("meatsalad", "meatsalad.spider", "Spider Gateway")
  event.add("meatsalad", "meatsalad.wither_skeleton", "Wither Skeleton Gateway")
  event.add("meatsalad", "meatsalad.zombie", "Zombie Gateway")
  //   event.add('meatsalad', 'name.gateways.corrupted_husk', 'Corrupted Husk')
  //   event.add('meatsalad', 'name.gateways.corrupted_vindicator', 'Corrupted Vindicator')
  //   event.add('meatsalad', 'name.gateways.corrupted_archevoker', 'Corrupted Archevoker')
  event.add("meatsalad", "rewards.meatsalad.loot_table.ancient", "Ancient Loot Bag")
  event.add("meatsalad", "rewards.meatsalad.loot_table.celestial", "Celestial Loot Bag")
  event.add("meatsalad", "rewards.meatsalad.loot_table.empyrean", "Empyrean Loot Bag")
  event.add("meatsalad", "rewards.meatsalad.loot_table.hellish_fortress", "Nether Loot Bag")
  event.add("meatsalad", "rewards.meatsalad.loot_table.magic", "Magic Loot Bag")
  event.add("meatsalad", "rewards.meatsalad.loot_table.otherside", "Otherside Loot Bag")
  event.add("meatsalad", "rewards.meatsalad.loot_table.outer_end", "Outer End Loot Bag")

  // Extra Entity Names
  event.add("meatsalad", "name.meatsalad.acidic_magma_cube", "Acidic Magma Cube")
  event.add("meatsalad", "name.meatsalad.magicbane_magma_cube", "Magicbane Magma Cube")
  event.add("meatsalad", "name.meatsalad.huge_magma_cube", "Huge Magma Cube")

  // Extra Data Model Names
  event.add("meatsalad", "data_models.meatsalad.piglich_augmented", "Piglich Augmented")
  event.add("meatsalad", "data_models.meatsalad.bee_augmented", "Bee Augmented")
  event.add("meatsalad", "data_models.meatsalad.blaze_augmented", "Blaze Augmented")
  event.add("meatsalad", "data_models.meatsalad.breeze_augmented", "Breeze Augmented")
  event.add("meatsalad", "data_models.meatsalad.chicken_augmented", "Chicken Augmented")
  event.add("meatsalad", "data_models.meatsalad.cod_augmented", "Cod Augmented")
  event.add("meatsalad", "data_models.meatsalad.cow_augmented", "Cow Augmented")
  event.add("meatsalad", "data_models.meatsalad.creeper_augmented", "Creeper Augmented")
  event.add("meatsalad", "data_models.meatsalad.drowned_augmented", "Drowned Augmented")
  event.add("meatsalad", "data_models.meatsalad.elder_guardian_augmented", "Elder Guardian Augmented")
  event.add("meatsalad", "data_models.meatsalad.ender_dragon_augmented", "Ender Dragon Augmented")
  event.add("meatsalad", "data_models.meatsalad.enderman_augmented", "Enderman Augmented")
  event.add("meatsalad", "data_models.meatsalad.endermite_augmented", "Endermite Augmented")
  event.add("meatsalad", "data_models.meatsalad.evoker_augmented", "Evoker Augmented")
  event.add("meatsalad", "data_models.meatsalad.ghast_augmented", "Ghast Augmented")
  event.add("meatsalad", "data_models.meatsalad.glow_squid_augmented", "Glow Squid Augmented")
  event.add("meatsalad", "data_models.meatsalad.guardian_augmented", "Guardian Augmented")
  event.add("meatsalad", "data_models.meatsalad.hoglin_augmented", "Hoglin Augmented")
  event.add("meatsalad", "data_models.meatsalad.horse_augmented", "Horse Augmented")
  event.add("meatsalad", "data_models.meatsalad.iron_golem_augmented", "Iron Golem Augmented")
  event.add("meatsalad", "data_models.meatsalad.llama_augmented", "Llama Augmented")
  event.add("meatsalad", "data_models.meatsalad.phantom_augmented", "Phantom Augmented")
  event.add("meatsalad", "data_models.meatsalad.pig_augmented", "Pig Augmented")
  event.add("meatsalad", "data_models.meatsalad.pillager_augmented", "Pillager Augmented")
  event.add("meatsalad", "data_models.meatsalad.pufferfish_augmented", "Pufferfish Augmented")
  event.add("meatsalad", "data_models.meatsalad.rabbit_augmented", "Rabbit Augmented")
  event.add("meatsalad", "data_models.meatsalad.ravager_augmented", "Ravager Augmented")
  event.add("meatsalad", "data_models.meatsalad.salmon_augmented", "Salmon Augmented")
  event.add("meatsalad", "data_models.meatsalad.sheep_augmented", "Sheep Augmented")
  event.add("meatsalad", "data_models.meatsalad.shulker_augmented", "Shulker Augmented")
  event.add("meatsalad", "data_models.meatsalad.skeleton_augmented", "Skeleton Augmented")
  event.add("meatsalad", "data_models.meatsalad.skeleton_horse_augmented", "Skeleton Horse Augmented")
  event.add("meatsalad", "data_models.meatsalad.slime_augmented", "Slime Augmented")
  event.add("meatsalad", "data_models.meatsalad.sniffer_augmented", "Sniffer Augmented")
  event.add("meatsalad", "data_models.meatsalad.spider_augmented", "Spider Augmented")
  event.add("meatsalad", "data_models.meatsalad.squid_augmented", "Squid Augmented")
  event.add("meatsalad", "data_models.meatsalad.tropical_fish_augmented", "Tropical Fish Augmented")
  event.add("meatsalad", "data_models.meatsalad.turtle_augmented", "Turtle Augmented")
  event.add("meatsalad", "data_models.meatsalad.vindicator_augmented", "Vindicator Augmented")
  event.add("meatsalad", "data_models.meatsalad.warden_augmented", "Warden Augmented")
  event.add("meatsalad", "data_models.meatsalad.witch_augmented", "Witch Augmented")
  event.add("meatsalad", "data_models.meatsalad.wither_augmented", "Wither Augmented")
  event.add("meatsalad", "data_models.meatsalad.wither_skeleton_augmented", "Wither Skeleton Augmented")
  event.add("meatsalad", "data_models.meatsalad.zombie_augmented", "Zombie Augmented")
  event.add("meatsalad", "data_models.meatsalad.zombie_horse_augmented", "Zombie Horse Augmented")
  event.add("meatsalad", "data_models.meatsalad.zombified_piglin_augmented", "Zombified Piglin Augmented")
  event.add("meatsalad", "data_models.meatsalad.magma_cube_augmented", "Magma Cube Augmented")
  event.add("meatsalad", "data_models.meatsalad.mooshroom_augmented", "Mooshroom Augmented")
  event.add("meatsalad", "data_models.meatsalad.polar_bear_augmented", "Polar Bear Augmented")
  event.add("meatsalad", "data_models.meatsalad.snow_golem_augmented", "Snow Golem Augmented")
  event.add("meatsalad", "data_models.meatsalad.amethyst_crab_augmented", "Amethyst Crab Augmented")
  event.add("meatsalad", "data_models.meatsalad.ancient_remnant_augmented", "Ancient Remnant Augmented")
  event.add("meatsalad", "data_models.meatsalad.aptrgangr_augmented", "Aptrgangr Augmented")
  event.add("meatsalad", "data_models.meatsalad.cindaria_augmented", "Cindaria Augmented")
  event.add("meatsalad", "data_models.meatsalad.clawdian_augmented", "Clawdian Augmented")
  event.add("meatsalad", "data_models.meatsalad.coral_golem_augmented", "Coral Golem Augmented")
  event.add("meatsalad", "data_models.meatsalad.coralssus_augmented", "Coralssus Augmented")
  event.add("meatsalad", "data_models.meatsalad.deepling_augmented", "Deepling Augmented")
  event.add("meatsalad", "data_models.meatsalad.draugr_augmented", "Draugr Augmented")
  event.add("meatsalad", "data_models.meatsalad.drowned_host_augmented", "Drowned Host Augmented")
  event.add("meatsalad", "data_models.meatsalad.elite_draugr_augmented", "Elite Draugr Augmented")
  event.add("meatsalad", "data_models.meatsalad.endermaptera_augmented", "Endermaptera Augmented")
  event.add("meatsalad", "data_models.meatsalad.hippocamtus_augmented", "Hippocamtus Augmented")
  event.add("meatsalad", "data_models.meatsalad.ignis_augmented", "Ignis Augmented")
  event.add("meatsalad", "data_models.meatsalad.ignited_berserker_augmented", "Ignited Berserker Augmented")
  event.add("meatsalad", "data_models.meatsalad.ignited_revenant_augmented", "Ignited Revenant Augmented")
  event.add("meatsalad", "data_models.meatsalad.kobolediator_augmented", "Kobolediator Augmented")
  event.add("meatsalad", "data_models.meatsalad.koboleton_augmented", "Koboleton Augmented")
  event.add("meatsalad", "data_models.meatsalad.lionfish_augmented", "Lionfish Augmented")
  event.add("meatsalad", "data_models.meatsalad.maledictus_augmented", "Maledictus Augmented")
  event.add("meatsalad", "data_models.meatsalad.netherite_monstrosity_augmented", "Netherite Monstrosity Augmented")
  event.add("meatsalad", "data_models.meatsalad.royal_draugr_augmented", "Royal Draugr Augmented")
  event.add("meatsalad", "data_models.meatsalad.scylla_augmented", "Scylla Augmented")
  event.add("meatsalad", "data_models.meatsalad.symbiocto_augmented", "Symbiocto Augmented")
  event.add("meatsalad", "data_models.meatsalad.the_harbinger_augmented", "The Harbinger Augmented")
  event.add("meatsalad", "data_models.meatsalad.the_prowler_augmented", "The Prowler Augmented")
  event.add("meatsalad", "data_models.meatsalad.the_watcher_augmented", "The Watcher Augmented")
  event.add("meatsalad", "data_models.meatsalad.urchinkin_augmented", "Urchinkin Augmented")
  event.add("meatsalad", "data_models.meatsalad.wadjet_augmented", "Wadjet Augmented")
  event.add("meatsalad", "data_models.meatsalad.ancient_knight_augmented", "Ancient Knight Augmented")
  event.add("meatsalad", "data_models.meatsalad.apothecarist_augmented", "Apothecarist Augmented")
  event.add("meatsalad", "data_models.meatsalad.archevoker_augmented", "Archevoker Augmented")
  event.add("meatsalad", "data_models.meatsalad.cryomancer_augmented", "Cryomancer Augmented")
  event.add("meatsalad", "data_models.meatsalad.dead_king_augmented", "Dead King Augmented")
  event.add("meatsalad", "data_models.meatsalad.ice_spider_augmented", "Ice Spider Augmented")
  event.add("meatsalad", "data_models.meatsalad.necromancer_augmented", "Necromancer Augmented")
  event.add("meatsalad", "data_models.meatsalad.priest_augmented", "Priest Augmented")
  event.add("meatsalad", "data_models.meatsalad.pyromancer_augmented", "Pyromancer Augmented")
  event.add("meatsalad", "data_models.meatsalad.crab_augmented", "Crab Augmented")
  event.add("meatsalad", "data_models.meatsalad.forgotten_augmented", "Forgotten Augmented")
  event.add("meatsalad", "data_models.meatsalad.foxhound_augmented", "Foxhound Augmented")
  event.add("meatsalad", "data_models.meatsalad.stoneling_augmented", "Stoneling Augmented")
  event.add("meatsalad", "data_models.meatsalad.toretoise_augmented", "Toretoise Augmented")
  event.add("meatsalad", "data_models.meatsalad.wraith_augmented", "Wraith Augmented")

  // Extra Data Model Trivia
  event.add(
    "meatsalad",
    "trivia.meatsalad.bee",
    "Floating about the forest,\nBees work tirelessly to produce Honeycombs\nyou can centrifuge into a variety of items.\nWait a minute, that's not quite right..."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.endermite",
    "A simple Silverfish, corrupted by Enderic magic.\nVery rarely appears when interacting with the enderic realm."
  )
  event.add("meatsalad", "trivia.meatsalad.horse", "A sturdy workhorse\ncan be a loyal companion.")
  event.add("meatsalad", "trivia.meatsalad.salmon", "Regularly migrates upstream to lay its eggs.")
  event.add(
    "meatsalad",
    "trivia.meatsalad.llama",
    "Often found in Savanna‌s,\nLlamas are known for their hostility to all who dare touch them."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.pufferfish",
    "An annoying inhabitant of the Ocean.\nDispatch before it becomes bothersome."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.silverfish",
    "An annoying arthropod,\nthese irksome insects infest various rocks\nand only exist to annoy you."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.sniffer",
    "Meanders around, searching for food\n- or maybe something else entirely?"
  )
  event.add("meatsalad", "trivia.meatsalad.tropical_fish", "Like a fish, but more tropical-y.")
  event.add(
    "meatsalad",
    "trivia.meatsalad.turtle",
    "Wearing this may make you turtly enough for the turtle club.\n(or make you some kind of ninja, perchance?)"
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.pillager",
    "The archers of the raider tribes\nthat wanders the Overworld,\nsearching for their next target."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.ravager",
    "An incredibly strong battle beast,\ndeployed only during the raids on villages\ncursed by calloused adventurers."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.vindicator",
    "The front-line fighter of the\nraider tribes that wanders the Overworld,\nsearching for their next target.\n\nBe wary of their powerful swings."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.ancient_knight",
    "Knights who fell in battle while defending the Nether\nare often possessed by the latent magic in the air,\nforcing them to resume their post."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.apothecarist",
    "A rare breed of passive Piglins,\nthese ones are more than willing to trade\nvarious plants and herbs."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.archevoker",
    "Some Evokers train for decades to master their craft.\nOften times, the magic will corrupt their minds -\nrendering them even more hostile than before."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.cryomancer",
    "Some Villagers choose to master Ice Magic -\nno crown required."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.dead_king",
    "The corpose of an unknown king,\ncursed to defend its grave until the end of time."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.ice_spider",
    "An arachnid, coated in frosty magic.\nMay prove annoying to fight without any heat-based attacks."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.necromancer",
    "Necromancy is a tricky art -\nand one that should not be taken lightly.\nThose who master it wield great power - at the cost of their very soul."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.priest",
    "Sworn to purge all evil from this world,\npriests are more than willing to offer their expertise\nto all who can afford their wares."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.pyromancer",
    "Opposite yet equal to Cryomancy,\nPyromancy required much greater discipline due to the destructive force fire rends upon the unprepared.."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.amethyst_crab",
    "When giant crabs encounter an\nAmethyst Geode, a few of them get too curious\nand transform into an ambulatory Geode."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.ancient_remnant",
    "Ancient remains of a long-dead dinosaur,\nreanimated by unknown magic."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.aptrgangr",
    "The undead leader of the Draugrs,\nAptrgangr wields his oversized battleaxe with great dexterity."
  )
  event.add("meatsalad", "trivia.meatsalad.cindaria", "A strange fighter,\nevokative of a Jelllyfish.")
  event.add(
    "meatsalad",
    "trivia.meatsalad.clawdian",
    "Some crustaceans\nevolve past the peak of crabhood,\nforming their own warrior caste in the process."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.coral_golem_cataclysm",
    "Guardians of Coral Reefs,\nthese Golems are even deadlier than iron ones\ndue to their sharp coral protrusions."
  )
  event.add("meatsalad", "trivia.meatsalad.coralssus", "A veteran Coral Golem.\nNot as sharp, but still deadlier.")
  event.add(
    "meatsalad",
    "trivia.meatsalad.deepling",
    "Strange residents of aquatic dungeons.\nLittle is known about them."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.draugr",
    "Rarely, a Viking who perishes\ndoes not go to Valhalla or Hel -\ninstead, they are doomed to wander the Earth\nas an undead warrior.\nTheir search for peace in the afterlife is neverending."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.drowned_host",
    "The unwilling host of a Symbiocto.\nIt's best to put them out of their misery before\ntheir anguished cries dominate your psyche."
  )
  event.add("meatsalad", "trivia.meatsalad.elite_draugr", "A veteran Viking spirit,\nhardened by decades of battle.")
  event.add(
    "meatsalad",
    "trivia.meatsalad.endermaptera",
    "These bothersome beetles\nare native to the End.\nAs with all ankle-biters,\nthe only good bug is a dead bug."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.hippocamtus",
    "Guardians of a sunken treasure,\nonce thought to be lost forever."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.ignis",
    "Ruler of the fiery realm of the Nether,\nIgnis is a challenging adversary.\nEnsure you're as close to fireproof\nas one can be before taking on his challenge."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.ignited_berserker",
    "Cousin to the Blaze,\nthis armored adversary will defend\nits domain to the death."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.ignited_revenant",
    "Cousin to the Blaze,\nthis reinforced warrior will offer quite the fight\nto defend its fortified abode.\nIt kind of reminds you of something..."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.kobolediator",
    "A Kobold Gladiator's skeleton.\nWatch out for its giant sword."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.koboleton",
    "A swift, skeletal Kobold.\nTry to re-kill it before it stabs you to death."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.lionfish_cataclysm",
    "A deep sea hunter,\nLionfish will venomize their prey before eating it."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.maledictus",
    "A ghostly king who's sworn\nto kill you where you stand -\nbut is his fury righteous, or vindictive?"
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.netherite_monstrosity",
    "Guardian of all that is hellish,\nthis amalgamation of Netherite and will\nis bound to destroy all\nwho are foolish enough to challenge it."
  )
  event.add("meatsalad", "trivia.meatsalad.royal_draugr", "A royal Viking spirit who possessed great wealth in life.")
  event.add("meatsalad", "trivia.meatsalad.scylla", "A monstrous warrior,\ndead-set on eradicating you.")
  event.add(
    "meatsalad",
    "trivia.meatsalad.symbiocto",
    "Some Octopodes desire control,\nand will find a host to overtake.\n\nUsually, it's crabs that do this..."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.the_harbinger",
    "An advanced form of the Wither,\nmade far deadlier with several augmentations."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.the_prowler",
    "This mechanical monstrosity\nis hellbent on hunting you down.\n\nHunt it before it hunts you."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.the_watcher",
    "An autonomous scanner,\ndispatched to spy on you.\n\nWill defend itself if needed."
  )
  event.add("meatsalad", "trivia.meatsalad.urchinkin", "Evil urchins that seek to destroy you.")
  event.add(
    "meatsalad",
    "trivia.meatsalad.wadjet",
    "The remains of\nan ancient serpentine warrior,\nsworn to defend its master."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.crab",
    "Rarely found on beaches.\nDon't get too crabby when trying to find them!"
  )
  event.add("meatsalad", "trivia.meatsalad.forgotten", "[ERROR]: Database entry corrupted!")
  event.add(
    "meatsalad",
    "trivia.meatsalad.foxhound",
    "When Foxes or Wolves are trapped in\nthe Nether, the magic within bonds to them,\nimbuing them with a fiery rage."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.stoneling",
    "This strange creature inhabits caves,\ncarrying a variety of items.\nUnfortunately, they are quite skittish.\nFurther research is pending due to this."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.toretoise",
    "As the name implies, Toretoises\nare tortoises with ores on their shells.\nTheir ores can be harvest with a pickaxe."
  )
  event.add(
    "meatsalad",
    "trivia.meatsalad.wraith",
    "A haunting apparition, formed from the\nlost souls trapped within the Soul Sand Valley.\nTheir remnants guide travellers towards the\nGreat Fortress."
  )

  event.add("meatsalad", "material.meatsalad.adamantite", "Adamantite")
  event.add("meatsalad", "material.meatsalad.cobalt", "Cobalt")
  event.add("meatsalad", "material.meatsalad.palladium", "Palladium")
  event.add("meatsalad", "material.meatsalad.unobtainium", "Unobtainium")
  event.add("meatsalad", "material.meatsalad.vibranium", "Vibranium")

  //   event.add('meatsalad', 'name.meatsalad.ancient_remnant_1', 'Ancient Remnant+')
  //   event.add('meatsalad', 'name.meatsalad.ancient_remnant_2', 'Ancient Remnant++')
  //   event.add('meatsalad', 'name.meatsalad.ancient_remnant_3', 'Ancient Remnant+++')
  //   event.add('meatsalad', 'name.meatsalad.ender_guardian_1', 'Ender Guardian+')
  //   event.add('meatsalad', 'name.meatsalad.ender_guardian_2', 'Ender Guardian++')
  //   event.add('meatsalad', 'name.meatsalad.ender_guardian_3', 'Ender Guardian+++')
  //   event.add('meatsalad', 'name.meatsalad.ignis_1', 'Ignis+')
  //   event.add('meatsalad', 'name.meatsalad.ignis_2', 'Ignis++')
  //   event.add('meatsalad', 'name.meatsalad.ignis_3', 'Ignis+++')
  //   event.add('meatsalad', 'name.meatsalad.maledictus_1', 'Maledictus+')
  //   event.add('meatsalad', 'name.meatsalad.maledictus_2', 'Maledictus++')
  //   event.add('meatsalad', 'name.meatsalad.maledictus_3', 'Maledictus+++')
  //   event.add('meatsalad', 'name.meatsalad.netherite_monstrosity_1', 'Netherite Monstrosity+')
  //   event.add('meatsalad', 'name.meatsalad.netherite_monstrosity_2', 'Netherite Monstrosity++')
  //   event.add('meatsalad', 'name.meatsalad.netherite_monstrosity_3', 'Netherite Monstrosity+++')
  //   event.add('meatsalad', 'name.meatsalad.the_harbinger_1', 'The Harbinger+')
  //   event.add('meatsalad', 'name.meatsalad.the_harbinger_2', 'The Harbinger++')
  //   event.add('meatsalad', 'name.meatsalad.the_harbinger_3', 'The Harbinger+++')
  //   // Slurries
  //   global.mekStackAdditions.forEach(entry => {
  //     event.add('meatsalad', `slurry.kubejs.clean_${entry.material}`, global.getReadableText(`clean_${entry.material}_slurry`))
  //     event.add('meatsalad', `slurry.kubejs.dirty_${entry.material}`, global.getReadableText(`dirty_${entry.material}_slurry`))
  //   })

  // Mob Effects
  event.add("meatsalad", "effect.meatsalad.bowmaster_surge", "Bowmaster's Surge")
  event.add("meatsalad", "effect.meatsalad.bowmaster_surge.description", "Boosts speed and ranged abilities")
  //   event.add('meatsalad', 'effect.meatsalad.magic_forbiden', 'Magic Forbiden')
  //   event.add('meatsalad', 'effect.meatsalad.magic_forbiden.description', 'Disables magic')
  //   event.add('meatsalad', 'effect.meatsalad.chaos', 'Chaos Power')
  //   event.add('meatsalad', 'effect.meatsalad.chaos.description', 'Give negative effects on hit')
  //   event.add('meatsalad', 'effect.meatsalad.glimpse_of_god', 'Divine Grace: Glimpse')
  //   event.add('meatsalad', 'effect.meatsalad.glimpse_of_god.description', 'Just a glimpose of the divine magic of a god. Capable of damage immunity')
  //   event.add('meatsalad', 'effect.meatsalad.gaze_of_god', 'Divine Grace: Gaze')
  //   event.add('meatsalad', 'effect.meatsalad.gaze_of_god.description', 'Start to feel the divine magic of a god. Capable of damage immunity')
  //   event.add('meatsalad', 'effect.meatsalad.glare_of_god', 'Divine Grace: Glare')
  //   event.add('meatsalad', 'effect.meatsalad.glare_of_god.description', 'Encounter the divine magic of a god. Capable of damage immunity')
  //   event.add('meatsalad', 'effect.meatsalad.pardon_of_god_magic', 'God\'s License: Magic Immunity')
  //   event.add('meatsalad', 'effect.meatsalad.pardon_of_god_magic.description', 'Grants magic damage immunity via the divine magic of a god')
  //   event.add('meatsalad', 'effect.meatsalad.pardon_of_god_melee', 'God\'s License: Melee Immunity')
  //   event.add('meatsalad', 'effect.meatsalad.pardon_of_god_melee.description', 'Grants melee damage immunity via the divine magic of a god')
  //   event.add('meatsalad', 'effect.meatsalad.pardon_of_god_projectile', 'God\'s License: Projectile Immunity')
  //   event.add('meatsalad', 'effect.meatsalad.pardon_of_god_projectile.description', 'Grants projectile damage immunity via the divine magic of a god')

  // Advancements
  event.add("meatsalad", "advancements.meatsalad.enter_the_other.title", "Enter The Other")
})

// JEIEvents.information(event => {
//   event.addItem('meatsalad:lost_illusion', [
//     Text.of('Obtained by killing Level 3 Chaos Bosses'),
//     Text.of(' '),
//     Text.of('Usages:'),
//     Text.of('  Crafts/upgrades many items!'),
//     Text.of('  Adds a gem socket to affixed items (Max of 4)'),
//   ])
//   event.addItem('meatsalad:manifest_illusion', [
//     Text.of('Obtained by killing Herobrine'),
//     Text.of(' '),
//     Text.of('Usages:'),
//     Text.of('  Crafts/upgrades many items!'),
//     Text.of('  Adds a gem socket to affixed items (Max of 5)'),
//   ])
// })

ItemEvents.modifyTooltips((event) => {
  //   event.add('meatsalad:rebirth_essence', [
  //     Text.of('Right Click to reset your skill tree').gold(),
  //   ])

  event.add("meatsalad:sigil_of_greater_socketing", [Text.gold("Adds one socket to an item (up to 3)")])
  event.add("meatsalad:sigil_of_superior_socketing", [Text.darkPurple("Adds one socket to an item (up to 4)")])

  event.add("meatsalad:potential_essence", [Text.gold("Right Click to add 1 skill point")])

  // event.add("meatsalad:ascendant_essence", [Text.gold("Empowers items to ascend beyond their current tier")])
  // event.add("meatsalad:ascendant_tome", [Text.gold("Elevates an enchanted book to the next tier")])
  // event.add("meatsalad:ascendant_resonance", [Text.gold("Elevates magical ink to the next tier")])
  // event.add("meatsalad:ascendant_prism", [Text.gold("Elevates a gem to the next tier")])
  // event.add("meatsalad:ascendant_aetherstone", [Text.gold("Elevates a rarity material to the next tier")])
  // event.add("meatsalad:ascendant_scroll", [Text.gold("Elevates a spell to the next tier")])
  // event.add("meatsalad:sentient_processor", [Text.gold("Elevates a data model to become Self Aware")])

  // event.add("meatsalad:lyra_shifting_star", [Text.gold("Elevates a material to MAX grade")])
  // event.add("meatsalad:cygnus_shifting_star", [Text.gold("Elevates a material to Starcharged I")])
  // event.add("meatsalad:aquila_shifting_star", [Text.gold("Elevates a material to Starcharged II")])
  // event.add("meatsalad:orion_shifting_star", [Text.gold("Elevates a material to Starcharged III")])
  // event.add("meatsalad:draco_shifting_star", [Text.darkPurple("Elevates a material to Starcharged IV")])
  // event.add("meatsalad:phoenix_shifting_star", [Text.darkPurple("Elevates a material to Starcharged V")])

  // event.add("meatsalad:transcendent_essence", [Text.darkPurple("Empowers items to transcend their normal limit")])

  event.add("meatsalad:mystery_goo", [
    Text.darkPurple("No one knows what it is."),
    Text.darkPurple("Somehow, it knows what it needs to become."),
  ])
  event.add("meatsalad:heart_of_the_forgotten", [
    Text.darkPurple("Somewhere beneath all that was forgotten, a heart still beats."),
    Text.darkPurple("Its pulse gives form to treasures the world was meant to lose."),
  ])
  event.add("meatsalad:empowered_remnant", [
    Text.darkPurple("When the horde grows stranger, something endures among the fallen."),
    Text.darkPurple("That remnant awakens dormant minds, reshapes the firmament, and opens the final ascent."),
  ])
  event.add("meatsalad:uu_matter", [
    Text.darkPurple("The remnants of countless possibilities condensed into matter."),
    Text.darkPurple("Within it lies the potential to become anything."),
  ])
  event.add("meatsalad:nebula_dust", [
    Text.darkPurple("A faint residue of the End's vast cosmic expanse."),
    Text.darkPurple("Its hidden energy fuels powerful endgame crafts and upgrades."),
  ])
  event.add("meatsalad:dark_matter", [
    Text.darkPurple("The unseen foundation beneath the visible world."),
    Text.darkPurple("Its true nature remains beyond comprehension."),
  ])
  event.add("meatsalad:infused_dark_matter", [
    Text.darkPurple("What was once unseen has been awakened."),
    Text.darkPurple("Something greater now stirs within."),
  ])
  event.add("meatsalad:lost_illusion", [
    Text.darkPurple("Something remains where reality has forgotten."),
    Text.darkPurple("Its presence defies explanation."),
  ])
  event.add("meatsalad:manifest_illusion", [
    Text.darkPurple("An impossible truth given form."),
    Text.darkPurple("Reality bends around its existence."),
  ])
  event.add("meatsalad:sanguinite", [
    Text.darkPurple("A soul's last heartbeat, preserved against its will."),
    Text.darkPurple("It teaches dormant minds to yield more than they should."),
  ])
  event.add("meatsalad:luminite", [
    Text.darkPurple("Light drawn from a convergence that should never have opened."),
    Text.darkPurple("It lifts the ancient toward the heavens, and gives the firmament a will."),
  ])
  event.add("meatsalad:exodium", [
    Text.darkPurple("What remains after the final ascent, brought back from beyond."),
    Text.darkPurple("It magnifies the mighty, or kindles creation from nothing."),
  ])
  event.add("meatsalad:pearl_of_the_firmament", [
    Text.darkPurple("A distant heaven sealed inside a flawless shell."),
    Text.darkPurple("In its presence, even perfection is only a beginning."),
  ])
  event.add("meatsalad:sentient_processor", [
    Text.darkPurple("It teaches a model to think beyond the limits of its design."),
    Text.darkPurple("Feed it Sanguinite, and its predictions begin to exceed reality."),
  ])
  event.add("meatsalad:genesis_crystal", [
    Text.darkPurple("The power of creation, crystallized."),
    Text.darkPurple("Within lies the potential to reshape what has already been forged."),
  ])
  event.add("meatsalad:genesis_crystal_fragment", [
    Text.darkPurple("A fragment of creation's first moment."),
    Text.darkPurple("Even a piece holds the power to reshape the forged."),
  ])
  event.add("meatsalad:infinity_fabric", [
    Text.darkPurple("Woven from the threads of infinity itself."),
    Text.darkPurple("Even creation is possible within its grasp."),
  ])
  event.add("meatsalad:infinity_fiber", [
    Text.darkPurple("A single thread woven from infinity."),
    Text.darkPurple("It stretches beyond the boundaries of existence."),
  ])

  // event.add("meatsalad:fortis_stone", [Text.darkPurple("The embodiment of strength and unwavering resolve")])
  // event.add("meatsalad:fortis_fragment", [Text.darkPurple("A remnant of strength and unwavering resolve")])
  // event.add("meatsalad:aegiris_stone", [Text.darkPurple("The embodiment of protection and unwavering resolve")])
  // event.add("meatsalad:aegiris_fragment", [Text.darkPurple("A remnant of an unbreakable defense")])
  // event.add("meatsalad:sagittis_stone", [Text.darkPurple("The embodiment of instinct and perfect precision")])
  // event.add("meatsalad:sagittis_fragment", [Text.darkPurple("A remnant of instinct and perfect precision")])
  // event.add("meatsalad:arcanis_stone", [Text.darkPurple("The embodiment of knowledge and arcane power")])
  // event.add("meatsalad:arcanis_fragment", [Text.darkPurple("A remnant of ancient arcane power")])

  // event.add("meatsalad:cosmic_heart", [
  //   Text.darkPurple("The universe has a heartbeat."),
  //   Text.darkPurple("You hold it in your hands."),
  // ])

  // event.add("meatsalad:metallum_block", [
  //   Text.darkPurple("Countless metals, condensed into a single mass."),
  //   Text.darkPurple("The strength of ages lies within."),
  // ])
  // event.add("meatsalad:bestiary_heart", [
  //   Text.darkPurple("The essence of countless creatures, gathered into one."),
  //   Text.darkPurple("Every hunt leaves its mark."),
  // ])
  // event.add("meatsalad:all_seeing_eye", [
  //   Text.darkPurple("The eyes of countless places, united as one."),
  //   Text.darkPurple("It has witnessed forgotten ruins and distant realms."),
  // ])
  // event.add("meatsalad:ambrosia", [
  //   Text.darkPurple("The purest essence of nourishment."),
  //   Text.darkPurple("Every flavor and harvest, distilled into a single bite."),
  // ])
  // event.add("meatsalad:asgardandelion", [
  //   Text.darkPurple("A flower that remembers every garden."),
  //   Text.darkPurple("Its roots reach beyond the mortal world."),
  // ])

  // event.add("meatsalad:enigmatic_eye_dormant", [
  //   Text.darkPurple("An ancient power lies dormant within."),
  //   Text.darkPurple("Its gaze reaches beyond the boundaries of this world."),
  // ])
  // event.add("meatsalad:enigmatic_eye_dormant_1", [
  //   Text.darkPurple("The ancient gaze begins to stir."),
  //   Text.darkPurple("The path to awakening lies within reach."),
  // ])
  // event.add("meatsalad:enigmatic_eye", [
  //   Text.darkPurple("Its gaze pierces the veil between worlds."),
  //   Text.darkPurple("The path to the unknown has been revealed."),
  // ])
  // event.add("meatsalad:enigmatic_cube_inactive", [
  //   Text.darkPurple("Dormant, its purpose remains concealed."),
  //   Text.darkPurple("Only the essence of eternity can awaken it."),
  // ])
  // event.add("meatsalad:enigmatic_cube", [
  //   Text.darkPurple("Awakened, its secrets await."),
  //   Text.darkPurple("Shift + Right-Click to unveil its gift."),
  // ])
  event.add("meatsalad:zenith_stone", [
    Text.darkPurple("The absolute pinnacle of creation."),
    Text.darkPurple("Nothing lies beyond the zenith."),
  ])
  // event.add("meatsalad:tachyon", [
  //   Text.darkPurple("It does not create."),
  //   Text.darkPurple("It convinces reality that it already existed."),
  // ])
  // event.add("meatsalad:transcendent_tome", [Text.darkPurple("Elevates an enchanted book beyond its normal limit")])
  // event.add("meatsalad:transcendent_resonance", [Text.darkPurple("Elevates magical ink beyond its normal limit")])
  // event.add("meatsalad:transcendent_prism", [Text.darkPurple("Elevates a gem beyond its normal limit")])
  // event.add("meatsalad:transcendent_aetherstone", [
  //   Text.darkPurple("Elevates a rarity material beyond its normal limit"),
  // ])
  // event.add("meatsalad:transcendent_scroll", [Text.darkPurple("Elevates a spell beyond its normal limit")])
})

// ItemEvents.tooltip(event => {
//   const VOID = Text.of(' ')
//   const HOLD_SHIFT = Text.of('§5Hold §6Shift§5 to see details.')
//   const CURSED_ONES = [
//     Text.of('Only those who bear the Seven Curses').red(),
//     Text.of('hold power to obtain and use this item.').red(),
//   ]

//   let addTooltips = (text, tooltips) => {
//     for (let i = 0; i < tooltips.length; i++) {
//       text.add(i + 1, tooltips[i])
//     }
//   }

//   event.addAdvanced('meatsalad:cursed_ring', (item, advanced, text) => {
//     if (!event.shift) {
//       addTooltips(text, [
//         VOID,
//         Text.of('Once forged by antediluvian god, it beckons').darkPurple(),
//         Text.of('mortals and higher beings alike with promise').darkPurple(),
//         Text.of('of untold riches and immeasurable might...').darkPurple(),
//         Text.of('Be it arrogance or ignorance that leads them').darkPurple(),
//         Text.of("to believe they can harness ring's power,").darkPurple(),
//         Text.of('both are paid for in suffering the extent of').darkPurple(),
//         Text.of('which defies description.').darkPurple(),
//         VOID,
//         Text.of('Once worn, it becomes a part of you.').darkPurple(),
//         Text.of('With the power of god, you can unequip it.').gold(),
//         VOID,
//         HOLD_SHIFT,
//       ])
//     } else {
//       addTooltips(text, [
//         VOID,
//         Text.of('Seven curses will befall whoever bears it:').lightPurple(),
//         Text.of('- You receive double damage from §6ANY§5 source.').darkPurple(),
//         Text.of('- Neutral creatures are aggressive towards you.').darkPurple(),
//         Text.of('- Armor is §630%§5 less effective.').darkPurple(),
//         Text.of('- Monsters receive §650%§5 less damage from you.').darkPurple(),
//         Text.of('- When on fire, you burn forever.').darkPurple(),
//         Text.of('- Every death tears your soul apart.').darkPurple(),
//         Text.of('- Phantoms appear at night, even when well rested.').darkPurple(),
//         VOID,
//         Text.of('Seven blessings will reward those who withstand:').lightPurple(),
//         Text.of('- Base drop count of most ores (before fortune) is doubled.').darkPurple(),
//         Text.of('- Base drop count of most monster drops (before looting) is doubled.').darkPurple(),
//         Text.of('- §6+400%§5 §dExperience§5 dropped.').darkPurple(),
//         Text.of('- §6+200%§d Luck.').darkPurple(),
//         Text.of('- +1 Ring, Charm and Bracelet slot.').darkPurple(),
//         Text.of('- Unique drops from some creatures.').darkPurple(),
//         Text.of('- You can create and use unique relics.').darkPurple(),
//       ])
//     }
//   })

//   event.add('meatsalad:reset_skill_token', CURSED_ONES)
// })
