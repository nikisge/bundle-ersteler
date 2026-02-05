'use client';

import { useState } from 'react';
import { demoProducts, categoryLabels, categoryColors } from '@/data/demo-products';
import { Product } from '@/types';
import {
  Search,
  Filter,
  Grid,
  List,
  MoreVertical,
  Edit2,
  Trash2,
  Copy,
  Image as ImageIcon,
  Package,
  Plus,
} from 'lucide-react';

export default function ProductList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProducts = demoProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', label: 'Alle', count: demoProducts.length },
    { id: 'radio', label: 'Radios', count: demoProducts.filter((p) => p.category === 'radio').length },
    { id: 'blende', label: 'Blenden', count: demoProducts.filter((p) => p.category === 'blende').length },
    { id: 'kabel', label: 'Kabel', count: demoProducts.filter((p) => p.category === 'kabel').length },
    { id: 'lautsprecher', label: 'Lautsprecher', count: demoProducts.filter((p) => p.category === 'lautsprecher').length },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Produkte</h1>
          <p className="text-slate-500">{filteredProducts.length} Produkte gefunden</p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Produkt hinzufügen
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4">
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="flex-1 min-w-[300px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Suche nach Name oder SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-md ${
                    selectedCategory === cat.id
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex bg-slate-100 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductGridCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Produkt
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Kategorie
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  SKU
                </th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Preis
                </th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Aktionen
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => (
                <ProductTableRow key={product.id} product={product} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ProductGridCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all group">
      {/* Image */}
      <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-50 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <ImageIcon className="w-12 h-12 text-slate-300" />
        </div>
        {/* Actions overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button className="p-2 bg-white rounded-lg shadow-lg hover:bg-slate-50 transition-colors">
            <Edit2 className="w-4 h-4 text-slate-600" />
          </button>
          <button className="p-2 bg-white rounded-lg shadow-lg hover:bg-slate-50 transition-colors">
            <Copy className="w-4 h-4 text-slate-600" />
          </button>
        </div>
        {/* Category badge */}
        <span
          className={`absolute top-3 left-3 px-2 py-1 rounded-lg text-xs font-medium ${
            categoryColors[product.category]
          }`}
        >
          {categoryLabels[product.category]}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-slate-900 text-sm mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400 font-mono">{product.sku}</span>
          <span className="text-lg font-bold text-slate-900">
            {product.price.toFixed(2)} €
          </span>
        </div>
      </div>
    </div>
  );
}

function ProductTableRow({ product }: { product: Product }) {
  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <ImageIcon className="w-5 h-5 text-slate-300" />
          </div>
          <div>
            <p className="font-medium text-slate-900">{product.name}</p>
            <p className="text-xs text-slate-500 line-clamp-1">{product.description}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span
          className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
            categoryColors[product.category]
          }`}
        >
          {categoryLabels[product.category]}
        </span>
      </td>
      <td className="px-6 py-4">
        <span className="text-sm text-slate-500 font-mono">{product.sku}</span>
      </td>
      <td className="px-6 py-4 text-right">
        <span className="text-sm font-semibold text-slate-900">
          {product.price.toFixed(2)} €
        </span>
      </td>
      <td className="px-6 py-4 text-right">
        <div className="flex items-center justify-end gap-1">
          <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
            <Edit2 className="w-4 h-4 text-slate-500" />
          </button>
          <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
            <Copy className="w-4 h-4 text-slate-500" />
          </button>
          <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </td>
    </tr>
  );
}
