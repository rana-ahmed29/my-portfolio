"use client";
import dynamic from "next/dynamic";

const World = dynamic(() => import("./Globe").then((m) => m.World), {
  ssr: false,
});

const colors = ["#06b6d4", "#3b82f6", "#6366f1"];

// arc(order, startLat, startLng, endLat, endLng, altitude)
const arc = (
  order: number,
  startLat: number,
  startLng: number,
  endLat: number,
  endLng: number,
  arcAlt: number,
) => ({
  order,
  startLat,
  startLng,
  endLat,
  endLng,
  arcAlt,
  color: colors[order % colors.length],
});

const globeConfig = {
  pointSize: 4,
  globeColor: "#062056",
  showAtmosphere: true,
  atmosphereColor: "#FFFFFF",
  atmosphereAltitude: 0.1,
  emissive: "#062056",
  emissiveIntensity: 0.1,
  shininess: 0.9,
  polygonColor: "rgba(255,255,255,0.7)",
  ambientLight: "#38bdf8",
  directionalLeftLight: "#ffffff",
  directionalTopLight: "#ffffff",
  pointLight: "#ffffff",
  arcTime: 1000,
  arcLength: 0.9,
  rings: 1,
  maxRings: 3,
  initialPosition: { lat: 22.3193, lng: 114.1694 },
  autoRotate: true,
  autoRotateSpeed: 0.5,
};

const sampleArcs = [
  arc(1, -19.885592, -43.951191, -22.9068, -43.1729, 0.1),
  arc(1, 28.6139, 77.209, 3.139, 101.6869, 0.2),
  arc(1, -19.885592, -43.951191, -1.303396, 36.852443, 0.5),
  arc(2, 1.3521, 103.8198, 35.6762, 139.6503, 0.2),
  arc(2, 51.5072, -0.1276, 3.139, 101.6869, 0.3),
  arc(2, -15.785493, -47.909029, 36.162809, -115.119411, 0.3),
  arc(3, -33.8688, 151.2093, 22.3193, 114.1694, 0.3),
  arc(3, 21.3099, -157.8581, 40.7128, -74.006, 0.3),
  arc(3, -6.2088, 106.8456, 51.5072, -0.1276, 0.3),
  arc(4, 11.986597, 8.571831, -15.595412, -56.05918, 0.5),
  arc(4, -34.6037, -58.3816, 22.3193, 114.1694, 0.7),
  arc(4, 51.5072, -0.1276, 48.8566, -2.3522, 0.1),
  arc(5, 14.5995, 120.9842, 51.5072, -0.1276, 0.3),
  arc(5, 1.3521, 103.8198, -33.8688, 151.2093, 0.2),
  arc(5, 34.0522, -118.2437, 48.8566, -2.3522, 0.2),
  arc(6, -15.432563, 28.315853, 1.094136, -63.34546, 0.7),
  arc(6, 37.5665, 126.978, 35.6762, 139.6503, 0.1),
  arc(6, 22.3193, 114.1694, 51.5072, -0.1276, 0.3),
  arc(7, -19.885592, -43.951191, -15.595412, -56.05918, 0.1),
  arc(7, 48.8566, -2.3522, 52.52, 13.405, 0.1),
  arc(7, 52.52, 13.405, 34.0522, -118.2437, 0.2),
  arc(8, -8.833221, 13.264837, -33.936138, 18.436529, 0.2),
  arc(8, 49.2827, -123.1207, 52.3676, 4.9041, 0.2),
  arc(8, 1.3521, 103.8198, 40.7128, -74.006, 0.5),
  arc(9, 51.5072, -0.1276, 34.0522, -118.2437, 0.2),
  arc(9, 22.3193, 114.1694, -22.9068, -43.1729, 0.7),
  arc(9, 1.3521, 103.8198, -34.6037, -58.3816, 0.5),
  arc(10, -22.9068, -43.1729, 28.6139, 77.209, 0.7),
  arc(10, 34.0522, -118.2437, 31.2304, 121.4737, 0.3),
  arc(10, -6.2088, 106.8456, 52.3676, 4.9041, 0.3),
  arc(11, 41.9028, 12.4964, 34.0522, -118.2437, 0.2),
  arc(11, -6.2088, 106.8456, 31.2304, 121.4737, 0.2),
  arc(11, 22.3193, 114.1694, 1.3521, 103.8198, 0.2),
  arc(12, 34.0522, -118.2437, 37.7749, -122.4194, 0.1),
  arc(12, 35.6762, 139.6503, 22.3193, 114.1694, 0.2),
  arc(12, 22.3193, 114.1694, 34.0522, -118.2437, 0.3),
  arc(13, 52.52, 13.405, 22.3193, 114.1694, 0.3),
  arc(13, 11.986597, 8.571831, 35.6762, 139.6503, 0.3),
  arc(13, -22.9068, -43.1729, -34.6037, -58.3816, 0.1),
  arc(14, -33.936138, 18.436529, 21.395643, 39.883798, 0.3),
];

const GridGlobe = () => {
  return (
    <div className="absolute -left-5 top-36 flex h-full w-full items-center justify-center md:top-40">
      <div className="relative mx-auto h-96 w-full max-w-7xl overflow-hidden px-4">
        {/* bottom fade into the page background */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-40 w-full select-none bg-linear-to-b from-transparent to-black-100" />

        <div className="absolute z-10 h-72 w-full md:h-full">
          <World data={sampleArcs} globeConfig={globeConfig} />
        </div>
      </div>
    </div>
  );
};

export default GridGlobe;
