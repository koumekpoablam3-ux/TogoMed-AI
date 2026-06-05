'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Phone,
  Navigation,
  Building2,
  Cross,
  Pill,
  HousePlus,
  Loader2,
  LocateFixed,
  ExternalLink,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import type { HealthCenter } from '@/types';

type CenterType = 'all' | 'hospital' | 'clinique' | 'pharmacie' | 'dispensaire';

const typeConfig: Record<string, { icon: typeof Building2; labelKey: string; color: string; bg: string }> = {
  hospital: { icon: Building2, labelKey: 'map.hospitals', color: 'text-red-600', bg: 'bg-red-50' },
  clinique: { icon: Cross, labelKey: 'map.clinics', color: 'text-sky-600', bg: 'bg-sky-50' },
  pharmacie: { icon: Pill, labelKey: 'map.pharmacies', color: 'text-green-600', bg: 'bg-green-50' },
  dispensaire: { icon: HousePlus, labelKey: 'nav.map', color: 'text-orange-600', bg: 'bg-orange-50' },
};

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function MapView() {
  const language = useAppStore((s) => s.language);
  const t = (key: string) => translations[language]?.[key] || translations['fr']?.[key] || key;

  const [centers, setCenters] = useState<HealthCenter[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CenterType>('all');
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [locationLoading, setLocationLoading] = useState(true);

  // Fetch health centers
  useEffect(() => {
    async function fetchCenters() {
      try {
        const res = await fetch('/api/health-centers');
        const data = await res.json();
        setCenters(data.centers || data || []);
      } catch {
        setCenters([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCenters();
  }, []);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
          setLocationLoading(false);
        },
        () => {
          setLocationLoading(false);
        },
        { timeout: 5000 }
      );
    } else {
      setLocationLoading(false);
    }
  }, []);

  // Filter and sort centers
  const filteredCenters = useMemo(() => {
    let result = centers;

    if (filter !== 'all') {
      result = result.filter((c) => c.type === filter);
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.nom.toLowerCase().includes(query) ||
          c.adresse.toLowerCase().includes(query)
      );
    }

    // Sort by distance if user location available
    if (userLocation) {
      result = result
        .map((c) => ({
          ...c,
          distance: calculateDistance(userLocation.lat, userLocation.lon, c.latitude, c.longitude),
        }))
        .sort((a, b) => (a as HealthCenter & { distance: number }).distance - (b as HealthCenter & { distance: number }).distance);
    }

    return result;
  }, [centers, filter, search, userLocation]);

  const filterTabs: { value: CenterType; label: string; icon: typeof Building2 }[] = [
    { value: 'all', label: 'Tout', icon: LocateFixed },
    { value: 'hospital', label: 'Hôpitaux', icon: Building2 },
    { value: 'clinique', label: 'Cliniques', icon: Cross },
    { value: 'pharmacie', label: 'Pharmacies', icon: Pill },
    { value: 'dispensaire', label: 'Dispensaires', icon: HousePlus },
  ];

  const handleDirections = (center: HealthCenter) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${center.latitude},${center.longitude}`;
    window.open(url, '_blank');
  };

  const formatDistance = (km: number): string => {
    if (km < 1) return `${Math.round(km * 1000)} m`;
    return `${km.toFixed(1)} km`;
  };

  return (
    <div className="space-y-4 p-4 pb-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-xl font-bold text-slate-800">{t('map.title')}</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {filteredCenters.length} centres trouvés
        </p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t('map.search')}
          className="pl-9 h-10 bg-white border-sky-200 text-sm"
        />
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide"
      >
        {filterTabs.map((tab) => {
          const isActive = filter === tab.value;
          return (
            <Button
              key={tab.value}
              variant={isActive ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(tab.value)}
              className={`text-[11px] h-7 px-3 whitespace-nowrap flex-shrink-0 ${
                isActive
                  ? 'bg-sky-700 hover:bg-sky-800 text-white'
                  : 'border-sky-200 text-slate-600 hover:bg-sky-50'
              }`}
            >
              <tab.icon className="h-3 w-3 mr-1" />
              {tab.label}
            </Button>
          );
        })}
      </motion.div>

      {/* Location loading */}
      {locationLoading && (
        <div className="flex items-center gap-2 px-2">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-600" />
          <span className="text-xs text-slate-500">Localisation en cours...</span>
        </div>
      )}

      {/* Center list */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-sky-50">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredCenters.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Card className="border-dashed border-sky-200">
            <CardContent className="p-8 text-center">
              <MapPin className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-400">Aucun centre trouvé</p>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {filteredCenters.map((center, index) => (
              <CenterCard
                key={center.id}
                center={center}
                language={language}
                index={index}
                hasDistance={!!userLocation}
                formatDistance={formatDistance}
                onDirections={() => handleDirections(center)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

function CenterCard({
  center,
  language,
  index,
  hasDistance,
  formatDistance,
  onDirections,
}: {
  center: HealthCenter & { distance?: number };
  language: string;
  index: number;
  hasDistance: boolean;
  formatDistance: (km: number) => string;
  onDirections: () => void;
}) {
  const t = (key: string) => translations[language as 'fr']?.[key] || translations['fr']?.[key] || key;
  const config = typeConfig[center.type] || typeConfig.hospital;
  const Icon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="border-sky-50 hover:shadow-md transition-shadow">
        <CardContent className="p-3">
          <div className="flex gap-3">
            {/* Type icon */}
            <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${config.bg}`}>
              <Icon className={`h-5 w-5 ${config.color}`} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-800 truncate">{center.nom}</h3>
                  <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                    <MapPin className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">{center.adresse}</span>
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-[10px] px-1.5 py-0 flex-shrink-0 ${config.bg} ${config.color} border-current/20`}
                >
                  {center.type.charAt(0).toUpperCase() + center.type.slice(1)}
                </Badge>
              </div>

              {/* Actions row */}
              <div className="flex items-center gap-2 mt-2.5">
                {hasDistance && center.distance !== undefined && (
                  <span className="text-[11px] text-sky-600 font-medium bg-sky-50 px-2 py-0.5 rounded-full">
                    📍 {formatDistance(center.distance)}
                  </span>
                )}

                {center.telephone && (
                  <a
                    href={`tel:${center.telephone}`}
                    className="text-[11px] text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full hover:bg-green-100 transition-colors"
                  >
                    <Phone className="h-3 w-3 inline mr-0.5" />
                    {t('map.contact')}
                  </a>
                )}

                <Button
                  size="sm"
                  onClick={onDirections}
                  className="ml-auto text-[11px] h-7 px-2.5 bg-sky-700 hover:bg-sky-800 text-white"
                >
                  <Navigation className="h-3 w-3 mr-1" />
                  Itinéraire
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
