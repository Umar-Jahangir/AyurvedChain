"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function AfterScanPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center">
      <Card className="w-full max-w-3xl shadow-xl rounded-2xl overflow-hidden">
        {/* Product Image */}
        <Image
          src="/images/herbal-elixir.png"
          alt="Herbal Elixir"
          width={800}
          height={400}
          className="object-cover w-full h-64"
        />

        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Herbal Elixir</CardTitle>
          <CardDescription>Blockchain-verified Ayurvedic Product</CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Product Info */}
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <div className="text-gray-500">Serial Number</div>
            <div className="font-semibold">1234967890</div>
            <div className="text-gray-500">Manufacturing Date</div>
            <div className="font-semibold">2023-01-15</div>
            <div className="text-gray-500">Expiration Date</div>
            <div className="font-semibold">2025-01-14</div>
          </div>

          {/* Origin Story */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Origin Story</h2>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!..." // replace with actual embed URL
              className="w-full h-60 rounded-lg border"
              loading="lazy"
            ></iframe>
            <div className="flex items-start gap-4 mt-4">
              <Image
                src="/images/farmer.png"
                alt="Rajesh Kumar"
                width={60}
                height={60}
                className="rounded-full"
              />
              <div>
                <p className="font-semibold">Rajesh Kumar</p>
                <p className="text-sm text-gray-600">Cultivator of Ayurvedic Herbs</p>
                <p className="text-xs text-gray-500 mt-1">
                  Rajesh Kumar, a third-generation farmer from Kerala, India, cultivates the herbs
                  used in our elixir. His sustainable practices ensure the highest quality.
                </p>
              </div>
            </div>
          </div>

          {/* Quality Check */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Quality Check</h2>
            <div className="flex justify-between text-center">
              <div>
                <p className="font-bold text-green-700 text-lg">99.8%</p>
                <p className="text-xs text-gray-500">Purity</p>
              </div>
              <div>
                <p className="font-bold text-green-700 text-lg">95.5%</p>
                <p className="text-xs text-gray-500">Potency</p>
              </div>
              <div>
                <p className="font-bold text-green-700 text-lg">100%</p>
                <p className="text-xs text-gray-500">Safety</p>
              </div>
            </div>
            <Button className="mt-4 w-full">View Lab Certificate</Button>
          </div>

          {/* Custody Trail */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Custody Trail</h2>
            <ul className="space-y-2">
              {[
                "Harvested - Kerala, India",
                "Processed - Processing Facility",
                "Packaged - Packaging Center",
                "Shipped - Distribution Hub",
              ].map((step, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="text-green-500 w-4 h-4" />
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Ethical & Compliance Proofs */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Ethical & Compliance Proofs</h2>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-green-100 text-green-700">Sustainable Sourcing</Badge>
              <Badge className="bg-green-100 text-green-700">Fair Trade Certified</Badge>
              <Badge className="bg-green-100 text-green-700">Regulatory Compliance</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <p className="text-center text-xs text-gray-400 mt-6">
        © 2023 Ayurvedic Elixir. All rights reserved.
      </p>
    </div>
  );
}
