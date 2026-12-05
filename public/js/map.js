
   

    const map = new mapboxgl.Map({
         accessToken:TokkenForMap,
        container: 'map', // container ID
        center: [-71.06776, 42.35816], // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9, // starting zoom
        style:"mapbox://styles/mapbox/streets-v12",
    });

