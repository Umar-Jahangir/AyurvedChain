"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Leaf,
  TrendingUp,
  TrendingDown,
  Clock,
  Zap,
  Recycle,
  AlertCircle
} from "lucide-react";

export default function ProcessorReports() {
  const router = useRouter();

  const yieldData = [
    {
      process: "Drying",
      progress: 75,
      status: "In Progress",
      statusColor: "bg-green-500",
      estimate: "Est. 2 hours remaining"
    },
    {
      process: "Grinding", 
      progress: 50,
      status: "In Progress",
      statusColor: "bg-green-500",
      estimate: "Est. 4 hours remaining"
    },
    {
      process: "Ready for Lab",
      progress: 90,
      status: "Awaiting",
      statusColor: "bg-yellow-500", 
      estimate: "Awaiting lab processing"
    }
  ];

  const efficiencyMetrics = [
    {
      title: "Overall Efficiency",
      value: "85%",
      change: "+5% vs last month",
      trend: "up",
      icon: Zap
    },
    {
      title: "Avg. Processing Time", 
      value: "3.5 hours",
      change: "-0.5 hours vs last month",
      trend: "down",
      icon: Clock
    },
    {
      title: "Waste Reduction",
      value: "20%", 
      change: "+10% vs last month",
      trend: "up",
      icon: Recycle
    }
  ];

  const goBack = () => {
    router.push("/processor/home");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("processor");
    router.push("/processor/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
          <button 
            onClick={goBack} 
            className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-1" /> 
            Back
          </button>
          <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">AyurChain</span>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 flex-1">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Processor Reports</h1>
          <p className="text-gray-600">Generate yield, efficiency, and volume reports for your operations.</p>
        </div>

        {/* Yield Report Section */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Yield Report</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {yieldData.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">{item.process}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    item.status === "In Progress" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {item.status}
                  </span>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-300 ${
                        item.status === "In Progress" ? "bg-green-500" : "bg-yellow-500"
                      }`}
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600">{item.estimate}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Efficiency Report Section */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Efficiency Report</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {efficiencyMetrics.map((metric, index) => {
              const Icon = metric.icon;
              const isPositiveTrend = metric.trend === "up";
              
              return (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <Icon className="h-6 w-6 text-gray-600" />
                    </div>
                  </div>
                  
                  <h3 className="text-sm font-medium text-gray-600 mb-2">{metric.title}</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{metric.value}</p>
                  
                  <div className="flex items-center space-x-1">
                    {isPositiveTrend ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      isPositiveTrend ? "text-green-600" : "text-red-600"
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}