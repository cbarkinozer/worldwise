// Public, client-side keys: restrict each one to the site's domains in its console. Empty = keyless dev fallbacks.
window.APP_CONFIG = {
  // Google Cloud key with only "Maps Embed API" enabled (free): embedded Street View ("Işınlan") and satellite view
  googleMapsKey: "",
  // ArcGIS Location Platform key with the basemap privilege: satellite imagery in "Kuşbakışı gör"
  esriKey: "",
  mapStyle: "https://tiles.openfreemap.org/styles/liberty",
};
