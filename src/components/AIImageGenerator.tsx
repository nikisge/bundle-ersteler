'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types';
import { categoryLabels } from '@/data/demo-products';
import {
  X,
  Sparkles,
  Image as ImageIcon,
  Wand2,
  Check,
  Loader2,
  Download,
  RefreshCw,
  Layers,
  Palette,
  Layout,
} from 'lucide-react';

interface AIImageGeneratorProps {
  products: Product[];
  onClose: () => void;
  onGenerate: (imageUrl: string) => void;
}

type GenerationStep = 'analyzing' | 'arranging' | 'enhancing' | 'finalizing' | 'done';

const steps: { id: GenerationStep; label: string; icon: React.ReactNode }[] = [
  { id: 'analyzing', label: 'Produkte analysieren', icon: <Layers className="w-4 h-4" /> },
  { id: 'arranging', label: 'Layout erstellen', icon: <Layout className="w-4 h-4" /> },
  { id: 'enhancing', label: 'Bilder optimieren', icon: <Palette className="w-4 h-4" /> },
  { id: 'finalizing', label: 'Bundle-Bild erstellen', icon: <Wand2 className="w-4 h-4" /> },
];

export default function AIImageGenerator({
  products,
  onClose,
  onGenerate,
}: AIImageGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState<GenerationStep | null>(null);
  const [completedSteps, setCompletedSteps] = useState<GenerationStep[]>([]);
  const [selectedStyle, setSelectedStyle] = useState('professional');
  const [selectedLayout, setSelectedLayout] = useState('grid');

  const styles = [
    { id: 'professional', label: 'Professionell', desc: 'Weißer Hintergrund, clean' },
    { id: 'lifestyle', label: 'Lifestyle', desc: 'Auto-Interior Szene' },
    { id: 'technical', label: 'Technisch', desc: 'Explosionszeichnung' },
  ];

  const layouts = [
    { id: 'grid', label: 'Raster' },
    { id: 'diagonal', label: 'Diagonal' },
    { id: 'stacked', label: 'Gestapelt' },
    { id: 'circular', label: 'Kreisförmig' },
  ];

  const startGeneration = () => {
    setIsGenerating(true);
    setCompletedSteps([]);

    const stepOrder: GenerationStep[] = ['analyzing', 'arranging', 'enhancing', 'finalizing', 'done'];
    let stepIndex = 0;

    const interval = setInterval(() => {
      if (stepIndex < stepOrder.length - 1) {
        setCurrentStep(stepOrder[stepIndex]);
        if (stepIndex > 0) {
          setCompletedSteps((prev) => [...prev, stepOrder[stepIndex - 1]]);
        }
        stepIndex++;
      } else {
        setCompletedSteps((prev) => [...prev, 'finalizing']);
        setCurrentStep('done');
        setIsGenerating(false);
        clearInterval(interval);
      }
    }, 1200);
  };

  const handleUseImage = () => {
    onGenerate('/generated/bundle-image.jpg');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">KI Bildgenerierung</h2>
              <p className="text-sm text-slate-500">
                Bundle-Bild automatisch erstellen
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-2 gap-8">
            {/* Left: Options */}
            <div className="space-y-6">
              {/* Selected Products */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-3">
                  Ausgewählte Produkte ({products.length})
                </h3>
                <div className="space-y-2">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl"
                    >
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-slate-200">
                        <ImageIcon className="w-4 h-4 text-slate-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {categoryLabels[product.category]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Style Selection */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-3">
                  Bildstil wählen
                </h3>
                <div className="space-y-2">
                  {styles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        selectedStyle === style.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <p className="font-medium text-slate-900">{style.label}</p>
                      <p className="text-xs text-slate-500">{style.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Layout Selection */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-3">Layout</h3>
                <div className="grid grid-cols-4 gap-2">
                  {layouts.map((layout) => (
                    <button
                      key={layout.id}
                      onClick={() => setSelectedLayout(layout.id)}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${
                        selectedLayout === layout.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <p className="text-xs font-medium text-slate-700">{layout.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Preview & Generation */}
            <div>
              {/* Preview Area */}
              <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl border-2 border-dashed border-slate-300 flex items-center justify-center mb-6 overflow-hidden relative">
                {currentStep === 'done' ? (
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="w-10 h-10 text-green-400" />
                      </div>
                      <p className="text-white font-semibold text-lg mb-2">
                        Bild erstellt!
                      </p>
                      <p className="text-slate-400 text-sm">
                        {products.length} Produkte kombiniert
                      </p>
                    </div>
                  </div>
                ) : isGenerating ? (
                  <div className="text-center p-8">
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                    <p className="text-slate-600 font-medium">KI generiert Bild...</p>
                  </div>
                ) : (
                  <div className="text-center p-8">
                    <Wand2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500 text-sm">
                      Klicken Sie auf &quot;Generieren&quot; um das Bundle-Bild zu erstellen
                    </p>
                  </div>
                )}
              </div>

              {/* Generation Progress */}
              {(isGenerating || currentStep === 'done') && (
                <div className="mb-6">
                  <div className="space-y-2">
                    {steps.map((step) => {
                      const isCompleted = completedSteps.includes(step.id);
                      const isCurrent = currentStep === step.id;
                      return (
                        <div
                          key={step.id}
                          className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                            isCompleted
                              ? 'bg-green-50'
                              : isCurrent
                              ? 'bg-blue-50'
                              : 'bg-slate-50'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              isCompleted
                                ? 'bg-green-500 text-white'
                                : isCurrent
                                ? 'bg-blue-500 text-white'
                                : 'bg-slate-200 text-slate-400'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="w-4 h-4" />
                            ) : isCurrent ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              step.icon
                            )}
                          </div>
                          <span
                            className={`text-sm font-medium ${
                              isCompleted
                                ? 'text-green-700'
                                : isCurrent
                                ? 'text-blue-700'
                                : 'text-slate-400'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                {currentStep === 'done' ? (
                  <>
                    <button
                      onClick={startGeneration}
                      className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Neu generieren
                    </button>
                    <button
                      onClick={handleUseImage}
                      className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Bild verwenden
                    </button>
                  </>
                ) : (
                  <button
                    onClick={startGeneration}
                    disabled={isGenerating}
                    className="w-full py-4 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 disabled:opacity-50 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Generiere...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Bundle-Bild generieren
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
