import { useState } from 'react'
import { compositeLayers } from '../utils/canvas'
import { generateMetadata } from '../utils/metadata'
import JSZip from 'jszip'

function selectTraits(categories) {
  const selectedUrls = []
  const attributes = []
  for (const cat of categories) {
    const totalWeight = cat.traits.reduce((sum, t) => sum + t.weight, 0)
    let rand = Math.random() * totalWeight
    let chosen = cat.traits[0]
    for (const trait of cat.traits) {
      rand -= trait.weight
      if (rand <= 0) { chosen = trait; break }
    }
    selectedUrls.push(chosen.url)
    attributes.push({ category: cat.name, value: chosen.name })
  }
  return { selectedUrls, attributes }
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default function Step4Generate({ categories, config, generatedNFTs, setGeneratedNFTs, onBack }) {
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [downloadReady, setDownloadReady] = useState(false)

  const generate = async () => {
    setGenerating(true)
    setProgress(0)
    const nfts = []

    for (let i = 0; i < config.size; i++) {
      const { selectedUrls, attributes } = selectTraits(categories)
      const blob = await compositeLayers(selectedUrls)

      nfts.push({ id: i + 1, blob, attributes })
      setProgress(Math.round(((i + 1) / config.size) * 100))
    }

    setGeneratedNFTs(nfts)
    setGenerating(false)
    setDownloadReady(true)
  }

  const downloadZip = async () => {
    const zip = new JSZip()
    const imgFolder = zip.folder('images')
    const metaFolder = zip.folder('metadata')

    for (const nft of generatedNFTs) {
      imgFolder.file(nft.id + '.png', nft.blob)
      const metadata = generateMetadata(nft.id, config, nft.attributes)
      metaFolder.file(nft.id + '.json', JSON.stringify(metadata, null, 2))
    }

    const content = await zip.generateAsync({ type: 'blob' })
    const slug = config.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    downloadBlob(content, slug + '-collection.zip')
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-1">Generate & Download</h2>
      <p className="text-sm text-gray-400 mb-6">
        Generate {config.size} unique NFTs with metadata.
      </p>

      {!generating && !downloadReady && (
        <button onClick={generate}
          className="px-6 py-3 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
          ▶ Generate {config.size} NFTs
        </button>
      )}

      {generating && (
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Generating...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-black rounded-full transition-all duration-200"
              style={{ width: progress + '%' }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2">
            {Math.round(progress * config.size / 100)} / {config.size}
          </p>
        </div>
      )}

      {downloadReady && (
        <div>
          <div className="p-4 bg-gray-50 rounded-lg mb-4">
            <p className="text-sm">
              ✅ Generated <span className="font-medium">{generatedNFTs.length}</span> NFTs
            </p>
          </div>
          <button onClick={downloadZip}
            className="px-6 py-3 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
            ↓ Download ZIP
          </button>
          <p className="text-xs text-gray-400 mt-2">
            Contains /images (PNG) + /metadata (ERC-721 JSON)
          </p>
        </div>
      )}

      <div className="mt-8 flex gap-3 justify-between">
        <button onClick={onBack}
          className="px-6 py-2.5 border border-gray-200 text-sm rounded-lg hover:bg-gray-50 transition-colors">
          ← Back
        </button>
        {downloadReady && (
          <button onClick={generate}
            className="px-6 py-2.5 border border-gray-200 text-sm rounded-lg hover:bg-gray-50 transition-colors">
            ↻ Regenerate
          </button>
        )}
      </div>
    </div>
  )
}
