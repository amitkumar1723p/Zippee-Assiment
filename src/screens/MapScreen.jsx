//  import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import MapView, { Marker } from 'react-native-maps';
// import LocationModule from '../native/LocationModule';

// export default function MapScreen() {
//   const [places, setPlaces] = useState([]);

//   useEffect(() => {
//     LocationModule.getNearbyPlaces()
//       .then(setPlaces)
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <MapView
//       style={StyleSheet.absoluteFill}
//       initialRegion={{
//         latitude: 28.6139,
//         longitude: 77.2090,
//         latitudeDelta: 0.05,
//         longitudeDelta: 0.05,
//       }}
//     >
//       {places.map((p, i) => (
//         <Marker
//           key={i}
//           coordinate={{ latitude: p.latitude, longitude: p.longitude }}
//           title={p.name}
//           description={`${p.distance} km away`}
//         />
//       ))}
//     </MapView>
//   );
// }




import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import LocationModule from '../native/LocationModule';

export default function MapScreen() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    if (!LocationModule) return;

    LocationModule.getNearbyPlaces()
      .then(setPlaces)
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
