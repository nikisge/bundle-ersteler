'use client';

import { useState, useEffect } from 'react';
import { Plus, X, ArrowRight, Check, Package, Zap, Image as ImageIcon, FolderOpen, Link2, RefreshCw, Search } from 'lucide-react';

const initialProducts = [
  { id: 'r1', name: 'Pioneer AVH-Z9200DAB', type: 'radio', price: 449, desc: '2-DIN · 7" Touch · CarPlay' },
  { id: 'r2', name: 'Sony XAV-AX8150', type: 'radio', price: 599, desc: '1-DIN · 9" Display · DAB+' },
  { id: 'r3', name: 'Kenwood DMX8021DABS', type: 'radio', price: 399, desc: '2-DIN · 7" WVGA · Bluetooth' },
  { id: 'r4', name: 'JVC KW-M565DBT', type: 'radio', price: 329, desc: '2-DIN · 6.8" · Spotify' },
  { id: 'b1', name: 'Blende VW Golf 5/6', type: 'blende', price: 24.90, desc: '2-DIN · Schwarz' },
  { id: 'b2', name: 'Blende BMW 3er E90', type: 'blende', price: 49.90, desc: '2-DIN · Mit Klima' },
  { id: 'b3', name: 'Blende Audi A3 8P', type: 'blende', price: 39.90, desc: '2-DIN · 2003-2012' },
  { id: 'b4', name: 'Blende Opel Corsa D', type: 'blende', price: 29.90, desc: '2-DIN · Titanium' },
  { id: 'k1', name: 'ISO Adapter VW/Audi', type: 'kabel', price: 12.90, desc: 'Quadlock → ISO' },
  { id: 'k2', name: 'ISO Adapter BMW', type: 'kabel', price: 14.90, desc: 'Rundpin → ISO' },
  { id: 'k3', name: 'CAN-Bus Interface', type: 'kabel', price: 49.90, desc: 'Lenkradfernbedienung' },
  { id: 'k4', name: 'Antennenadapter', type: 'kabel', price: 6.90, desc: 'ISO → DIN' },
];

type Product = typeof initialProducts[0];

const typeConfig: Record<string, { label: string; color: string; bg: string }> = {
  radio: { label: 'RADIO', color: '#0055ff', bg: '#e8f0ff' },
  blende: { label: 'BLENDE', color: '#7c3aed', bg: '#f3e8ff' },
  kabel: { label: 'KABEL', color: '#ea580c', bg: '#fff7ed' },
};

export default function Home() {
  const [tab, setTab] = useState<'connect' | 'builder'>('builder');
  const [products] = useState<Product[]>(initialProducts);
  const [bundle, setBundle] = useState<Product[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [imageGenerated, setImageGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [shopConnected, setShopConnected] = useState(true);
  const [folderConnected, setFolderConnected] = useState(true);

  useEffect(() => setMounted(true), []);

  const filtered = products.filter(p => {
    const matchesFilter = filter === 'all' || p.type === filter;
    const matchesSearch = search === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.desc.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const addToBundle = (product: Product) => {
    if (!bundle.find(p => p.id === product.id)) {
      setBundle([...bundle, product]);
      setImageGenerated(false);
    }
  };

  const removeFromBundle = (id: string) => {
    setBundle(bundle.filter(p => p.id !== id));
    setImageGenerated(false);
  };

  const total = bundle.reduce((sum, p) => sum + p.price, 0);
  const bundlePrice = total * 0.9;

  const generateImage = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setImageGenerated(true);
    }, 2000);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      {/* Header with Tabs */}
      <header className="border-b border-[#e0e0e0] bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#0d0d0d] rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">Bundle Creator</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-[#00a67d] rounded-full" />
              <span className="text-[#5c5c5c]">schlauer-shop24.de</span>
            </div>
          </div>
          {/* Tabs */}
          <div className="flex gap-1 -mb-px">
            <button
              onClick={() => setTab('connect')}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${
                tab === 'connect'
                  ? 'border-[#0055ff] text-[#0055ff]'
                  : 'border-transparent text-[#5c5c5c] hover:text-[#0d0d0d]'
              }`}
            >
              1. Daten verbinden
            </button>
            <button
              onClick={() => setTab('builder')}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${
                tab === 'builder'
                  ? 'border-[#0055ff] text-[#0055ff]'
                  : 'border-transparent text-[#5c5c5c] hover:text-[#0d0d0d]'
              }`}
            >
              2. Bundle erstellen
            </button>
          </div>
        </div>
      </header>

      {/* Tab Content */}
      {tab === 'connect' ? (
        <main className="max-w-3xl mx-auto px-6 py-12">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-3">Daten verbinden</h1>
            <p className="text-[#5c5c5c]">Verbinden Sie Ihren Shop und Ihre lokalen Produktbilder</p>
          </div>

          <div className="space-y-4">
            {/* Shop */}
            <div className={`bg-white border-2 rounded-xl p-5 ${shopConnected ? 'border-[#00a67d]' : 'border-[#e0e0e0]'}`}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${shopConnected ? 'bg-[#00a67d]' : 'bg-[#f5f5f5]'}`}>
                  {shopConnected ? <Check className="w-5 h-5 text-white" /> : <Link2 className="w-5 h-5 text-[#5c5c5c]" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold">Shopware verbinden</h3>
                    {shopConnected && <span className="text-xs font-semibold text-[#00a67d] bg-[#00a67d]/10 px-2 py-0.5 rounded">Verbunden</span>}
                  </div>
                  <p className="text-sm text-[#5c5c5c]">
                    {shopConnected ? '487 Produkte · 12 Kategorien' : 'Produkte aus Ihrem Shop importieren'}
                  </p>
                </div>
                {shopConnected && (
                  <button className="text-sm text-[#0055ff] font-medium flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5" /> Sync
                  </button>
                )}
              </div>
            </div>

            {/* Folder */}
            <div className={`bg-white border-2 rounded-xl p-5 ${folderConnected ? 'border-[#00a67d]' : 'border-[#e0e0e0]'}`}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${folderConnected ? 'bg-[#00a67d]' : 'bg-[#f5f5f5]'}`}>
                  {folderConnected ? <Check className="w-5 h-5 text-white" /> : <FolderOpen className="w-5 h-5 text-[#5c5c5c]" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold">Bilder-Ordner</h3>
                    {folderConnected && <span className="text-xs font-semibold text-[#00a67d] bg-[#00a67d]/10 px-2 py-0.5 rounded">Verbunden</span>}
                  </div>
                  <p className="text-sm text-[#5c5c5c]">
                    {folderConnected ? '/Produktbilder · 1.247 Bilder' : 'Lokale Produktbilder verknüpfen'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={() => setTab('builder')}
              className="w-full py-4 bg-[#0055ff] hover:bg-[#0044cc] text-white font-bold rounded-xl flex items-center justify-center gap-2"
            >
              Weiter zu Bundle erstellen
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </main>
      ) : (
        <main className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex gap-6">
            {/* Left: Products */}
            <div className="flex-1">
              <div className="bg-white border border-[#e0e0e0] rounded-xl p-3 mb-4 flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a0a0a0]" />
                  <input
                    type="text"
                    placeholder="Produkt suchen..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-[#f8f8f6] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0055ff]/20"
                  />
                </div>
                <div className="flex gap-1 p-1 bg-[#f8f8f6] rounded-lg">
                  {['all', 'radio', 'blende', 'kabel'].map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-all ${
                        filter === f ? 'bg-white text-[#0d0d0d] shadow-sm' : 'text-[#5c5c5c] hover:text-[#0d0d0d]'
                      }`}
                    >
                      {f === 'all' ? 'Alle' : typeConfig[f].label}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#a0a0a0] mb-3 px-1">{filtered.length} Produkte</p>

              <div className="grid gap-2">
                {filtered.map((product) => {
                  const inBundle = bundle.find(p => p.id === product.id);
                  const config = typeConfig[product.type];
                  return (
                    <div
                      key={product.id}
                      className={`bg-white border-2 rounded-xl p-3 flex items-center gap-3 transition-all cursor-pointer group ${
                        inBundle ? 'border-[#0055ff] bg-[#0055ff]/5' : 'border-[#e0e0e0] hover:border-[#c0c0c0]'
                      }`}
                      onClick={() => inBundle ? removeFromBundle(product.id) : addToBundle(product)}
                    >
                      <div className="w-12 h-12 bg-[#f8f8f6] rounded-lg flex items-center justify-center relative overflow-hidden flex-shrink-0">
                        <ImageIcon className="w-5 h-5 text-[#c0c0c0]" />
                        {inBundle && (
                          <div className="absolute inset-0 bg-[#0055ff] flex items-center justify-center">
                            <Check className="w-5 h-5 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm truncate">{product.name}</span>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: config.bg, color: config.color }}>
                            {config.label}
                          </span>
                        </div>
                        <p className="text-xs text-[#5c5c5c]">{product.desc}</p>
                      </div>
                      <span className="font-bold font-mono text-sm">{product.price.toFixed(2)} €</span>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
                        inBundle ? 'bg-[#0055ff] text-white' : 'bg-[#f8f8f6] text-[#a0a0a0] group-hover:bg-[#0055ff] group-hover:text-white'
                      }`}>
                        {inBundle ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Bundle */}
            <div className="w-[380px]">
              <div className="sticky top-32">
                <div className="bg-white border-2 border-[#e0e0e0] rounded-2xl overflow-hidden shadow-lg">
                  <div className="bg-[#0d0d0d] text-white p-5">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-bold">Ihr Bundle</h2>
                      <span className="text-sm font-mono opacity-60">{bundle.length} Artikel</span>
                    </div>
                  </div>

                  {bundle.length === 0 ? (
                    <div className="p-8 text-center">
                      <div className="w-14 h-14 bg-[#f8f8f6] rounded-2xl mx-auto mb-3 flex items-center justify-center">
                        <Package className="w-7 h-7 text-[#c0c0c0]" />
                      </div>
                      <p className="font-semibold text-[#0d0d0d] mb-1">Noch leer</p>
                      <p className="text-sm text-[#5c5c5c]">Klicken Sie links auf Produkte</p>
                    </div>
                  ) : (
                    <>
                      <div className="p-4 max-h-[220px] overflow-y-auto">
                        {bundle.map(product => (
                          <div key={product.id} className="flex items-center justify-between py-2.5 border-b border-[#f0f0f0] last:border-0">
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{product.name}</p>
                              <p className="text-xs text-[#5c5c5c] font-mono">{product.price.toFixed(2)} €</p>
                            </div>
                            <button
                              onClick={(e) => { e.stopPropagation(); removeFromBundle(product.id); }}
                              className="w-6 h-6 rounded-full bg-[#f8f8f6] flex items-center justify-center text-[#a0a0a0] hover:bg-[#ff3d00] hover:text-white transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-[#f8f8f6] border-t border-[#e0e0e0]">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-[#5c5c5c]">Einzelpreise</span>
                          <span className="line-through text-[#a0a0a0] font-mono">{total.toFixed(2)} €</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-bold">Bundle-Preis <span className="text-xs text-[#00a67d]">-10%</span></span>
                          <span className="text-xl font-extrabold font-mono">{bundlePrice.toFixed(2)} €</span>
                        </div>
                      </div>

                      <div className="p-4 space-y-2 border-t border-[#e0e0e0]">
                        {bundle.length >= 2 && (
                          <button
                            onClick={generateImage}
                            disabled={generating}
                            className={`w-full py-2.5 text-sm font-semibold rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                              imageGenerated
                                ? 'border-[#00a67d] text-[#00a67d] bg-[#00a67d]/5'
                                : 'border-[#e0e0e0] text-[#0d0d0d] hover:border-[#0d0d0d]'
                            }`}
                          >
                            {generating ? (
                              <>
                                <div className="w-4 h-4 border-2 border-[#5c5c5c] border-t-transparent rounded-full animate-spin" />
                                Wird erstellt...
                              </>
                            ) : imageGenerated ? (
                              <>
                                <Check className="w-4 h-4" />
                                Bild erstellt
                              </>
                            ) : (
                              <>
                                <Zap className="w-4 h-4" />
                                Bundle-Bild erstellen
                              </>
                            )}
                          </button>
                        )}
                        <button className="w-full py-3.5 bg-[#0055ff] hover:bg-[#0044cc] text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-all">
                          Zu eBay exportieren
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
