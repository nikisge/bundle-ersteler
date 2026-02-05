'use client';

import { useState } from 'react';
import {
  ShoppingBag,
  ExternalLink,
  Check,
  AlertCircle,
  ChevronRight,
  Image as ImageIcon,
  FileText,
  Tag,
  Truck,
  Clock,
  RefreshCw,
  Upload,
  Eye,
  Loader2,
} from 'lucide-react';

interface ExportItem {
  id: string;
  name: string;
  status: 'pending' | 'uploading' | 'success' | 'error';
  ebayId?: string;
}

const demoBundles = [
  {
    id: '1',
    name: 'Pioneer AVH-Z9200DAB + VW Golf Blende + ISO Adapter',
    products: 3,
    price: 459.90,
    image: true,
  },
  {
    id: '2',
    name: 'Kenwood DMX8021 + BMW E90 Blende + ISO Adapter',
    products: 3,
    price: 429.90,
    image: true,
  },
  {
    id: '3',
    name: 'JVC KW-M565DBT + Opel Corsa Blende',
    products: 2,
    price: 349.90,
    image: false,
  },
];

export default function EbayExport() {
  const [selectedBundles, setSelectedBundles] = useState<string[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportItems, setExportItems] = useState<ExportItem[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  const toggleBundle = (id: string) => {
    setSelectedBundles((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selectedBundles.length === demoBundles.length) {
      setSelectedBundles([]);
    } else {
      setSelectedBundles(demoBundles.map((b) => b.id));
    }
  };

  const startExport = () => {
    setIsExporting(true);
    const items: ExportItem[] = selectedBundles.map((id) => ({
      id,
      name: demoBundles.find((b) => b.id === id)?.name || '',
      status: 'pending' as const,
    }));
    setExportItems(items);

    // Simulate export process
    items.forEach((item, index) => {
      setTimeout(() => {
        setExportItems((prev) =>
          prev.map((i) =>
            i.id === item.id ? { ...i, status: 'uploading' as const } : i
          )
        );

        setTimeout(() => {
          setExportItems((prev) =>
            prev.map((i) =>
              i.id === item.id
                ? {
                    ...i,
                    status: 'success' as const,
                    ebayId: `EB${Math.random().toString().slice(2, 14)}`,
                  }
                : i
            )
          );

          if (index === items.length - 1) {
            setTimeout(() => setIsExporting(false), 500);
          }
        }, 1500);
      }, index * 2000);
    });
  };

  return (
    <div className="space-y-6">
      {/* eBay Connection Status */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <ShoppingBag className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">eBay Verbindung</h2>
              <p className="text-sm text-slate-500">
                Verknüpft mit: schlauershop24
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Verbunden
            </span>
            <button className="px-4 py-2 text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">
              Einstellungen
            </button>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Tag className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Kategorie</h3>
              <p className="text-xs text-slate-500">eBay Kategorie</p>
            </div>
          </div>
          <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Auto Hi-Fi & Navigation</option>
            <option>Autoradios</option>
            <option>Einbaurahmen</option>
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Truck className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Versand</h3>
              <p className="text-xs text-slate-500">Versandoption</p>
            </div>
          </div>
          <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>DHL Paket (4,99 €)</option>
            <option>Hermes (4,49 €)</option>
            <option>Kostenloser Versand</option>
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Dauer</h3>
              <p className="text-xs text-slate-500">Angebotsdauer</p>
            </div>
          </div>
          <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Gültig bis auf Widerruf</option>
            <option>30 Tage</option>
            <option>10 Tage</option>
            <option>7 Tage</option>
          </select>
        </div>
      </div>

      {/* Bundle Selection */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">Bundles zum Hochladen</h3>
            <p className="text-sm text-slate-500">
              {selectedBundles.length} von {demoBundles.length} ausgewählt
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={selectAll}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {selectedBundles.length === demoBundles.length
                ? 'Alle abwählen'
                : 'Alle auswählen'}
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {demoBundles.map((bundle) => {
            const isSelected = selectedBundles.includes(bundle.id);
            const exportItem = exportItems.find((i) => i.id === bundle.id);

            return (
              <div
                key={bundle.id}
                className={`px-6 py-4 flex items-center gap-4 transition-colors ${
                  isSelected ? 'bg-blue-50/50' : 'hover:bg-slate-50'
                }`}
              >
                <button
                  onClick={() => toggleBundle(bundle.id)}
                  className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600'
                      : 'border-slate-300 hover:border-slate-400'
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4 text-white" />}
                </button>

                <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center">
                  {bundle.image ? (
                    <ImageIcon className="w-6 h-6 text-green-500" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-amber-500" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900">{bundle.name}</p>
                  <p className="text-sm text-slate-500">
                    {bundle.products} Produkte · {bundle.price.toFixed(2)} €
                  </p>
                </div>

                {exportItem && (
                  <div className="flex items-center gap-2">
                    {exportItem.status === 'uploading' && (
                      <span className="flex items-center gap-2 text-blue-600 text-sm">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Wird hochgeladen...
                      </span>
                    )}
                    {exportItem.status === 'success' && (
                      <span className="flex items-center gap-2 text-green-600 text-sm">
                        <Check className="w-4 h-4" />
                        Hochgeladen
                      </span>
                    )}
                  </div>
                )}

                <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                  <Eye className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPreview(true)}
            className="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            Vorschau anzeigen
          </button>
        </div>

        <button
          onClick={startExport}
          disabled={selectedBundles.length === 0 || isExporting}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold rounded-xl transition-colors flex items-center gap-2"
        >
          {isExporting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Wird hochgeladen...
            </>
          ) : (
            <>
              <Upload className="w-5 h-5" />
              Zu eBay hochladen ({selectedBundles.length})
            </>
          )}
        </button>
      </div>

      {/* Success Message */}
      {exportItems.length > 0 &&
        exportItems.every((i) => i.status === 'success') && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-green-900 mb-1">
                  Export erfolgreich!
                </h3>
                <p className="text-green-700 text-sm mb-4">
                  {exportItems.length} Bundles wurden erfolgreich zu eBay hochgeladen.
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://www.ebay.de/str/schlauershop24"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    Bei eBay ansehen
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setExportItems([])}
                    className="px-4 py-2 bg-white text-green-700 text-sm font-medium rounded-lg border border-green-200 hover:bg-green-50 transition-colors"
                  >
                    Weitere hochladen
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">eBay Vorschau</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500"
              >
                ✕
              </button>
            </div>
            <div className="p-8">
              {/* Mock eBay Listing Preview */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-white rounded-md px-3 py-1 text-xs text-slate-500 border border-slate-200">
                      ebay.de/itm/...
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <div className="grid grid-cols-2 gap-8">
                    <div className="aspect-square bg-slate-100 rounded-xl flex items-center justify-center">
                      <ImageIcon className="w-16 h-16 text-slate-300" />
                    </div>
                    <div>
                      <p className="text-xs text-blue-600 mb-2">
                        schlauershop24 (12.847) 99,8% positive Bewertungen
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 mb-4">
                        Pioneer AVH-Z9200DAB Radio + VW Golf 5/6 Blende + ISO Adapter
                        - Komplett Einbauset
                      </h3>
                      <p className="text-2xl font-bold text-slate-900 mb-1">
                        EUR 459,90
                      </p>
                      <p className="text-sm text-slate-500 mb-4">
                        inkl. MwSt. zzgl. Versandkosten
                      </p>
                      <div className="space-y-2 text-sm">
                        <p className="text-green-600 font-medium">
                          ✓ Sofort verfügbar
                        </p>
                        <p className="text-slate-600">
                          Versand: DHL Paket (4,99 €)
                        </p>
                        <p className="text-slate-600">
                          Lieferung: ca. 2-3 Werktage
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
