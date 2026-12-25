//priority: 400

const hideItems = (event, ids) => {
  ids.forEach((id) => {
    event.remove(id)
  })
}
