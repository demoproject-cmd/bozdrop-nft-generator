export default function Header() {
  return (
    <header className="border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">BOZDROP</h1>
          <p className="text-sm text-gray-400 mt-0.5">NFT Generator</p>
        </div>
        <div className="text-xs text-gray-300">v1.0</div>
      </div>
    </header>
  )
}
