"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Leaf,
  MapPin,
  User,
  Weight,
  Clock
} from "lucide-react";

const medicinalSpecies = [
  { id: 1, name: "Ashwagandha", scientificName: "Withania somnifera", image: "/images/ashwagandha.png" },
  { id: 2, name: "Turmeric", scientificName: "Curcuma longa", image: "/images/turmeric.jpg" },
  { id: 3, name: "Tulsi", scientificName: "Ocimum tenuiflorum", image: "/images/tulsi.jpg" },
  { id: 4, name: "Neem", scientificName: "Azadirachta indica", image: "/images/neem.jpeg" },
  { id: 5, name: "Brahmi", scientificName: "Bacopa monnieri", image: "/images/brahmi.jpg" },
  { id: 6, name: "Amla", scientificName: "Phyllanthus emblica", image: "/images/amla.jpeg" }
];

export default function CollectionDetails() {
  const router = useRouter();
  const [farmer, setFarmer] = useState<any>(null);
  const [selectedSpecies, setSelectedSpecies] = useState<any>(null);
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState<any>(null);
  const [timestamp] = useState(new Date().toISOString());

  useEffect(() => {
    const fetchFarmer = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/farmer/login");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/farmer/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch farmer info");
        const data = await res.json();
        setFarmer(data.user);
      } catch (err) {
        console.error(err);
        router.push("/farmer/login");
      }
    };

    fetchFarmer();
    captureLocation();
  }, [router]);

  const captureLocation = () => {
    if (!navigator.geolocation) {
      setLocation({ latitude: 34.0522, longitude: -118.2437, address: "Kerala, India" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude, address: "Kerala, India" }),
      () => setLocation({ latitude: 34.0522, longitude: -118.2437, address: "Kerala, India" }),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const canSubmit = () => selectedSpecies && quantity && parseFloat(quantity) > 0 && location && farmer;

  const handleSubmit = () => {
    if (!canSubmit()) return;

    const collectionData = {
      speciesName: selectedSpecies.name,
      scientificName: selectedSpecies.scientificName, 
      quantity: parseFloat(quantity),
      unit: "kg",
      latitude: location.latitude,
      longitude: location.longitude,
      timestamp, 
    };

    sessionStorage.setItem("collectionData", JSON.stringify(collectionData));
    router.push("/farmer/confirm-collection");
  };

  if (!farmer) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
          <button onClick={() => router.back()} className="flex items-center text-gray-600 hover:text-green-600">
            <ArrowLeft className="h-5 w-5 mr-1" /> Back
          </button>
          <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">AyurChain</span>
          </div>
          <div className="w-10" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">Collection Details</h1>

        <div className="bg-white rounded-xl p-8 space-y-10">
          {/* Species */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Species</h2>
            <div className="grid grid-cols-3 gap-6">
              {medicinalSpecies.map((species) => (
                <div
                  key={species.id}
                  onClick={() => setSelectedSpecies(species)}
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedSpecies?.id === species.id ? "transform scale-105 border-green-500 shadow-lg" : "hover:transform hover:scale-102 border-gray-200"
                  }`}
                >
                  <div className="rounded-lg overflow-hidden border-2">
                    <div className="aspect-[3/2] bg-gray-100 flex items-center justify-center">
                      <img src={species.image} alt={species.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3 text-center">
                      <h3 className="font-medium text-gray-900 text-sm">{species.name}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quantity / Weight</h2>
            <input
              type="number"
              step="0.1"
              min="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g., 25 kg"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Auto-captured */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Auto-Captured Data</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"><Clock className="h-5 w-5 text-gray-600" /></div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Timestamp</h3>
                  <p className="text-gray-600">{new Date(timestamp).toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"><User className="h-5 w-5 text-gray-600" /></div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Farmer</h3>
                  <p className="text-gray-600">{farmer.displayName}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"><MapPin className="h-5 w-5 text-gray-600" /></div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Location</h3>
                  <p className="text-gray-600">{location ? `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}` : "Getting location..."}</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit()}
            className={`w-full py-3 mt-4 text-white font-semibold rounded-lg ${canSubmit() ? "bg-green-600 hover:bg-green-700" : "bg-gray-300 cursor-not-allowed"}`}
          >
            Submit Collection
          </button>
        </div>
      </main>
    </div>
  );
}
