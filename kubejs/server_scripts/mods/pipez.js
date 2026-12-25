ServerEvents.recipes(event => {
  replaceShaped(event, [
    ' I ',
    ' FI',
    'I  '
  ], {
    I: '#c:ingots/iron',
    F: 'minecraft:flint'
  }, Item.of('pipez:wrench'))
})
