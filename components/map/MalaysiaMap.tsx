'use client'

import { useState, useCallback, useRef } from 'react';
import Map, { Source, Layer, Marker, Popup, MapRef } from 'react-map-gl/maplibre';
import type { LayerProps, MapMouseEvent } from 'react-map-gl/maplibre';
import { StateCode, Project } from '@/lib/types';
import { malaysiaStatesGeoJSON, stateCenters } from '@/lib/data/malaysiaStates.geojson';
import { getStateName } from '@/lib/data/states';
import { MapPin } from 'lucide-react';

interface MalaysiaMapProps {
  onStateSelect: (state: StateCode | null) => void;
  selectedState: StateCode | null;
  projects?: Project[];
}

export default function MalaysiaMap({ onStateSelect, selectedState, projects = [] }: MalaysiaMapProps) {
  const mapRef = useRef<MapRef>(null);
  const [hoveredState, setHoveredState] = useState<StateCode | null>(null);
  const [popupInfo, setPopupInfo] = useState<{ project: Project; lat: number; lng: number } | null>(null);

  const handleStateClick = useCallback((event: MapMouseEvent) => {
    const feature = event.features?.[0];
    if (feature && feature.properties) {
      const code = feature.properties.code as StateCode;
      if (selectedState === code) {
        onStateSelect(null); // Deselect if clicking same state
      } else {
        onStateSelect(code);

        // Fly to state center
        const center = stateCenters[code];
        if (center && mapRef.current) {
          mapRef.current.flyTo({
            center: [center.lng, center.lat],
            zoom: 8,
            duration: 1500,
          });
        }
      }
    }
  }, [selectedState, onStateSelect]);

  const handleMouseEnter = useCallback((event: MapMouseEvent) => {
    const feature = event.features?.[0];
    if (feature && feature.properties && mapRef.current) {
      const code = feature.properties.code as StateCode;
      setHoveredState(code);
      mapRef.current.getCanvas().style.cursor = 'pointer';
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (mapRef.current) {
      setHoveredState(null);
      mapRef.current.getCanvas().style.cursor = '';
    }
  }, []);

  // Layer styling for state boundaries
  const stateLayerStyle: LayerProps = {
    id: 'states-layer',
    type: 'fill',
    paint: {
      'fill-color': [
        'case',
        ['==', ['get', 'code'], selectedState || ''],
        '#2563eb', // Blue for selected state
        ['==', ['get', 'code'], hoveredState || ''],
        '#93c5fd', // Light blue for hover
        '#f1f5f9', // Light gray default
      ],
      'fill-opacity': 0.6,
    },
  };

  const stateBorderStyle: LayerProps = {
    id: 'states-border',
    type: 'line',
    paint: {
      'line-color': '#64748b',
      'line-width': 2,
    },
  };

  // Calculate project counts per state
  const projectCounts = projects.reduce((acc, project) => {
    acc[project.state] = (acc[project.state] || 0) + 1;
    return acc;
  }, {} as Record<StateCode, number>);

  return (
    <div className="relative">
      {/* Tooltip for hovered state */}
      {hoveredState && (
        <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200 z-10 pointer-events-none">
          <p className="font-semibold text-gray-900">{getStateName(hoveredState)}</p>
          <p className="text-sm text-gray-600">
            {projectCounts[hoveredState] || 0} project{projectCounts[hoveredState] !== 1 ? 's' : ''}
          </p>
        </div>
      )}

      {/* MapLibre Map */}
      <div className="rounded-lg overflow-hidden border border-gray-200">
        <Map
          ref={mapRef}
          initialViewState={{
            longitude: 109.5,
            latitude: 4.0,
            zoom: 5.8,
          }}
          style={{ width: '100%', height: '500px' }}
          mapStyle="https://demotiles.maplibre.org/style.json"
          maxBounds={[
            [99.3, 0.5],    // Southwest: Western Peninsular Malaysia
            [119.6, 7.6]    // Northeast: Eastern Sabah
          ]}
          minZoom={5.2}
          maxZoom={11}
          interactiveLayerIds={['states-layer']}
          onClick={handleStateClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* State boundaries GeoJSON layer */}
          <Source id="states" type="geojson" data={malaysiaStatesGeoJSON}>
            <Layer {...stateLayerStyle} />
            <Layer {...stateBorderStyle} />
          </Source>

          {/* Project markers */}
          {projects.map((project) => {
            // Use project coordinates if available, otherwise use state center
            const coords = project.coordinates || stateCenters[project.state];
            if (!coords) return null;

            return (
              <Marker
                key={project.id}
                longitude={coords.lng}
                latitude={coords.lat}
                anchor="bottom"
                onClick={(e) => {
                  e.originalEvent.stopPropagation();
                  setPopupInfo({ project, lat: coords.lat, lng: coords.lng });
                }}
              >
                <div className="cursor-pointer transform transition-transform hover:scale-110">
                  <MapPin
                    className={`w-6 h-6 ${
                      project.type === 'machinery' ? 'text-blue-600' : 'text-purple-600'
                    }`}
                    fill="currentColor"
                  />
                </div>
              </Marker>
            );
          })}

          {/* Popup for selected project */}
          {popupInfo && (
            <Popup
              longitude={popupInfo.lng}
              latitude={popupInfo.lat}
              anchor="top"
              onClose={() => setPopupInfo(null)}
              closeButton={true}
              closeOnClick={false}
              className="project-popup"
            >
              <div className="p-2 max-w-xs">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {popupInfo.project.name}
                </h3>
                <p className="text-xs text-gray-600 mb-2">
                  {popupInfo.project.location}
                </p>
                <div className="flex gap-2 mb-2">
                  <span
                    className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                      popupInfo.project.type === 'machinery'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}
                  >
                    {popupInfo.project.type}
                  </span>
                  <span
                    className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                      popupInfo.project.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : popupInfo.project.status === 'ongoing'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {popupInfo.project.status}
                  </span>
                </div>
                <p className="text-xs text-gray-700 line-clamp-2">
                  {popupInfo.project.description}
                </p>
              </div>
            </Popup>
          )}
        </Map>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-slate-100 border-2 border-slate-400 rounded opacity-60"></div>
          <span>Default</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-300 border-2 border-blue-400 rounded opacity-60"></div>
          <span>Hover</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 border-2 border-blue-700 rounded opacity-60"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-blue-600" fill="currentColor" />
          <span>Machinery</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-purple-600" fill="currentColor" />
          <span>Construction</span>
        </div>
      </div>

      {/* Instructions */}
      <p className="mt-4 text-sm text-gray-500 text-center">
        Click on a state to view its projects, or click markers to see project details
      </p>

      {/* Clear Selection Button */}
      {selectedState && (
        <div className="mt-4 text-center">
          <button
            onClick={() => {
              onStateSelect(null);
              if (mapRef.current) {
                mapRef.current.flyTo({
                  center: [109.5, 4.2],
                  zoom: 5.5,
                  duration: 1500,
                });
              }
            }}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm font-medium"
          >
            Clear Selection
          </button>
        </div>
      )}
    </div>
  );
}
