'use client';

import {
  Package,
  Layers,
  TrendingUp,
  ShoppingBag,
  ArrowUpRight,
  Clock,
  Sparkles,
  ChevronRight,
  Image as ImageIcon,
} from 'lucide-react';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    {
      label: 'Produkte',
      value: '156',
      change: '+12 diese Woche',
      icon: Package,
      color: 'blue',
    },
    {
      label: 'Bundles',
      value: '43',
      change: '+8 diese Woche',
      icon: Layers,
      color: 'purple',
    },
    {
      label: 'eBay Verkäufe',
      value: '89',
      change: '+23% vs. letzten Monat',
      icon: ShoppingBag,
      color: 'green',
    },
    {
      label: 'KI-Bilder',
      value: '67',
      change: 'Generiert',
      icon: Sparkles,
      color: 'amber',
    },
  ];

  const recentBundles = [
    {
      id: '1',
      name: 'Pioneer AVH-Z9200DAB + VW Golf Blende',
      status: 'published',
      date: 'Vor 2 Stunden',
    },
    {
      id: '2',
      name: 'Kenwood DMX8021 + BMW E90 Set',
      status: 'draft',
      date: 'Vor 5 Stunden',
    },
    {
      id: '3',
      name: 'JVC KW-M565DBT Komplett-Paket',
      status: 'published',
      date: 'Gestern',
    },
  ];

  const quickActions = [
    {
      label: 'Neues Bundle erstellen',
      description: 'Produkte kombinieren',
      icon: Layers,
      color: 'blue',
      tab: 'bundles',
    },
    {
      label: 'Produkte hochladen',
      description: 'Bilder & Daten importieren',
      icon: Package,
      color: 'purple',
      tab: 'upload',
    },
    {
      label: 'Zu eBay exportieren',
      description: 'Bundles veröffentlichen',
      icon: ShoppingBag,
      color: 'green',
      tab: 'ebay',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold mb-2">
            Willkommen zurück! 👋
          </h1>
          <p className="text-blue-100 mb-6 max-w-xl">
            Erstellen Sie Produkt-Bundles und verkaufen Sie diese direkt auf eBay.
            Mit KI-gestützter Bildgenerierung für professionelle Produktfotos.
          </p>
          <button
            onClick={() => onNavigate('bundles')}
            className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
          >
            Bundle erstellen
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colors = {
            blue: 'bg-blue-100 text-blue-600',
            purple: 'bg-purple-100 text-purple-600',
            green: 'bg-green-100 text-green-600',
            amber: 'bg-amber-100 text-amber-600',
          };
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-slate-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    colors[stat.color as keyof typeof colors]
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-xs text-green-600 mt-2">{stat.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-bold text-slate-900 mb-4">Schnellaktionen</h2>
            <div className="space-y-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                const colors = {
                  blue: 'bg-blue-100 text-blue-600',
                  purple: 'bg-purple-100 text-purple-600',
                  green: 'bg-green-100 text-green-600',
                };
                return (
                  <button
                    key={action.label}
                    onClick={() => onNavigate(action.tab)}
                    className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors text-left group"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        colors[action.color as keyof typeof colors]
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{action.label}</p>
                      <p className="text-sm text-slate-500">{action.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Bundles */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-900">Letzte Bundles</h2>
              <button
                onClick={() => onNavigate('bundles')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Alle anzeigen
              </button>
            </div>
            <div className="space-y-3">
              {recentBundles.map((bundle) => (
                <div
                  key={bundle.id}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center">
                    <ImageIcon className="w-6 h-6 text-slate-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">
                      {bundle.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                          bundle.status === 'published'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {bundle.status === 'published' ? 'Veröffentlicht' : 'Entwurf'}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {bundle.date}
                      </span>
                    </div>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                    Bearbeiten
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Feature Teaser */}
      <div className="bg-gradient-to-br from-violet-500 to-blue-600 rounded-3xl p-8 text-white">
        <div className="flex items-start justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span className="text-sm font-semibold text-amber-300">
                KI-FUNKTION
              </span>
            </div>
            <h2 className="text-2xl font-bold mb-3">
              Automatische Bundle-Bilder
            </h2>
            <p className="text-blue-100 mb-6">
              Unsere KI kombiniert Ihre Produktbilder automatisch zu professionellen
              Bundle-Fotos. Perfekt für eBay-Listings - ohne Photoshop-Kenntnisse.
            </p>
            <button
              onClick={() => onNavigate('bundles')}
              className="px-6 py-3 bg-white text-violet-600 font-semibold rounded-xl hover:bg-violet-50 transition-colors inline-flex items-center gap-2"
            >
              Jetzt ausprobieren
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
          <div className="hidden lg:block">
            <div className="w-48 h-48 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <div className="text-center">
                <Sparkles className="w-16 h-16 text-white/80 mx-auto mb-2" />
                <p className="text-sm text-white/60">KI-Generierung</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
