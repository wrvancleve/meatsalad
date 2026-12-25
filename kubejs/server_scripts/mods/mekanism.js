ServerEvents.recipes((event) => {
  replaceShaped(
    event,
    ["UAU", "SDS", "UAU"],
    {
      U: "#c:ingots/refined_obsidian",
      A: "#mekanism:alloys/atomic",
      S: "mekanism:steel_casing",
      D: "mekanism:electrolytic_core",
    },
    Item.of("mekanismgenerators:gas_burning_generator"),
    "generator/gas_burning"
  )
  replaceShaped(
    event,
    ["SAS", "CAC", "SAS"],
    {
      S: "#c:ingots/steel",
      A: "#mekanism:alloys/reinforced",
      C: "#c:circuits/elite",
    },
    Item.of("mekanismgenerators:rotational_complex")
  )
  replaceShaped(
    event,
    [" T ", "TCT", " T "],
    {
      T: "mekanismgenerators:turbine_casing",
      C: "#c:circuits/elite",
    },
    Item.of("mekanismgenerators:turbine_valve", 2),
    "turbine/valve"
  )
  replaceShaped(
    event,
    [" F ", "FCF", " F "],
    {
      F: "mekanismgenerators:fission_reactor_casing",
      C: "#c:circuits/ultimate",
    },
    Item.of("mekanismgenerators:fission_reactor_port", 2),
    "fission_reactor/port"
  )
  replaceShaped(
    event,
    ["LCL", "SLS", "SLS"],
    {
      L: "#c:ingots/lead",
      C: "#c:circuits/ultimate",
      S: "#c:ingots/steel",
    },
    Item.of("mekanismgenerators:control_rod_assembly"),
    "fission_reactor/control_rod_assembly"
  )

  replaceShaped(
    event,
    ["HUH", "HNH", "ICI"],
    {
      H: "mekanism:hdpe_sheet",
      U: "#c:circuits/ultimate",
      N: "minecraft:netherite_helmet",
      I: "meatsalad:infinity_fabric",
      C: "mekanism:basic_induction_cell",
    },
    Item.of("mekanism:mekasuit_helmet")
  )
  replaceShaped(
    event,
    ["HUH", "HNH", "ICI"],
    {
      H: "mekanism:hdpe_sheet",
      U: "#c:circuits/ultimate",
      N: "minecraft:netherite_chestplate",
      I: "meatsalad:infinity_fabric",
      C: "mekanism:basic_induction_cell",
    },
    Item.of("mekanism:mekasuit_bodyarmor")
  )
  replaceShaped(
    event,
    ["HUH", "HNH", "ICI"],
    {
      H: "mekanism:hdpe_sheet",
      U: "#c:circuits/ultimate",
      N: "minecraft:netherite_leggings",
      I: "meatsalad:infinity_fabric",
      C: "mekanism:basic_induction_cell",
    },
    Item.of("mekanism:mekasuit_pants")
  )
  replaceShaped(
    event,
    ["HUH", "HNH", "ICI"],
    {
      H: "mekanism:hdpe_sheet",
      U: "#c:circuits/ultimate",
      N: "minecraft:netherite_boots",
      I: "meatsalad:infinity_fabric",
      C: "mekanism:basic_induction_cell",
    },
    Item.of("mekanism:mekasuit_boots")
  )
})
