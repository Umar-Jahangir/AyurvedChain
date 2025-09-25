'use client';

import React, { useState } from 'react';
import { Leaf, Shield, Factory, Smartphone, Eye, Award, TrendingUp, Users, MapPin, FlaskConical, Menu, X, Package } from 'lucide-react';
import Link from "next/link";
import { useRouter } from "next/navigation";   // ✅ add this

const AyurvedaLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-xl font-bold text-gray-900">AyurChain</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <nav className="flex space-x-8">
                <a href="#solution" className="text-gray-600 hover:text-green-600 transition-colors">Our Solution</a>
                <a href="#how-it-works" className="text-gray-600 hover:text-green-600 transition-colors">How It Works</a>
                <a href="#businesses" className="text-gray-600 hover:text-green-600 transition-colors">For Businesses</a>
                <a href="#consumers" className="text-gray-600 hover:text-green-600 transition-colors">For Consumers</a>
                <a href="#contact" className="text-gray-600 hover:text-green-600 transition-colors">Contact</a>
              </nav>
              <div className="flex items-center space-x-4">
                <Link href="/signup">
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
                    Sign Up
                  </button>
                </Link>
              </div>
            </div>
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-green-600 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a href="#solution" className="block py-2 text-gray-600 hover:text-green-600 transition-colors">Our Solution</a>
              <a href="#how-it-works" className="block py-2 text-gray-600 hover:text-green-600 transition-colors">How It Works</a>
              <a href="#businesses" className="block py-2 text-gray-600 hover:text-green-600 transition-colors">For Businesses</a>
              <a href="#consumers" className="block py-2 text-gray-600 hover:text-green-600 transition-colors">For Consumers</a>
              <a href="#contact" className="block py-2 text-gray-600 hover:text-green-600 transition-colors">Contact</a>
              <div className="pt-4 space-y-2">
                <button className="block w-full text-left py-2 text-gray-600 hover:text-green-600 transition-colors font-medium">
                  Login
                </button>
                <button className="block w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Verifiable Purity for India's <span className="text-green-600">Ayurvedic Heritage</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A blockchain-powered platform for end-to-end traceability of medicinal herbs, 
              ensuring authenticity from farm to shelf.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
                onClick={() => router.push("/consumer/scan")}   // ✅ navigate to consumer/scan/page.tsx
              >
                Scan QR Code
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="bg-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Addressing Critical Challenges in Ayurvedic Supply Chains
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-50 p-6 rounded-xl">
                <Eye className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Lack of Authenticity</h3>
                <p className="text-gray-600">Consumers struggle to verify the purity and origin of medicinal herbs</p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-green-50 p-6 rounded-xl">
                <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Opaque Supply Chains</h3>
                <p className="text-gray-600">Limited visibility into sourcing and processing creates trust issues</p>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-green-50 p-6 rounded-xl">
                <Leaf className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Unsustainable Sourcing</h3>
                <p className="text-gray-600">Lack of traceability makes it difficult to ensure ethical harvesting practices</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Complete transparency from farm to consumer through blockchain technology</p>
          </div>
          <div className="grid md:grid-cols-6 gap-10 px-4">
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Collection</h3>
              <p className="text-gray-600">Farmers log geo-tagged harvests on-chain</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Factory className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing</h3>
              <p className="text-gray-600">Processing facilities add drying, grinding, steps to the blockchain</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <FlaskConical className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Laboratory</h3>
              <p className="text-gray-600">Independent labs verify quality, purity, and authenticity with certified results</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Manufacturer</h3>
              <p className="text-gray-600">Final products are created with complete ingredient traceability and QR codes</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verification</h3>
              <p className="text-gray-600">Smart contracts validate quality and compliance</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Consumer</h3>
              <p className="text-gray-600">Consumers scan QR codes to view the full story</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="consumers"></section>
      <section id="businesses" className="bg-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Features & Value Proposition</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-16">
            {/* For Businesses */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">For Businesses</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Traceability</h4>
                    <p className="text-gray-600">Gain end-to-end visibility and a tamper-proof audit trail</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Award className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Automated Compliance</h4>
                    <p className="text-gray-600">Ensure regulatory compliance with smart contracts</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <TrendingUp className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Analytics</h4>
                    <p className="text-gray-600">Access real-time dashboards for supply chain insights</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Consumers */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">For Consumers</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <FlaskConical className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Authenticity</h4>
                    <p className="text-gray-600">Verify the purity and origin of your products</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Shield className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Trust</h4>
                    <p className="text-gray-600">Build confidence with transparent, verifiable data</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Leaf className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Sustainability</h4>
                    <p className="text-gray-600">Support ethical sourcing and conservation efforts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <blockquote className="text-xl text-gray-700 mb-6">
              "This platform helped us build consumer trust and gain a competitive edge in the market. 
              The transparency and authenticity verification has transformed how we operate."
            </blockquote>
            <div className="text-green-600 font-semibold">- Leading Ayurvedic Manufacturer</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-6 w-6 text-green-600" />
                <span className="text-lg font-bold">AyurChain</span>
              </div>
              <p className="text-gray-400">Bringing transparency to India's Ayurvedic heritage through blockchain technology.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">For Businesses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">For Consumers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Documentation</a></li>
              </ul>
            </div>
            <div id="contact">
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">hello@ayurchain.com</a></li>
                <li><a href="#" className="hover:text-white transition-colors">+91 98765 43210</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AyurChain. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AyurvedaLanding;