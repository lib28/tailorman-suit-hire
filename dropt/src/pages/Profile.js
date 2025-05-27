import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './Profile.css';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

function Profile() {
  const [locationData, setLocationData] = useState(null);
  const [position, setPosition] = useState([0, 0]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('locationData'));
    setLocationData(data);
    if (data) {
      setPosition([data.lat, data.lon]);
    }
  }, []);

  if (!locationData) return <div>Loading...</div>;

  return (
    <div className="profileContainer">
      <div className="profileHeader">
        <h1>Location Profile</h1>
        <button className="backButton" onClick={() => window.location.href = '/'}>
          Back to Globe
        </button>
      </div>
      <div className="profileContent">
        <div className="locationCard">
          <h2>{locationData.city}</h2>
          <p className="locationSubtitle">{locationData.state}, {locationData.country}</p>
          <div className="locationDetails">
            <p><strong>Street:</strong> {locationData.street}</p>
            <p><strong>Suburb:</strong> {locationData.suburb}</p>
            <p><strong>Postal Code:</strong> {locationData.postcode}</p>
            <p><strong>Coordinates:</strong> {locationData.lat.toFixed(4)}°, {locationData.lon.toFixed(4)}°</p>
          </div>
        </div>
        <div className="mapCard">
          <MapContainer 
            center={position} 
            zoom={13} 
            style={{ height: '400px', width: '100%', borderRadius: '15px' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={position}>
              <Popup>
                <strong>{locationData.city}</strong><br />
                {locationData.street}<br />
                {locationData.suburb}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default Profile;