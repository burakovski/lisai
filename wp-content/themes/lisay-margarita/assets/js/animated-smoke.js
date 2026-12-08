/* Ported from src/components/animated-smoke.tsx — run scripts/build-animated-smoke.mjs to refresh shaders */
(() => {
"use strict";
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
uniform vec2 u_focus;

// Cursor impulse field
uniform vec2 u_impPos;   // uv
uniform vec2 u_impDir;   // unit direction * smoothed strength
uniform float u_impAmt;  // 0–1 intensity
uniform float u_radius;
uniform float u_expansion;
uniform float u_curl;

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
  return pow(smoothstep(0.28, 0.78, body), 1.15);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  float t = u_time * u_speed;
  int octaves = u_mobile > 0.5 ? 4 : 6;

  // --- Local directional impulse (not follow-the-cursor) ---
  vec2 displace = vec2(0.0);
  float turbBoost = 0.0;
  float swell = 1.0;

  if (u_impAmt > 0.001) {
    vec2 c = (u_impPos - 0.5) * vec2(aspect, 1.0);
    vec2 d = p - c;
    float dist = length(d);
    float R = u_radius * mix(1.0, 0.85, u_mobile) * aspect * 0.55 + u_radius * 0.55;
    // Soft wide falloff — no hard rim
    float fall = 1.0 - smoothstep(0.0, R, dist);
    fall = pow(fall, 1.8);

    vec2 dir = u_impDir;
    float dLen = length(dir);
    if (dLen > 0.0001) dir /= dLen;

    // Stretch / puff along motion
    float along = u_impAmt * u_expansion * fall;
    displace += dir * along * 0.28;

    // Soft curl (swirl) — secondary, not dominant
    vec2 tang = vec2(-d.y, d.x);
    float tLen = length(tang);
    if (tLen > 0.0001) tang /= tLen;
    float sense = sign(dir.x * d.y - dir.y * d.x);
    if (abs(sense) < 0.01) sense = 1.0;
    displace += tang * sense * u_impAmt * u_curl * fall * 0.16;

    // Gentle inflate ahead of the impulse
    vec2 radial = dist > 0.0001 ? d / dist : dir;
    displace += radial * u_impAmt * fall * 0.06 * u_expansion;

    turbBoost = fall * u_impAmt * 0.45;
    swell = 1.0 - fall * u_impAmt * 0.07 * u_expansion;
  }

  float dMag = length(displace);
  if (dMag > 0.22) displace *= 0.22 / dMag;

  vec2 sampleP = p - displace;

  // --- Calm base smoke around focus ---
  vec2 pivot = vec2((u_focus.x - 0.5) * 0.68 * aspect, (u_focus.y - 0.5) * 0.35);
  float ang = t * 0.048;
  mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 local = rot * (sampleP - pivot) * swell;

  float sc = u_scale;
  float turb = u_turbulence + turbBoost;

  float s1 = denseSmoke(local * sc * 1.15 + vec2(0.2, 0.0), t, turb, octaves);
  float s2 = denseSmoke(local * sc * 1.55 + vec2(-1.1, 0.7), t * 0.92 + 7.0, turb * 1.1, octaves);
  float s3 = denseSmoke(local * sc * 0.85 + vec2(0.8, -0.9), t * 0.7 + 14.0, turb * 0.8, max(3, octaves - 1));

  float smoke = clamp(s1 * 0.55 + s2 * 0.4 + s3 * 0.32, 0.0, 1.0);

  vec2 blobC = u_focus;
  vec2 blobD = (uv - blobC) / vec2(0.42, 0.48);
  float blob = 1.0 - smoothstep(0.35, 1.05, length(blobD));
  float xGate = smoothstep(u_focus.x - 0.42, u_focus.x - 0.14, uv.x)
              * smoothstep(u_focus.x + 0.42, u_focus.x + 0.14, uv.x);
  float spatial = blob * mix(blob, xGate, 0.45);
  spatial = mix(1.0, spatial, clamp(u_sideBias, 0.0, 1.0));

  float body = pow(smoke, 1.25) * spatial;
  float edgeWisps = pow(max(s2 * s3, 0.0), 1.5) * spatial * 0.9;
  float density = clamp(body * 0.95 + edgeWisps * 0.35, 0.0, 1.0);
  density *= u_density * u_scroll;
  density *= smoothstep(0.0, 0.06, uv.y) * smoothstep(1.0, 0.92, uv.y);
  density *= smoothstep(1.0, 0.97, uv.x);

  float a = density * u_opacity;
  if (u_tone < 0.5) {
    // dark bg: cool white wisps
    vec3 col = mix(vec3(0.55, 0.56, 0.58), vec3(0.92, 0.93, 0.95), clamp(smoke * 1.1, 0.0, 1.0));
    outColor = vec4(col * a, a);
  } else if (u_tone < 1.5) {
    // light bg: soft gray
    vec3 col = mix(vec3(0.55, 0.56, 0.58), vec3(0.28, 0.29, 0.3), smoke * 0.5);
    outColor = vec4(col, a * 0.85);
  } else {
    // rose on mauve: pale blush → white (contrast vs #A77479–#EACFD6)
    vec3 blush = vec3(0.96, 0.90, 0.92);
    vec3 white = vec3(1.0, 0.99, 0.99);
    vec3 col = mix(blush, white, clamp(smoke * 1.2, 0.0, 1.0));
    float aRose = clamp(a * 1.35, 0.0, 1.0);
    outColor = vec4(col * aRose, aRose);
  }
}`;

function compile(gl, type, src) {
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
function createProgram(gl) {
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
function scrollEnvelope(el) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  const center = rect.top + rect.height * 0.5;
  const progress =
    1 - Math.abs(center - vh * 0.45) / (vh * 0.85 + rect.height * 0.35);
  return Math.max(0, Math.min(1, progress));
}
function speedCurve(speed, min, max) {
  if (speed <= min * 0.5) return 0;
  const softMin = min * 0.5;
  const t = (speed - softMin) / Math.max(1e-6, max - softMin);
  const c = Math.max(0, Math.min(1, t));
  return c * c;
}
function readNum(el, name, def) {
  const v = el.getAttribute(name);
  return v == null ? def : Number(v);
}
function readBool(el, name, def) {
  const v = el.getAttribute(name);
  if (v == null) return def;
  return v !== "false" && v !== "0";
}
function initWrap(wrap) {
  const canvas = wrap.querySelector("canvas");
  if (!canvas) return;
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
  const density = readNum(wrap, "data-density", 0.95);
  const smokeScale = readNum(wrap, "data-scale", 1.35);
  const smokeTurbulence = readNum(wrap, "data-turbulence", 0.55);
  const smokeOpacity = readNum(wrap, "data-smoke-opacity", 1);
  const animSpeed = readNum(wrap, "data-speed", 0.75);
  const cursorSensitivity = readNum(wrap, "data-cursor-sensitivity", 1);
  const minCursorSpeed = readNum(wrap, "data-min-cursor-speed", 0.35);
  const maxCursorSpeed = readNum(wrap, "data-max-cursor-speed", 2.8);
  const impulsePeak = readNum(wrap, "data-impulse-strength", 1);
  const inertia = readNum(wrap, "data-inertia", 0.94);
  const decay = readNum(wrap, "data-decay", 0.965);
  const radius = readNum(wrap, "data-influence-radius", 0.38);
  const expansion = readNum(wrap, "data-expansion", 1);
  const curlAmt = readNum(wrap, "data-curl", 0.385);
  const tone = wrap.getAttribute("data-tone") || "dark";
  const scrollLinked = readBool(wrap, "data-scroll-linked", true);
  const sideBias = readNum(wrap, "data-side-bias", 1);
  const focusX = readNum(wrap, "data-focus-x", 0.72);
  const focusY = readNum(wrap, "data-focus-y", 0.48);
  const interactive = readBool(wrap, "data-interactive", true);
  const opacityWrap = readNum(wrap, "data-opacity", 1);
  wrap.style.opacity = String(opacityWrap);
  if (tone === "rose") wrap.classList.add("mix-blend-screen");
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
    focus: gl.getUniformLocation(prog, "u_focus"),
    impPos: gl.getUniformLocation(prog, "u_impPos"),
    impDir: gl.getUniformLocation(prog, "u_impDir"),
    impAmt: gl.getUniformLocation(prog, "u_impAmt"),
    radius: gl.getUniformLocation(prog, "u_radius"),
    expansion: gl.getUniformLocation(prog, "u_expansion"),
    curl: gl.getUniformLocation(prog, "u_curl"),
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
  let lastFrame = performance.now();
  let lastX = focusX;
  let lastY = 0.5;
  let hasPointer = false;
  let lastMoveAt = 0;
  const rawVel = { x: 0, y: 0 };
  const impulse = { x: focusX, y: 0.5, dirX: 0, dirY: 0, amt: 0 };
  const section = wrap.closest("section") || wrap;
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
  const onPointerMove = (e) => {
    if (!interactive || !visible || isMobile) return;
    const rect = wrap.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = 1 - (e.clientY - rect.top) / rect.height;
    const now = performance.now();
    if (hasPointer) {
      const moveDt = Math.max(
        0.008,
        Math.min(0.064, (now - (lastMoveAt || now - 16)) / 1000),
      );
      const dx = x - lastX;
      const dy = y - lastY;
      rawVel.x += (dx / moveDt - rawVel.x) * 0.35;
      rawVel.y += (dy / moveDt - rawVel.y) * 0.35;
    }
    lastX = x;
    lastY = y;
    hasPointer = true;
    lastMoveAt = now;
  };
  const onPointerLeave = () => {
    hasPointer = false;
  };
  const onBlur = () => {
    hasPointer = false;
    rawVel.x = 0;
    rawVel.y = 0;
  };
  const draw = (now) => {
    if (!running) return;
    resize();
    const dt = Math.max(0.008, Math.min(0.05, (now - lastFrame) / 1000));
    lastFrame = now;
    if (scrollLinked) scrollVal += (scrollEnvelope(section) - scrollVal) * 0.08;
    const moving = hasPointer && now - lastMoveAt < 48;
    if (!moving) {
      rawVel.x *= Math.pow(0.82, dt * 60);
      rawVel.y *= Math.pow(0.82, dt * 60);
      if (Math.hypot(rawVel.x, rawVel.y) < 0.02) {
        rawVel.x = 0;
        rawVel.y = 0;
      }
    }
    const speed = Math.hypot(rawVel.x, rawVel.y);
    const targetAmt =
      speedCurve(speed, minCursorSpeed, maxCursorSpeed) *
      cursorSensitivity *
      impulsePeak;
    if (moving && targetAmt > 0.001) {
      impulse.amt += (Math.min(1, targetAmt) - impulse.amt) * (1 - Math.pow(0.85, dt * 60));
      impulse.x += (lastX - impulse.x) * (1 - Math.pow(0.78, dt * 60));
      impulse.y += (lastY - impulse.y) * (1 - Math.pow(0.78, dt * 60));
      const sl = Math.hypot(rawVel.x, rawVel.y) || 1;
      impulse.dirX += (rawVel.x / sl - impulse.dirX) * (1 - Math.pow(0.8, dt * 60));
      impulse.dirY += (rawVel.y / sl - impulse.dirY) * (1 - Math.pow(0.8, dt * 60));
    } else {
      const decayPer = Math.pow(decay * (0.85 + inertia * 0.15), dt * 60);
      impulse.amt *= decayPer;
      impulse.x += impulse.dirX * impulse.amt * 0.15 * dt;
      impulse.y += impulse.dirY * impulse.amt * 0.15 * dt;
      if (impulse.amt < 0.004) {
        impulse.amt = 0;
        impulse.dirX *= 0.9;
        impulse.dirY *= 0.9;
      }
    }
    const t = (now - start) / 1000;
    const enableImp = interactive && !isMobile;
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
    gl.uniform1f(locs.tone, tone === "rose" ? 2 : tone === "light" ? 1 : 0);
    gl.uniform1f(locs.sideBias, sideBias);
    gl.uniform2f(locs.focus, focusX, focusY);
    gl.uniform2f(locs.impPos, impulse.x, impulse.y);
    gl.uniform2f(locs.impDir, impulse.dirX, impulse.dirY);
    gl.uniform1f(locs.impAmt, enableImp ? impulse.amt : 0);
    gl.uniform1f(locs.radius, radius);
    gl.uniform1f(locs.expansion, expansion);
    gl.uniform1f(locs.curl, curlAmt);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(draw);
  };
  const startLoop = () => {
    if (running || !visible) return;
    running = true;
    lastFrame = performance.now();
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
        rawVel.x = 0;
        rawVel.y = 0;
        impulse.amt = 0;
      }
    },
    { threshold: [0, 0.02, 0.1, 0.25] },
  );
  io.observe(section);
  section.addEventListener("pointermove", onPointerMove, { passive: true });
  section.addEventListener("pointerleave", onPointerLeave);
  window.addEventListener("blur", onBlur);
  window.addEventListener("resize", resize, { passive: true });
  resize();
}
document.querySelectorAll("[data-lisay-animated-smoke]").forEach(initWrap);

})();
