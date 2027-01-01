import { useRef, useState, useEffect, useCallback } from "react";
import { DEFAULT_SCALE, MIN_SCALE, WORLD_PADDING, DT, CLR } from "../constants/physicsConstants";
import {
  drawGrid, drawTrails, drawCurrentPath, drawApexFlag,
  drawLaunchMarker, drawImpactMarker, drawVectors, drawProjectile,
  drawScaleBadge, toScreenX, toScreenY,
  createWindParticles, tickWindParticles, drawWindParticles,
} from "../utils/canvasDrawing";

function toRad(deg) { return (deg * Math.PI) / 180; }

function calcVacuumRange(v0, angleDeg, h0, g) {
  if (g <= 0) return 0;
  const rad = (angleDeg * Math.PI) / 180;
  const vx0 = v0 * Math.cos(rad);
  const vy0 = v0 * Math.sin(rad);
  const disc = vy0 * vy0 + 2 * g * h0;
  if (disc < 0) return 0;
  const tVac = (vy0 + Math.sqrt(disc)) / g;
  return Math.max(0, vx0 * tVac);
}

function calcVacuumFlightTime(v0, angleDeg, h0, g) {
  if (g <= 0) return 0;
  const rad = (angleDeg * Math.PI) / 180;
  const vy0 = v0 * Math.sin(rad);
  const disc = vy0 * vy0 + 2 * g * h0;
  if (disc < 0) return 0;
  return Math.max(0, (vy0 + Math.sqrt(disc)) / g);
}

/**
 * useSimulation
 *
 * Owns all simulation refs, the RAF loop, and high-precision telemetry state updates.
 * Computes live kinematics, vector dynamics, energy dissipation, and vacuum efficiency.
 */
export function useSimulation({
  canvasRef,
  canvasSize,
  angle,
  velocity,
  height,
  mass,
  gravity,
  airResist,
  dragCoeff,
  windSpeed,
  retainTrails,
  showGrid,
  showVectors,
}) {
  // ── Simulation refs ──
  const rafRef         = useRef(null);
  const idleRafRef     = useRef(null);
  const idleLoopRef    = useRef(null);
  const simRef         = useRef({ x: 0, y: 0, vx: 0, vy: 0, mass: 1, running: false, paused: false });
  const pathRef        = useRef([]);
  const apexRef        = useRef(null);
  const impactRef      = useRef(null);
  const launchPtRef    = useRef(null);
  const trailsRef      = useRef([]);
  const windParticles  = useRef([]);
  const timeRef        = useRef(0);

  const worldBoundsRef = useRef({ maxX: 0, maxY: 0 });
  const displayScaleRef = useRef(DEFAULT_SCALE);

  // ── Control refs ──
  const gravRef   = useRef(gravity);
  const airRef    = useRef(airResist);
  const dragRef   = useRef(dragCoeff);
  const windRef   = useRef(windSpeed);
  const gridRef   = useRef(showGrid);
  const vecRef    = useRef(showVectors);
  const sizeRef   = useRef(canvasSize);

  useEffect(() => { gravRef.current  = gravity;    }, [gravity]);
  useEffect(() => { airRef.current   = airResist;  }, [airResist]);
  useEffect(() => { dragRef.current  = dragCoeff;  }, [dragCoeff]);
  useEffect(() => { windRef.current  = windSpeed;  }, [windSpeed]);
  useEffect(() => { gridRef.current  = showGrid;   }, [showGrid]);
  useEffect(() => { vecRef.current   = showVectors;}, [showVectors]);
  useEffect(() => { sizeRef.current  = canvasSize; }, [canvasSize]);

  // ── React UI state ──
  const [isRunning,  setIsRunning]  = useState(false);
  const [isPaused,   setIsPaused]   = useState(false);
  const [trailCount, setTrailCount] = useState(0);

  // ── Helper to compute a high-precision telemetry snapshot ──
  const computeTelemetry = useCallback(() => {
    const s = simRef.current;
    const g = gravRef.current;
    const isAir = airRef.current;
    const v0 = velocity;
    const angleDeg = angle;
    const h0 = height;
    const m = mass;

    const rad = toRad(angleDeg);
    const vx0 = v0 * Math.cos(rad);
    const vy0 = v0 * Math.sin(rad);

    const rVac = calcVacuumRange(v0, angleDeg, h0, g);
    const tFlightVac = calcVacuumFlightTime(v0, angleDeg, h0, g);
    const tApexTheo = g > 0 ? Math.max(0, vy0 / g) : 0;
    const hMaxTheo = h0 + (vy0 * vy0) / (2 * (g || 9.81));

    const eInitial = 0.5 * m * v0 * v0 + m * g * h0;

    const isIdle = !s.running && !s.paused && !impactRef.current;
    const isLanded = impactRef.current !== null || (!s.running && !s.paused && timeRef.current > 0);

    let curX = s.x;
    let curY = s.y;
    let curVx = s.vx;
    let curVy = s.vy;
    let curTime = timeRef.current;

    if (isIdle) {
      curX = 0;
      curY = h0;
      curVx = vx0;
      curVy = vy0;
      curTime = 0;
    }

    const speed = Math.sqrt(curVx * curVx + curVy * curVy);

    // High precision potential & kinetic energy calculations from raw state vectors
    let ep = m * g * Math.max(0, curY);
    let ek = 0.5 * m * (curVx * curVx + curVy * curVy);

    if (!isAir) {
      // In ideal vacuum, mechanical energy is conserved: E_k + E_p = E_initial
      ek = Math.max(0, eInitial - ep);
    }

    const eTotal = ek + ep;
    const qDrag = isAir ? Math.max(0, eInitial - eTotal) : 0;

    const maxHeight = apexRef.current ? apexRef.current.y : (isIdle ? hMaxTheo : Math.max(h0, curY));
    const tApex = apexRef.current ? apexRef.current.time : tApexTheo;

    const totalTime = isIdle ? tFlightVac : curTime;
    const range = isIdle ? rVac : (impactRef.current ? impactRef.current.x : curX);

    let efficiency = 100;
    if (rVac > 0) {
      const achievedRange = impactRef.current ? impactRef.current.x : (isIdle ? rVac : curX);
      efficiency = Math.min(100, Math.max(0, (achievedRange / rVac) * 100));
      if (!isAir) efficiency = 100;
    }

    // High precision impact speed & ground contact angle
    let impactSpeed = 0;
    let impactAngle = 0;

    if (impactRef.current) {
      const ivx = impactRef.current.vx;
      const ivy = impactRef.current.vy;
      impactSpeed = Math.sqrt(ivx * ivx + ivy * ivy);
      const rawImpactAngleRad = Math.atan2(Math.abs(ivy), Math.abs(ivx));
      impactAngle = (rawImpactAngleRad * 180) / Math.PI;
    } else {
      const disc = vy0 * vy0 + 2 * g * h0;
      const vyImp = Math.sqrt(Math.max(0, disc));
      impactSpeed = Math.sqrt(vx0 * vx0 + vyImp * vyImp);
      const rawImpactAngleRad = Math.atan2(vyImp, Math.abs(vx0));
      impactAngle = Math.abs(vx0) > 1e-5 ? (rawImpactAngleRad * 180) / Math.PI : 90;
    }

    return {
      x: curX,
      y: curY,
      vx: curVx,
      vy: curVy,
      speed,
      maxHeight,
      time: curTime,
      tFlightTotal: totalTime,
      tApex,
      tApexTheo,
      range,
      impactSpeed,
      impactAngle,
      ek,
      ep,
      eInitial,
      qDrag,
      rVac,
      efficiency,
      status: s.paused ? "paused" : s.running ? "flying" : isLanded ? "landed" : "idle",
    };
  }, [velocity, angle, height, mass]);

  const [telemetry, setTelemetry] = useState(computeTelemetry);

  useEffect(() => {
    setTelemetry(computeTelemetry());
  }, [computeTelemetry, angle, velocity, height, mass, gravity, airResist, dragCoeff, windSpeed]);

  // ── Full-frame draw ──
  const drawFrame = useCallback((dt = DT) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W   = canvas.width || 800;
    const H   = canvas.height || 480;

    const drawW = Math.max(10, W - 50);
    const drawH = Math.max(10, H - 50);

    const bounds = worldBoundsRef.current || {};
    const maxX = isNaN(bounds.maxX) || bounds.maxX < 0 ? WORLD_PADDING : bounds.maxX;
    const maxY = isNaN(bounds.maxY) || bounds.maxY < 0 ? WORLD_PADDING : bounds.maxY;

    const worldW = Math.max(1, maxX + WORLD_PADDING);
    const worldH = Math.max(1, maxY + WORLD_PADDING);

    let rawScale = Math.min(DEFAULT_SCALE, drawW / worldW, drawH / worldH);
    if (isNaN(rawScale) || !isFinite(rawScale) || rawScale <= 0) {
      rawScale = DEFAULT_SCALE;
    }
    const targetScale = Math.max(MIN_SCALE, rawScale);

    let prev = displayScaleRef.current;
    if (isNaN(prev) || !isFinite(prev) || prev <= 0) {
      prev = DEFAULT_SCALE;
    }

    const lerpFactor = targetScale < prev ? 0.06 : 0.12;
    const nextScale = prev + (targetScale - prev) * lerpFactor;
    const scale = isNaN(nextScale) || !isFinite(nextScale) || nextScale <= 0 ? DEFAULT_SCALE : nextScale;
    displayScaleRef.current = scale;

    const originX = 40;
    const originY = H - 40;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = CLR.bg;
    ctx.fillRect(0, 0, W, H);

    if (gridRef.current) drawGrid(ctx, W, H, originX, originY, scale);

    tickWindParticles(windParticles.current, W, H, windRef.current, dt);
    drawWindParticles(ctx, windParticles.current, windRef.current);

    drawTrails(ctx, trailsRef.current, originX, originY, scale);
    drawCurrentPath(ctx, pathRef.current, originX, originY, scale);
    drawApexFlag(ctx, apexRef.current, originX, originY, scale);

    if (launchPtRef.current && isFinite(launchPtRef.current.x) && isFinite(launchPtRef.current.y)) {
      drawLaunchMarker(
        ctx,
        toScreenX(launchPtRef.current.x, originX, scale),
        toScreenY(launchPtRef.current.y, originY, scale),
      );
    }
    if (impactRef.current && isFinite(impactRef.current.x) && isFinite(impactRef.current.y)) {
      drawImpactMarker(
        ctx,
        toScreenX(impactRef.current.x, originX, scale),
        toScreenY(impactRef.current.y, originY, scale),
      );
    }

    const s = simRef.current;
    if (s.running || s.paused) {
      const sx = toScreenX(s.x, originX, scale);
      const sy = toScreenY(s.y, originY, scale);
      if (isFinite(sx) && isFinite(sy)) {
        drawVectors(ctx, sx, sy, s.vx, s.vy, vecRef.current);
        drawProjectile(ctx, sx, sy);
      }
    }

    drawScaleBadge(ctx, W, scale, DEFAULT_SCALE);
  }, [canvasRef]);

  // ── RAF physics loop ──
  const loop = useCallback(() => {
    const s = simRef.current;
    if (!s.running || s.paused) return;

    const g     = gravRef.current;
    const isAir = airRef.current;
    const k     = isAir ? dragRef.current : 0;
    const vW    = windRef.current;
    const vRelX = s.vx - vW;
    const speed = Math.sqrt(vRelX * vRelX + s.vy * s.vy);

    const ax = (-k * vRelX * speed) / s.mass;
    const ay = -g + (-k * s.vy * speed) / s.mass;

    const prevX = s.x;
    const prevY = s.y;
    const prevVx = s.vx;
    const prevVy = s.vy;

    // Exact for steady acceleration, so without air the flight agrees with the
    // formula card (it landed at 40.5 m where the formula gives 40.77 m).
    s.x  += s.vx * DT + 0.5 * ax * DT * DT;
    s.y  += s.vy * DT + 0.5 * ay * DT * DT;
    s.vx += ax * DT;
    s.vy += ay * DT;
    timeRef.current += DT;

    pathRef.current.push({ x: s.x, y: s.y });

    const b = worldBoundsRef.current;
    if (s.x > b.maxX) b.maxX = s.x;
    if (s.y > b.maxY) b.maxY = s.y;

    if (!apexRef.current || s.y > apexRef.current.y) {
      apexRef.current = { x: s.x, y: s.y, time: timeRef.current };
    }

    if (s.y <= 0) {
      s.running = false;
      setIsRunning(false);

      // Interpolate exact ground crossing (y = 0)
      const dy = prevY - s.y;
      const alpha = dy > 1e-9 ? Math.min(1, Math.max(0, prevY / dy)) : 1;

      const xImp = prevX + alpha * (s.x - prevX);
      const tImp = (timeRef.current - DT) + alpha * DT;

      const rad = toRad(angle);
      const vx0 = velocity * Math.cos(rad);
      const vy0 = velocity * Math.sin(rad);

      let vxImp, vyImp;
      if (!isAir) {
        vxImp = vx0;
        vyImp = -Math.sqrt(Math.max(0, vy0 * vy0 + 2 * g * height));
      } else {
        vxImp = prevVx + alpha * (s.vx - prevVx);
        vyImp = prevVy + alpha * (s.vy - prevVy);
      }

      const vImp = Math.sqrt(vxImp * vxImp + vyImp * vyImp);
      const rawAngleRad = Math.atan2(Math.abs(vyImp), Math.abs(vxImp));
      const thetaImp = Math.abs(vxImp) > 1e-5 ? (rawAngleRad * 180) / Math.PI : 90;

      impactRef.current = {
        x: xImp,
        y: 0,
        vx: vxImp,
        vy: vyImp,
        vImpact: vImp,
        thetaImpact: thetaImp,
        time: tImp,
      };

      s.x = xImp;
      s.y = 0;
      s.vx = vxImp;
      s.vy = vyImp;
      timeRef.current = tImp;

      setTelemetry(computeTelemetry());
      drawFrame(DT);
      idleRafRef.current = requestAnimationFrame(idleLoopRef.current);
      return;
    }

    drawFrame(DT);
    setTelemetry(computeTelemetry());
    rafRef.current = requestAnimationFrame(loop);
  }, [drawFrame, computeTelemetry, angle, velocity, height]);

  useEffect(() => {
    const { w, h } = canvasSize;
    if (w > 0 && h > 0) {
      windParticles.current = createWindParticles(w, h);
    }
  }, [canvasSize]);

  const idleLoop = useCallback(() => {
    const s = simRef.current;
    if (s.running) return;
    drawFrame(DT);
    idleRafRef.current = requestAnimationFrame(idleLoop);
  }, [drawFrame]);

  useEffect(() => { idleLoopRef.current = idleLoop; }, [idleLoop]);

  useEffect(() => {
    idleRafRef.current = requestAnimationFrame(idleLoop);
    return () => {
      if (idleRafRef.current) cancelAnimationFrame(idleRafRef.current);
    };
  }, [idleLoop]);

  useEffect(() => {
    const id = setInterval(() => {
      const s = simRef.current;
      if (s.running || s.paused) {
        setTelemetry(computeTelemetry());
      }
    }, 100);
    return () => clearInterval(id);
  }, [computeTelemetry]);

  useEffect(() => () => {
    if (rafRef.current)     cancelAnimationFrame(rafRef.current);
    if (idleRafRef.current) cancelAnimationFrame(idleRafRef.current);
  }, []);

  const handleLaunch = useCallback(() => {
    if (idleRafRef.current) cancelAnimationFrame(idleRafRef.current);
    if (rafRef.current)     cancelAnimationFrame(rafRef.current);

    const rad = toRad(angle);
    const vx0 = velocity * Math.cos(rad);
    const vy0 = velocity * Math.sin(rad);

    if (retainTrails && pathRef.current.length > 1) {
      trailsRef.current = [...trailsRef.current, [...pathRef.current]];
      if (trailsRef.current.length > 5) trailsRef.current.shift();
      setTrailCount(trailsRef.current.length);
    }

    simRef.current    = { x: 0, y: height, vx: vx0, vy: vy0, mass, running: true, paused: false };
    pathRef.current   = [{ x: 0, y: height }];
    apexRef.current   = null;
    impactRef.current = null;
    launchPtRef.current = { x: 0, y: height };

    worldBoundsRef.current  = { maxX: WORLD_PADDING, maxY: Math.max(height, WORLD_PADDING) };
    displayScaleRef.current = DEFAULT_SCALE;

    setIsRunning(true);
    setIsPaused(false);
    timeRef.current   = 0;
    setTelemetry(computeTelemetry());

    rafRef.current = requestAnimationFrame(loop);
  }, [angle, velocity, height, mass, retainTrails, loop, computeTelemetry]);

  const handlePauseResume = useCallback(() => {
    const s = simRef.current;
    if (!s.running && !s.paused) return;
    if (s.paused) {
      s.paused = false;
      setIsPaused(false);
      if (idleRafRef.current) cancelAnimationFrame(idleRafRef.current);
      rafRef.current = requestAnimationFrame(loop);
    } else {
      s.paused = true;
      setIsPaused(true);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      idleRafRef.current = requestAnimationFrame(idleLoopRef.current);
    }
    setTelemetry(computeTelemetry());
  }, [loop, computeTelemetry]);

  const handleReset = useCallback(() => {
    if (rafRef.current)     cancelAnimationFrame(rafRef.current);
    if (idleRafRef.current) cancelAnimationFrame(idleRafRef.current);
    simRef.current      = { x: 0, y: 0, vx: 0, vy: 0, mass: 1, running: false, paused: false };
    pathRef.current     = [];
    apexRef.current     = null;
    impactRef.current   = null;
    launchPtRef.current = null;
    trailsRef.current   = [];
    setIsRunning(false);
    setIsPaused(false);
    setTrailCount(0);
    timeRef.current   = 0;
    worldBoundsRef.current  = { maxX: WORLD_PADDING, maxY: WORLD_PADDING };
    displayScaleRef.current = DEFAULT_SCALE;
    setTelemetry(computeTelemetry());
    idleRafRef.current = requestAnimationFrame(idleLoopRef.current);
  }, [computeTelemetry]);

  return {
    isRunning,
    isPaused,
    telemetry,
    trailCount,
    handleLaunch,
    handlePauseResume,
    handleReset,
  };
}
