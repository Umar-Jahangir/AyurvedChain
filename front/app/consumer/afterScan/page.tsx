"use client";

import { useState } from "react";
import { 
  CheckCircle, 
  MapPin, 
  Calendar, 
  Shield, 
  Award, 
  Leaf, 
  Factory, 
  Truck, 
  Package,
  ExternalLink,
  Star,
  Users,
  Clock
} from "lucide-react";

export default function AfterScanPage() {
  const [activeTab, setActiveTab] = useState('story');

  const qualityMetrics = [
    { label: "Purity", value: "99.8%", color: "from-emerald-500 to-green-600" },
    { label: "Potency", value: "95.5%", color: "from-blue-500 to-indigo-600" },
    { label: "Safety", value: "100%", color: "from-purple-500 to-violet-600" }
  ];

  const custodySteps = [
    { 
      icon: Leaf, 
      title: "Harvested", 
      location: "Maharashtra, India", 
      date: "2025-01-10",
      status: "completed"
    },
    { 
      icon: Factory, 
      title: "Processed", 
      location: "Ayurvedic Processing Facility", 
      date: "2025-01-12",
      status: "completed"
    },
    { 
      icon: Package, 
      title: "Packaged", 
      location: "Quality Packaging Center", 
      date: "2025-04-14",
      status: "completed"
    },
    { 
      icon: Truck, 
      title: "Shipped", 
      location: "Distribution Hub", 
      date: "2025-09-14",
      status: "completed"
    }
  ];

  const TabButton = ({ id, label, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
        isActive 
          ? 'bg-green-600 text-white' 
          : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-600 border border-gray-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-green-600">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Product Image */}
            <div className="flex-shrink-0">
              <div className="relative">
                <div className="w-80 h-80 bg-white/20 backdrop-blur-sm rounded-3xl border border-white/30 flex items-center justify-center">
                  <div className="w-64 h-64 bg-amber-200 rounded-2xl flex items-center justify-center">
                    <Leaf className="w-32 h-32 text-amber-700" />
                  </div>
                </div>
                {/* Verification Badge */}
                <div className="absolute -top-4 -right-4 bg-white rounded-full p-3">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="flex-1 text-white text-center lg:text-left">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
                <Shield className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">Blockchain Verified</span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
                Ayurvedic Herbal Product
              </h1>
              
              <p className="text-xl text-green-100 mb-6">
                Authentic Ayurvedic Formula with Complete Transparency
              </p>

              {/* Key Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold">#1234967890</div>
                  <div className="text-green-100 text-sm">Serial Number</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold">Sep 23, 2025</div>
                  <div className="text-green-100 text-sm">Manufactured</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold">Jan 23, 2027</div>
                  <div className="text-green-100 text-sm">Best Before</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <TabButton id="story" label="Origin Story" isActive={activeTab === 'story'} onClick={setActiveTab} />
          <TabButton id="quality" label="Quality Report" isActive={activeTab === 'quality'} onClick={setActiveTab} />
          <TabButton id="journey" label="Supply Chain" isActive={activeTab === 'journey'} onClick={setActiveTab} />
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {/* Origin Story Tab */}
          {activeTab === 'story' && (
            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100">
              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  The Story Behind Your Ayurvedic Herbal Product
                </h2>
                
                {/* Map Container */}
                <div className="bg-green-50 rounded-2xl p-8 mb-8">
                  <div className="h-80 bg-green-100 rounded-xl flex items-center justify-center border-2 border-dashed border-green-300">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-green-600 mx-auto mb-4" />
                      <p className="text-green-700 font-medium">Interactive Map Coming Soon</p>
                      <p className="text-green-600 text-sm">Maharashtra, India - Origin Location</p>
                    </div>
                  </div>
                </div>

                {/* Farmer Profile */}
                <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center">
                        <Users className="w-12 h-12 text-white" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-2xl font-bold text-gray-900">Rajesh Kumar</h3>
                        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          ✓ Verified Cultivator
                        </div>
                      </div>
                      
                      <p className="text-green-700 font-medium mb-4">Third-Generation Ayurvedic Herb Specialist</p>
                      
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">25+</div>
                          <div className="text-sm text-gray-600">Years Experience</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">500+</div>
                          <div className="text-sm text-gray-600">Herb Varieties</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">100%</div>
                          <div className="text-sm text-gray-600">Organic Methods</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quality Report Tab */}
          {activeTab === 'quality' && (
            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100">
              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  Laboratory Quality Analysis
                </h2>
                
                {/* Quality Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                  {qualityMetrics.map((metric, index) => (
                    <div key={index} className="text-center">
                      <div className="relative mb-6">
                        <div className="w-32 h-32 mx-auto">
                          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                            <circle 
                              cx="60" 
                              cy="60" 
                              r="50" 
                              fill="none" 
                              stroke="#f3f4f6" 
                              strokeWidth="8"
                            />
                            <circle 
                              cx="60" 
                              cy="60" 
                              r="50" 
                              fill="none" 
                              strokeWidth="8"
                              strokeDasharray={`${2 * Math.PI * 50}`}
                              strokeDashoffset={`${2 * Math.PI * 50 * (1 - parseFloat(metric.value) / 100)}`}
                              className={`bg-gradient-to-r ${metric.color}`}
                              style={{
                                stroke: index === 0 ? '#10b981' : index === 1 ? '#3b82f6' : '#8b5cf6'
                              }}
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{metric.label}</h3>
                    </div>
                  ))}
                </div>

                {/* Lab Certificate Button */}
                <div className="text-center">
                  <button className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 transform hover:-translate-y-1">
                    <Award className="w-5 h-5 mr-2" />
                    View Detailed Lab Certificate
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Supply Chain Journey Tab */}
          {activeTab === 'journey' && (
            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100">
              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  Complete Supply Chain Journey
                </h2>
                
                <div className="space-y-6">
                  {custodySteps.map((step, index) => (
                    <div key={index} className="relative">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 relative">
                          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                            <step.icon className="w-8 h-8 text-white" />
                          </div>
                          {index < custodySteps.length - 1 && (
                            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-1 h-12 bg-green-600"></div>
                          )}
                        </div>
                        
                        <div className="ml-8 flex-1">
                          <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                              <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                              <div className="flex items-center text-green-600 text-sm font-medium">
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Completed
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-600">
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-2 text-green-500" />
                                <span>{step.location}</span>
                              </div>
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2 text-green-500" />
                                <span>{new Date(step.date).toLocaleDateString('en-IN', { 
                                  day: 'numeric', 
                                  month: 'short', 
                                  year: 'numeric' 
                                })}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Leaf className="w-8 h-8 text-green-400 mr-2" />
              <span className="text-2xl font-bold">AyurChain</span>
            </div>
            <p className="text-gray-400 mb-4">
              Bringing transparency and trust to Ayurvedic products through blockchain technology
            </p>
            <div className="flex items-center justify-center text-sm text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              Last updated: {new Date().toLocaleDateString()}
            </div>
            <p className="text-xs text-gray-500 mt-4">
              © 2025 AyurChain. All rights reserved. | Powered by Blockchain Technology
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}