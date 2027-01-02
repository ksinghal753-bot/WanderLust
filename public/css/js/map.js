mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: "map", // container ID
    center: listing.geometry.coordinates,
    center: coordinates.length === 2 ? coordinates : [77.209, 28.6139],
    zoom: 9 // starting zoom
});

//console.log(coordinates);

//Map marker
const marker = new mapboxgl.Marker({ color: "red" })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(`<h4>${listing.title}</h4><p>Exact location will beprovided after booking</p>`))
    .addTo(map);





