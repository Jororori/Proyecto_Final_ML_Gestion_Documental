import React from "react";

export default function HomeBottomWave() {
  return (
    <div className="w-100 mt-auto" style={{ lineHeight: 0, pointerEvents: "none" }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-100"
        style={{ height: "40px", display: "block" }}
        preserveAspectRatio="none"
      >
        <path
          d="M0 8 C190 26, 320 55, 490 70 L0 80 Z"
          fill="#F5B82E"
        />
        <path
          d="M0 32 C190 68, 410 40, 670 46 C960 52, 1210 68, 1440 52 L1440 80 L0 80 Z"
          fill="#092751"
        />
        <path
          d="M0 50 C260 72, 520 55, 860 64 C1110 70, 1290 70, 1440 62 L1440 80 L0 80 Z"
          fill="#061C3D"
        />
      </svg>
    </div>
  );
}