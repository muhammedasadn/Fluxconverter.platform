"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInViewPause } from "@/hooks/useInViewPause";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface LiquidGradientProps {
  colors: string[];
  seed?: number;
  speed?: number;
  loop?: number;
  scale?: number;
  turbAmp?: number;
  turbFreq?: number;
  turbIter?: number;
  waveFreq?: number;
  distBias?: number;
  jellify?: boolean;
  ditherMode?: 0 | 1 | 2;
  dither?: number;
  exposure?: number;
  contrast?: number;
  saturation?: number;
  posterSrc: string;
  priority?: boolean;
  className?: string;
}

const VERTEX_SHADER_SRC = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_pixelRatio;
uniform sampler2D u_push_buffer;

uniform vec4 u_colors[8];
uniform int u_colors_length;
uniform float u_seed;
uniform float u_speed;
uniform float u_loop;
uniform float u_scale;
uniform float u_turbAmp;
uniform float u_turbFreq;
uniform float u_turbIter;
uniform float u_waveFreq;
uniform float u_distBias;
uniform float u_jellify;
uniform float u_ditherMode;
uniform float u_dither;
uniform float u_exposure;
uniform float u_contrast;
uniform float u_saturation;

const float GOLDEN_ANGLE = 2.3999632;
const float TAU = 6.28318530;

uvec3 hash3(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z;
    v.y += v.z * v.x;
    v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z;
    v.y += v.z * v.x;
    v.z += v.x * v.y;
    return v;
}

vec3 seedRandom(float seedVal) {
    uvec3 s = uvec3(
        floatBitsToUint(seedVal),
        floatBitsToUint(seedVal * 1.5 + 7.31),
        floatBitsToUint(seedVal * 2.7 + 13.37)
    );
    s = hash3(s);
    return vec3(s) / float(0xFFFFFFFFu);
}

vec3 toLinear(vec3 c) {
    return pow(max(c, 0.0), vec3(2.2));
}

vec3 toSrgb(vec3 c) {
    return pow(clamp(c, 0.0, 1.0), vec3(0.4545));
}

vec3 linearToOklab(vec3 c) {
    float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
    float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
    float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
    l = pow(max(l, 0.0), 1.0/3.0);
    m = pow(max(m, 0.0), 1.0/3.0);
    s = pow(max(s, 0.0), 1.0/3.0);
    return vec3(
        0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    );
}

vec3 oklabToLinear(vec3 c) {
    float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
    float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
    float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
    l = l * l * l;
    m = m * m * m;
    s = s * s * s;
    return vec3(
        +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    );
}

vec3 oklabToLch(vec3 lab) {
    return vec3(lab.x, length(lab.yz), atan(lab.z, lab.y));
}

vec3 lchToOklab(vec3 lch) {
    return vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z));
}

vec3 mixLch(vec3 lab0, vec3 lab1, float t) {
    vec3 lch0 = oklabToLch(lab0);
    vec3 lch1 = oklabToLch(lab1);
    if (lch0.y < 0.05) lch0.z = lch1.z;
    if (lch1.y < 0.05) lch1.z = lch0.z;
    float dh = lch1.z - lch0.z;
    if (dh > 3.14159265) dh -= 6.28318530;
    if (dh < -3.14159265) dh += 6.28318530;
    return lchToOklab(vec3(
        mix(lch0.x, lch1.x, t),
        mix(lch0.y, lch1.y, t),
        lch0.z + dh * t
    ));
}

vec3 getColor(int idx) {
    if (u_colors_length < 1) return vec3(0.0);
    int safeIdx = clamp(idx, 0, u_colors_length - 1);
    return u_colors[safeIdx].rgb;
}

vec3 paletteN(float t, int count) {
    if (count < 1) return vec3(0.0);
    if (count < 2) return toLinear(getColor(0));
    float segmentSize = 1.0 / float(count - 1);
    t = clamp(t, 0.0, 1.0);
    int idx = min(int(floor(t / segmentSize)), count - 2);
    float localT = clamp((t - float(idx) * segmentSize) / segmentSize, 0.0, 1.0);
    vec3 lab0 = linearToOklab(toLinear(getColor(idx)));
    vec3 lab1 = linearToOklab(toLinear(getColor(idx + 1)));
    return oklabToLinear(mixLch(lab0, lab1, localT));
}

float IGN(vec2 uv) {
    return fract(52.9829189 * fract(dot(uv, vec2(0.06711056, 0.00583715))));
}

float quickNoise(vec2 I) {
    return fract(sin(dot(I, vec2(12.9898, 78.233))) * 43758.5453);
}

float getDither(vec2 I, float mode) {
    if (mode < 0.5) return 0.5;
    if (mode < 1.5) return IGN(I);
    return quickNoise(I);
}

vec3 softGamutMap(vec3 linearRgb) {
    float maxC = max(linearRgb.r, max(linearRgb.g, linearRgb.b));
    float minC = min(linearRgb.r, min(linearRgb.g, linearRgb.b));
    if (minC >= 0.0 && maxC <= 1.0) return linearRgb;
    vec3 lab = linearToOklab(max(linearRgb, 0.0));
    float L = clamp(lab.x, 0.0, 1.0);
    float C = length(lab.yz);
    float h = atan(lab.z, lab.y);
    float maxChroma = 0.4 * (1.0 - pow(abs(2.0 * L - 1.0), 2.0));
    if (C > maxChroma * 0.7) {
        float knee = maxChroma * 0.7;
        C = knee + (maxChroma - knee) * tanh((C - knee) / (maxChroma - knee + 0.001));
    }
    return clamp(oklabToLinear(vec3(L, C * cos(h), C * sin(h))), 0.0, 1.0);
}

vec3 applyContrastSaturation(vec3 linearRgb, float contrast, float saturation) {
    vec3 lab = linearToOklab(linearRgb);
    float C = length(lab.yz);
    float h = atan(lab.z, lab.y);
    lab.x = clamp((lab.x - 0.5) * contrast + 0.5, 0.0, 1.0);
    C *= saturation;
    lab.y = C * cos(h);
    lab.z = C * sin(h);
    return oklabToLinear(lab);
}

void main() {
    vec2 fragCoord = v_uv * u_resolution;
    vec2 r = u_resolution;
    vec2 p = (fragCoord * 2.0 - r) / max(r.y, 1.0);

    int colorCount = u_colors_length;
    if (colorCount < 1) {
        fragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
    }

    float t = u_time * 0.3;
    float looping = step(0.5, u_loop);
    float phase = TAU * u_time / max(u_loop, 0.01);
    float radius = u_loop * u_speed * 0.3 / TAU;
    float tA = sin(phase) * radius;
    float tB = (1.0 - cos(phase)) * radius;

    vec3 seedOffset = seedRandom(u_seed);
    vec3 seedOffset2 = seedRandom(u_seed + 100.0);
    float seedAngle = u_seed * GOLDEN_ANGLE;
    vec2 seedPhase = (seedOffset2.xy - 0.5) * TAU;

    float cs = cos(seedAngle);
    float sn = sin(seedAngle);
    mat2 rot = mat2(cs, -sn, sn, cs);
    p = rot * p;

    vec2 pushField = texture(u_push_buffer, v_uv).xy;
    p -= rot * pushField * 2.0;

    float dither = getDither(floor(fragCoord / max(u_pixelRatio, 1.0)), u_ditherMode);

    float totalVal = 0.0;
    float totalWeight = 0.0;
    int turbIter = int(u_turbIter);
    float freq = 1.0 / max(u_turbFreq, 0.01);

    for (float i = 0.0; i < 4.0; i++) {
        float eph = i / 4.0;
        vec2 q = p * u_scale;
        float sq = eph * eph;
        if (u_jellify > 0.5) {
            q.yx *= mix(1.0, 0.5, 1.0 - exp(-sq));
        }
        float a = seedPhase.x;
        float d = seedPhase.y;
        for (int j = 2; j < 13; j++) {
            if (j >= turbIter) break;
            float fj = float(j);
            float t1 = mix(t * u_speed, tA, looping);
            float t2 = mix(t * u_speed, tB, looping);
            q += u_turbAmp * sin(q.yx / freq * fj + t1 + vec2(a, d) + seedOffset.xy * fj) / fj;
            a += cos(fj + d * 1.2 + q.x * 2.0 - t1 + seedOffset2.z + t2 * 0.3 * looping);
            d += sin(fj * q.y + a + seedOffset.z + t1 + seedOffset2.y + t2 * 0.3 * looping);
        }
        float v = 0.5 + 0.5 * sin(length(q.yx + vec2(a, d) * 0.2) * u_waveFreq + i * i + seedOffset.x);
        float weight = smoothstep(0.0, 0.5, eph) * smoothstep(1.0, 0.5, eph);
        totalVal += v * weight;
        totalWeight += weight;
    }

    float val = totalVal / max(totalWeight, 1e-4);
    val = clamp((val - 0.3) / 0.4, 0.0, 1.0);
    val = pow(val, exp(-u_distBias));
    val = clamp(val + (dither - 0.5) * u_dither, 0.0, 1.0);

    vec3 col = paletteN(val, colorCount);
    col *= u_exposure;
    col = applyContrastSaturation(col, u_contrast, u_saturation);
    col = softGamutMap(col);
    col = toSrgb(col);

    fragColor = vec4(col, 1.0);
}
`;

function parseRgbToVec4(input: string): [number, number, number, number] {
  const rgbMatch = input.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (rgbMatch) {
    return [
      Number(rgbMatch[1]) / 255,
      Number(rgbMatch[2]) / 255,
      Number(rgbMatch[3]) / 255,
      1,
    ];
  }
  const hex = input.replace("#", "");
  if (hex.length === 6) {
    return [
      parseInt(hex.slice(0, 2), 16) / 255,
      parseInt(hex.slice(2, 4), 16) / 255,
      parseInt(hex.slice(4, 6), 16) / 255,
      1,
    ];
  }
  return [0, 0, 0, 1];
}

export function LiquidGradient({
  colors,
  seed = 648,
  speed = 0.3,
  loop = 0,
  scale = 0.44,
  turbAmp = 0.6,
  turbFreq = 0.1,
  turbIter = 7,
  waveFreq = 3.8,
  distBias = 0,
  jellify = false,
  ditherMode = 0,
  dither = 0.05,
  exposure = 1.1,
  contrast = 1.1,
  saturation = 1,
  posterSrc,
  priority = false,
  className,
}: LiquidGradientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isInView = useInViewPause(containerRef);
  const reducedMotion = useReducedMotionPreference();
  const [glReady, setGlReady] = useState(false);

  const isInViewRef = useRef(isInView);
  useEffect(() => {
    isInViewRef.current = isInView;
  }, [isInView]);

  useEffect(() => {
    if (reducedMotion || !isInView) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Graceful static fallback on mobile / low-power devices (preserves battery & mobile Lighthouse TBT)
    if (window.innerWidth <= 809) return;
    const isLowPower =
      typeof navigator !== "undefined" &&
      (navigator.hardwareConcurrency ?? 8) <= 2;
    if (isLowPower) return;

    let cancelled = false;
    let cleanupGl: (() => void) | undefined;

    const initWebGL = () => {
      if (cancelled) return;

      const gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        powerPreference: "high-performance",
      });
      if (!gl) return;

      // Avoid burning CPU on headless/software WebGL renderers (e.g. SwiftShader)
      const renderer = String(gl.getParameter(gl.RENDERER) || "");
      if (/SwiftShader|llvmpipe|Software/i.test(renderer)) {
        return;
      }

      const compileShader = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
      const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
      if (!vs || !fs) return;

      const program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return;
      }

      gl.useProgram(program);

      const posBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );

      const posLoc = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      const pushTex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, pushTex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0])
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(program, "u_push_buffer"), 0);

      const flatColors = new Float32Array(8 * 4);
      const clampedCount = Math.min(colors.length, 8);
      for (let i = 0; i < clampedCount; i++) {
        const [r, g, b, a] = parseRgbToVec4(colors[i]);
        flatColors[i * 4] = r;
        flatColors[i * 4 + 1] = g;
        flatColors[i * 4 + 2] = b;
        flatColors[i * 4 + 3] = a;
      }
      gl.uniform4fv(gl.getUniformLocation(program, "u_colors"), flatColors);
      gl.uniform1i(gl.getUniformLocation(program, "u_colors_length"), clampedCount);
      gl.uniform1f(gl.getUniformLocation(program, "u_seed"), seed);
      gl.uniform1f(gl.getUniformLocation(program, "u_speed"), speed);
      gl.uniform1f(gl.getUniformLocation(program, "u_loop"), loop);
      gl.uniform1f(gl.getUniformLocation(program, "u_scale"), scale);
      gl.uniform1f(gl.getUniformLocation(program, "u_turbAmp"), turbAmp);
      gl.uniform1f(gl.getUniformLocation(program, "u_turbFreq"), turbFreq);
      gl.uniform1f(gl.getUniformLocation(program, "u_turbIter"), turbIter);
      gl.uniform1f(gl.getUniformLocation(program, "u_waveFreq"), waveFreq);
      gl.uniform1f(gl.getUniformLocation(program, "u_distBias"), distBias);
      gl.uniform1f(gl.getUniformLocation(program, "u_jellify"), jellify ? 1 : 0);
      gl.uniform1f(gl.getUniformLocation(program, "u_ditherMode"), ditherMode);
      gl.uniform1f(gl.getUniformLocation(program, "u_dither"), dither);
      gl.uniform1f(gl.getUniformLocation(program, "u_exposure"), exposure);
      gl.uniform1f(gl.getUniformLocation(program, "u_contrast"), contrast);
      gl.uniform1f(gl.getUniformLocation(program, "u_saturation"), saturation);

      const resLoc = gl.getUniformLocation(program, "u_resolution");
      const timeLoc = gl.getUniformLocation(program, "u_time");
      const prLoc = gl.getUniformLocation(program, "u_pixelRatio");

      // Match Framer's 0.5x consistent resolutionScale (0.35x on mobile) capped at DPR 2
      const getScale = () => {
        const baseDpr = Math.min(window.devicePixelRatio || 1, 2);
        const resScale = window.innerWidth <= 809 ? 0.35 : 0.5;
        return baseDpr * resScale;
      };
      let dpr = getScale();
      const resize = () => {
        dpr = getScale();
        const rect = container.getBoundingClientRect();
        const w = Math.max(1, Math.floor(rect.width * dpr));
        const h = Math.max(1, Math.floor(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
      };

      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(container);

      let rafId = 0;
      let startTime = performance.now();
      let elapsedOffset = 0;
      let wasPaused = false;
      let firstFrameDrawn = false;
      let lastDraw = 0;

      const render = (now: number) => {
        rafId = requestAnimationFrame(render);
        if (!isInViewRef.current) {
          if (!wasPaused) {
            elapsedOffset += (now - startTime) * 0.001;
            wasPaused = true;
          }
          return;
        }
        if (wasPaused) {
          startTime = now;
          wasPaused = false;
        }
        // Cap mobile shader frame rate at ~30fps
        if (window.innerWidth <= 809 && now - lastDraw < 32) return;
        lastDraw = now;

        const timeSec = elapsedOffset + (now - startTime) * 0.001;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, timeSec);
        gl.uniform1f(prLoc, dpr);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (!firstFrameDrawn) {
          firstFrameDrawn = true;
          setGlReady(true);
        }
      };

      rafId = requestAnimationFrame(render);

      cleanupGl = () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
        gl.deleteTexture(pushTex);
        gl.deleteBuffer(posBuffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    };

    const idleHandle =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(initWebGL, { timeout: 600 })
        : window.setTimeout(initWebGL, 200);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      } else {
        window.clearTimeout(idleHandle);
      }
      cleanupGl?.();
    };
  }, [
    isInView,
    colors,
    seed,
    speed,
    loop,
    scale,
    turbAmp,
    turbFreq,
    turbIter,
    waveFreq,
    distBias,
    jellify,
    ditherMode,
    dither,
    exposure,
    contrast,
    saturation,
    reducedMotion,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("relative h-full w-full overflow-hidden", className)}
    >
      {!priority && (
        <Image
          src={posterSrc}
          alt=""
          fill
          sizes="(max-width: 809px) 100vw, 600px"
          className="object-cover"
        />
      )}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className={cn(
            "relative z-10 block h-full w-full transition-opacity duration-700",
            glReady ? "opacity-100" : "opacity-0"
          )}
        />
      )}
    </div>
  );
}
