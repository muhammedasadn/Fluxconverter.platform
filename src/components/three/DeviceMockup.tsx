"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export type MockupAngle = "right" | "left" | "straight";
export type MockupOrientation = "vertical" | "horizontal";

interface AnglePreset {
  matrix: string;
  height: number;
  offsetX: number;
  offsetY: number;
  borderRadius: number;
  frameSrc: string;
}

const ANGLE_PRESETS: Record<MockupAngle, AnglePreset> = {
  right: {
    matrix:
      "matrix3d(0.76631993, 0.04182064, 0, 0.00009316, 0, 0.9743346, 0, 0, 0, 0, 1, 0, 43.03649635, 11.63117871, 0, 1)",
    height: 874,
    offsetX: 26,
    offsetY: 0,
    borderRadius: 40,
    frameSrc: "/assets/frames/iphone-right-blue.png",
  },
  left: {
    matrix:
      "matrix3d(0.70722764, -0.03817134, 0, -0.00008994, 0.00013572, 0.94225492, 0, 0.00000365, 0, 0, 1, 0, 37.16788321, 25.75475285, 0, 1)",
    height: 874,
    offsetX: 0,
    offsetY: 0,
    borderRadius: 45,
    frameSrc: "/assets/frames/iphone-left-blue.png",
  },
  straight: {
    matrix:
      "matrix3d(0.91970803, 0, 0, 0, 0, 0.91340451, 0, 0, 0, 0, 1, 0, 16.62773723, 38.36061684, 0, 1)",
    height: 874,
    offsetX: -1,
    offsetY: 0,
    borderRadius: 40,
    frameSrc: "/assets/frames/iphone-straight-blue.png",
  },
};

export interface DeviceMockupProps {
  angle?: MockupAngle;
  orientation?: MockupOrientation;
  scale?: number;
  screenSrc: string;
  screenAlt: string;
  priority?: boolean;
  className?: string;
}

/**
 * Pixel-faithful reproduction of Framer's Device_Mockups_3 iPhone 17 Pro Deep Blue frame
 * with exact CSS matrix3d perspective transform on the screen layer.
 */
export function DeviceMockup({
  angle = "right",
  orientation = "vertical",
  scale = 1,
  screenSrc,
  screenAlt,
  priority = false,
  className,
}: DeviceMockupProps) {
  const preset = ANGLE_PRESETS[angle];
  const baseWidth = 402;
  const baseHeight = preset.height;
  const scaledW = baseWidth * scale;
  const scaledH = baseHeight * scale;
  const isHorizontal = orientation === "horizontal";

  const containerW = isHorizontal ? scaledH : scaledW;
  const containerH = isHorizontal ? scaledW : scaledH;

  return (
    <div
      className={cn("relative overflow-visible select-none", className)}
      style={{ width: containerW, height: containerH }}
    >
      <div
        style={{
          width: containerW,
          height: containerH,
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <div
          style={{
            width: scaledW,
            height: scaledH,
            transform: isHorizontal
              ? `translateY(${scaledW}px) rotate(-90deg)`
              : "none",
            transformOrigin: "0 0",
          }}
        >
          <div
            style={{
              width: baseWidth,
              height: baseHeight,
              transform: `scale(${scale})`,
              transformOrigin: "0 0",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          >
            {/* 3D Perspective Warped App Screen */}
            <div
              style={{
                width: baseWidth,
                height: baseHeight,
                transform: `translate(${preset.offsetX}px, ${preset.offsetY}px) ${preset.matrix}`,
                transformOrigin: "0 0",
                borderRadius: preset.borderRadius,
                overflow: "hidden",
                backgroundColor: "#0a0a0a",
              }}
            >
              <Image
                src={screenSrc}
                alt={screenAlt}
                width={780}
                height={1688}
                priority={priority}
                sizes="(max-width: 809px) 280px, 420px"
                className="block h-full w-full object-cover object-top"
              />
            </div>

            {/* Deep Blue iPhone 17 Pro Hardware Bezel Overlay */}
            <Image
              src={preset.frameSrc}
              alt=""
              width={804}
              height={1748}
              priority={priority}
              aria-hidden="true"
              sizes="(max-width: 809px) 280px, 420px"
              className="pointer-events-none absolute top-0 left-0 h-[874px] w-[402px] object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
