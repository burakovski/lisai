import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = fs.readFileSync(
  path.join(root, "src/components/animated-smoke.tsx"),
  "utf8",
);
const vert = src.match(/const VERT = `([\s\S]*?)`/)?.[1] ?? "";
const frag = src.match(/const FRAG = `([\s\S]*?)`/)?.[1] ?? "";

const runtime = `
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
`;

const out = `/* Ported from src/components/animated-smoke.tsx — run scripts/build-animated-smoke.mjs to refresh shaders */\n(() => {\n"use strict";\nconst VERT = \`${vert}\`;\nconst FRAG = \`${frag}\`;\n${runtime}\n})();\n`;

fs.writeFileSync(
  path.join(
    root,
    "wp-content/themes/lisay-margarita/assets/js/animated-smoke.js",
  ),
  out,
);
console.log("animated-smoke.js", out.length, "bytes");