"use client";

import "@google/model-viewer";

export default function RhinocerosModel() {
  return (
    <model-viewer
      src="/models/Rhinoceros.glb"
      alt="وحيد القرن"
      auto-rotate
      camera-controls
      touch-action="pan-y"
      style={{ width: "100%", height: "100%", backgroundColor: "transparent" }}
    ></model-viewer>
  );
}