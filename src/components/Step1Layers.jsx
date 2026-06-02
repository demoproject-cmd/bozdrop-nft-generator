import { useState, useRef } from 'react'

export default function Step1Layers({ categories, setCategories, onNext }) {
  const [newCatName, setNewCatName] = useState('')
  const [expandedCat, setExpandedCat] = useState(null)
  const fileInputRef = useRef({})

  const totalCombos = categories.reduce(
    (acc, cat) => acc * Math.max(cat.traits.length, 1), 1
  )

  const addCategory = () => {
    if (!newCatName.trim()) return
    const newCat = {
      id: 'cat_' + Date.now(),
      name: newCatName.trim(),
      traits: [],
    }
    setCategories([...categories, newCat])
    setNewCatName('')
    setExpandedCat(newCat.id)
  }

  const removeCategory = (catId) => {
    setCategories(categories.filter(c => c.id !== catId))
    if (expandedCat === catId) setExpandedCat(null)
  }

  const moveCategory = (catId, dir) => {
    const idx = categories.findIndex(c => c.id === catId)
    const newIdx = idx + dir
    if (newIdx < 0 || newIdx >= categories.length) return
    const newCats = [...categories]
    const temp = newCats[idx]
    newCats[idx] = newCats[newIdx]
    newCats[newIdx] = temp
    setCategories(newCats)
  }

  const handleUpload = (catId, files) => {
    const newTraits = Array.from(files).map(f => ({
      id: 'tr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: f.name.replace(/\.[^.]+$/, ''),
      url: URL.createObjectURL(f),
      weight: 1,
    }))
    setCategories(categories.map(c =>
      c.id === catId ? { ...c, traits: [...c.traits, ...newTraits] } : c
    ))
  }

  const updateTrait = (catId, traitId, updates) => {
    setCategories(categories.map(c =>
      c.id === catId ? {
        ...c,
        traits: c.traits.map(t => t.id === traitId ? { ...t, ...updates } : t)
      } : c
    ))
  }

  const removeTrait = (catId, traitId) => {
    setCategories(categories.map(c =>
      c.id === catId ? { ...c, traits: c.traits.filter(t => t.id !== traitId) } : c
    ))
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-1">Upload Layers</h2>
      <p className="text-sm text-gray-400 mb-6">
        Create trait categories and upload images. Top layer = front.
      </p>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newCatName}
          onChange={e => setNewCatName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addCategory()}
          placeholder="Category name (e.g. Background)"
          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
        />
        <button
          onClick={addCategory}
          className="px-4 py-2 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors"
        >
          + Add
        </button>
      </div>

      <div className="space-y-3">
        {categories.length === 0 && (
          <div className="text-center py-12 text-gray-300 text-sm">
            No categories yet. Add your first trait category above.
          </div>
        )}
        {categories.map((cat, idx) => (
          <div key={cat.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <div
              className="flex items-center gap-3 px-4 py-3 bg-gray-50 cursor-pointer select-none"
              onClick={() => setExpandedCat(expandedCat === cat.id ? null : cat.id)}
            >
              <span className="text-gray-300 text-xs w-4">{idx + 1}</span>
              <span className="font-medium text-sm flex-1">{cat.name}</span>
              <span className="text-xs text-gray-400">{cat.traits.length} traits</span>
              <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                <button onClick={() => moveCategory(cat.id, -1)} disabled={idx === 0}
                  className="text-xs text-gray-400 hover:text-black disabled:text-gray-200 p-1">↑</button>
                <button onClick={() => moveCategory(cat.id, 1)} disabled={idx === categories.length - 1}
                  className="text-xs text-gray-400 hover:text-black disabled:text-gray-200 p-1">↓</button>
                <button onClick={() => removeCategory(cat.id)}
                  className="text-xs text-gray-400 hover:text-red-500 p-1">✕</button>
              </div>
            </div>

            {expandedCat === cat.id && (
              <div className="p-4">
                <div
                  className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center cursor-pointer hover:border-gray-400 transition-colors mb-3"
                  onClick={() => fileInputRef.current[cat.id] && fileInputRef.current[cat.id].click()}
                >
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    ref={el => { fileInputRef.current[cat.id] = el }}
                    onChange={e => { handleUpload(cat.id, e.target.files); e.target.value = '' }}
                  />
                  <p className="text-xs text-gray-400">Click to upload trait images (PNG, JPG)</p>
                </div>

                {cat.traits.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {cat.traits.map(trait => (
                      <div key={trait.id} className="group relative border border-gray-100 rounded-lg overflow-hidden">
                        <div className="aspect-square bg-gray-50">
                          <img src={trait.url} alt={trait.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-2">
                          <input
                            type="text"
                            value={trait.name}
                            onChange={e => updateTrait(cat.id, trait.id, { name: e.target.value })}
                            className="w-full text-xs px-2 py-1 border border-gray-200 rounded focus:outline-none focus:border-gray-400"
                          />
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-[10px] text-gray-400">Weight:</span>
                            <input
                              type="number"
                              min="1"
                              max="100"
                              value={trait.weight}
                              onChange={e => updateTrait(cat.id, trait.id, { weight: parseInt(e.target.value) || 1 })}
                              className="w-12 text-[10px] px-1 py-0.5 border border-gray-200 rounded focus:outline-none focus:border-gray-400"
                            />
                          </div>
                        </div>
                        <button
                          onClick={() => removeTrait(cat.id, trait.id)}
                          className="absolute top-1 right-1 w-5 h-5 bg-black/60 text-white rounded-full text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >✕</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {categories.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs text-gray-500">
          Total possible unique combinations:{' '}
          <span className="font-medium text-black">{totalCombos.toLocaleString()}</span>
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={!categories.length || !categories.every(c => c.traits.length > 0)}
          className="px-6 py-2.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>
    </div>
  )
}
