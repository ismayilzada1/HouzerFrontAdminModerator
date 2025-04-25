import { Box, FormControl } from "@chakra-ui/react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";


const customIcon = new L.Icon({
    iconUrl: "https://img.icons8.com/fluency/48/order-delivered.png",
    iconSize: [40, 41],
    iconAnchor: [12, 41],
});

type LocationDisplayProps = {
    latitude: number;
    longitude: number;
};

export default function MapDisplayer({
                                         latitude,
                                         longitude,
                                     }: LocationDisplayProps) {
    return (
        <FormControl>
            <Box h="400px" w="100%" borderRadius="md" overflow="hidden">
                <MapContainer
                    center={[latitude, longitude]}
                    zoom={13}
                    style={{ height: "100%", width: "100%" }}
                >
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <Marker position={[latitude, longitude]} icon={customIcon}>
                        <Popup>Property Location</Popup>
                    </Marker>
                </MapContainer>
            </Box>
        </FormControl>
    );
}
