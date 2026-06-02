export default function Step2Config({ config, setConfig, onNext, onBack }) {
  const update = (key, value) => setConfig({ ...config, [key]: value })

  return (
    <div>
      <h2 className="text-lg font-semibold mb-1">Configure Collection</h2>
      <p className="text-sm text-gray-400 mb-6">Set collection details and metadata.</p>

      <div className="space-y-4 max-w-lg">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Collection Name</label>
          <input
            type="text"
            value={config.name}
            onChange={e => update('name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Description</label>
          <textarea
            value={config.description}
            onChange={e => update('description', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400 resize-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Size (count)</label>
            <input
              type="number"
              min={1}
              max={10000}
              value={config.size}
              onChange={e => update('size', parseInt(e.target.value) || 1)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Symbol</label>
            <input
              type="text"
              value={config.symbol}
              onChange={e => update('symbol', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Base URI (IPFS / hosting)</label>
          <input
            type="text"
            value={config.baseUri}
            onChange={e => update('baseUri', e.target.value)}
            placeholder="ipfs://Qm..."
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
          />
        </div>
      </div>

      <div className="mt-8 flex gap-3 justify-between">
        <button onClick={onBack}
          className="px-6 py-2.5 border border-gray-200 text-sm rounded-lg hover:bg-gray-50 transition-colors">
          ← Back
        </button>
        <button onClick={onNext}
          className="px-6 py-2.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
          Next →
        </button>
      </div>
    </div>
  )
}
