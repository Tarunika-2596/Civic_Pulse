import { Marker, Popup } from 'react-leaflet';
import MapPopup from './MapPopup';

const MapMarker = ({ issue }) => {
  const lat = issue?.location?.lat;
  const lng = issue?.location?.lng;

  if (typeof lat !== 'number' || typeof lng !== 'number') return null;

  return (
    <Marker position={[lat, lng]}>
      <Popup>
        <MapPopup issue={issue} />
      </Popup>
    </Marker>
  );
};

export default MapMarker;
