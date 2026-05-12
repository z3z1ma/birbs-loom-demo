"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import maplibregl, { type GeoJSONSource, type Map as MapLibreMap, type Marker } from "maplibre-gl";
import type { RoutingContextResponse } from "@/lib/routing";
import type { AnalyticsResponse } from "@/lib/types";

type ExpeditionMapProps = {
  data: AnalyticsResponse;
  selected: {
    latitude: number;
    longitude: number;
    radiusKm: number;
  };
  onSelectPoint: (latitude: number, longitude: number) => void;
};

const STYLE_URL = process.env.NEXT_PUBLIC_OPENFREEMAP_STYLE_URL || "https://tiles.openfreemap.org/styles/liberty";

export function ExpeditionMap({ data, selected, onSelectPoint }: ExpeditionMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const initialSelectedRef = useRef(selected);
  const onSelectPointRef = useRef(onSelectPoint);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [routing, setRouting] = useState<RoutingContextResponse | null>(null);
  const topSpecies = useMemo(() => new Set(data.gbif?.topSpecies.slice(0, 3).map((item) => item.label) ?? []), [data.gbif]);
  const recentCutoff = useMemo(() => recentCutoffTime(data.query.to), [data.query.to]);
  const geojson = useMemo(() => buildObservationGeoJson(data, topSpecies, recentCutoff), [data, topSpecies, recentCutoff]);
  const radiusGeoJson = useMemo(() => buildRadiusGeoJson(selected), [selected]);
  const selectedPointGeoJson = useMemo(() => buildSelectedPointGeoJson(selected), [selected]);

  useEffect(() => {
    onSelectPointRef.current = onSelectPoint;
  }, [onSelectPoint]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) {
      return;
    }

    const initialSelected = initialSelectedRef.current;
    const map = new maplibregl.Map({
      attributionControl: false,
      center: [initialSelected.longitude, initialSelected.latitude],
      container: containerRef.current,
      style: STYLE_URL,
      zoom: radiusZoom(initialSelected.radiusKm),
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "top-right");
    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
        customAttribution: "OpenFreeMap, OpenStreetMap contributors, GBIF, NOAA Weather.gov",
      }),
      "bottom-right",
    );

    map.on("load", () => {
      addExpeditionLayers(map);
      const marker = new maplibregl.Marker({ color: "#9e4f42", draggable: true })
        .setLngLat([initialSelected.longitude, initialSelected.latitude])
        .addTo(map);
      marker.on("dragend", () => {
        const point = marker.getLngLat();
        onSelectPointRef.current(roundCoordinate(point.lat), roundCoordinate(point.lng));
      });
      markerRef.current = marker;
      setMapReady(true);
    });
    map.on("click", (event) => {
      onSelectPointRef.current(roundCoordinate(event.lngLat.lat), roundCoordinate(event.lngLat.lng));
    });
    map.on("error", (event) => {
      setMapError(event.error?.message ?? "MapLibre or OpenFreeMap failed to load.");
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      setMapReady(false);
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) {
      return;
    }

    updateSource(map, "analyzed-radius", radiusGeoJson);
    updateSource(map, "selected-point", selectedPointGeoJson);
    updateSource(map, "gbif-observations", geojson);
    markerRef.current?.setLngLat([selected.longitude, selected.latitude]);
    map.easeTo({ center: [selected.longitude, selected.latitude], duration: 500, zoom: radiusZoom(selected.radiusKm) });
  }, [geojson, mapReady, radiusGeoJson, selected, selectedPointGeoJson]);

  useEffect(() => {
    const destination = routeCueDestination(selected);
    const params = new URLSearchParams({
      costing: "pedestrian",
      fromLat: String(selected.latitude),
      fromLon: String(selected.longitude),
      toLat: String(destination.latitude),
      toLon: String(destination.longitude),
    });

    fetch(`/api/routing?${params.toString()}`, { headers: { Accept: "application/json" } })
      .then(async (response) => {
        const payload = (await response.json()) as RoutingContextResponse;
        setRouting(payload);
      })
      .catch((error) => {
        setRouting({
          status: "source_error",
          region: "Arizona",
          generatedAt: new Date().toISOString(),
          query: { from: selected, to: destination, costing: "pedestrian" },
          caveats: ["Routing status could not be loaded for this map view."],
          route: null,
          detail: error instanceof Error ? error.message : "Routing request failed.",
          sourceUrl: null,
        });
      });
  }, [selected]);

  const daylight = daylightSummary(data.noaa);

  return (
    <article className="expedition-map-card" aria-label="Expedition radar map command center">
      <div className="map-copy">
        <div>
          <p className="eyebrow">Expedition Radar</p>
          <h2>Field map layers</h2>
          <p>
            GBIF records are mapped as occurrence evidence, not abundance. Click the map or drag the red expedition pin,
            then run the briefing to refresh bird, weather, and routing context.
          </p>
        </div>
        <div className="map-status-grid" aria-label="Map layer status">
          <StatusChip label="Selected point" value={`${selected.latitude.toFixed(4)}, ${selected.longitude.toFixed(4)}`} />
          <StatusChip label="Analyzed area" value={`${selected.radiusKm} km radius`} />
          <StatusChip label="Observations" value={`${data.gbif?.mapOccurrences.length ?? 0} mapped`} />
          <StatusChip label="Daylight" value={daylight.label} />
        </div>
      </div>

      <div className="map-stage">
        <div
          ref={containerRef}
          className="map-canvas"
          role="img"
          aria-label="MapLibre expedition layer map. Click the map or drag the red pin to select the briefing point."
        />
        {mapError ? (
          <div className="map-fallback" role="status">
            <strong>Map source unavailable.</strong>
            <span>{mapError}</span>
            <span>
              Selected point remains {selected.latitude.toFixed(4)}, {selected.longitude.toFixed(4)} with a {selected.radiusKm} km
              analyzed area.
            </span>
          </div>
        ) : null}
        <div className="weather-ring" aria-hidden="true" style={{ "--daylight-span": daylight.percent } as CSSProperties} />
        <div className="route-panel">
          <span className="route-kicker">Routing boundary</span>
          <strong>{routeStatusLabel(routing)}</strong>
          <span>{routing?.detail ?? "Planning cue requests stay inside the server-side routing boundary."}</span>
        </div>
      </div>

      <div className="map-legend" aria-label="Map legend and caveats">
        <LegendItem className="legend-selected" label="Selected expedition point" />
        <LegendItem className="legend-radius" label="Analyzed radius and boundary" />
        <LegendItem className="legend-cluster" label="GBIF occurrence cluster" />
        <LegendItem className="legend-top" label="Top-species occurrence" />
        <LegendItem className="legend-recent" label="Recent loaded occurrence" />
        <LegendItem className="legend-weather" label="NOAA daylight/weather cue" />
      </div>

      <div className="map-caveats">
        <p>OpenFreeMap public style URL: {STYLE_URL}. No API key is used; public map service availability has no SLA.</p>
        <p>
          Route cues are planning context only. They are not turn-by-turn routing, trail guidance, official navigation,
          safety, access, or closure advice.
        </p>
      </div>
    </article>
  );
}

function addExpeditionLayers(map: MapLibreMap) {
  map.addSource("analyzed-radius", { type: "geojson", data: emptyFeatureCollection() });
  map.addSource("selected-point", { type: "geojson", data: emptyFeatureCollection() });
  map.addSource("gbif-observations", {
    type: "geojson",
    data: emptyFeatureCollection(),
    cluster: true,
    clusterMaxZoom: 11,
    clusterRadius: 42,
  });

  map.addLayer({
    id: "analyzed-radius-fill",
    type: "fill",
    source: "analyzed-radius",
    paint: { "fill-color": "#d79a3b", "fill-opacity": 0.14 },
  });
  map.addLayer({
    id: "analyzed-radius-line",
    type: "line",
    source: "analyzed-radius",
    paint: { "line-color": "#d79a3b", "line-dasharray": [2, 2], "line-width": 2 },
  });
  map.addLayer({
    id: "gbif-clusters",
    type: "circle",
    source: "gbif-observations",
    filter: ["has", "point_count"],
    paint: {
      "circle-color": "#263d2c",
      "circle-opacity": 0.86,
      "circle-radius": ["step", ["get", "point_count"], 16, 12, 22, 40, 30],
      "circle-stroke-color": "#fff7e8",
      "circle-stroke-width": 2,
    },
  });
  map.addLayer({
    id: "gbif-cluster-count",
    type: "symbol",
    source: "gbif-observations",
    filter: ["has", "point_count"],
    layout: { "text-field": ["get", "point_count_abbreviated"], "text-size": 12 },
    paint: { "text-color": "#fff7e8" },
  });
  map.addLayer({
    id: "gbif-points",
    type: "circle",
    source: "gbif-observations",
    filter: ["!", ["has", "point_count"]],
    paint: {
      "circle-color": ["case", ["get", "isTopSpecies"], "#d79a3b", ["get", "isRecent"], "#95b7c2", "#597247"],
      "circle-opacity": 0.78,
      "circle-radius": ["case", ["get", "isTopSpecies"], 6, ["get", "isRecent"], 5, 4],
      "circle-stroke-color": "#102522",
      "circle-stroke-width": 1,
    },
  });
  map.addLayer({
    id: "selected-point-ring",
    type: "circle",
    source: "selected-point",
    paint: {
      "circle-color": "#9e4f42",
      "circle-opacity": 0.2,
      "circle-radius": 20,
      "circle-stroke-color": "#9e4f42",
      "circle-stroke-width": 3,
    },
  });
  map.addLayer({
    id: "selected-point-core",
    type: "circle",
    source: "selected-point",
    paint: { "circle-color": "#fff7e8", "circle-radius": 5, "circle-stroke-color": "#9e4f42", "circle-stroke-width": 3 },
  });
}

function updateSource(map: MapLibreMap, sourceId: string, data: GeoJSON.FeatureCollection) {
  const source = map.getSource(sourceId) as GeoJSONSource | undefined;
  source?.setData(data);
}

function buildObservationGeoJson(data: AnalyticsResponse, topSpecies: Set<string>, recentCutoff: number): GeoJSON.FeatureCollection {
  return {
    type: "FeatureCollection",
    features: (data.gbif?.mapOccurrences ?? []).map((record) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [record.longitude, record.latitude] },
      properties: {
        key: record.key,
        scientificName: record.scientificName,
        isTopSpecies: topSpecies.has(record.scientificName),
        isRecent: record.eventDate ? Date.parse(record.eventDate) >= recentCutoff : false,
      },
    })),
  };
}

function buildSelectedPointGeoJson(selected: ExpeditionMapProps["selected"]): GeoJSON.FeatureCollection {
  return {
    type: "FeatureCollection",
    features: [{ type: "Feature", geometry: { type: "Point", coordinates: [selected.longitude, selected.latitude] }, properties: {} }],
  };
}

function buildRadiusGeoJson(selected: ExpeditionMapProps["selected"]): GeoJSON.FeatureCollection {
  const points = 80;
  const earthRadiusKm = 6371;
  const lat = toRadians(selected.latitude);
  const lon = toRadians(selected.longitude);
  const distance = selected.radiusKm / earthRadiusKm;
  const coordinates: number[][] = [];

  for (let index = 0; index <= points; index += 1) {
    const bearing = (index / points) * Math.PI * 2;
    const pointLat = Math.asin(Math.sin(lat) * Math.cos(distance) + Math.cos(lat) * Math.sin(distance) * Math.cos(bearing));
    const pointLon = lon + Math.atan2(Math.sin(bearing) * Math.sin(distance) * Math.cos(lat), Math.cos(distance) - Math.sin(lat) * Math.sin(pointLat));
    coordinates.push([toDegrees(pointLon), toDegrees(pointLat)]);
  }

  return {
    type: "FeatureCollection",
    features: [{ type: "Feature", geometry: { type: "Polygon", coordinates: [coordinates] }, properties: {} }],
  };
}

function emptyFeatureCollection(): GeoJSON.FeatureCollection {
  return { type: "FeatureCollection", features: [] };
}

function routeCueDestination(selected: ExpeditionMapProps["selected"]) {
  return {
    latitude: roundCoordinate(selected.latitude + 0.011),
    longitude: roundCoordinate(selected.longitude + 0.018),
  };
}

function daylightSummary(noaa: AnalyticsResponse["noaa"]) {
  if (!noaa?.sunrise || !noaa.sunset) {
    return { label: "Unavailable", percent: "40%" };
  }

  const sunrise = Date.parse(noaa.sunrise);
  const sunset = Date.parse(noaa.sunset);
  const hours = Math.max(0, (sunset - sunrise) / 3_600_000);
  const percent = `${Math.min(82, Math.max(22, (hours / 16) * 100)).toFixed(0)}%`;
  return { label: `${hours.toFixed(1)} hrs`, percent };
}

function routeStatusLabel(routing: RoutingContextResponse | null) {
  if (!routing) {
    return "Route context pending";
  }

  if (routing.status === "unconfigured") {
    return "Route-unconfigured planning state";
  }

  if (routing.status === "outside_region") {
    return "Outside Arizona routing region";
  }

  if (routing.status === "ok") {
    return "Valhalla route context loaded";
  }

  return "Route source unavailable";
}

function StatusChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="map-status-chip">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function LegendItem({ className, label }: { className: string; label: string }) {
  return (
    <span className="legend-item">
      <span className={`legend-swatch ${className}`} />
      {label}
    </span>
  );
}

function recentCutoffTime(to: string) {
  const value = Date.parse(to);
  if (!Number.isFinite(value)) {
    return Date.now() - 30 * 86_400_000;
  }
  return value - 30 * 86_400_000;
}

function radiusZoom(radiusKm: number) {
  if (radiusKm <= 10) {
    return 10;
  }
  if (radiusKm <= 30) {
    return 8.8;
  }
  return 7.8;
}

function roundCoordinate(value: number) {
  return Math.round(value * 10_000) / 10_000;
}

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

function toDegrees(value: number) {
  return (value * 180) / Math.PI;
}
