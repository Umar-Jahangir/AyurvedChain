"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function AfterScanPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      {/* Product Info */}
      <Card className="w-full max-w-md shadow-lg rounded-2xl overflow-hidden">
        <Image
          src="/images/herbal-elixir.png"
          alt="Herbal Elixir"
          width={500}
          height={400}
          className="object-cover"
        />
        <CardHeader>
          <CardTitle className="text-center text-xl font-bold">Herbal Elixir</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Serial Number</span>
            <span className="font-semibold">1234967890</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Manufacturing Date</span>
            <span className="font-semibold">2023-01-15</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Expiration Date</span>
            <span className="font-semibold">2025-01-14</span>
          </div>
          <p className="text-center text-xs text-gray-400 pt-2">
            Powered by a Blockchain Traceability Platform
          </p>
        </CardContent>
      </Card>

      {/* Origin Story */}
      <div className="w-full max-w-2xl mt-10 space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-2">Origin Story</h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!..." // 👉 replace with real map embed URL
            className="w-full h-64 rounded-lg border"
            loading="lazy"
          ></iframe>
          <div className="flex items-center gap-3 mt-4">
            <Image
              src="/images/farmer.png"
              alt="Rajesh Kumar"
              width={48}
              height={48}
              className="rounded-full"
            />
            <div>
              <p className="font-semibold">Rajesh Kumar</p>
              <p className="text-sm text-gray-600">Cultivator of Ayurvedic Herbs</p>
              <p className="text-xs text-gray-500">
                Rajesh Kumar, a third-generation farmer from Kerala, India, meticulously cultivates
                the herbs used in our elixir. His sustainable practices and deep knowledge ensure the
                highest quality ingredients.
              </p>
            </div>
          </div>
        </div>

        {/* Quality Check */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Quality Check</h2>
          <div className="grid grid-cols-3 gap-3 text-center">
            <Card className="p-3">
              <p className="font-bold text-green-600">99.8%</p>
              <p className="text-xs text-gray-500">Purity</p>
            </Card>
            <Card className="p-3">
              <p className="font-bold text-green-600">95.5%</p>
              <p className="text-xs text-gray-500">Potency</p>
            </Card>
            <Card className="p-3">
              <p className="font-bold text-green-600">100%</p>
              <p className="text-xs text-gray-500">Safety</p>
            </Card>
          </div>
          <Button className="mt-3 w-full">View Lab Certificate</Button>
        </div>

        {/* Custody Trail */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Custody Trail</h2>
          <ul className="space-y-2">
            {["Harvested - Kerala, India", "Processed - Processing Facility", "Packaged - Packaging Center", "Shipped - Distribution Hub"].map(
              (step, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="text-green-500 w-4 h-4" />
                  {step}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Ethical & Compliance Proofs */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Ethical & Compliance Proofs</h2>
          <div className="flex flex-wrap gap-3">
            <Badge className="bg-green-100 text-green-700">Sustainable Sourcing</Badge>
            <Badge className="bg-green-100 text-green-700">Fair Trade Certified</Badge>
            <Badge className="bg-green-100 text-green-700">Regulatory Compliance</Badge>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          © 2023 Ayurvedic Elixir. All rights reserved.
        </p>
      </div>
    </div>
  );
}
