/*
AModels.createPredicateModel(
    "meatsalad:diamond_sword",
    stack => global.isSpecificSG(stack, "sword", "sword_blade{diamond}")
)

AModels.createPredicateModel(
    "meatsalad:void_guardian_gem",
    stack => global.isApothGem(stack, "meatsalad:boss/void_guardian") || global.containsApothGem(stack, "meatsalad:boss/void_guardian")
)

AStages.addRestrictionForPredicate("meatsalad/diamond_sword", "stage_item", "meatsalad:diamond_sword")
    .setCanBeStoredInInventory(true)
    .setCanBeStoredInContainers(true)
    .setCanPickedUp(true)

AStages.addRestrictionForPredicate("meatsalad/void_guardian_gem", "stage_item", "meatsalad:void_guardian_gem")
    .setCanBeStoredInInventory(true)
    .setCanBeStoredInContainers(true)
    .setCanPickedUp(true)
*/
