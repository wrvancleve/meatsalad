// ServerEvents.recipes((event) => {
//   const elevateStarchargedLevel = (baseItemId, inputLevel, outputLevel, isTranscending) => {
//     let baseItemName = baseItemId.split(":")[1]
//     for (let i = 1; i <= 5; i++) {
//       elevate(
//         event,
//         `${baseItemId}[silentgear:grade="MAX",silentgear:starcharged_level=${inputLevel},enchantment_glint_override=true]`,
//         i,
//         `${baseItemId}[silentgear:grade="MAX",silentgear:starcharged_level=${outputLevel},enchantment_glint_override=true]`,
//         i,
//         isTranscending,
//         `${i}_starcharged_${outputLevel}_${baseItemName}_from_starcharged_${inputLevel}`
//       )
//     }
//   }
//   const zenithStarcharge = (baseItemId) => {
//     let baseItemName = baseItemId.split(":")[1]
//     zenith(
//       event,
//       baseItemId,
//       `${baseItemId}[silentgear:grade="MAX",silentgear:starcharged_level=5,enchantment_glint_override=true]`,
//       `starcharged_5_${baseItemName}_from_${baseItemName}`
//     )
//   }

//   const materials = ["minecraft:iron_ingot", "minecraft:diamond"]
//   for (let material of materials) {
//     elevateStarchargedLevel(material, 1, 2, false)
//     elevateStarchargedLevel(material, 2, 3, false)
//     elevateStarchargedLevel(material, 3, 4, true)
//     elevateStarchargedLevel(material, 4, 5, true)
//     zenithStarcharge(material)
//   }
// })
