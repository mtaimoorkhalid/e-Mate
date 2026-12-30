import { GoogleMap, useLoadScript, MarkerF } from "@react-google-maps/api"
import React from 'react'

const Map = ({ selectedLocation }) => {
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
    })

    const mapRef = React.useRef();

    const onMapLoad = React.useCallback((map) => {
        mapRef.current = map;
    }, [])
    if (loadError) return "Error";
    if (!isLoaded) return "Maps";

    return (
        <>
            <GoogleMap mapContainerStyle={{ height: "800px" }} center={selectedLocation} zoom={15} onLoad={onMapLoad}>
                <MarkerF position={selectedLocation} icon={"http://maps.google.com/mapfiles/ms/icons/green-dot.png"} />
            </GoogleMap>
        </>
    )
}

export default Map