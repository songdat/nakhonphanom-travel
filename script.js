// ======================
// CREATE MAP
// ======================

const map = L.map('map').setView([17.3920, 104.7695], 13);

// ======================
// MAP LAYER
// ======================

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);

// ======================
// TOURIST LOCATION
// ======================

const touristPlace = {
  name: "Wat Phra That Phanom",
  lat: 16.9396,
  lng: 104.7194,
  description: "Famous sacred temple in Nakhon Phanom.",
  audio: "audio/wat.mp3"
};

// ======================
// CREATE MARKER
// ======================

const placeMarker = L.marker([
  touristPlace.lat,
  touristPlace.lng
]).addTo(map);

// ======================
// POPUP CONTENT
// ======================

const popupContent = `
  <div style="width:220px">
    <h3>${touristPlace.name}</h3>

    <p>${touristPlace.description}</p>

    <audio controls style="width:100%">
      <source src="${touristPlace.audio}" type="audio/mpeg">
    </audio>

    <br><br>

    <button onclick="navigateToPlace()">
      Navigate
    </button>
  </div>
`;

// ======================
// BIND POPUP
// ======================

placeMarker.bindPopup(popupContent);

// ======================
// USER LOCATION
// ======================

let userLat = null;
let userLng = null;
let userMarker = null;

// ======================
// GET GPS LOCATION
// ======================

if (navigator.geolocation) {

  navigator.geolocation.getCurrentPosition(

    function(position) {

      userLat = position.coords.latitude;
      userLng = position.coords.longitude;

      // USER MARKER
      userMarker = L.marker([userLat, userLng])
        .addTo(map)
        .bindPopup("You are here")
        .openPopup();

      // MOVE MAP
      map.setView([userLat, userLng], 14);

    },

    function(error) {
      alert("GPS permission denied.");
    }

  );

} else {
  alert("Geolocation not supported.");
}

// ======================
// NAVIGATION LINE
// ======================

let routeLine = null;

function navigateToPlace() {

  if(userLat === null || userLng === null) {
    alert("User location not found yet.");
    return;
  }

  // REMOVE OLD LINE
  if(routeLine) {
    map.removeLayer(routeLine);
  }

  // DRAW LINE
  routeLine = L.polyline([
    [userLat, userLng],
    [touristPlace.lat, touristPlace.lng]
  ], {
    color: 'blue',
    weight: 5
  }).addTo(map);

  // ZOOM TO FIT
  map.fitBounds(routeLine.getBounds());

}