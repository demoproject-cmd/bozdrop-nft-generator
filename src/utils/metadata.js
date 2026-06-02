export function generateMetadata(id, config, attributes) {
  return {
    name: config.name + ' #' + id,
    description: config.description,
    image: config.baseUri
      ? config.baseUri + '/' + id + '.png'
      : 'images/' + id + '.png',
    attributes: attributes.map(a => ({
      trait_type: a.category,
      value: a.value,
    })),
  }
}
