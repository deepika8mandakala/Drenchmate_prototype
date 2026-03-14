"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Scene = dynamic(() => import("./Product3DScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full aspect-[4/3] max-w-2xl mx-auto rounded-2xl bg-drench-cream border border-drench-green/10 flex items-center justify-center">
      <span className="text-drench-green font-medium">Loading 3D model...</span>
    </div>
  ),
});

export default function Product3D() {
  return (
    <div className="rounded-2xl bg-white border border-drench-green/10 p-6 sm:p-8 shadow-lg overflow-hidden">
      <h3 className="font-display text-xl font-semibold text-gray-900">3D Product Visualization</h3>
      <p className="mt-1 text-gray-600 text-sm">Explore the device: storage, reservoir, soaking chamber, tray, display.</p>
      <div className="mt-6 w-full aspect-[4/3] max-w-2xl mx-auto rounded-xl overflow-hidden bg-gray-100 relative">
        <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center text-drench-green">Loading...</div>}>
          <Scene />
        </Suspense>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 justify-center text-xs text-gray-500">
        <span>Seed compartments</span>
        <span>•</span>
        <span>Water reservoir</span>
        <span>•</span>
        <span>Soaking chamber</span>
        <span>•</span>
        <span>Dispensing tray</span>
        <span>•</span>
        <span>Touch panel</span>
      </div>
    </div>
  );
}
