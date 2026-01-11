import L from 'leaflet';

// Ring icon SVG for venues
const ringIconSvg = `
<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <circle cx="16" cy="16" r="12" fill="#D4AF37" stroke="#1A1A1A" stroke-width="2" filter="url(#glow)"/>
  <circle cx="16" cy="16" r="6" fill="none" stroke="#1A1A1A" stroke-width="2"/>
</svg>
`;

// Highlighted ring icon SVG for selected venue
const ringIconHighlightedSvg = `
<svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="strongGlow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <circle cx="20" cy="20" r="16" fill="#D4AF37" stroke="#1A1A1A" stroke-width="3" filter="url(#strongGlow)"/>
  <circle cx="20" cy="20" r="8" fill="none" stroke="#1A1A1A" stroke-width="3"/>
  <circle cx="20" cy="20" r="4" fill="#1A1A1A"/>
</svg>
`;

// Shield icon SVG for user location
const userLocationSvg = `
<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="userGlow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <path d="M16 2 L26 8 L26 18 C26 24 16 30 16 30 C16 30 6 24 6 18 L6 8 Z" 
        fill="#2F3E2F" stroke="#D4AF37" stroke-width="2" filter="url(#userGlow)"/>
  <circle cx="16" cy="14" r="4" fill="#D4AF37"/>
</svg>
`;

// Create Leaflet icons
export const createRingIcon = () => {
  return L.divIcon({
    html: ringIconSvg,
    className: 'custom-ring-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
};

export const createRingIconHighlighted = () => {
  return L.divIcon({
    html: ringIconHighlightedSvg,
    className: 'custom-ring-icon-highlighted',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  });
};

export const createUserLocationIcon = () => {
  return L.divIcon({
    html: userLocationSvg,
    className: 'custom-user-location-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 30],
    popupAnchor: [0, -30],
  });
};

// CSS styles for the custom icons
export const mapIconStyles = `
.custom-ring-icon,
.custom-ring-icon-highlighted,
.custom-user-location-icon {
  background: none !important;
  border: none !important;
}

.custom-ring-icon svg,
.custom-ring-icon-highlighted svg,
.custom-user-location-icon svg {
  drop-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.custom-ring-icon-highlighted {
  z-index: 1000 !important;
}

.custom-ring-icon:hover svg,
.custom-ring-icon-highlighted:hover svg {
  filter: brightness(1.1);
}
`;