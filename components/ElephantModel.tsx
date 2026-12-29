"use client";

import { useEffect } from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        "auto-rotate"?: boolean;
        "camera-controls"?: boolean;
        ar?: boolean;
        "shadow-intensity"?: string;
      };
    }
  }
}

export default function ElephantModel({
  src = "/models/elephant.glb",
  alt = "3D product model",
}: {
  src?: string;
  alt?: string;
}) {
  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  return (
    <div style={{ width: "100%", height: "500px", borderRadius: "12px", overflow: "hidden" }}>
      <model-viewer
        src={src}
        alt={alt}
        auto-rotate
        camera-controls
        ar
        shadow-intensity="1"
        style={{ width: "100%", height: "100%" }}
      ></model-viewer>
    </div>
  );
}