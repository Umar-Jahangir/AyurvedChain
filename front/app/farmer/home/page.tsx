"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Leaf, Plus, LogOut, Calendar, Weight, 
  CheckCircle, Clock, Upload, MapPin, Sprout, Package 
} from "lucide-react";

interface Farmer {
  displayName: string;
  username: string;
  language?: string;
  id: string;
}

interface Collection {
  id: number;
  speciesName: string;
  quantity: number;
  unit: string;
  collectedAt: string;
  status: string;
  latitude: number;
  longitude: number;
  onChainTxId?: string | null;
  batchId?: number | null;   // 👈 NEW
  batchCode?: string | null; // 👈 NEW
}

export default function FarmerDashboard() {
  const router = useRouter();
  const [farmer, setFarmer] = useState<Farmer | null>(null);
  const [recentActivity, setRecentActivity] = useState<Collection[]>([]);
  const [allActivity, setAllActivity] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/farmer/login");
      return;
    }

    const fetchData = async () => {
      try {
        // Fetch farmer info
        const profileRes = await fetch("http://localhost:5000/api/farmer/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!profileRes.ok) throw new Error("Failed to fetch farmer info");
        const profileData = await profileRes.json();
        setFarmer(profileData.user);

        // Fetch all collections
        const collectionsRes = await fetch("http://localhost:5000/api/collections", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!collectionsRes.ok) throw new Error("Failed to fetch collections");
        const collectionsData = await collectionsRes.json();

        // Split into recent (last 5) and all
        setAllActivity(collectionsData);
        setRecentActivity(collectionsData.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "SYNCED":
        return { icon: CheckCircle, text: "Synced", className: "text-green-600 bg-green-50", iconClassName: "text-green-600" };
      case "VERIFIED":
        return { icon: CheckCircle, text: "Verified", className: "text-blue-600 bg-blue-50", iconClassName: "text-blue-600" };
      case "PENDING_SYNC":
        return { icon: Clock, text: "Pending Sync", className: "text-orange-600 bg-orange-50", iconClassName: "text-orange-600" };
      default:
        return { icon: Upload, text: "Processing", className: "text-gray-600 bg-gray-50", iconClassName: "text-gray-600" };
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/farmer/login");
  };

  const handleNewHarvest = () => {
    router.push("/farmer/record-harvest");
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-green-600" />
              <span className="text-lg font-bold text-gray-900">AyurChain</span>
            </div>
            <button onClick={handleLogout} className="flex items-center text-gray-600 hover:text-red-600 transition-colors">
              <LogOut className="h-5 w-5 mr-1" />
              <span className="hidden sm:block">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">
              Welcome back, {farmer?.displayName || "Farmer"}!
            </h1>
            <p className="text-green-100 mb-4">Ready to record your latest harvest?</p>
            <button
              onClick={handleNewHarvest}
              className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Plus className="h-5 w-5" />
              <span>Record New Harvest</span>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl mb-6">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-green-600" />
              Recent Activity
            </h2>
          </div>

          <div className="p-6">
            {recentActivity.length === 0 ? (
              <div className="text-center py-8">
                <Sprout className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No harvest records yet</p>
                <p className="text-gray-400 text-sm">Start by recording your first harvest!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const statusConfig = getStatusConfig(activity.status);
                  const SpeciesIcon = Sprout;

                  return (
                    <div
                      key={activity.id}
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-green-200 hover:bg-green-50/30 transition-all cursor-pointer"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                        <SpeciesIcon className="h-6 w-6 text-green-600" />
                      </div>

                      <div className="flex-grow">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-gray-900">{activity.speciesName}</h3>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${statusConfig.className}`}>
                            <statusConfig.icon className={`h-3 w-3 mr-1 ${statusConfig.iconClassName}`} />
                            {statusConfig.text}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center text-sm text-gray-600 gap-4">
                          <div className="flex items-center">
                            <Weight className="h-4 w-4 mr-1" />
                            {activity.quantity} {activity.unit}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {formatDate(activity.collectedAt)}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {activity.latitude.toFixed(4)}, {activity.longitude.toFixed(4)}
                          </div>
                          {activity.batchCode && (
                            <div className="flex items-center">
                              <Package className="h-4 w-4 mr-1" />
                              Batch: {activity.batchCode} ({activity.batchId})
                            </div>
                          )}
                        </div>

                        {activity.onChainTxId && (
                          <div className="mt-2">
                            <span className="text-xs text-gray-400">Tx: {activity.onChainTxId.substring(0, 10)}...</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* All Harvest History */}
        <div className="bg-white rounded-xl">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-green-600" />
              All Harvest Records
            </h2>
          </div>

          <div className="p-6">
            {allActivity.length === 0 ? (
              <div className="text-center py-8">
                <Sprout className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No harvest records yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {allActivity.map((activity) => {
                  const statusConfig = getStatusConfig(activity.status);
                  const SpeciesIcon = Sprout;

                  return (
                    <div
                      key={activity.id}
                      className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-green-200 hover:bg-green-50/30 transition-all cursor-pointer"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                        <SpeciesIcon className="h-6 w-6 text-green-600" />
                      </div>

                      <div className="flex-grow">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-gray-900">{activity.speciesName}</h3>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${statusConfig.className}`}>
                            <statusConfig.icon className={`h-3 w-3 mr-1 ${statusConfig.iconClassName}`} />
                            {statusConfig.text}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center text-sm text-gray-600 gap-4">
                          <div className="flex items-center">
                            <Weight className="h-4 w-4 mr-1" />
                            {activity.quantity} {activity.unit}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {formatDate(activity.collectedAt)}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {activity.latitude.toFixed(4)}, {activity.longitude.toFixed(4)}
                          </div>
                          {activity.batchCode && (
                            <div className="flex items-center">
                              <Package className="h-4 w-4 mr-1" />
                              Batch: {activity.batchCode} ({activity.batchId})
                            </div>
                          )}
                        </div>

                        {activity.onChainTxId && (
                          <div className="mt-2">
                            <span className="text-xs text-gray-400">Tx: {activity.onChainTxId.substring(0, 10)}...</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}