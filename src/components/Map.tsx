import React from 'react';
import PropTypes from 'prop-types';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className }) => {
  return (
    <div
      className={`w-full h-64 ${className}`}
      aria-label="Map location"
      role="region"
    >
      {/* Use a map library or API for rendering map */}
      <p>Map showing location at latitude: {latitude}, longitude: {longitude}</p>
    </div>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number,
  className: PropTypes.string,
};

export default Map;
