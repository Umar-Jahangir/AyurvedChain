"use client"

import { useState } from "react"
import { Leaf, QrCode, Search, Camera, Shield, Award, Users, CheckCircle, X, Menu } from "lucide-react"

export default function ConsumerPortal() {
  const [batchToken, setBatchToken] = useState("")
  const [isScanning, setIsScanning] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleQRScan = () => {
    setIsScanning(true)
    // Simulate QR code scanning
    setTimeout(() => {
      const mockBatchTokens = ["AYU-ASH-0001", "AYU-IMM-0001", "AYU-TUR-0001"]
      const randomToken = mockBatchTokens[Math.floor(Math.random() * mockBatchTokens.length)]
      setBatchToken(randomToken)
      setIsScanning(false)
      // Navigate to afterScan page
      window.location.href = '/consumer/afterScan'
    }, 2000)
  }

  const handleVerify = () => {
    if (batchToken) {
      // Navigate to afterScan with token
      window.location.href = `/consumer/afterScan?token=${batchToken}`
    }
  }

  const verificationSteps = [
    {
      icon: QrCode,
      title: "Scan QR Code",
      description: "Use your phone camera to scan the unique QR code"
    },
    {
      icon: Search,
      title: "View Journey",
      description: "Access complete product traceability data"
    },
    {
      icon: CheckCircle,
      title: "Verify Authenticity",
      description: "Confirm purity with blockchain verification"
    }
  ]

  const trustFeatures = [
    {
      icon: Shield,
      title: "Blockchain Verified",
      description: "Immutable authenticity records"
    },
    {
      icon: Award,
      title: "Lab Certified",
      description: "Independent quality testing"
    },
    {
      icon: Users,
      title: "Farmer Verified",
      description: "Direct sourcing transparency"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-xl font-bold text-black">AyurChain</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <nav className="flex space-x-8">
                <a href="/#solution" className="text-black hover:text-green-600 transition-colors">Our Solution</a>
                <a href="/#how-it-works" className="text-black hover:text-green-600 transition-colors">How It Works</a>
                <a href="/#businesses" className="text-black hover:text-green-600 transition-colors">For Businesses</a>
                <a href="/#contact" className="text-black hover:text-green-600 transition-colors">Contact</a>
              </nav>
              <div className="flex items-center space-x-4">
                <button className="text-black hover:text-green-600 transition-colors font-medium">
                  Login
                </button>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
                  Sign Up
                </button>
              </div>
            </div>
            
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-black hover:text-green-600 transition-colors"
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
              <a href="/#solution" className="block py-2 text-black hover:text-green-600 transition-colors">Our Solution</a>
              <a href="/#how-it-works" className="block py-2 text-black hover:text-green-600 transition-colors">How It Works</a>
              <a href="/#businesses" className="block py-2 text-black hover:text-green-600 transition-colors">For Businesses</a>
              <a href="/#contact" className="block py-2 text-black hover:text-green-600 transition-colors">Contact</a>
              <div className="pt-4 space-y-2">
                <button className="block w-full text-left py-2 text-black hover:text-green-600 transition-colors font-medium">
                  Login
                </button>
                <button className="block w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors text-center">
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
            <div className="inline-flex items-center bg-green-100 text-green-600 px-6 py-3 rounded-full text-sm font-semibold mb-8">
              <Shield className="w-4 h-4 mr-2" />
              Blockchain-Verified Products
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Verify Your <span className="text-green-600">Herbal Product</span>
            </h1>
            
            <p className="text-xl text-black mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover the complete journey of your Ayurvedic product from farm to shelf. 
              Scan the QR code or enter your batch token to access verified authenticity data.
            </p>
          </div>
        </div>
      </section>

      {/* Main Verification Section */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* QR Scanner */}
            <div className="bg-white border-2 border-green-200 rounded-3xl p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-6">
                  <QrCode className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-black mb-3">QR Code Scanner</h2>
                <p className="text-black">Use your camera to scan the QR code on your product package</p>
              </div>

              <div className="flex flex-col items-center gap-6">
                <div className="w-64 h-64 border-3 border-dashed border-green-300 rounded-2xl flex items-center justify-center bg-green-50">
                  {isScanning ? (
                    <div className="text-center">
                      <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-black font-medium">Scanning QR Code...</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Camera className="h-16 w-16 text-green-600 mx-auto mb-4" />
                      <p className="text-black font-medium">Camera Preview</p>
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={handleQRScan} 
                  disabled={isScanning}
                  className="bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  <QrCode className="mr-3 h-6 w-6" />
                  {isScanning ? "Scanning..." : "Start QR Scanner"}
                </button>
              </div>
            </div>

            {/* Manual Input */}
            <div className="bg-white border-2 border-green-200 rounded-3xl p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-6">
                  <Search className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-black mb-3">Manual Verification</h2>
                <p className="text-black">Enter the batch token manually if you can't scan the QR code</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label htmlFor="batchToken" className="block text-black font-semibold mb-3">
                    Batch Token
                  </label>
                  <input
                    id="batchToken"
                    value={batchToken}
                    onChange={(e) => setBatchToken(e.target.value)}
                    placeholder="Enter batch token (e.g., AYU-ASH-0001)"
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl text-center text-lg text-black focus:outline-none focus:border-green-600 transition-colors"
                  />
                </div>
                
                <button 
                  onClick={handleVerify} 
                  disabled={!batchToken}
                  className="w-full bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Search className="mr-3 h-6 w-6" />
                  Verify Product
                </button>
              </div>
            </div>
          </div>

          {/* Demo Tokens */}
          <div className="mt-12 text-center">
            <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-100">
              <p className="text-black font-semibold mb-4 text-lg">Try these demo batch tokens:</p>
              <div className="flex flex-wrap justify-center gap-4">
                {["AYU-ASH-0001", "AYU-IMM-0001", "AYU-TUR-0001"].map((token) => (
                  <button
                    key={token}
                    onClick={() => setBatchToken(token)}
                    className="bg-white text-green-600 border-2 border-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-colors"
                  >
                    {token}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Leaf className="h-8 w-8 text-green-600" />
                <span className="text-xl font-bold">AyurChain</span>
              </div>
              <p className="text-gray-300 leading-relaxed">Bringing transparency to India's Ayurvedic heritage through blockchain technology.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6">Company</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-green-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">Team</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6">Product</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-green-600 transition-colors">For Businesses</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">For Consumers</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">API Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-green-600 transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">hello@ayurchain.com</a></li>
                <li><a href="#" className="hover:text-green-600 transition-colors">+91 98765 43210</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AyurChain. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}