'use client';

import { Product } from '@/types';
import { categoryLabels, categoryColors } from '@/data/demo-products';
import { Package, Plus, GripVertical, Image as ImageIcon } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToBundle?: (product: Product) => void;
  isDraggable?: boolean;
  isInBundle?: boolean;
  onRemove?: () => void;
}

export default function ProductCard({
  product,
  onAddToBundle,
  isDraggable = false,
  isInBundle = false,
  onRemove,
}: ProductCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-200 ${
        isInBundle
          ? 'border-blue-200 shadow-md shadow-blue-100'
          : 'border-slate-200 hover:border-slate-300 hover:shadow-lg'
      } ${isDraggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
    >
      <div className="p-4">
        <div className="flex gap-4">
          {/* Drag Handle */}
          {isDraggable && (
            <div className="flex items-center">
              <GripVertical className="w-5 h-5 text-slate-300" />
            </div>
          )}

          {/* Image Placeholder */}
          <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-slate-200">
            <ImageIcon className="w-8 h-8 text-slate-300" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${
                    categoryColors[product.category]
                  }`}
                >
                  {categoryLabels[product.category]}
                </span>
                <h3 className="font-semibold text-slate-900 mt-1.5 text-sm leading-tight">
                  {product.name}
                </h3>
              </div>
              <span className="text-lg font-bold text-slate-900 whitespace-nowrap">
                {product.price.toFixed(2)} €
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              {product.description}
            </p>
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-slate-400 font-mono">
                SKU: {product.sku}
              </span>
              {onAddToBundle && !isInBundle && (
                <button
                  onClick={() => onAddToBundle(product)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Hinzufügen
                </button>
              )}
              {isInBundle && onRemove && (
                <button
                  onClick={onRemove}
                  className="text-xs text-red-600 hover:text-red-700 font-medium"
                >
                  Entfernen
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductCardCompact({ product }: { product: Product }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-slate-200">
        <Package className="w-5 h-5 text-slate-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-900 truncate">{product.name}</p>
        <p className="text-xs text-slate-500">{product.price.toFixed(2)} €</p>
      </div>
    </div>
  );
}
