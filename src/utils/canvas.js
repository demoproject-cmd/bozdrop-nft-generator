export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = url
  })
}

export async function compositeLayers(layerUrls) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  const ctx = canvas.getContext('2d')

  for (const url of layerUrls) {
    const img = await loadImage(url)
    ctx.drawImage(img, 0, 0, 1024, 1024)
  }

  return new Promise(resolve => {
    canvas.toBlob(resolve, 'image/png')
  })
}
