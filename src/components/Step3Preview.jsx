import { useState, useCallback } from 'react'
import { compositeLayers } from '../utils/canvas'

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

export default function Step3Preview({ categories, config, onNext, onBack }) {
  const [previewImg, setPreviewImg] = useState(null)
  const [previewAttrs, setPreviewAttrs] = useState([])

  const generatePreview = useCallback(async () => {
    const { selectedUrls, attributes } = selectTraits(categories)
    const blob = await compositeLayers(selectedUrls)
    const url = URL.createObjectURL(blob)
    setPreviewImg(url)
    setPreviewAttrs(attributes)
  }, [categories])

  return (
    <div>
      <h2 className="text-lg font-semibold mb-1">Preview</h2>
      <p className="text-sm text-gray-400 mb-6">See a random combination before generating the full collection.</p>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0">
          <div className="w-64 h-64 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
            {previewImg ? (
              <img src={previewImg} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">
                Click generate
              </div>
            )}
          </div>
          <button
            onClick={generatePreview}
            className="mt-3 w-full px-4 py-2 bg-gray-100 text-sm rounded-lg hover:bg-gray-200 transition-colors"
          >
            ↻ Random Preview
          </button>
        </div>

        <div className="flex-1">
          <h3 className="text-xs text-gray-500 mb-3 uppercase tracking-wide">Traits</h3>
          {previewAttrs.length > 0 ? (
            <div className="space-y-2">
              {previewAttrs.map((a, i) => (
                <div key={i} className="flex justify-between items-center py-1.5 border-b border-gray-50">
                  <span className="text-xs text-gray-400">{a.category}</span>
                  <span className="text-sm font-medium">{a.value}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-300">Generate a preview to see traits.</p>
          )}
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-400">
              Collection:{' '}
              <span className="text-black font-medium">{config.name}</span>{' '}
              ({config.size} items)
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-3 justify-between">
        <button onClick={onBack}
          className="px-6 py-2.5 border border-gray-200 text-sm rounded-lg hover:bg-gray-50 transition-colors">
          ← Back
        </button>
        <button onClick={onNext}
          className="px-6 py-2.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
          Generate Collection →
        </button>
      </div>
    </div>
  )
}
