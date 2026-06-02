import { useState } from 'react'
import Header from './components/Header'
import Step1Layers from './components/Step1Layers'
import Step2Config from './components/Step2Config'
import Step3Preview from './components/Step3Preview'
import Step4Generate from './components/Step4Generate'

const STEPS = ['Upload Layers', 'Configure', 'Preview', 'Generate']

function StepButton({ label, index, current, visited, onClick }) {
  const cls =
    index === current
      ? 'px-3 py-1.5 text-xs rounded-full whitespace-nowrap bg-black text-white'
      : visited
      ? 'px-3 py-1.5 text-xs rounded-full whitespace-nowrap bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer'
      : 'px-3 py-1.5 text-xs rounded-full whitespace-nowrap text-gray-300 cursor-default'
  return (
    <button className={cls} onClick={visited ? onClick : undefined}>
      {index + 1}. {label}
    </button>
  )
}

export default function App() {
  const [step, setStep] = useState(0)
  const [categories, setCategories] = useState([])
  const [config, setConfig] = useState({
    name: 'Bozdrop',
    description: 'Bozdrop Collection — Unique digital art by BOZ',
    size: 100,
    symbol: 'BZD',
    baseUri: '',
  })
  const [generatedNFTs, setGeneratedNFTs] = useState([])

  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      <div className="border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-3 flex gap-1 overflow-x-auto">
          {STEPS.map((s, i) => (
            <StepButton
              key={s}
              label={s}
              index={i}
              current={step}
              visited={i < step}
              onClick={() => setStep(i)}
            />
          ))}
        </div>
      </div>
      <main className="max-w-4xl mx-auto px-6 py-8">
        {step === 0 && (
          <Step1Layers
            categories={categories}
            setCategories={setCategories}
            onNext={() => {
              if (categories.length > 0 && categories.every(c => c.traits.length > 0)) setStep(1)
            }}
          />
        )}
        {step === 1 && (
          <Step2Config
            config={config}
            setConfig={setConfig}
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
          />
        )}
        {step === 2 && (
          <Step3Preview
            categories={categories}
            config={config}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <Step4Generate
            categories={categories}
            config={config}
            generatedNFTs={generatedNFTs}
            setGeneratedNFTs={setGeneratedNFTs}
            onBack={() => setStep(2)}
          />
        )}
      </main>
    </div>
  )
}
