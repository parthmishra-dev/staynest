const mapDiv = document.getElementById("map");

if (mapDiv) {

  const mapToken = mapDiv.dataset.token;
  const lng = parseFloat(mapDiv.dataset.lng);
  const lat = parseFloat(mapDiv.dataset.lat);

  mapboxgl.accessToken = mapToken;

  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/light-v11", // cleaner Airbnb-like style
    center: [lng, lat],
    zoom: 11
  });

  // Zoom + rotation controls
  map.addControl(new mapboxgl.NavigationControl());

  // Airbnb-style popup
  const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
    "<h6 style='margin:0;'>📍 Listing Location</h6><p style='margin:0;'>Exact location after booking</p>"
  );

  // Marker
  const marker = new mapboxgl.Marker({
    color: "#FF385C", // Airbnb red
    scale: 1.2
  })
    .setLngLat([lng, lat])
    .setPopup(popup)
    .addTo(map);

}