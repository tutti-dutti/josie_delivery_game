import * as THREE from "three";
import type { ShopKind } from "./shops";
import type { Collider, Spot } from "./types";
import { GOGO, gogo } from "./money";
import { GARAGE_CARS, createTrafficCar, makeStarSprite, showCarMaterial } from "./vehicle";

export const ROADS = [-78, -26, 26, 78];
export const ROAD_HALF = 7;
export const DRIVE_HALF = 10;

export const FLOOR_H = 4.7;

export const SPOTS: Spot[] = [
  { id: "pizza", name: "Pizza Planet", kind: "restaurant", x: 42, z: -26 },
  { id: "taco", name: "Taco Town", kind: "restaurant", x: 48, z: -26 },
  { id: "burger", name: "Burger Barn", kind: "restaurant", x: 56, z: -26 },
  { id: "noodle", name: "Noodle Nest", kind: "restaurant", x: 62, z: -26 },
  { id: "smoothie", name: "Smoothie Stop", kind: "restaurant", x: 66, z: -26 },
  { id: "donut", name: "Donut Hole", kind: "restaurant", x: 0, z: 78 },
  { id: "bakery", name: "Sunrise Bakery", kind: "restaurant", x: -60, z: 78 },
  { id: "juice", name: "Juice Bar", kind: "restaurant", x: -8, z: 26 },
  { id: "scoop", name: "Scoop Shop", kind: "restaurant", x: 45, z: 26 },
  { id: "sandwich", name: "Sandwich Shop", kind: "restaurant", x: -26, z: -54 },
  { id: "chicken", name: "Cluck House", kind: "restaurant", x: 0, z: -78 },
  { id: "blue", name: "Blue House", kind: "home", x: -44, z: 78 },
  { id: "green", name: "Green House", kind: "home", x: -78, z: -60 },
  { id: "yellow", name: "Yellow House", kind: "home", x: 52, z: 78 },
  { id: "pink", name: "Pink House", kind: "home", x: 78, z: 52 },
  { id: "cozy", name: "Cozy House", kind: "home", x: 78, z: -52 },
  { id: "red", name: "Red House", kind: "home", x: -78, z: -52 },
  { id: "park", name: "City Park", kind: "place", x: -78, z: 0 },
  { id: "school", name: "School", kind: "place", x: -58, z: 26 },
  { id: "library", name: "Library", kind: "place", x: -26, z: -6 },
  { id: "market", name: "Market", kind: "place", x: 26, z: 8 },
  { id: "fountain", name: "Fountain Stop", kind: "place", x: 26, z: 26 },
  { id: "playground", name: "Playground", kind: "place", x: -26, z: 26 },
  { id: "fair", name: "Funland", kind: "place", x: 78, z: 148 },
  { id: "fairbites", name: "Funland Bites", kind: "restaurant", x: 78, z: 162 },
];

export type City = {
  spots: Spot[];
  colliders: Collider[];
  roads: number[];
  driveHalf: number;
  clouds: THREE.Mesh[];
  home: { x: number; z: number };
  home2: { x: number; z: number };
  house: House;
  house2: House | null;
  rooms: Room[];
  garage: { x: number; z: number };
  garageRoom: Room;
  garageClerk: THREE.Group;
  garageCounter: { x: number; z: number };
  shops: PlayerShop[];
  mall: { x: number; z: number };
  stairs: Stair[];
  people: CityPerson[];
  seats: CafeSeat[];
  diners: Diner[];
  residents: Resident[];
  traffic: TrafficCar[];
  dropHomes: DropHome[];
  parks: ParkSpot[];
  lots: Lot[];
  sun: THREE.DirectionalLight;
  fair: { x: number; z: number };
};

export type CafeSeat = {
  x: number;
  z: number;
  floor: number;
  heading: number;
  free: boolean;
  saved: boolean;
  lift?: number;
  y?: number;
  venue: string;
  door: { x: number; z: number };
  inside: { x: number; z: number };
};

export type Diner = {
  mesh: THREE.Group;
  x: number;
  z: number;
  floor: number;
  heading: number;
  phase: "walk" | "eat" | "leave";
  seat: CafeSeat;
  holding: boolean;
  left: number;
  path: { x: number; z: number }[];
  index: number;
  stuck: number;
};

export type Lot = {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
};

export type Resident = {
  mesh: THREE.Group;
  x: number;
  z: number;
  heading: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  spots: { x: number; z: number; heading: number; sit: boolean }[];
  index: number;
  sitting: boolean;
  left: number;
  stuck: number;
};

export type PlayerShop = {
  id: string;
  name: string;
  kind: ShopKind;
  spotId: string;
  floor: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  counter: { x: number; z: number };
  clerk: THREE.Group;
  pickup?: boolean;
  sells?: boolean;
};

export type Stair = {
  x: number;
  z: number;
  floor: number;
  toFloor: number;
  destX: number;
  destZ: number;
};

export type CityPerson = {
  mesh: THREE.Group;
  x: number;
  z: number;
  y: number;
  heading: number;
  speed: number;
  path: { x: number; z: number; gaze?: { x: number; z: number } }[];
  index: number;
  dir: 1 | -1;
  wait: number;
  dwell: number;
  phase: number;
};

export type TrafficCar = {
  mesh: THREE.Group;
  wheels: THREE.Object3D[];
  x: number;
  z: number;
  heading: number;
  speed: number;
  cruise: number;
  path: { x: number; z: number }[];
  index: number;
  police?: boolean;
};

export type House = {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  doorX: number;
  doorZ: number;
  roof: THREE.Object3D;
};

export type ParkSpot = {
  id: string;
  x: number;
  z: number;
};

export type DropHome = {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  standX: number;
  standZ: number;
  doorX: number;
  doorZ: number;
};

export type Room = {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  roof: THREE.Object3D;
};

let openRooms: Room[] = [];
let garageClerk: THREE.Group | null = null;
let garageCounter = { x: 0, z: 0 };
let playerShops: PlayerShop[] = [];
let mallStairs: Stair[] = [];
let cityPeople: CityPerson[] = [];
let cafeSeats: CafeSeat[] = [];
let diners: Diner[] = [];
let residents: Resident[] = [];
let traffic: TrafficCar[] = [];
let dropHomes: DropHome[] = [];
let parks: ParkSpot[] = [];
let lots: Lot[] = [];
let mallPin = { x: 52, z: -26 };

const glass = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  map: windowTexture(),
  roughness: 0.2,
  metalness: 0.05,
});

const roofMat = new THREE.MeshStandardMaterial({ color: 0xe07a45, roughness: 0.72 });
const doorMat = new THREE.MeshStandardMaterial({ color: 0x4a3328, roughness: 0.8 });
const woodMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.62 });
const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.55 });
const bedMat = new THREE.MeshStandardMaterial({ color: 0x6b8fd6, roughness: 0.75 });
const cushionMat = new THREE.MeshStandardMaterial({ color: 0xf2d26b, roughness: 0.8 });
const darkMat = new THREE.MeshStandardMaterial({ color: 0x2c313a, roughness: 0.5 });

type Interior = "shop" | "home" | "desk" | "garage" | "diner";
type DoorSide = "x+" | "x-" | "z+" | "z-";

function addBox(
  scene: THREE.Scene,
  colliders: Collider[],
  x: number,
  z: number,
  w: number,
  h: number,
  d: number,
  material: THREE.Material,
  solid = true,
  lift = 0,
  floorY = 0,
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, floorY + h / 2 + 0.08 + lift, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  if (solid) {
    colliders.push({
      minX: x - w / 2,
      maxX: x + w / 2,
      minZ: z - d / 2,
      maxZ: z + d / 2,
      minY: floorY,
      maxY: floorY + h + 0.5,
    });
  }
  return mesh;
}

function doorSide(x: number, z: number): DoorSide {
  let best = Infinity;
  let side: "x+" | "x-" | "z+" | "z-" = "z+";
  for (const road of ROADS) {
    const dx = Math.abs(road - x);
    if (dx < best) {
      best = dx;
      side = road >= x ? "x+" : "x-";
    }
    const dz = Math.abs(road - z);
    if (dz < best) {
      best = dz;
      side = road >= z ? "z+" : "z-";
    }
  }
  return side;
}

function spotInRoom(side: DoorSide, minX: number, maxX: number, minZ: number, maxZ: number, along: number, into: number) {
  if (side === "z+") return { x: along, z: minZ + into };
  if (side === "z-") return { x: along, z: maxZ - into };
  if (side === "x+") return { x: minX + into, z: along };
  return { x: maxX - into, z: along };
}

function furnish(
  scene: THREE.Scene,
  colliders: Collider[],
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  side: DoorSide,
  kind: Interior,
  livedIn = false,
) {
  if (kind === "diner") return;
  const wide = side === "z+" || side === "z-";
  const spanMin = wide ? minX : minZ;
  const spanMax = wide ? maxX : maxZ;
  const depth = wide ? maxZ - minZ : maxX - minX;
  const mid = (spanMin + spanMax) / 2;
  const put = (
    along: number,
    into: number,
    w: number,
    h: number,
    d: number,
    material: THREE.Material,
    solid = true,
    lift = 0,
  ) => {
    const spot = spotInRoom(side, minX, maxX, minZ, maxZ, along, into);
    const sizeW = wide ? w : d;
    const sizeD = wide ? d : w;
    addBox(scene, colliders, spot.x, spot.z, sizeW, h, sizeD, material, solid, lift);
  };

  if (kind === "desk") {
    for (let along = spanMin + 2.3; along <= spanMax - 1.8; along += 2.7) {
      for (let into = 2.1; into <= depth - 2; into += 2.6) {
        if (Math.abs(along - mid) < 1.2 && into > depth * 0.5) continue;
        put(along, into, 1.15, 0.78, 0.7, woodMat);
        put(along, into + 0.55, 0.42, 0.48, 0.42, darkMat);
      }
    }
    put(mid, 1.35, Math.min(spanMax - spanMin - 2.4, 4.2), 1.7, 0.4, whiteMat);
    return;
  }

  if (kind === "garage") {
    GARAGE_CARS.forEach((car, index) => {
      const front = index >= 3;
      const rowIndex = front ? index - 3 : index;
      const count = front ? GARAGE_CARS.length - 3 : 3;
      const along = mid + (rowIndex - (count - 1) / 2) * (front ? 6 : 5.2);
      const spot = spotInRoom(side, minX, maxX, minZ, maxZ, along, front ? 6.2 : 2.4);
      addShowCar(scene, colliders, spot.x, spot.z, car.color, `${car.name}\n${gogo(car.price)}`, side, car.stars, car.galaxy === true);
    });
    addGarageCounter(scene, colliders, minX, maxX, minZ, maxZ, side);
    return;
  }

  if (kind === "home") {
    put(spanMin + 2.15, 1.7, 2.15, 0.42, 1.2, woodMat, livedIn);
    put(spanMin + 2.15, 1.7, 2.05, 0.18, 1.05, bedMat, false, 0.42);
    put(spanMin + 1.4, 1.45, 0.42, 0.16, 0.32, whiteMat, false, 0.58);
    put(spanMax - 1.25, 1.2, 0.48, 0.48, 0.48, whiteMat);
    put(spanMax - 1.25, 2.15, 0.7, 0.72, 0.42, whiteMat, livedIn);
    put(spanMax - 1.25, 3.05, 0.85, 1.35, 0.28, whiteMat);
    if (!livedIn) {
      const bed = spotInRoom(side, minX, maxX, minZ, maxZ, spanMin + 2.15, 1.7);
      const toilet = spotInRoom(side, minX, maxX, minZ, maxZ, spanMax - 1.25, 2.15);
      addHomeSeat(bed.x, bed.z, faceInto(side), 0.42);
      addHomeSeat(toilet.x, toilet.z, faceAlong(side, false), 0.36);
    }
    if (livedIn) addHousehold(scene, colliders, minX, maxX, minZ, maxZ, side);
    return;
  }

  const counter = Math.min(spanMax - spanMin - 3.2, 5.4);
  put(mid, 1.45, counter, 1.05, 0.7, woodMat);
  if (depth > 6.5 && spanMax - spanMin > 7) {
    put(mid - 2.15, 3.7, 1.15, 0.72, 1.15, woodMat);
    put(mid + 2.15, 3.7, 1.15, 0.72, 1.15, woodMat);
    put(mid - 2.15, 4.45, 0.42, 0.5, 0.42, cushionMat);
    put(mid + 2.15, 4.45, 0.42, 0.5, 0.42, cushionMat);
  }
}

function faceInto(side: DoorSide) {
  if (side === "z+") return 0;
  if (side === "z-") return Math.PI;
  if (side === "x+") return Math.PI / 2;
  return -Math.PI / 2;
}

function faceAlong(side: DoorSide, towardMax: boolean) {
  const wide = side === "z+" || side === "z-";
  if (wide) return towardMax ? Math.PI / 2 : -Math.PI / 2;
  return towardMax ? 0 : Math.PI;
}

function addHomeSeat(x: number, z: number, heading: number, lift: number) {
  cafeSeats.push({
    x,
    z,
    floor: 0,
    heading,
    free: true,
    saved: true,
    lift,
    venue: "your-house",
    door: { x: -36, z: 0 },
    inside: { x: -40, z: 0 },
  });
}

function addHousehold(
  scene: THREE.Scene,
  colliders: Collider[],
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  side: DoorSide,
) {
  const wide = side === "z+" || side === "z-";
  const spanMin = wide ? minX : minZ;
  const spanMax = wide ? maxX : maxZ;
  const depth = wide ? maxZ - minZ : maxX - minX;
  const mid = (spanMin + spanMax) / 2;
  const heading = faceInto(side);
  const couch = spotInRoom(side, minX, maxX, minZ, maxZ, spanMax - 1.7, 2.1);
  addBox(
    scene,
    colliders,
    couch.x,
    couch.z,
    wide ? 1.6 : 0.7,
    0.42,
    wide ? 0.7 : 1.6,
    cushionMat,
    true,
  );
  const sit = spotInRoom(side, minX, maxX, minZ, maxZ, spanMax - 1.7, 3.05);
  const stand = spotInRoom(side, minX, maxX, minZ, maxZ, mid, Math.max(3.6, depth * 0.55));
  const spots = [
    { x: sit.x, z: sit.z, heading, sit: true },
    { x: stand.x, z: stand.z, heading, sit: false },
  ];
  const looks = [
    { shirt: 0x4c8dff, hair: "bun" },
    { shirt: 0xf48fb1, hair: "short" },
  ];
  looks.forEach((look, index) => {
    const spot = spots[index] ?? spots[0];
    if (!spot) return;
    const mesh = makePerson(look.shirt);
    setHair(mesh, look.hair);
    if (spot.sit) poseSitting(mesh, true);
    mesh.position.set(spot.x, 0, spot.z);
    mesh.rotation.y = heading;
    scene.add(mesh);
    residents.push({
      mesh,
      x: spot.x,
      z: spot.z,
      heading,
      minX: minX + 0.9,
      maxX: maxX - 0.9,
      minZ: minZ + 0.9,
      maxZ: maxZ - 0.9,
      spots,
      index,
      sitting: spot.sit,
      left: spot.sit ? 18 + index * 7 : 5,
      stuck: 0,
    });
  });
}

function addPickupClerk(
  scene: THREE.Scene,
  colliders: Collider[],
  id: string,
  name: string,
  x: number,
  z: number,
  w: number,
  d: number,
  nearDoor: boolean,
) {
  const minX = x - w / 2;
  const maxX = x + w / 2;
  const minZ = z - d / 2;
  const maxZ = z + d / 2;
  const side = doorSide(x, z);
  const depth = side === "z+" || side === "z-" ? d : w;
  const along = side === "z+" || side === "z-" ? x : z;
  const standInto = nearDoor ? depth - 1.6 : 2.35;
  const deskInto = nearDoor ? depth - 2.7 : 1.35;
  const clerkInto = nearDoor ? depth - 3.5 : 0.75;
  const stand = spotInRoom(side, minX, maxX, minZ, maxZ, along, standInto);
  const desk = spotInRoom(side, minX, maxX, minZ, maxZ, along, deskInto);
  const clerkAt = spotInRoom(side, minX, maxX, minZ, maxZ, along, clerkInto);
  const wide = side === "z+" || side === "z-";
  if (nearDoor) addBox(scene, colliders, desk.x, desk.z, wide ? 1.7 : 0.7, 1.05, wide ? 0.7 : 1.7, woodMat, true);
  const clerk = makePerson(0xf2d34b);
  setHair(clerk, "bun");
  clerk.position.set(clerkAt.x, 0, clerkAt.z);
  clerk.rotation.y = side === "z+" ? 0 : side === "z-" ? Math.PI : side === "x+" ? Math.PI / 2 : -Math.PI / 2;
  scene.add(clerk);
  addTinySign(scene, stand.x, stand.z, "Counter", side);
  playerShops.push({
    id: `pickup-${id}`,
    name,
    kind: "food",
    spotId: id,
    floor: 0,
    minX,
    maxX,
    minZ,
    maxZ,
    counter: stand,
    clerk,
    pickup: true,
  });
}

function addBuilding(
  scene: THREE.Scene,
  colliders: Collider[],
  x: number,
  z: number,
  w: number,
  d: number,
  h: number,
  color: number,
  room: Interior,
  awning?: number,
) {
  const minX = x - w / 2;
  const maxX = x + w / 2;
  const minZ = z - d / 2;
  const maxZ = z + d / 2;
  const thick = 0.42;
  const gap = Math.min(2.2, Math.min(w, d) - 1.4);
  const side = doorSide(x, z);
  const wallMat = wallMaterial(color);
  const addWall = (cx: number, cz: number, ww: number, dd: number) => {
    if (ww < 0.25 || dd < 0.25) return;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(ww, h, dd), wallMat);
    mesh.position.set(cx, h / 2, cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    colliders.push({ minX: cx - ww / 2, maxX: cx + ww / 2, minZ: cz - dd / 2, maxZ: cz + dd / 2 });
  };
  const splitX = (wallZ: number) => {
    const piece = (w - gap) / 2;
    addWall(minX + piece / 2, wallZ, piece, thick);
    addWall(maxX - piece / 2, wallZ, piece, thick);
  };
  const splitZ = (wallX: number) => {
    const piece = (d - gap) / 2;
    addWall(wallX, minZ + piece / 2, thick, piece);
    addWall(wallX, maxZ - piece / 2, thick, piece);
  };
  if (side === "z+") {
    addWall(x, minZ, w, thick);
    addWall(minX, z, thick, d);
    addWall(maxX, z, thick, d);
    splitX(maxZ);
  } else if (side === "z-") {
    addWall(x, maxZ, w, thick);
    addWall(minX, z, thick, d);
    addWall(maxX, z, thick, d);
    splitX(minZ);
  } else if (side === "x+") {
    addWall(minX, z, thick, d);
    addWall(x, minZ, w, thick);
    addWall(x, maxZ, w, thick);
    splitZ(maxX);
  } else {
    addWall(maxX, z, thick, d);
    addWall(x, minZ, w, thick);
    addWall(x, maxZ, w, thick);
    splitZ(minX);
  }

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(Math.max(1, w - 1), 0.1, Math.max(1, d - 1)),
    new THREE.MeshStandardMaterial({ color: 0xd8c4a4, roughness: 0.86 }),
  );
  floor.position.set(x, 0.05, z);
  floor.receiveShadow = true;
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(Math.min(3.2, w * 0.4), 0.04, Math.min(2.2, d * 0.35)),
    new THREE.MeshStandardMaterial({ color: awning ?? 0xf2d26b, roughness: 0.9 }),
  );
  rug.position.set(x, 0.12, z);
  scene.add(floor, rug);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, 0.35, d + 0.7), roofMat);
  roof.position.set(x, h + 0.12, z);
  scene.add(roof);
  if (awning !== undefined) {
    const wide = side === "z+" || side === "z-";
    const shade = new THREE.Mesh(
      new THREE.BoxGeometry(wide ? gap + 0.8 : 1.15, 0.14, wide ? 1.15 : gap + 0.8),
      new THREE.MeshStandardMaterial({ color: awning, roughness: 0.55 }),
    );
    if (side === "z+") shade.position.set(x, h * 0.42, maxZ + 0.65);
    else if (side === "z-") shade.position.set(x, h * 0.42, minZ - 0.65);
    else if (side === "x+") shade.position.set(maxX + 0.65, h * 0.42, z);
    else shade.position.set(minX - 0.65, h * 0.42, z);
    scene.add(shade);
  }
  openRooms.push({ minX, maxX, minZ, maxZ, roof });
  furnish(scene, colliders, minX, maxX, minZ, maxZ, side, room, room === "home");
}

function makeLabel(text: string, bg: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  const material = new THREE.SpriteMaterial({ transparent: true });
  if (ctx) {
    ctx.fillStyle = bg;
    roundRect(ctx, 8, 8, 496, 144, 36);
    ctx.fill();
    ctx.fillStyle = "#1c2430";
    ctx.font = "800 64px Nunito, Trebuchet MS, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 84);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    material.map = texture;
  }
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(text.length > 12 ? 11 : 9, 2.8, 1);
  return sprite;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function addLabel(scene: THREE.Scene, text: string, x: number, z: number, bg: string) {
  const sprite = makeLabel(text, bg);
  sprite.position.set(x, 7.2, z);
  scene.add(sprite);
}

function addSign(scene: THREE.Scene, text: string, x: number, z: number, bg: string, low = false) {
  const postMat = new THREE.MeshStandardMaterial({ color: 0xc4884a, roughness: 0.7 });
  const height = low ? 1.15 : 2.05;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, height, 8), postMat);
  post.position.set(x, height / 2, z);
  post.castShadow = true;
  const wide = Math.min(3.6, Math.max(1.55, text.length * 0.2));
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 200;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (ctx) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 640, 200);
    ctx.strokeStyle = "#1c2430";
    ctx.lineWidth = 18;
    ctx.strokeRect(10, 10, 620, 180);
    ctx.fillStyle = "#1c2430";
    ctx.font = `800 ${text.length > 14 ? 52 : text.length > 10 ? 64 : 78}px Nunito, Trebuchet MS, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 320, 104);
    texture.needsUpdate = true;
  }
  const boardMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.6 });
  const boardY = height + 0.12;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(wide, low ? 0.48 : 0.72), boardMat);
  face.position.set(x, boardY, z + 0.05);
  const back = face.clone();
  back.position.z = z - 0.05;
  back.rotation.y = Math.PI;
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(wide + 0.08, (low ? 0.48 : 0.72) + 0.08, 0.06),
    postMat,
  );
  frame.position.set(x, boardY, z);
  scene.add(post, frame, face, back);
}

let wheelTimerShown = -1;
let wheelTimerPaint: ((seconds: number) => void) | null = null;

function addWheelTimer(scene: THREE.Scene, x: number, z: number) {
  const postMat = new THREE.MeshStandardMaterial({ color: 0xc4884a, roughness: 0.7 });
  const height = 2.05;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, height, 8), postMat);
  post.position.set(x, height / 2, z);
  post.castShadow = true;
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 200;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const boardMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.6 });
  const boardY = height + 0.12;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.72), boardMat);
  face.position.set(x, boardY, z + 0.05);
  const back = face.clone();
  back.position.z = z - 0.05;
  back.rotation.y = Math.PI;
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.8, 0.06), postMat);
  frame.position.set(x, boardY, z);
  scene.add(post, frame, face, back);
  wheelTimerPaint = (seconds) => {
    if (!ctx) return;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const clock = `${mins}:${secs.toString().padStart(2, "0")}`;
    ctx.fillStyle = "#ffd0ea";
    ctx.fillRect(0, 0, 640, 200);
    ctx.strokeStyle = "#1c2430";
    ctx.lineWidth = 18;
    ctx.strokeRect(10, 10, 620, 180);
    ctx.fillStyle = "#1c2430";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "800 42px Nunito, Trebuchet MS, sans-serif";
    ctx.fillText("Ride", 320, 62);
    ctx.font = "800 92px Nunito, Trebuchet MS, sans-serif";
    ctx.fillText(clock, 320, 128);
    texture.needsUpdate = true;
  };
  wheelTimerPaint(WHEEL_SPIN);
}

function paintWheelTimer() {
  const loading = WHEEL_CARS * WHEEL_HOLD + (WHEEL_CARS - 1) * WHEEL_MOVE;
  const t = wheelClock % (loading + WHEEL_SPIN);
  const left = t >= loading ? Math.ceil(WHEEL_SPIN - (t - loading)) : WHEEL_SPIN;
  if (left === wheelTimerShown) return;
  wheelTimerShown = left;
  wheelTimerPaint?.(left);
}

function hash(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function paintCanvas(size: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function windowTexture() {
  return paintCanvas(256, (ctx) => {
    const glass = ctx.createLinearGradient(0, 0, 256, 256);
    glass.addColorStop(0, "#d7f4ff");
    glass.addColorStop(0.45, "#7ec8ea");
    glass.addColorStop(1, "#3d8ec4");
    ctx.fillStyle = glass;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fillRect(18, 16, 96, 28);
    ctx.fillRect(142, 16, 70, 18);
    ctx.strokeStyle = "#f7fbff";
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 240, 240);
    ctx.beginPath();
    ctx.moveTo(128, 8);
    ctx.lineTo(128, 248);
    ctx.moveTo(8, 128);
    ctx.lineTo(248, 128);
    ctx.stroke();
  });
}

function grassTexture() {
  const texture = paintCanvas(512, (ctx) => {
    ctx.fillStyle = "#5ed45a";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i += 1) {
      const shade = hash(i + 4);
      const x = hash(i + 20) * 512;
      const y = hash(i + 80) * 512;
      const puff = ctx.createRadialGradient(x, y, 4, x, y, 28 + shade * 36);
      puff.addColorStop(0, shade > 0.5 ? "rgba(196,255,120,0.55)" : "rgba(46,168,62,0.35)");
      puff.addColorStop(1, "rgba(94,212,90,0)");
      ctx.fillStyle = puff;
      ctx.beginPath();
      ctx.arc(x, y, 64, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(18, 18);
  texture.anisotropy = 8;
  return texture;
}

function plainAsphalt() {
  const texture = paintCanvas(256, (ctx) => {
    ctx.fillStyle = "#7d8794";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 400; i += 1) {
      const shade = hash(i + 3);
      ctx.fillStyle = shade > 0.55 ? "#8e98a4" : "#6c7582";
      const size = 1 + shade * 1.6;
      ctx.fillRect(hash(i + 11) * 256, hash(i + 40) * 256, size, size);
    }
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.anisotropy = 8;
  return texture;
}

function roadTexture() {
  const texture = paintCanvas(512, (ctx) => {
    ctx.fillStyle = "#7d8794";
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = "#f4f7fb";
    ctx.fillRect(0, 0, 18, 512);
    ctx.fillRect(494, 0, 18, 512);
    for (let i = 0; i < 700; i += 1) {
      const shade = hash(i + 3);
      ctx.fillStyle = shade > 0.55 ? "#8e98a4" : "#6c7582";
      const size = 1 + shade * 1.6;
      ctx.fillRect(hash(i + 11) * 512, hash(i + 40) * 512, size, size);
    }
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 2;
    for (let y = 24; y < 512; y += 46) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + 6);
      ctx.stroke();
    }
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 10);
  texture.anisotropy = 8;
  return texture;
}

function sidewalkTexture() {
  const texture = paintCanvas(256, (ctx) => {
    ctx.fillStyle = "#f3efe4";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#e2d8c6";
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 6, 244, 244);
    for (let i = 0; i < 400; i += 1) {
      ctx.fillStyle = hash(i) > 0.5 ? "#ddd4c4" : "#b7ad9c";
      ctx.fillRect(hash(i + 9) * 256, hash(i + 21) * 256, 2, 2);
    }
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(10, 22);
  texture.anisotropy = 8;
  return texture;
}

const wallCache = new Map<number, THREE.MeshStandardMaterial>();

function wallMaterial(color: number) {
  const saved = wallCache.get(color);
  if (saved) return saved;
  const hex = `#${color.toString(16).padStart(6, "0")}`;
  const texture = paintCanvas(128, (ctx) => {
    ctx.fillStyle = hex;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(0, 0, 128, 16);
    ctx.fillStyle = "#c9eeff";
    ctx.strokeStyle = "#fffdf8";
    ctx.lineWidth = 3;
    for (const y of [34, 78]) {
      for (let x = 16; x < 112; x += 36) {
        ctx.fillRect(x, y, 22, 26);
        ctx.strokeRect(x, y, 22, 26);
      }
    }
  });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 3);
  texture.anisotropy = 8;
  const material = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.72, metalness: 0.04 });
  wallCache.set(color, material);
  return material;
}

function skyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (!ctx) return texture;
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#1d6fe0");
  sky.addColorStop(0.45, "#3d98f5");
  sky.addColorStop(0.78, "#59b0ff");
  sky.addColorStop(1, "#7ec8ff");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 16, 512);
  texture.needsUpdate = true;
  return texture;
}

function offRoad(x: number, z: number) {
  return ROADS.every((road) => Math.abs(x - road) > 12.6 && Math.abs(z - road) > 12.6);
}

function plantTrees(scene: THREE.Scene, colliders: Collider[]) {
  const spots: { x: number; z: number; pine: boolean; scale: number }[] = [];
  const flowers: { x: number; z: number; color: number }[] = [];
  const taken: { x: number; z: number }[] = [];
  let n = 1;
  const indoors = (x: number, z: number) =>
    openRooms.some((room) => x > room.minX - 1.8 && x < room.maxX + 1.8 && z > room.minZ - 1.8 && z < room.maxZ + 1.8);
  const blocked = (x: number, z: number) =>
    indoors(x, z) ||
    colliders.some((box) => x > box.minX - 1.5 && x < box.maxX + 1.5 && z > box.minZ - 1.5 && z < box.maxZ + 1.5);
  const addTree = (x: number, z: number) => {
    if (x < -94 || x > 94 || z < -94 || z > 94) return;
    if (!offRoad(x, z) || blocked(x, z)) return;
    if (taken.some((spot) => (spot.x - x) ** 2 + (spot.z - z) ** 2 < 18)) return;
    taken.push({ x, z });
    const roll = hash(n);
    spots.push({ x, z, pine: roll > 0.78, scale: 0.82 + hash(n + 5) * 0.55 });
    n += 1;
  };
  const addFlower = (x: number, z: number) => {
    if (!offRoad(x, z) || blocked(x, z)) return;
    const colors = [0xf48fb1, 0xffe56a, 0xffffff, 0xff9a4a];
    flowers.push({ x, z, color: colors[Math.floor(hash(n) * colors.length)]! });
    n += 1;
  };

  for (const road of ROADS) {
    for (let along = -86; along <= 86; along += 18) {
      if (ROADS.some((other) => Math.abs(along - other) < 20)) continue;
      const j = (hash(n) - 0.5) * 4;
      addTree(road + 13.5, along + j);
      addTree(road - 13.5, along - j);
      addTree(along + j, road + 13.5);
      addTree(along - j, road - 13.5);
    }
  }

  const bands: [number, number][] = [
    [-62, -42],
    [-10, 10],
    [42, 62],
  ];
  for (const [x0, x1] of bands) {
    for (const [z0, z1] of bands) {
      for (let x = x0; x <= x1; x += 9) {
        for (let z = z0; z <= z1; z += 9) {
          const jx = (hash(n + 2) - 0.5) * 5;
          const jz = (hash(n + 8) - 0.5) * 5;
          if (hash(n) > 0.42) addTree(x + jx, z + jz);
          else if (hash(n) > 0.18) addFlower(x + jx, z + jz);
          n += 1;
        }
      }
    }
  }

  if (spots.length === 0) return;
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const trunks = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.22, 0.34, 1.55, 10),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }),
    spots.length,
  );
  const rounds = spots.filter((spot) => !spot.pine);
  const pines = spots.filter((spot) => spot.pine);
  const leaves = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1.45, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82 }),
    Math.max(1, rounds.length),
  );
  const puffs = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.95, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }),
    Math.max(1, rounds.length),
  );
  const cones = new THREE.InstancedMesh(
    new THREE.ConeGeometry(1.25, 3.1, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 }),
    Math.max(1, pines.length),
  );
  for (const mesh of [trunks, leaves, puffs, cones]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  }

  const greens = [0x3dcc4e, 0x67e86a, 0x2fbf55, 0x8cf07a, 0x24a844];
  spots.forEach((spot, index) => {
    dummy.position.set(spot.x, 0.78 * spot.scale, spot.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(spot.scale, spot.scale, spot.scale);
    dummy.updateMatrix();
    trunks.setMatrixAt(index, dummy.matrix);
    color.set(spot.pine ? 0x5c3b24 : 0x6b4630);
    trunks.setColorAt(index, color);
    colliders.push({ minX: spot.x - 0.75, maxX: spot.x + 0.75, minZ: spot.z - 0.75, maxZ: spot.z + 0.75 });
  });
  rounds.forEach((spot, index) => {
    dummy.position.set(spot.x, 2.25 * spot.scale, spot.z);
    dummy.scale.set(spot.scale, spot.scale * 0.82, spot.scale);
    dummy.updateMatrix();
    leaves.setMatrixAt(index, dummy.matrix);
    color.set(greens[index % greens.length]!);
    leaves.setColorAt(index, color);
    dummy.position.set(spot.x + 0.35 * spot.scale, 2.85 * spot.scale, spot.z - 0.2 * spot.scale);
    dummy.scale.set(spot.scale * 0.72, spot.scale * 0.62, spot.scale * 0.72);
    dummy.updateMatrix();
    puffs.setMatrixAt(index, dummy.matrix);
    color.set(greens[(index + 2) % greens.length]!);
    puffs.setColorAt(index, color);
  });
  pines.forEach((spot, index) => {
    dummy.position.set(spot.x, 2.55 * spot.scale, spot.z);
    dummy.rotation.set(0, hash(index + 9) * Math.PI, 0);
    dummy.scale.set(spot.scale, spot.scale, spot.scale);
    dummy.updateMatrix();
    cones.setMatrixAt(index, dummy.matrix);
    color.set(index % 2 === 0 ? 0x1e6834 : 0x2f7d42);
    cones.setColorAt(index, color);
  });
  for (const mesh of [trunks, leaves, puffs, cones]) {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.count = mesh === leaves || mesh === puffs ? rounds.length : mesh === cones ? pines.length : spots.length;
  }
  scene.add(trunks, leaves, puffs, cones);

  if (flowers.length === 0) return;
  const blooms = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.28, 6, 5),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }),
    flowers.length,
  );
  flowers.forEach((flower, index) => {
    dummy.position.set(flower.x, 0.22, flower.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 0.6, 1);
    dummy.updateMatrix();
    blooms.setMatrixAt(index, dummy.matrix);
    color.set(flower.color);
    blooms.setColorAt(index, color);
  });
  blooms.instanceMatrix.needsUpdate = true;
  if (blooms.instanceColor) blooms.instanceColor.needsUpdate = true;
  scene.add(blooms);
}

function addRoads(scene: THREE.Scene) {
  const span = 176;
  const sidewalk = new THREE.MeshStandardMaterial({ color: 0xffffff, map: sidewalkTexture(), roughness: 0.9 });
  const road = new THREE.MeshStandardMaterial({ color: 0xffffff, map: roadTexture(), roughness: 0.86, metalness: 0.04 });
  for (const x of ROADS) {
    const walk = new THREE.Mesh(new THREE.BoxGeometry(20, 0.06, span), sidewalk);
    walk.position.set(x, 0.03, 0);
    walk.receiveShadow = true;
    const lane = new THREE.Mesh(new THREE.BoxGeometry(14, 0.06, span), road);
    lane.position.set(x, 0.07, 0);
    lane.receiveShadow = true;
    scene.add(walk, lane);
  }
  for (const z of ROADS) {
    const walk = new THREE.Mesh(new THREE.BoxGeometry(span, 0.06, 20), sidewalk);
    walk.position.set(0, 0.045, z);
    walk.receiveShadow = true;
    const lane = new THREE.Mesh(new THREE.BoxGeometry(span, 0.06, 14), road);
    lane.position.set(0, 0.09, z);
    lane.receiveShadow = true;
    scene.add(walk, lane);
  }

  const dashGeo = new THREE.BoxGeometry(0.46, 0.03, 2.4);
  const dashMat = new THREE.MeshStandardMaterial({ color: 0xffe14a, roughness: 0.7 });
  const spots: { x: number; z: number; rot: number }[] = [];
  for (const x of ROADS) {
    for (let z = -84; z <= 84; z += 8) {
      if (ROADS.some((road) => Math.abs(z - road) < 12)) continue;
      spots.push({ x, z, rot: 0 });
    }
  }
  for (const z of ROADS) {
    for (let x = -84; x <= 84; x += 8) {
      if (ROADS.some((road) => Math.abs(x - road) < 12)) continue;
      spots.push({ x, z, rot: Math.PI / 2 });
    }
  }
  const dashes = new THREE.InstancedMesh(dashGeo, dashMat, spots.length);
  const dummy = new THREE.Object3D();
  spots.forEach((spot, index) => {
    dummy.position.set(spot.x, 0.14, spot.z);
    dummy.rotation.y = spot.rot;
    dummy.updateMatrix();
    dashes.setMatrixAt(index, dummy.matrix);
  });
  dashes.instanceMatrix.needsUpdate = true;
  scene.add(dashes);
  addStreetGear(scene);
}

function addStreetGear(scene: THREE.Scene) {
  const stripes: { x: number; z: number; rot: number }[] = [];
  const lights: { x: number; z: number; toward: number; axis: "x" | "z" }[] = [];
  const signs: { x: number; z: number; rot: number }[] = [];
  const paintCross = (x: number, z: number, acrossX: boolean) => {
    for (let i = -2; i <= 2; i += 1) {
      stripes.push({
        x: acrossX ? x + i * 1.55 : x,
        z: acrossX ? z : z + i * 1.55,
        rot: acrossX ? 0 : Math.PI / 2,
      });
    }
  };
  for (const rx of ROADS) {
    for (const rz of ROADS) {
      paintCross(rx, rz - 8.4, true);
      paintCross(rx, rz + 8.4, true);
      paintCross(rx - 8.4, rz, false);
      paintCross(rx + 8.4, rz, false);
      signs.push({ x: rx - 8.7, z: rz - 8.7, rot: Math.PI });
      signs.push({ x: rx + 8.7, z: rz + 8.7, rot: 0 });
      signs.push({ x: rx - 8.7, z: rz + 8.7, rot: -Math.PI / 2 });
      signs.push({ x: rx + 8.7, z: rz - 8.7, rot: Math.PI / 2 });
    }
  }
  const lines = [-88, ...ROADS, 88];
  for (let i = 0; i < lines.length - 1; i += 1) {
    const a = lines[i];
    const b = lines[i + 1];
    if (a === undefined || b === undefined || b - a < 24) continue;
    const spots = [a + (b - a) * 0.34, a + (b - a) * 0.66];
    for (const along of spots) {
      for (const road of ROADS) {
        lights.push({ x: road - 8.8, z: along, toward: 1, axis: "x" });
        lights.push({ x: road + 8.8, z: along, toward: -1, axis: "x" });
        lights.push({ x: along, z: road - 8.8, toward: 1, axis: "z" });
        lights.push({ x: along, z: road + 8.8, toward: -1, axis: "z" });
      }
    }
  }

  const stripeGeo = new THREE.BoxGeometry(1.15, 0.025, 2.5);
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf7f8fb, roughness: 0.72 });
  const stripeMesh = new THREE.InstancedMesh(stripeGeo, stripeMat, stripes.length);
  const dummy = new THREE.Object3D();
  stripes.forEach((stripe, index) => {
    dummy.position.set(stripe.x, 0.16, stripe.z);
    dummy.rotation.y = stripe.rot;
    dummy.updateMatrix();
    stripeMesh.setMatrixAt(index, dummy.matrix);
  });
  stripeMesh.instanceMatrix.needsUpdate = true;
  stripeMesh.receiveShadow = true;
  scene.add(stripeMesh);

  const poleGeo = new THREE.CylinderGeometry(0.08, 0.1, 5.4, 8);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x2c313b, roughness: 0.55, metalness: 0.45 });
  const armGeo = new THREE.BoxGeometry(1.15, 0.08, 0.08);
  const lampGeo = new THREE.BoxGeometry(0.55, 0.12, 0.28);
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xfff1c2,
    emissive: 0xffd56a,
    emissiveIntensity: 0.85,
    roughness: 0.35,
  });
  const poles = new THREE.InstancedMesh(poleGeo, poleMat, lights.length);
  const arms = new THREE.InstancedMesh(armGeo, poleMat, lights.length);
  const lamps = new THREE.InstancedMesh(lampGeo, lampMat, lights.length);
  lights.forEach((light, index) => {
    dummy.position.set(light.x, 2.7, light.z);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    poles.setMatrixAt(index, dummy.matrix);
    const armX = light.axis === "x" ? light.toward * 0.5 : 0;
    const armZ = light.axis === "z" ? light.toward * 0.5 : 0;
    dummy.position.set(light.x + armX, 5.35, light.z + armZ);
    dummy.rotation.y = light.axis === "x" ? 0 : Math.PI / 2;
    dummy.updateMatrix();
    arms.setMatrixAt(index, dummy.matrix);
    dummy.position.set(light.x + armX * 1.7, 5.28, light.z + armZ * 1.7);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    lamps.setMatrixAt(index, dummy.matrix);
  });
  poles.instanceMatrix.needsUpdate = true;
  arms.instanceMatrix.needsUpdate = true;
  lamps.instanceMatrix.needsUpdate = true;
  poles.castShadow = true;
  scene.add(poles, arms, lamps);

  const postGeo = new THREE.CylinderGeometry(0.06, 0.07, 2.15, 8);
  const postMat = new THREE.MeshStandardMaterial({ color: 0xd7dde6, roughness: 0.45, metalness: 0.35 });
  const signGeo = new THREE.PlaneGeometry(0.78, 0.78);
  const signMat = new THREE.MeshStandardMaterial({
    map: stopSignTexture(),
    roughness: 0.5,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const posts = new THREE.InstancedMesh(postGeo, postMat, signs.length);
  const boards = new THREE.InstancedMesh(signGeo, signMat, signs.length);
  signs.forEach((sign, index) => {
    dummy.position.set(sign.x, 1.08, sign.z);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    posts.setMatrixAt(index, dummy.matrix);
    dummy.position.set(sign.x, 2.15, sign.z);
    dummy.rotation.y = sign.rot;
    dummy.updateMatrix();
    boards.setMatrixAt(index, dummy.matrix);
  });
  posts.instanceMatrix.needsUpdate = true;
  boards.instanceMatrix.needsUpdate = true;
  posts.castShadow = true;
  scene.add(posts, boards);
  addTrafficLights(scene);
}

type SignalHead = {
  axis: "ns" | "ew";
  red: THREE.MeshStandardMaterial;
  yellow: THREE.MeshStandardMaterial;
  green: THREE.MeshStandardMaterial;
};

const signalHeads: SignalHead[] = [];
const policeLights: { red: THREE.MeshStandardMaterial; blue: THREE.MeshStandardMaterial }[] = [];

export function paintPoliceLights(time: number) {
  const blink = Math.sin(time * 12) > 0;
  for (const light of policeLights) {
    light.red.emissiveIntensity = blink ? 2.4 : 0.08;
    light.blue.emissiveIntensity = blink ? 0.08 : 2.4;
  }
}

function addTrafficLights(scene: THREE.Scene) {
  signalHeads.length = 0;
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.5, metalness: 0.4 });
  const housingMat = new THREE.MeshStandardMaterial({ color: 0x1b1f26, roughness: 0.45, metalness: 0.3 });
  const bulbGeo = new THREE.SphereGeometry(0.13, 12, 10);
  const place = (x: number, z: number, rot: number, axis: "ns" | "ew") => {
    const red = new THREE.MeshStandardMaterial({ color: 0x5a1010, emissive: 0xff1a1a, emissiveIntensity: 1.3, roughness: 0.35 });
    const yellow = new THREE.MeshStandardMaterial({ color: 0x5a4a10, emissive: 0x332800, emissiveIntensity: 0.15, roughness: 0.35 });
    const green = new THREE.MeshStandardMaterial({ color: 0x145218, emissive: 0x0c2a10, emissiveIntensity: 0.15, roughness: 0.35 });
    const group = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.35, 8), poleMat);
    pole.position.y = 1.68;
    pole.castShadow = true;
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.12, 0.18), housingMat);
    housing.position.set(0, 3.62, 0);
    housing.castShadow = true;
    const lamp = (material: THREE.Material, y: number) => {
      const mesh = new THREE.Mesh(bulbGeo, material);
      mesh.position.set(0, y, 0.1);
      return mesh;
    };
    group.add(pole, housing, lamp(red, 3.96), lamp(yellow, 3.62), lamp(green, 3.28));
    group.position.set(x, 0, z);
    group.rotation.y = rot;
    scene.add(group);
    signalHeads.push({ axis, red, yellow, green });
  };
  for (const ix of ROADS) {
    for (const iz of ROADS) {
      place(ix - 7.4, iz - 10.6, Math.PI, "ns");
      place(ix + 7.4, iz + 10.6, 0, "ns");
      place(ix - 10.6, iz + 7.4, -Math.PI / 2, "ew");
      place(ix + 10.6, iz - 7.4, Math.PI / 2, "ew");
    }
  }
}

export function signalPhase(time: number) {
  const t = ((time % 18) + 18) % 18;
  if (t < 7) return "ns-green";
  if (t < 9) return "ns-yellow";
  if (t < 16) return "ew-green";
  return "ew-yellow";
}

export function paintSignals(time: number) {
  const phase = signalPhase(time);
  for (const head of signalHeads) {
    const mine = head.axis === "ns" ? phase.startsWith("ns") : phase.startsWith("ew");
    const yellow = mine && phase.endsWith("yellow");
    const green = mine && !yellow;
    head.red.color.set(green || yellow ? 0x4a1212 : 0xff2a2a);
    head.red.emissive.set(green || yellow ? 0x2a0808 : 0xff1a1a);
    head.red.emissiveIntensity = green || yellow ? 0.12 : 1.5;
    head.yellow.color.set(yellow ? 0xffe14a : 0x5a4a12);
    head.yellow.emissive.set(yellow ? 0xffcc00 : 0x332800);
    head.yellow.emissiveIntensity = yellow ? 1.6 : 0.12;
    head.green.color.set(green ? 0x7dff78 : 0x1a4a22);
    head.green.emissive.set(green ? 0x39ff4a : 0x0c2a10);
    head.green.emissiveIntensity = green ? 1.6 : 0.12;
  }
}

export function lightSaysStop(x: number, z: number, fx: number, fz: number, time: number) {
  const northSouth = Math.abs(fz) >= Math.abs(fx);
  const going = northSouth ? fz : fx;
  if (Math.abs(going) < 0.35) return false;
  const along = northSouth ? z : x;
  const across = northSouth ? x : z;
  let road = ROADS[0] ?? 0;
  for (const candidate of ROADS) {
    if (Math.abs(candidate - across) < Math.abs(road - across)) road = candidate;
  }
  if (Math.abs(across - road) > 5) return false;
  let next: number | null = null;
  for (const candidate of ROADS) {
    const ahead = going > 0 ? candidate > along + 1.5 : candidate < along - 1.5;
    if (!ahead) continue;
    if (next === null || Math.abs(candidate - along) < Math.abs(next - along)) next = candidate;
  }
  if (next === null) return false;
  const stopLine = going > 0 ? next - 9 : next + 9;
  const gap = going > 0 ? stopLine - along : along - stopLine;
  if (gap < -1.2 || gap > 18) return false;
  const phase = signalPhase(time);
  const green = northSouth
    ? phase === "ns-green" || (phase === "ns-yellow" && gap < 4.5)
    : phase === "ew-green" || (phase === "ew-yellow" && gap < 4.5);
  return !green;
}

/** True only when this move crosses a stop line while that direction's light is red. */
export function ranRedLight(x0: number, z0: number, x1: number, z1: number, time: number) {
  const dx = x1 - x0;
  const dz = z1 - z0;
  const span = dx * dx + dz * dz;
  if (span < 0.04 || span > 196) return false;
  const phase = signalPhase(time);
  const nearest = (value: number) => {
    let road = ROADS[0] ?? 0;
    for (const candidate of ROADS) {
      if (Math.abs(candidate - value) < Math.abs(road - value)) road = candidate;
    }
    return road;
  };
  if (Math.abs(dz) >= Math.abs(dx)) {
    if (!phase.startsWith("ew")) return false;
    const north = dz > 0;
    for (const cross of ROADS) {
      const line = north ? cross - 9 : cross + 9;
      const crossed = north ? z0 < line && z1 >= line : z0 > line && z1 <= line;
      if (!crossed || z1 === z0) continue;
      const x = x0 + ((line - z0) / (z1 - z0)) * dx;
      if (Math.abs(x - nearest(x)) > 6.8) return false;
      return true;
    }
    return false;
  }
  if (!phase.startsWith("ns")) return false;
  const east = dx > 0;
  for (const cross of ROADS) {
    const line = east ? cross - 9 : cross + 9;
    const crossed = east ? x0 < line && x1 >= line : x0 > line && x1 <= line;
    if (!crossed || x1 === x0) continue;
    const z = z0 + ((line - x0) / (x1 - x0)) * dz;
    if (Math.abs(z - nearest(z)) > 6.8) return false;
    return true;
  }
  return false;
}

function stopSignTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (!ctx) return texture;
  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = "#e10600";
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (Math.PI / 8) + (i * Math.PI) / 4;
    const x = 128 + Math.cos(angle) * 112;
    const y = 128 + Math.sin(angle) * 112;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 14;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 64px Nunito, Trebuchet MS, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("STOP", 128, 134);
  texture.needsUpdate = true;
  return texture;
}

function rememberHome(id: string, cx: number, cz: number) {
  const room = openRooms[openRooms.length - 1];
  if (!room) return;
  const side = doorSide(cx, cz);
  const wide = side === "z+" || side === "z-";
  const spanMin = wide ? room.minX : room.minZ;
  const spanMax = wide ? room.maxX : room.maxZ;
  const depth = wide ? room.maxZ - room.minZ : room.maxX - room.minX;
  const mid = (spanMin + spanMax) / 2;
  const stand = spotInRoom(side, room.minX, room.maxX, room.minZ, room.maxZ, mid, Math.max(1.8, depth - 1.8));
  const door = spotInRoom(side, room.minX, room.maxX, room.minZ, room.maxZ, mid, depth + 1.6);
  dropHomes.push({
    id,
    minX: room.minX,
    maxX: room.maxX,
    minZ: room.minZ,
    maxZ: room.maxZ,
    standX: stand.x,
    standZ: stand.z,
    doorX: door.x,
    doorZ: door.z,
  });
}

function addHedge(scene: THREE.Scene, colliders: Collider[]) {
  const mat = new THREE.MeshStandardMaterial({ color: 0x2d7a3a, roughness: 1 });
  const hedges: Collider[] = [
    { minX: -108, maxX: -96, minZ: -108, maxZ: 108 },
    { minX: 96, maxX: 108, minZ: -108, maxZ: 108 },
    { minX: -108, maxX: 108, minZ: -108, maxZ: -96 },
    { minX: -108, maxX: 66, minZ: 96, maxZ: 108 },
    { minX: 92, maxX: 108, minZ: 96, maxZ: 108 },
  ];
  for (const box of hedges) {
    const w = box.maxX - box.minX;
    const d = box.maxZ - box.minZ;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 1.7, d), mat);
    mesh.position.set((box.minX + box.maxX) / 2, 0.85, (box.minZ + box.maxZ) / 2);
    mesh.castShadow = true;
    scene.add(mesh);
    colliders.push(box);
  }
}

export function buildCity(scene: THREE.Scene, twoPlayer = false): City {
  openRooms = [];
  playerShops = [];
  mallStairs = [];
  cityPeople = [];
  cafeSeats = [];
  diners = [];
  residents = [];
  traffic = [];
  dropHomes = [];
  parks = [];
  lots = [];
  policeLights.length = 0;
  fairGameStalls.length = 0;
  fairFoodTalk.length = 0;
  fairFoodLines.length = 0;
  fairQueues.length = 0;
  fairPressables.length = 0;
  lotCars.length = 0;
  lotSpots.length = 0;
  const colliders: Collider[] = [];
  moveColliders = colliders;
  scene.background = new THREE.Color(0x3d98f5);
  scene.fog = new THREE.Fog(0x7ec8ff, 180, 640);
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(520, 24, 16),
    new THREE.MeshBasicMaterial({ map: skyTexture(), side: THREE.BackSide, fog: false, depthWrite: false }),
  );
  scene.add(sky);
  const sunBall = new THREE.Mesh(
    new THREE.SphereGeometry(8, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xfff2b0, fog: false }),
  );
  sunBall.position.set(70, 78, -50);
  scene.add(sunBall);

  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(780, 780),
    new THREE.MeshStandardMaterial({ color: 0xffffff, map: grassTexture(), roughness: 1 }),
  );
  grass.rotation.x = -Math.PI / 2;
  grass.receiveShadow = true;
  scene.add(grass);

  const hemi = new THREE.HemisphereLight(0xcfeaff, 0x67d25a, 1.05);
  const sun = new THREE.DirectionalLight(0xfff6e4, 1.7);
  sun.position.set(46, 82, 26);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.camera.left = -36;
  sun.shadow.camera.right = 36;
  sun.shadow.camera.top = 36;
  sun.shadow.camera.bottom = -36;
  sun.shadow.camera.near = 8;
  sun.shadow.camera.far = 160;
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 1.5;
  scene.add(sun.target);
  scene.add(new THREE.AmbientLight(0xfff8ee, 0.48), hemi, sun);

  addRoads(scene);
  addHedge(scene, colliders);

  addBuilding(scene, colliders, -58, 48, 14, 14, 8, 0xc46a4a, "desk");
  addPickupClerk(scene, colliders, "school", "School", -58, 48, 14, 14, true);
  addLabel(scene, "School", -58, 26, "#f3d2c2");
  addBuilding(scene, colliders, -44, 58, 10, 10, 6, 0x4c8dff, "home");
  rememberHome("blue", -44, 58);
  addBuilding(scene, colliders, -60, -60, 8, 8, 6, 0x3d9a4a, "home");
  rememberHome("green", -60, -60);
  addLabel(scene, "Green House", -60, -70, "#b7f0c8");
  addBuilding(scene, colliders, 46, 58, 12, 12, 7, 0xf2d34b, "home");
  rememberHome("yellow", 46, 58);
  addBuilding(scene, colliders, 60, 46, 10, 12, 6, 0xf48fb1, "home");
  rememberHome("pink", 60, 46);
  addBuilding(scene, colliders, 58, -58, 11, 12, 6, 0xd7c4a3, "home");
  rememberHome("cozy", 58, -58);
  addBuilding(scene, colliders, -60, -46, 11, 12, 6.5, 0xe25b5b, "home");
  rememberHome("red", -60, -46);

  addBuilding(scene, colliders, -8, -6, 8, 7, 6, 0xf4f0e6, "desk");
  addPickupClerk(scene, colliders, "library", "Library", -8, -6, 8, 7, true);
  addLabel(scene, "Library", -26, -6, "#f4f0e6");
  addBuilding(scene, colliders, 8, 4, 8, 6, 5.5, 0x49b36a, "shop");
  addPickupClerk(scene, colliders, "market", "Market", 8, 4, 8, 6, false);
  addLabel(scene, "Market", 26, 8, "#b7f0c8");

  const stone = new THREE.MeshStandardMaterial({ color: 0xd5dbe3, roughness: 0.4 });
  const fountain = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 1.1, 20), stone);
  fountain.position.set(0, 0.55, 0);
  fountain.castShadow = true;
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(2.3, 2.3, 0.3, 20),
    new THREE.MeshStandardMaterial({ color: 0x49b7e8, roughness: 0.15, emissive: 0x1a6ea8, emissiveIntensity: 0.25 }),
  );
  water.position.set(0, 1.15, 0);
  scene.add(fountain, water);
  colliders.push({ minX: -3.6, maxX: 3.6, minZ: -3.6, maxZ: 3.6 });
  addLabel(scene, "Fountain Stop", 26, 26, "#d5f1ff");
  addBuilding(scene, colliders, 8, 42, 8, 7, 5.5, 0x7eb6d9, "shop");
  addPickupClerk(scene, colliders, "fountain", "Fountain Stop", 8, 42, 8, 7, false);

  addLabel(scene, "City Park", -78, 0, "#b7e7a8");
  addBuilding(scene, colliders, -63, -8, 7, 6, 5.5, 0x3d9a4a, "shop");
  addPickupClerk(scene, colliders, "park", "City Park", -63, -8, 7, 6, false);
  addLabel(scene, "Playground", -26, 26, "#ffe29a");
  addBuilding(scene, colliders, -42, 40, 8, 7, 5.5, 0xe0a040, "shop");
  addPickupClerk(scene, colliders, "playground", "Playground", -42, 40, 8, 7, false);

  const house = addHome(scene, colliders);
  addLabel(scene, twoPlayer ? "House 1" : "Your House", -26, 12, "#b7f0c8");
  const house2 = twoPlayer
    ? addHome(scene, colliders, { minX: -8, maxX: 8, minZ: -49, maxZ: -36, door: "z+", color: 0x7eb6ff, venue: "house-2" })
    : null;
  if (house2) addLabel(scene, "House 2", 12, -31, "#d7e4ff");

  addBuilding(scene, colliders, 50, -44, 24, 14, 7.5, 0x3d5bd9, "garage", 0xffe56a);
  addLabel(scene, "Garage", 50, -26, "#d7e4ff");
  const garageRoom = openRooms[openRooms.length - 1];
  addMall(scene, colliders);
  addTownRestaurants(scene, colliders);
  if (!garageRoom) throw new Error("Garage room missing");
  const yard = { minX: house.minX - 1, maxX: house.maxX + 2, minZ: house.minZ - 1, maxZ: house.maxZ + 1 };
  const yard2 = house2
    ? { minX: house2.minX - 1, maxX: house2.maxX + 1, minZ: house2.minZ - 1, maxZ: house2.maxZ + 8 }
    : null;
  colliders.push(yard);
  if (yard2) colliders.push(yard2);
  const drive = house2
    ? { minX: house2.doorX - 2.2, maxX: house2.doorX + 2.2, minZ: house2.maxZ - 0.4, maxZ: -32.6 }
    : null;
  if (drive) {
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(drive.maxX - drive.minX, 0.05, drive.maxZ - drive.minZ),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: roadTexture(), roughness: 0.9 }),
    );
    pad.position.set((drive.minX + drive.maxX) / 2, 0.08, (drive.minZ + drive.maxZ) / 2);
    pad.receiveShadow = true;
    scene.add(pad);
    colliders.push(drive);
    lots.push(drive);
  }
  const lotBlock = addParking(scene, colliders);
  plantTrees(scene, colliders);
  addStreetPeople(scene, colliders);
  addGarageBrowsers(scene);
  addTraffic(scene);
  for (const box of [yard, yard2, drive, ...lotBlock]) {
    if (!box) continue;
    const index = colliders.indexOf(box);
    if (index >= 0) colliders.splice(index, 1);
  }
  addAmusementPark(scene, colliders, twoPlayer);
  seedDiners(scene);

  const clouds: THREE.Mesh[] = [];
  const puff = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  for (const [x, y, z, s] of [
    [-40, 38, -20, 8],
    [30, 42, 10, 10],
    [70, 36, -40, 7],
  ] as const) {
    const cloud = new THREE.Mesh(new THREE.SphereGeometry(s, 12, 8), puff);
    cloud.position.set(x, y, z);
    cloud.scale.y = 0.55;
    scene.add(cloud);
    clouds.push(cloud);
  }

  for (const spot of SPOTS) {
    const onRoad = ROADS.some((road) => Math.abs(spot.x - road) <= ROAD_HALF || Math.abs(spot.z - road) <= ROAD_HALF);
    const inside = colliders.some(
      (box) => spot.x > box.minX && spot.x < box.maxX && spot.z > box.minZ && spot.z < box.maxZ,
    );
    if (!onRoad || inside) console.warn("Move this stop onto a road:", spot.name);
  }

  return {
    spots: SPOTS,
    colliders,
    roads: ROADS,
    driveHalf: DRIVE_HALF,
    clouds,
    home: { x: -26, z: 0 },
    home2: house2 ? { x: 0, z: -26 } : { x: -26, z: 0 },
    house,
    house2,
    rooms: openRooms,
    garage: { x: 50, z: -26 },
    garageRoom,
    garageClerk: garageClerk ?? new THREE.Group(),
    garageCounter,
    shops: playerShops,
    mall: mallPin,
    stairs: mallStairs,
    people: cityPeople,
    seats: cafeSeats,
    diners,
    residents,
    traffic,
    dropHomes,
    parks,
    lots,
    sun,
    fair: { x: 120, z: 200 },
  };
}

function addParking(scene: THREE.Scene, colliders: Collider[]) {
  const blockers: Collider[] = [];
  const asphalt = new THREE.MeshStandardMaterial({ color: 0xffffff, map: roadTexture(), roughness: 0.9 });
  const paint = new THREE.MeshStandardMaterial({ color: 0xf7f8fb, roughness: 0.55 });
  const pave = (minX: number, maxX: number, minZ: number, maxZ: number, lines: "none" | "x" | "z", id = "") => {
    const box = { minX, maxX, minZ, maxZ };
    const pad = new THREE.Mesh(new THREE.BoxGeometry(maxX - minX, 0.05, maxZ - minZ), asphalt);
    pad.position.set((minX + maxX) / 2, 0.08, (minZ + maxZ) / 2);
    pad.receiveShadow = true;
    scene.add(pad);
    if (lines === "x") {
      for (let x = minX + 2.7; x < maxX - 0.6; x += 2.7) {
        const mark = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, maxZ - minZ - 0.7), paint);
        mark.position.set(x, 0.12, (minZ + maxZ) / 2);
        scene.add(mark);
      }
    } else if (lines === "z") {
      for (let z = minZ + 2.7; z < maxZ - 0.6; z += 2.7) {
        const mark = new THREE.Mesh(new THREE.BoxGeometry(maxX - minX - 0.7, 0.02, 0.08), paint);
        mark.position.set((minX + maxX) / 2, 0.12, z);
        scene.add(mark);
      }
    }
    colliders.push(box);
    blockers.push(box);
    lots.push(box);
    if (id) parks.push({ id, x: (minX + maxX) / 2, z: (minZ + maxZ) / 2 });
  };
  pave(41, 63, -22, -13.3, "x", "mall");
  pave(-7, 7, 63.4, 71, "x", "donut");
  pave(-64, -56, 67.3, 74, "x", "bakery");
  pave(-12, -4, 29.2, 36.6, "x", "juice");
  pave(39, 51, 29.2, 36.6, "x", "scoop");
  pave(-36.5, -29, -58, -50, "z", "sandwich");
  pave(-8, 8, -73, -65.4, "x", "chicken");
  pave(-37.7, -30, -2.2, 2.2, "none");
  pave(-38.7, -30, 56, 60, "none", "blue");
  pave(32, 39.7, 56, 60, "none", "yellow");
  pave(65.3, 74, 44, 48, "none", "pink");
  pave(56, 60.2, -74, -64.3, "none", "cozy");
  pave(-74, -65.8, -48, -44, "none", "red");
  pave(-70.6, -65.2, 44, 52, "none", "school");
  pave(-18.6, -12.2, -9.2, -2.8, "none", "library");
  pave(12.3, 18.6, 1, 7, "none", "market");
  pave(4, 12, 33.4, 38.2, "none", "fountain");
  pave(-70.6, -66.7, -11, -5, "none", "park");
  pave(-46, -38, 33.4, 36.2, "none", "playground");
  pave(40, 60, -36.7, -33.4, "x", "garage");
  pave(-70.6, -64.2, -63, -57, "none", "green");
  return blockers;
}

function reservePlayerSeats(scene: THREE.Scene) {
  const groups = new Map<string, CafeSeat[]>();
  for (const seat of cafeSeats) {
    const list = groups.get(seat.venue) ?? [];
    list.push(seat);
    groups.set(seat.venue, list);
  }
  const padMat = new THREE.MeshStandardMaterial({
    color: 0x9dffb8,
    roughness: 0.4,
    emissive: 0x147a3a,
    emissiveIntensity: 0.4,
  });
  for (const seats of groups.values()) {
    const seat = seats[seats.length - 1];
    if (!seat || seat.saved) continue;
    seat.saved = true;
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 18), padMat);
    pad.position.set(seat.x, seat.floor * FLOOR_H + 0.22, seat.z);
    scene.add(pad);
  }
}

function seedDiners(scene: THREE.Scene) {
  reservePlayerSeats(scene);
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1, 0xff8a3d, 0x3d5bd9];
  const hairs = ["bun", "long", "short", "ponytail", "curly", "pigtails", "spiky", "buzz"];
  const groups = new Map<string, CafeSeat[]>();
  for (const seat of cafeSeats) {
    const list = groups.get(seat.venue) ?? [];
    list.push(seat);
    groups.set(seat.venue, list);
  }
  let n = 0;
  for (const seats of groups.values()) {
    seats.forEach((seat, index) => {
      const packed = seat.venue === "fairbites";
      if (seat.venue === "fair-zoom" || seat.venue === "fair-coaster" || seat.saved || (packed ? index % 4 === 3 : index % 2 === 1)) return;
      const mesh = makePerson(shirts[n % shirts.length] ?? 0x4c8dff);
      setHair(mesh, hairs[n % hairs.length] ?? "short");
      poseSitting(mesh, true);
      const arm = mesh.getObjectByName("arm");
      if (arm) arm.rotation.x = -0.8;
      mesh.position.set(seat.x, seat.floor * FLOOR_H, seat.z);
      mesh.rotation.y = seat.heading;
      scene.add(mesh);
      seat.free = false;
      diners.push({
        mesh,
        x: seat.x,
        z: seat.z,
        floor: seat.floor,
        heading: seat.heading,
        phase: "eat",
        seat,
        holding: true,
        left: 40 + Math.random() * 80,
        path: [],
        index: 0,
        stuck: 0,
      });
      n += 1;
    });
  }
}

function addGarageCounter(
  scene: THREE.Scene,
  colliders: Collider[],
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  side: DoorSide,
) {
  const checkout = placeCheckout(scene, colliders, minX, maxX, minZ, maxZ, side, 0xffe56a);
  garageCounter = checkout.counter;
  garageClerk = checkout.clerk;
}

function placeCheckout(
  scene: THREE.Scene,
  colliders: Collider[],
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  side: DoorSide,
  clerkColor: number,
) {
  const wide = side === "z+" || side === "z-";
  const spanMax = wide ? maxX : maxZ;
  const depth = wide ? maxZ - minZ : maxX - minX;
  const into = Math.max(4.2, depth * 0.62);
  const desk = spotInRoom(side, minX, maxX, minZ, maxZ, spanMax - 1.7, into);
  const seller = spotInRoom(side, minX, maxX, minZ, maxZ, spanMax - 0.95, into);
  const counter = spotInRoom(side, minX, maxX, minZ, maxZ, spanMax - 3.1, into);
  addBox(scene, colliders, desk.x, desk.z, wide ? 0.8 : 3.2, 1.1, wide ? 3.2 : 0.8, woodMat);
  addBox(scene, colliders, desk.x, desk.z, wide ? 0.45 : 0.7, 0.28, wide ? 0.7 : 0.45, darkMat, true, 1.1);
  const clerk = makePerson(clerkColor);
  clerk.position.set(seller.x, 0, seller.z);
  clerk.rotation.y = side === "z+" ? -Math.PI / 2 : side === "z-" ? Math.PI / 2 : side === "x+" ? Math.PI : 0;
  scene.add(clerk);
  const sign = spotInRoom(side, minX, maxX, minZ, maxZ, spanMax - 1.7, into - 1.5);
  addTinySign(scene, sign.x, sign.z, "Pay here", side);
  return { clerk, counter };
}

function addShowCar(
  scene: THREE.Scene,
  colliders: Collider[],
  x: number,
  z: number,
  color: number,
  label: string,
  side: DoorSide,
  stars: number,
  galaxy = false,
) {
  const car = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 2.8), showCarMaterial(color, galaxy));
  body.position.y = 0.55;
  body.castShadow = true;
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.38, 1.2),
    new THREE.MeshStandardMaterial({ color: 0xd7f3ff, roughness: 0.15 }),
  );
  cabin.position.y = 0.9;
  const badge = makeStarSprite(stars);
  car.add(body, cabin, badge);
  car.position.set(x, 0, z);
  car.rotation.y = side === "z+" ? 0 : side === "z-" ? Math.PI : side === "x+" ? Math.PI / 2 : -Math.PI / 2;
  scene.add(car);
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.06, 3.4),
    new THREE.MeshStandardMaterial({ color: 0xdfe7f2, roughness: 0.8 }),
  );
  pad.position.set(x, 0.16, z);
  pad.rotation.y = car.rotation.y;
  scene.add(pad);
  const towardDoor = side === "z+" ? 1.62 : side === "z-" ? -1.62 : 0;
  const towardDoorX = side === "x+" ? 1.62 : side === "x-" ? -1.62 : 0;
  addTinySign(scene, x + towardDoorX, z + towardDoor, label, side);
  const long = Math.abs(towardDoor) > 0;
  colliders.push(
    long
      ? { minX: x - 0.85, maxX: x + 0.85, minZ: z - 1.45, maxZ: z + 1.45 }
      : { minX: x - 1.45, maxX: x + 1.45, minZ: z - 0.85, maxZ: z + 0.85 },
  );
}

function fillMoneyLine(ctx: CanvasRenderingContext2D, line: string, x: number, y: number) {
  const mark = GOGO;
  const at = line.indexOf(mark);
  if (at < 0) {
    ctx.fillText(line, x, y);
    return;
  }
  const before = line.slice(0, at);
  const after = line.slice(at + mark.length);
  const plain = `${before}G${after}`;
  const width = ctx.measureText(plain).width;
  ctx.save();
  ctx.textAlign = "left";
  let cursor = x - width / 2;
  const draw = (part: string) => {
    if (!part) return;
    ctx.fillText(part, cursor, y);
    cursor += ctx.measureText(part).width;
  };
  draw(before);
  const gWidth = ctx.measureText("G").width;
  draw("G");
  const sample = ctx.measureText("G");
  const ascent = sample.actualBoundingBoxAscent || 28;
  const descent = sample.actualBoundingBoxDescent || 6;
  ctx.strokeStyle = ctx.fillStyle;
  ctx.lineWidth = Math.max(3, gWidth * 0.14);
  ctx.lineCap = "round";
  ctx.beginPath();
  const mid = cursor - gWidth / 2;
  ctx.moveTo(mid, y - ascent);
  ctx.lineTo(mid, y + descent);
  ctx.stroke();
  draw(after);
  ctx.restore();
}

function addTinySign(scene: THREE.Scene, x: number, z: number, text: string, side: DoorSide, floorY = 0) {
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.08), darkMat);
  post.position.set(x, floorY + 0.32, z);
  post.castShadow = true;
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(0.78, 0.46, 0.05),
    new THREE.MeshStandardMaterial({ map: tinySignTexture(text), roughness: 0.55 }),
  );
  board.position.set(x, floorY + 0.68, z);
  board.rotation.y = side === "z-" || side === "x-" ? Math.PI : side === "x+" ? Math.PI / 2 : side === "z+" ? 0 : -Math.PI / 2;
  if (side === "x+") board.rotation.y = Math.PI / 2;
  if (side === "x-") board.rotation.y = -Math.PI / 2;
  board.castShadow = true;
  scene.add(post, board);
}

function tinySignTexture(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (!ctx) return texture;
  ctx.fillStyle = "#fff7d6";
  ctx.fillRect(0, 0, 256, 160);
  ctx.strokeStyle = "#1c2430";
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 240, 144);
  ctx.fillStyle = "#1c2430";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lines = text.split("\n");
  ctx.font = "800 52px Nunito, Trebuchet MS, sans-serif";
  if (lines.length === 1) fillMoneyLine(ctx, lines[0] ?? "", 128, 80);
  else {
    fillMoneyLine(ctx, lines[0] ?? "", 128, 58);
    ctx.font = "800 44px Nunito, Trebuchet MS, sans-serif";
    fillMoneyLine(ctx, lines[1] ?? "", 128, 112);
  }
  texture.needsUpdate = true;
  return texture;
}

function addHome(
  scene: THREE.Scene,
  colliders: Collider[],
  plan?: { minX: number; maxX: number; minZ: number; maxZ: number; door: "x+" | "z+"; color: number; venue: string },
): House {
  const minX = plan?.minX ?? -58;
  const maxX = plan?.maxX ?? -38;
  const minZ = plan?.minZ ?? -7;
  const maxZ = plan?.maxZ ?? 7;
  const doorSide = plan?.door ?? "x+";
  const venue = plan?.venue ?? "your-house";
  const height = 7.2;
  const midZ = (minZ + maxZ) / 2;
  const doorZ = midZ;
  const midX = (minX + maxX) / 2;
  const doorHalf = 1.05;
  const thick = 0.45;
  const wallMat = wallMaterial(plan?.color ?? 0x8fd0a4);
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xc4894a, roughness: 0.75 });
  const couchMat = new THREE.MeshStandardMaterial({ color: 0x3d7ec9, roughness: 0.7 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.62 });

  const addWall = (x: number, z: number, w: number, d: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, height, d), wallMat);
    mesh.position.set(x, height / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  };

  if (doorSide === "z+") {
    addWall(midX, minZ, maxX - minX, thick);
    addWall(minX, midZ, thick, maxZ - minZ);
    addWall(maxX, midZ, thick, maxZ - minZ);
    const leftLen = midX - doorHalf - minX;
    addWall(minX + leftLen / 2, maxZ, leftLen, thick);
    const rightLen = maxX - (midX + doorHalf);
    addWall(maxX - rightLen / 2, maxZ, rightLen, thick);
  } else {
    addWall((minX + maxX) / 2, minZ, maxX - minX, thick);
    addWall((minX + maxX) / 2, maxZ, maxX - minX, thick);
    addWall(minX, (minZ + maxZ) / 2, thick, maxZ - minZ);
    const southLen = doorZ - doorHalf - minZ;
    addWall(maxX, minZ + southLen / 2, thick, southLen);
    const northLen = maxZ - (doorZ + doorHalf);
    addWall(maxX, maxZ - northLen / 2, thick, northLen);
  }

  const floor = new THREE.Mesh(new THREE.BoxGeometry(maxX - minX - 0.3, 0.12, maxZ - minZ - 0.3), floorMat);
  floor.position.set((minX + maxX) / 2, 0.06, (minZ + maxZ) / 2);
  floor.receiveShadow = true;
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(6.2, 0.05, 4.2),
    new THREE.MeshStandardMaterial({ color: 0xe25b5b, roughness: 0.9 }),
  );
  rug.position.set(midX, 0.14, doorZ);
  const couch = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.7, 3.5), couchMat);
  couch.position.set(minX + 1.7, 0.48, doorZ);
  couch.castShadow = true;
  const couchBack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.75, 3.5), couchMat);
  couchBack.position.set(minX + 1.05, 0.95, doorZ);
  couchBack.castShadow = true;
  colliders.push({ minX: minX + 0.7, maxX: minX + 1.35, minZ: doorZ - 1.85, maxZ: doorZ + 1.85 });
  const table = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 1.05), wood);
  table.position.set(midX, 0.4, doorZ);
  table.castShadow = true;
  colliders.push({ minX: midX - 0.95, maxX: midX + 0.95, minZ: doorZ - 0.6, maxZ: doorZ + 0.6 });
  const doormat = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.05, 1.4),
    new THREE.MeshStandardMaterial({ color: 0x6b4a32, roughness: 0.9 }),
  );
  doormat.position.set(doorSide === "z+" ? midX : maxX + 0.7, 0.04, doorSide === "z+" ? maxZ + 0.7 : doorZ);
  scene.add(floor, rug, couch, couchBack, table, doormat);
  const homeGate = {
    venue,
    door: doorSide === "z+" ? { x: midX, z: maxZ + 1.2 } : { x: maxX + 1.2, z: doorZ },
    inside: doorSide === "z+" ? { x: midX, z: maxZ - 1.6 } : { x: maxX - 1.6, z: doorZ },
  };
  for (const seatZ of [doorZ - 1.1, doorZ, doorZ + 1.1]) {
    cafeSeats.push({
      x: minX + 1.9,
      z: seatZ,
      floor: 0,
      heading: Math.PI / 2,
      free: true,
      saved: true,
      lift: 0.34,
      ...homeGate,
    });
  }
  for (const [seatZ, heading] of [
    [doorZ + 1.2, Math.PI],
    [doorZ - 1.2, 0],
  ] as const) {
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.5), cushionMat);
    cushion.position.set(midX, 0.46, seatZ);
    cushion.castShadow = true;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 0.08), wood);
    back.position.set(midX, 0.7, seatZ + (seatZ > doorZ ? 0.22 : -0.22));
    back.castShadow = true;
    scene.add(cushion, back);
    cafeSeats.push({
      x: midX,
      z: seatZ,
      floor: 0,
      heading,
      free: true,
      saved: true,
      lift: 0.32,
      ...homeGate,
    });
  }

  const roof = new THREE.Mesh(new THREE.BoxGeometry(maxX - minX + 1.4, 0.4, maxZ - minZ + 1.4), roofMat);
  roof.position.set((minX + maxX) / 2, height + 0.16, (minZ + maxZ) / 2);
  scene.add(roof);

  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(doorSide === "z+" ? doorHalf * 2 + 0.5 : 0.55, 0.35, doorSide === "z+" ? 0.55 : doorHalf * 2 + 0.5),
    doorMat,
  );
  lintel.position.set(doorSide === "z+" ? midX : maxX, 2.55, doorSide === "z+" ? maxZ : doorZ);
  const pane = new THREE.Mesh(
    new THREE.BoxGeometry(doorSide === "z+" ? 0.08 : 3.2, 1.8, doorSide === "z+" ? 3.2 : 0.08),
    glass,
  );
  pane.position.set(doorSide === "z+" ? maxX + 0.05 : midX, 4.4, doorSide === "z+" ? midZ : maxZ + 0.05);
  scene.add(lintel, pane);
  furnish(scene, colliders, minX, maxX, minZ, maxZ, doorSide, "home");
  openRooms.push({ minX, maxX, minZ, maxZ, roof });

  return {
    minX,
    maxX,
    minZ,
    maxZ,
    doorX: doorSide === "z+" ? midX : maxX + 1.5,
    doorZ: doorSide === "z+" ? maxZ + 1.5 : doorZ,
    roof,
  };
}

export function makePerson(shirt: number) {
  const group = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xf1c7a0, roughness: 0.7 });
  const cloth = new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.75 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x2c3a55, roughness: 0.8 });
  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48, 0.16), pants);
  legL.name = "legL";
  legL.position.set(-0.1, 0.24, 0);
  const legR = legL.clone();
  legR.name = "legR";
  legR.position.x = 0.1;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.26), cloth);
  torso.name = "shirt";
  torso.position.y = 0.7;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 16), skin);
  head.position.y = 1.12;
  const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xfffdf8, roughness: 0.28 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x1b1e28, roughness: 0.25 });
  const browMat = new THREE.MeshStandardMaterial({ color: 0x4a3428, roughness: 0.7 });
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0xc46b6b, roughness: 0.45 });
  const face: THREE.Object3D[] = [];
  for (const side of [-0.075, 0.075]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), eyeWhite);
    eye.position.set(side, 1.16, 0.19);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), pupilMat);
    pupil.position.set(side, 1.155, 0.228);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.018, 0.02), browMat);
    brow.position.set(side, 1.24, 0.2);
    brow.rotation.z = side < 0 ? 0.25 : -0.25;
    face.push(eye, pupil, brow);
  }
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.028, 0.03), mouthMat);
  mouth.position.set(0, 1.03, 0.2);
  const smile = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.02, 0.02), mouthMat);
  smile.position.set(-0.05, 1.042, 0.198);
  smile.rotation.z = 0.7;
  const smileR = smile.clone();
  smileR.position.set(0.05, 1.042, 0.198);
  smileR.rotation.z = -0.7;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.4, 0.12), cloth);
  arm.name = "arm";
  arm.position.set(0.3, 0.78, 0);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.38), new THREE.MeshStandardMaterial({ color: 0x243044 }));
  cap.name = "cap";
  cap.position.y = 1.28;
  cap.visible = false;
  const glasses = new THREE.Group();
  glasses.name = "glasses";
  glasses.visible = false;
  const lensMat = new THREE.MeshStandardMaterial({ color: 0x1c2430, roughness: 0.2 });
  for (const side of [-0.08, 0.08]) {
    const lens = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.04), lensMat);
    lens.position.set(side, 1.14, 0.16);
    glasses.add(lens);
  }
  const bow = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.08), new THREE.MeshStandardMaterial({ color: 0xe25b5b }));
  bow.name = "bow";
  bow.position.set(0, 0.98, 0.12);
  bow.visible = false;
  const crown = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.28), new THREE.MeshStandardMaterial({ color: 0xffd84a, metalness: 0.4 }));
  crown.name = "crown";
  crown.position.y = 1.42;
  crown.visible = false;
  const gold = new THREE.MeshStandardMaterial({ color: 0xffd84a, metalness: 0.55, roughness: 0.3 });
  const earrings = new THREE.Group();
  earrings.name = "earrings";
  earrings.visible = false;
  for (const side of [-0.16, 0.16]) {
    const gem = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), gold);
    gem.position.set(side, 1.05, 0.08);
    earrings.add(gem);
  }
  const necklace = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.06), gold);
  necklace.name = "necklace";
  necklace.position.set(0, 0.92, 0.12);
  necklace.visible = false;
  const bracelet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.14), gold);
  bracelet.name = "bracelet";
  bracelet.position.set(0.3, 0.62, 0);
  bracelet.visible = false;
  const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.12), new THREE.MeshStandardMaterial({ color: 0xe25b5b }));
  scarf.name = "scarf";
  scarf.position.set(0, 0.96, 0.14);
  scarf.visible = false;
  const vest = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.36, 0.18), new THREE.MeshStandardMaterial({ color: 0x243044 }));
  vest.name = "vest";
  vest.position.set(0, 0.74, 0.08);
  vest.visible = false;
  group.add(legL, legR, torso, head, arm, ...face, mouth, smile, smileR, cap, glasses, bow, crown, earrings, necklace, bracelet, scarf, vest, makeHair());
  setHair(group, "short");
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) mesh.castShadow = true;
  });
  return group;
}

export function poseSitting(person: THREE.Group, sitting: boolean) {
  const legL = person.getObjectByName("legL");
  const legR = person.getObjectByName("legR");
  if (!legL || !legR) return;
  if (sitting) {
    legL.position.set(-0.1, 0.48, 0.2);
    legL.rotation.x = Math.PI / 2;
    legR.position.set(0.1, 0.48, 0.2);
    legR.rotation.x = Math.PI / 2;
    return;
  }
  legL.position.set(-0.1, 0.24, 0);
  legL.rotation.x = 0;
  legR.position.set(0.1, 0.24, 0);
  legR.rotation.x = 0;
}

function hairMat(color: number) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.62 });
}

function makeHair() {
  const hair = new THREE.Group();
  hair.name = "hair";
  const add = (id: string, color: number, build: (part: THREE.Group, mat: THREE.Material) => void) => {
    const part = new THREE.Group();
    part.name = id;
    part.visible = false;
    build(part, hairMat(color));
    hair.add(part);
  };
  add("short", 0x4a2c1a, (part, mat) => {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), mat);
    cap.position.y = 1.27;
    cap.scale.y = 0.55;
    part.add(cap);
  });
  add("buzz", 0x1a120c, (part, mat) => {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.205, 14, 10), mat);
    cap.position.y = 1.24;
    cap.scale.y = 0.38;
    part.add(cap);
  });
  add("long", 0x24160f, (part, mat) => {
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), mat);
    top.position.y = 1.27;
    top.scale.y = 0.5;
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.1), mat);
    side.position.set(-0.18, 0.95, 0.02);
    const sideR = side.clone();
    sideR.position.x = 0.18;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.5, 0.07), mat);
    back.position.set(0, 0.9, -0.16);
    part.add(top, side, sideR, back);
  });
  add("curly", 0xe0b15a, (part, mat) => {
    for (let i = 0; i < 7; i += 1) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat);
      const angle = (i / 7) * Math.PI * 2;
      puff.position.set(Math.cos(angle) * 0.12, 1.28 + (i % 2) * 0.04, Math.sin(angle) * 0.1);
      part.add(puff);
    }
  });
  add("ponytail", 0x8d3b2a, (part, mat) => {
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 8), mat);
    top.position.y = 1.26;
    top.scale.y = 0.48;
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.42, 8), mat);
    tail.position.set(0, 0.98, -0.2);
    tail.rotation.x = 0.4;
    part.add(top, tail);
  });
  add("bun", 0x2a1a12, (part, mat) => {
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), mat);
    top.position.y = 1.24;
    top.scale.y = 0.4;
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), mat);
    bun.position.y = 1.42;
    part.add(top, bun);
  });
  add("spiky", 0x6a3d9a, (part, mat) => {
    for (let i = 0; i < 5; i += 1) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.22, 6), mat);
      spike.position.set((i - 2) * 0.07, 1.38, i % 2 === 0 ? 0.04 : -0.02);
      spike.rotation.z = (i - 2) * 0.18;
      part.add(spike);
    }
  });
  add("pigtails", 0xf48fb1, (part, mat) => {
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), mat);
    top.position.y = 1.25;
    top.scale.y = 0.42;
    for (const side of [-0.2, 0.2]) {
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), mat);
      tail.position.set(side, 1.02, 0.02);
      part.add(tail);
    }
    part.add(top);
  });
  return hair;
}

export function setHair(person: THREE.Group, style: string) {
  const hair = person.getObjectByName("hair");
  if (!hair) return;
  let matched = false;
  for (const part of hair.children) {
    const show = part.name === style;
    part.visible = show;
    matched = matched || show;
  }
  if (!matched) {
    const fallback = hair.getObjectByName("short");
    if (fallback) fallback.visible = true;
  }
}

export function dressWalker(person: THREE.Group, shirt: number, worn: string | readonly string[]) {
  const extras = new Set(typeof worn === "string" ? worn.split(",") : worn);
  extras.delete("none");
  extras.delete("");
  for (const name of ["shirt", "arm"]) {
    const piece = person.getObjectByName(name);
    if (piece instanceof THREE.Mesh && piece.material instanceof THREE.MeshStandardMaterial) piece.material.color.set(shirt);
  }
  for (const name of ["cap", "glasses", "bow", "crown", "earrings", "necklace", "bracelet", "scarf", "vest"]) {
    const extra = person.getObjectByName(name);
    if (extra) extra.visible = extras.has(name);
  }
}

function addDiningTable(
  scene: THREE.Scene,
  colliders: Collider[],
  x: number,
  z: number,
  axis: "x" | "z",
  room: { minX: number; maxX: number; minZ: number; maxZ: number },
  gate: { venue: string; door: { x: number; z: number }; inside: { x: number; z: number } },
) {
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.8), woodMat);
  top.position.set(x, 0.74, z);
  top.castShadow = true;
  top.receiveShadow = true;
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.16), woodMat);
  leg.position.set(x, 0.36, z);
  leg.castShadow = true;
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.03, 14),
    new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.4 }),
  );
  plate.position.set(x, 0.8, z);
  const food = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xe07a3d, roughness: 0.55 }),
  );
  food.position.set(x, 0.88, z);
  scene.add(top, leg, plate, food);
  colliders.push({
    minX: x - 0.6,
    maxX: x + 0.6,
    minZ: z - 0.4,
    maxZ: z + 0.4,
    minY: 0.25,
    maxY: 0.95,
  });
  const chairs =
    axis === "z"
      ? [
          { x, z: z + 1.05, heading: Math.PI, sitter: true },
          { x, z: z - 1.05, heading: 0, sitter: false },
        ]
      : [
          { x: x + 1.05, z, heading: -Math.PI / 2, sitter: true },
          { x: x - 1.05, z, heading: Math.PI / 2, sitter: false },
        ];
  for (const chair of chairs) {
    if (
      chair.x < room.minX + 0.85 ||
      chair.x > room.maxX - 0.85 ||
      chair.z < room.minZ + 0.85 ||
      chair.z > room.maxZ - 0.85
    ) {
      continue;
    }
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.48), cushionMat);
    seat.position.set(chair.x, 0.46, chair.z);
    seat.castShadow = true;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.46, 0.08), woodMat);
    back.position.set(
      chair.x - Math.sin(chair.heading) * 0.22,
      0.7,
      chair.z - Math.cos(chair.heading) * 0.22,
    );
    back.rotation.y = chair.heading;
    back.castShadow = true;
    scene.add(seat, back);
    cafeSeats.push({
      x: chair.x,
      z: chair.z,
      floor: 0,
      heading: chair.heading,
      free: true,
      saved: false,
      venue: gate.venue,
      door: gate.door,
      inside: gate.inside,
    });
  }
}

function addTownRestaurants(scene: THREE.Scene, colliders: Collider[]) {
  const place = (
    id: string,
    name: string,
    x: number,
    z: number,
    w: number,
    d: number,
    color: number,
    awning: number,
    sign: string,
  ) => {
    addBuilding(scene, colliders, x, z, w, d, 6.4, color, "diner", awning);
    const minX = x - w / 2;
    const maxX = x + w / 2;
    const minZ = z - d / 2;
    const maxZ = z + d / 2;
    const side = doorSide(x, z);
    const wide = side === "z+" || side === "z-";
    const span = wide ? w : d;
    const depth = wide ? d : w;
    const mid = wide ? x : z;
    const spanMin = wide ? minX : minZ;
    const room = { minX, maxX, minZ, maxZ };
    const counterW = Math.min(span - 3.4, 6.2);
    const desk = spotInRoom(side, minX, maxX, minZ, maxZ, mid, 1.4);
    const stand = spotInRoom(side, minX, maxX, minZ, maxZ, mid, 2.55);
    const clerkAt = spotInRoom(side, minX, maxX, minZ, maxZ, mid, 0.65);
    addBox(
      scene,
      colliders,
      desk.x,
      desk.z,
      wide ? counterW : 0.7,
      1.05,
      wide ? 0.7 : counterW,
      woodMat,
      true,
    );
    const clerk = makePerson(color);
    setHair(clerk, "bun");
    clerk.position.set(clerkAt.x, 0, clerkAt.z);
    clerk.rotation.y = side === "z+" ? 0 : side === "z-" ? Math.PI : side === "x+" ? Math.PI / 2 : -Math.PI / 2;
    scene.add(clerk);
    addTinySign(scene, stand.x, stand.z, "Order", side);
    const boardAt = spotInRoom(side, minX, maxX, minZ, maxZ, mid, 0.35);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(wide ? 1.8 : 0.08, 0.9, wide ? 0.08 : 1.8),
      new THREE.MeshStandardMaterial({ color: awning, roughness: 0.5 }),
    );
    board.position.set(boardAt.x, 2.2, boardAt.z);
    scene.add(board);
    const potAt = spotInRoom(side, minX, maxX, minZ, maxZ, spanMin + 1.25, 1.15);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.28, 8), darkMat);
    pot.position.set(potAt.x, 0.2, potAt.z);
    const leaves = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x3d9a4a, roughness: 0.7 }),
    );
    leaves.position.set(potAt.x, 0.55, potAt.z);
    scene.add(pot, leaves);
    const lampMat = new THREE.MeshStandardMaterial({
      color: 0xfff4c2,
      emissive: 0xffe08a,
      emissiveIntensity: 0.85,
    });
    for (const into of [4.3, 7.5]) {
      if (into > depth - 2.2) continue;
      const lampAt = spotInRoom(side, minX, maxX, minZ, maxZ, mid, into);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), lampMat);
      lamp.position.set(lampAt.x, 3.15, lampAt.z);
      scene.add(lamp);
    }
    if (wide) {
      for (const wallX of [minX, maxX]) {
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.35, Math.min(3.4, d * 0.4)), glass);
        pane.position.set(wallX, 2.7, z);
        scene.add(pane);
      }
    } else {
      for (const wallZ of [minZ, maxZ]) {
        const pane = new THREE.Mesh(new THREE.BoxGeometry(Math.min(3.4, w * 0.4), 1.35, 0.08), glass);
        pane.position.set(x, 2.7, wallZ);
        scene.add(pane);
      }
    }
    const alongs = span >= 18 ? [-6.2, -2.2, 2.2, 6.2] : span >= 15 ? [-4.8, 4.8] : [-3.1, 3.1];
    const intos: number[] = [];
    for (let into = 4.15; into <= depth - 3.3; into += 2.55) intos.push(into);
    if (intos.length === 0) intos.push(4.2);
    const gate = {
      venue: id,
      door: spotInRoom(side, minX, maxX, minZ, maxZ, mid, depth + 2.2),
      inside: spotInRoom(side, minX, maxX, minZ, maxZ, mid, depth - 1.8),
    };
    for (const along of alongs) {
      for (const into of intos) {
        const tableAt = spotInRoom(side, minX, maxX, minZ, maxZ, mid + along, into);
        addDiningTable(scene, colliders, tableAt.x, tableAt.z, wide ? "z" : "x", room, gate);
      }
    }
    addLabel(scene, name, x, z, sign);
    playerShops.push({
      id,
      name,
      kind: "food",
      spotId: id,
      floor: 0,
      minX,
      maxX,
      minZ,
      maxZ,
      counter: stand,
      clerk,
      pickup: true,
      sells: true,
    });
  };

  place("donut", "Donut Hole", 0, 56, 18, 14, 0xe8a05a, 0xff8fab, "#ffe0c2");
  place("bakery", "Sunrise Bakery", -60, 62, 12, 10, 0xf2d34b, 0xffb067, "#fff0b0");
  place("juice", "Juice Bar", -8, 42, 12, 10, 0x7dcea0, 0xfff3a0, "#d8ffd0");
  place("scoop", "Scoop Shop", 45, 43, 16, 12, 0xf48fb1, 0xb7e4ff, "#ffd0ea");
  place("sandwich", "Sandwich Shop", -44, -54, 14, 12, 0x8fbf6a, 0xf4e4b0, "#e7f7c8");
  place("chicken", "Cluck House", 0, -58, 20, 14, 0xe25b3a, 0xffd15c, "#ffd0c2");
}

function addMall(scene: THREE.Scene, colliders: Collider[]) {
  const cx = 52;
  const cz = -4;
  const w = 30;
  const d = 18;
  const height = FLOOR_H * 3;
  const minX = cx - w / 2;
  const maxX = cx + w / 2;
  const minZ = cz - d / 2;
  const maxZ = cz + d / 2;
  const wallMat = wallMaterial(0xf7f1e8);
  const trim = new THREE.MeshStandardMaterial({ color: 0xe85d8c, roughness: 0.55 });
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd4, roughness: 0.86 });
  const thick = 0.45;
  const gap = 2.2;
  const doorL = cx - gap / 2;
  const doorR = cx + gap / 2;
  const wall = (x: number, z: number, ww: number, dd: number, y0: number, h: number) => {
    if (ww < 0.2 || dd < 0.2 || h < 0.2) return;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(ww, h, dd), wallMat);
    mesh.position.set(x, y0 + h / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    colliders.push({
      minX: x - ww / 2,
      maxX: x + ww / 2,
      minZ: z - dd / 2,
      maxZ: z + dd / 2,
      minY: y0,
      maxY: y0 + h,
    });
  };
  wall(cx, maxZ, w, thick, 0, height);
  wall(minX, cz, thick, d, 0, height);
  wall(maxX, cz, thick, d, 0, height);
  wall(minX + (doorL - minX) / 2, minZ, doorL - minX, thick, 0, height);
  wall(maxX - (maxX - doorR) / 2, minZ, maxX - doorR, thick, 0, height);
  wall(cx, minZ, gap, thick, FLOOR_H, height - FLOOR_H);
  for (let floor = 0; floor < 3; floor += 1) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w - 1.2, 0.1, d - 1.2), floorMat);
    slab.position.set(cx, floor * FLOOR_H + 0.05, cz);
    slab.receiveShadow = true;
    scene.add(slab);
  }
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 1, 0.4, d + 1), roofMat);
  roof.position.set(cx, height + 0.25, cz);
  scene.add(roof);
  openRooms.push({ minX, maxX, minZ, maxZ, roof });
  const shade = new THREE.Mesh(new THREE.BoxGeometry(7, 0.16, 2.4), trim);
  shade.position.set(cx, 3.35, minZ - 1.1);
  scene.add(shade);
  const banner = makeLabel("Mall", "#ffd0e4");
  banner.position.set(cx, height + 2.6, cz);
  scene.add(banner);
  mallPin = { x: cx, z: -26 };

  const bounds = { minX, maxX, minZ, maxZ };
  const stall = (
    id: string,
    name: string,
    kind: ShopKind,
    spotId: string,
    floor: number,
    x: number,
    color: number,
  ) => {
    const y = floor * FLOOR_H;
    addBox(scene, colliders, x, 2.7, 3.1, 1.05, 0.75, woodMat, true, 0, y);
    const display = new THREE.MeshStandardMaterial({ color, roughness: 0.45 });
    addBox(scene, colliders, x - 0.7, 2.7, 0.38, 0.28, 0.38, display, false, 1.08, y);
    addBox(scene, colliders, x + 0.7, 2.7, 0.38, 0.28, 0.38, display, false, 1.08, y);
    const clerk = makePerson(color);
    clerk.position.set(x, y, 3.9);
    clerk.rotation.y = Math.PI;
    scene.add(clerk);
    addTinySign(scene, x, 1.9, name, "z-", y);
    playerShops.push({ id, name, kind, spotId, floor, ...bounds, counter: { x, z: 1.15 }, clerk });
  };

  stall("pizza", "Pizza", "food", "pizza", 0, 43, 0xd64545);
  stall("burger", "Burgers", "food", "burger", 0, 50, 0xc0392b);
  stall("taco", "Tacos", "food", "taco", 0, 57, 0xef8a2f);
  stall("noodle", "Noodles", "food", "noodle", 1, 44, 0x3d6ea8);
  stall("smoothie", "Smoothies", "food", "smoothie", 1, 56, 0xe85d8c);
  stall("snacks", "Snacks", "food", "", 1, 50, 0xf2d34b);
  stall("clothes", "Clothes", "clothes", "", 2, 42, 0xf48fb1);
  stall("salon", "Salon", "hair", "", 2, 50, 0xf7c4e0);
  stall("jewelry", "Jewelry", "accessory", "", 2, 58, 0xffd84a);
  const salonClerk = playerShops.find((shop) => shop.id === "salon");
  if (salonClerk) setHair(salonClerk.clerk, "curly");

  const dine = (x: number, z: number, floor: number) => {
    const y = floor * FLOOR_H;
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.8), woodMat);
    top.position.set(x, y + 0.74, z);
    top.castShadow = true;
    top.receiveShadow = true;
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.16), woodMat);
    leg.position.set(x, y + 0.36, z);
    leg.castShadow = true;
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.03, 14),
      new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.4 }),
    );
    plate.position.set(x, y + 0.8, z);
    const food = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xe07a3d, roughness: 0.55 }),
    );
    food.position.set(x, y + 0.88, z);
    scene.add(top, leg, plate, food);
    colliders.push({
      minX: x - 0.6,
      maxX: x + 0.6,
      minZ: z - 0.4,
      maxZ: z + 0.4,
      minY: y + 0.25,
      maxY: y + 0.95,
    });
    const gate =
      floor === 0
        ? { venue: "mall", door: { x: 52, z: -17 }, inside: { x: 52, z: -10.6 } }
        : floor === 1
          ? { venue: "mall-1", door: { x: 63, z: 1.2 }, inside: { x: 52, z: -9 } }
          : { venue: "mall-2", door: { x: 61.2, z: 1.2 }, inside: { x: 50, z: -6 } };
    const chair = (cx: number, cz: number, heading: number) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.48), cushionMat);
      seat.position.set(cx, y + 0.46, cz);
      seat.castShadow = true;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.46, 0.08), woodMat);
      back.position.set(cx - Math.sin(heading) * 0.22, y + 0.7, cz - Math.cos(heading) * 0.22);
      back.rotation.y = heading;
      back.castShadow = true;
      scene.add(seat, back);
      cafeSeats.push({ x: cx, z: cz, floor, heading, free: true, saved: false, ...gate });
    };
    chair(x + 1.15, z, -Math.PI / 2);
    chair(x - 1.15, z, Math.PI / 2);
  };
  dine(39, -5, 0);
  dine(43, -3, 0);
  dine(43, -7, 0);
  dine(50, -3, 0);
  dine(50, -7, 0);
  dine(57, -3, 0);
  dine(57, -7, 0);
  dine(40, -6, 1);
  dine(44, -4, 1);
  dine(44, -8, 1);
  dine(50, -4, 1);
  dine(50, -8, 1);
  dine(56, -4, 1);
  dine(56, -8, 1);

  const looks: { color: number; worn: string[] }[] = [
    { color: 0xe25b5b, worn: ["cap", "necklace"] },
    { color: 0x3d7ec9, worn: ["glasses", "scarf"] },
    { color: 0xf2d34b, worn: ["bow", "earrings"] },
    { color: 0x3ddc84, worn: ["vest", "bracelet"] },
    { color: 0xf48fb1, worn: ["crown", "necklace", "earrings"] },
    { color: 0xc084fc, worn: ["cap", "glasses", "vest"] },
    { color: 0xff8a3d, worn: ["scarf", "bow"] },
    { color: 0xf7f4ee, worn: ["crown", "bracelet", "glasses"] },
  ];
  looks.forEach((look, index) => {
    const model = makePerson(look.color);
    dressWalker(model, look.color, look.worn);
    setHair(model, ["long", "curly", "ponytail", "bun", "spiky", "pigtails", "short", "buzz"][index] ?? "short");
    const column = index % 4;
    const row = Math.floor(index / 4);
    model.position.set(40 + column * 1.7, FLOOR_H * 2, -4.5 - row * 2.4);
    scene.add(model);
  });
  for (const [rackX, rackColor] of [
    [39.2, 0xe25b5b],
    [39.2, 0x3d7ec9],
    [60.5, 0xf2d34b],
    [60.5, 0x3ddc84],
  ] as const) {
    addBox(scene, colliders, rackX, rackColor === 0xe25b5b || rackColor === 0xf2d34b ? -3 : -6, 0.35, 1.3, 0.7, new THREE.MeshStandardMaterial({ color: rackColor }), false, 0, FLOOR_H * 2);
  }

  const padMat = new THREE.MeshStandardMaterial({ color: 0x7ec8ff, emissive: 0x1a4a88, emissiveIntensity: 0.45 });
  const stair = (x: number, z: number, floor: number, toFloor: number, destX: number, destZ: number, label: string) => {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 1.3), padMat);
    pad.position.set(x, floor * FLOOR_H + 0.16, z);
    scene.add(pad);
    addTinySign(scene, x, z - 1, label, "z-", floor * FLOOR_H);
    mallStairs.push({ x, z, floor, toFloor, destX, destZ });
  };
  stair(63, -4, 0, 1, 61.2, 0.4, "Stairs up");
  stair(63, 1.8, 1, 0, 63, -7.2, "Stairs down");
  stair(61.2, -4, 1, 2, 59.4, 0.4, "Stairs up");
  stair(61.2, 1.8, 2, 1, 61.2, -7.2, "Stairs down");

  for (let floor = 0; floor < 3; floor += 1) {
    const y = floor * FLOOR_H;
    const lane = [
      { x: 42, z: -9 },
      { x: 48, z: -9 },
      { x: 54, z: -9 },
      { x: 60, z: -9 },
    ];
    addCityPerson(scene, 42, -9, y, 0x4c8dff, "none", lane, 1.25);
    addCityPerson(scene, 60, -9, y, 0xf48fb1, floor === 2 ? "necklace" : "none", [...lane].reverse(), 1.05);
    addCityPerson(scene, 50, -9, y, 0x1a2744, "cap", lane, 1.15);
  }
}

function addCityPerson(
  scene: THREE.Scene,
  x: number,
  z: number,
  y: number,
  shirt: number,
  accessory: string,
  path: { x: number; z: number; gaze?: { x: number; z: number } }[],
  speed: number,
  dwell = 0.4,
) {
  const mesh = makePerson(shirt);
  dressWalker(mesh, shirt, accessory);
  setHair(mesh, ["short", "long", "curly", "ponytail", "bun", "spiky", "pigtails", "buzz"][cityPeople.length % 8] ?? "short");
  mesh.position.set(x, y, z);
  scene.add(mesh);
  cityPeople.push({
    mesh,
    x,
    z,
    y,
    heading: 0,
    speed,
    path,
    index: 0,
    dir: 1,
    wait: (cityPeople.length % 4) * 0.2,
    dwell,
    phase: cityPeople.length * 0.7,
  });
}

function addGarageBrowsers(scene: THREE.Scene) {
  const cars = [
    { x: 44.8, z: -48.6 },
    { x: 50, z: -48.6 },
    { x: 55.2, z: -48.6 },
    { x: 47, z: -44.8 },
    { x: 53, z: -44.8 },
  ];
  const look = (x: number, z: number, car: { x: number; z: number }) => ({ x, z, gaze: car });
  const front = cars[3] ?? cars[0];
  const frontB = cars[4] ?? cars[0];
  const back = cars[0];
  if (!front || !frontB || !back) return;
  addCityPerson(
    scene,
    42,
    -41.4,
    0,
    0x4c8dff,
    "cap",
    [look(42, -41.4, front), look(48, -41.4, front), look(54, -41.4, frontB), look(56, -41.4, frontB)],
    1.05,
    2.2,
  );
  addCityPerson(
    scene,
    56,
    -41.6,
    0,
    0xf48fb1,
    "glasses",
    [look(56, -41.6, frontB), look(50, -41.6, front), look(44, -41.6, front), look(42, -41.2, back)],
    0.95,
    2.4,
  );
  addCityPerson(
    scene,
    41.6,
    -42,
    0,
    0xf2d34b,
    "scarf",
    [look(41.6, -42, front), look(41.6, -46.2, back), look(41.6, -48.4, back), look(44, -41.4, front)],
    0.9,
    2.6,
  );
  addCityPerson(
    scene,
    58,
    -42,
    0,
    0x3ddc84,
    "none",
    [look(58, -42, frontB), look(58, -46, cars[2] ?? frontB), look(54, -41.5, frontB)],
    1,
    2.1,
  );
}

function addTraffic(scene: THREE.Scene) {
  const lane = 2.35;
  const ring = (x0: number, x1: number, z0: number, z1: number, clockwise: boolean) =>
    clockwise
      ? [
          { x: x1 - lane, z: z0 + 8 },
          { x: x1 - lane, z: z1 - 8 },
          { x: x1 - 8, z: z1 - lane },
          { x: x0 + 8, z: z1 - lane },
          { x: x0 + lane, z: z1 - 8 },
          { x: x0 + lane, z: z0 + 8 },
          { x: x0 + 8, z: z0 + lane },
          { x: x1 - 8, z: z0 + lane },
        ]
      : [
          { x: x1 + lane, z: z1 - 8 },
          { x: x1 + lane, z: z0 + 8 },
          { x: x1 - 8, z: z0 - lane },
          { x: x0 + 8, z: z0 - lane },
          { x: x0 - lane, z: z0 + 8 },
          { x: x0 - lane, z: z1 - 8 },
          { x: x0 + 8, z: z1 + lane },
          { x: x1 - 8, z: z1 + lane },
        ];
  let seed = 0;
  const drive = (path: { x: number; z: number }[], count: number) => {
    for (let n = 0; n < count; n += 1) {
      const model = GARAGE_CARS[seed % GARAGE_CARS.length];
      seed += 1;
      if (!model || path.length === 0) continue;
      const span = path.length;
      const cursor = ((n + 0.5) / count) * span;
      const at = Math.floor(cursor) % span;
      const next = (at + 1) % span;
      const mix = cursor - Math.floor(cursor);
      const a = path[at];
      const b = path[next];
      if (!a || !b) continue;
      const x = a.x + (b.x - a.x) * mix;
      const z = a.z + (b.z - a.z) * mix;
      const built = createTrafficCar(model.color, model.galaxy === true, model.stars);
      built.root.position.set(x, 0, z);
      const heading = Math.atan2(b.x - a.x, b.z - a.z);
      built.root.rotation.y = heading;
      scene.add(built.root);
      const vip = model.id === "nova" || model.id === "rocket";
      const cruise = (vip ? 3.6 : 5.4) + ((seed + n) % 4) * (vip ? 0.25 : 0.45);
      traffic.push({
        mesh: built.root,
        wheels: built.wheels,
        x,
        z,
        heading,
        speed: cruise,
        cruise,
        path,
        index: next,
      });
    }
  };
  drive(ring(-78, 78, -78, 78, true), 4);
  drive(ring(-78, 78, -78, 78, false), 4);
  const lines = [-78, -26, 26, 78];
  for (let ix = 0; ix < lines.length - 1; ix += 1) {
    for (let iz = 0; iz < lines.length - 1; iz += 1) {
      const x0 = lines[ix];
      const x1 = lines[ix + 1];
      const z0 = lines[iz];
      const z1 = lines[iz + 1];
      if (x0 === undefined || x1 === undefined || z0 === undefined || z1 === undefined) continue;
      drive(ring(x0, x1, z0, z1, true), 2);
      drive(ring(x0, x1, z0, z1, false), 2);
    }
  }
  const cruisePolice = (path: { x: number; z: number }[], atIndex: number) => {
    const a = path[atIndex];
    const b = path[(atIndex + 1) % path.length];
    if (!a || !b) return;
    const built = createTrafficCar(0xf7f8fb, false, 1);
    built.root.traverse((obj) => {
      if (obj instanceof THREE.Sprite) obj.visible = false;
    });
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.18, 2.5),
      new THREE.MeshStandardMaterial({ color: 0x1a4f9c, roughness: 0.4, metalness: 0.2 }),
    );
    stripe.position.set(0.8, 0.72, 0);
    const stripeL = stripe.clone();
    stripeL.position.x = -0.8;
    const redMat = new THREE.MeshStandardMaterial({ color: 0xff2a2a, emissive: 0xff1a1a, emissiveIntensity: 2, roughness: 0.3 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x3d7dff, emissive: 0x1a4aff, emissiveIntensity: 0.15, roughness: 0.3 });
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.1, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x1c2430, roughness: 0.4, metalness: 0.3 }),
    );
    housing.position.y = 1.26;
    const red = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.22), redMat);
    red.position.set(-0.18, 1.34, 0);
    const blue = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.22), blueMat);
    blue.position.set(0.18, 1.34, 0);
    built.root.add(stripe, stripeL, housing, red, blue);
    policeLights.push({ red: redMat, blue: blueMat });
    const heading = Math.atan2(b.x - a.x, b.z - a.z);
    built.root.position.set(a.x, 0, a.z);
    built.root.rotation.y = heading;
    scene.add(built.root);
    traffic.push({
      mesh: built.root,
      wheels: built.wheels,
      x: a.x,
      z: a.z,
      heading,
      speed: 4.4,
      cruise: 4.4,
      path,
      index: (atIndex + 1) % path.length,
      police: true,
    });
  };
  cruisePolice(ring(-78, 78, -78, 78, true), 1);
  cruisePolice(ring(-78, 78, -78, 78, false), 4);
  cruisePolice(ring(-26, 26, -78, 78, true), 2);
  cruisePolice(ring(-78, 78, -26, 26, false), 3);
  cruisePolice(ring(26, 78, -78, -26, true), 1);
}

function addStreetPeople(scene: THREE.Scene, colliders: Collider[]) {
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1, 0xff8a3d, 0x3d5bd9];
  let count = 0;
  const clear = (x: number, z: number) =>
    colliders.every((box) => {
      if ((box.minY ?? 0) > 1.6) return true;
      return x <= box.minX - 0.5 || x >= box.maxX + 0.5 || z <= box.minZ - 0.5 || z >= box.maxZ + 0.5;
    });
  const walk = (horizontal: boolean, fixed: number, from: number, to: number) => {
    if (count >= 12) return;
    const points: { x: number; z: number }[] = [];
    const step = from < to ? 7 : -7;
    const flush = () => {
      if (points.length >= 4 && count < 12) {
        const start = points[1] ?? points[0];
        if (start) {
          addCityPerson(scene, start.x, start.z, 0, shirts[count % shirts.length]!, "none", points.slice(), 1.35);
          count += 1;
        }
      }
      points.length = 0;
    };
    for (let value = from; step > 0 ? value <= to : value >= to; value += step) {
      const x = horizontal ? value : fixed;
      const z = horizontal ? fixed : value;
      if (!clear(x, z)) {
        flush();
        continue;
      }
      points.push({ x, z });
    }
    flush();
  };
  for (const road of ROADS) {
    walk(true, road + 9, -96, 96);
    walk(true, road - 9, 96, -96);
    walk(false, road + 9, -96, 96);
    walk(false, road - 9, 96, -96);
  }
}

const WHEEL_X = 120;
const WHEEL_Z = 200;
const WHEEL_R = 48;
const WHEEL_AXLE = WHEEL_R + 3;
const wheelGondolas: THREE.Group[] = [];
const wheelSeats: CafeSeat[] = [];
const WHEEL_SIT = { x: 0, y: -1.82, z: -0.22 };

function mountInCar(mesh: THREE.Object3D, car: number) {
  const gondola = wheelGondolas[car];
  if (!gondola) return;
  if (mesh.parent !== gondola) gondola.add(mesh);
  mesh.position.set(WHEEL_SIT.x, WHEEL_SIT.y, WHEEL_SIT.z);
  mesh.rotation.set(0, 0, 0);
  if (mesh instanceof THREE.Group) poseSitting(mesh, true);
}

function unmountFromCar(mesh: THREE.Object3D) {
  const parent = mesh.parent;
  if (!parent || !wheelGondolas.includes(parent as THREE.Group)) return;
  const scene = parent.parent;
  if (!scene) return;
  scene.add(mesh);
}

export function mountWheelRider(seat: CafeSeat, mesh: THREE.Object3D) {
  const car = wheelSeats.indexOf(seat);
  if (car < 0) return;
  mountInCar(mesh, car);
}

export function unmountWheelRider(mesh: THREE.Object3D) {
  unmountFromCar(mesh);
}

const COMET_SIT = { x: 0, y: 0.62, z: -0.12 };

export function mountCometRider(seat: CafeSeat, mesh: THREE.Object3D) {
  const ride = fairCoasters.find((item) => item.cars.some((car) => car.seat === seat));
  const car = ride?.cars.find((item) => item.seat === seat);
  if (!car) return;
  car.mesh.add(mesh);
  mesh.position.set(COMET_SIT.x, COMET_SIT.y, COMET_SIT.z);
  mesh.rotation.set(0, 0, 0);
  if (mesh instanceof THREE.Group) poseSitting(mesh, true);
}

export function unmountCometRider(mesh: THREE.Object3D) {
  const parent = mesh.parent;
  if (!parent) return;
  const ride = fairCoasters.find((item) => item.cars.some((car) => car.mesh === parent));
  if (!ride) return;
  const scene = parent.parent;
  if (!scene) return;
  scene.add(mesh);
}
const WHEEL_CARS = 16;
const WHEEL_SPIN = 60;
const WHEEL_HOLD = 5;
const WHEEL_MOVE = 6;
const WHEEL_RAMP = 5;
let wheelClock = 0;
let wheelFrame: THREE.Group | null = null;
const fairCoasters: {
  path: { x: number; y: number; z: number; ux?: number; uy?: number; uz?: number }[];
  cars: { mesh: THREE.Group; seat: CafeSeat; lag: number }[];
  u: number;
  going: boolean;
  latched: boolean;
}[] = [];
const fairCups: { mesh: THREE.Group; seat: CafeSeat }[] = [];
let cupAngle = 0;
type SwingChair = { pivot: THREE.Group; chain: THREE.Group; seatMesh: THREE.Group; seat: CafeSeat };
const swingChairs: SwingChair[] = [];
let chairAngle = 0;
let chairSwing = 1.08;
let chairClock = 8;
const SPIN_X = 150;
const SPIN_Z = 216;
const CHAIR_X = 138;
const CHAIR_Z = 262;
const CHAIR_HUB = 14;
const CHAIR_RIM = 5.2;
const CHAIR_CHAIN = 10;
const CHAIR_HANG = 0.12;
const CHAIR_FLY = 1.08;
let zoomRoll = 0;
const cometSeat = new THREE.Vector3();
const trackForward = new THREE.Vector3();
const trackUp = new THREE.Vector3();
const trackRight = new THREE.Vector3();
const trackBasis = new THREE.Matrix4();

function rideDelta(t: number) {
  const span = WHEEL_SPIN - WHEEL_RAMP;
  const v = (Math.PI * 2) / span;
  if (t <= WHEEL_RAMP) return (v * t * t) / (2 * WHEEL_RAMP);
  if (t >= WHEEL_SPIN - WHEEL_RAMP) {
    const s = t - (WHEEL_SPIN - WHEEL_RAMP);
    return (v * WHEEL_RAMP) / 2 + v * (WHEEL_SPIN - 2 * WHEEL_RAMP) + v * s - (v * s * s) / (2 * WHEEL_RAMP);
  }
  return (v * WHEEL_RAMP) / 2 + v * (t - WHEEL_RAMP);
}

function wheelMotion() {
  const step = (Math.PI * 2) / WHEEL_CARS;
  const loading = WHEEL_CARS * WHEEL_HOLD + (WHEEL_CARS - 1) * WHEEL_MOVE;
  const cycle = loading + WHEEL_SPIN;
  const lap = Math.floor(wheelClock / cycle);
  const t = wheelClock - lap * cycle;
  const loadAdvance = (WHEEL_CARS - 1) * step;
  const origin = Math.PI + lap * (loadAdvance + Math.PI * 2);
  if (t >= loading) {
    return { angle: origin + loadAdvance + rideDelta(t - loading), phase: "ride" as const };
  }
  let left = t;
  let angle = origin;
  for (let car = 0; car < WHEEL_CARS; car += 1) {
    if (left < WHEEL_HOLD) return { angle, phase: "hold" as const };
    left -= WHEEL_HOLD;
    if (car === WHEEL_CARS - 1) return { angle, phase: "hold" as const };
    if (left < WHEEL_MOVE) {
      const u = left / WHEEL_MOVE;
      const eased = u * u * (3 - 2 * u);
      return { angle: angle + eased * step, phase: "moving" as const };
    }
    left -= WHEEL_MOVE;
    angle += step;
  }
  return { angle, phase: "hold" as const };
}

const WHEEL_IN_Z = WHEEL_Z - 3.6;
const WHEEL_OUT_Z = WHEEL_Z + 3.6;

export function wheelExitSpot() {
  return { x: WHEEL_X, z: WHEEL_OUT_Z, heading: 0 };
}

function bottomCar(angle: number) {
  const step = (Math.PI * 2) / WHEEL_CARS;
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < WHEEL_CARS; i += 1) {
    const theta = angle + i * step;
    const d = Math.abs(Math.atan2(Math.sin(theta - Math.PI), Math.cos(theta - Math.PI)));
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}

export function wheelPadSeat(x: number, z: number): CafeSeat | "ride" | "moving" | "yours" | null {
  if (Math.abs(x - WHEEL_X) > 2.1 || Math.abs(z - WHEEL_IN_Z) > 1.4) return null;
  const motion = wheelMotion();
  if (motion.phase !== "hold") return motion.phase;
  return "yours";
}

type WheelGuest = {
  mesh: THREE.Group;
  car: number;
  mode: "ride" | "off";
  dueOff: boolean;
  x: number;
  z: number;
  goalX: number;
  goalZ: number;
};

type WheelWaiter = { mesh: THREE.Group; slot: number; z: number };

const wheelGuests: WheelGuest[] = [];
const wheelWaiters: WheelWaiter[] = [];
let wheelWorker: THREE.Object3D | null = null;
let wheelStopCar = -1;
let wheelBoardAt = Infinity;
let wheelBoarded = false;
let wheelWasRide = false;
let wheelExitCar = -1;
const wheelDue = new Set<number>();

const WHEEL_TRIPS = [
  { x: 96, z: 176 },
  { x: 130, z: 168 },
  { x: 150, z: 174 },
  { x: 86, z: 188 },
  { x: 120, z: 172 },
];

export function takeWheelExitCar() {
  const car = wheelExitCar;
  wheelExitCar = -1;
  return car;
}

export function wheelSeatIndex(seat: CafeSeat) {
  return wheelSeats.indexOf(seat);
}

function sendGuestOff(guest: WheelGuest, n: number) {
  const trip = WHEEL_TRIPS[n % WHEEL_TRIPS.length] ?? WHEEL_TRIPS[0]!;
  guest.mode = "off";
  guest.x = WHEEL_X + ((n % 5) - 2) * 0.55;
  guest.z = WHEEL_OUT_Z;
  guest.goalX = trip.x;
  guest.goalZ = trip.z;
  unmountFromCar(guest.mesh);
  poseSitting(guest.mesh, false);
  guest.mesh.position.set(guest.x, 0, guest.z);
  guest.mesh.rotation.set(0, 0, 0);
}

const wheelPlayers: { who: 1 | 2; slot: number }[] = [];

function wheelLineMax() {
  let max = -1;
  for (const person of wheelWaiters) max = Math.max(max, person.slot);
  for (const player of wheelPlayers) max = Math.max(max, player.slot);
  return max;
}

export function playerInLine(who: 1 | 2) {
  if (wheelPlayers.some((player) => player.who === who)) return true;
  if (zoomPlayers.some((player) => player.who === who)) return true;
  if (cometPlayers.some((player) => player.who === who)) return true;
  return fairQueues.some((queue) => queue.players.some((player) => player.who === who));
}

export function stepOutOfLine(who: 1 | 2) {
  for (const queue of fairQueues) {
    const mine = queue.players.find((player) => player.who === who);
    if (!mine) continue;
    const spot = lineSpot(queue, mine.slot);
    dropFoodPlayer(queue, who);
    return { x: spot.x - 3.4, z: spot.z, heading: -Math.PI / 2 };
  }
  const waiting = wheelPlayers.find((player) => player.who === who);
  if (waiting) {
    const z = waiting.slot === 0 ? WHEEL_IN_Z : wheelLineZ(waiting.slot);
    dropWheelPlayer(who);
    return { x: WHEEL_X - 3.6, z, heading: -Math.PI / 2 };
  }
  const zooming = zoomPlayers.find((player) => player.who === who);
  if (zooming) {
    const z = zooming.slot === 0 ? ZOOM_IN_Z : zoomLineZ(zooming.slot);
    dropZoomPlayer(who);
    return { x: ZOOM_X - 3.6, z, heading: -Math.PI / 2 };
  }
  const riding = cometPlayers.find((player) => player.who === who);
  if (!riding) return null;
  const z = riding.slot === 0 ? COMET_IN_Z : cometLineZ(riding.slot);
  dropCometPlayer(who);
  return { x: COMET_X - 3.6, z, heading: -Math.PI / 2 };
}

function dropWheelPlayer(who: 1 | 2) {
  const mine = wheelPlayers.find((player) => player.who === who);
  if (!mine) return;
  for (let i = wheelPlayers.length - 1; i >= 0; i -= 1) {
    if (wheelPlayers[i]?.who === who) wheelPlayers.splice(i, 1);
  }
  for (const person of wheelWaiters) if (person.slot > mine.slot) person.slot -= 1;
  for (const player of wheelPlayers) if (player.slot > mine.slot) player.slot -= 1;
}

function wheelLineZ(slot: number) {
  return WHEEL_IN_Z - 2.2 - slot * 1.05;
}

export function approachWheelLine(who: 1 | 2, x: number, z: number, active: boolean): { x: number; z: number; note?: string; board?: boolean } | null {
  if (!active) {
    dropWheelPlayer(who);
    return null;
  }
  const mine = wheelPlayers.find((player) => player.who === who);
  const last = wheelLineMax();
  const backZ = wheelLineZ(Math.max(0, last));
  const onPad = Math.abs(x - WHEEL_X) < 2.2 && Math.abs(z - WHEEL_IN_Z) < 1.6;
  if (!mine) {
    const cutting = onPad || (Math.abs(x - WHEEL_X) < 1.6 && z > backZ + 0.55 && z < WHEEL_IN_Z + 1.2);
    if (last >= 0 && cutting) {
      const slot = wheelLineMax() + 1;
      wheelPlayers.push({ who, slot });
      return { x: WHEEL_X, z: wheelLineZ(slot), note: "The line starts at the back." };
    }
    if (Math.hypot(x - WHEEL_X, z - backZ) < 1.8 && z <= backZ + 0.4) {
      const slot = last < 0 ? 0 : wheelLineMax() + 1;
      wheelPlayers.push({ who, slot });
      return { x: WHEEL_X, z: wheelLineZ(slot) };
    }
    return null;
  }
  if (Math.abs(x - WHEEL_X) > 2.8) {
    dropWheelPlayer(who);
    return null;
  }
  if (mine.slot === 0 && who !== 1) {
    dropWheelPlayer(who);
    return { x: WHEEL_X + 1.6, z: WHEEL_IN_Z };
  }
  if (mine.slot === 0) {
    const motion = wheelMotion();
    const car = bottomCar(motion.angle);
    const seat = wheelSeats[car];
    const taken = wheelGuests.some((guest) => guest.mode === "ride" && guest.car === car);
    const open = motion.phase === "hold" && !!seat && seat.free && !taken;
    if (open && who === 1) return { x: WHEEL_X, z: WHEEL_IN_Z, board: true };
    return { x: WHEEL_X, z: WHEEL_IN_Z };
  }
  return { x: WHEEL_X, z: wheelLineZ(mine.slot) };
}

export function claimPlayerWheelSeat(who: 1 | 2) {
  const motion = wheelMotion();
  if (motion.phase !== "hold") return null;
  const car = bottomCar(motion.angle);
  const seat = wheelSeats[car];
  if (!seat || !seat.free) return null;
  if (wheelGuests.some((guest) => guest.mode === "ride" && guest.car === car)) return null;
  dropWheelPlayer(who);
  return seat;
}

function addWheelWaiter(scene: THREE.Scene, slot: number, shirt: number, hair: string) {
  const mesh = makePerson(shirt);
  setHair(mesh, hair);
  const z = wheelLineZ(slot);
  mesh.position.set(WHEEL_X, 0, z);
  mesh.rotation.y = 0;
  scene.add(mesh);
  wheelWaiters.push({ mesh, slot, z });
}

function stepWheelCrowd(dt: number, motion: { angle: number; phase: "ride" | "hold" | "moving" }) {
  if (wheelWasRide && motion.phase !== "ride") {
    for (const guest of wheelGuests) {
      if (guest.mode === "ride") guest.dueOff = true;
    }
    wheelSeats.forEach((seat, index) => {
      if (!seat.free) wheelDue.add(index);
    });
  }
  wheelWasRide = motion.phase === "ride";
  const car = bottomCar(motion.angle);
  if (motion.phase !== "hold") {
    wheelStopCar = -1;
    wheelBoarded = false;
  } else if (wheelStopCar !== car) {
    wheelStopCar = car;
    wheelBoarded = false;
    wheelBoardAt = wheelPlayers.some((player) => player.slot === 0) ? Infinity : wheelClock + 1.1;
    let n = 0;
    for (const guest of [...wheelGuests]) {
      if (guest.mode === "ride" && guest.dueOff && guest.car === car) {
        sendGuestOff(guest, n);
        n += 1;
      }
    }
    if (wheelDue.has(car)) {
      wheelExitCar = car;
      wheelDue.delete(car);
    }
  }
  const heldSeat = wheelSeats[car];
  const heldTaken = !heldSeat || !heldSeat.free || wheelGuests.some((guest) => guest.mode === "ride" && guest.car === car);
  if (motion.phase === "hold" && !wheelBoarded && wheelClock >= wheelBoardAt && !wheelPlayers.some((player) => player.slot === 0) && !heldTaken) {
    wheelBoarded = true;
    const next = wheelWaiters.find((person) => person.slot === 0);
    if (next) {
      for (const other of wheelWaiters) {
        if (other.slot > next.slot) other.slot -= 1;
      }
      for (const player of wheelPlayers) {
        if (player.slot > next.slot) player.slot -= 1;
      }
      const index = wheelWaiters.indexOf(next);
      if (index >= 0) wheelWaiters.splice(index, 1);
      poseSitting(next.mesh, true);
      wheelGuests.push({ mesh: next.mesh, car, mode: "ride", dueOff: false, x: WHEEL_X, z: 0, goalX: 0, goalZ: 0 });
      const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1, 0xff8a3d];
      const hairs = ["short", "bun", "long", "spiky", "curly", "ponytail"];
      const slot = wheelLineMax() + 1;
      if (slot < 6 && next.mesh.parent) {
        addWheelWaiter(
          next.mesh.parent as THREE.Scene,
          slot,
          shirts[Math.floor(Math.random() * shirts.length)]!,
          hairs[Math.floor(Math.random() * hairs.length)]!,
        );
      }
    }
  }
  for (const person of wheelWaiters) {
    const goal = wheelLineZ(person.slot);
    const dz = goal - person.z;
    if (Math.abs(dz) > 0.05) person.z += Math.sign(dz) * Math.min(Math.abs(dz), 1.4 * dt);
    person.mesh.position.set(WHEEL_X, Math.abs(Math.sin(performance.now() * 0.004 + person.slot)) * 0.03, person.z);
    person.mesh.rotation.y = 0;
  }
  for (const guest of [...wheelGuests]) {
    if (guest.mode === "off") {
      const dx = guest.goalX - guest.x;
      const dz = guest.goalZ - guest.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.7) {
        guest.mesh.parent?.remove(guest.mesh);
        const index = wheelGuests.indexOf(guest);
        if (index >= 0) wheelGuests.splice(index, 1);
        continue;
      }
      const step = Math.min(dist, 1.7 * dt);
      guest.x += (dx / dist) * step;
      guest.z += (dz / dist) * step;
      guest.mesh.position.set(guest.x, 0, guest.z);
      guest.mesh.rotation.y = Math.atan2(dx, dz);
      continue;
    }
    mountInCar(guest.mesh, guest.car);
  }
  const arm = wheelWorker?.getObjectByName("arm");
  if (arm) arm.rotation.x = Math.sin(performance.now() * 0.003) * 0.35 - 0.2;
}

const ZOOM_X = 104;
const ZOOM_IN_Z = 248;
const ZOOM_OUT_Z = 256;
const ZOOM_TRIPS = [
  { x: 70, z: 190 },
  { x: 160, z: 176 },
  { x: 128, z: 168 },
  { x: 86, z: 188 },
];

type ZoomGuest = {
  mesh: THREE.Group;
  car: number;
  mode: "ride" | "off";
  dueOff: boolean;
  x: number;
  z: number;
  goalX: number;
  goalZ: number;
};

type ZoomWaiter = { mesh: THREE.Group; slot: number; z: number };

const zoomGuests: ZoomGuest[] = [];
const zoomWaiters: ZoomWaiter[] = [];
const zoomPlayers: { who: 1 | 2; slot: number }[] = [];
let zoomWorker: THREE.Object3D | null = null;
let zoomButton: THREE.MeshStandardMaterial | null = null;
let zoomPhase: "load" | "ride" = "load";
let zoomLaps = 0;
let zoomClock = 0;
let zoomBoardAt = 1.4;
let zoomStartAt = Infinity;
let zoomPress = 0;
let zoomPlayerOff = false;

function zoomRide() {
  return fairCoasters.find((ride) => ride.cars[0]?.seat.venue === "fair-zoom") ?? null;
}

export function zoomRideOn() {
  return zoomPhase === "ride";
}

export function zoomExitSpot() {
  return { x: ZOOM_X, z: ZOOM_OUT_Z, heading: 0 };
}

export function takeZoomExit() {
  if (!zoomPlayerOff) return false;
  zoomPlayerOff = false;
  return true;
}

function zoomLineZ(slot: number) {
  return ZOOM_IN_Z - 2.2 - slot * 1.05;
}

function zoomLineMax() {
  let max = -1;
  for (const person of zoomWaiters) max = Math.max(max, person.slot);
  for (const player of zoomPlayers) max = Math.max(max, player.slot);
  return max;
}

function dropZoomPlayer(who: 1 | 2) {
  const mine = zoomPlayers.find((player) => player.who === who);
  if (!mine) return;
  for (let i = zoomPlayers.length - 1; i >= 0; i -= 1) {
    if (zoomPlayers[i]?.who === who) zoomPlayers.splice(i, 1);
  }
  for (const person of zoomWaiters) if (person.slot > mine.slot) person.slot -= 1;
  for (const player of zoomPlayers) if (player.slot > mine.slot) player.slot -= 1;
}

function zoomCarOpen(ride: (typeof fairCoasters)[number]) {
  return ride.cars.findIndex((car, index) => car.seat.free && !zoomGuests.some((guest) => guest.mode === "ride" && guest.car === index));
}

function sendZoomOff(guest: ZoomGuest, n: number) {
  const trip = ZOOM_TRIPS[n % ZOOM_TRIPS.length] ?? ZOOM_TRIPS[0]!;
  const ride = zoomRide();
  const seat = ride?.cars[guest.car]?.seat;
  if (seat) seat.free = true;
  guest.mode = "off";
  guest.dueOff = false;
  guest.x = ZOOM_X + ((n % 4) - 1.5) * 0.45;
  guest.z = ZOOM_OUT_Z;
  guest.goalX = trip.x;
  guest.goalZ = trip.z;
  unmountCometRider(guest.mesh);
  poseSitting(guest.mesh, false);
  guest.mesh.position.set(guest.x, 0, guest.z);
  guest.mesh.rotation.set(0, 0, 0);
}

function boardZoomWaiter(car: number) {
  const ride = zoomRide();
  const next = zoomWaiters.find((person) => person.slot === 0);
  const meshCar = ride?.cars[car];
  if (!ride || !next || !meshCar) return;
  for (const other of zoomWaiters) if (other.slot > next.slot) other.slot -= 1;
  for (const player of zoomPlayers) if (player.slot > next.slot) player.slot -= 1;
  const index = zoomWaiters.indexOf(next);
  if (index >= 0) zoomWaiters.splice(index, 1);
  meshCar.seat.free = false;
  poseSitting(next.mesh, true);
  zoomGuests.push({ mesh: next.mesh, car, mode: "ride", dueOff: false, x: ZOOM_X, z: 0, goalX: 0, goalZ: 0 });
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1, 0xff8a3d];
  const hairs = ["short", "bun", "long", "spiky", "curly", "ponytail"];
  const slot = zoomLineMax() + 1;
  if (slot < 6 && next.mesh.parent) {
    addZoomWaiter(
      next.mesh.parent as THREE.Scene,
      slot,
      shirts[Math.floor(Math.random() * shirts.length)]!,
      hairs[Math.floor(Math.random() * hairs.length)]!,
    );
  }
}

export function approachZoomLine(who: 1 | 2, x: number, z: number, active: boolean): { x: number; z: number; note?: string; board?: boolean } | null {
  if (!active) {
    dropZoomPlayer(who);
    return null;
  }
  const mine = zoomPlayers.find((player) => player.who === who);
  const last = zoomLineMax();
  const backZ = zoomLineZ(Math.max(0, last));
  const onPad = Math.abs(x - ZOOM_X) < 2.2 && Math.abs(z - ZOOM_IN_Z) < 1.6;
  if (!mine) {
    const cutting = onPad || (Math.abs(x - ZOOM_X) < 1.6 && z > backZ + 0.55 && z < ZOOM_IN_Z + 1.2);
    if (last >= 0 && cutting) {
      const slot = zoomLineMax() + 1;
      zoomPlayers.push({ who, slot });
      return { x: ZOOM_X, z: zoomLineZ(slot), note: "The line starts at the back." };
    }
    if (Math.hypot(x - ZOOM_X, z - backZ) < 1.8 && z <= backZ + 0.4) {
      const slot = last < 0 ? 0 : zoomLineMax() + 1;
      zoomPlayers.push({ who, slot });
      return { x: ZOOM_X, z: zoomLineZ(slot) };
    }
    return null;
  }
  if (Math.abs(x - ZOOM_X) > 2.8) {
    dropZoomPlayer(who);
    return null;
  }
  if (mine.slot === 0 && who !== 1) {
    dropZoomPlayer(who);
    return { x: ZOOM_X + 1.6, z: ZOOM_IN_Z };
  }
  if (mine.slot === 0) {
    const ride = zoomRide();
    const open = zoomPhase === "load" && !zoomPlayerOff && !!ride && zoomCarOpen(ride) >= 0 && !zoomGuests.some((guest) => guest.mode === "ride" && guest.dueOff);
    if (open && who === 1) return { x: ZOOM_X, z: ZOOM_IN_Z, board: true };
    return { x: ZOOM_X, z: ZOOM_IN_Z };
  }
  return { x: ZOOM_X, z: zoomLineZ(mine.slot) };
}

export function claimPlayerZoomSeat(who: 1 | 2) {
  if (zoomPhase !== "load" || zoomPlayerOff) return null;
  if (zoomGuests.some((guest) => guest.mode === "ride" && guest.dueOff)) return null;
  const ride = zoomRide();
  if (!ride) return null;
  const car = zoomCarOpen(ride);
  if (car < 0) return null;
  dropZoomPlayer(who);
  return ride.cars[car]?.seat ?? null;
}

function addZoomWaiter(scene: THREE.Scene, slot: number, shirt: number, hair: string) {
  const mesh = makePerson(shirt);
  setHair(mesh, hair);
  const z = zoomLineZ(slot);
  mesh.position.set(ZOOM_X, 0, z);
  mesh.rotation.y = 0;
  scene.add(mesh);
  zoomWaiters.push({ mesh, slot, z });
}

function finishZoomRide() {
  const ride = zoomRide();
  if (!ride) return;
  ride.u = 0;
  ride.going = false;
  zoomPhase = "load";
  zoomLaps = 0;
  zoomPress = 0.9;
  zoomStartAt = Infinity;
  zoomBoardAt = zoomClock + 1.6;
  for (const guest of zoomGuests) {
    if (guest.mode === "ride") guest.dueOff = true;
  }
  if (ride.cars.some((car, index) => !car.seat.free && !zoomGuests.some((guest) => guest.mode === "ride" && guest.car === index))) {
    zoomPlayerOff = true;
  }
}

function stepZoomCrowd(dt: number) {
  zoomClock += dt;
  zoomPress = Math.max(0, zoomPress - dt);
  const ride = zoomRide();
  if (ride && zoomPhase === "load") {
    let n = 0;
    for (const guest of [...zoomGuests]) {
      if (guest.mode === "ride" && guest.dueOff) {
        sendZoomOff(guest, n);
        n += 1;
      }
    }
    const unloading = zoomPlayerOff || zoomGuests.some((guest) => guest.mode === "ride" && guest.dueOff);
    const playerAtFront = zoomPlayers.some((player) => player.slot === 0);
    if (!unloading) {
      const open = zoomCarOpen(ride);
      if (!playerAtFront && open >= 0 && zoomClock >= zoomBoardAt && zoomWaiters.some((person) => person.slot === 0)) {
        boardZoomWaiter(open);
        zoomBoardAt = zoomClock + 1.1;
        zoomStartAt = Infinity;
      }
      const filled = ride.cars.filter((car) => !car.seat.free).length;
      const waiting = zoomWaiters.length + zoomPlayers.length;
      const stillOpen = zoomCarOpen(ride) >= 0;
      const ready = filled > 0 && !playerAtFront && (!stillOpen || waiting === 0);
      if (!ready) zoomStartAt = Infinity;
      else if (zoomStartAt === Infinity) {
        zoomStartAt = zoomClock + 1;
        zoomPress = 1;
      } else if (zoomClock >= zoomStartAt) {
        zoomPhase = "ride";
        zoomLaps = 0;
        zoomPress = 0.45;
        zoomStartAt = Infinity;
      }
    }
  }
  for (const person of zoomWaiters) {
    const goal = zoomLineZ(person.slot);
    const dz = goal - person.z;
    if (Math.abs(dz) > 0.05) person.z += Math.sign(dz) * Math.min(Math.abs(dz), 1.4 * dt);
    person.mesh.position.set(ZOOM_X, Math.abs(Math.sin(performance.now() * 0.004 + person.slot)) * 0.03, person.z);
    person.mesh.rotation.y = 0;
  }
  for (const guest of [...zoomGuests]) {
    if (guest.mode === "off") {
      const dx = guest.goalX - guest.x;
      const dz = guest.goalZ - guest.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.7) {
        guest.mesh.parent?.remove(guest.mesh);
        const index = zoomGuests.indexOf(guest);
        if (index >= 0) zoomGuests.splice(index, 1);
        continue;
      }
      const step = Math.min(dist, 1.7 * dt);
      guest.x += (dx / dist) * step;
      guest.z += (dz / dist) * step;
      guest.mesh.position.set(guest.x, 0, guest.z);
      guest.mesh.rotation.y = Math.atan2(dx, dz);
      continue;
    }
    const car = ride?.cars[guest.car];
    if (!car) continue;
    if (guest.mesh.parent !== car.mesh) car.mesh.add(guest.mesh);
    guest.mesh.position.set(COMET_SIT.x, COMET_SIT.y, COMET_SIT.z);
    guest.mesh.rotation.set(0, 0, 0);
    poseSitting(guest.mesh, true);
  }
  const arm = zoomWorker?.getObjectByName("arm");
  if (arm) arm.rotation.x = zoomPress > 0 ? -1.15 : Math.sin(performance.now() * 0.003) * 0.25 - 0.15;
  if (zoomButton) {
    const on = zoomPhase === "ride";
    const color = zoomPress > 0 ? 0xffe56a : on ? 0x3ddc84 : 0xff4a4a;
    zoomButton.color.setHex(color);
    zoomButton.emissive.setHex(color);
    zoomButton.emissiveIntensity = zoomPress > 0 ? 1.1 : on ? 0.7 : 0.35;
  }
}

const COMET_X = 236;
const COMET_IN_Z = 192;
const COMET_OUT_Z = 200;
const COMET_TRIPS = [
  { x: 108, z: 176 },
  { x: 130, z: 168 },
  { x: 96, z: 174 },
  { x: 150, z: 172 },
];

type CometGuest = {
  mesh: THREE.Group;
  car: number;
  mode: "ride" | "off";
  dueOff: boolean;
  x: number;
  z: number;
  goalX: number;
  goalZ: number;
};

type CometWaiter = { mesh: THREE.Group; slot: number; z: number };

const cometGuests: CometGuest[] = [];
const cometWaiters: CometWaiter[] = [];
const cometPlayers: { who: 1 | 2; slot: number }[] = [];
let cometWorker: THREE.Object3D | null = null;
let cometButton: THREE.MeshStandardMaterial | null = null;
let cometPhase: "load" | "ride" = "load";
let cometLaps = 0;
let cometClock = 0;
let cometBoardAt = 1.4;
let cometStartAt = Infinity;
let cometPress = 0;
let cometPlayerOff = false;

function cometRide() {
  return fairCoasters.find((ride) => ride.cars[0]?.seat.venue === "fair-coaster") ?? null;
}

export function cometRideOn() {
  return cometPhase === "ride";
}

export function cometExitSpot() {
  return { x: COMET_X, z: COMET_OUT_Z, heading: 0 };
}

export function takeCometExit() {
  if (!cometPlayerOff) return false;
  cometPlayerOff = false;
  return true;
}

function cometLineZ(slot: number) {
  return COMET_IN_Z - 2.2 - slot * 1.05;
}

function cometLineMax() {
  let max = -1;
  for (const person of cometWaiters) max = Math.max(max, person.slot);
  for (const player of cometPlayers) max = Math.max(max, player.slot);
  return max;
}

function dropCometPlayer(who: 1 | 2) {
  const mine = cometPlayers.find((player) => player.who === who);
  if (!mine) return;
  for (let i = cometPlayers.length - 1; i >= 0; i -= 1) {
    if (cometPlayers[i]?.who === who) cometPlayers.splice(i, 1);
  }
  for (const person of cometWaiters) if (person.slot > mine.slot) person.slot -= 1;
  for (const player of cometPlayers) if (player.slot > mine.slot) player.slot -= 1;
}

function cometCarOpen(ride: (typeof fairCoasters)[number]) {
  return ride.cars.findIndex((car, index) => car.seat.free && !cometGuests.some((guest) => guest.mode === "ride" && guest.car === index));
}

function sendCometOff(guest: CometGuest, n: number) {
  const trip = COMET_TRIPS[n % COMET_TRIPS.length] ?? COMET_TRIPS[0]!;
  const ride = cometRide();
  const seat = ride?.cars[guest.car]?.seat;
  if (seat) seat.free = true;
  guest.mode = "off";
  guest.dueOff = false;
  guest.x = COMET_X + ((n % 4) - 1.5) * 0.45;
  guest.z = COMET_OUT_Z;
  guest.goalX = trip.x;
  guest.goalZ = trip.z;
  unmountCometRider(guest.mesh);
  poseSitting(guest.mesh, false);
  guest.mesh.position.set(guest.x, 0, guest.z);
  guest.mesh.rotation.set(0, 0, 0);
}

function boardCometWaiter(car: number) {
  const ride = cometRide();
  const next = cometWaiters.find((person) => person.slot === 0);
  const meshCar = ride?.cars[car];
  if (!ride || !next || !meshCar) return;
  for (const other of cometWaiters) if (other.slot > next.slot) other.slot -= 1;
  for (const player of cometPlayers) if (player.slot > next.slot) player.slot -= 1;
  const index = cometWaiters.indexOf(next);
  if (index >= 0) cometWaiters.splice(index, 1);
  meshCar.seat.free = false;
  poseSitting(next.mesh, true);
  cometGuests.push({ mesh: next.mesh, car, mode: "ride", dueOff: false, x: COMET_X, z: 0, goalX: 0, goalZ: 0 });
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1, 0xff8a3d];
  const hairs = ["short", "bun", "long", "spiky", "curly", "ponytail"];
  const slot = cometLineMax() + 1;
  if (slot < 6 && next.mesh.parent) {
    addCometWaiter(
      next.mesh.parent as THREE.Scene,
      slot,
      shirts[Math.floor(Math.random() * shirts.length)]!,
      hairs[Math.floor(Math.random() * hairs.length)]!,
    );
  }
}

export function approachCometLine(who: 1 | 2, x: number, z: number, active: boolean): { x: number; z: number; note?: string; board?: boolean } | null {
  if (!active) {
    dropCometPlayer(who);
    return null;
  }
  const mine = cometPlayers.find((player) => player.who === who);
  const last = cometLineMax();
  const backZ = cometLineZ(Math.max(0, last));
  const onPad = Math.abs(x - COMET_X) < 2.2 && Math.abs(z - COMET_IN_Z) < 1.6;
  if (!mine) {
    const cutting = onPad || (Math.abs(x - COMET_X) < 1.6 && z > backZ + 0.55 && z < COMET_IN_Z + 1.2);
    if (last >= 0 && cutting) {
      const slot = cometLineMax() + 1;
      cometPlayers.push({ who, slot });
      return { x: COMET_X, z: cometLineZ(slot), note: "The line starts at the back." };
    }
    if (Math.hypot(x - COMET_X, z - backZ) < 1.8 && z <= backZ + 0.4) {
      const slot = last < 0 ? 0 : cometLineMax() + 1;
      cometPlayers.push({ who, slot });
      return { x: COMET_X, z: cometLineZ(slot) };
    }
    return null;
  }
  if (Math.abs(x - COMET_X) > 2.8) {
    dropCometPlayer(who);
    return null;
  }
  if (mine.slot === 0 && who !== 1) {
    dropCometPlayer(who);
    return { x: COMET_X + 1.6, z: COMET_IN_Z };
  }
  if (mine.slot === 0) {
    const ride = cometRide();
    const open = cometPhase === "load" && !cometPlayerOff && !!ride && cometCarOpen(ride) >= 0 && !cometGuests.some((guest) => guest.mode === "ride" && guest.dueOff);
    if (open && who === 1) return { x: COMET_X, z: COMET_IN_Z, board: true };
    return { x: COMET_X, z: COMET_IN_Z };
  }
  return { x: COMET_X, z: cometLineZ(mine.slot) };
}

export function claimPlayerCometSeat(who: 1 | 2) {
  if (cometPhase !== "load" || cometPlayerOff) return null;
  if (cometGuests.some((guest) => guest.mode === "ride" && guest.dueOff)) return null;
  const ride = cometRide();
  if (!ride) return null;
  const car = cometCarOpen(ride);
  if (car < 0) return null;
  dropCometPlayer(who);
  return ride.cars[car]?.seat ?? null;
}

function addCometWaiter(scene: THREE.Scene, slot: number, shirt: number, hair: string) {
  const mesh = makePerson(shirt);
  setHair(mesh, hair);
  const z = cometLineZ(slot);
  mesh.position.set(COMET_X, 0, z);
  mesh.rotation.y = 0;
  scene.add(mesh);
  cometWaiters.push({ mesh, slot, z });
}

function finishCometRide() {
  const ride = cometRide();
  if (!ride) return;
  ride.u = 0;
  ride.going = false;
  cometPhase = "load";
  cometLaps = 0;
  cometPress = 0.9;
  cometStartAt = Infinity;
  cometBoardAt = cometClock + 1.6;
  for (const guest of cometGuests) {
    if (guest.mode === "ride") guest.dueOff = true;
  }
  if (ride.cars.some((car, index) => !car.seat.free && !cometGuests.some((guest) => guest.mode === "ride" && guest.car === index))) {
    cometPlayerOff = true;
  }
}

function stepCometCrowd(dt: number) {
  cometClock += dt;
  cometPress = Math.max(0, cometPress - dt);
  const ride = cometRide();
  if (ride && cometPhase === "load") {
    let n = 0;
    for (const guest of [...cometGuests]) {
      if (guest.mode === "ride" && guest.dueOff) {
        sendCometOff(guest, n);
        n += 1;
      }
    }
    const unloading = cometPlayerOff || cometGuests.some((guest) => guest.mode === "ride" && guest.dueOff);
    const playerAtFront = cometPlayers.some((player) => player.slot === 0);
    if (!unloading) {
      const open = cometCarOpen(ride);
      if (!playerAtFront && open >= 0 && cometClock >= cometBoardAt && cometWaiters.some((person) => person.slot === 0)) {
        boardCometWaiter(open);
        cometBoardAt = cometClock + 1.1;
        cometStartAt = Infinity;
      }
      const filled = ride.cars.filter((car) => !car.seat.free).length;
      const waiting = cometWaiters.length + cometPlayers.length;
      const stillOpen = cometCarOpen(ride) >= 0;
      const ready = filled > 0 && !playerAtFront && (!stillOpen || waiting === 0);
      if (!ready) cometStartAt = Infinity;
      else if (cometStartAt === Infinity) {
        cometStartAt = cometClock + 1;
        cometPress = 1;
      } else if (cometClock >= cometStartAt) {
        cometPhase = "ride";
        cometLaps = 0;
        cometPress = 0.45;
        cometStartAt = Infinity;
      }
    }
  }
  for (const person of cometWaiters) {
    const goal = cometLineZ(person.slot);
    const dz = goal - person.z;
    if (Math.abs(dz) > 0.05) person.z += Math.sign(dz) * Math.min(Math.abs(dz), 1.4 * dt);
    person.mesh.position.set(COMET_X, Math.abs(Math.sin(performance.now() * 0.004 + person.slot)) * 0.03, person.z);
    person.mesh.rotation.y = 0;
  }
  for (const guest of [...cometGuests]) {
    if (guest.mode === "off") {
      const dx = guest.goalX - guest.x;
      const dz = guest.goalZ - guest.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.7) {
        guest.mesh.parent?.remove(guest.mesh);
        const index = cometGuests.indexOf(guest);
        if (index >= 0) cometGuests.splice(index, 1);
        continue;
      }
      const step = Math.min(dist, 1.7 * dt);
      guest.x += (dx / dist) * step;
      guest.z += (dz / dist) * step;
      guest.mesh.position.set(guest.x, 0, guest.z);
      guest.mesh.rotation.y = Math.atan2(dx, dz);
      continue;
    }
    const car = ride?.cars[guest.car];
    if (!car) continue;
    if (guest.mesh.parent !== car.mesh) car.mesh.add(guest.mesh);
    guest.mesh.position.set(COMET_SIT.x, COMET_SIT.y, COMET_SIT.z);
    guest.mesh.rotation.set(0, 0, 0);
    poseSitting(guest.mesh, true);
  }
  const arm = cometWorker?.getObjectByName("arm");
  if (arm) arm.rotation.x = cometPress > 0 ? -1.15 : Math.sin(performance.now() * 0.003) * 0.25 - 0.15;
  if (cometButton) {
    const on = cometPhase === "ride";
    const color = cometPress > 0 ? 0xffe56a : on ? 0x3ddc84 : 0xff4a4a;
    cometButton.color.setHex(color);
    cometButton.emissive.setHex(color);
    cometButton.emissiveIntensity = cometPress > 0 ? 1.1 : on ? 0.7 : 0.35;
  }
}

export function stepFair(dt: number, near: { x: number; z: number }[] = [], block: { x: number; z: number }[] = []) {
  wheelClock += dt;
  paintWheelTimer();
  const motion = wheelMotion();
  if (wheelFrame) wheelFrame.rotation.x = motion.angle;
  const wheelAngle = motion.angle;
  wheelGondolas.forEach((gondola, index) => {
    const theta = wheelAngle + (index * Math.PI * 2) / wheelGondolas.length;
    const y = WHEEL_AXLE + Math.cos(theta) * WHEEL_R;
    const z = WHEEL_Z + Math.sin(theta) * WHEEL_R;
    gondola.position.set(WHEEL_X, y, z);
    const seat = wheelSeats[index];
    if (!seat) return;
    seat.x = WHEEL_X;
    seat.z = z + WHEEL_SIT.z;
    seat.y = y + WHEEL_SIT.y;
  });
  stepWheelCrowd(dt, motion);
  for (const ride of fairCoasters) {
    const zoom = ride.cars[0]?.seat.venue === "fair-zoom";
    if (zoom) {
      if (zoomPhase === "ride") {
        ride.going = true;
        ride.u += dt * 0.2;
        if (ride.u >= 1) {
          ride.u -= 1;
          zoomLaps += 1;
          if (zoomLaps >= 5) finishZoomRide();
        }
      } else {
        ride.going = false;
        ride.u = 0;
        ride.latched = false;
      }
    } else if (cometPhase === "ride") {
      ride.going = true;
      ride.u += dt * 0.07;
      if (ride.u >= 1) {
        ride.u -= 1;
        cometLaps += 1;
        if (cometLaps >= 1) finishCometRide();
      }
    } else {
      ride.going = false;
      ride.u = 0;
      ride.latched = false;
    }
    if (zoom) {
      if (zoomPhase === "ride") zoomRoll += dt * 4;
      else {
        const upright = Math.round(zoomRoll / (Math.PI * 2)) * Math.PI * 2;
        zoomRoll += (upright - zoomRoll) * Math.min(1, dt * 4);
      }
    }
    for (const car of ride.cars) {
      const spot = pointAlong(ride.path, ride.u - car.lag);
      if (zoom) {
        car.mesh.rotation.order = "XYZ";
        car.mesh.rotation.set(0, spot.heading + zoomRoll, 0);
        car.mesh.position.set(spot.x, spot.y, spot.z);
        cometSeat.set(COMET_SIT.x, COMET_SIT.y, COMET_SIT.z).applyQuaternion(car.mesh.quaternion);
        car.seat.x = car.mesh.position.x + cometSeat.x;
        car.seat.y = car.mesh.position.y + cometSeat.y;
        car.seat.z = car.mesh.position.z + cometSeat.z;
      } else {
        trackForward.set(spot.fx, spot.fy, spot.fz);
        if (trackForward.lengthSq() < 1e-8) trackForward.set(0, 0, 1);
        trackForward.normalize();
        trackUp.set(spot.ux, spot.uy, spot.uz);
        trackUp.addScaledVector(trackForward, -trackUp.dot(trackForward));
        if (trackUp.lengthSq() < 1e-6) trackUp.set(0, 1, 0);
        trackUp.normalize();
        trackRight.crossVectors(trackUp, trackForward).normalize();
        trackUp.crossVectors(trackForward, trackRight);
        trackBasis.makeBasis(trackRight, trackUp, trackForward);
        car.mesh.quaternion.setFromRotationMatrix(trackBasis);
        car.mesh.position.set(spot.x, spot.y, spot.z);
        cometSeat.set(COMET_SIT.x, COMET_SIT.y, COMET_SIT.z).applyQuaternion(car.mesh.quaternion);
        car.seat.x = car.mesh.position.x + cometSeat.x;
        car.seat.y = car.mesh.position.y + cometSeat.y;
        car.seat.z = car.mesh.position.z + cometSeat.z;
      }
      car.seat.heading = spot.heading;
    }
  }
  const spinning = fairCups.some((cup) => !cup.seat.free);
  cupAngle += dt * (spinning ? 1.4 : 0.35);
  fairCups.forEach((cup, index) => {
    const theta = cupAngle + (index * Math.PI * 2) / fairCups.length;
    const x = SPIN_X + Math.cos(theta) * 8;
    const z = SPIN_Z + Math.sin(theta) * 8;
    const y = spinning ? 0.7 + Math.sin(cupAngle * 2 + index) * 1.5 : 0.35;
    cup.mesh.position.set(x, y, z);
    cup.mesh.rotation.y = -theta;
    cup.seat.x = x;
    cup.seat.z = z;
    cup.seat.y = y + 0.15;
    cup.seat.heading = -theta + Math.PI;
  });
  stepSwingChairs(dt);
  stepZoomCrowd(dt);
  stepCometCrowd(dt);
  stepLotCars(dt, block);
  stepGameStalls(dt, near);
  stepFoodQueues(dt, near);
}

function pointAlong(path: { x: number; y: number; z: number; ux?: number; uy?: number; uz?: number }[], u: number) {
  const spun = ((u % 1) + 1) % 1;
  const last = Math.max(1, path.length - 1);
  const scaled = Math.min(0.999, spun) * last;
  const index = Math.floor(scaled);
  const t = scaled - index;
  const from = path[index] ?? path[0]!;
  const to = path[index + 1] ?? from;
  const ux = (from.ux ?? 0) + ((to.ux ?? 0) - (from.ux ?? 0)) * t;
  const uy = (from.uy ?? 1) + ((to.uy ?? 1) - (from.uy ?? 1)) * t;
  const uz = (from.uz ?? 0) + ((to.uz ?? 0) - (from.uz ?? 0)) * t;
  return {
    x: from.x + (to.x - from.x) * t,
    y: from.y + (to.y - from.y) * t,
    z: from.z + (to.z - from.z) * t,
    heading: Math.atan2(to.x - from.x, to.z - from.z),
    fx: to.x - from.x,
    fy: to.y - from.y,
    fz: to.z - from.z,
    ux,
    uy,
    uz,
  };
}

type LotCar = {
  mesh: THREE.Group;
  wheels: THREE.Object3D[];
  x: number;
  z: number;
  heading: number;
  speed: number;
  stallX: number;
  stallZ: number;
  stallHeading: number;
  wait: number;
  roam: boolean;
  mode: "parked" | "drive";
  path: { x: number; z: number }[];
  index: number;
};

type LotSpot = { x: number; z: number; heading: number; reserved: boolean };

const lotCars: LotCar[] = [];
const lotSpots: LotSpot[] = [];
let lotBlock: { x: number; z: number }[] = [];

function stallBusy(x: number, z: number, self?: LotCar) {
  if (lotBlock.some((body) => Math.hypot(body.x - x, body.z - z) < 2.4)) return true;
  return lotCars.some(
    (car) => car !== self && car.mode === "parked" && Math.hypot(car.stallX - x, car.stallZ - z) < 1.8,
  );
}

function openStall(self: LotCar) {
  return lotSpots.find((spot) => !spot.reserved && !stallBusy(spot.x, spot.z, self)) ?? null;
}

function lotRoute(car: LotCar) {
  return [
    { x: car.stallX, z: 140 },
    { x: 96, z: 140 },
    { x: 78, z: 124 },
    { x: 78, z: 96 },
    { x: 78, z: 124 },
    { x: 96, z: 140 },
    { x: car.stallX, z: 140 },
    { x: car.stallX, z: car.stallZ },
  ];
}

function stepLotCars(dt: number, block: { x: number; z: number }[]) {
  lotBlock = block;
  let moving = 0;
  for (const car of lotCars) if (car.mode === "drive") moving += 1;
  for (const car of lotCars) {
    if (car.mode === "parked") {
      if (!car.roam || moving >= 2) continue;
      car.wait -= dt;
      if (car.wait > 0) continue;
      car.mode = "drive";
      car.index = 0;
      car.path = lotRoute(car);
      car.speed = 0;
      moving += 1;
      continue;
    }
    const goal = car.path[car.index];
    if (goal && Math.hypot(goal.x - car.stallX, goal.z - car.stallZ) < 0.4 && stallBusy(car.stallX, car.stallZ, car)) {
      const next = openStall(car);
      if (!next) {
        car.index = 1;
        continue;
      }
      car.stallX = next.x;
      car.stallZ = next.z;
      car.stallHeading = next.heading;
      car.path = lotRoute(car);
      car.index = 6;
      continue;
    }
    if (!goal) {
      car.mode = "parked";
      car.wait = 22 + Math.random() * 28;
      car.x = car.stallX;
      car.z = car.stallZ;
      car.heading = car.stallHeading;
      car.speed = 0;
      car.mesh.position.set(car.x, 0, car.z);
      car.mesh.rotation.y = car.heading;
      continue;
    }
    const dx = goal.x - car.x;
    const dz = goal.z - car.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 1.15) {
      car.index += 1;
      continue;
    }
    const desired = Math.atan2(dx, dz);
    let turn = desired - car.heading;
    while (turn > Math.PI) turn -= Math.PI * 2;
    while (turn < -Math.PI) turn += Math.PI * 2;
    car.heading += Math.max(-2.4 * dt, Math.min(2.4 * dt, turn));
    const fx = Math.sin(car.heading);
    const fz = Math.cos(car.heading);
    let speed = dist < 5 ? 4 : 8;
    const blocked = (ox: number, oz: number, reach: number) => {
      const ax = ox - car.x;
      const az = oz - car.z;
      const forward = ax * fx + az * fz;
      const side = Math.abs(ax * fz - az * fx);
      return forward > 0.4 && forward < reach && side < 2;
    };
    if (block.some((body) => blocked(body.x, body.z, 7))) speed = 0;
    for (const other of lotCars) {
      if (other === car || other.mode !== "drive") continue;
      if (blocked(other.x, other.z, 6)) speed = Math.min(speed, other.speed);
    }
    car.speed += (speed - car.speed) * Math.min(1, dt * 3);
    car.x += fx * car.speed * dt;
    car.z += fz * car.speed * dt;
    car.mesh.position.set(car.x, 0, car.z);
    car.mesh.rotation.y = car.heading;
    const spin = car.speed * dt * 2.2;
    for (const wheel of car.wheels) wheel.rotateX(spin);
  }
}

function addFairParking(scene: THREE.Scene, twoPlayer: boolean) {
  const asphalt = new THREE.MeshStandardMaterial({ color: 0xffffff, map: plainAsphalt(), roughness: 0.9 });
  const paint = new THREE.MeshStandardMaterial({ color: 0xf7f8fb, roughness: 0.5 });
  const link = new THREE.Mesh(new THREE.BoxGeometry(40, 0.06, 10), asphalt);
  link.position.set(102, 0.1, 137);
  link.receiveShadow = true;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(140, 0.06, 40), asphalt);
  slab.position.set(180, 0.11, 140);
  slab.receiveShadow = true;
  scene.add(link, slab);
  lots.push({ minX: 82, maxX: 122, minZ: 132, maxZ: 142 });
  lots.push({ minX: 110, maxX: 250, minZ: 120, maxZ: 160 });
  const open = twoPlayer ? 2 : 1;
  parks.push({ id: "fair", x: 116, z: 129 });
  parks.push({ id: "fairbites", x: open > 1 ? 119.3 : 116, z: 129 });
  const colors = [0x3d7dff, 0xe25b5b, 0xf2d34b, 0x3ddc84, 0xf7f4ee, 0xff8a1e, 0x2c313a, 0x49b36a, 0xc084fc];
  let parked = 0;
  let south = 0;
  let roamers = 0;
  const row = (z: number, heading: number) => {
    for (let x = 116; x <= 242; x += 3.3) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 5.4), paint);
      line.position.set(x - 1.65, 0.16, z);
      scene.add(line);
      const reserved = z === 129 && south < open;
      if (z === 129) south += 1;
      lotSpots.push({ x, z, heading, reserved });
      if (reserved) continue;
      const built = createTrafficCar(colors[parked % colors.length]!, false, 1);
      built.root.traverse((obj) => {
        if (obj instanceof THREE.Sprite) obj.visible = false;
      });
      built.root.position.set(x, 0, z);
      built.root.rotation.y = heading;
      scene.add(built.root);
      lotCars.push({
        mesh: built.root,
        wheels: built.wheels,
        x,
        z,
        heading,
        speed: 0,
        stallX: x,
        stallZ: z,
        stallHeading: heading,
        wait: 10 + roamers * 8,
        roam: roamers < 4,
        mode: "parked",
        path: [],
        index: 0,
      });
      if (roamers < 4) roamers += 1;
      parked += 1;
    }
    const end = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 5.4), paint);
    end.position.set(245.3, 0.16, z);
    scene.add(end);
  };
  row(129, 0);
  row(151, Math.PI);
}

const PARK_GATE_Z = 160.2;
const PARK_IN = { minX: 119.7, maxX: 124.3 };
const PARK_OUT = { minX: 104.2, maxX: 113.8 };

export function passParkGate(x0: number, z0: number, x1: number, z1: number, ticket: boolean) {
  if (z0 === z1 || (z0 - PARK_GATE_Z) * (z1 - PARK_GATE_Z) > 0) return null;
  const goingIn = z1 > z0;
  const x = (x0 + x1) / 2;
  const inDoor = x >= PARK_IN.minX && x <= PARK_IN.maxX;
  const outDoor = x >= PARK_OUT.minX && x <= PARK_OUT.maxX;
  if (goingIn && inDoor) {
    if (ticket) return null;
    return { x: x1, z: PARK_GATE_Z - 1.15, note: "Buy a ticket at the stand. It is 5 GoGoBucks." };
  }
  if (!goingIn && outDoor) return null;
  if (goingIn && outDoor) return { x: x1, z: PARK_GATE_Z - 1.15, note: "That gate is the way out." };
  if (!goingIn && inDoor) return { x: x1, z: PARK_GATE_Z + 1.15, note: "Leave through the exit to the parking lot." };
  return {
    x: x1,
    z: goingIn ? PARK_GATE_Z - 1.15 : PARK_GATE_Z + 1.15,
    note: goingIn ? "The ticket stand is the only way in." : "Use the exit back to the parking lot.",
  };
}

function addParkGates(scene: THREE.Scene, colliders: Collider[]) {
  const postMat = new THREE.MeshStandardMaterial({ color: 0xffd84a, roughness: 0.45, emissive: 0x8a5a10, emissiveIntensity: 0.2 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xf7f8fb, metalness: 0.35, roughness: 0.4 });
  const span = (minX: number, maxX: number) => {
    const width = maxX - minX;
    const rail = new THREE.Mesh(new THREE.BoxGeometry(width, 0.12, 0.14), railMat);
    rail.position.set((minX + maxX) / 2, 1.35, PARK_GATE_Z);
    scene.add(rail);
    for (let x = minX; x <= maxX; x += 1.45) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.55, 0.12), postMat);
      post.position.set(x, 0.78, PARK_GATE_Z);
      scene.add(post);
    }
    colliders.push({ minX, maxX, minZ: PARK_GATE_Z - 0.28, maxZ: PARK_GATE_Z + 0.28 });
  };
  span(46, 103.6);
  span(114.4, 119.1);
  span(124.9, 254);
}

function addTicketStand(scene: THREE.Scene, colliders: Collider[]) {
  const x = 122;
  const z = 158.2;
  const wood = new THREE.MeshStandardMaterial({ color: 0xc4884a, roughness: 0.7 });
  const paint = new THREE.MeshStandardMaterial({ color: 0xff8a3d, roughness: 0.45, emissive: 0xff8a3d, emissiveIntensity: 0.12 });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.05, 0.7), wood);
  counter.position.set(x - 1.5, 0.62, z - 0.2);
  const front = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.7, 0.1), paint);
  front.position.set(x - 1.5, 0.5, z - 0.55);
  const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.5, 0.12), paint);
  back.position.set(x - 1.5, 1.35, z + 1.05);
  const awning = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 2.4), paint);
  awning.position.set(x, 2.7, z - 0.15);
  const side = (sx: number) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.4, 3.2), wood);
    wall.position.set(sx, 1.2, z + 0.2);
    scene.add(wall);
    colliders.push({ minX: sx - 0.2, maxX: sx + 0.2, minZ: z - 1.3, maxZ: z + 1.7 });
  };
  scene.add(counter, front, back, awning);
  colliders.push({ minX: x - 2.6, maxX: x - 0.4, minZ: z + 0.95, maxZ: z + 1.15 });
  side(x - 2.7);
  side(x + 2.7);
  const worker = makePerson(0xff8a3d);
  setHair(worker, "bun");
  worker.scale.setScalar(1.25);
  worker.position.set(x - 1.5, 0, z + 0.35);
  worker.rotation.y = Math.PI;
  scene.add(worker);
  const bubble = stallBubble("Tickets are 5 GoGoBucks");
  bubble.position.set(0, 1.7, 0.55);
  bubble.scale.set(3.4, 1, 1);
  bubble.renderOrder = 20;
  worker.add(bubble);
  playerShops.push({
    id: "pickup-fair",
    name: "Ticket Stand",
    kind: "food",
    spotId: "fair",
    floor: 0,
    minX: x - 2.4,
    maxX: x + 2.4,
    minZ: z - 2.2,
    maxZ: z + 1.8,
    counter: { x: x - 1.5, z: z - 1.35 },
    clerk: worker,
    pickup: true,
    sells: true,
  });
  dropHomes.push({
    id: "fair",
    minX: x - 2.2,
    maxX: x + 2.2,
    minZ: z - 1.6,
    maxZ: z + 1.8,
    standX: x + 0.6,
    standZ: z + 0.2,
    doorX: x + 0.6,
    doorZ: z - 2.4,
  });
  addSign(scene, "Ticket Stand", x - 3.4, z - 1.4, "#ffe0b0");
  roadArrow(scene, x + 0.7, z - 2.6, 0, true);
  roadArrow(scene, 109, PARK_GATE_Z + 2.2, Math.PI, false);
  addSign(scene, "Exit", 100.5, PARK_GATE_Z + 2.6, "#ffd5d5");
}

function roadArrow(scene: THREE.Scene, x: number, z: number, heading: number, inbound: boolean) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: inbound ? 0x2f6bff : 0xe23b3b,
    roughness: 0.45,
    emissive: inbound ? 0x143a88 : 0x6a1010,
    emissiveIntensity: 0.3,
  });
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 1.8), mat);
  shaft.position.set(0, 0, -0.25);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.95), mat);
  left.position.set(-0.32, 0, 0.62);
  left.rotation.y = 0.65;
  const right = left.clone();
  right.position.x = 0.32;
  right.rotation.y = -0.65;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = inbound ? "#d7e6ff" : "#ffd5d5";
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = "#1c2430";
    ctx.font = "900 78px Nunito, Trebuchet MS, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(inbound ? "IN" : "OUT", 128, 66);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 0.8),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true }),
  );
  sign.rotation.x = -Math.PI / 2;
  sign.position.set(0, 0.05, -1.55);
  group.add(shaft, left, right, sign);
  group.position.set(x, 0.18, z);
  group.rotation.y = heading;
  scene.add(group);
}

function addAmusementPark(scene: THREE.Scene, colliders: Collider[], twoPlayer: boolean) {
  const ground = new THREE.Mesh(
    new THREE.BoxGeometry(210, 0.08, 180),
    new THREE.MeshStandardMaterial({ color: 0xffffff, map: plainAsphalt(), roughness: 0.9 }),
  );
  ground.position.set(150, 0.04, 205);
  ground.receiveShadow = true;
  scene.add(ground);
  const roadMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: plainAsphalt(), roughness: 0.9 });
  const drive = new THREE.Mesh(new THREE.BoxGeometry(14, 0.07, 54), roadMat);
  drive.position.set(78, 0.08, 115);
  drive.receiveShadow = true;
  scene.add(drive);
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.55 });
  for (const x of [71.2, 84.8]) {
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 54), edgeMat);
    edge.position.set(x, 0.13, 115);
    scene.add(edge);
  }
  const dashMat = new THREE.MeshStandardMaterial({ color: 0xffe14a, roughness: 0.7 });
  for (let z = 92; z <= 132; z += 8) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 2.4), dashMat);
    dash.position.set(78, 0.14, z);
    scene.add(dash);
  }
  roadArrow(scene, 74.6, 104, 0, true);
  roadArrow(scene, 81.4, 104, Math.PI, false);
  roadArrow(scene, 90, 140.2, Math.PI / 2, true);
  roadArrow(scene, 90, 134.2, -Math.PI / 2, false);
  addFairParking(scene, twoPlayer);

  const fenceMat = new THREE.MeshStandardMaterial({ color: 0xffd84a, roughness: 0.5, emissive: 0x8a5a10, emissiveIntensity: 0.25 });
  const fence = (x: number, z: number, w: number, d: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 1.3, d), fenceMat);
    mesh.position.set(x, 0.65, z);
    scene.add(mesh);
    colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  };
  fence(150, 292, 210, 1.2);
  fence(46, 205, 1.2, 170);
  fence(254, 205, 1.2, 170);
  fence(56, 116, 22, 1.2);
  fence(174, 116, 160, 1.2);

  const bulbMat = (color: number) =>
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9, roughness: 0.35 });
  for (let i = 0; i < 14; i += 1) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 5.2, 8), fenceMat);
    const x = 58 + (i % 7) * 28;
    const z = i < 7 ? 175 : 245;
    pole.position.set(x, 2.6, z);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), bulbMat([0xff4fa3, 0x7af0ff, 0xffe56a, 0xb07be0][i % 4]!));
    lamp.position.set(x, 5.3, z);
    scene.add(pole, lamp);
  }

  addTicketStand(scene, colliders);
  addParkGates(scene, colliders);
  addSign(scene, "Funland", 90, 124, "#ffd0ea");
  addFoodCourt(scene, colliders);

  addFerrisWheel(scene, colliders);
  addCoaster(scene, 208, 230, 30, 18, 14, "fair-coaster");
  addCoaster(scene, 78, 255, 16, 11, 6, "fair-zoom");
  addZoomStation(scene, colliders);
  addCometStation(scene, colliders);
  addSpinningChairs(scene, colliders);
  addSpinner(scene);
  addGameBooth(scene, colliders, 146, 162, "rings", 0x3d7dff, "Ring Toss");
  addGameBooth(scene, colliders, 178, 162, "balloons", 0xff8a1e, "Balloon Pop");
  addGameBooth(scene, colliders, 210, 162, "cans", 0x3ddc84, "Can Knock");
  addGameBooth(scene, colliders, 146, 190, "darts", 0xb07be0, "Dart Throw");
  addGameBooth(scene, colliders, 178, 190, "bags", 0xff5a7a, "Bucket Toss");
  addGameBooth(scene, colliders, 210, 190, "ducks", 0xffe56a, "Duck Pond");
}

function addFoodCourt(scene: THREE.Scene, colliders: Collider[]) {
  const stands = [
    { id: "fair-cake", name: "Funnel Cake", spot: "fairbites", color: 0xffe56a, food: "cake" },
    { id: "fair-dog", name: "Corn Dogs", spot: "fair-dog", color: 0xe25b3a, food: "dog" },
    { id: "fair-fluff", name: "Cotton Candy", spot: "fair-fluff", color: 0xf48fb1, food: "fluff" },
    { id: "fair-pop", name: "Popcorn", spot: "fair-pop", color: 0xff8a1e, food: "pop" },
    { id: "fair-lemon", name: "Lemonade", spot: "fair-lemon", color: 0xfff04a, food: "lemon" },
    { id: "fair-apple", name: "Caramel Apples", spot: "fair-apple", color: 0xc45a28, food: "apple" },
  ];
  stands.forEach((stand, index) => addFoodStand(scene, colliders, 56 + index * 10, 228, stand));
  const room = { minX: 50, maxX: 112, minZ: 170, maxZ: 220 };
  const gate = { venue: "fairbites", door: { x: 80, z: 168 }, inside: { x: 80, z: 176 } };
  for (let col = 0; col < 7; col += 1) {
    for (let row = 0; row < 5; row += 1) {
      addDiningTable(scene, colliders, 60 + col * 7, 182 + row * 6.2, "z", room, gate);
    }
  }
  const yours = cafeSeats[cafeSeats.length - 1];
  if (yours) addSign(scene, "Your table", yours.x + 1.3, yours.z, "#d8ffe8", true);
  dropHomes.push({
    id: "fairbites",
    minX: 50,
    maxX: 112,
    minZ: 168,
    maxZ: 216,
    standX: 80,
    standZ: 196,
    doorX: 80,
    doorZ: 164,
  });
  addSign(scene, "Funland Bites", 50, 172, "#fff0b0");
}

function addFoodStand(
  scene: THREE.Scene,
  colliders: Collider[],
  x: number,
  z: number,
  stand: { id: string; name: string; spot: string; color: number; food: string },
) {
  const wood = new THREE.MeshStandardMaterial({ color: 0xc4884a, roughness: 0.7 });
  const paint = new THREE.MeshStandardMaterial({ color: stand.color, roughness: 0.45, emissive: stand.color, emissiveIntensity: 0.12 });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.15, 1.35), wood);
  counter.position.set(x, 0.72, z);
  const front = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.9, 0.12), paint);
  front.position.set(x, 0.5, z - 0.68);
  const back = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.8, 0.14), paint);
  back.position.set(x, 2.05, z + 1.05);
  const awning = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.14, 2.8), paint);
  awning.position.set(x, 4.05, z - 0.2);
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.9, 0.16), wood);
  postL.position.set(x - 3.35, 1.95, z - 1.45);
  const postR = postL.clone();
  postR.position.x = x + 3.35;
  scene.add(counter, front, back, awning, postL, postR);
  colliders.push({ minX: x - 3.2, maxX: x + 3.2, minZ: z - 0.15, maxZ: z + 1.2 });
  for (let i = 0; i < 5; i += 1) {
    const dish = foodDish(stand.food, stand.color);
    dish.position.set(x - 2.1 + i * 1.05, 1.38, z - 0.15);
    scene.add(dish);
  }
  const hairs = ["bun", "ponytail"];
  hairs.forEach((hair, i) => {
    const worker = makePerson(stand.color);
    setHair(worker, hair);
    worker.scale.setScalar(1.5);
    worker.position.set(x - 1.35 + i * 2.7, 0, z + 0.35);
    worker.rotation.y = Math.PI;
    scene.add(worker);
    if (i === 0) {
      const bubble = stallBubble("Hi! Want some food?");
      bubble.position.set(0, 1.65, 0.5);
      bubble.scale.set(3.6, 1.05, 1);
      bubble.visible = false;
      bubble.renderOrder = 20;
      worker.add(bubble);
      fairFoodTalk.push({ x: worker.position.x, z: worker.position.z, bubble });
      playerShops.push({
        id: stand.id,
        name: stand.name,
        kind: "food",
        spotId: stand.spot,
        floor: 0,
        minX: x - 3.3,
        maxX: x + 3.3,
        minZ: z - 3.4,
        maxZ: z + 1.5,
        counter: { x: x - 0.8, z: z - 2.05 },
        clerk: worker,
        pickup: true,
        sells: true,
      });
    }
  });
  const lineX = x - 0.8;
  const frontZ = z - 2.05;
  const yell = stallBubble("HEY! GET TO THE BACK OF THE LINE!");
  yell.position.set(0, 1.65, 0.5);
  yell.scale.set(8.6, 2.35, 1);
  yell.visible = false;
  yell.renderOrder = 21;
  const clerk = playerShops[playerShops.length - 1]?.clerk;
  if (clerk) clerk.add(yell);
  const queue: FoodQueue = {
    id: stand.id,
    lineX,
    frontZ,
    color: stand.color,
    people: [],
    guests: [],
    players: [],
    scene,
    bubble: fairFoodTalk[fairFoodTalk.length - 1]?.bubble ?? yell,
    yell,
    yellLeft: 0,
    joinIn: 5,
    worker: clerk ?? null,
  };
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1, 0xff8a3d, 0x3d5bd9, 0x8fd0a4, 0xc47a3a];
  const lineHair = ["short", "long", "curly", "buzz", "pigtails", "bun", "ponytail", "spiky", "short", "long"];
  for (let i = 0; i < LINE_START; i += 1) {
    queue.people.push(makeLinePerson(scene, shirts[i % shirts.length]!, lineHair[i % lineHair.length]!, lineX, frontZ - i * LINE_GAP, i));
  }
  fairQueues.push(queue);
  addSign(scene, stand.name, x - 3.7, z - 1.5, "#fff6d0");
}

function foodDish(kind: string, color: number) {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.48 });
  const group = new THREE.Group();
  if (kind === "cake") {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 14), mat);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
  } else if (kind === "dog") {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 6), new THREE.MeshStandardMaterial({ color: 0xc4884a }));
    const dog = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 8), mat);
    dog.rotation.z = Math.PI / 2;
    dog.position.y = 0.16;
    group.add(stick, dog);
  } else if (kind === "fluff") {
    group.add(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mat));
  } else if (kind === "pop") {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.16), mat);
    group.add(box);
  } else if (kind === "lemon") {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.18, 8), new THREE.MeshStandardMaterial({ color: 0xfffaf2 }));
    const drink = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mat);
    drink.position.y = 0.1;
    group.add(cup, drink);
  } else {
    group.add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat));
  }
  return group;
}

function addFerrisWheel(scene: THREE.Scene, colliders: Collider[]) {
  const steel = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, metalness: 0.45, roughness: 0.32 });
  const glow = new THREE.MeshStandardMaterial({ color: 0xff4fa3, emissive: 0xff2f86, emissiveIntensity: 0.8, roughness: 0.4 });
  for (const x of [WHEEL_X - 10, WHEEL_X + 10]) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(1.4, WHEEL_AXLE, 1.4), steel);
    tower.position.set(x, WHEEL_AXLE / 2, WHEEL_Z);
    scene.add(tower);
    colliders.push({ minX: x - 1.1, maxX: x + 1.1, minZ: WHEEL_Z - 1.1, maxZ: WHEEL_Z + 1.1 });
  }
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 22, 12), glow);
  axle.rotation.z = Math.PI / 2;
  axle.position.set(WHEEL_X, WHEEL_AXLE, WHEEL_Z);
  scene.add(axle);
  wheelFrame = new THREE.Group();
  wheelFrame.position.set(WHEEL_X, WHEEL_AXLE, WHEEL_Z);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R, 0.55, 8, 64), glow);
  rim.rotation.y = Math.PI / 2;
  wheelFrame.add(rim);
  for (let i = 0; i < WHEEL_CARS; i += 1) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.22, WHEEL_R, 0.22), steel);
    spoke.rotation.x = (i / WHEEL_CARS) * Math.PI * 2;
    spoke.geometry.translate(0, WHEEL_R / 2, 0);
    wheelFrame.add(spoke);
  }
  scene.add(wheelFrame);
  const cabMat = new THREE.MeshStandardMaterial({ color: 0xfff6ea, roughness: 0.45 });
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x3d7dff, roughness: 0.55 });
  for (let i = 0; i < WHEEL_CARS; i += 1) {
    const gondola = new THREE.Group();
    const floor = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.1, 2.1), cabMat);
    floor.position.y = -1.9;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.12, 2.3), cabMat);
    roof.position.y = 0.42;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.35, 0.08), cabMat);
    back.position.set(0, -1.15, -0.95);
    const bench = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 0.48), benchMat);
    bench.position.set(0, -1.4, -0.35);
    const benchBack = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.42, 0.08), cabMat);
    benchBack.position.set(0, -1.12, -0.58);
    gondola.add(floor, roof, back, bench, benchBack);
    for (const [px, pz] of [
      [-1.05, -0.95],
      [1.05, -0.95],
      [-1.05, 0.95],
      [1.05, 0.95],
    ] as const) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), cabMat);
      post.position.set(px, -0.78, pz);
      gondola.add(post);
    }
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 1.7), cabMat);
    railL.position.set(-1.05, -1.55, 0.05);
    const railR = railL.clone();
    railR.position.x = 1.05;
    gondola.add(railL, railR);
    scene.add(gondola);
    wheelGondolas.push(gondola);
    const seat: CafeSeat = {
      x: WHEEL_X,
      z: WHEEL_Z,
      floor: 0,
      heading: 0,
      free: true,
      saved: true,
      y: 1,
      venue: "fair-wheel",
      door: { x: WHEEL_X, z: WHEEL_Z },
      inside: { x: WHEEL_X, z: WHEEL_Z },
    };
    cafeSeats.push(seat);
    wheelSeats.push(seat);
  }
  const entrance = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.2, 2.8),
    new THREE.MeshStandardMaterial({ color: 0xffe56a, roughness: 0.55 }),
  );
  entrance.position.set(WHEEL_X, 0.2, WHEEL_IN_Z);
  const exit = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.2, 2.8),
    new THREE.MeshStandardMaterial({ color: 0x3d7dff, roughness: 0.55 }),
  );
  exit.position.set(WHEEL_X, 0.2, WHEEL_OUT_Z);
  scene.add(entrance, exit);
  const gateMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, metalness: 0.35, roughness: 0.4 });
  const gateL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 0.16), gateMat);
  gateL.position.set(WHEEL_X - 5.4, 0.45, WHEEL_Z);
  const gateR = gateL.clone();
  gateR.position.x = WHEEL_X + 5.4;
  const gateBar = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.08, 0.1), gateMat);
  gateBar.position.set(WHEEL_X, 0.78, WHEEL_Z);
  const gateLow = gateBar.clone();
  gateLow.position.y = 0.38;
  scene.add(gateL, gateR, gateBar, gateLow);
  colliders.push({ minX: WHEEL_X - 8.6, maxX: WHEEL_X + 8.6, minZ: WHEEL_Z - 0.45, maxZ: WHEEL_Z + 0.45, maxY: 1.05 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xc4553a, roughness: 0.65 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, roughness: 0.4, metalness: 0.35 });
  const lineFront = WHEEL_IN_Z - 1.7;
  const lineBack = WHEEL_IN_Z - 2.2 - 5 * 1.05 - 0.4;
  for (const side of [-1, 1]) {
    const px = WHEEL_X + side * 1.05;
    for (let i = 0; i < 5; i += 1) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.15, 8), postMat);
      post.position.set(px, 0.58, lineFront + ((lineBack - lineFront) * i) / 4);
      scene.add(post);
    }
    for (const y of [0.42, 0.9]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, lineFront - lineBack, 6), ropeMat);
      rope.rotation.x = Math.PI / 2;
      rope.position.set(px, y, (lineFront + lineBack) / 2);
      scene.add(rope);
    }
  }
  const worker = makePerson(0xff4fa3);
  setHair(worker, "bun");
  worker.scale.setScalar(1.5);
  worker.position.set(WHEEL_X + 2.3, 0, WHEEL_IN_Z - 0.2);
  worker.rotation.y = Math.PI;
  const help = stallBubble("This way!");
  help.position.set(0, 1.65, 0.5);
  help.scale.set(2.8, 0.9, 1);
  worker.add(help);
  scene.add(worker);
  wheelWorker = worker;
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1];
  const hairs = ["short", "long", "curly", "bun", "ponytail", "spiky"];
  for (let i = 0; i < 6; i += 1) addWheelWaiter(scene, i, shirts[i]!, hairs[i]!);
  addSign(scene, "Entrance", WHEEL_X - 6, WHEEL_IN_Z, "#ffe56a");
  addSign(scene, "Exit", WHEEL_X + 6, WHEEL_OUT_Z, "#7eb6ff");
  addSign(scene, "Ferris wheel", WHEEL_X + 16, WHEEL_Z - WHEEL_R + 14, "#ffd0ea");
  addWheelTimer(scene, WHEEL_X + 4.8, WHEEL_IN_Z);
}

function makeTornadoCar(lead: boolean) {
  const car = new THREE.Group();
  const navy = new THREE.MeshStandardMaterial({ color: 0x1c3148, roughness: 0.4, metalness: 0.3 });
  const cloud = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.35 });
  const gust = new THREE.MeshStandardMaterial({ color: 0x3ad0e6, emissive: 0x147a96, emissiveIntensity: 0.45, roughness: 0.3 });
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.7, 0.42, 12), navy);
  bowl.position.y = 0.48;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.07, 8, 18), gust);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.7;
  const funnel = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.9, 10), cloud);
  funnel.position.set(0, 1.18, 0.38);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.045, 6, 12), gust);
  band.rotation.x = Math.PI / 2;
  band.position.set(0, 1.02, 0.38);
  const perch = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.55), cloud);
  perch.position.set(0, 0.92, -0.15);
  car.add(bowl, rim, funnel, band, perch);
  if (lead) {
    const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 12), gust);
    swirl.rotation.x = Math.PI / 2;
    swirl.position.set(0, 1.55, 0.38);
    car.add(swirl);
  }
  return car;
}

function makeCometCar(lead: boolean) {
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.4, emissive: 0xff5a00, emissiveIntensity: 0.15 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xfff4d2, roughness: 0.4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x241b3d, roughness: 0.18, metalness: 0.25 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.5, 1.85), bodyMat);
  body.position.y = 0.58;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.62, 8), cream);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.66, 1.15);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.4), bodyMat);
  fin.position.set(0, 1.0, -0.78);
  const window = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.26, 0.62), glass);
  window.position.set(0, 0.9, 0.12);
  const perch = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.7), cream);
  perch.position.set(0, 0.92, -0.15);
  car.add(body, nose, fin, window, perch);
  if (lead) {
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.14), cream);
    star.position.set(0, 1.08, 1.22);
    car.add(star);
  }
  return car;
}

function addZoomStation(scene: THREE.Scene, colliders: Collider[]) {
  const entrance = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.2, 2.8),
    new THREE.MeshStandardMaterial({ color: 0xffe56a, roughness: 0.55 }),
  );
  entrance.position.set(ZOOM_X, 0.2, ZOOM_IN_Z);
  const exit = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.2, 2.8),
    new THREE.MeshStandardMaterial({ color: 0x3d7dff, roughness: 0.55 }),
  );
  exit.position.set(ZOOM_X, 0.2, ZOOM_OUT_Z);
  scene.add(entrance, exit);
  const gateMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, metalness: 0.35, roughness: 0.4 });
  const gateZ = (ZOOM_IN_Z + ZOOM_OUT_Z) / 2;
  const gateL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 0.16), gateMat);
  gateL.position.set(ZOOM_X - 5.4, 0.45, gateZ);
  const gateR = gateL.clone();
  gateR.position.x = ZOOM_X + 5.4;
  const gateBar = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.08, 0.1), gateMat);
  gateBar.position.set(ZOOM_X, 0.78, gateZ);
  const gateLow = gateBar.clone();
  gateLow.position.y = 0.38;
  scene.add(gateL, gateR, gateBar, gateLow);
  colliders.push({ minX: ZOOM_X - 8.6, maxX: ZOOM_X + 8.6, minZ: gateZ - 0.45, maxZ: gateZ + 0.45, maxY: 1.05 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xc4553a, roughness: 0.65 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, roughness: 0.4, metalness: 0.35 });
  const lineFront = ZOOM_IN_Z - 1.7;
  const lineBack = ZOOM_IN_Z - 2.2 - 5 * 1.05 - 0.4;
  for (const side of [-1, 1]) {
    const px = ZOOM_X + side * 1.05;
    for (let i = 0; i < 5; i += 1) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.15, 8), postMat);
      post.position.set(px, 0.58, lineFront + ((lineBack - lineFront) * i) / 4);
      scene.add(post);
    }
    for (const y of [0.42, 0.9]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, lineFront - lineBack, 6), ropeMat);
      rope.rotation.x = Math.PI / 2;
      rope.position.set(px, y, (lineFront + lineBack) / 2);
      scene.add(rope);
    }
  }
  const consoleMat = new THREE.MeshStandardMaterial({ color: 0x2a2438, roughness: 0.45, metalness: 0.25 });
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.95, 0.55), consoleMat);
  desk.position.set(ZOOM_X + 3.5, 0.48, ZOOM_IN_Z + 0.15);
  zoomButton = new THREE.MeshStandardMaterial({ color: 0xff4a4a, emissive: 0xff4a4a, emissiveIntensity: 0.35, roughness: 0.35 });
  const button = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.28), zoomButton);
  button.position.set(ZOOM_X + 3.5, 1.02, ZOOM_IN_Z + 0.15);
  const lever = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.08), new THREE.MeshStandardMaterial({ color: 0xffe56a, roughness: 0.4 }));
  lever.position.set(ZOOM_X + 3.15, 1.08, ZOOM_IN_Z + 0.15);
  scene.add(desk, button, lever);
  const worker = makePerson(0xff4fa3);
  setHair(worker, "bun");
  worker.scale.setScalar(1.5);
  worker.position.set(ZOOM_X + 2.35, 0, ZOOM_IN_Z - 0.15);
  worker.rotation.y = Math.PI;
  const help = stallBubble("This way!");
  help.position.set(0, 1.65, 0.5);
  help.scale.set(2.8, 0.9, 1);
  worker.add(help);
  scene.add(worker);
  zoomWorker = worker;
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1];
  const hairs = ["short", "long", "curly", "bun", "ponytail", "spiky"];
  for (let i = 0; i < 6; i += 1) addZoomWaiter(scene, i, shirts[i]!, hairs[i]!);
  addSign(scene, "Entrance", ZOOM_X - 6, ZOOM_IN_Z, "#ffe56a");
  addSign(scene, "Exit", ZOOM_X + 6, ZOOM_OUT_Z, "#7eb6ff");
}

function addCometStation(scene: THREE.Scene, colliders: Collider[]) {
  const entrance = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.2, 2.8),
    new THREE.MeshStandardMaterial({ color: 0xffe56a, roughness: 0.55 }),
  );
  entrance.position.set(COMET_X, 0.2, COMET_IN_Z);
  const exit = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.2, 2.8),
    new THREE.MeshStandardMaterial({ color: 0x3d7dff, roughness: 0.55 }),
  );
  exit.position.set(COMET_X, 0.2, COMET_OUT_Z);
  scene.add(entrance, exit);
  const gateMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, metalness: 0.35, roughness: 0.4 });
  const gateZ = (COMET_IN_Z + COMET_OUT_Z) / 2;
  const gateL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 0.16), gateMat);
  gateL.position.set(COMET_X - 5.4, 0.45, gateZ);
  const gateR = gateL.clone();
  gateR.position.x = COMET_X + 5.4;
  const gateBar = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.08, 0.1), gateMat);
  gateBar.position.set(COMET_X, 0.78, gateZ);
  const gateLow = gateBar.clone();
  gateLow.position.y = 0.38;
  scene.add(gateL, gateR, gateBar, gateLow);
  colliders.push({ minX: COMET_X - 8.6, maxX: COMET_X + 8.6, minZ: gateZ - 0.45, maxZ: gateZ + 0.45, maxY: 1.05 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xc4553a, roughness: 0.65 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, roughness: 0.4, metalness: 0.35 });
  const lineFront = COMET_IN_Z - 1.7;
  const lineBack = COMET_IN_Z - 2.2 - 5 * 1.05 - 0.4;
  for (const side of [-1, 1]) {
    const px = COMET_X + side * 1.05;
    for (let i = 0; i < 5; i += 1) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.15, 8), postMat);
      post.position.set(px, 0.58, lineFront + ((lineBack - lineFront) * i) / 4);
      scene.add(post);
    }
    for (const y of [0.42, 0.9]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, lineFront - lineBack, 6), ropeMat);
      rope.rotation.x = Math.PI / 2;
      rope.position.set(px, y, (lineFront + lineBack) / 2);
      scene.add(rope);
    }
  }
  const consoleMat = new THREE.MeshStandardMaterial({ color: 0x2a2438, roughness: 0.45, metalness: 0.25 });
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.95, 0.55), consoleMat);
  desk.position.set(COMET_X + 3.5, 0.48, COMET_IN_Z + 0.15);
  cometButton = new THREE.MeshStandardMaterial({ color: 0xff4a4a, emissive: 0xff4a4a, emissiveIntensity: 0.35, roughness: 0.35 });
  const button = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.28), cometButton);
  button.position.set(COMET_X + 3.5, 1.02, COMET_IN_Z + 0.15);
  const lever = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.08), new THREE.MeshStandardMaterial({ color: 0xffe56a, roughness: 0.4 }));
  lever.position.set(COMET_X + 3.15, 1.08, COMET_IN_Z + 0.15);
  scene.add(desk, button, lever);
  const worker = makePerson(0xff7a1a);
  setHair(worker, "bun");
  worker.scale.setScalar(1.5);
  worker.position.set(COMET_X + 2.35, 0, COMET_IN_Z - 0.15);
  worker.rotation.y = Math.PI;
  const help = stallBubble("This way!");
  help.position.set(0, 1.65, 0.5);
  help.scale.set(2.8, 0.9, 1);
  worker.add(help);
  scene.add(worker);
  cometWorker = worker;
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1];
  const hairs = ["short", "long", "curly", "bun", "ponytail", "spiky"];
  for (let i = 0; i < 6; i += 1) addCometWaiter(scene, i, shirts[i]!, hairs[i]!);
  addSign(scene, "Entrance", COMET_X - 6, COMET_IN_Z, "#ffe56a");
  addSign(scene, "Exit", COMET_X + 6, COMET_OUT_Z, "#7eb6ff");
}

function bigCoasterPath() {
  const raw: { x: number; y: number; z: number }[] = [{ x: 244, y: 1.5, z: 208 }];
  const line = (x: number, y: number, z: number, steps: number) => {
    const from = raw[raw.length - 1]!;
    for (let i = 1; i <= steps; i += 1) {
      const t = i / steps;
      raw.push({
        x: from.x + (x - from.x) * t,
        y: from.y + (y - from.y) * t,
        z: from.z + (z - from.z) * t,
      });
    }
  };
  const loopX = (cx: number, cy: number, cz: number, radius: number, steps: number) => {
    for (let i = 1; i <= steps; i += 1) {
      const angle = (i / steps) * Math.PI * 2;
      raw.push({
        x: cx + Math.sin(angle) * radius,
        y: cy - Math.cos(angle) * radius,
        z: cz,
      });
    }
  };
  const loopWest = (cx: number, cy: number, cz: number, radius: number, steps: number) => {
    for (let i = 1; i <= steps; i += 1) {
      const angle = (i / steps) * Math.PI * 2;
      raw.push({
        x: cx - Math.sin(angle) * radius,
        y: cy - Math.cos(angle) * radius,
        z: cz,
      });
    }
  };
  const loopSouth = (cx: number, cy: number, cz: number, radius: number, steps: number) => {
    for (let i = 1; i <= steps; i += 1) {
      const angle = (i / steps) * Math.PI * 2;
      raw.push({
        x: cx,
        y: cy - Math.cos(angle) * radius,
        z: cz - Math.sin(angle) * radius,
      });
    }
  };
  line(244, 1.5, 220, 6);
  line(244, 74, 244, 56);
  line(236, 78, 252, 5);
  line(214, 8, 272, 4);
  line(168, 8, 284, 4);
  line(186, 8, 284, 3);
  loopX(186, 17, 284, 8, 28);
  line(210, 8, 284, 3);
  line(210, 8, 258, 4);
  line(190, 8, 252, 3);
  line(168, 8, 252, 2);
  loopWest(168, 16, 252, 8, 24);
  line(174, 8, 236, 4);
  line(188, 8, 232, 3);
  line(188, 8, 224, 2);
  loopSouth(188, 15, 224, 7, 24);
  line(188, 6, 208, 3);
  line(244, 1.5, 208, 6);
  const first = raw[0]!;
  raw.push({ x: first.x, y: first.y, z: first.z });
  const up = new THREE.Vector3(0, 1, 0);
  const tangent = new THREE.Vector3();
  return raw.map((point, index) => {
    const prev = raw[Math.max(0, index - 1)]!;
    const next = raw[Math.min(raw.length - 1, index + 1)]!;
    tangent.set(next.x - prev.x, next.y - prev.y, next.z - prev.z);
    if (tangent.lengthSq() < 1e-8) tangent.set(0, 0, 1);
    tangent.normalize();
    up.addScaledVector(tangent, -up.dot(tangent));
    if (up.lengthSq() < 1e-6) {
      up.set(0, 1, 0);
      up.addScaledVector(tangent, -tangent.y);
    }
    if (up.lengthSq() < 1e-6) up.set(1, 0, 0);
    up.normalize();
    return { x: point.x, y: point.y, z: point.z, ux: up.x, uy: up.y, uz: up.z };
  });
}

function addCoaster(
  scene: THREE.Scene,
  cx: number,
  cz: number,
  rx: number,
  rz: number,
  hill: number,
  venue: string,
) {
  const tornado = venue === "fair-zoom";
  const path: { x: number; y: number; z: number; ux?: number; uy?: number; uz?: number }[] = [];
  if (tornado) {
    for (let i = 0; i <= 28; i += 1) {
      const angle = (i / 28) * Math.PI * 2;
      path.push({
        x: cx + Math.cos(angle) * rx,
        z: cz + Math.sin(angle) * rz,
        y: 1.1 + Math.max(0, Math.sin(angle)) * hill,
        ux: 0,
        uy: 1,
        uz: 0,
      });
    }
  } else {
    path.push(...bigCoasterPath());
  }
  const railColor = tornado ? 0x1aa3c7 : 0x7a4dff;
  const railMat = new THREE.MeshStandardMaterial({ color: railColor, emissive: railColor, emissiveIntensity: 0.35, roughness: 0.4 });
  const supportMat = new THREE.MeshStandardMaterial({ color: tornado ? 0xd5dee8 : 0xe6e1f6, roughness: 0.55 });
  const railForward = new THREE.Vector3();
  const railUp = new THREE.Vector3();
  const railRight = new THREE.Vector3();
  const railBasis = new THREE.Matrix4();
  for (let i = 0; i < path.length - 1; i += 1) {
    const from = path[i]!;
    const to = path[i + 1]!;
    railForward.set(to.x - from.x, to.y - from.y, to.z - from.z);
    const len = railForward.length();
    if (len < 0.35) continue;
    railForward.multiplyScalar(1 / len);
    railUp.set(from.ux ?? 0, from.uy ?? 1, from.uz ?? 0);
    railUp.addScaledVector(railForward, -railUp.dot(railForward));
    if (railUp.lengthSq() < 1e-6) railUp.set(0, 1, 0);
    railUp.normalize();
    railRight.crossVectors(railUp, railForward).normalize();
    railUp.crossVectors(railForward, railRight);
    railBasis.makeBasis(railRight, railUp, railForward);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, len), railMat);
    rail.quaternion.setFromRotationMatrix(railBasis);
    rail.position.set((from.x + to.x) / 2, (from.y + to.y) / 2, (from.z + to.z) / 2);
    scene.add(rail);
    if (from.y > 3 && (from.uy ?? 1) > 0.55 && i % 4 === 0) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, from.y, 0.35), supportMat);
      post.position.set(from.x, from.y / 2, from.z);
      scene.add(post);
    }
  }
  const count = 4;
  const cars: { mesh: THREE.Group; seat: CafeSeat; lag: number }[] = [];
  const start = path[0]!;
  const gap = tornado ? 0.042 : 3 / Math.max(1, path.length - 1);
  for (let i = 0; i < count; i += 1) {
    const mesh = tornado ? makeTornadoCar(i === 0) : makeCometCar(i === 0);
    scene.add(mesh);
    const seat: CafeSeat = {
      x: start.x,
      z: start.z,
      floor: 0,
      heading: 0,
      free: true,
      saved: true,
      y: 0.5,
      venue,
      door: { x: start.x, z: start.z },
      inside: { x: start.x, z: start.z },
    };
    cars.push({ mesh, seat, lag: i * gap });
  }
  for (let i = cars.length - 1; i >= 0; i -= 1) cafeSeats.push(cars[i]!.seat);
  fairCoasters.push({ path, cars, u: 0, going: false, latched: false });
  if (tornado) addSign(scene, "Spinning Tornado", cx, cz - rz - 4, "#b7f3ff");
  else addSign(scene, "Comet Zoom", 214, 202, "#d8c6ff");
}

function makeSwingChair(color: number) {
  const chair = new THREE.Group();
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.42, emissive: color, emissiveIntensity: 0.12 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xe7edf4, metalness: 0.45, roughness: 0.32 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.33, 0.22, 1.15), paint);
  seat.name = "cushion";
  seat.position.y = -1.61;
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.33, 1.2, 0.14), paint);
  back.position.set(0, -0.95, -0.5);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.59, 0.98), paint);
  sideL.position.set(-0.64, -1.15, 0.03);
  const sideR = sideL.clone();
  sideR.position.x = 0.64;
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.1, 0.1), metal);
  bar.position.set(0, -1.04, 0.46);
  const hookL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.6, 6), metal);
  hookL.position.set(-0.42, -0.81, -0.28);
  const hookR = hookL.clone();
  hookR.position.x = 0.42;
  chair.add(seat, back, sideL, sideR, bar, hookL, hookR);
  return chair;
}

function addSpinningChairs(scene: THREE.Scene, colliders: Collider[]) {
  const red = new THREE.MeshStandardMaterial({ color: 0xd1262f, roughness: 0.45, emissive: 0x6a1016, emissiveIntensity: 0.18 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xffd23a, roughness: 0.42, emissive: 0x8a6410, emissiveIntensity: 0.16 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.4 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(10.2, 10.5, 0.32, 32), red);
  base.position.set(CHAIR_X, 0.16, CHAIR_Z);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(9.3, 0.2, 8, 36), yellow);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(CHAIR_X, 0.4, CHAIR_Z);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 1.12, CHAIR_HUB, 14), white);
  pole.position.set(CHAIR_X, CHAIR_HUB / 2, CHAIR_Z);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.28, 0.4, 14), red);
  band.position.set(CHAIR_X, 3.4, CHAIR_Z);
  const bandTop = band.clone();
  bandTop.position.y = CHAIR_HUB - 0.9;
  scene.add(base, ring, pole, band, bandTop);
  colliders.push({ minX: CHAIR_X - 1, maxX: CHAIR_X + 1, minZ: CHAIR_Z - 1, maxZ: CHAIR_Z + 1, maxY: CHAIR_HUB });
  const rotor = new THREE.Group();
  rotor.position.set(CHAIR_X, CHAIR_HUB, CHAIR_Z);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(6.6, 2.6, 24), red);
  roof.position.y = 1.5;
  const brim = new THREE.Mesh(new THREE.TorusGeometry(6.05, 0.24, 8, 32), yellow);
  brim.rotation.x = Math.PI / 2;
  brim.position.y = 0.2;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), yellow);
  cap.position.y = 2.9;
  rotor.add(roof, brim, cap);
  const chainMat = new THREE.MeshStandardMaterial({ color: 0x2a3140, metalness: 0.65, roughness: 0.3 });
  const colors = [0xff4a4a, 0xffd23a, 0x3d7dff, 0x3ddc84, 0xff8a1e, 0xf48fb1];
  const count = 18;
  for (let i = 0; i < count; i += 1) {
    const pivot = new THREE.Group();
    const chain = new THREE.Group();
    chain.position.set(0, 0, CHAIR_RIM);
    const linkL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, CHAIR_CHAIN, 6), chainMat);
    linkL.position.set(-0.4, -CHAIR_CHAIN / 2, 0);
    const linkR = linkL.clone();
    linkR.position.x = 0.4;
    const seatMesh = makeSwingChair(colors[i % colors.length]!);
    seatMesh.position.y = -CHAIR_CHAIN;
    chain.add(linkL, linkR, seatMesh);
    pivot.add(chain);
    rotor.add(pivot);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 8, 8),
      new THREE.MeshStandardMaterial({ color: colors[i % colors.length]!, emissive: colors[i % colors.length]!, emissiveIntensity: 0.8 }),
    );
    bulb.position.set(0, 0.15, CHAIR_RIM);
    pivot.add(bulb);
    const seat: CafeSeat = {
      x: CHAIR_X,
      z: CHAIR_Z,
      floor: 0,
      heading: 0,
      free: true,
      saved: true,
      y: 1.8,
      venue: "fair-chair",
      door: { x: CHAIR_X, z: CHAIR_Z - 16.4 },
      inside: { x: CHAIR_X, z: CHAIR_Z },
    };
    cafeSeats.push(seat);
    swingChairs.push({ pivot, chain, seatMesh, seat });
  }
  scene.add(rotor);
  addSign(scene, "Spinning Chairs", CHAIR_X - 18, CHAIR_Z - 8, "#ffe08a");
}

export function chairExitSpot() {
  return { x: CHAIR_X, z: CHAIR_Z - 16.8, heading: Math.PI };
}

export function mountChairRider(seat: CafeSeat, mesh: THREE.Object3D) {
  const chair = swingChairs.find((item) => item.seat === seat);
  if (!chair) return;
  chair.seatMesh.add(mesh);
  mesh.position.set(0, -2.08, 0.1);
  mesh.rotation.set(0, 0, 0);
  if (mesh instanceof THREE.Group) poseSitting(mesh, true);
}

export function unmountChairRider(mesh: THREE.Object3D) {
  const chair = swingChairs.find((item) => item.seatMesh === mesh.parent);
  if (!chair) return;
  let node: THREE.Object3D = chair.seatMesh;
  while (node.parent && !(node.parent instanceof THREE.Scene)) node = node.parent;
  const scene = node.parent;
  if (!scene) return;
  scene.add(mesh);
  mesh.rotation.set(0, 0, 0);
}

function stepSwingChairs(dt: number) {
  const riding = swingChairs.some((chair) => !chair.seat.free);
  chairClock += dt;
  let target = CHAIR_FLY;
  let speed = 1.2;
  if (riding) {
    target = 1.16;
    speed = 1.75;
  } else {
    const cycle = chairClock % 24;
    if (cycle < 3.5) {
      const t = cycle / 3.5;
      target = CHAIR_HANG + (CHAIR_FLY - CHAIR_HANG) * t;
      speed = 0.45 + t * 0.8;
    } else if (cycle < 17) {
      target = CHAIR_FLY;
      speed = 1.25;
    } else if (cycle < 20.5) {
      const t = (cycle - 17) / 3.5;
      target = CHAIR_FLY + (CHAIR_HANG - CHAIR_FLY) * t;
      speed = 1.25 - t * 0.8;
    } else {
      target = CHAIR_HANG;
      speed = 0.4;
    }
  }
  chairSwing += (target - chairSwing) * Math.min(1, dt * 1.3);
  chairAngle += dt * speed;
  swingChairs.forEach((chair, index) => {
    const theta = chairAngle + (index * Math.PI * 2) / swingChairs.length;
    chair.pivot.rotation.y = theta;
    chair.chain.rotation.x = -chairSwing;
    chair.seatMesh.rotation.x = chairSwing;
    const cushion = chair.seatMesh.getObjectByName("cushion");
    cushion?.updateWorldMatrix(true, false);
    const e = cushion?.matrixWorld.elements ?? chair.seatMesh.matrixWorld.elements;
    chair.seat.x = e[12] ?? chair.seat.x;
    chair.seat.y = e[13] ?? chair.seat.y;
    chair.seat.z = e[14] ?? chair.seat.z;
    chair.seat.heading = theta;
  });
}

function addSpinner(scene: THREE.Scene) {
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.5, 3.2, 10),
    new THREE.MeshStandardMaterial({ color: 0xb07be0, emissive: 0x6a3d9a, emissiveIntensity: 0.35, roughness: 0.4 }),
  );
  pole.position.set(SPIN_X, 1.6, SPIN_Z);
  scene.add(pole);
  for (let i = 0; i < 3; i += 1) {
    const cup = new THREE.Group();
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 0.9, 0.7, 12),
      new THREE.MeshStandardMaterial({ color: [0xffe56a, 0x7af0ff, 0xff8a3d][i]!, roughness: 0.42 }),
    );
    bowl.position.y = 0.35;
    cup.add(bowl);
    scene.add(cup);
    const seat: CafeSeat = {
      x: SPIN_X,
      z: SPIN_Z,
      floor: 0,
      heading: 0,
      free: true,
      saved: true,
      y: 0.4,
      venue: "fair-spin",
      door: { x: SPIN_X, z: SPIN_Z },
      inside: { x: SPIN_X, z: SPIN_Z },
    };
    cafeSeats.push(seat);
    fairCups.push({ mesh: cup, seat });
  }
  addSign(scene, "Spin cups", SPIN_X - 12, SPIN_Z, "#e7d6ff");
}

type StallTarget = { mesh: THREE.Object3D; alive: boolean };
type StallDart = {
  mesh: THREE.Mesh;
  from: THREE.Vector3;
  to: THREE.Vector3;
  t: number;
  target: number;
  hit: boolean;
};

type FairGameId = "balloons" | "rings" | "cans" | "darts" | "bags" | "ducks";

type FairStall = {
  id: FairGameId;
  name: string;
  how: string;
  throwLine: string;
  emptyLine: string;
  x: number;
  z: number;
  worker: THREE.Group;
  bubble: THREE.Sprite;
  targets: StallTarget[];
  ammo: THREE.Object3D[];
  flying: StallDart | null;
  reset: number;
  seat: CafeSeat;
};

const fairGameStalls: FairStall[] = [];
const fairFoodTalk: { x: number; z: number; bubble: THREE.Sprite }[] = [];
const fairFoodLines: { mesh: THREE.Group; phase: number }[] = [];
const LINE_GAP = 0.95;
const LINE_START = 6;
const LINE_MAX = 8;
const LINE_YELL = "HEY! GET TO THE BACK OF THE LINE!";
let moveColliders: Collider[] = [];

type LinePerson = {
  mesh: THREE.Group;
  x: number;
  z: number;
  phase: number;
  slot: number;
  wait: number;
  fed: boolean;
};

type LineGuest = {
  mesh: THREE.Group;
  x: number;
  z: number;
  phase: number;
  mode: "aside" | "seat" | "eat" | "ride";
  seat: CafeSeat | null;
  left: number;
  path: { x: number; z: number }[];
  index: number;
  stuck: number;
};

type FoodQueue = {
  id: string;
  lineX: number;
  frontZ: number;
  color: number;
  people: LinePerson[];
  guests: LineGuest[];
  players: { who: 1 | 2; slot: number }[];
  scene: THREE.Scene;
  bubble: THREE.Sprite;
  yell: THREE.Sprite;
  yellLeft: number;
  joinIn: number;
  worker: THREE.Object3D | null;
};

const fairQueues: FoodQueue[] = [];

function lineSpot(queue: FoodQueue, slot: number) {
  return { x: queue.lineX, z: queue.frontZ - slot * LINE_GAP };
}

function lineMaxSlot(queue: FoodQueue) {
  let max = -1;
  for (const person of queue.people) max = Math.max(max, person.slot);
  for (const player of queue.players) max = Math.max(max, player.slot);
  return max;
}

function makeLinePerson(scene: THREE.Scene, shirt: number, hair: string, x: number, z: number, slot: number): LinePerson {
  const mesh = makePerson(shirt);
  setHair(mesh, hair);
  mesh.position.set(x, 0, z);
  mesh.rotation.y = 0;
  scene.add(mesh);
  return { mesh, x, z, phase: slot * 1.2, slot, wait: 0, fed: false };
}

function handFood(queue: FoodQueue, person: LinePerson) {
  if (person.fed) return;
  person.fed = true;
  const bite = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 8, 6),
    new THREE.MeshStandardMaterial({ color: queue.color, roughness: 0.5 }),
  );
  bite.position.set(0.22, 0.72, 0.16);
  bite.name = "fair-food";
  person.mesh.add(bite);
}

function openBiteSeat() {
  const open = cafeSeats.filter((seat) => seat.venue === "fairbites" && seat.free && !seat.saved);
  if (open.length === 0) return null;
  return open[Math.floor(Math.random() * open.length)] ?? null;
}

function ridePath(from: { x: number; z: number }) {
  const stops = [
    { x: 108, z: 188 },
    { x: 150, z: 176 },
    { x: 96, z: 174 },
    { x: 130, z: 168 },
  ];
  const first = stops[Math.floor(Math.random() * stops.length)] ?? stops[0]!;
  const second = stops[(stops.indexOf(first) + 1) % stops.length] ?? first;
  return [from, first, second];
}

function releaseLinePerson(queue: FoodQueue, person: LinePerson) {
  queue.people = queue.people.filter((item) => item !== person);
  for (const other of queue.people) {
    if (other.slot > person.slot) other.slot -= 1;
  }
  for (const player of queue.players) {
    if (player.slot > person.slot) player.slot -= 1;
  }
  const seat = openBiteSeat();
  if (seat) seat.free = false;
  const guest: LineGuest = {
    mesh: person.mesh,
    x: person.x,
    z: person.z,
    phase: person.phase,
    mode: "aside",
    seat,
    left: 0,
    path: seat ? [{ x: queue.lineX + 1.8, z: person.z }, { x: seat.x, z: seat.z }] : ridePath({ x: person.x, z: person.z }),
    index: 0,
    stuck: 0,
  };
  queue.guests.push(guest);
}

function slideGuest(guest: LineGuest, goal: { x: number; z: number }, dt: number, speed: number) {
  const dx = goal.x - guest.x;
  const dz = goal.z - guest.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.4) return true;
  const step = Math.min(dist, speed * dt);
  let nx = guest.x + (dx / dist) * step;
  let nz = guest.z + (dz / dist) * step;
  for (const box of moveColliders) {
    if ((box.minY ?? 0) > 1.2) continue;
    const cx = Math.max(box.minX, Math.min(nx, box.maxX));
    const cz = Math.max(box.minZ, Math.min(nz, box.maxZ));
    const ddx = nx - cx;
    const ddz = nz - cz;
    const hit = ddx * ddx + ddz * ddz;
    if (hit >= 0.2) continue;
    const len = Math.sqrt(hit) || 0.001;
    nx += (ddx / len) * (0.48 - len);
    nz += (ddz / len) * (0.48 - len);
  }
  guest.x = nx;
  guest.z = nz;
  guest.mesh.position.set(nx, Math.abs(Math.sin(performance.now() * 0.008 + guest.phase)) * 0.04, nz);
  guest.mesh.rotation.y = Math.atan2(dx, dz);
  const arm = guest.mesh.getObjectByName("arm");
  if (arm) arm.rotation.x = Math.sin(performance.now() * 0.008 + guest.phase) * 0.35;
  return false;
}

function stepFoodQueues(dt: number, near: { x: number; z: number }[]) {
  const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1, 0xff8a3d];
  const hairs = ["short", "bun", "long", "spiky", "curly", "ponytail"];
  for (const queue of fairQueues) {
    queue.yellLeft = Math.max(0, queue.yellLeft - dt);
    const close = near.some((person) => Math.hypot(person.x - queue.lineX, person.z - queue.frontZ) < 8);
    queue.bubble.visible = close && queue.yellLeft <= 0;
    queue.yell.visible = queue.yellLeft > 0;
    const serving = queue.people.find((person) => person.slot === 0);
    const arm = queue.worker?.getObjectByName("arm");
    const playerAtFront = queue.players.some((player) => player.slot === 0);
    const atCounter = !!serving && Math.hypot(serving.x - queue.lineX, serving.z - queue.frontZ) < 0.45;
    if (arm) arm.rotation.x = (atCounter && serving && serving.wait > 0.3) || playerAtFront ? -1.05 : 0;
    if (serving && atCounter && !playerAtFront) {
      serving.wait += dt;
      if (serving.wait > 1.4) handFood(queue, serving);
      if (serving.wait > 3.3) releaseLinePerson(queue, serving);
    }
    for (const person of queue.people) {
      const spot = lineSpot(queue, person.slot);
      const dx = spot.x - person.x;
      const dz = spot.z - person.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.08) {
        const step = Math.min(dist, 1.45 * dt);
        person.x += (dx / dist) * step;
        person.z += (dz / dist) * step;
        person.mesh.rotation.y = Math.atan2(dx, dz);
      } else {
        person.mesh.rotation.y = 0;
      }
      const bob = Math.abs(Math.sin(performance.now() * 0.004 + person.phase)) * 0.035;
      person.mesh.position.set(person.x, bob, person.z);
      const hand = person.mesh.getObjectByName("arm");
      if (hand && !person.fed) hand.rotation.x = Math.sin(performance.now() * 0.003 + person.phase) * 0.2;
    }
    queue.joinIn -= dt;
    if (queue.joinIn <= 0) {
      queue.joinIn = 4.5 + Math.random() * 3;
      const slot = lineMaxSlot(queue) + 1;
      if (slot < LINE_MAX) {
        const spot = lineSpot(queue, slot);
        const person = makeLinePerson(
          queue.scene,
          shirts[Math.floor(Math.random() * shirts.length)]!,
          hairs[Math.floor(Math.random() * hairs.length)]!,
          spot.x,
          spot.z - 0.6,
          slot,
        );
        queue.people.push(person);
      }
    }
    for (const guest of [...queue.guests]) {
      if (guest.mode === "eat") {
        guest.left -= dt;
        const eatArm = guest.mesh.getObjectByName("arm");
        if (eatArm) eatArm.rotation.x = -0.85;
        if (guest.left > 0) continue;
        poseSitting(guest.mesh, false);
        if (guest.seat) guest.seat.free = true;
        guest.mode = "ride";
        guest.path = ridePath({ x: guest.x, z: guest.z });
        guest.index = 0;
        guest.stuck = 0;
        const held = guest.mesh.getObjectByName("fair-food");
        if (held) guest.mesh.remove(held);
        continue;
      }
      const goal = guest.path[guest.index];
      if (!goal) {
        queue.guests = queue.guests.filter((item) => item !== guest);
        guest.mesh.parent?.remove(guest.mesh);
        continue;
      }
      if (!slideGuest(guest, goal, dt, guest.mode === "ride" ? 1.8 : 1.55)) {
        const left = Math.hypot(goal.x - guest.x, goal.z - guest.z);
        guest.stuck = left > 0.5 ? guest.stuck + dt : 0;
        if (guest.stuck < 2.4) continue;
        guest.x = goal.x;
        guest.z = goal.z;
        guest.mesh.position.set(goal.x, 0, goal.z);
        guest.stuck = 0;
      }
      guest.stuck = 0;
      guest.index += 1;
      if (guest.index < guest.path.length) continue;
      if (guest.seat && guest.mode !== "ride") {
        guest.mode = "eat";
        guest.left = 16 + Math.random() * 14;
        guest.x = guest.seat.x;
        guest.z = guest.seat.z;
        poseSitting(guest.mesh, true);
        guest.mesh.position.set(guest.seat.x, 0, guest.seat.z);
        guest.mesh.rotation.y = guest.seat.heading;
        continue;
      }
      queue.guests = queue.guests.filter((item) => item !== guest);
      guest.mesh.parent?.remove(guest.mesh);
    }
  }
}

function dropFoodPlayer(queue: FoodQueue, who: 1 | 2) {
  const mine = queue.players.find((player) => player.who === who);
  if (!mine) return;
  queue.players = queue.players.filter((player) => player.who !== who);
  for (const person of queue.people) if (person.slot > mine.slot) person.slot -= 1;
  for (const player of queue.players) if (player.slot > mine.slot) player.slot -= 1;
}

export function approachFoodLine(who: 1 | 2, x: number, z: number, active: boolean): { x: number; z: number; note?: string } | null {
  if (!active) {
    for (const queue of fairQueues) dropFoodPlayer(queue, who);
    return null;
  }
  for (const queue of fairQueues) {
    const mine = queue.players.find((player) => player.who === who);
    const front = lineSpot(queue, 0);
    const nearFront = Math.hypot(x - front.x, z - front.z) < 1.6;
    const last = lineMaxSlot(queue);
    const back = lineSpot(queue, Math.max(0, last));
    const inLine = Math.abs(x - queue.lineX) < 2.5 && z < front.z + 1 && z > front.z - LINE_MAX * LINE_GAP - 1.5;
    if (!mine) {
      if (last < 0 && nearFront) {
        for (const other of fairQueues) dropFoodPlayer(other, who);
        queue.players.push({ who, slot: 0 });
        const spot = lineSpot(queue, 0);
        return { x: spot.x, z: spot.z };
      }
      if (nearFront || (inLine && z > back.z + 0.55)) return sendFoodLineBack(queue, who);
      if (Math.hypot(x - back.x, z - back.z) < 1.8 && z <= back.z + 0.35) {
        for (const other of fairQueues) dropFoodPlayer(other, who);
        const slot = lineMaxSlot(queue) + 1;
        queue.players.push({ who, slot });
        const spot = lineSpot(queue, slot);
        return { x: spot.x, z: spot.z };
      }
      continue;
    }
    const spot = lineSpot(queue, mine.slot);
    if (mine.slot === 0 && z < spot.z - 0.08) {
      dropFoodPlayer(queue, who);
      continue;
    }
    if (mine.slot > 0 && z > spot.z + LINE_GAP * 0.72) return sendFoodLineBack(queue, who);
    return { x: spot.x, z: spot.z };
  }
  return null;
}

function sendFoodLineBack(queue: FoodQueue, who: 1 | 2) {
  for (const other of fairQueues) dropFoodPlayer(other, who);
  const slot = lineMaxSlot(queue) + 1;
  queue.players.push({ who, slot });
  queue.yellLeft = 2.6;
  const spot = lineSpot(queue, slot);
  return { x: spot.x, z: spot.z, note: LINE_YELL };
}

export function atFoodTurn(shopId: string, who: 1 | 2) {
  const queue = fairQueues.find((item) => item.id === shopId);
  if (!queue) return true;
  return queue.players.some((player) => player.who === who && player.slot === 0);
}
const fairPressables: THREE.Object3D[] = [];

export function fairStalls() {
  return fairGameStalls;
}

export function fairPressMeshes() {
  return fairPressables;
}

function makeFairMesh(id: FairGameId, role: "ammo" | "target" | "toss", tint: number) {
  const mat = new THREE.MeshStandardMaterial({
    color: tint,
    roughness: 0.42,
    emissive: role === "target" ? tint : 0x000000,
    emissiveIntensity: role === "target" ? 0.2 : 0,
  });
  if (id === "balloons") {
    if (role === "target") return new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), mat);
    const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, role === "toss" ? 0.7 : 0.9, 8), mat);
    needle.rotation.z = Math.PI / 2;
    return needle;
  }
  if (id === "rings") {
    if (role === "target") return new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.62, 8), mat);
    return new THREE.Mesh(new THREE.TorusGeometry(role === "toss" ? 0.2 : 0.28, role === "toss" ? 0.05 : 0.07, 8, 16), mat);
  }
  if (id === "cans") {
    if (role === "target") return new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.4, 10), mat);
    return new THREE.Mesh(new THREE.SphereGeometry(role === "toss" ? 0.16 : 0.2, 12, 10), mat);
  }
  if (id === "darts") {
    if (role === "target") return new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), mat);
    const dart = new THREE.Mesh(new THREE.ConeGeometry(0.08, role === "toss" ? 0.55 : 0.7, 8), mat);
    dart.rotation.z = Math.PI;
    return dart;
  }
  if (id === "bags") {
    if (role === "target") return new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.34, 10), mat);
    const bag = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), mat);
    bag.scale.set(1.25, 0.7, 0.9);
    return bag;
  }
  if (role === "target") return new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), mat);
  return new THREE.Mesh(new THREE.SphereGeometry(role === "toss" ? 0.14 : 0.18, 12, 10), mat);
}

const FAIR_GAME: Record<FairGameId, { how: string; throwLine: string; emptyLine: string }> = {
  balloons: { how: "Press a needle, then press a balloon.", throwLine: "You throw a needle!", emptyLine: "The needles are all used." },
  rings: { how: "Press a ring, then press a bottle.", throwLine: "You toss a ring!", emptyLine: "The rings are all used." },
  cans: { how: "Press a ball, then press a can.", throwLine: "You throw a ball!", emptyLine: "The balls are all used." },
  darts: { how: "Press a dart, then press a star.", throwLine: "You throw a dart!", emptyLine: "The darts are all used." },
  bags: { how: "Press a bean bag, then press a bucket.", throwLine: "You toss a bean bag!", emptyLine: "The bean bags are all used." },
  ducks: { how: "Press a ball, then press a duck.", throwLine: "You throw a ball!", emptyLine: "The balls are all used." },
};

export function pressFairItem(stallIndex: number, targetIndex: number | null) {
  const stall = fairGameStalls[stallIndex];
  if (!stall || stall.flying) return null;
  const alive = stall.targets.map((target, index) => (target.alive ? index : -1)).filter((index) => index >= 0);
  if (alive.length === 0) return "The prizes are being set back up.";
  const ammo = stall.ammo.find((item) => item.visible);
  if (!ammo) return stall.emptyLine;
  ammo.visible = false;
  const index = targetIndex !== null && alive.includes(targetIndex) ? targetIndex : alive[Math.floor(Math.random() * alive.length)]!;
  const target = stall.targets[index]!;
  const hit = Math.random() < 0.7;
  const dart = makeFairMesh(stall.id, "toss", stall.id === "rings" ? 0xffe56a : 0xf4f7fb);
  if (stall.id === "balloons") dart.rotation.x = Math.PI / 2;
  stall.flying = {
    mesh: dart,
    from: ammo.position.clone(),
    to: target.mesh.position.clone().add(new THREE.Vector3(hit ? 0 : 0.7, hit ? 0 : -0.4, 0.3)),
    t: 0,
    target: index,
    hit,
  };
  dart.position.copy(ammo.position);
  ammo.parent?.add(dart);
  if (stall.ammo.every((piece) => !piece.visible)) stall.reset = 5;
  return stall.throwLine;
}

export function throwStall(id: FairGameId) {
  const index = fairGameStalls.findIndex((item) => item.id === id);
  if (index < 0) return null;
  return pressFairItem(index, null);
}

function stepGameStalls(dt: number, near: { x: number; z: number }[]) {
  for (const stall of fairGameStalls) {
    const close = near.some((person) => Math.hypot(person.x - stall.worker.position.x, person.z - stall.worker.position.z) < 8);
    stall.bubble.visible = close;
    const arm = stall.worker.getObjectByName("arm");
    if (arm) arm.rotation.x = close ? Math.sin(performance.now() * 0.006) * 0.45 : 0;
    const dart = stall.flying;
    if (dart) {
      dart.t += dt / 0.45;
      const t = Math.min(1, dart.t);
      dart.mesh.position.lerpVectors(dart.from, dart.to, t);
      if (t >= 1) {
        if (dart.hit) {
          const target = stall.targets[dart.target];
          if (target) {
            target.alive = false;
            target.mesh.visible = false;
          }
        }
        dart.mesh.parent?.remove(dart.mesh);
        dart.mesh.geometry.dispose();
        const material = dart.mesh.material;
        if (material instanceof THREE.Material) material.dispose();
        stall.flying = null;
      }
    }
    if (stall.reset > 0 && !stall.flying) {
      stall.reset -= dt;
      if (stall.reset <= 0) {
        stall.reset = 0;
        for (const target of stall.targets) {
          target.alive = true;
          target.mesh.visible = true;
        }
        for (const piece of stall.ammo) piece.visible = true;
      }
    }
  }
}

function addGameBooth(
  scene: THREE.Scene,
  colliders: Collider[],
  x: number,
  z: number,
  id: FairGameId,
  color: number,
  name: string,
) {
  const wood = new THREE.MeshStandardMaterial({ color: 0xc4884a, roughness: 0.7 });
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: color, emissiveIntensity: 0.12 });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(8.4, 1.15, 1.6), wood);
  counter.position.set(x, 0.72, z);
  const front = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.9, 0.12), paint);
  front.position.set(x, 0.5, z + 0.8);
  const back = new THREE.Mesh(new THREE.BoxGeometry(8.4, 4.6, 0.14), paint);
  back.position.set(x, 2.45, z - 1.15);
  const awning = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.16, 3.6), paint);
  awning.position.set(x, 4.85, z + 0.15);
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.7, 0.16), wood);
  postL.position.set(x - 4.35, 2.35, z + 1.7);
  const postR = postL.clone();
  postR.position.x = x + 4.35;
  scene.add(counter, front, back, awning, postL, postR);
  colliders.push({ minX: x - 4.2, maxX: x + 4.2, minZ: z - 1.3, maxZ: z + 0.9 });
  const prizeColors = [0xff5a3c, 0xffe56a, 0x3dceff, 0x3ddc84, 0xb07be0, 0xff8a1e, 0xf48fb1, 0xfff3c4];
  for (const shelfY of [1.85, 2.85, 3.85]) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(8.1, 0.08, 0.85), wood);
    shelf.position.set(x, shelfY, z - 0.7);
    scene.add(shelf);
    for (let i = 0; i < 10; i += 1) {
      const tint = prizeColors[(i + Math.round(shelfY)) % prizeColors.length]!;
      const mat = new THREE.MeshStandardMaterial({ color: tint, roughness: 0.45, emissive: tint, emissiveIntensity: 0.12 });
      const kind = i % 4;
      const prize =
        kind === 0
          ? new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat)
          : kind === 1
            ? new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), mat)
            : kind === 2
              ? new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.38, 8), mat)
              : new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.05, 8, 12), mat);
      prize.position.set(x - 3.6 + i * 0.8, shelfY + 0.28, z - 0.7);
      scene.add(prize);
    }
  }
  const targets: StallTarget[] = [];
  const colors = [0xff5a3c, 0xffe56a, 0x3dceff, 0x3ddc84, 0xb07be0, 0xff8a1e, 0xf48fb1];
  for (let i = 0; i < 6; i += 1) {
    const mesh = makeFairMesh(id, "target", colors[i % colors.length]!);
    const high = id === "balloons" || id === "darts";
    mesh.position.set(x - 2.5 + i * 1, high ? (id === "balloons" ? 4.2 : 2.3) : 1.6, z - 0.15);
    mesh.userData.fairPress = { stall: fairGameStalls.length, role: "target", target: i };
    fairPressables.push(mesh);
    scene.add(mesh);
    targets.push({ mesh, alive: true });
  }
  const ammo: THREE.Object3D[] = [];
  for (let i = 0; i < 8; i += 1) {
    const piece = makeFairMesh(id, "ammo", id === "rings" ? 0xffe56a : 0xd5dbe3);
    piece.position.set(x - 2.6 + i * 0.72, 1.5, z + 0.35);
    piece.userData.fairPress = { stall: fairGameStalls.length, role: "ammo" };
    fairPressables.push(piece);
    scene.add(piece);
    ammo.push(piece);
  }
  const worker = makePerson(color);
  setHair(worker, "bun");
  worker.scale.setScalar(1.75);
  worker.position.set(x - 2.2, 0, z - 0.85);
  worker.rotation.y = 0;
  scene.add(worker);
  const stool = new THREE.Group();
  const cushion = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.08, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xfff3c4, roughness: 0.55 }),
  );
  cushion.position.y = 0.46;
  const leg = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.42, 0.1),
    wood,
  );
  leg.position.y = 0.21;
  stool.add(cushion, leg);
  stool.position.set(x, 0, z + 2.5);
  scene.add(stool);
  const seat: CafeSeat = {
    x,
    z: z + 2.5,
    floor: 0,
    heading: Math.PI,
    free: true,
    saved: true,
    venue: "fair-play",
    door: { x, z: z + 2.5 },
    inside: { x, z },
  };
  cafeSeats.push(seat);
  const bubble = stallBubble();
  bubble.position.set(0.05, 1.65, 0.48);
  bubble.scale.set(4.15, 1.18, 1);
  bubble.visible = false;
  bubble.renderOrder = 20;
  worker.add(bubble);
  const copy = FAIR_GAME[id];
  fairGameStalls.push({ id, name, how: copy.how, throwLine: copy.throwLine, emptyLine: copy.emptyLine, x, z, worker, bubble, targets, ammo, flying: null, reset: 0, seat });
  addSign(scene, name, x - 3.6, z + 3.4, "#d7f4ff");
}

function stallBubble(text = "Hi! Want to play this game?") {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 220;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#1c2430";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.roundRect(16, 12, 736, 140, 36);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(120, 150);
    ctx.lineTo(150, 200);
    ctx.lineTo(190, 150);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#1c2430";
    let size = 48;
    ctx.font = `900 ${size}px Nunito, Trebuchet MS, sans-serif`;
    while (size > 26 && ctx.measureText(text).width > 680) {
      size -= 2;
      ctx.font = `900 ${size}px Nunito, Trebuchet MS, sans-serif`;
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 384, 82);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false });
  const bubble = new THREE.Sprite(material);
  bubble.scale.set(7.4, 2.1, 1);
  return bubble;
}
