import * as THREE from "three";
import type { Collider, DriveInput, JobKind } from "./types";

const RADIUS = 1.15;

const STATS: Record<JobKind, { accel: number; max: number; color: number }> = {
  cab: { accel: 26, max: 16, color: 0xf5c400 },
  box: { accel: 22, max: 14, color: 0xe08a2f },
  eats: { accel: 24, max: 15, color: 0xef3d3d },
};

export type Vehicle = {
  kind: JobKind;
  root: THREE.Group;
  chassis: THREE.Group;
  wheels: THREE.Object3D[];
  passenger: THREE.Group;
  x: number;
  z: number;
  heading: number;
  speed: number;
  steer: number;
  bumps: number;
  bumpWait: number;
  extra: number;
};

export type GarageCar = {
  id: string;
  name: string;
  price: number;
  extra: number;
  stars: number;
  color: number;
  galaxy?: boolean;
};

export const GARAGE_CARS: GarageCar[] = [
  { id: "zip", name: "Zip", price: 20, extra: 2, stars: 2, color: 0x3ec6ff },
  { id: "breeze", name: "Breeze", price: 40, extra: 3, stars: 3, color: 0x3ddc84 },
  { id: "flash", name: "Flash", price: 70, extra: 4, stars: 4, color: 0xc084fc },
  { id: "nova", name: "Nova", price: 110, extra: 2, stars: 5, color: 0xff4fa3, galaxy: true },
  { id: "rocket", name: "Rocket", price: 150, extra: 2, stars: 5, color: 0xff4f6d },
];

function paint(color: number, roughness = 0.42) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05, envMapIntensity: 0.45 });
}

export function createTrafficCar(color: number, galaxy: boolean, stars: number) {
  const root = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.48, 3.15), showCarMaterial(color, galaxy));
  body.position.y = 0.62;
  body.castShadow = true;
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.28, 0.4, 1.25),
    new THREE.MeshStandardMaterial({ color: 0x9ad7ff, roughness: 0.16, metalness: 0.02, envMapIntensity: 0.4 }),
  );
  cabin.position.y = 1.02;
  cabin.castShadow = true;
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff4c2, emissive: 0xfff1b0, emissiveIntensity: 0.7 });
  root.add(body, cabin);
  const wheels: THREE.Object3D[] = [];
  for (const [x, z] of [
    [-0.78, 1.05],
    [0.78, 1.05],
    [-0.78, -1.05],
    [0.78, -1.05],
  ] as const) {
    wheels.push(addWheel(root, x, z));
  }
  for (const side of [-0.48, 0.48]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.08), lightMat);
    lamp.position.set(side, 0.64, 1.58);
    root.add(lamp);
  }
  const badge = makeStarSprite(stars);
  badge.position.y = 1.7;
  root.add(badge);
  return { root, wheels };
}

export function showCarMaterial(color: number, galaxy = false) {
  if (!galaxy) return paint(color);
  return new THREE.MeshStandardMaterial({
    map: galaxyTexture(),
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.34,
    envMapIntensity: 1.2,
    emissive: 0x9a3dff,
    emissiveIntensity: 0.35,
  });
}

function galaxyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (!ctx) return texture;
  const nebula = ctx.createLinearGradient(0, 0, 256, 256);
  nebula.addColorStop(0, "#2a0845");
  nebula.addColorStop(0.3, "#c026d3");
  nebula.addColorStop(0.5, "#ff4f9a");
  nebula.addColorStop(0.72, "#7c3aed");
  nebula.addColorStop(1, "#14061f");
  ctx.fillStyle = nebula;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 16; i += 1) {
    const x = hash01(i + 2) * 256;
    const y = hash01(i + 9) * 256;
    const puff = ctx.createRadialGradient(x, y, 2, x, y, 36 + hash01(i) * 28);
    puff.addColorStop(0, i % 2 === 0 ? "rgba(255,105,180,0.9)" : "rgba(168,85,247,0.85)");
    puff.addColorStop(1, "rgba(40,0,70,0)");
    ctx.fillStyle = puff;
    ctx.beginPath();
    ctx.arc(x, y, 64, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 90; i += 1) {
    ctx.fillStyle = i % 6 === 0 ? "#ffd6f2" : "#ffffff";
    const size = i % 11 === 0 ? 2.4 : 1.2;
    ctx.fillRect(hash01(i + 20) * 256, hash01(i + 50) * 256, size, size);
  }
  texture.needsUpdate = true;
  return texture;
}

function hash01(n: number) {
  const x = Math.sin(n * 127.1 + 19.2) * 43758.5453;
  return x - Math.floor(x);
}

function addWheel(parent: THREE.Group, x: number, z: number) {
  const geo = new THREE.CylinderGeometry(0.4, 0.4, 0.34, 14);
  geo.rotateZ(Math.PI / 2);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x1c2430, roughness: 0.92 }));
  const hubGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.36, 10);
  hubGeo.rotateZ(Math.PI / 2);
  const hub = new THREE.Mesh(hubGeo, new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.35, metalness: 0.2 }));
  mesh.add(hub);
  mesh.position.set(x, 0.4, z);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeRider() {
  const group = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xf1c7a0, roughness: 0.7 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0x49b36a, roughness: 0.7 });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), skin);
  head.position.set(0, 1.68, 0.05);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.28), shirt);
  body.position.set(0, 1.42, 0.05);
  group.add(head, body);
  group.visible = false;
  return group;
}

function roofSign(text: string, bg: string, fg: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.28, 0.28), paint(0xffe27a));
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = fg;
  ctx.font = "800 72px Nunito, Trebuchet MS, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 68);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.32, 0.12),
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.5, emissive: 0xffcc44, emissiveIntensity: 0.25 }),
  );
  mesh.position.set(0, 1.55, 0);
  return mesh;
}

export function createVehicle(kind: JobKind): Vehicle {
  const root = new THREE.Group();
  const chassis = new THREE.Group();
  root.add(chassis);
  const { color } = STATS[kind];
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.55, kind === "box" ? 4.1 : 3.5), paint(color));
  body.name = "body";
  body.position.set(0, 0.72, kind === "box" ? -0.2 : 0);
  body.castShadow = true;
  chassis.add(body);

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.46, kind === "box" ? 1.2 : 1.55),
    new THREE.MeshStandardMaterial({ color: 0x9ad7ff, roughness: 0.16, metalness: 0.02, envMapIntensity: 0.4 }),
  );
  cabin.position.set(0, 1.16, kind === "box" ? 1.05 : 0.05);
  cabin.castShadow = true;
  chassis.add(cabin);

  const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff8d8, emissive: 0xfff3b0, emissiveIntensity: 0.85 });
  const nose = kind === "box" ? 1.95 : 1.78;
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.18, 0.16), paint(0xf7f8fb, 0.32));
  bumper.position.set(0, 0.52, nose);
  chassis.add(bumper);
  for (const side of [-0.55, 0.55]) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), lightMat);
    lamp.position.set(side, 0.78, nose);
    chassis.add(lamp);
  }

  if (kind === "cab") {
    chassis.add(roofSign("CAB", "#f5c400", "#1c2430"));
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(1.74, 0.12, 3.52),
      new THREE.MeshStandardMaterial({ color: 0x1c2430, roughness: 0.5 }),
    );
    stripe.position.y = 0.86;
    chassis.add(stripe);
  } else if (kind === "box") {
    const cargo = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.15, 1.8), paint(0xc47a3a, 0.8));
    cargo.position.set(0, 1.45, -0.85);
    cargo.castShadow = true;
    chassis.add(cargo);
    chassis.add(roofSign("BOX", "#e8c48a", "#1c2430"));
    const sign = chassis.children.at(-1);
    if (sign) sign.position.set(0, 2.2, -0.85);
  } else {
    const cargo = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 1.05), paint(0xfff7ea, 0.7));
    cargo.position.set(0, 1.22, -1.05);
    cargo.castShadow = true;
    chassis.add(cargo);
    chassis.add(roofSign("EATS", "#fff7ea", "#c0392b"));
    const sign = chassis.children.at(-1);
    if (sign) sign.position.set(0, 1.72, -1.05);
  }

  const wheels = [
    addWheel(chassis, -0.86, 1.15),
    addWheel(chassis, 0.86, 1.15),
    addWheel(chassis, -0.86, -1.15),
    addWheel(chassis, 0.86, -1.15),
  ];
  const passenger = makeRider();
  chassis.add(passenger);
  const stars = makeStarSprite(1);
  stars.name = "stars";
  stars.position.set(0, kind === "box" ? 3.15 : 2.55, 0);
  root.add(stars);

  const vehicle: Vehicle = {
    kind,
    root,
    chassis,
    wheels,
    passenger,
    x: -26,
    z: -26,
    heading: 0,
    speed: 0,
    steer: 0,
    bumps: 0,
    bumpWait: 0,
    extra: 0,
  };
  syncMesh(vehicle);
  return vehicle;
}

export function tuneVehicle(vehicle: Vehicle, extra: number, color: number | null, stars: number, galaxy = false) {
  vehicle.extra = extra;
  const body = vehicle.chassis.getObjectByName("body") as THREE.Mesh | undefined;
  const material = body?.material;
  if (material instanceof THREE.MeshStandardMaterial) {
    if (galaxy) {
      material.map = galaxyTexture();
      material.color.set(0xffffff);
      material.emissive.set(0x9a3dff);
      material.emissiveIntensity = 0.35;
      material.roughness = 0.32;
      material.metalness = 0.16;
    } else {
      material.map = null;
      material.color.set(color ?? STATS[vehicle.kind].color);
      material.emissive.set(0x000000);
      material.emissiveIntensity = 0;
      material.roughness = 0.4;
      material.metalness = 0.08;
    }
    material.needsUpdate = true;
  }
  const badge = vehicle.root.getObjectByName("stars");
  if (badge instanceof THREE.Sprite && badge.material instanceof THREE.SpriteMaterial) {
    badge.material.map?.dispose();
    badge.material.map = starTexture(stars);
    badge.material.needsUpdate = true;
  }
}

export function makeStarSprite(stars: number) {
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTexture(stars), transparent: true, depthWrite: false }));
  sprite.scale.set(1.7, 0.36, 1);
  sprite.position.y = 2.35;
  return sprite;
}

function starTexture(stars: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (!ctx) return texture;
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = i < stars ? "#ffd84a" : "#9aa3b2";
    drawStar(ctx, 36 + i * 62, 32, 24);
  }
  texture.needsUpdate = true;
  return texture;
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + i * (Math.PI / 5);
    const reach = i % 2 === 0 ? radius : radius * 0.42;
    const px = x + Math.cos(angle) * reach;
    const py = y + Math.sin(angle) * reach;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function syncMesh(vehicle: Vehicle) {
  vehicle.root.position.set(vehicle.x, 0, vehicle.z);
  vehicle.root.rotation.y = vehicle.heading;
  vehicle.chassis.rotation.z = THREE.MathUtils.lerp(vehicle.chassis.rotation.z, -vehicle.steer * 0.08, 0.2);
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function pushOut(x: number, z: number, box: Collider): { x: number; z: number; hit: boolean } {
  const closestX = clamp(x, box.minX, box.maxX);
  const closestZ = clamp(z, box.minZ, box.maxZ);
  const dx = x - closestX;
  const dz = z - closestZ;
  const d2 = dx * dx + dz * dz;
  if (d2 >= RADIUS * RADIUS) return { x, z, hit: false };
  if (d2 < 1e-8) {
    const left = x - box.minX;
    const right = box.maxX - x;
    const down = z - box.minZ;
    const up = box.maxZ - z;
    const min = Math.min(left, right, down, up);
    if (min === left) return { x: box.minX - RADIUS, z, hit: true };
    if (min === right) return { x: box.maxX + RADIUS, z, hit: true };
    if (min === down) return { x, z: box.minZ - RADIUS, hit: true };
    return { x, z: box.maxZ + RADIUS, hit: true };
  }
  const dist = Math.sqrt(d2);
  const push = (RADIUS - dist) / dist;
  return { x: x + dx * push, z: z + dz * push, hit: true };
}

export function onPavement(
  x: number,
  z: number,
  roads: number[],
  half: number,
  lots: { minX: number; maxX: number; minZ: number; maxZ: number }[] = [],
) {
  for (const road of roads) {
    if (Math.abs(x - road) <= half || Math.abs(z - road) <= half) return true;
  }
  return lots.some((lot) => x >= lot.minX && x <= lot.maxX && z >= lot.minZ && z <= lot.maxZ);
}

export function stepVehicle(
  vehicle: Vehicle,
  input: DriveInput,
  dt: number,
  colliders: Collider[],
  roads: number[],
  driveHalf: number,
  onBump: () => void,
  lots: { minX: number; maxX: number; minZ: number; maxZ: number }[] = [],
) {
  const stats = STATS[vehicle.kind];
  const paved = onPavement(vehicle.x, vehicle.z, roads, driveHalf, lots);
  const steerInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
  vehicle.steer = steerInput;

  if (input.gas && !input.brake) vehicle.speed += (stats.accel + vehicle.extra * 1.5) * dt;
  else if (input.brake && !input.gas) {
    if (vehicle.speed > 0.4) vehicle.speed -= 40 * dt;
    else vehicle.speed -= 16 * dt;
  }

  const drag = paved ? 2.4 : 7;
  if (vehicle.speed > 0) vehicle.speed = Math.max(0, vehicle.speed - drag * dt);
  else if (vehicle.speed < 0) vehicle.speed = Math.min(0, vehicle.speed + drag * dt);

  const max = paved ? stats.max + vehicle.extra : 7;
  vehicle.speed = clamp(vehicle.speed, -6, max);

  const moving = Math.abs(vehicle.speed) > 0.35;
  if (moving) {
    const dir = vehicle.speed >= 0 ? 1 : -1;
    const speedFactor = 1 / (1 + Math.abs(vehicle.speed) * 0.028);
    vehicle.heading += steerInput * 2.35 * speedFactor * dir * dt;
  } else if (steerInput !== 0) {
    vehicle.heading += steerInput * 1.15 * dt;
  }

  vehicle.x += Math.sin(vehicle.heading) * vehicle.speed * dt;
  vehicle.z += Math.cos(vehicle.heading) * vehicle.speed * dt;

  let hit = false;
  for (let pass = 0; pass < 2; pass += 1) {
    for (const box of colliders) {
      if ((box.minY ?? 0) > 1.4) continue;
      const next = pushOut(vehicle.x, vehicle.z, box);
      vehicle.x = next.x;
      vehicle.z = next.z;
      hit = hit || next.hit;
    }
  }
  vehicle.bumpWait = Math.max(0, vehicle.bumpWait - dt);
  if (hit) {
    vehicle.speed *= 0.32;
    if (vehicle.bumpWait <= 0) {
      vehicle.bumps += 1;
      vehicle.bumpWait = 0.7;
      onBump();
    }
  }

  const spin = vehicle.speed * dt * 2.4;
  for (const wheel of vehicle.wheels) wheel.rotateX(spin);
  syncMesh(vehicle);
  return paved;
}

export function placeVehicle(vehicle: Vehicle, x: number, z: number) {
  vehicle.x = x;
  vehicle.z = z;
  vehicle.speed = 0;
  vehicle.heading = 0;
  syncMesh(vehicle);
}
