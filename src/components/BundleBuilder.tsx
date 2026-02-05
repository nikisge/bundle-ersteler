'use client';

import { useState } from 'react';
import { Product, Bundle } from '@/types';
import { demoProducts, categoryLabels, categoryColors } from '@/data/demo-products';
import ProductCard from './ProductCard';
import AIImageGenerator from './AIImageGenerator';
import {
  Search,
  Filter,
  Package,
  Sparkles,
  ArrowRight,
  Trash2,
  Save,
  Image as ImageIcon,
  Calculator,
  Percent,
} from 'lucide-react';

interface BundleBuilderProps {
  onBundleCreate?: (bundle: Bundle) => void;
}

export default function BundleBuilder({ onBundleCreate }: BundleBuilderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [bundleProducts, setBundleProducts] = useState<Product[]>([]);
  const [bundleName, setBundleName] = useState('');
  const [discount, setDiscount] = useState(10);
  const [showAIGenerator, setShowAIGenerator] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const filteredProducts = demoProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToBundle = (product: Product) => {
    if (!bundleProducts.find((p) => p.id === product.id)) {
      setBundleProducts([...bundleProducts, product]);
    }
  };

  const removeFromBundle = (productId: string) => {
    setBundleProducts(bundleProducts.filter((p) => p.id !== productId));
    setGeneratedImage(null);
  };

  const clearBundle = () => {
    setBundleProducts([]);
    setBundleName('');
    setGeneratedImage(null);
  };

  const totalPrice = bundleProducts.reduce((sum, p) => sum + p.price, 0);
  const bundlePrice = totalPrice * (1 - discount / 100);

  const handleGenerateImage = () => {
    setShowAIGenerator(true);
  };

  const handleImageGenerated = (imageUrl: string) => {
    setGeneratedImage(imageUrl);
    setShowAIGenerator(false);
  };

  const categories = [
    { id: 'all', label: 'Alle' },
    { id: 'radio', label: 'Radios' },
    { id: 'blende', label: 'Blenden' },
    { id: 'kabel', label: 'Kabel' },
    { id: 'lautsprecher', label: 'Lautsprecher' },
  ];

  return (
    <div className="flex gap-6 h-[calc(100vh-180px)]">
      {/* Product Selection */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Search and Filter */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Produkte suchen..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBundle={addToBundle}
              isInBundle={bundleProducts.some((p) => p.id === product.id)}
            />
          ))}
        </div>
      </div>

      {/* Bundle Preview */}
      <div className="w-[420px] flex flex-col">
        <div className="bg-white rounded-2xl border border-slate-200 flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Bundle erstellen</h3>
                  <p className="text-xs text-slate-500">
                    {bundleProducts.length} Produkte ausgewählt
                  </p>
                </div>
              </div>
              {bundleProducts.length > 0 && (
                <button
                  onClick={clearBundle}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              )}
            </div>

            <input
              type="text"
              placeholder="Bundle-Name eingeben..."
              value={bundleName}
              onChange={(e) => setBundleName(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Bundle Products */}
          <div className="flex-1 overflow-y-auto p-4">
            {bundleProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                  <Package className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-slate-500 text-sm mb-2">
                  Noch keine Produkte im Bundle
                </p>
                <p className="text-slate-400 text-xs">
                  Klicken Sie auf &quot;Hinzufügen&quot; um Produkte auszuwählen
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {bundleProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl group"
                  >
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-slate-200">
                      <ImageIcon className="w-5 h-5 text-slate-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span
                        className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium ${
                          categoryColors[product.category]
                        }`}
                      >
                        {categoryLabels[product.category]}
                      </span>
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {product.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">
                        {product.price.toFixed(2)} €
                      </p>
                      <button
                        onClick={() => removeFromBundle(product.id)}
                        className="text-xs text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Entfernen
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Image Preview */}
          {bundleProducts.length >= 2 && (
            <div className="px-4 pb-4">
              <div className="bg-gradient-to-br from-violet-50 to-blue-50 rounded-xl p-4 border border-violet-100">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-violet-600" />
                  <span className="text-sm font-semibold text-violet-900">
                    KI Bundle-Bild
                  </span>
                </div>
                {generatedImage ? (
                  <div className="relative aspect-video bg-white rounded-lg overflow-hidden border border-violet-200 mb-3">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-50">
                      <div className="text-center">
                        <ImageIcon className="w-12 h-12 text-green-500 mx-auto mb-2" />
                        <p className="text-sm font-medium text-slate-700">
                          Bild generiert!
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-video bg-white/50 rounded-lg border-2 border-dashed border-violet-200 flex items-center justify-center mb-3">
                    <div className="text-center p-4">
                      <ImageIcon className="w-8 h-8 text-violet-300 mx-auto mb-2" />
                      <p className="text-xs text-violet-600">
                        KI kombiniert Ihre Produktbilder
                      </p>
                    </div>
                  </div>
                )}
                <button
                  onClick={handleGenerateImage}
                  className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white font-medium rounded-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  {generatedImage ? 'Neu generieren' : 'Bundle-Bild generieren'}
                </button>
              </div>
            </div>
          )}

          {/* Pricing */}
          {bundleProducts.length > 0 && (
            <div className="p-4 border-t border-slate-200 bg-slate-50">
              {/* Discount Slider */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Percent className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">Rabatt</span>
                  </div>
                  <span className="text-sm font-bold text-orange-600">{discount}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
              </div>

              {/* Price Summary */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Einzelpreise gesamt</span>
                  <span className="text-slate-500 line-through">
                    {totalPrice.toFixed(2)} €
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Ersparnis</span>
                  <span className="text-green-600 font-medium">
                    -{(totalPrice - bundlePrice).toFixed(2)} €
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-semibold text-slate-900">Bundle-Preis</span>
                  <span className="text-xl font-bold text-slate-900">
                    {bundlePrice.toFixed(2)} €
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button className="flex-1 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-sm">
                  <Save className="w-4 h-4" />
                  Speichern
                </button>
                <button className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-sm">
                  Zu eBay
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Generator Modal */}
      {showAIGenerator && (
        <AIImageGenerator
          products={bundleProducts}
          onClose={() => setShowAIGenerator(false)}
          onGenerate={handleImageGenerated}
        />
      )}
    </div>
  );
}
