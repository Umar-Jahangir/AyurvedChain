'use client'; // Required for using state (for tabs)

import type { NextPage } from 'next';
import React, { useState } from 'react';

// --- TYPE DEFINITIONS ---
type Qastatus = 'Passed' | 'Failed';

type Metadata = {
  batchId: string;
  product: string;
  quantity: string;
  harvestDate: string;
  processingDate: string;
  qaStatus: Qastatus;
};

type ProvenanceStep = {
  step: string;
  actor: string;
  timestamp: string;
  details: string;
};

// --- MOCK DATA (for Batch #20230815-001) ---
const batchMetadata: Metadata = {
  batchId: '20230815-001',
  product: 'Turmeric Powder',
  quantity: '500 kg',
  harvestDate: '2023-07-15',
  processingDate: '2023-07-20',
  qaStatus: 'Passed',
};

const provenanceTrail: ProvenanceStep[] = [
  { step: 'Harvest', actor: 'Ramesh Patel', timestamp: '2023-07-15 10:00', details: 'Harvested 500 kg of turmeric' },
  { step: 'Processing', actor: 'Ayurvedic Processing Unit', timestamp: '2023-07-20 14:00', details: 'Processed turmeric into powder' },
  { step: 'Quality Check', actor: 'Dr. Priya Sharma', timestamp: '2023-07-25 09:00', details: 'Quality check passed' },
  { step: 'Packaging', actor: 'Packaging Unit', timestamp: '2023-07-26 11:00', details: 'Packaged into 500 units' },
  { step: 'Shipping', actor: 'Delivery Logistics', timestamp: '2023-07-27 15:00', details: 'Shipped to distributor' },
];


// --- UI COMPONENTS ---

// Reusable Header from previous example
const Header: React.FC = () => (
    <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-green-500 rounded-md"></div>
                        <span className="font-bold text-xl text-gray-800">AyurTrace</span>
                    </div>
                    <nav className="hidden md:flex space-x-6">
                        <a href="#" className="text-gray-600 hover:text-gray-900">Dashboard</a>
                        <a href="#" className="text-green-600 font-semibold border-b-2 border-green-600">Batches</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900">Suppliers</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900">Customers</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900">Reports</a>
                    </nav>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white">A</div>
                </div>
            </div>
        </div>
    </header>
);

const MetadataDisplay: React.FC<{ data: Metadata }> = ({ data }) => (
    <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
        <div>
            <p className="text-gray-500">Batch ID</p>
            <p className="font-medium text-gray-800">{data.batchId}</p>
        </div>
        <div>
            <p className="text-gray-500">Product</p>
            <p className="font-medium text-gray-800">{data.product}</p>
        </div>
        <div>
            <p className="text-gray-500">Quantity</p>
            <p className="font-medium text-gray-800">{data.quantity}</p>
        </div>
        <div>
            <p className="text-gray-500">Harvest Date</p>
            <p className="font-medium text-gray-800">{data.harvestDate}</p>
        </div>
        <div>
            <p className="text-gray-500">Processing Date</p>
            <p className="font-medium text-gray-800">{data.processingDate}</p>
        </div>
        <div>
            <p className="text-gray-500">QA Status</p>
            <p>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">{data.qaStatus}</span>
            </p>
        </div>
    </div>
);

const ProvenanceTrailTable: React.FC<{ trail: ProvenanceStep[] }> = ({ trail }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full text-sm">
        <thead className="text-left text-gray-500">
            <tr>
                <th className="p-2 font-medium">Step</th>
                <th className="p-2 font-medium">Actor</th>
                <th className="p-2 font-medium">Timestamp</th>
                <th className="p-2 font-medium">Details</th>
            </tr>
        </thead>
        <tbody className="text-gray-700">
            {trail.map((item, index) => (
                <tr key={index} className="border-t border-gray-200">
                    <td className="p-2 font-medium">{item.step}</td>
                    <td className="p-2">{item.actor}</td>
                    <td className="p-2">{item.timestamp}</td>
                    <td className="p-2">{item.details}</td>
                </tr>
            ))}
        </tbody>
    </table>
  </div>
);


// --- MAIN PAGE COMPONENT ---
const BatchDetailPage: NextPage = () => {
  const [activeTab, setActiveTab] = useState<'provenance' | 'metadata'>('provenance');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Batch #{batchMetadata.batchId}</h1>
            <div className="flex space-x-3">
                <button className="bg-white text-gray-700 font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50">
                    Export Data
                </button>
                <button className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-green-700">
                    View on Blockchain
                </button>
            </div>
        </div>
        
        {/* Main Content Card */}
        <div className="bg-white rounded-lg shadow p-6">
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-6">
                    <button 
                        onClick={() => setActiveTab('metadata')}
                        className={`py-2 px-1 text-sm font-medium ${activeTab === 'metadata' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Metadata
                    </button>
                    <button 
                        onClick={() => setActiveTab('provenance')}
                        className={`py-2 px-1 text-sm font-medium ${activeTab === 'provenance' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Provenance Trail
                    </button>
                </nav>
            </div>

            {/* Tab Content */}
            <div>
                {activeTab === 'metadata' && <MetadataDisplay data={batchMetadata} />}
                {activeTab === 'provenance' && <ProvenanceTrailTable trail={provenanceTrail} />}
            </div>
        </div>

      </main>
    </div>
  );
};

export default BatchDetailPage;

