"use client";

/**
 * The Party: a real-time beer pong rack. Three.js via React Three Fiber, Rapier physics.
 * Cups are modeled (lathed shell, rolled rim, white interior), lit with a studio rig, and collide as hollow bodies.
 */

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { CuboidCollider, CylinderCollider, Physics, RigidBody, type RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";
import s from "./fkd.module.css";

const RED = "#fd3737";
const CUP_H = 0.46;
const CUP_TOP = 0.19;
const CUP_BOT = 0.125;
const TABLE_Y = 0;
const GRAVITY = -9.81;
const ORIGIN = new THREE.Vector3(0, 0.95, 2.9);

/* ------------------------------------------------------------------ geometry */

function useCupGeometry() {
  return useMemo(() => {
    const v = (x: number, y: number) => new THREE.Vector2(x, y);
    // outer shell: base, stepped ridges up the wall, rolled rim
    const outer: THREE.Vector2[] = [v(0, 0.012), v(CUP_BOT - 0.012, 0.012), v(CUP_BOT - 0.004, 0), v(CUP_BOT, 0.006)];
    const steps = 44;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = 0.006 + t * (CUP_H - 0.03);
      let r = CUP_BOT + t * (CUP_TOP - CUP_BOT - 0.006);
      // three grip ridges, like the real thing
      for (const c of [0.34, 0.52, 0.7]) {
        const d = (t - c) / 0.022;
        r += 0.0045 * Math.exp(-d * d);
      }
      outer.push(v(r, y));
    }
    const rimY = CUP_H - 0.014;
    for (let i = 0; i <= 12; i++) {
      const a = -Math.PI / 2 + (i / 12) * Math.PI * 1.5;
      outer.push(v(CUP_TOP - 0.004 + Math.cos(a) * 0.011, rimY + 0.003 + Math.sin(a) * 0.011));
    }
    const inner: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      inner.push(v(CUP_TOP - 0.012 - t * (CUP_TOP - CUP_BOT - 0.002), CUP_H - 0.012 - t * (CUP_H - 0.034)));
    }
    inner.push(v(0, 0.022));
    return { outer: new THREE.LatheGeometry(outer, 72), inner: new THREE.LatheGeometry(inner, 72) };
  }, []);
}

function useTableTexture() {
  const [tex, setTex] = useState<THREE.CanvasTexture | null>(null);
  useEffect(() => {
    let dead = false;
    const draw = () => {
      if (dead) return;
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 2048;
      const g = c.getContext("2d");
      if (!g) return;
      g.fillStyle = "#0d0d0d";
      g.fillRect(0, 0, c.width, c.height);
      g.strokeStyle = "rgba(250,250,250,0.9)";
      g.lineWidth = 10;
      g.strokeRect(34, 34, c.width - 68, c.height - 68);
      g.beginPath();
      g.moveTo(34, c.height / 2);
      g.lineTo(c.width - 34, c.height / 2);
      g.stroke();
      g.fillStyle = "#fafafa";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = "700 250px N27, Arial Black, sans-serif";
      g.fillText("FKD UP!", c.width / 2, c.height * 0.76);
      g.fillStyle = RED;
      g.font = "700 62px N27, Arial Black, sans-serif";
      g.fillText("UNIVERSITY", c.width / 2, c.height * 0.76 + 160);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      setTex(t);
    };
    if (document.fonts?.load) document.fonts.load("700 120px N27").then(draw, draw);
    else draw();
    return () => {
      dead = true;
    };
  }, []);
  return tex;
}

/* ------------------------------------------------------------------ pieces */

const RACK: [number, number][] = (() => {
  const out: [number, number][] = [];
  const gap = 0.405;
  const rows = [4, 3, 2, 1];
  rows.forEach((n, row) => {
    for (let i = 0; i < n; i++) out.push([(i - (n - 1) / 2) * gap, -2.0 + row * gap * 0.87]);
  });
  return out;
})();

type CupApi = { body: RapierRigidBody | null; sunk: boolean };

function Cup({ pos, geo, onReady, sunk }: { pos: [number, number]; geo: ReturnType<typeof useCupGeometry>; onReady: (b: RapierRigidBody | null) => void; sunk: boolean }) {
  const grp = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!grp.current) return;
    const target = sunk ? 0 : 1;
    const cur = grp.current.scale.x;
    const next = cur + (target - cur) * Math.min(1, dt * 10);
    grp.current.scale.setScalar(next);
  });
  const walls = useMemo(() => {
    const n = 12;
    const r = (CUP_TOP + CUP_BOT) / 2 - 0.004;
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return { p: [Math.cos(a) * r, CUP_H / 2, Math.sin(a) * r] as [number, number, number], rot: [0, -a, -0.14] as [number, number, number] };
    });
  }, []);
  return (
    <RigidBody ref={onReady} position={[pos[0], TABLE_Y + 0.002, pos[1]]} colliders={false} friction={0.9} restitution={0.15} linearDamping={0.25} angularDamping={0.35} canSleep>
      <CylinderCollider args={[0.008, CUP_BOT - 0.01]} position={[0, 0.012, 0]} density={6} />
      {walls.map((w, i) => (
        <CuboidCollider key={i} args={[0.007, CUP_H / 2 - 0.01, 0.046]} position={w.p} rotation={w.rot} density={2} />
      ))}
      <group ref={grp}>
        <mesh geometry={geo.outer} castShadow receiveShadow raycast={() => null}>
          <meshPhysicalMaterial color={RED} roughness={0.32} clearcoat={0.7} clearcoatRoughness={0.25} sheen={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={geo.inner} receiveShadow raycast={() => null}>
          <meshPhysicalMaterial color="#f4f2ee" roughness={0.45} clearcoat={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </RigidBody>
  );
}

type Shot = { id: number; vel: [number, number, number] };

const BALL_R = 0.048;
type Live = { p: THREE.Vector3; v: THREE.Vector3; life: number; rest: number; mesh: THREE.Mesh | null };

function Scene({ shots, setShots, sunk, onSink, round, active }: { shots: Shot[]; setShots: (f: (s: Shot[]) => Shot[]) => void; sunk: boolean[]; onSink: (i: number) => void; round: number; active: boolean }) {
  const geo = useCupGeometry();
  const tex = useTableTexture();
  const cups = useRef<CupApi[]>(RACK.map(() => ({ body: null, sunk: false })));
  const live = useRef(new Map<number, Live>());
  const reticle = useRef<THREE.Mesh>(null);
  const nextId = useRef(1);
  const cam = useRef({ x: 0, y: 0 });

  useEffect(() => {
    cups.current.forEach((c, i) => (c.sunk = sunk[i]));
  }, [sunk]);

  const fire = useCallback(
    (p: THREE.Vector3) => {
      const T = 0.8;
      const vel: [number, number, number] = [(p.x - ORIGIN.x) / T, (p.y - ORIGIN.y) / T - 0.5 * GRAVITY * T, (p.z - ORIGIN.z) / T];
      const id = nextId.current++;
      live.current.set(id, { p: ORIGIN.clone(), v: new THREE.Vector3(...vel), life: 0, rest: 0, mesh: null });
      setShots((s) => [...s.slice(-7), { id, vel }]);
    },
    [setShots],
  );

  const up = useMemo(() => new THREE.Vector3(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const n = useMemo(() => new THREE.Vector3(), []);

  const stepBall = (id: number, b: Live, h: number) => {
    b.v.y += GRAVITY * h;
    const prevY = b.p.y;
    b.p.addScaledVector(b.v, h);
    b.life += h;
    // table
    if (b.p.y < BALL_R && b.v.y < 0 && Math.abs(b.p.x) < 1.2 && b.p.z > -3.4 && b.p.z < 3) {
      b.p.y = BALL_R;
      b.v.y *= -0.62;
      b.v.x *= 0.82;
      b.v.z *= 0.82;
      if (Math.abs(b.v.y) < 0.5) b.rest += 1;
    }
    // cups
    for (let i = 0; i < cups.current.length; i++) {
      const c = cups.current[i];
      if (c.sunk || !c.body) continue;
      const ct = c.body.translation();
      const r = c.body.rotation();
      q.set(r.x, r.y, r.z, r.w);
      up.set(0, 1, 0).applyQuaternion(q);
      const upright = up.y > 0.92;
      const dx = b.p.x - ct.x;
      const dz = b.p.z - ct.z;
      const d = Math.hypot(dx, dz) || 1e-4;
      const rimY = ct.y + CUP_H;
      const speed = b.v.length();
      if (upright) {
        if (prevY >= rimY && b.p.y < rimY) {
          if (d < CUP_TOP - 0.022) {
            // clean drop: it is in
            c.sunk = true;
            c.body.setEnabled(false);
            live.current.delete(id);
            setShots((s) => s.filter((x) => x.id !== id));
            onSink(i);
            return;
          }
          if (d < CUP_TOP + BALL_R) {
            // rim: kick out and rattle the cup
            n.set(dx / d, 0, dz / d);
            b.p.y = rimY;
            b.v.y = Math.abs(b.v.y) * 0.45;
            b.v.x = b.v.x * 0.4 + n.x * 1.3;
            b.v.z = b.v.z * 0.4 + n.z * 1.3;
            c.body.wakeUp();
            c.body.applyImpulseAtPoint({ x: -n.x * 0.004 * speed, y: 0, z: -n.z * 0.004 * speed }, { x: ct.x + n.x * CUP_TOP, y: rimY, z: ct.z + n.z * CUP_TOP }, true);
            continue;
          }
        }
        if (b.p.y < rimY && b.p.y > ct.y) {
          const t = (b.p.y - ct.y) / CUP_H;
          const wall = CUP_BOT + t * (CUP_TOP - CUP_BOT) + BALL_R;
          if (d < wall && d > wall - 0.09) {
            n.set(dx / d, 0, dz / d);
            const vn = b.v.x * n.x + b.v.z * n.z;
            if (vn < 0) {
              b.v.x -= 1.45 * vn * n.x;
              b.v.z -= 1.45 * vn * n.z;
              b.p.x = ct.x + n.x * wall;
              b.p.z = ct.z + n.z * wall;
              c.body.wakeUp();
              c.body.applyImpulseAtPoint({ x: n.x * vn * 0.0075, y: 0, z: n.z * vn * 0.0075 }, { x: b.p.x, y: b.p.y, z: b.p.z }, true);
            }
          }
        }
      } else {
        // a cup on its side is just an obstacle
        const dy = b.p.y - (ct.y + 0.1);
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 0.2 + BALL_R) {
          n.set(dx, dy, dz).normalize();
          const vn = b.v.dot(n);
          if (vn < 0) {
            b.v.addScaledVector(n, -1.4 * vn);
            c.body.wakeUp();
            c.body.applyImpulse({ x: n.x * vn * 0.006, y: 0, z: n.z * vn * 0.006 }, true);
          }
        }
      }
    }
    if (b.p.y < -2.5 || b.life > 7 || b.rest > 40) {
      live.current.delete(id);
      setShots((s) => s.filter((x) => x.id !== id));
    }
  };

  useFrame((state, dt) => {
    // slow camera drift toward the pointer
    cam.current.x += (state.pointer.x * 0.35 - cam.current.x) * Math.min(1, dt * 2);
    cam.current.y += (state.pointer.y * 0.12 - cam.current.y) * Math.min(1, dt * 2);
    state.camera.position.set(cam.current.x, 1.62 + cam.current.y, 3.95);
    state.camera.lookAt(0, 0.3, -1.2);

    const total = Math.min(dt, 0.1);
    const steps = Math.max(1, Math.ceil(total / (1 / 240)));
    const h = total / steps;
    live.current.forEach((b, id) => {
      for (let k = 0; k < steps && live.current.has(id); k++) stepBall(id, b, h);
      if (b.mesh) b.mesh.position.copy(b.p);
    });
  });

  const move = (e: ThreeEvent<PointerEvent>) => {
    if (reticle.current) {
      reticle.current.position.set(e.point.x, TABLE_Y + CUP_H + 0.01, e.point.z);
      reticle.current.visible = true;
    }
  };

  return (
    <>
      <color attach="background" args={["#0a0a0a"]} />
      <fog attach="fog" args={["#0a0a0a", 7, 13]} />
      <ambientLight intensity={0.22} />
      <spotLight position={[-3.2, 6, 3.5]} angle={0.5} penumbra={0.8} intensity={120} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0002} />
      <pointLight position={[2.6, 1.6, -4.2]} intensity={38} color={RED} />
      <pointLight position={[-2.8, 1.2, -3.6]} intensity={14} color="#ffffff" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3.2} position={[0, 5, 2]} scale={[8, 3, 1]} rotation={[-Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} position={[-5, 2, 0]} scale={[2, 6, 1]} rotation={[0, Math.PI / 2, 0]} />
        <Lightformer form="rect" intensity={2.2} color={RED} position={[5, 1.5, -3]} scale={[2, 5, 1]} rotation={[0, -Math.PI / 2, 0]} />
        <Lightformer form="ring" intensity={2} position={[0, 2.5, -7]} scale={3} />
      </Environment>

      <Physics key={round} gravity={[0, GRAVITY, 0]} paused={!active}>
        <RigidBody type="fixed" friction={0.7} restitution={0.55}>
          <CuboidCollider args={[1.2, 0.06, 3.2]} position={[0, TABLE_Y - 0.06, -0.2]} />
          <mesh position={[0, TABLE_Y - 0.06, -0.2]} receiveShadow raycast={() => null}>
            <boxGeometry args={[2.4, 0.12, 6.4]} />
            <meshStandardMaterial key={tex ? "t" : "n"} color={tex ? "#ffffff" : "#0d0d0d"} map={tex ?? undefined} roughness={0.62} metalness={0} envMapIntensity={0.35} />
          </mesh>
        </RigidBody>
        {RACK.map((p, i) => (
          <Cup key={i} pos={p} geo={geo} sunk={sunk[i]} onReady={(b) => {
            cups.current[i].body = b;
          }} />
        ))}
      </Physics>

      {shots.map((sh) => (
        <mesh
          key={sh.id}
          castShadow
          raycast={() => null}
          position={ORIGIN}
          ref={(m) => {
            const b = live.current.get(sh.id);
            if (b) b.mesh = m;
          }}
        >
          <sphereGeometry args={[BALL_R, 32, 32]} />
          <meshPhysicalMaterial color="#fbfaf6" roughness={0.38} clearcoat={0.4} />
        </mesh>
      ))}

      {/* aiming plane at rim height */}
      <mesh position={[0, TABLE_Y + CUP_H, -0.6]} rotation={[-Math.PI / 2, 0, 0]} onPointerMove={move} onPointerDown={(e) => fire(e.point)} onPointerOut={() => reticle.current && (reticle.current.visible = false)}>
        <planeGeometry args={[9, 9]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={reticle} rotation={[-Math.PI / 2, 0, 0]} visible={false} raycast={() => null}>
        <ringGeometry args={[0.085, 0.1, 48]} />
        <meshBasicMaterial color="#fafafa" transparent opacity={0.9} depthTest={false} />
      </mesh>
    </>
  );
}

/* ------------------------------------------------------------------ export */

export default function Rack({ active }: { active: boolean }) {
  const [shots, setShots] = useState<Shot[]>([]);
  const [sunk, setSunk] = useState<boolean[]>(() => RACK.map(() => false));
  const [thrown, setThrown] = useState(0);
  const [round, setRound] = useState(0);
  const made = sunk.filter(Boolean).length;
  const wrapShots = useCallback((f: (s: Shot[]) => Shot[]) => {
    setShots((prev) => {
      const next = f(prev);
      if (next.length > prev.length) setThrown((t) => t + 1);
      return next;
    });
  }, []);
  const rerack = () => {
    setShots([]);
    setSunk(RACK.map(() => false));
    setThrown(0);
    setRound((r) => r + 1);
  };
  return (
    <div className={s.rack}>
      <Canvas shadows dpr={[1, 1.75]} frameloop={active ? "always" : "never"} camera={{ fov: 36, near: 0.1, far: 40, position: [0, 1.62, 3.95] }} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <Suspense fallback={null}>
          <Scene shots={shots} setShots={wrapShots} sunk={sunk} onSink={(i) => setSunk((prev) => prev.map((v, k) => (k === i ? true : v)))} round={round} active={active} />
        </Suspense>
      </Canvas>
      <div className={`${s.rackHud} ${s.mono}`}>
        <span>
          <b>{made}</b> of 10 sunk
        </span>
        <span>
          <b>{thrown}</b> thrown
        </span>
        <button type="button" onClick={rerack}>
          Rerack
        </button>
      </div>
      {made === 10 && <div className={s.rackWin}>Dean&apos;s List.</div>}
    </div>
  );
}
