var map = L.map('map').setView([-7.60, 110.10], 15);

//OSM LAYER
var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.opensreetmap.org/copyright">OpenStreetMap</a>'
});
osm.addTo(map);

//IMAGERI LAYER
var imagery = L.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',{
        maxZoom: 20,
        subdomains:['mt0','mt1','mt2','mt3']
});
imagery.addTo(map);

//TERRAIN LAYER
var terrain = L.tileLayer('http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',{
        maxZoom: 20,
        subdomains:['mt0','mt1','mt2','mt3']
});
terrain.addTo(map);

// ADD GEOJSON DATA

var rumah = L.geoJSON(rumahdata).addTo(map);
var longsor = L.geoJSON(longsordata).addTo(map);

var spatialdata = L.featureGroup([rumah, longsor]);
spatialdata.addTo(map);

//LAYER CONTROL
var baseMaps = {
	"OSM": osm,
	"satellite": imagery,
    "Topograpic": terrain
};


var overlayMaps = {
	"longsor": longsor,
    "rumah": rumah,
};

map.removeLayer(spatialdata);

var LayerControl = L.control.layers(baseMaps, overlayMaps).addTo(map);