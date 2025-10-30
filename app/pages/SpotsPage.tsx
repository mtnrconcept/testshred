import React, { useState } from 'react';
import { Spot } from '../state/types';

export default function SpotsPage() {
  const [selected, setSelected] = useState<Spot | null>(null);
  return (
    <div>
      <h2>Spots</h2>
      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ width: 360, height: 240, background: '#eee' }}>Map placeholder</div>
        <div style={{ flex: 1 }}>
          {selected ? (
            <div>
              <h3>{selected.title}</h3>
              <div>Lat: {selected.location.lat} / Lon: {selected.location.lon}</div>
            </div>
          ) : (
            <div>Select a spot</div>
          )}
        </div>
      </div>
    </div>
  );
}
