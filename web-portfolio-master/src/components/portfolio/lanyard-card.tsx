"use client";

import React from "react";

import Lanyard from "../ui/lanyard";

export function LanyardCard() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      {/* 3D WebGL Lanyard Canvas Container */}
      <div className="relative h-[600px] w-full max-w-[480px] sm:h-[720px] sm:max-w-[560px]">
        <Lanyard
          position={[0, 0, 14]}
          gravity={[0, -40, 0]}
          fov={20}
          frontImage="/me.jpeg"
          backImage={null}
          imageFit="cover"
          lanyardWidth={1.2}
        />
      </div>
    </div>
  );
}
