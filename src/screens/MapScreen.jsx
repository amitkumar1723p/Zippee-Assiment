
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import LocationModule from '../native/LocationModule';

export default function MapScreen() {
  const [places, setPlaces] = useState([]);
  const firstMarkerRef = useRef(null);

  useEffect(() => {
    if (!LocationModule) return;

    LocationModule.getNearbyPlaces()
      .then(data => {
        setPlaces(data);

        // ⏳ Map render hone ke baad callout open
        setTimeout(() => {
          firstMarkerRef.current?.showCallout();
        }, 800);
      })
      .catch(err => console.log('Native error:', err));
  }, []);

  return (
    <MapView
      style={StyleSheet.absoluteFill}
      initialRegion={{
        latitude: 28.6139,
        longitude: 77.2090,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}
    >
      {places.map((p, i) => (
        <Marker
          key={i}
          ref={i === 0 ? firstMarkerRef : null} // 👈 first marker ref
          coordinate={{
            latitude: p.latitude,
            longitude: p.longitude,
          }}
          title={p.name}
          description={`${p.distance} km away`}
        />
      ))}
    </MapView>
  );
}
