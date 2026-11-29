"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type AnimatedSmokeProps = {
  className?: string;
  /** Overall density 0–1 */
  smokeDensity?: number;
  /** Noise scale */
  smokeScale?: number;
  /** Internal turbulence */
  smokeTurbulence?: number;
  /** Alpha multiplier */
  smokeOpacity?: number;
  /** Base animation speed */
  smokeSpeed?: number;
  /** Cursor vortex radius (uv space) */
  vortexRadius?: number;
  /** Curl intensity */
  vortexStrength?: number;
  /** Directional push from cursor velocity */
  windStrength?: number;
  /** How long trail samples persist */
  trailPersistence?: number;
  /** How fast field recovers when idle */
  recoverySpeed?: number;
  tone?: "dark" | "light";
  scrollLinked?: boolean;
  /** 1 = only right side */
  sideBias?: number;
  interactive?: boolean;
  /** @deprecated use smokeDensity */
  intensity?: number;
  /** @deprecated use smokeSpeed */
  speed?: number;
  opacity?: number;
};

const VERT = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform vec2 u_res;
uniform float u_density;
uniform float u_scale;
uniform float u_turbulence;
uniform float u_opacity;
uniform float u_speed;
uniform float u_scroll;
uniform float u_mobile;
uniform float u_tone;
uniform float u_sideBias;
uniform float u_vortexRadius;
uniform float u_vortexStrength;
uniform float u_windStrength;

// Trail: xy = uv, zw = velocity (uv/frame-ish)
uniform vec4 u_trail[8];
uniform float u_trailStr[8];

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 p, int octaves) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 7; i++) {
    if (i >= octaves) break;
    v += a * noise(p);
    p = m * p * 2.03;
    a *= 0.5;
  }
  return v;
}

// Dense volumetric smoke sample
float denseSmoke(vec2 p, float t, float turb, int octaves) {
  vec2 q = vec2(
    fbm(p + vec2(0.0, t * 0.045), octaves),
    fbm(p + vec2(5.4, 1.3) + vec2(t * 0.03, -t * 0.025), octaves)
  );
  vec2 r = vec2(
    fbm(p + 3.6 * q + vec2(1.7, 9.2) + turb * 0.4 + vec2(-t * 0.02, t * 0.028), octaves),
    fbm(p + 3.6 * q + vec2(8.3, 2.8) + turb * 0.3 + vec2(t * 0.025, t * 0.015), octaves)
  );
  float f = fbm(p + 3.8 * r, octaves);
  float ridge = 1.0 - abs(fbm(p * 1.25 + r * 1.8 - t * 0.02, max(3, octaves - 1)) * 2.0 - 1.0);
  ridge = pow(ridge, 2.1);
  float body = mix(f, ridge, 0.32 + turb * 0.15);
  float clumps = smoothstep(0.28, 0.78, body);
  clumps = pow(clumps, 1.15);
  return clumps;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  float t = u_time * u_speed;
  int octaves = u_mobile > 0.5 ? 4 : 6;

  // --- B. Cursor-driven vortex field (local curl + wind) ---
  vec2 displace = vec2(0.0);
  float turbBoost = 0.0;

  for (int i = 0; i < 8; i++) {
    float str = u_trailStr[i];
    if (str < 0.001) continue;

    vec2 c = (u_trail[i].xy - 0.5) * vec2(aspect, 1.0);
    vec2 vel = u_trail[i].zw * vec2(aspect, 1.0);
    vec2 d = p - c;
    float dist = length(d);
    float R = u_vortexRadius * mix(1.0, 0.75, u_mobile);
    float falloff = smoothstep(R, 0.0, dist);
    falloff *= falloff;

    vec2 tangential = vec2(-d.y, d.x);
    float tLen = length(tangential);
    if (tLen > 0.0001) tangential /= tLen;
    float spin = length(vel) * 18.0 + 0.35;
    float sense = sign(vel.x * d.y - vel.y * d.x);
    if (abs(sense) < 0.01) sense = 1.0;

    vec2 vortex = tangential * sense * spin * u_vortexStrength * falloff * str;
    vec2 wind = vel * 14.0 * u_windStrength * falloff * str;
    vec2 radial = (dist > 0.0001 ? d / dist : vec2(0.0)) * length(vel) * 6.0 * falloff * str;

    displace += vortex + wind + radial * 0.35;
    turbBoost += falloff * str * length(vel) * 12.0;
  }

  float dMag = length(displace);
  if (dMag > 0.55) displace *= 0.55 / dMag;

  vec2 sampleP = p - displace;

  vec2 pivot = vec2(0.34 * aspect, 0.02);
  float ang = t * 0.048;
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 local = rot * (sampleP - pivot);

  float sc = u_scale;
  float turb = u_turbulence + turbBoost * 0.35;

  float s1 = denseSmoke(local * sc * 1.15 + vec2(0.2, 0.0), t, turb, octaves);
  float s2 = denseSmoke(local * sc * 1.55 + vec2(-1.1, 0.7), t * 0.92 + 7.0, turb * 1.1, octaves);
  float s3 = denseSmoke(local * sc * 0.85 + vec2(0.8, -0.9), t * 0.7 + 14.0, turb * 0.8, max(3, octaves - 1));

  float smoke = clamp(s1 * 0.55 + s2 * 0.4 + s3 * 0.32, 0.0, 1.0);

  vec2 blobC = vec2(0.72, 0.48);
  vec2 blobD = (uv - blobC) / vec2(0.38, 0.42);
  float blob = 1.0 - smoothstep(0.35, 1.05, length(blobD));
  float rightGate = smoothstep(0.45, 0.62, uv.x);
  float spatial = blob * rightGate;
  spatial = mix(1.0, spatial, clamp(u_sideBias, 0.0, 1.0));

  float body = pow(smoke, 1.25) * spatial;
  float edgeWisps = pow(max(s2 * s3, 0.0), 1.5) * spatial * 0.9;
  float density = clamp(body * 0.95 + edgeWisps * 0.35, 0.0, 1.0);
  density *= u_density * u_scroll;

  density *= smoothstep(0.0, 0.06, uv.y) * smoothstep(1.0, 0.92, uv.y);
  density *= smoothstep(1.0, 0.97, uv.x);

  float a = density * u_opacity;
  if (u_tone < 0.5) {
    vec3 col = mix(vec3(0.55, 0.56, 0.58), vec3(0.92, 0.93, 0.95), clamp(smoke * 1.1, 0.0, 1.0));
    outColor = vec4(col * a, a);
  } else {
    vec3 col = mix(vec3(0.55, 0.56, 0.58), vec3(0.28, 0.29, 0.3), smoke * 0.5);
    outColor = vec4(col, a * 0.85);
  }
}`;

const TRAIL_N = 8;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("[AnimatedSmoke]", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function createProgram(gl: WebGL2RenderingContext) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[AnimatedSmoke]", gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function scrollEnvelope(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  const center = rect.top + rect.height * 0.5;
  const progress =
    1 - Math.abs(center - vh * 0.45) / (vh * 0.85 + rect.height * 0.35);
  return Math.max(0, Math.min(1, progress));
}

type TrailPoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  str: number;
};

export function AnimatedSmoke({
  className,
  smokeDensity,
  smokeScale = 1.35,
  smokeTurbulence = 0.55,
  smokeOpacity = 1,
  smokeSpeed,
  vortexRadius = 0.32,
  vortexStrength = 1,
  windStrength = 0.85,
  trailPersistence = 0.92,
  recoverySpeed = 0.88,
  tone = "dark",
  scrollLinked = true,
  sideBias = 1,
  interactive = true,
  intensity,
  speed,
  opacity = 1,
}: AnimatedSmokeProps) {
  const density = smokeDensity ?? intensity ?? 0.95;
  const animSpeed = smokeSpeed ?? speed ?? 0.75;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      canvas.style.opacity = "0";
      return;
    }

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const prog = createProgram(gl);
    if (!prog) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const locs = {
      time: gl.getUniformLocation(prog, "u_time"),
      res: gl.getUniformLocation(prog, "u_res"),
      density: gl.getUniformLocation(prog, "u_density"),
      scale: gl.getUniformLocation(prog, "u_scale"),
      turbulence: gl.getUniformLocation(prog, "u_turbulence"),
      opacity: gl.getUniformLocation(prog, "u_opacity"),
      speed: gl.getUniformLocation(prog, "u_speed"),
      scroll: gl.getUniformLocation(prog, "u_scroll"),
      mobile: gl.getUniformLocation(prog, "u_mobile"),
      tone: gl.getUniformLocation(prog, "u_tone"),
      sideBias: gl.getUniformLocation(prog, "u_sideBias"),
      vortexRadius: gl.getUniformLocation(prog, "u_vortexRadius"),
      vortexStrength: gl.getUniformLocation(prog, "u_vortexStrength"),
      windStrength: gl.getUniformLocation(prog, "u_windStrength"),
      trail: Array.from({ length: TRAIL_N }, (_, i) =>
        gl.getUniformLocation(prog, `u_trail[${i}]`),
      ),
      trailStr: Array.from({ length: TRAIL_N }, (_, i) =>
        gl.getUniformLocation(prog, `u_trailStr[${i}]`),
      ),
    };

    gl.useProgram(prog);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const isMobile =
      window.matchMedia("(max-width: 768px)").matches ||
      (navigator.maxTouchPoints > 0 && window.innerWidth < 1024);

    let raf = 0;
    let running = false;
    let visible = false;
    const start = performance.now();
    let scrollVal = scrollLinked ? 0 : 1;

    let lastX = 0.72;
    let lastY = 0.5;
    let hasPointer = false;
    let lastMoveAt = 0;
    let spawnAcc = 0;
    const trail: TrailPoint[] = Array.from({ length: TRAIL_N }, () => ({
      x: 0.72,
      y: 0.5,
      vx: 0,
      vy: 0,
      str: 0,
    }));
    let trailHead = 0;

    const section = wrap.closest("section") ?? wrap;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.1 : 1.55);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const pushTrail = (x: number, y: number, vx: number, vy: number, str: number) => {
      trailHead = (trailHead + 1) % TRAIL_N;
      const p = trail[trailHead];
      p.x = x;
      p.y = y;
      p.vx = vx;
      p.vy = vy;
      p.str = str;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || !visible || isMobile) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1 - (e.clientY - rect.top) / rect.height;

      if (hasPointer) {
        const dx = x - lastX;
        const dy = y - lastY;
        const spd = Math.hypot(dx, dy);
        if (spd > 0.0004) {
          const str = Math.min(1, spd * 28);
          spawnAcc += spd;
          if (spawnAcc > 0.012) {
            pushTrail(x, y, dx, dy, str);
            spawnAcc = 0;
          } else {
            const p = trail[trailHead];
            if (p.str > 0) {
              p.x = x;
              p.y = y;
              p.vx = dx;
              p.vy = dy;
              p.str = Math.max(p.str, str);
            }
          }
          lastMoveAt = performance.now();
        }
      }

      lastX = x;
      lastY = y;
      hasPointer = true;
    };

    const onPointerLeave = () => {
      hasPointer = false;
    };

    const draw = (now: number) => {
      if (!running) return;
      resize();
      if (scrollLinked) {
        scrollVal += (scrollEnvelope(section as HTMLElement) - scrollVal) * 0.08;
      }

      const idle = now - lastMoveAt > 90;
      const decay = idle ? recoverySpeed * 0.96 : trailPersistence;

      for (let i = 0; i < TRAIL_N; i++) {
        const p = trail[i];
        p.str *= decay;
        if (idle) {
          p.vx *= recoverySpeed;
          p.vy *= recoverySpeed;
        }
        if (p.str < 0.008) {
          p.str = 0;
          p.vx = 0;
          p.vy = 0;
        }
      }

      const t = (now - start) / 1000;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(locs.time, t);
      gl.uniform2f(locs.res, canvas.width, canvas.height);
      gl.uniform1f(locs.density, density);
      gl.uniform1f(locs.scale, smokeScale);
      gl.uniform1f(locs.turbulence, smokeTurbulence);
      gl.uniform1f(locs.opacity, smokeOpacity);
      gl.uniform1f(locs.speed, animSpeed * (isMobile ? 0.65 : 1));
      gl.uniform1f(locs.scroll, Math.max(0.12, scrollVal));
      gl.uniform1f(locs.mobile, isMobile ? 1 : 0);
      gl.uniform1f(locs.tone, tone === "light" ? 1 : 0);
      gl.uniform1f(locs.sideBias, sideBias);
      gl.uniform1f(locs.vortexRadius, vortexRadius);
      gl.uniform1f(locs.vortexStrength, interactive && !isMobile ? vortexStrength : 0);
      gl.uniform1f(locs.windStrength, interactive && !isMobile ? windStrength : 0);

      for (let i = 0; i < TRAIL_N; i++) {
        const p = trail[i];
        gl.uniform4f(locs.trail[i], p.x, p.y, p.vx, p.vy);
        gl.uniform1f(locs.trailStr[i], interactive && !isMobile ? p.str : 0);
      }

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (running || !visible) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };

    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio > 0.02;
        if (visible) startLoop();
        else {
          stopLoop();
          hasPointer = false;
          for (const p of trail) {
            p.str = 0;
            p.vx = 0;
            p.vy = 0;
          }
        }
      },
      { threshold: [0, 0.02, 0.1, 0.25] },
    );
    io.observe(section);

    section.addEventListener("pointermove", onPointerMove as EventListener, {
      passive: true,
    });
    section.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize, { passive: true });
    resize();

    return () => {
      stopLoop();
      io.disconnect();
      section.removeEventListener("pointermove", onPointerMove as EventListener);
      section.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
  }, [
    density,
    smokeScale,
    smokeTurbulence,
    smokeOpacity,
    animSpeed,
    vortexRadius,
    vortexStrength,
    windStrength,
    trailPersistence,
    recoverySpeed,
    tone,
    scrollLinked,
    sideBias,
    interactive,
  ]);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      aria-hidden
      style={{ opacity }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{ display: "block" }}
      />
    </div>
  );
}
