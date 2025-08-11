
export const displayMap=(locations)=>{

mapboxgl.accessToken = 'pk.eyJ1IjoibWVnaGFuYWFkaWdhMTAiLCJhIjoiY21kYm90MDR4MG94YTJpcjJ0cTNobXRodiJ9.SGizTuRPTkHqGdm2lXmLBg';
const map = new mapboxgl.Map({
	container: 'map', // container ID
    style:"mapbox://styles/meghanaadiga10/cmdclbp3g004z01qz8kw59ma8",
    scrollZoom:false
});
const bounds=new mapboxgl.LngLatBounds();

locations.forEach(loc=>{
    const el=document.createElement("div");
    el.className="marker";
    new mapboxgl.Marker({
        element:el,
        anchor:"bottom"
    }).setLngLat(loc.coordinates).addTo(map);
    bounds.extend(loc.coordinates);

    new mapboxgl.Popup({
        offset:30
    }).setLngLat(loc.coordinates).setHTML(`<p>Day ${loc.day}:${loc.description}</p>`).addTo(map);
})

map.fitBounds(bounds,{
        padding:{
            top:250,
            bottom:150,
            left:100,
            right:100
        }
    });
}
