import * as THREE from "three";
import { Sounds } from "./audio";
import { approachCometLine, approachFoodLine, approachWheelLine, approachZoomLine, atFoodTurn, buildCity, claimPlayerCometSeat, claimPlayerWheelSeat, claimPlayerZoomSeat, cometExitSpot, cometRideOn, dressWalker, fairPressMeshes, fairStalls, FLOOR_H, lightSaysStop, makePerson, mountWheelRider, paintPoliceLights, paintSignals, mountCometRider, mountChairRider, passParkGate, playerInLine, poseSitting, pressFairItem, ranRedLight, setHair, stepFair, stepOutOfLine, takeCometExit, takeWheelExitCar, takeZoomExit, unmountChairRider, unmountCometRider, unmountWheelRider, wheelExitSpot, wheelPadSeat, wheelSeatIndex, zoomExitSpot, zoomRideOn, chairExitSpot, type CafeSeat, type TrafficCar } from "./city";
import { itemsForStall, shopBlurb } from "./shops";
import { describe, makeOrder, offerText, payout, type Order } from "./jobs";
import type { DriveInput, HudState, JobKind, SavedOrder, SavedPlay, SavedSeat } from "./types";
import { MODE_LABEL } from "./types";
import { gogo } from "./money";
import { createVehicle, GARAGE_CARS, placeVehicle, stepVehicle, tuneVehicle, type Vehicle } from "./vehicle";

const SHIRTS = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1];
const ARRIVE = 6.4;
const SLOW = 8;

export class DeliveryGame {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(60, 1, 0.1, 700);
  private readonly camera2 = new THREE.PerspectiveCamera(60, 1, 0.1, 700);
  private readonly clock = new THREE.Clock();
  private readonly sounds = new Sounds();
  private readonly vehicle: Vehicle;
  private readonly buddy: Vehicle;
  private readonly person: THREE.Group;
  private readonly ring: THREE.Mesh;
  private readonly beam: THREE.Mesh;
  private readonly ringMat: THREE.MeshStandardMaterial;
  private readonly beamMat: THREE.MeshBasicMaterial;
  private readonly counterMark: THREE.Group;
  private readonly counterPole: THREE.Mesh;
  private readonly counterHead: THREE.Mesh;
  private readonly counterPad: THREE.Mesh;
  private readonly counterLabel: THREE.Sprite;
  private readonly counterLabelMat: THREE.SpriteMaterial;
  private arrowStallId = "";
  private readonly mapCtx: CanvasRenderingContext2D | null;
  private readonly mapCtx2: CanvasRenderingContext2D | null;
  private fullCtx2: CanvasRenderingContext2D | null = null;
  private readonly city: ReturnType<typeof buildCity>;
  private readonly kind: JobKind;
  private readonly input: DriveInput;
  private readonly input2: DriveInput;
  private readonly twoPlayer: boolean;
  private readonly onHud: (hud: HudState) => void;
  private readonly onWallet: (money: number, trips: number) => void;
  private readonly onCars: (owned: string[], driving: string) => void;
  private readonly onLook: (shirt: number, accessory: string, hair: string) => void;
  private readonly onBag: (items: { id: string; name: string; count: number }[]) => void;
  private readonly bag = new Map<string, { id: string; name: string; count: number }>();
  private readonly owned = new Set<string>();
  private drivingId = "";
  private shirt: number;
  private hair: string;
  private readonly worn: Set<string>;
  private garageNoted = false;
  private garageDoorNoted = false;
  private clerkGreeted = false;
  private counterGreeted = false;
  private shopGreeted = "";
  private shopPaid = "";
  private ordersOff = false;
  private order: Order;
  private order2: Order;
  private money: number;
  private trips: number;
  private money2: number;
  private trips2: number;
  private banner = "";
  private bannerTime = 0;
  private banner2 = "";
  private bannerTime2 = 0;
  private time = 0;
  private raf = 0;
  private stopped = false;
  private mapPaused = false;
  private fullCtx: CanvasRenderingContext2D | null = null;
  private lastPaved = true;
  private lastPaved2 = true;
  private hold1 = false;
  private hold2 = false;
  private waitLeft = 4.5;
  private cameraReady = false;
  private onFoot = false;
  private walkerX = 0;
  private walkerZ = 0;
  private walkerHeading = 0;
  private walkerFloor = 0;
  private sitting: CafeSeat | null = null;
  private readonly dinerGap = new Map<string, number>();
  private enjoyLeft = 0;
  private hornWait = 0;
  private hornAlert = 0;
  private fairTicket = false;
  private fairTicket2 = false;
  private sitWait = 0;
  private stairWait = 0;
  private pickupNoted = false;
  private dropoffNoted = false;
  private pickupNoted2 = false;
  private dropoffNoted2 = false;
  private ordersOff2 = false;
  private waitLeft2 = 11;
  private lastSpots: string[] = [];
  private lastSpots2: string[] = [];
  private pull: { who: 1 | 2; car: TrafficCar; caught: boolean; timer: number; fined: boolean } | null = null;
  private fineWait1 = 0;
  private fineWait2 = 0;
  private roadPrev1 = { x: -26, z: -26 };
  private roadPrev2 = { x: -16, z: -26 };
  private yellWait1 = 0;
  private yellWait2 = 0;
  private tumbles: {
    mesh: THREE.Group;
    heading: number;
    x: number;
    z: number;
    feet: number;
    left: number;
    bubble: THREE.Sprite;
  }[] = [];
  private mallNoted = false;
  private leftTheStart = false;
  private resumeGrace = 0;
  private readonly walker: THREE.Group;
  private readonly look = new THREE.Vector3();
  private readonly desired = new THREE.Vector3();
  private lookYaw = 0;
  private lookPitch = 0.42;
  private lookYaw2 = 0;
  private lookPitch2 = 0.42;
  private lookSide = 1;
  private lookPress = { x: 0, y: 0 };
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private cameraReady2 = false;
  private readonly desired2 = new THREE.Vector3();
  private readonly look2 = new THREE.Vector3();
  private lookDrag: { x: number; y: number } | null = null;
  private buddyOnFoot = false;
  private buddyX = 0;
  private buddyZ = 0;
  private buddyHeading = 0;
  private buddyFloor = 0;
  private readonly buddyWalker: THREE.Group;
  private readonly ring2: THREE.Mesh;
  private readonly beam2: THREE.Mesh;
  private readonly ringMat2: THREE.MeshStandardMaterial;
  private readonly beamMat2: THREE.MeshBasicMaterial;
  private readonly onWallet2: (money: number, trips: number) => void;
  private hornWait2 = 0;
  private hornAlert2 = 0;

  constructor(
    view: HTMLCanvasElement,
    map: HTMLCanvasElement,
    kind: JobKind,
    money: number,
    trips: number,
    ownedCars: string[],
    drivingCar: string,
    players: 1 | 2,
    input: DriveInput,
    input2: DriveInput,
    onHud: (hud: HudState) => void,
    onWallet: (money: number, trips: number) => void,
    onCars: (owned: string[], driving: string) => void,
    shirt: number,
    accessory: string,
    hair: string,
    onLook: (shirt: number, accessory: string, hair: string) => void,
    bag: { id: string; name: string; count: number }[],
    onBag: (items: { id: string; name: string; count: number }[]) => void,
    money2 = 0,
    trips2 = 0,
    onWallet2: (money: number, trips: number) => void = () => undefined,
    map2: HTMLCanvasElement | null = null,
    resume: SavedPlay | null = null,
  ) {
    this.kind = kind;
    this.input = input;
    this.input2 = input2;
    this.twoPlayer = players === 2;
    this.camera.layers.enable(1);
    this.camera2.layers.enable(2);
    this.onHud = onHud;
    this.onWallet = onWallet;
    this.onCars = onCars;
    this.onLook = onLook;
    this.onBag = onBag;
    for (const item of bag) {
      if (item.count > 0) this.bag.set(item.id, { ...item });
    }
    this.shirt = shirt;
    this.hair = hair;
    this.worn = new Set(
      accessory
        .split(",")
        .map((piece) => piece.trim())
        .filter((piece) => piece.length > 0 && piece !== "none"),
    );
    this.money = money;
    this.trips = trips;
    this.money2 = money2;
    this.trips2 = trips2;
    this.onWallet2 = onWallet2;
    for (const id of ownedCars) this.owned.add(id);
    this.drivingId = drivingCar;
    this.trips = trips;
    this.renderer = new THREE.WebGLRenderer({ canvas: view, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.city = buildCity(this.scene, this.twoPlayer);
    this.scene.traverse((obj) => {
      const light = obj as THREE.Light;
      if (!light.isLight) return;
      light.layers.enable(1);
      light.layers.enable(2);
    });
    this.sharpenTextures();
    this.addReflections();
    this.vehicle = createVehicle(kind);
    const ownedModel = GARAGE_CARS.find((car) => car.id === drivingCar && this.owned.has(car.id));
    if (ownedModel) tuneVehicle(this.vehicle, ownedModel.extra, ownedModel.color, ownedModel.stars, ownedModel.galaxy);
    this.scene.add(this.vehicle.root);
    this.buddy = createVehicle(kind);
    tuneVehicle(this.buddy, 0, 0xff4fa3, 1, false);
    placeVehicle(this.buddy, -16, -26);
    if (this.twoPlayer) {
      this.scene.add(this.buddy.root);
      this.tagCar(this.vehicle, "1", "#ffe56a");
      this.tagCar(this.buddy, "2", "#ffd0f0");
    }
    this.person = makePerson(SHIRTS[0]!);
    this.scene.add(this.person);
    this.walker = makePerson(shirt);
    dressWalker(this.walker, shirt, [...this.worn]);
    setHair(this.walker, this.hair);
    this.walker.visible = false;
    this.scene.add(this.walker);
    this.buddyWalker = makePerson(0xff4fa3);
    setHair(this.buddyWalker, "spiky");
    this.buddyWalker.visible = false;
    this.scene.add(this.buddyWalker);
    this.ringMat = new THREE.MeshStandardMaterial({
      color: 0x3ddc84,
      emissive: 0x3ddc84,
      emissiveIntensity: 0.7,
      roughness: 0.4,
    });
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.16, 8, 40), this.ringMat);
    this.ring.rotation.x = Math.PI / 2;
    this.beamMat = new THREE.MeshBasicMaterial({
      color: 0x7dffa8,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 16, 10), this.beamMat);
    const arrowGlow = new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0.92, depthWrite: false });
    this.counterPole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1, 10), arrowGlow);
    this.counterHead = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.2, 14), new THREE.MeshBasicMaterial({ color: 0xffb000 }));
    this.counterHead.rotation.x = Math.PI;
    this.counterPad = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.09, 8, 24), arrowGlow);
    this.counterPad.rotation.x = Math.PI / 2;
    this.counterLabelMat = new THREE.SpriteMaterial({ transparent: true, depthWrite: false });
    this.counterLabel = new THREE.Sprite(this.counterLabelMat);
    this.counterLabel.scale.set(3.6, 1.3, 1);
    this.counterMark = new THREE.Group();
    this.counterMark.add(this.counterPole, this.counterHead, this.counterPad, this.counterLabel);
    this.counterMark.visible = false;
    this.scene.add(this.ring, this.beam, this.counterMark);
    this.ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xff4fa3,
      emissive: 0xff4fa3,
      emissiveIntensity: 0.7,
      roughness: 0.4,
    });
    this.ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.16, 8, 40), this.ringMat2);
    this.ring2.rotation.x = Math.PI / 2;
    this.beamMat2 = new THREE.MeshBasicMaterial({
      color: 0xff8ac4,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    this.beam2 = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 16, 10), this.beamMat2);
    this.ring2.visible = false;
    this.beam2.visible = false;
    this.scene.add(this.ring2, this.beam2);
    this.order = makeOrder(kind, this.city.spots, { x: this.vehicle.x, z: this.vehicle.z });
    this.order.phase = "waiting";
    this.order2 = makeOrder(kind, this.city.spots, { x: -16, z: -26 });
    this.order2.phase = "waiting";
    this.banner = "Your phone will ring when someone needs a delivery.";
    this.bannerTime = 3;
    if (this.twoPlayer) {
      this.banner2 = "Player 2, your phone rings later with a different order.";
      this.bannerTime2 = 3.4;
    }
    this.mapCtx = map.getContext("2d");
    this.mapCtx2 = map2?.getContext("2d") ?? null;
    this.sounds.unlock();
    this.resize();
    const viewEl = this.renderer.domElement;
    viewEl.addEventListener("pointerdown", this.onLookDown);
    viewEl.addEventListener("pointermove", this.onLookMove);
    viewEl.addEventListener("pointerup", this.onLookUp);
    viewEl.addEventListener("pointercancel", this.onLookUp);
    viewEl.addEventListener("contextmenu", this.blockMenu);
    window.addEventListener("resize", this.resize);
    window.visualViewport?.addEventListener("resize", this.resize);
    window.addEventListener("orientationchange", this.resize);
    if (resume?.kind === this.kind) this.applySaved(resume);
    this.raf = requestAnimationFrame(this.frame);
  }

  resize = () => {
    const view = window.visualViewport;
    const width = Math.max(1, Math.round(view?.width ?? window.innerWidth));
    const height = Math.max(1, Math.round(view?.height ?? window.innerHeight));
    const phone = window.matchMedia("(max-width: 900px), (pointer: coarse)").matches;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, phone ? 1.75 : 2.5));
    const half = this.twoPlayer ? Math.max(1, width / 2) : width;
    this.camera.aspect = half / height;
    this.camera.updateProjectionMatrix();
    this.camera2.aspect = half / height;
    this.camera2.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
  };

  private sharpenTextures() {
    const max = this.renderer.capabilities.getMaxAnisotropy();
    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const material of materials) {
        if (!("map" in material) || !(material.map instanceof THREE.Texture)) continue;
        material.map.anisotropy = max;
      }
    });
  }

  private addReflections() {
    const sky = new THREE.Scene();
    const backdrop = new THREE.Mesh(
      new THREE.SphereGeometry(12, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x9fd4fb, side: THREE.BackSide }),
    );
    sky.add(backdrop);
    sky.add(new THREE.HemisphereLight(0xd7ecff, 0x6d8f48, 1.2));
    const sun = new THREE.DirectionalLight(0xfff6df, 2.4);
    sun.position.set(4, 8, 2);
    sky.add(sun);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(sky, 0.04).texture;
    pmrem.dispose();
  }

  private aimSun() {
    const sun = this.city.sun;
    const x = this.onFoot ? this.walkerX : this.vehicle.x;
    const z = this.onFoot ? this.walkerZ : this.vehicle.z;
    sun.position.set(x + 42, 78, z + 24);
    sun.target.position.set(x, 0, z);
  }

  setMuted(muted: boolean) {
    this.sounds.setMuted(muted);
  }

  setMapPaused(paused: boolean) {
    this.hold1 = paused;
    this.mapPaused = paused && !this.twoPlayer;
  }

  setMapHold(who: 1 | 2, held: boolean) {
    if (who === 2) this.hold2 = held;
    else this.setMapPaused(held);
  }

  setFullMap(canvas: HTMLCanvasElement | null, who: 1 | 2 = 1) {
    const ctx = canvas?.getContext("2d") ?? null;
    if (who === 2) this.fullCtx2 = ctx;
    else this.fullCtx = ctx;
  }

  unstuckBuddy() {
    if (!this.twoPlayer) return;
    if (this.buddyOnFoot) {
      this.buddyFloor = 0;
      this.buddyX = nearest(this.city.roads, this.buddyX);
      this.buddyZ = nearest(this.city.roads, this.buddyZ);
      this.syncBuddy(0);
      this.refreshRoofs();
    } else {
      const roads = this.city.roads;
      placeVehicle(this.buddy, nearest(roads, this.buddy.x), nearest(roads, this.buddy.z));
      this.markRoad(2);
    }
    this.banner2 = "Player 2 is back on the road.";
    this.bannerTime2 = 1.6;
  }

  unstuck() {
    this.clearSeat();
    if (this.onFoot) {
      this.walkerX = nearest(this.city.roads, this.walkerX);
      this.walkerZ = nearest(this.city.roads, this.walkerZ);
      this.syncWalker(0);
      this.showRoofs();
      return;
    }
    const roads = this.city.roads;
    const x = nearest(roads, this.vehicle.x);
    const z = nearest(roads, this.vehicle.z);
    placeVehicle(this.vehicle, x, z);
    this.markRoad(1);
  }

  goHome() {
    this.clearSeat();
    this.onFoot = false;
    this.walker.visible = false;
    this.showRoofs();
    placeVehicle(this.vehicle, this.city.home.x, this.city.home.z);
    this.markRoad(1);
    this.vehicle.heading = -Math.PI / 2;
    this.vehicle.root.rotation.y = -Math.PI / 2;
    this.banner = this.twoPlayer ? "You are at House 1. Press G to walk inside." : "You are home. Press Get out to walk inside.";
    this.bannerTime = 2.4;
  }

  toggleSeat() {
    if (this.leaveLine(1)) return;
    if (this.onFoot) this.getInCar();
    else this.getOut();
  }

  leaveLine(who: 1 | 2) {
    const spot = stepOutOfLine(who);
    if (!spot) return false;
    if (who === 1) {
      this.walkerX = spot.x;
      this.walkerZ = spot.z;
      this.walkerHeading = spot.heading;
      this.syncWalker(0);
      this.banner = "You step out of the line.";
      this.bannerTime = 1.6;
    } else {
      this.buddyX = spot.x;
      this.buddyZ = spot.z;
      this.buddyHeading = spot.heading;
      this.syncBuddy(0);
      this.banner2 = "You step out of the line.";
      this.bannerTime2 = 1.6;
    }
    return true;
  }

  returnToCar() {
    if (!this.onFoot) return;
    this.clearSeat();
    this.onFoot = false;
    this.walkerFloor = 0;
    this.walker.visible = false;
    this.showRoofs();
    this.banner = "Back in the car.";
    this.bannerTime = 1.4;
  }

  buddyGoHome() {
    if (!this.twoPlayer) return;
    this.buddyOnFoot = false;
    this.buddyWalker.visible = false;
    placeVehicle(this.buddy, this.city.home2.x, this.city.home2.z);
    this.markRoad(2);
    this.buddy.heading = Math.PI;
    this.buddy.root.rotation.y = Math.PI;
    this.banner2 = "Player 2 is at House 2.";
    this.bannerTime2 = 2.2;
    this.refreshRoofs();
  }

  buddyGetOut() {
    if (!this.twoPlayer) return;
    if (this.buddyOnFoot) {
      this.leaveLine(2);
      return;
    }
    if (Math.abs(this.buddy.speed) > 3) return;
    this.buddyFloor = 0;
    const heading = this.buddy.heading;
    const sides = [
      [Math.sin(heading), Math.cos(heading)],
      [-Math.cos(heading), Math.sin(heading)],
      [Math.cos(heading), -Math.sin(heading)],
      [-Math.sin(heading), -Math.cos(heading)],
    ];
    let placed = false;
    for (const [ox, oz] of sides) {
      const x = this.buddy.x + ox * 2.4;
      const z = this.buddy.z + oz * 2.4;
      if (!this.crowdBlocked(x, z, 0)) {
        this.buddyX = x;
        this.buddyZ = z;
        placed = true;
        break;
      }
    }
    if (!placed) {
      this.buddyX = this.buddy.x - Math.sin(heading) * 2.4;
      this.buddyZ = this.buddy.z - Math.cos(heading) * 2.4;
    }
    this.buddyHeading = heading;
    this.buddy.speed = 0;
    this.buddyOnFoot = true;
    this.buddyWalker.visible = true;
    this.syncBuddy(0);
    this.banner2 = "Player 2 is out of the car.";
    this.bannerTime2 = 2;
    this.refreshRoofs();
  }

  buddyGetIn() {
    if (!this.twoPlayer || !this.buddyOnFoot) return;
    if (Math.hypot(this.buddyX - this.buddy.x, this.buddyZ - this.buddy.z) > 4.2) return;
    this.buddyOnFoot = false;
    this.buddyWalker.visible = false;
    this.banner2 = "Player 2 is back in the car.";
    this.bannerTime2 = 1.4;
    this.refreshRoofs();
  }

  buddyReturn() {
    if (!this.twoPlayer || !this.buddyOnFoot) return;
    this.buddyOnFoot = false;
    this.buddyFloor = 0;
    this.buddyWalker.visible = false;
    this.banner2 = "Player 2 is back in the car.";
    this.bannerTime2 = 1.4;
    this.refreshRoofs();
  }

  buyCar(id: string) {
    const car = GARAGE_CARS.find((item) => item.id === id);
    if (!car) return;
    const bought = !this.owned.has(car.id);
    if (bought) {
      if (this.money < car.price) return;
      this.money -= car.price;
      this.owned.add(car.id);
      this.onWallet(this.money, this.trips);
    }
    this.drivingId = car.id;
    tuneVehicle(this.vehicle, car.extra, car.color, car.stars, car.galaxy);
    this.onCars([...this.owned], this.drivingId);
    this.banner = bought ? `${car.name} is yours. It is faster!` : `You are driving the ${car.name}.`;
    this.bannerTime = 2.4;
  }

  private buyParkTicket() {
    const who = this.ticketWho();
    if (!who) return;
    const owned = who === 1 ? this.fairTicket : this.fairTicket2;
    const wallet = who === 1 ? this.money : this.money2;
    const say = (line: string) => {
      if (who === 1) {
        this.banner = line;
        this.bannerTime = 2.2;
      } else {
        this.banner2 = line;
        this.bannerTime2 = 2.2;
      }
    };
    if (owned) {
      say("You already have a ticket. Walk through into the park.");
      return;
    }
    if (wallet < 5) {
      say("You need 5 GoGoBucks for a ticket.");
      return;
    }
    if (who === 1) {
      this.money -= 5;
      this.fairTicket = true;
      this.onWallet(this.money, this.trips);
    } else {
      this.money2 -= 5;
      this.fairTicket2 = true;
      this.onWallet2(this.money2, this.trips2);
    }
    this.sounds.cash();
    say("You bought a ticket. Walk through into the park.");
  }

  private ticketShop() {
    return this.city.shops.find((shop) => shop.id === "pickup-fair") ?? null;
  }

  private atSpot(shop: { counter: { x: number; z: number }; floor: number }, x: number, z: number, floor: number) {
    return floor === shop.floor && Math.hypot(x - shop.counter.x, z - shop.counter.z) < 2.5;
  }

  private ticketWho(): 1 | 2 | 0 {
    const shop = this.ticketShop();
    if (!shop) return 0;
    if (this.onFoot && this.atSpot(shop, this.walkerX, this.walkerZ, this.walkerFloor)) return 1;
    if (this.twoPlayer && this.buddyOnFoot && this.atSpot(shop, this.buddyX, this.buddyZ, this.buddyFloor)) return 2;
    return 0;
  }

  private snapParkGate(who: 1 | 2, x0: number, z0: number) {
    const foot = who === 1 ? this.onFoot : this.buddyOnFoot;
    const x = foot ? (who === 1 ? this.walkerX : this.buddyX) : who === 1 ? this.vehicle.x : this.buddy.x;
    const z = foot ? (who === 1 ? this.walkerZ : this.buddyZ) : who === 1 ? this.vehicle.z : this.buddy.z;
    const stop = passParkGate(x0, z0, x, z, who === 1 ? this.fairTicket : this.fairTicket2);
    if (!stop) return;
    if (foot) {
      if (who === 1) {
        this.walkerX = stop.x;
        this.walkerZ = stop.z;
        this.syncWalker(0);
      } else {
        this.buddyX = stop.x;
        this.buddyZ = stop.z;
        this.syncBuddy(0);
      }
    } else {
      const car = who === 1 ? this.vehicle : this.buddy;
      car.x = stop.x;
      car.z = stop.z;
      car.speed = 0;
      car.root.position.set(stop.x, car.root.position.y, stop.z);
    }
    if (who === 1) {
      if (this.banner !== stop.note) {
        this.banner = stop.note;
        this.bannerTime = 1.6;
      }
    } else if (this.banner2 !== stop.note) {
      this.banner2 = stop.note;
      this.bannerTime2 = 1.6;
    }
  }

  buyShopItem(shopId: string, itemId: string) {
    const shop = this.city.shops.find((item) => item.id === shopId);
    const item = shop ? itemsForStall(shop.id, shop.kind).find((good) => good.id === itemId) : undefined;
    if (!shop || !item) return;
    if (item.id === "ticket") {
      this.buyParkTicket();
      return;
    }
    if (!this.atShop(shop)) return;
    if (shop.kind === "hair") {
      if (this.hair === item.id) return;
      if (this.money < item.price) {
        this.banner = "You need a little more GoGoBucks.";
        this.bannerTime = 2;
        return;
      }
      this.money -= item.price;
      this.onWallet(this.money, this.trips);
      this.sounds.cash();
      this.hair = item.id;
      this.applyLook();
      this.banner = `Your hair is now ${item.name}.`;
      this.bannerTime = 2.6;
      return;
    }
    const extra = this.extraId(shop.kind, item);
    if (item.id === "none") {
      if (this.worn.size === 0) return;
      this.worn.clear();
      this.applyLook();
      this.banner = "You took the extras off.";
      this.bannerTime = 2;
      return;
    }
    if (extra && this.worn.has(extra)) {
      this.worn.delete(extra);
      this.applyLook();
      this.banner = `You took off the ${item.name}.`;
      this.bannerTime = 2;
      return;
    }
    if (!extra && item.color === this.shirt) return;
    if (this.money < item.price) {
      this.banner = "You need a little more GoGoBucks.";
      this.bannerTime = 2;
      return;
    }
    this.money -= item.price;
    this.onWallet(this.money, this.trips);
    this.sounds.cash();
    if (extra) {
      this.worn.add(extra);
      this.banner = `You put on the ${item.name}. You can wear more than one.`;
    } else if (item.color !== undefined) {
      this.shirt = item.color;
      this.banner = `You put on the ${item.name}.`;
    } else if (shop.kind === "food") {
      const key = `${shop.id}:${item.id}`;
      const saved = this.bag.get(key) ?? { id: key, name: item.name, count: 0 };
      saved.count += 1;
      this.bag.set(key, saved);
      this.onBag(this.bagList());
      this.banner = `${item.name} is in your bag. Sit at a table to eat it.`;
    } else {
      this.banner = `You got the ${item.name}.`;
    }
    this.applyLook();
    this.bannerTime = 2.6;
  }

  eatFood(id: string) {
    const item = this.bag.get(id);
    if (!item || item.count <= 0) return;
    item.count -= 1;
    if (item.count <= 0) this.bag.delete(id);
    this.onBag(this.bagList());
    this.sounds.pickup();
    if (this.sitting && !this.onAJob()) {
      this.enjoyLeft = 2.4;
      this.banner = `You sit and enjoy the ${item.name}.`;
    } else {
      this.banner = `You eat the ${item.name}. Yum!`;
    }
    this.bannerTime = 2.2;
  }

  private bagList() {
    return [...this.bag.values()];
  }

  private extraId(kind: string, item: { id: string; wear?: string }) {
    if (item.wear) return item.wear;
    if (kind === "accessory" && item.id !== "none") return item.id;
    return "";
  }

  private applyLook() {
    dressWalker(this.walker, this.shirt, [...this.worn]);
    setHair(this.walker, this.hair);
    this.onLook(this.shirt, [...this.worn].join(","), this.hair);
  }

  toggleOrders() {
    this.ordersOff = !this.ordersOff;
    if (this.ordersOff) {
      if (this.order.phase === "offer") this.order.phase = "waiting";
      this.banner = "Orders are off. Turn them on when you want calls again.";
    } else if (this.order.phase === "waiting" || this.order.phase === "celebrate") {
      this.waitLeft = 4.5;
      this.banner = "Orders are on. A call will come soon.";
    } else {
      this.banner = "Orders are on.";
    }
    this.bannerTime = 2.4;
  }

  honk() {
    if (this.hornWait > 0 || this.mapPaused || this.hold1) return;
    this.hornWait = 0.8;
    this.hornAlert = 1.4;
    this.sounds.horn();
  }

  honkBuddy() {
    if (!this.twoPlayer || this.hornWait2 > 0 || this.hold2) return;
    this.hornWait2 = 0.8;
    this.hornAlert2 = 1.4;
    this.sounds.horn();
  }

  acceptOrder() {
    if (this.order.phase !== "offer") return;
    this.order.phase = "to-pickup";
    this.banner = "Order accepted. Follow the line on your map.";
    this.bannerTime = 2;
  }

  acceptBuddyOrder() {
    if (!this.twoPlayer || this.order2.phase !== "offer") return;
    this.order2.phase = "to-pickup";
    this.banner2 = "Player 2 accepted. Follow the line on your map.";
    this.bannerTime2 = 2;
  }

  toggleBuddyOrders() {
    if (!this.twoPlayer) return;
    this.ordersOff2 = !this.ordersOff2;
    if (this.ordersOff2) {
      if (this.order2.phase === "offer") this.order2.phase = "waiting";
      this.banner2 = "Player 2 turned orders off.";
    } else if (this.order2.phase === "waiting" || this.order2.phase === "celebrate") {
      this.waitLeft2 = 5;
      this.banner2 = "Player 2 turned orders on. A different call will come soon.";
    } else {
      this.banner2 = "Player 2 turned orders on.";
    }
    this.bannerTime2 = 2.2;
  }

  capture(): SavedPlay {
    return {
      v: 1,
      kind: this.kind,
      players: this.twoPlayer ? 2 : 1,
      ordersOff: this.ordersOff,
      ordersOff2: this.ordersOff2,
      fairTicket: this.fairTicket,
      fairTicket2: this.fairTicket2,
      onFoot: this.onFoot || this.sitting !== null,
      walkerX: this.walkerX,
      walkerZ: this.walkerZ,
      walkerHeading: this.walkerHeading,
      walkerFloor: this.walkerFloor,
      carX: this.vehicle.x,
      carZ: this.vehicle.z,
      carHeading: this.vehicle.heading,
      buddyOnFoot: this.buddyOnFoot,
      buddyX: this.buddyX,
      buddyZ: this.buddyZ,
      buddyHeading: this.buddyHeading,
      buddyFloor: this.buddyFloor,
      buddyCarX: this.buddy.x,
      buddyCarZ: this.buddy.z,
      buddyCarHeading: this.buddy.heading,
      seat: this.sitting
        ? { venue: this.sitting.venue, x: this.sitting.x, z: this.sitting.z, floor: this.sitting.floor }
        : null,
      order: this.packOrder(this.order),
      order2: this.twoPlayer ? this.packOrder(this.order2) : null,
    };
  }

  dispose() {
    if (this.stopped) return;
    this.stopped = true;
    cancelAnimationFrame(this.raf);
    const viewEl = this.renderer.domElement;
    viewEl.removeEventListener("pointerdown", this.onLookDown);
    viewEl.removeEventListener("pointermove", this.onLookMove);
    viewEl.removeEventListener("pointerup", this.onLookUp);
    viewEl.removeEventListener("pointercancel", this.onLookUp);
    viewEl.removeEventListener("contextmenu", this.blockMenu);
    window.removeEventListener("resize", this.resize);
    window.visualViewport?.removeEventListener("resize", this.resize);
    window.removeEventListener("orientationchange", this.resize);
    this.sounds.stop();
    const materials = new Set<THREE.Material>();
    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      mesh.geometry?.dispose();
      const material = mesh.material;
      const list = Array.isArray(material) ? material : material ? [material] : [];
      for (const item of list) materials.add(item);
    });
    for (const item of materials) {
      if ("map" in item && item.map instanceof THREE.Texture) item.map.dispose();
      item.dispose();
    }
    this.renderer.dispose();
  }

  private frame = () => {
    if (this.stopped) return;
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(this.clock.getDelta(), 0.033);
    this.time += dt;
    this.bannerTime = Math.max(0, this.bannerTime - dt);
    this.bannerTime2 = Math.max(0, this.bannerTime2 - dt);
    this.resumeGrace = Math.max(0, this.resumeGrace - dt);
    for (const cloud of this.city.clouds) {
      cloud.position.x += dt * 1.6;
      if (cloud.position.x > 140) cloud.position.x = -140;
    }

    if (!this.mapPaused) {
      const copHold1 = this.pull?.caught === true && this.pull.who === 1;
      const copHold2 = this.pull?.caught === true && this.pull.who === 2;
      const gate1 = { x: this.onFoot ? this.walkerX : this.vehicle.x, z: this.onFoot ? this.walkerZ : this.vehicle.z };
      const gate2 = { x: this.buddyOnFoot ? this.buddyX : this.buddy.x, z: this.buddyOnFoot ? this.buddyZ : this.buddy.z };
      if (!this.hold1 && !copHold1) {
        if (this.onFoot) {
          this.stepWalker(dt);
          this.lastPaved = true;
          this.sounds.setSpeed(0);
        } else {
          this.lastPaved = stepVehicle(
            this.vehicle,
            this.input,
            dt,
            this.city.colliders,
            this.city.roads,
            this.city.driveHalf,
            () => {
              if (this.order.phase === "to-pickup" || this.order.phase === "to-dropoff") this.order.tripBumps += 1;
              this.sounds.bump();
            },
            this.city.lots,
          );
        }
      } else if (copHold1) {
        this.vehicle.speed = 0;
      }
      if (this.twoPlayer) {
        if (!this.hold2 && !copHold2) {
          if (this.buddyOnFoot) this.stepBuddyWalker(dt);
          else {
            this.lastPaved2 = stepVehicle(
              this.buddy,
              this.input2,
              dt,
              this.city.colliders,
              this.city.roads,
              this.city.driveHalf,
              () => {
                if (this.order2.phase === "to-pickup" || this.order2.phase === "to-dropoff") this.order2.tripBumps += 1;
                this.sounds.bump();
              },
              this.city.lots,
            );
          }
        } else if (copHold2) {
          this.buddy.speed = 0;
        }
        this.separateDrivers();
      }
      this.snapParkGate(1, gate1.x, gate1.z);
      if (this.twoPlayer) this.snapParkGate(2, gate2.x, gate2.z);
      this.snapFoodLine(1);
      if (this.twoPlayer) this.snapFoodLine(2);
      this.snapWheelLine(1);
      if (this.twoPlayer) this.snapWheelLine(2);
      this.snapZoomLine(1);
      if (this.twoPlayer) this.snapZoomLine(2);
      this.snapCometLine(1);
      if (this.twoPlayer) this.snapCometLine(2);
      const speed1 = this.hold1 || this.onFoot ? 0 : Math.abs(this.vehicle.speed);
      const speed2 = !this.twoPlayer || this.hold2 || this.buddyOnFoot ? 0 : Math.abs(this.buddy.speed);
      this.sounds.setSpeed(Math.max(speed1, speed2));
      this.refreshRoofs();
      this.hornWait = Math.max(0, this.hornWait - dt);
      this.hornAlert = Math.max(0, this.hornAlert - dt);
      this.hornWait2 = Math.max(0, this.hornWait2 - dt);
      this.hornAlert2 = Math.max(0, this.hornAlert2 - dt);
      this.stepTumbles(dt);
      this.stepPeople(dt);
      this.stepTraffic(dt);
      this.watchStreets(dt);
      this.stepDiners(dt);
      this.stepResidents(dt);
      const nearFair = [
        {
          x: this.onFoot ? this.walkerX : this.vehicle.x,
          z: this.onFoot ? this.walkerZ : this.vehicle.z,
        },
      ];
      if (this.twoPlayer) {
        nearFair.push({
          x: this.buddyOnFoot ? this.buddyX : this.buddy.x,
          z: this.buddyOnFoot ? this.buddyZ : this.buddy.z,
        });
      }
      const blockFair = [
        {
          x: this.onFoot ? this.walkerX : this.vehicle.x,
          z: this.onFoot ? this.walkerZ : this.vehicle.z,
        },
      ];
      if (this.twoPlayer) {
        blockFair.push({
          x: this.buddyOnFoot ? this.buddyX : this.buddy.x,
          z: this.buddyOnFoot ? this.buddyZ : this.buddy.z,
        });
      }
      stepFair(dt, nearFair, blockFair);
      if (this.sitting?.venue === "fair-wheel" || this.sitting?.venue === "fair-zoom" || this.sitting?.venue === "fair-coaster" || this.sitting?.venue === "fair-chair") {
        this.walkerX = this.sitting.x;
        this.walkerZ = this.sitting.z;
      }
      this.stepOffWheel();
      this.stepOffZoom();
      this.stepOffComet();
      this.updateOrder(dt);
      if (this.twoPlayer) this.updateBuddyOrder(dt);
      if (!this.onFoot && Math.abs(this.vehicle.speed) > 1.5) {
        this.leftTheStart = true;
        if (this.mallOrGarageNotice()) this.bannerTime = 0;
      }
      this.noteMall();
      this.noteGarage();
      this.noteGarageDoor();
      this.noteClerk();
      this.noteShops();
      this.updateMarkers();
      this.updateCamera(dt);
    } else {
      this.sounds.setSpeed(0);
    }
    this.sounds.keepMusic();
    this.aimSun();
    paintSignals(this.time);
    paintPoliceLights(this.time);
    this.drawMap();
    if (this.fullCtx) this.paintRadar(this.fullCtx, 240, 1);
    if (this.fullCtx2) this.paintRadar(this.fullCtx2, 240, 2);
    this.onHud(this.hud(this.lastPaved));
    this.renderViews();
  };

  private updateOrder(dt: number) {
    const order = this.order;
    if (this.ordersOff && (order.phase === "waiting" || order.phase === "offer")) {
      order.phase = "waiting";
      return;
    }
    if (order.phase === "waiting") {
      this.waitLeft -= dt;
      if (
        this.twoPlayer &&
        this.order2.phase === "waiting" &&
        this.waitLeft <= 0 &&
        this.waitLeft2 > 0 &&
        this.waitLeft2 < 2.5
      ) {
        this.waitLeft = 4;
        return;
      }
      if (this.waitLeft <= 0) this.ringPhone(order.dropoff.id);
      return;
    }
    if (order.phase === "offer") return;
    if (order.phase === "celebrate") {
      order.celebrate -= dt;
      if (order.celebrate <= 0) {
        this.waitLeft = 6;
        order.phase = "waiting";
        this.person.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh && mesh.geometry.type === "BoxGeometry" && mesh.name !== "arm") {
            const mat = mesh.material as THREE.MeshStandardMaterial;
            if (mat.color.getHex() !== 0x2c3a55) mat.color.set(SHIRTS[this.trips % SHIRTS.length]!);
          }
        });
      }
      return;
    }

    if (this.resumeGrace > 0 && (order.phase === "to-pickup" || order.phase === "to-dropoff")) {
      if (this.kind === "eats" && order.phase === "to-dropoff") {
        order.timeLeft -= dt;
        if (order.timeLeft <= 0) order.cold = true;
      }
      return;
    }

    if (this.kind === "eats" && order.phase === "to-dropoff") {
      order.timeLeft -= dt;
      if (order.timeLeft <= 0) order.cold = true;
    }

    const target = order.phase === "to-pickup" ? order.pickup : order.dropoff;
    const park = this.approachPoint(target.id, target);
    const dist = Math.hypot(park.x - this.vehicle.x, park.z - this.vehicle.z);
    const slowEnough = Math.abs(this.vehicle.speed) < SLOW;
    if (order.phase === "to-pickup" && (this.kind === "eats" || this.kind === "box")) {
      if (this.atPickupCounter()) this.finishPickup();
      else if (!this.onFoot && dist < 18 && slowEnough && !this.pickupNoted) {
        this.pickupNoted = true;
        this.banner = "Park in the lot, off the road. Then get out and walk inside.";
        this.bannerTime = 3.6;
      }
      return;
    }
    if (order.phase === "to-dropoff" && (this.kind === "eats" || this.kind === "box")) {
      if (this.atCustomer()) this.finishDropoff();
      else if (!this.onFoot && dist < 18 && !this.dropoffNoted) {
        this.dropoffNoted = true;
        this.banner = "Park in the driveway, off the road. Then walk inside and hand it over.";
        this.bannerTime = 3.6;
      }
      return;
    }
    this.pickupNoted = false;
    if (dist < ARRIVE && slowEnough) {
      if (order.phase === "to-pickup") {
        order.phase = "to-dropoff";
        order.tripBumps = 0;
        this.sounds.pickup();
        this.banner = `${order.customer} is in the car.`;
        this.bannerTime = 1.8;
      } else {
        this.finishDropoff();
      }
    }
  }

  private ringPhone(avoidId?: string) {
    const blocked = this.blockedIds(this.order2, this.lastSpots2);
    if (avoidId) blocked.push(avoidId);
    const next = this.differentOrder(this.vehicle, blocked);
    next.phase = "offer";
    this.order = next;
    this.lastSpots = [next.pickup.id, next.dropoff.id];
    this.sounds.ring();
    this.banner = "Your phone is ringing!";
    this.bannerTime = 2.2;
  }

  private ringBuddy() {
    const from = this.buddyOnFoot ? { x: this.buddyX, z: this.buddyZ } : this.buddy;
    const next = this.differentOrder(from, this.blockedIds(this.order, this.lastSpots), 1);
    next.phase = "offer";
    this.order2 = next;
    this.lastSpots2 = [next.pickup.id, next.dropoff.id];
    this.sounds.ring();
    this.banner2 = "Player 2, your phone is ringing!";
    this.bannerTime2 = 2.2;
  }

  private takenIds(order: Order) {
    if (order.phase === "waiting" || order.phase === "celebrate") return [];
    return [order.pickup.id, order.dropoff.id];
  }

  private blockedIds(other: Order, last: string[]) {
    return [...new Set([...this.takenIds(other), ...last])];
  }

  private differentOrder(from: { x: number; z: number }, blocked: string[], stars = this.carStars()) {
    let next = makeOrder(this.kind, this.city.spots, from, blocked[0], stars, blocked);
    for (let tries = 0; tries < 5; tries += 1) {
      if (!blocked.includes(next.pickup.id) && !blocked.includes(next.dropoff.id)) break;
      next = makeOrder(this.kind, this.city.spots, from, blocked[0], stars, blocked);
    }
    return next;
  }

  private updateBuddyOrder(dt: number) {
    const order = this.order2;
    if (this.ordersOff2 && (order.phase === "waiting" || order.phase === "offer")) {
      order.phase = "waiting";
      return;
    }
    if (order.phase === "waiting") {
      this.waitLeft2 -= dt;
      if (this.waitLeft2 <= 0) {
        if (this.order.phase === "waiting" && this.waitLeft > 0 && this.waitLeft < 2.5) {
          this.waitLeft2 = 4;
          return;
        }
        this.ringBuddy();
      }
      return;
    }
    if (order.phase === "offer") return;
    if (order.phase === "celebrate") {
      order.celebrate -= dt;
      if (order.celebrate <= 0) {
        this.waitLeft2 = 11;
        order.phase = "waiting";
      }
      return;
    }
    if (this.resumeGrace > 0 && (order.phase === "to-pickup" || order.phase === "to-dropoff")) {
      if (this.kind === "eats" && order.phase === "to-dropoff") {
        order.timeLeft -= dt;
        if (order.timeLeft <= 0) order.cold = true;
      }
      return;
    }
    if (this.kind === "eats" && order.phase === "to-dropoff") {
      order.timeLeft -= dt;
      if (order.timeLeft <= 0) order.cold = true;
    }
    const target = order.phase === "to-pickup" ? order.pickup : order.dropoff;
    const park = this.approachPoint(target.id, target);
    const dist = Math.hypot(park.x - this.buddy.x, park.z - this.buddy.z);
    const slowEnough = Math.abs(this.buddy.speed) < SLOW;
    if (order.phase === "to-pickup" && (this.kind === "eats" || this.kind === "box")) {
      if (this.atBuddyPickup()) this.finishBuddyPickup();
      else if (!this.buddyOnFoot && dist < 18 && slowEnough && !this.pickupNoted2) {
        this.pickupNoted2 = true;
        this.banner2 = "Player 2, park and walk inside.";
        this.bannerTime2 = 2.4;
      }
      return;
    }
    if (order.phase === "to-dropoff" && (this.kind === "eats" || this.kind === "box")) {
      if (this.atBuddyCustomer()) this.finishBuddyDropoff();
      else if (!this.buddyOnFoot && dist < 18 && !this.dropoffNoted2) {
        this.dropoffNoted2 = true;
        this.banner2 = "Player 2, park and hand it over inside.";
        this.bannerTime2 = 2.4;
      }
      return;
    }
    this.pickupNoted2 = false;
    if (dist < ARRIVE && slowEnough) {
      if (order.phase === "to-pickup") {
        order.phase = "to-dropoff";
        order.tripBumps = 0;
        this.sounds.pickup();
        this.banner2 = `Player 2 picked up ${order.customer}.`;
        this.bannerTime2 = 1.8;
      } else this.finishBuddyDropoff();
    }
  }

  private finishBuddyPickup() {
    const order = this.order2;
    order.phase = "to-dropoff";
    order.tripBumps = 0;
    if (this.kind === "eats") {
      order.timeMax = 22 + order.meters * 0.35;
      order.timeLeft = order.timeMax;
      order.cold = false;
    }
    this.pickupNoted2 = false;
    this.dropoffNoted2 = false;
    this.sounds.pickup();
    const item = this.kind === "box" ? "package" : "food";
    this.banner2 = `Player 2 got the ${item}. Follow your map.`;
    this.bannerTime2 = 2.4;
  }

  private atBuddyPickup() {
    const stall = this.buddyPickupStall();
    if (!stall || !this.buddyOnFoot) return false;
    return this.buddyFloor === stall.floor && Math.hypot(this.buddyX - stall.counter.x, this.buddyZ - stall.counter.z) < 2.5;
  }

  private buddyPickupStall() {
    if (this.order2.phase !== "to-pickup" || (this.kind !== "eats" && this.kind !== "box")) return null;
    return this.city.shops.find((shop) => shop.spotId === this.order2.pickup.id) ?? null;
  }

  private atBuddyCustomer() {
    const home = this.dropHome(this.order2);
    if (!home || !this.buddyOnFoot) return false;
    const inside =
      this.buddyX > home.minX + 0.45 &&
      this.buddyX < home.maxX - 0.45 &&
      this.buddyZ > home.minZ + 0.45 &&
      this.buddyZ < home.maxZ - 0.45;
    return inside && Math.hypot(this.buddyX - home.standX, this.buddyZ - home.standZ) < 2.6;
  }

  private finishBuddyDropoff() {
    const paid = payout(this.kind, this.order2);
    this.money2 += paid.dollars;
    this.trips2 += 1;
    this.onWallet2(this.money2, this.trips2);
    this.sounds.cash();
    this.banner2 = `Player 2 earned ${gogo(paid.dollars)} GoGoBucks.`;
    this.bannerTime2 = 2.6;
    this.dropoffNoted2 = false;
    this.order2.phase = "celebrate";
    this.order2.celebrate = 1.7;
  }

  private finishPickup() {
    const order = this.order;
    order.phase = "to-dropoff";
    order.tripBumps = 0;
    if (this.kind === "eats") {
      order.timeMax = 22 + order.meters * 0.35;
      order.timeLeft = order.timeMax;
      order.cold = false;
    }
    this.pickupNoted = false;
    this.sounds.pickup();
    const item = this.kind === "box" ? "package" : "food";
    this.dropoffNoted = false;
    this.banner = `You got the ${item}. Drive to ${order.dropoff.name}, go inside, and hand it over.`;
    this.bannerTime = 3.4;
  }

  private atCustomer() {
    const home = this.handoffHome();
    if (!home || !this.onFoot) return false;
    const inside =
      this.walkerX > home.minX + 0.45 &&
      this.walkerX < home.maxX - 0.45 &&
      this.walkerZ > home.minZ + 0.45 &&
      this.walkerZ < home.maxZ - 0.45;
    return inside && Math.hypot(this.walkerX - home.standX, this.walkerZ - home.standZ) < 2.6;
  }

  private handoffHome() {
    return this.dropHome(this.order);
  }

  private dropHome(order: Order) {
    if (this.kind === "cab" || order.phase !== "to-dropoff") return null;
    return this.city.dropHomes.find((home) => home.id === order.dropoff.id) ?? null;
  }

  private finishDropoff() {
    const paid = payout(this.kind, this.order);
    this.money += paid.dollars;
    this.trips += 1;
    this.onWallet(this.money, this.trips);
    this.sounds.cash();
    this.banner = paid.banner;
    this.bannerTime = 2.6;
    this.dropoffNoted = false;
    this.order.phase = "celebrate";
    this.order.celebrate = 1.7;
  }

  private updateMarkers() {
    const order = this.order;
    const driving = order.phase === "to-pickup" || order.phase === "to-dropoff";
    const mallGuide = this.guidingToMall();
    const guide = mallGuide || this.guidingToGarage();
    const jobSpot = order.phase === "to-dropoff" ? order.dropoff : order.pickup;
    const home = order.phase === "to-dropoff" ? this.handoffHome() : null;
    const parked = this.approachPoint(
      driving ? jobSpot.id : mallGuide ? "mall" : "garage",
      driving ? jobSpot : mallGuide ? this.city.mall : this.city.garage,
    );
    const pinX = home ? home.doorX : parked.x;
    const pinZ = home ? home.doorZ : parked.z;
    const showGuide = driving || guide;
    this.ring.visible = showGuide;
    this.beam.visible = showGuide;
    this.ring.position.set(pinX, 0.2, pinZ);
    this.beam.position.set(pinX, 8, pinZ);
    const pulse = 1 + Math.sin(this.time * 4) * 0.08;
    this.ring.scale.set(pulse, pulse, pulse);
    const pickup = order.phase === "to-pickup";
    const pin = guide && !driving ? 0x4da3ff : pickup ? 0x3ddc84 : 0xffb020;
    this.ringMat.color.set(pin);
    this.ringMat.emissive.set(pin);
    this.beamMat.color.set(guide && !driving ? 0x9ec5ff : pickup ? 0x7dffa8 : 0xffc46b);
    this.placeCounterArrow();

    if (order.phase === "to-pickup") {
      const park = this.approachPoint(order.pickup.id, order.pickup);
      this.person.visible = this.kind === "cab";
      this.person.position.set(park.x, 0, park.z);
      this.person.lookAt(this.vehicle.x, 0, this.vehicle.z);
      const arm = this.person.getObjectByName("arm");
      if (arm) arm.rotation.x = Math.sin(this.time * 5) * 0.7;
      this.vehicle.passenger.visible = false;
    } else if (order.phase === "to-dropoff") {
      const dropHome = this.handoffHome();
      this.person.visible = dropHome !== null;
      if (dropHome) {
        this.person.position.set(dropHome.standX, 0, dropHome.standZ);
        this.person.lookAt(dropHome.doorX, 0, dropHome.doorZ);
        const arm = this.person.getObjectByName("arm");
        if (arm) arm.rotation.x = Math.sin(this.time * 3) * 0.35;
      }
      this.vehicle.passenger.visible = this.kind === "cab";
    } else if (order.phase === "celebrate") {
      const dropHome = this.handoffHome();
      const park = this.approachPoint(order.dropoff.id, order.dropoff);
      this.person.visible = true;
      this.person.position.set(dropHome?.standX ?? park.x, 0, dropHome?.standZ ?? park.z);
      this.vehicle.passenger.visible = false;
    } else {
      this.person.visible = false;
      this.vehicle.passenger.visible = false;
    }
    this.placeBuddyGuide();
    this.forPlayer(this.person, 1);
    this.forPlayer(this.ring, 1);
    this.forPlayer(this.beam, 1);
    this.forPlayer(this.counterMark, 1);
    this.forPlayer(this.ring2, 2);
    this.forPlayer(this.beam2, 2);
  }

  private forPlayer(root: THREE.Object3D, layer: number) {
    root.traverse((obj) => {
      obj.layers.set(layer);
    });
  }

  private placeBuddyGuide() {
    const order = this.order2;
    const driving = this.twoPlayer && (order.phase === "to-pickup" || order.phase === "to-dropoff");
    if (!driving) {
      this.ring2.visible = false;
      this.beam2.visible = false;
      return;
    }
    const jobSpot = order.phase === "to-dropoff" ? order.dropoff : order.pickup;
    const home = this.dropHome(order);
    const parked = this.approachPoint(jobSpot.id, jobSpot);
    const pinX = home ? home.doorX : parked.x;
    const pinZ = home ? home.doorZ : parked.z;
    this.ring2.visible = true;
    this.beam2.visible = true;
    this.ring2.position.set(pinX, 0.2, pinZ);
    this.beam2.position.set(pinX, 8, pinZ);
    const pulse = 1 + Math.sin(this.time * 4 + 1) * 0.08;
    this.ring2.scale.set(pulse, pulse, pulse);
    const color = order.phase === "to-pickup" ? 0xff4fa3 : 0xd4147a;
    this.ringMat2.color.set(color);
    this.ringMat2.emissive.set(color);
    this.beamMat2.color.set(0xff8ac4);
  }

  private blockMenu = (event: Event) => {
    event.preventDefault();
  };

  private onLookDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0 && event.button !== 2) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.lookSide = event.clientX - rect.left < rect.width / 2 ? 1 : 2;
    this.lookPress.x = event.clientX;
    this.lookPress.y = event.clientY;
    this.lookDrag = { x: event.clientX, y: event.clientY };
    this.renderer.domElement.setPointerCapture(event.pointerId);
  };

  private onLookMove = (event: PointerEvent) => {
    if (!this.lookDrag) return;
    const dx = event.clientX - this.lookDrag.x;
    const dy = event.clientY - this.lookDrag.y;
    this.lookDrag.x = event.clientX;
    this.lookDrag.y = event.clientY;
    if (this.lookSide === 1) {
      this.lookYaw -= dx * 0.008;
      this.lookPitch = Math.min(1.2, Math.max(0.15, this.lookPitch + dy * 0.005));
    } else {
      this.lookYaw2 -= dx * 0.008;
      this.lookPitch2 = Math.min(1.2, Math.max(0.15, this.lookPitch2 + dy * 0.005));
    }
  };

  private onLookUp = (event: PointerEvent) => {
    const moved = Math.hypot(event.clientX - this.lookPress.x, event.clientY - this.lookPress.y);
    const side = this.lookSide === 2 ? 2 : 1;
    this.lookDrag = null;
    if (this.renderer.domElement.hasPointerCapture(event.pointerId)) {
      this.renderer.domElement.releasePointerCapture(event.pointerId);
    }
    if (moved < 14 && event.button === 0) this.pressGameItem(event, side);
  };

  private updateCamera(dt: number) {
    const x = this.onFoot ? this.walkerX : this.vehicle.x;
    const z = this.onFoot ? this.walkerZ : this.vehicle.z;
    const heading = this.onFoot ? this.walkerHeading : this.vehicle.heading;
    const inside = this.onFoot && this.insideRoom(x, z);
    const lift = this.onFoot ? (this.sitting?.y ?? this.walkerFloor * FLOOR_H) : 0;
    const yaw = heading + this.lookYaw;
    const dist = inside ? 4.4 : this.onFoot ? 7.4 : 12;
    const flat = Math.cos(this.lookPitch) * dist;
    const rise = Math.sin(this.lookPitch) * dist;
    const lookAhead = inside ? 0.6 : this.onFoot ? 1.1 : 2.2;
    this.desired.set(x - Math.sin(yaw) * flat, lift + 1.05 + rise, z - Math.cos(yaw) * flat);
    this.look.set(x + Math.sin(heading) * lookAhead, lift + 1.15, z + Math.cos(heading) * lookAhead);
    if (!this.cameraReady) {
      this.camera.position.copy(this.desired);
      this.cameraReady = true;
    } else {
      const blend = this.lookDrag && this.lookSide === 1 ? 1 : 1 - Math.exp(-6 * dt);
      this.camera.position.lerp(this.desired, blend);
    }
    this.camera.lookAt(this.look);
    if (this.twoPlayer) this.chaseBuddy(dt);
  }

  private chaseBuddy(dt: number) {
    const onFoot = this.buddyOnFoot;
    const x = onFoot ? this.buddyX : this.buddy.x;
    const z = onFoot ? this.buddyZ : this.buddy.z;
    const heading = onFoot ? this.buddyHeading : this.buddy.heading;
    const inside = onFoot && this.insideRoom(x, z);
    const lift = onFoot ? this.buddyFloor * FLOOR_H : 0;
    const yaw = heading + this.lookYaw2;
    const dist = inside ? 4.4 : onFoot ? 7.4 : 12;
    const flat = Math.cos(this.lookPitch2) * dist;
    const rise = Math.sin(this.lookPitch2) * dist;
    const lookAhead = inside ? 0.6 : onFoot ? 1.1 : 2.2;
    this.desired2.set(x - Math.sin(yaw) * flat, lift + 1.05 + rise, z - Math.cos(yaw) * flat);
    this.look2.set(x + Math.sin(heading) * lookAhead, lift + 1.15, z + Math.cos(heading) * lookAhead);
    if (!this.cameraReady2) {
      this.camera2.position.copy(this.desired2);
      this.cameraReady2 = true;
    } else {
      const blend = this.lookDrag && this.lookSide === 2 ? 1 : 1 - Math.exp(-6 * dt);
      this.camera2.position.lerp(this.desired2, blend);
    }
    this.camera2.lookAt(this.look2);
  }

  private renderViews() {
    const width = this.renderer.domElement.clientWidth || window.innerWidth;
    const height = this.renderer.domElement.clientHeight || window.innerHeight;
    if (!this.twoPlayer) {
      this.camera.aspect = width / Math.max(1, height);
      this.camera.updateProjectionMatrix();
      this.renderer.setScissorTest(false);
      this.renderer.setViewport(0, 0, width, height);
      this.renderer.render(this.scene, this.camera);
      return;
    }
    const half = Math.max(1, Math.floor(width / 2));
    this.camera.aspect = half / Math.max(1, height);
    this.camera.updateProjectionMatrix();
    this.camera2.aspect = Math.max(1, width - half) / Math.max(1, height);
    this.camera2.updateProjectionMatrix();
    this.renderer.setScissorTest(true);
    this.renderer.setViewport(0, 0, half, height);
    this.renderer.setScissor(0, 0, half, height);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setViewport(half, 0, Math.max(1, width - half), height);
    this.renderer.setScissor(half, 0, Math.max(1, width - half), height);
    this.renderer.render(this.scene, this.camera2);
    this.renderer.setScissorTest(false);
  }

  private separateDrivers() {
    const dx = this.buddy.x - this.vehicle.x;
    const dz = this.buddy.z - this.vehicle.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    if (dist >= 2.4) return;
    const push = (2.4 - dist) / 2;
    const nx = dx / dist;
    const nz = dz / dist;
    if (!this.onFoot) {
      this.vehicle.x -= nx * push;
      this.vehicle.z -= nz * push;
      this.vehicle.speed *= 0.65;
      this.vehicle.root.position.set(this.vehicle.x, this.vehicle.root.position.y, this.vehicle.z);
    }
    this.buddy.x += nx * push;
    this.buddy.z += nz * push;
    this.buddy.speed *= 0.65;
    this.buddy.root.position.set(this.buddy.x, this.buddy.root.position.y, this.buddy.z);
  }

  private tagCar(vehicle: Vehicle, label: string, color: string) {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(4, 4, 120, 56, 18);
    ctx.fill();
    ctx.fillStyle = "#1c2430";
    ctx.font = "800 36px Nunito, Trebuchet MS, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 64, 34);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
    sprite.position.y = 3.3;
    sprite.scale.set(1.7, 0.85, 1);
    vehicle.root.add(sprite);
  }

  private hud(paved: boolean): HudState {
    const order = this.order;
    const hereX = this.onFoot ? this.walkerX : this.vehicle.x;
    const hereZ = this.onFoot ? this.walkerZ : this.vehicle.z;
    const facing = this.onFoot ? this.walkerHeading : this.vehicle.heading;
    const target = order.phase === "to-dropoff" ? order.dropoff : order.pickup;
    const park = this.approachPoint(target.id, target);
    const dist = Math.hypot(park.x - this.vehicle.x, park.z - this.vehicle.z);
    const tooFast = dist < 12 && Math.abs(this.vehicle.speed) >= SLOW;
    const inside = this.onFoot && this.insideRoom(hereX, hereZ);
    const inGarage = this.insideGarage();
    const atCounter = this.atCounter();
    const shop = this.shopHere() ?? (this.ticketWho() === 2 ? this.ticketShop() : null);
    const inShop = this.roomShop();
    const diner = this.townRestaurant();
    const mallGuide = this.guidingToMall();
    const guide = mallGuide || this.guidingToGarage();
    const pickupStall = this.pickupStall();
    const counterAim = this.kind === "eats" && pickupStall ? pickupStall.counter : null;
    const aimTarget = counterAim ?? (mallGuide ? this.city.mall : guide ? this.city.garage : target);
    const atOrder = pickupStall ? this.atShop(pickupStall) : false;
    const carry = this.kind === "eats" || this.kind === "box";
    const itemName = this.kind === "box" ? order.food ?? "the package" : `the ${order.food}`;
    const walkIn =
      order.phase === "to-pickup" && carry
        ? this.onFoot
          ? pickupStall && this.walkerFloor !== pickupStall.floor
            ? {
                title: "Walk into the store",
                detail: `Take the blue stairs. ${order.pickup.name} is on floor ${pickupStall.floor + 1}.`,
              }
            : {
                title: "Pick it up at the counter",
                detail: "Stand at the salesperson's counter. Then get back in your car and drive it to the customer.",
              }
          : dist < 18
            ? {
                title: "Walk into the store",
                detail: "Get out of the car. Pick it up at the counter inside. Then get back in and drive it to the customer.",
              }
            : {
                title: `Pick up ${itemName} at ${order.pickup.name}`,
                detail: `${Math.max(0, Math.round(dist))} m away. Get out, walk into the store, and pick it up at the counter.`,
              }
        : null;
    const dropHome = order.phase === "to-dropoff" ? this.handoffHome() : null;
    const insideHome =
      dropHome !== null &&
      this.onFoot &&
      hereX > dropHome.minX &&
      hereX < dropHome.maxX &&
      hereZ > dropHome.minZ &&
      hereZ < dropHome.maxZ;
    const handoff =
      dropHome && order.phase === "to-dropoff"
        ? this.onFoot
          ? insideHome
            ? { title: "Hand it over", detail: "Walk up to the customer and give them the order." }
            : {
                title: "Go inside the house",
                detail: "Walk through the door and hand it to the customer. Leave the road clear.",
              }
          : dist < 18
            ? {
                title: "Go inside the house",
                detail: "Park off the road. Get out, walk inside, and hand over the order.",
              }
            : {
                title: `Take it to ${order.dropoff.name}`,
                detail: `${Math.max(0, Math.round(dist))} m away. Then go inside and hand it over.`,
              }
        : null;
    const copy =
      walkIn && !atOrder
        ? walkIn
        : handoff
          ? handoff
          : this.onAJob()
          ? order.phase === "offer"
            ? { title: "New order", detail: "Look at your phone and press U." }
            : order.phase === "celebrate"
              ? { title: "Nice!", detail: this.banner }
              : describe(this.kind, order, dist, tooFast)
        : this.sitting
          ? {
              title: "Time to relax",
              detail: this.bag.size > 0 ? "Eat something from your bag." : "Buy food at the counter, then sit and eat.",
            }
        : atCounter
        ? { title: "Pay here", detail: "Tell the salesperson which car you want." }
        : shop
          ? { title: shop.name, detail: shopBlurb(shop.kind) }
        : diner
          ? { title: diner.name, detail: "Buy food at the counter, then sit at a table and eat." }
        : inGarage
        ? { title: "Garage", detail: "Look at the cars, then walk up to the salesperson to pay." }
        : inShop
          ? { title: "Mall", detail: "Walk up to a counter. Blue squares are the stairs." }
        : mallGuide
        ? {
            title: "Mall is open",
            detail: this.parkedAtMall()
              ? "Get out and walk inside."
              : "Follow the blue line for clothes, jewelry, and food.",
          }
        : guide
        ? {
            title: "Buy a new car",
            detail: this.parkedAtGarage() ? "Get out and walk inside." : "Follow the blue line to the garage.",
          }
        : this.parkedAtGarage() && order.phase === "waiting"
          ? { title: "Garage is open", detail: "Get out and walk inside to check out the cars." }
        : this.onFoot && (order.phase === "waiting" || order.phase === "offer")
          ? inside
            ? this.inPlayerHouse()
              ? {
                  title: this.insideHouse(this.city.house2) ? "House 2" : this.twoPlayer ? "House 1" : "Your house",
                  detail: "Walk up to the couch, a chair, the bed, or the toilet. Then press Sit.",
                }
              : { title: "You are inside", detail: "Walk back out the door when you want to leave." }
          : { title: "You are out of the car", detail: "Walk through a door to go inside." }
        : order.phase === "waiting"
          ? { title: "No order yet", detail: "Watch your phone. A job will pop up." }
          : order.phase === "offer"
            ? { title: "New order", detail: "Look at your phone and press U." }
            : order.phase === "celebrate"
              ? { title: "Nice!", detail: this.banner }
              : describe(this.kind, order, dist, tooFast);
    const offer = order.phase === "offer" ? offerText(this.kind, order) : null;
    const ordersPaused = this.ordersOff && (order.phase === "waiting" || order.phase === "offer");
    let aim = 0;
    const dx = aimTarget.x - hereX;
    const dz = aimTarget.z - hereZ;
    let rel = Math.atan2(dx, dz) - facing;
    while (rel > Math.PI) rel -= Math.PI * 2;
    while (rel < -Math.PI) rel += Math.PI * 2;
    aim = (-rel * 180) / Math.PI;
    const showTimer = this.kind === "eats" && order.phase === "to-dropoff";
    const order2 = this.order2;
    const offer2 = order2.phase === "offer" ? offerText(this.kind, order2) : null;
    const paused2 = this.ordersOff2 && (order2.phase === "waiting" || order2.phase === "offer");
    const here2X = this.buddyOnFoot ? this.buddyX : this.buddy.x;
    const here2Z = this.buddyOnFoot ? this.buddyZ : this.buddy.z;
    const facing2 = this.buddyOnFoot ? this.buddyHeading : this.buddy.heading;
    const target2 = order2.phase === "to-dropoff" ? order2.dropoff : order2.pickup;
    const park2 = this.approachPoint(target2.id, target2);
    const dist2 = Math.hypot(park2.x - this.buddy.x, park2.z - this.buddy.z);
    const tooFast2 = dist2 < 12 && Math.abs(this.buddy.speed) >= SLOW;
    const job2 = order2.phase === "to-pickup" || order2.phase === "to-dropoff";
    const copy2 = job2 ? describe(this.kind, order2, dist2, tooFast2) : null;
    const home2 = this.dropHome(order2);
    const aimSpot2 = home2 ? { x: home2.doorX, z: home2.doorZ } : park2;
    let rel2 = Math.atan2(aimSpot2.x - here2X, aimSpot2.z - here2Z) - facing2;
    while (rel2 > Math.PI) rel2 -= Math.PI * 2;
    while (rel2 < -Math.PI) rel2 += Math.PI * 2;
    const aim2 = (-rel2 * 180) / Math.PI;
    const hot2 =
      this.kind === "eats" && order2.phase === "to-dropoff"
        ? order2.timeLeft <= 0
          ? " Food is cold."
          : ` Hot for ${Math.ceil(order2.timeLeft)}s.`
        : "";
    const title2 = paused2
      ? "Orders off"
      : (copy2?.title ?? offer2?.title ?? (order2.phase === "waiting" ? "No order yet" : "Nice!"));
    const detail2 = paused2
      ? "Turn orders on when you want a call."
      : `${copy2?.detail ?? offer2?.detail ?? (order2.phase === "waiting" ? "Your phone rings on its own." : this.banner2)}${hot2}`;
    return {
      mode: MODE_LABEL[this.kind],
      money: this.money,
      trips: this.trips,
      mph: this.onFoot ? 0 : Math.round(Math.abs(this.vehicle.speed) * 2.237),
      surface: this.sitting
        ? "Sitting"
        : this.onFoot
          ? inside
            ? "Inside"
            : "Walking"
          : this.city.lots.some((lot) => hereX >= lot.minX && hereX <= lot.maxX && hereZ >= lot.minZ && hereZ <= lot.maxZ)
            ? "Parking"
            : paved
              ? "Road"
              : "Grass",
      title: copy.title,
      detail: copy.detail,
      timer: showTimer ? Math.max(0, order.timeLeft) : null,
      timerMax: order.timeMax,
      aim,
      showAim: guide || order.phase === "to-pickup" || order.phase === "to-dropoff",
      banner: this.bannerTime > 0 ? this.banner : "",
      phoneTitle: ordersPaused ? "Orders off" : (offer?.title ?? (order.phase === "waiting" ? "Waiting" : "On a job")),
      phoneBody: ordersPaused
        ? "No calls until you turn orders back on."
        : (offer?.detail ?? (order.phase === "waiting" ? "No calls yet." : order.customer)),
      phonePay: ordersPaused || !offer ? "" : `Earn ${gogo(order.pay)} GoGoBucks`,
      phoneRinging: !ordersPaused && order.phase === "offer",
      canAccept: !ordersPaused && order.phase === "offer",
      ordersOff: this.ordersOff,
      walking: this.onFoot,
      canSit: this.nearbySeat() !== null,
      sitting: this.sitting !== null,
      canGetOut: !this.onFoot && Math.abs(this.vehicle.speed) < 3,
      canLeaveLine: this.onFoot && playerInLine(1),
      canGetInCar: this.onFoot && Math.hypot(this.walkerX - this.vehicle.x, this.walkerZ - this.vehicle.z) < 4.2,
      canReturnToCar: this.onFoot,
      garageOpen: atCounter,
      cars: GARAGE_CARS.map((car) => ({
        id: car.id,
        name: car.name,
        price: car.price,
        stars: car.stars,
        owned: this.owned.has(car.id),
        driving: this.drivingId === car.id,
      })),
      shop: shop
        ? {
            id: shop.id,
            title: shop.name,
            detail: shop.id === "pickup-fair" ? "A ticket is 5 GoGoBucks. Buy it, then walk through into the park." : shopBlurb(shop.kind),
            items: itemsForStall(shop.id, shop.kind).map((item) => {
              const extra = this.extraId(shop.kind, item);
              const ticketOwned = this.ticketWho() === 2 ? this.fairTicket2 : this.fairTicket;
              const wearing =
                item.id === "ticket"
                  ? ticketOwned
                  : shop.kind === "hair"
                  ? item.id === this.hair
                  : item.id === "none"
                    ? this.worn.size === 0
                    : extra
                      ? this.worn.has(extra)
                      : item.color === this.shirt;
              return {
                id: item.id,
                name: item.name,
                price: item.price,
                wearing,
                toggle: item.id === "none" || extra.length > 0,
              };
            }),
          }
        : null,
      bag: this.bagList(),
      money2: this.money2,
      trips2: this.trips2,
      mph2: this.buddyOnFoot ? 0 : Math.round(Math.abs(this.buddy.speed) * 2.237),
      surface2: this.buddyOnFoot
        ? "Walking"
        : this.city.lots.some((lot) => here2X >= lot.minX && here2X <= lot.maxX && here2Z >= lot.minZ && here2Z <= lot.maxZ)
          ? "Parking"
          : this.lastPaved2
            ? "Road"
            : "Grass",
      walking2: this.buddyOnFoot,
      title2,
      detail2,
      aim2,
      showAim2: this.twoPlayer && (job2 || order2.phase === "offer"),
      banner2: this.bannerTime2 > 0 ? this.banner2 : "",
      phone2Title: paused2 ? "Orders off" : (offer2?.title ?? (job2 ? "On a job" : order2.phase === "waiting" ? "Waiting" : "Done")),
      phone2Body: paused2
        ? "No calls until you turn orders back on."
        : (offer2?.detail ?? copy2?.detail ?? (order2.phase === "waiting" ? "A different order will ring later." : order2.customer)),
      phone2Pay: paused2 || !offer2 ? "" : `Earn ${gogo(order2.pay)} GoGoBucks`,
      phone2Ringing: !paused2 && order2.phase === "offer",
      canAccept2: !paused2 && order2.phase === "offer",
      ordersOff2: this.ordersOff2,
    };
  }

  private drawMap() {
    if (this.mapCtx) this.paintRadar(this.mapCtx, 80, 1);
    if (this.twoPlayer && this.mapCtx2) this.paintRadar(this.mapCtx2, 80, 2);
  }

  private paintRadar(ctx: CanvasRenderingContext2D, metersAcross: number, who: 1 | 2 = 1) {
    const canvas = ctx.canvas;
    const w = canvas.width;
    const h = canvas.height;
    const mine = who === 2;
    const onFoot = mine ? this.buddyOnFoot : this.onFoot;
    const px = mine ? (onFoot ? this.buddyX : this.buddy.x) : onFoot ? this.walkerX : this.vehicle.x;
    const pz = mine ? (onFoot ? this.buddyZ : this.buddy.z) : onFoot ? this.walkerZ : this.vehicle.z;
    const heading = mine ? (onFoot ? this.buddyHeading : this.buddy.heading) : onFoot ? this.walkerHeading : this.vehicle.heading;
    const order = mine ? this.order2 : this.order;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#21462c";
    ctx.fillRect(0, 0, w, h);

    const scale = w / metersAcross;
    ctx.save();
    ctx.beginPath();
    ctx.rect(2, 2, w - 4, h - 4);
    ctx.clip();
    ctx.translate(w / 2, h / 2);
    const project = (x: number, z: number) => {
      const dx = x - px;
      const dz = z - pz;
      const ahead = dx * Math.sin(heading) + dz * Math.cos(heading);
      const right = -dx * Math.cos(heading) + dz * Math.sin(heading);
      return { x: right * scale, y: -ahead * scale };
    };
    const line = (points: { x: number; z: number }[]) => {
      ctx.beginPath();
      points.forEach((point, index) => {
        const spot = project(point.x, point.z);
        if (index === 0) ctx.moveTo(spot.x, spot.y);
        else ctx.lineTo(spot.x, spot.y);
      });
    };

    ctx.fillStyle = "#7d8794";
    const fair = [
      project(46, 116),
      project(254, 116),
      project(254, 292),
      project(46, 292),
    ];
    ctx.beginPath();
    fair.forEach((corner, index) => {
      if (index === 0) ctx.moveTo(corner.x, corner.y);
      else ctx.lineTo(corner.x, corner.y);
    });
    ctx.closePath();
    ctx.fill();
    const wheel = project(this.city.fair.x, this.city.fair.z);
    const edge = Math.min(w, h) / 2 - 16;
    const seen = Math.hypot(wheel.x, wheel.y) <= edge;
    const mark = seen
      ? wheel
      : { x: (wheel.x / Math.max(1, Math.hypot(wheel.x, wheel.y))) * edge, y: (wheel.y / Math.max(1, Math.hypot(wheel.x, wheel.y))) * edge };
    ctx.strokeStyle = "#ffe56a";
    ctx.lineWidth = seen ? 3 : 2;
    ctx.beginPath();
    ctx.arc(mark.x, mark.y, seen ? 11 : 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mark.x - (seen ? 11 : 8), mark.y);
    ctx.lineTo(mark.x + (seen ? 11 : 8), mark.y);
    ctx.moveTo(mark.x, mark.y - (seen ? 11 : 8));
    ctx.lineTo(mark.x, mark.y + (seen ? 11 : 8));
    ctx.stroke();

    ctx.fillStyle = "#9aa3b0";
    for (const lot of this.city.lots) {
      const corners = [
        project(lot.minX, lot.minZ),
        project(lot.maxX, lot.minZ),
        project(lot.maxX, lot.maxZ),
        project(lot.minX, lot.maxZ),
      ];
      ctx.beginPath();
      corners.forEach((corner, index) => {
        if (index === 0) ctx.moveTo(corner.x, corner.y);
        else ctx.lineTo(corner.x, corner.y);
      });
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = "#aeb6c4";
    ctx.lineWidth = Math.max(8, w / 48);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const road of this.city.roads) {
      line([
        { x: road, z: -120 },
        { x: road, z: 120 },
      ]);
      ctx.stroke();
      line([
        { x: -120, z: road },
        { x: 120, z: road },
      ]);
      ctx.stroke();
    }
    line([
      { x: 78, z: 88 },
      { x: 78, z: 156 },
    ]);
    ctx.stroke();
    for (const car of this.city.traffic) {
      const dot = project(car.x, car.z);
      ctx.save();
      ctx.translate(dot.x, dot.y);
      ctx.rotate(car.heading - heading);
      ctx.fillStyle = car.police ? "#3d7dff" : "#243044";
      ctx.fillRect(-3, -6, 6, 12);
      ctx.restore();
    }
    if (who === 1 && this.twoPlayer) {
      const dot = project(this.buddy.x, this.buddy.z);
      ctx.save();
      ctx.translate(dot.x, dot.y);
      ctx.rotate(this.buddy.heading - heading);
      ctx.fillStyle = "#ff4fa3";
      ctx.fillRect(-4, -7, 8, 14);
      ctx.restore();
    }
    if (who === 2) {
      const dot = project(this.vehicle.x, this.vehicle.z);
      ctx.save();
      ctx.translate(dot.x, dot.y);
      ctx.rotate(this.vehicle.heading - heading);
      ctx.fillStyle = "#ffe14a";
      ctx.fillRect(-4, -7, 8, 14);
      ctx.restore();
      if (this.buddyOnFoot) {
        const parked = project(this.buddy.x, this.buddy.z);
        ctx.save();
        ctx.translate(parked.x, parked.y);
        ctx.rotate(this.buddy.heading - heading);
        ctx.fillStyle = "#ff4fa3";
        ctx.fillRect(-4, -7, 8, 14);
        ctx.restore();
      }
    }
    for (const spot of this.city.spots) {
      const dot = project(spot.x, spot.z);
      ctx.fillStyle = spot.kind === "restaurant" ? "#ff5d5d" : spot.kind === "home" ? "#8ec2ff" : "#f3efe4";
      const size = Math.max(5, w / 70);
      ctx.fillRect(dot.x - size / 2, dot.y - size / 2, size, size);
    }
    const mallGuide = who === 1 && this.guidingToMall();
    const guideStop = mallGuide || (who === 1 && this.guidingToGarage());
    if (order.phase === "to-pickup" || order.phase === "to-dropoff" || guideStop) {
      const spot = order.phase === "to-dropoff" ? order.dropoff : order.pickup;
      const home = order.phase === "to-dropoff" ? this.dropHome(order) : null;
      const target = home
        ? { x: home.doorX, z: home.doorZ }
        : this.approachPoint(
            guideStop ? (mallGuide ? "mall" : "garage") : spot.id,
            guideStop ? (mallGuide ? this.city.mall : this.city.garage) : spot,
          );
      const route = roadRoute(px, pz, target.x, target.z, this.city.roads);
      line(route);
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.lineWidth = Math.max(9, w / 22);
      ctx.stroke();
      line(route);
      ctx.strokeStyle = who === 2 ? "#ff4fa3" : "#2f7bff";
      ctx.lineWidth = Math.max(5, w / 36);
      ctx.stroke();
      const pin = project(target.x, target.z);
      ctx.fillStyle = guideStop ? "#4da3ff" : order.phase === "to-pickup" ? "#3ddc84" : "#ffb020";
      ctx.beginPath();
      ctx.arc(pin.x, pin.y, Math.max(7, w / 55), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const nose = Math.max(10, w / 28);
    ctx.fillStyle = who === 2 ? "#ff4fa3" : "#ffe14a";
    ctx.beginPath();
    ctx.moveTo(w / 2, h / 2 - nose);
    ctx.lineTo(w / 2 + nose * 0.8, h / 2 + nose * 0.85);
    ctx.lineTo(w / 2 - nose * 0.8, h / 2 + nose * 0.85);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#1c2430";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  private carStars() {
    return GARAGE_CARS.find((car) => car.id === this.drivingId)?.stars ?? 1;
  }

  private canBuyNewCar() {
    return GARAGE_CARS.some((car) => !this.owned.has(car.id) && this.money >= car.price);
  }

  private onAJob() {
    const phase = this.order.phase;
    return phase === "offer" || phase === "to-pickup" || phase === "to-dropoff" || phase === "celebrate";
  }

  private guidingToMall() {
    if (this.onAJob() || this.leftTheStart) return false;
    return this.money >= 3;
  }

  private guidingToGarage() {
    if (this.onAJob() || this.leftTheStart) return false;
    return this.canBuyNewCar();
  }

  private mallOrGarageNotice() {
    return (
      this.banner.startsWith("You can buy") ||
      this.banner.startsWith("The garage is open") ||
      this.banner.startsWith("You can buy a new car")
    );
  }

  private insideGarage() {
    if (!this.onFoot) return false;
    const room = this.city.garageRoom;
    return (
      this.walkerX > room.minX + 0.7 &&
      this.walkerX < room.maxX - 0.7 &&
      this.walkerZ > room.minZ + 0.7 &&
      this.walkerZ < room.maxZ - 0.7
    );
  }

  private atCounter() {
    if (!this.onFoot) return false;
    const spot = this.city.garageCounter;
    return Math.hypot(this.walkerX - spot.x, this.walkerZ - spot.z) < 2.5;
  }

  private atShop(shop: { counter: { x: number; z: number }; floor: number }) {
    return (
      this.onFoot &&
      this.walkerFloor === shop.floor &&
      Math.hypot(this.walkerX - shop.counter.x, this.walkerZ - shop.counter.z) < 2.5
    );
  }

  private placeCounterArrow() {
    const stall = this.kind === "eats" && this.order.phase === "to-pickup" ? this.pickupStall() : null;
    if (!stall) {
      this.counterMark.visible = false;
      this.arrowStallId = "";
      return;
    }
    this.counterMark.visible = true;
    const base = stall.floor * FLOOR_H + 2.7;
    const top = 18;
    const height = Math.max(2, top - base);
    this.counterPole.scale.y = height;
    this.counterPole.position.y = height / 2;
    this.counterHead.position.y = Math.sin(this.time * 5) * 0.22;
    this.counterPad.position.y = stall.floor * FLOOR_H + 0.22 - base;
    this.counterLabel.position.y = height + 0.85;
    this.counterMark.position.set(stall.counter.x, base, stall.counter.z);
    if (this.arrowStallId !== stall.id) {
      this.arrowStallId = stall.id;
      this.paintCounterLabel(stall.name);
    }
  }

  private paintCounterLabel(name: string) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 160;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    if (ctx) {
      ctx.fillStyle = "#ffe56a";
      ctx.beginPath();
      ctx.roundRect(12, 16, 488, 128, 36);
      ctx.fill();
      ctx.fillStyle = "#1c2430";
      ctx.font = "800 72px Nunito, Trebuchet MS, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(name, 256, 82);
    }
    texture.needsUpdate = true;
    const previous = this.counterLabelMat.map;
    this.counterLabelMat.map = texture;
    this.counterLabelMat.needsUpdate = true;
    previous?.dispose();
  }

  private pickupStall() {
    if (this.order.phase !== "to-pickup" || (this.kind !== "eats" && this.kind !== "box")) return null;
    return this.city.shops.find((shop) => shop.spotId === this.order.pickup.id) ?? null;
  }

  private atPickupCounter() {
    const stall = this.pickupStall();
    return stall ? this.atShop(stall) : false;
  }

  private shopHere() {
    if (!this.onFoot || this.sitting) return null;
    return this.city.shops.find((shop) => this.canShop(shop) && this.atShop(shop) && this.lineAllows(shop.id)) ?? null;
  }

  private lineAllows(id: string) {
    if (!id.startsWith("fair-")) return true;
    return atFoodTurn(id, 1);
  }

  private snapFoodLine(who: 1 | 2) {
    const foot = who === 1 ? this.onFoot : this.buddyOnFoot;
    const sitting = who === 1 && !!this.sitting;
    const x = who === 1 ? this.walkerX : this.buddyX;
    const z = who === 1 ? this.walkerZ : this.buddyZ;
    const stop = approachFoodLine(who, x, z, foot && !sitting);
    if (!stop) return;
    if (who === 1) {
      this.walkerX = stop.x;
      this.walkerZ = stop.z;
      this.walkerHeading = 0;
      this.syncWalker(0);
      if (stop.note) {
        this.banner = stop.note;
        this.bannerTime = 2.6;
      }
    } else {
      this.buddyX = stop.x;
      this.buddyZ = stop.z;
      this.buddyHeading = 0;
      this.syncBuddy(0);
      if (stop.note) {
        this.banner2 = stop.note;
        this.bannerTime2 = 2.6;
      }
    }
  }

  private stepOffWheel() {
    const car = takeWheelExitCar();
    if (car < 0 || this.sitting?.venue !== "fair-wheel" || wheelSeatIndex(this.sitting) !== car) return;
    unmountWheelRider(this.walker);
    this.clearSeat();
    this.sitWait = 1.2;
    const exit = wheelExitSpot();
    this.walkerX = exit.x;
    this.walkerZ = exit.z;
    this.walkerHeading = exit.heading;
    this.syncWalker(0);
    this.banner = "The ride is over. You step off at the blue box.";
    this.bannerTime = 2.6;
  }

  private stepOffZoom() {
    if (!takeZoomExit() || this.sitting?.venue !== "fair-zoom") return;
    unmountCometRider(this.walker);
    this.clearSeat();
    this.sitWait = 1.2;
    const exit = zoomExitSpot();
    this.walkerX = exit.x;
    this.walkerZ = exit.z;
    this.walkerHeading = exit.heading;
    this.syncWalker(0);
    this.banner = "The ride is over. You step off at the blue box.";
    this.bannerTime = 2.6;
  }

  private stepOffComet() {
    if (!takeCometExit() || this.sitting?.venue !== "fair-coaster") return;
    unmountCometRider(this.walker);
    this.clearSeat();
    this.sitWait = 1.2;
    const exit = cometExitSpot();
    this.walkerX = exit.x;
    this.walkerZ = exit.z;
    this.walkerHeading = exit.heading;
    this.syncWalker(0);
    this.banner = "The ride is over. You step off at the blue box.";
    this.bannerTime = 2.6;
  }

  private snapCometLine(who: 1 | 2) {
    const foot = who === 1 ? this.onFoot : this.buddyOnFoot;
    const sitting = who === 1 && !!this.sitting;
    const x = who === 1 ? this.walkerX : this.buddyX;
    const z = who === 1 ? this.walkerZ : this.buddyZ;
    const stop = approachCometLine(who, x, z, foot && !sitting);
    if (!stop) return;
    if (who === 1) {
      this.walkerX = stop.x;
      this.walkerZ = stop.z;
      this.walkerHeading = 0;
      this.syncWalker(0);
      if (stop.note) {
        this.banner = stop.note;
        this.bannerTime = 2.2;
      }
      if (stop.board) {
        const seat = claimPlayerCometSeat(1);
        if (seat) this.sitOn(seat);
      }
    } else {
      this.buddyX = stop.x;
      this.buddyZ = stop.z;
      this.buddyHeading = 0;
      this.syncBuddy(0);
      if (stop.note) {
        this.banner2 = stop.note;
        this.bannerTime2 = 2.2;
      }
    }
  }

  private snapZoomLine(who: 1 | 2) {
    const foot = who === 1 ? this.onFoot : this.buddyOnFoot;
    const sitting = who === 1 && !!this.sitting;
    const x = who === 1 ? this.walkerX : this.buddyX;
    const z = who === 1 ? this.walkerZ : this.buddyZ;
    const stop = approachZoomLine(who, x, z, foot && !sitting);
    if (!stop) return;
    if (who === 1) {
      this.walkerX = stop.x;
      this.walkerZ = stop.z;
      this.walkerHeading = 0;
      this.syncWalker(0);
      if (stop.note) {
        this.banner = stop.note;
        this.bannerTime = 2.2;
      }
      if (stop.board) {
        const seat = claimPlayerZoomSeat(1);
        if (seat) this.sitOn(seat);
      }
    } else {
      this.buddyX = stop.x;
      this.buddyZ = stop.z;
      this.buddyHeading = 0;
      this.syncBuddy(0);
      if (stop.note) {
        this.banner2 = stop.note;
        this.bannerTime2 = 2.2;
      }
    }
  }

  private snapWheelLine(who: 1 | 2) {
    const foot = who === 1 ? this.onFoot : this.buddyOnFoot;
    const sitting = who === 1 && !!this.sitting;
    const x = who === 1 ? this.walkerX : this.buddyX;
    const z = who === 1 ? this.walkerZ : this.buddyZ;
    const stop = approachWheelLine(who, x, z, foot && !sitting);
    if (!stop) return;
    if (who === 1) {
      this.walkerX = stop.x;
      this.walkerZ = stop.z;
      this.walkerHeading = 0;
      this.syncWalker(0);
      if (stop.note) {
        this.banner = stop.note;
        this.bannerTime = 2.2;
      }
      if (stop.board) {
        const seat = claimPlayerWheelSeat(1);
        if (seat) this.sitOn(seat);
      }
    } else {
      this.buddyX = stop.x;
      this.buddyZ = stop.z;
      this.buddyHeading = 0;
      this.syncBuddy(0);
      if (stop.note) {
        this.banner2 = stop.note;
        this.bannerTime2 = 2.2;
      }
    }
  }

  private canShop(shop: { id: string; pickup?: boolean; sells?: boolean }) {
    if (shop.pickup && !shop.sells) return false;
    if (shop.pickup && this.pickupStall()?.id === shop.id) return false;
    return true;
  }

  private townRestaurant() {
    if (!this.onFoot) return null;
    return (
      this.city.shops.find(
        (shop) =>
          shop.sells &&
          this.walkerFloor === shop.floor &&
          this.walkerX > shop.minX + 0.6 &&
          this.walkerX < shop.maxX - 0.6 &&
          this.walkerZ > shop.minZ + 0.6 &&
          this.walkerZ < shop.maxZ - 0.6,
      ) ?? null
    );
  }

  private roomShop() {
    if (!this.onFoot) return null;
    return (
      this.city.shops.find(
        (shop) =>
          !shop.pickup &&
          this.walkerX > shop.minX + 0.7 &&
          this.walkerX < shop.maxX - 0.7 &&
          this.walkerZ > shop.minZ + 0.7 &&
          this.walkerZ < shop.maxZ - 0.7,
      ) ?? null
    );
  }

  private noteShops() {
    const inside = this.roomShop();
    const paying = this.shopHere();
    for (const shop of this.city.shops) {
      const arm = shop.clerk.getObjectByName("arm");
      const here =
        this.onFoot &&
        this.walkerFloor === shop.floor &&
        this.walkerX > shop.minX + 0.4 &&
        this.walkerX < shop.maxX - 0.4 &&
        this.walkerZ > shop.minZ + 0.4 &&
        this.walkerZ < shop.maxZ - 0.4;
      if (arm) arm.rotation.x = here ? Math.sin(this.time * 5) * 0.55 : 0;
    }
    const diner = this.townRestaurant();
    if (!inside && !diner) {
      this.shopGreeted = "";
      this.shopPaid = "";
      return;
    }
    if (paying && this.shopPaid !== paying.id) {
      this.shopPaid = paying.id;
      this.shopGreeted = diner?.id ?? "mall";
      this.banner =
        paying.kind === "food"
          ? "Hi! Buy some food, then sit at a table and eat."
          : paying.kind === "hair"
            ? "Hi! Pick a hair style."
            : "Hi! Pick something and pay me here.";
      this.bannerTime = 3;
      return;
    }
    if (diner && this.shopGreeted !== diner.id) {
      this.shopGreeted = diner.id;
      this.banner = `Welcome to ${diner.name}! Buy food at the counter, then sit and eat.`;
      this.bannerTime = 3.2;
      return;
    }
    if (!inside) return;
    if (this.shopGreeted !== "mall") {
      this.shopGreeted = "mall";
      this.banner = "Welcome to the mall! Food is downstairs. Clothes, the salon, and jewelry are upstairs.";
      this.bannerTime = 3.2;
    }
  }

  private noteClerk() {
    const arm = this.city.garageClerk.getObjectByName("arm");
    const inside = this.insideGarage();
    const paying = this.atCounter();
    if (arm) arm.rotation.x = inside ? Math.sin(this.time * 5) * 0.55 : 0;
    if (!inside) {
      this.clerkGreeted = false;
      this.counterGreeted = false;
      return;
    }
    if (paying && !this.counterGreeted) {
      this.counterGreeted = true;
      this.banner = "Hi! Pick a car and pay me here.";
      this.bannerTime = 3;
      return;
    }
    if (!this.clerkGreeted) {
      this.clerkGreeted = true;
      this.banner = "Welcome! Look around, then come to the counter to pay.";
      this.bannerTime = 3.2;
    }
  }

  private parkedAtGarage() {
    if (this.onFoot) return false;
    const dist = Math.hypot(this.vehicle.x - this.city.garage.x, this.vehicle.z - this.city.garage.z);
    return dist < 14 && Math.abs(this.vehicle.speed) < 3;
  }

  private noteGarageDoor() {
    if (this.onAJob() || !this.parkedAtGarage()) {
      this.garageDoorNoted = false;
      return;
    }
    if (this.garageDoorNoted) return;
    this.garageDoorNoted = true;
    this.banner = "The garage is open. Get out, walk in, and pay the salesperson.";
    this.bannerTime = 3.2;
  }

  private parkedAtMall() {
    if (this.onFoot) return false;
    return Math.hypot(this.vehicle.x - this.city.mall.x, this.vehicle.z - this.city.mall.z) < 16 && Math.abs(this.vehicle.speed) < 3;
  }

  private noteMall() {
    if (!this.guidingToMall()) {
      this.mallNoted = false;
      return;
    }
    if (this.mallNoted) return;
    this.mallNoted = true;
    this.banner = this.canBuyNewCar()
      ? "You can buy more at the mall. Follow the blue line. New cars are at the garage too."
      : "You can buy clothes, jewelry, and food at the mall. Follow the blue line.";
    this.bannerTime = 3.4;
  }

  private noteGarage() {
    if (this.guidingToMall() || !this.guidingToGarage()) {
      this.garageNoted = false;
      return;
    }
    if (this.garageNoted) return;
    this.garageNoted = true;
    this.banner = "You can buy a new car! Follow the blue line to the garage.";
    this.bannerTime = 3.2;
  }

  private packOrder(order: Order): SavedOrder | null {
    if (order.phase !== "offer" && order.phase !== "to-pickup" && order.phase !== "to-dropoff") return null;
    return {
      customer: order.customer,
      food: order.food,
      pickupId: order.pickup.id,
      dropoffId: order.dropoff.id,
      pickupName: order.pickup.name,
      dropoffName: order.dropoff.name,
      meters: order.meters,
      pay: order.pay,
      phase: order.phase,
      timeLeft: order.timeLeft,
      timeMax: order.timeMax,
      tripBumps: order.tripBumps,
      cold: order.cold,
      vip: order.vip,
      starBonus: order.starBonus,
    };
  }

  private unpackOrder(saved: SavedOrder): Order | null {
    const pickup = this.city.spots.find((spot) => spot.id === saved.pickupId);
    const dropoff = this.city.spots.find((spot) => spot.id === saved.dropoffId);
    if (!pickup || !dropoff) return null;
    return {
      customer: saved.customer,
      food: saved.food,
      pickup,
      dropoff,
      meters: saved.meters,
      pay: saved.pay,
      phase: saved.phase,
      timeLeft: saved.timeLeft,
      timeMax: Math.max(1, saved.timeMax),
      celebrate: 0,
      tripBumps: saved.tripBumps,
      cold: saved.cold,
      vip: saved.vip,
      starBonus: saved.starBonus,
    };
  }

  private parkAt(vehicle: Vehicle, x: number, z: number, heading: number) {
    placeVehicle(vehicle, x, z);
    vehicle.heading = heading;
    vehicle.root.rotation.y = heading;
  }

  private rideExit(venue: string) {
    if (venue === "fair-wheel") return wheelExitSpot();
    if (venue === "fair-zoom") return zoomExitSpot();
    if (venue === "fair-coaster") return cometExitSpot();
    if (venue === "fair-chair") return chairExitSpot();
    return null;
  }

  private matchingSeat(saved: SavedSeat) {
    let best: CafeSeat | null = null;
    let bestDist = 2.4;
    for (const seat of this.city.seats) {
      if (!seat.free || seat.venue !== saved.venue || seat.floor !== saved.floor) continue;
      const dist = Math.hypot(seat.x - saved.x, seat.z - saved.z);
      if (dist < bestDist) {
        best = seat;
        bestDist = dist;
      }
    }
    return best;
  }

  private applySaved(saved: SavedPlay) {
    this.ordersOff = saved.ordersOff;
    this.ordersOff2 = saved.ordersOff2;
    this.fairTicket = saved.fairTicket;
    this.fairTicket2 = saved.fairTicket2;
    this.parkAt(this.vehicle, saved.carX, saved.carZ, saved.carHeading);
    this.onFoot = saved.onFoot;
    this.walkerX = saved.walkerX;
    this.walkerZ = saved.walkerZ;
    this.walkerHeading = saved.walkerHeading;
    this.walkerFloor = saved.walkerFloor;
    const exit = saved.seat ? this.rideExit(saved.seat.venue) : null;
    if (exit) {
      this.onFoot = true;
      this.walkerX = exit.x;
      this.walkerZ = exit.z;
      this.walkerHeading = exit.heading;
      this.walkerFloor = 0;
    }
    this.walker.visible = this.onFoot;
    if (this.twoPlayer) {
      this.parkAt(this.buddy, saved.buddyCarX, saved.buddyCarZ, saved.buddyCarHeading);
      this.buddyOnFoot = saved.buddyOnFoot;
      this.buddyX = saved.buddyX;
      this.buddyZ = saved.buddyZ;
      this.buddyHeading = saved.buddyHeading;
      this.buddyFloor = saved.buddyFloor;
      this.buddyWalker.visible = this.buddyOnFoot;
      if (this.buddyOnFoot) this.syncBuddy(0);
    }
    const order = saved.order ? this.unpackOrder(saved.order) : null;
    if (order) {
      this.order = order;
      this.lastSpots = [order.pickup.id, order.dropoff.id];
    }
    const order2 = saved.order2 ? this.unpackOrder(saved.order2) : null;
    if (order2) {
      this.order2 = order2;
      this.lastSpots2 = [order2.pickup.id, order2.dropoff.id];
    }
    if (saved.seat && !exit) {
      const found = this.matchingSeat(saved.seat);
      if (found) {
        this.onFoot = true;
        this.walker.visible = true;
        this.sitOn(found);
      }
    }
    if (this.onFoot) {
      this.syncWalker(0);
      this.refreshRoofs();
    } else this.showRoofs();
    this.leftTheStart = true;
    this.resumeGrace = 1.6;
    this.banner = exit ? "The ride is over. You are at the exit." : "You are back where you left off.";
    this.bannerTime = 2.8;
    if (this.twoPlayer) {
      this.banner2 = "Player 2 is back too.";
      this.bannerTime2 = 2.8;
    }
  }

  private approachPoint(id: string, fallback: { x: number; z: number }) {
    const mallStop = id === "pizza" || id === "taco" || id === "burger" || id === "noodle" || id === "smoothie";
    const park = this.city.parks.find((item) => item.id === (mallStop ? "mall" : id));
    return park ?? fallback;
  }

  toggleChair() {
    if (this.sitting) this.standUp();
    else this.sitDown();
  }

  private pressGameItem(event: PointerEvent, side: 1 | 2) {
    if ((side === 1 && this.hold1) || (side === 2 && this.hold2)) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const split = this.twoPlayer;
    const localW = split ? rect.width / 2 : rect.width;
    const originX = split && side === 2 ? rect.left + rect.width / 2 : rect.left;
    const ndcX = ((event.clientX - originX) / localW) * 2 - 1;
    const ndcY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    if (ndcX < -1 || ndcX > 1) return;
    this.pointerNdc.set(ndcX, ndcY);
    const camera = split && side === 2 ? this.camera2 : this.camera;
    this.raycaster.setFromCamera(this.pointerNdc, camera);
    const hit = this.raycaster.intersectObjects(fairPressMeshes(), false)[0];
    if (!hit) return;
    const info = hit.object.userData.fairPress as { stall: number; role: string; target?: number } | undefined;
    if (!info) return;
    const stall = fairStalls()[info.stall];
    if (!stall) return;
    if (!this.onFoot) {
      this.banner = "Get out and walk up to press the game.";
      this.bannerTime = 1.6;
      return;
    }
    if (this.onAJob()) {
      this.banner = "Finish the delivery before you play.";
      this.bannerTime = 1.6;
      return;
    }
    if (Math.hypot(this.walkerX - stall.seat.x, this.walkerZ - stall.seat.z) > 6) {
      this.banner = "Walk up to the seat, then press a needle or a ring.";
      this.bannerTime = 1.6;
      return;
    }
    if (!this.sitting) this.sitOn(stall.seat);
    const line = pressFairItem(info.stall, info.role === "target" ? (info.target ?? null) : null);
    if (!line) return;
    this.banner = line;
    this.bannerTime = 1.5;
  }

  private nearbySeat() {
    if (!this.onFoot || this.sitting || this.onAJob()) return null;
    let best: CafeSeat | null = null;
    let bestDist = 1.9;
      for (const seat of this.city.seats) {
      if (!seat.free || seat.floor !== this.walkerFloor) continue;
      if (seat.y !== undefined && Math.abs(seat.y - this.walkerFloor * FLOOR_H) > 2.6) continue;
      const dist = Math.hypot(this.walkerX - seat.x, this.walkerZ - seat.z);
      if (dist < bestDist) {
        best = seat;
        bestDist = dist;
      }
    }
    return best;
  }

  private sitDown() {
    const seat = this.nearbySeat();
    if (!seat) return;
    this.sitOn(seat);
  }

  private sitOn(seat: CafeSeat) {
    if (this.sitting) return;
    seat.free = false;
    this.sitting = seat;
    this.walkerX = seat.x;
    this.walkerZ = seat.z;
    this.walkerHeading = seat.heading;
    this.walkerFloor = seat.floor;
    poseSitting(this.walker, true);
    if (seat.venue === "fair-wheel") mountWheelRider(seat, this.walker);
    if (seat.venue === "fair-zoom" || seat.venue === "fair-coaster") mountCometRider(seat, this.walker);
    if (seat.venue === "fair-chair") mountChairRider(seat, this.walker);
    const ride =
      seat.venue === "fair-wheel"
        ? "You get on the Ferris wheel. Step off at the exit on the other side."
        : seat.venue === "fair-zoom"
          ? "You hop into a Spinning Tornado car. The worker will start the ride."
          : seat.venue === "fair-coaster"
            ? "You sit on top of the comet car. The worker will start the ride."
          : seat.venue === "fair-chair"
            ? "You sit in a spinning chair. Hold on!"
          : seat.venue === "fair-spin"
            ? "You hop in the cup and it starts to spin!"
            : seat.venue === "fair-play"
              ? (fairStalls().find((stall) => stall.seat === seat)?.how ?? "Press the pieces to play.")
              : seat.venue === "fair-game"
                  ? "You play the game. Press Stand up when you are done."
                  : null;
    this.banner = ride ?? (this.bag.size > 0 ? "You sit down. Eat something from your bag." : "You sit down. Buy a snack if you want to eat.");
    this.bannerTime = 2.4;
  }

  private standUp() {
    if (!this.sitting) return;
    const seat = this.sitting;
    if ((seat.venue === "fair-zoom" && zoomRideOn()) || (seat.venue === "fair-coaster" && cometRideOn())) {
      this.banner = "Wait until the worker stops the ride.";
      this.bannerTime = 1.6;
      return;
    }
    if (seat.venue !== "fair-chair" && (seat.y ?? 0) > 2.8) {
      this.banner = "Wait until the ride brings you down.";
      this.bannerTime = 1.6;
      return;
    }
    if (seat.venue === "fair-wheel") unmountWheelRider(this.walker);
    if (seat.venue === "fair-zoom" || seat.venue === "fair-coaster") unmountCometRider(this.walker);
    if (seat.venue === "fair-chair") unmountChairRider(this.walker);
    this.clearSeat();
    this.sitWait = 0.8;
    if (seat.venue === "fair-wheel" || seat.venue === "fair-zoom" || seat.venue === "fair-coaster" || seat.venue === "fair-chair") {
      const exit = seat.venue === "fair-chair" ? chairExitSpot() : seat.venue === "fair-coaster" ? cometExitSpot() : seat.venue === "fair-zoom" ? zoomExitSpot() : wheelExitSpot();
      this.walkerX = exit.x;
      this.walkerZ = exit.z;
      this.walkerHeading = exit.heading;
      this.syncWalker(0);
      this.banner = "You step off at the exit.";
      this.bannerTime = 1.6;
      return;
    }
    const options = [
      [Math.sin(seat.heading), Math.cos(seat.heading)],
      [-Math.sin(seat.heading), -Math.cos(seat.heading)],
      [-Math.cos(seat.heading), Math.sin(seat.heading)],
      [Math.cos(seat.heading), -Math.sin(seat.heading)],
    ];
    for (const dist of [0.9, 1.4]) {
      for (const [ox, oz] of options) {
        const x = seat.x + ox * dist;
        const z = seat.z + oz * dist;
        if (!this.blocked(x, z)) {
          this.walkerX = x;
          this.walkerZ = z;
          this.syncWalker(0);
          this.banner = "You stand up.";
          this.bannerTime = 1.2;
          return;
        }
      }
    }
    this.syncWalker(0);
    this.banner = "You stand up.";
    this.bannerTime = 1.2;
  }

  private clearSeat() {
    if (!this.sitting) return;
    this.sitting.free = true;
    this.sitting = null;
    this.enjoyLeft = 0;
    poseSitting(this.walker, false);
    const arm = this.walker.getObjectByName("arm");
    if (arm) arm.rotation.x = 0;
  }

  getOut() {
    if (this.onFoot) {
      this.leaveLine(1);
      return;
    }
    if (Math.abs(this.vehicle.speed) > 3) return;
    this.walkerFloor = 0;
    const heading = this.vehicle.heading;
    const sides = [
      [Math.sin(heading), Math.cos(heading)],
      [-Math.cos(heading), Math.sin(heading)],
      [Math.cos(heading), -Math.sin(heading)],
      [-Math.sin(heading), -Math.cos(heading)],
    ];
    let placed = false;
    for (const [ox, oz] of sides) {
      const x = this.vehicle.x + ox * 2.4;
      const z = this.vehicle.z + oz * 2.4;
      if (!this.blocked(x, z)) {
        this.walkerX = x;
        this.walkerZ = z;
        placed = true;
        break;
      }
    }
    if (!placed) {
      this.walkerX = this.vehicle.x - Math.sin(heading) * 2.4;
      this.walkerZ = this.vehicle.z - Math.cos(heading) * 2.4;
    }
    this.walkerHeading = heading;
    this.vehicle.speed = 0;
    this.onFoot = true;
    this.walker.visible = true;
    this.syncWalker(0);
    this.banner = "Walk through a door. Get in when you are back at the car.";
    this.bannerTime = 2.6;
  }

  getInCar() {
    if (!this.onFoot) return;
    this.clearSeat();
    if (Math.hypot(this.walkerX - this.vehicle.x, this.walkerZ - this.vehicle.z) > 4.2) return;
    this.onFoot = false;
    this.walker.visible = false;
    this.showRoofs();
    this.banner = "Back in the car.";
    this.bannerTime = 1.4;
  }

  private stepBuddyWalker(dt: number) {
    const steer = (this.input2.left ? 1 : 0) - (this.input2.right ? 1 : 0);
    let speed = 0;
    if (this.input2.gas && !this.input2.brake) speed = 10;
    else if (this.input2.brake && !this.input2.gas) speed = -5.6;
    if (Math.abs(speed) > 0.1) this.buddyHeading += steer * 2.5 * dt * Math.sign(speed);
    else this.buddyHeading += steer * 2.2 * dt;
    this.buddyX += Math.sin(this.buddyHeading) * speed * dt;
    this.buddyZ += Math.cos(this.buddyHeading) * speed * dt;
    for (let pass = 0; pass < 2; pass += 1) {
      for (const box of this.city.colliders) {
        if (!this.onThisFloor(box, this.buddyFloor * FLOOR_H)) continue;
        const next = pushCircle(this.buddyX, this.buddyZ, 0.4, box);
        this.buddyX = next.x;
        this.buddyZ = next.z;
      }
    }
    const stair = this.city.stairs.find(
      (step) => step.floor === this.buddyFloor && Math.hypot(this.buddyX - step.x, this.buddyZ - step.z) < 1.15,
    );
    if (stair) {
      this.buddyFloor = stair.toFloor;
      this.buddyX = stair.destX;
      this.buddyZ = stair.destZ;
    }
    this.syncBuddy(Math.abs(speed));
  }

  private syncBuddy(speed: number) {
    const bob = Math.abs(Math.sin(this.time * 10 + 1)) * (speed > 0.2 ? 0.06 : 0);
    this.buddyWalker.position.set(this.buddyX, this.buddyFloor * FLOOR_H + bob, this.buddyZ);
    this.buddyWalker.rotation.y = this.buddyHeading;
  }

  private refreshRoofs() {
    const here = this.onFoot ? this.insideRoom(this.walkerX, this.walkerZ) : null;
    const there = this.buddyOnFoot ? this.insideRoom(this.buddyX, this.buddyZ) : null;
    for (const room of this.city.rooms) room.roof.visible = room !== here && room !== there;
  }

  private stepWalker(dt: number) {
    if (this.sitting) {
      this.walkerX = this.sitting.x;
      this.walkerZ = this.sitting.z;
      this.walkerHeading = this.sitting.heading;
      this.walkerFloor = this.sitting.floor;
      const arm = this.walker.getObjectByName("arm");
      if (arm) arm.rotation.x = this.enjoyLeft > 0 ? -1.15 : -0.35;
      if (this.enjoyLeft > 0) this.enjoyLeft = Math.max(0, this.enjoyLeft - dt);
      this.syncWalker(0);
      const here = this.insideRoom(this.walkerX, this.walkerZ);
      for (const room of this.city.rooms) room.roof.visible = room !== here;
      return;
    }
    const steer = (this.input.left ? 1 : 0) - (this.input.right ? 1 : 0);
    let speed = 0;
    if (this.input.gas && !this.input.brake) speed = 10;
    else if (this.input.brake && !this.input.gas) speed = -5.6;
    if (Math.abs(speed) > 0.1) this.walkerHeading += steer * 2.5 * dt * Math.sign(speed);
    else this.walkerHeading += steer * 2.2 * dt;
    this.walkerX += Math.sin(this.walkerHeading) * speed * dt;
    this.walkerZ += Math.cos(this.walkerHeading) * speed * dt;
    for (let pass = 0; pass < 2; pass += 1) {
      for (const box of this.city.colliders) {
        if (!this.onThisFloor(box, this.walkerFloor * FLOOR_H)) continue;
        const next = pushCircle(this.walkerX, this.walkerZ, 0.4, box);
        this.walkerX = next.x;
        this.walkerZ = next.z;
      }
    }
    if (this.stairWait > 0) this.stairWait -= dt;
    else {
      const stair = this.city.stairs.find(
        (step) => step.floor === this.walkerFloor && Math.hypot(this.walkerX - step.x, this.walkerZ - step.z) < 1.15,
      );
      if (stair) {
        this.walkerFloor = stair.toFloor;
        this.walkerX = stair.destX;
        this.walkerZ = stair.destZ;
        this.stairWait = 0.7;
        this.banner = stair.toFloor > stair.floor ? "Upstairs." : "Downstairs.";
        this.bannerTime = 1.2;
      }
    }
    if (this.sitWait > 0) this.sitWait -= dt;
    else if (!this.onAJob()) {
      const chair = this.city.seats.find(
        (seat) =>
          seat.venue !== "your-house" &&
          seat.venue !== "house-2" &&
          seat.venue !== "fair-wheel" &&
          seat.venue !== "fair-zoom" &&
          seat.venue !== "fair-coaster" &&
          seat.free &&
          seat.floor === this.walkerFloor &&
          (seat.y === undefined || Math.abs(seat.y - this.walkerFloor * FLOOR_H) <= 2.6) &&
          Math.hypot(this.walkerX - seat.x, this.walkerZ - seat.z) < 1.15,
      );
      if (chair) this.sitOn(chair);
    }
    if (this.sitWait <= 0) {
      const boarding = wheelPadSeat(this.walkerX, this.walkerZ);
      if (boarding === "ride") {
        if (this.banner !== "The wheel is turning. Wait for a car to stop.") {
          this.banner = "The wheel is turning. Wait for a car to stop.";
          this.bannerTime = 2.2;
        }
      } else if (boarding === "moving") {
        if (this.banner !== "The next car is coming down.") {
          this.banner = "The next car is coming down.";
          this.bannerTime = 1.8;
        }
      } else if (boarding === "yours") {
        if (this.banner !== "Your car is coming down.") {
          this.banner = "Your car is coming down.";
          this.bannerTime = 1.8;
        }
      } else if (boarding) {
        this.sitOn(boarding);
      }
    }
    this.syncWalker(Math.abs(speed));
    const here = this.insideRoom(this.walkerX, this.walkerZ);
    for (const room of this.city.rooms) room.roof.visible = room !== here;
  }

  private syncWalker(speed: number) {
    if (this.sitting?.venue === "fair-wheel" || this.sitting?.venue === "fair-zoom" || this.sitting?.venue === "fair-coaster" || this.sitting?.venue === "fair-chair") return;
    const bob = Math.abs(Math.sin(this.time * 10)) * (speed > 0.2 ? 0.06 : 0);
    const lift = this.sitting?.lift ?? 0;
    const feet = this.sitting?.y ?? this.walkerFloor * FLOOR_H + lift;
    this.walker.position.set(this.walkerX, feet + bob, this.walkerZ);
    this.walker.rotation.y = this.walkerHeading;
  }

  private stepDiners(dt: number) {
    for (const diner of [...this.city.diners]) {
      if (this.isDown(diner.mesh)) continue;
      if (diner.phase === "eat") {
        diner.left -= dt;
        const arm = diner.mesh.getObjectByName("arm");
        if (arm) arm.rotation.x = -0.85 + Math.sin(this.time * 2.4 + diner.x) * 0.18;
        diner.mesh.position.set(diner.x, diner.floor * FLOOR_H, diner.z);
        diner.mesh.rotation.y = diner.heading;
        if (diner.left <= 0) this.dinerLeave(diner);
        continue;
      }
      const goal = diner.path[diner.index];
      if (!goal) {
        this.finishDinerLeg(diner);
        continue;
      }
      if (this.moveDiner(diner, dt, goal)) {
        diner.index += 1;
        diner.stuck = 0;
        if (diner.index >= diner.path.length) this.finishDinerLeg(diner);
      }
      if (
        diner.phase === "leave" &&
        diner.holding &&
        Math.hypot(diner.x - diner.seat.x, diner.z - diner.seat.z) > 1.25
      ) {
        diner.seat.free = true;
        diner.holding = false;
      }
    }
    this.inviteDiners();
  }

  private moveDiner(diner: (typeof this.city.diners)[number], dt: number, goal: { x: number; z: number }) {
    const dx = goal.x - diner.x;
    const dz = goal.z - diner.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.45) return true;
    const step = Math.min(dist, 1.7 * dt);
    let nx = diner.x + (dx / dist) * step;
    let nz = diner.z + (dz / dist) * step;
    const feet = diner.floor * FLOOR_H;
    for (let pass = 0; pass < 2; pass += 1) {
      for (const box of this.city.colliders) {
        if (!this.onThisFloor(box, feet)) continue;
        const next = pushCircle(nx, nz, 0.35, box);
        nx = next.x;
        nz = next.z;
      }
    }
    const moved = Math.hypot(nx - diner.x, nz - diner.z);
    diner.stuck = moved < 0.01 ? diner.stuck + dt : 0;
    if (diner.stuck > 2) {
      diner.x = goal.x;
      diner.z = goal.z;
      diner.stuck = 0;
      diner.mesh.position.set(diner.x, feet, diner.z);
      return true;
    }
    diner.x = nx;
    diner.z = nz;
    diner.heading = Math.atan2(dx, dz);
    const bob = Math.abs(Math.sin(this.time * 8 + diner.x)) * 0.045;
    diner.mesh.position.set(diner.x, feet + bob, diner.z);
    diner.mesh.rotation.y = diner.heading;
    const arm = diner.mesh.getObjectByName("arm");
    if (arm) arm.rotation.x = Math.sin(this.time * 8 + diner.z) * 0.35;
    return false;
  }

  private finishDinerLeg(diner: (typeof this.city.diners)[number]) {
    if (diner.phase === "walk") {
      diner.phase = "eat";
      diner.left = 120;
      diner.x = diner.seat.x;
      diner.z = diner.seat.z;
      diner.heading = diner.seat.heading;
      diner.floor = diner.seat.floor;
      poseSitting(diner.mesh, true);
      diner.mesh.position.set(diner.x, diner.floor * FLOOR_H, diner.z);
      diner.mesh.rotation.y = diner.heading;
      return;
    }
    if (diner.holding) {
      diner.seat.free = true;
      diner.holding = false;
    }
    this.scene.remove(diner.mesh);
    const index = this.city.diners.indexOf(diner);
    if (index >= 0) this.city.diners.splice(index, 1);
  }

  private dinerLeave(diner: (typeof this.city.diners)[number]) {
    diner.phase = "leave";
    poseSitting(diner.mesh, false);
    const arm = diner.mesh.getObjectByName("arm");
    if (arm) arm.rotation.x = 0;
    diner.path = diner.seat.venue === "fairbites"
      ? [
          { x: 80, z: 168 },
          { x: diner.seat.x < 80 ? 108 : 150, z: diner.seat.x < 80 ? 188 : 176 },
          { x: diner.seat.z > 200 ? 112 : 186, z: diner.seat.z > 200 ? 246 : 214 },
        ]
      : [diner.seat.inside, diner.seat.door];
    diner.index = 0;
    diner.stuck = 0;
  }

  private inviteDiners() {
    const venues = new Set(this.city.seats.map((seat) => seat.venue));
    for (const venue of venues) {
      const until = this.dinerGap.get(venue) ?? 0;
      if (until > this.time) continue;
      if (this.city.diners.some((diner) => diner.seat.venue === venue && diner.phase === "walk")) continue;
      const open = this.city.seats.filter((seat) => seat.venue === venue && seat.free && !seat.saved);
      const seat = open[Math.floor(Math.random() * open.length)];
      if (!seat) continue;
      this.spawnDiner(seat);
      this.dinerGap.set(venue, this.time + 2.5);
    }
  }

  private spawnDiner(seat: CafeSeat) {
    const shirts = [0x4c8dff, 0xf2d34b, 0x49b36a, 0xe25b5b, 0xb07be0, 0xf48fb1];
    const hairs = ["bun", "long", "short", "ponytail", "curly", "pigtails", "buzz", "spiky"];
    const mesh = makePerson(shirts[Math.floor(Math.random() * shirts.length)] ?? 0x4c8dff);
    setHair(mesh, hairs[Math.floor(Math.random() * hairs.length)] ?? "short");
    mesh.position.set(seat.door.x, seat.floor * FLOOR_H, seat.door.z);
    this.scene.add(mesh);
    seat.free = false;
    this.city.diners.push({
      mesh,
      x: seat.door.x,
      z: seat.door.z,
      floor: seat.floor,
      heading: 0,
      phase: "walk",
      seat,
      holding: true,
      left: 120,
      path: [seat.inside, { x: seat.x, z: seat.z }],
      index: 0,
      stuck: 0,
    });
  }

  private stepResidents(dt: number) {
    for (const person of this.city.residents) {
      if (this.isDown(person.mesh)) continue;
      const goal = person.spots[person.index];
      if (!goal) continue;
      const dx = goal.x - person.x;
      const dz = goal.z - person.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.4) {
        if (person.sitting) {
          person.sitting = false;
          poseSitting(person.mesh, false);
        }
        const step = Math.min(dist, 1.3 * dt);
        let nx = person.x + (dx / dist) * step;
        let nz = person.z + (dz / dist) * step;
        for (const box of this.city.colliders) {
          if (!this.onThisFloor(box, 0)) continue;
          const next = pushCircle(nx, nz, 0.35, box);
          nx = next.x;
          nz = next.z;
        }
        nx = Math.min(person.maxX, Math.max(person.minX, nx));
        nz = Math.min(person.maxZ, Math.max(person.minZ, nz));
        const moved = Math.hypot(nx - person.x, nz - person.z);
        person.stuck = moved < 0.01 ? person.stuck + dt : 0;
        if (person.stuck > 1.6) {
          nx = goal.x;
          nz = goal.z;
          person.stuck = 0;
        }
        person.x = nx;
        person.z = nz;
        person.heading = Math.atan2(dx, dz);
        const bob = Math.abs(Math.sin(this.time * 8 + person.x)) * 0.04;
        person.mesh.position.set(person.x, bob, person.z);
        person.mesh.rotation.y = person.heading;
        const arm = person.mesh.getObjectByName("arm");
        if (arm) arm.rotation.x = Math.sin(this.time * 8) * 0.35;
        continue;
      }
      person.x = goal.x;
      person.z = goal.z;
      person.heading = goal.heading;
      if (goal.sit && !person.sitting) {
        person.sitting = true;
        poseSitting(person.mesh, true);
        person.left = 16 + Math.random() * 20;
      }
      person.mesh.position.set(person.x, 0, person.z);
      person.mesh.rotation.y = person.heading;
      const arm = person.mesh.getObjectByName("arm");
      if (arm) arm.rotation.x = person.sitting ? -0.45 : 0;
      person.left -= dt;
      if (person.left <= 0) {
        person.index = (person.index + 1) % person.spots.length;
        person.left = 4;
        person.sitting = false;
        poseSitting(person.mesh, false);
      }
    }
  }

  private stepTraffic(dt: number) {
    const playerX = this.onFoot ? this.walkerX : this.vehicle.x;
    const playerZ = this.onFoot ? this.walkerZ : this.vehicle.z;
    const playerHeading = this.onFoot ? this.walkerHeading : this.vehicle.heading;
    const px = Math.sin(playerHeading);
    const pz = Math.cos(playerHeading);
    for (const car of this.city.traffic) {
      if (this.pull?.car === car) continue;
      const goal = car.path[car.index];
      if (!goal) continue;
      const dx = goal.x - car.x;
      const dz = goal.z - car.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 1.8) {
        car.index = (car.index + 1) % car.path.length;
        continue;
      }
      const desired = Math.atan2(dx, dz);
      let turn = desired - car.heading;
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      car.heading += Math.max(-2.1 * dt, Math.min(2.1 * dt, turn));
      const fx = Math.sin(car.heading);
      const fz = Math.cos(car.heading);
      let speed = car.cruise;
      const ahead = (ox: number, oz: number, reach: number, wide: number) => {
        const ax = ox - car.x;
        const az = oz - car.z;
        const forward = ax * fx + az * fz;
        const side = Math.abs(ax * fz - az * fx);
        return forward > 0.5 && forward < reach && side < wide;
      };
      const toPlayerX = car.x - playerX;
      const toPlayerZ = car.z - playerZ;
      const playerForward = toPlayerX * px + toPlayerZ * pz;
      if (this.hornAlert > 0 && playerForward > 0 && playerForward < 16 && Math.hypot(toPlayerX, toPlayerZ) < 18) {
        speed = Math.min(speed, 1.4);
      }
      const toBuddyX = car.x - this.buddy.x;
      const toBuddyZ = car.z - this.buddy.z;
      const buddyForward = toBuddyX * Math.sin(this.buddy.heading) + toBuddyZ * Math.cos(this.buddy.heading);
      if (this.hornAlert2 > 0 && buddyForward > 0 && buddyForward < 16 && Math.hypot(toBuddyX, toBuddyZ) < 18) {
        speed = Math.min(speed, 1.4);
      }
      if (lightSaysStop(car.x, car.z, fx, fz, this.time)) speed = 0;
      if (ahead(playerX, playerZ, this.onFoot ? 6 : 9, this.onFoot ? 1.6 : 2.4)) speed = 0;
      if (this.twoPlayer && ahead(this.buddy.x, this.buddy.z, 9, 2.4)) speed = 0;
      for (const other of this.city.traffic) {
        if (other !== car && ahead(other.x, other.z, 8, 2.4)) speed = Math.min(speed, other.speed * 0.8);
      }
      car.speed += (speed - car.speed) * Math.min(1, dt * 3.2);
      car.x += Math.sin(car.heading) * car.speed * dt;
      car.z += Math.cos(car.heading) * car.speed * dt;
      const gap = Math.hypot(car.x - playerX, car.z - playerZ);
      if (!this.onFoot && gap < 2.4) {
        const push = Math.max(0.2, gap);
        this.vehicle.x += ((this.vehicle.x - car.x) / push) * 0.12;
        this.vehicle.z += ((this.vehicle.z - car.z) / push) * 0.12;
        this.vehicle.speed *= 0.65;
        this.vehicle.root.position.set(this.vehicle.x, this.vehicle.root.position.y, this.vehicle.z);
        car.speed = 0;
      }
      if (this.twoPlayer) {
        const buddyGap = Math.hypot(car.x - this.buddy.x, car.z - this.buddy.z);
        if (buddyGap < 2.4) {
          const push = Math.max(0.2, buddyGap);
          this.buddy.x += ((this.buddy.x - car.x) / push) * 0.12;
          this.buddy.z += ((this.buddy.z - car.z) / push) * 0.12;
          this.buddy.speed *= 0.65;
          this.buddy.root.position.set(this.buddy.x, this.buddy.root.position.y, this.buddy.z);
          car.speed = 0;
        }
      }
      car.mesh.position.set(car.x, 0, car.z);
      car.mesh.rotation.y = car.heading;
      const spin = car.speed * dt * 2.2;
      for (const wheel of car.wheels) wheel.rotateX(spin);
    }
  }

  private watchStreets(dt: number) {
    this.fineWait1 = Math.max(0, this.fineWait1 - dt);
    this.fineWait2 = Math.max(0, this.fineWait2 - dt);
    this.yellWait1 = Math.max(0, this.yellWait1 - dt);
    this.yellWait2 = Math.max(0, this.yellWait2 - dt);
    if (this.pull) {
      this.stepPull(dt);
      return;
    }
    this.noticeDriver(1);
    if (!this.pull) this.noticeDriver(2);
  }

  private markRoad(who: 1 | 2) {
    const car = who === 1 ? this.vehicle : this.buddy;
    const prev = who === 1 ? this.roadPrev1 : this.roadPrev2;
    prev.x = car.x;
    prev.z = car.z;
  }

  private noticeDriver(who: 1 | 2) {
    if (who === 2 && !this.twoPlayer) return;
    const vehicle = who === 1 ? this.vehicle : this.buddy;
    const prev = who === 1 ? this.roadPrev1 : this.roadPrev2;
    const x0 = prev.x;
    const z0 = prev.z;
    prev.x = vehicle.x;
    prev.z = vehicle.z;
    if ((who === 1 ? this.fineWait1 : this.fineWait2) > 0) return;
    if (who === 1 ? this.hold1 : this.hold2) return;
    const onFoot = who === 1 ? this.onFoot : this.buddyOnFoot;
    if (onFoot) return;
    const speed = Math.abs(vehicle.speed);
    const red = speed > 4.5 && ranRedLight(x0, z0, vehicle.x, vehicle.z, this.time);
    const hit = speed > 1.2 ? this.citizenHit(vehicle.x, vehicle.z) : null;
    if (hit) this.knockCitizen(who, hit);
    if (!red) return;
    const cop = this.copWhoSees(vehicle.x, vehicle.z);
    if (!cop) return;
    this.pull = { who, car: cop, caught: false, timer: 0, fined: false };
  }

  private citizenHit(x: number, z: number) {
    let best: { mesh: THREE.Group; heading: number; x: number; z: number; feet: number } | null = null;
    let bestDist = 2.1;
    const consider = (px: number, pz: number, mesh: THREE.Group, heading: number, feet: number) => {
      const dist = Math.hypot(px - x, pz - z);
      if (dist >= bestDist) return;
      bestDist = dist;
      best = { mesh, heading, x: px, z: pz, feet };
    };
    for (const person of this.city.people) consider(person.x, person.z, person.mesh, person.heading, person.y);
    for (const resident of this.city.residents) consider(resident.x, resident.z, resident.mesh, resident.heading, 0);
    for (const diner of this.city.diners) consider(diner.x, diner.z, diner.mesh, diner.heading, diner.floor * FLOOR_H);
    return best;
  }

  private knockCitizen(who: 1 | 2, hit: { mesh: THREE.Group; heading: number; x: number; z: number; feet: number }) {
    if (this.isDown(hit.mesh)) return;
    poseSitting(hit.mesh, false);
    const bubble = this.makeYellBubble();
    const tumble = { ...hit, left: 3.2, bubble };
    this.tumbles.push(tumble);
    this.poseTumble(tumble);
    if (who === 2) {
      if (this.yellWait2 <= 0) this.yellWait2 = 3.6;
    } else if (this.yellWait1 <= 0) this.yellWait1 = 3.6;
  }

  private isDown(mesh: THREE.Group) {
    return this.tumbles.some((item) => item.mesh === mesh);
  }

  private stepTumbles(dt: number) {
    const still = [];
    for (const tumble of this.tumbles) {
      tumble.left -= dt;
      if (tumble.left <= 0) {
        this.clearTumble(tumble);
        continue;
      }
      this.poseTumble(tumble);
      still.push(tumble);
    }
    this.tumbles = still;
  }

  private poseTumble(tumble: (typeof this.tumbles)[number]) {
    const fallen = Math.min(1, (3.2 - tumble.left) / 0.22);
    tumble.mesh.rotation.order = "YXZ";
    tumble.mesh.rotation.y = tumble.heading;
    tumble.mesh.rotation.x = fallen * (Math.PI / 2);
    tumble.mesh.rotation.z = 0;
    tumble.mesh.position.set(tumble.x, tumble.feet, tumble.z);
    const talking = tumble.left <= 2.2;
    tumble.bubble.visible = talking;
    if (!talking) return;
    tumble.bubble.position.set(
      tumble.x + Math.sin(tumble.heading) * 0.55,
      tumble.feet + 1.55,
      tumble.z + Math.cos(tumble.heading) * 0.55,
    );
  }

  private clearTumble(tumble: (typeof this.tumbles)[number]) {
    tumble.mesh.rotation.order = "XYZ";
    tumble.mesh.rotation.x = 0;
    tumble.mesh.rotation.z = 0;
    tumble.mesh.position.set(tumble.x, tumble.feet, tumble.z);
    this.scene.remove(tumble.bubble);
    const material = tumble.bubble.material;
    material.map?.dispose();
    material.dispose();
  }

  private makeYellBubble() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 280;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#1c2430";
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.roundRect(20, 16, 984, 176, 48);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(168, 184);
      ctx.lineTo(210, 258);
      ctx.lineTo(262, 184);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(166, 168, 100, 24);
      ctx.beginPath();
      ctx.moveTo(168, 188);
      ctx.lineTo(210, 258);
      ctx.lineTo(262, 188);
      ctx.stroke();
      ctx.fillStyle = "#1c2430";
      ctx.font = "900 64px Nunito, Trebuchet MS, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("HEY! I'M WALKING HERE!", 512, 104);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const bubble = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }),
    );
    bubble.scale.set(4.4, 1.2, 1);
    bubble.visible = false;
    this.scene.add(bubble);
    return bubble;
  }

  private copWhoSees(x: number, z: number) {
    let best: TrafficCar | null = null;
    let bestDist = 72;
    for (const car of this.city.traffic) {
      if (!car.police) continue;
      const dx = x - car.x;
      const dz = z - car.z;
      const dist = Math.hypot(dx, dz);
      if (dist > bestDist) continue;
      const ahead = dx * Math.sin(car.heading) + dz * Math.cos(car.heading);
      if (dist > 18 && ahead < -4) continue;
      best = car;
      bestDist = dist;
    }
    return best;
  }

  private stepPull(dt: number) {
    const pull = this.pull;
    if (!pull) return;
    const vehicle = pull.who === 1 ? this.vehicle : this.buddy;
    const onFoot = pull.who === 1 ? this.onFoot : this.buddyOnFoot;
    const px = onFoot ? (pull.who === 1 ? this.walkerX : this.buddyX) : vehicle.x;
    const pz = onFoot ? (pull.who === 1 ? this.walkerZ : this.buddyZ) : vehicle.z;
    const dx = px - pull.car.x;
    const dz = pz - pull.car.z;
    const dist = Math.hypot(dx, dz);
    if (!pull.caught && dist < 8) {
      pull.caught = true;
      pull.timer = 4.4;
      vehicle.speed = 0;
    }
    if (pull.caught) {
      vehicle.speed = 0;
      pull.timer -= dt;
      const yelled = pull.who === 1 ? this.yellWait1 : this.yellWait2;
      if (!pull.fined && yelled < 1.3) {
        pull.fined = true;
        this.fineDriver(pull.who);
      }
      if (dist > 4.4) this.driveCop(pull.car, px, pz, dt, 8);
      else {
        pull.car.speed = 0;
        pull.car.heading = Math.atan2(dx, dz);
        pull.car.mesh.position.set(pull.car.x, 0, pull.car.z);
        pull.car.mesh.rotation.y = pull.car.heading;
      }
      if (pull.timer <= 0) {
        if (pull.who === 1) this.fineWait1 = 16;
        else this.fineWait2 = 16;
        this.releaseCop(pull.car);
        this.pull = null;
      }
      return;
    }
    pull.timer += dt;
    if (pull.timer > 28) {
      this.releaseCop(pull.car);
      this.pull = null;
      return;
    }
    this.driveCop(pull.car, px, pz, dt, 18);
  }

  private fineDriver(who: 1 | 2) {
    const line = "You drove recklessly, the fine is 10 GoGoBucks";
    if (who === 2) {
      this.money2 = Math.max(0, this.money2 - 10);
      this.onWallet2(this.money2, this.trips2);
      this.banner2 = line;
      this.bannerTime2 = 4;
    } else {
      this.money = Math.max(0, this.money - 10);
      this.onWallet(this.money, this.trips);
      this.banner = line;
      this.bannerTime = 4;
    }
    this.sounds.cash();
  }

  private driveCop(car: TrafficCar, x: number, z: number, dt: number, speed: number) {
    const desired = Math.atan2(x - car.x, z - car.z);
    let turn = desired - car.heading;
    while (turn > Math.PI) turn -= Math.PI * 2;
    while (turn < -Math.PI) turn += Math.PI * 2;
    car.heading += Math.max(-3.2 * dt, Math.min(3.2 * dt, turn));
    car.speed = speed;
    car.x += Math.sin(car.heading) * car.speed * dt;
    car.z += Math.cos(car.heading) * car.speed * dt;
    car.mesh.position.set(car.x, 0, car.z);
    car.mesh.rotation.y = car.heading;
    const spin = car.speed * dt * 2.2;
    for (const wheel of car.wheels) wheel.rotateX(spin);
  }

  private releaseCop(car: TrafficCar) {
    let best = 0;
    let bestDist = Infinity;
    car.path.forEach((point, index) => {
      const dist = Math.hypot(point.x - car.x, point.z - car.z);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    car.index = best;
    car.speed = car.cruise;
  }


  private stepPeople(dt: number) {
    for (const person of this.city.people) {
      if (this.isDown(person.mesh)) continue;
      const arm = person.mesh.getObjectByName("arm");
      if (person.wait > 0) {
        person.wait -= dt;
        if (arm) arm.rotation.x = person.dwell > 1 ? -0.55 : 0;
        continue;
      }
      const goal = person.path[person.index];
      if (!goal) continue;
      const dx = goal.x - person.x;
      const dz = goal.z - person.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.35) {
        if (goal.gaze) {
          person.heading = Math.atan2(goal.gaze.x - person.x, goal.gaze.z - person.z);
          person.mesh.rotation.y = person.heading;
          person.wait = person.dwell;
        }
        person.index += person.dir;
        if (person.index < 0 || person.index >= person.path.length) {
          person.dir = person.dir === 1 ? -1 : 1;
          person.index = Math.max(0, Math.min(person.path.length - 1, person.index + person.dir));
          person.wait = Math.max(person.wait, 0.4);
        }
        continue;
      }
      const step = Math.min(dist, person.speed * dt);
      const nx = person.x + (dx / dist) * step;
      const nz = person.z + (dz / dist) * step;
      if (this.crowdBlocked(nx, nz, person.y)) {
        person.dir = person.dir === 1 ? -1 : 1;
        person.index = Math.max(0, Math.min(person.path.length - 1, person.index + person.dir));
        person.wait = 0.3;
        continue;
      }
      person.x = nx;
      person.z = nz;
      person.heading = Math.atan2(dx, dz);
      const bob = Math.abs(Math.sin(this.time * 8 + person.phase)) * 0.05;
      person.mesh.position.set(person.x, person.y + bob, person.z);
      person.mesh.rotation.y = person.heading;
      if (arm) arm.rotation.x = Math.sin(this.time * 8 + person.phase) * 0.4;
    }
  }

  private onThisFloor(box: { minY?: number; maxY?: number }, feet: number) {
    const minY = box.minY ?? 0;
    const maxY = box.maxY ?? 2.8;
    return feet < maxY && feet + 1.7 > minY;
  }

  private crowdBlocked(x: number, z: number, feet: number) {
    return this.city.colliders.some((box) => {
      if (!this.onThisFloor(box, feet)) return false;
      const cx = Math.max(box.minX, Math.min(x, box.maxX));
      const cz = Math.max(box.minZ, Math.min(z, box.maxZ));
      return (x - cx) ** 2 + (z - cz) ** 2 < 0.2;
    });
  }

  private showRoofs() {
    for (const room of this.city.rooms) room.roof.visible = true;
  }

  private inPlayerHouse() {
    return this.insideHouse(this.city.house) || this.insideHouse(this.city.house2);
  }

  private insideHouse(house: { minX: number; maxX: number; minZ: number; maxZ: number } | null) {
    if (!house) return false;
    return (
      this.walkerX > house.minX &&
      this.walkerX < house.maxX &&
      this.walkerZ > house.minZ &&
      this.walkerZ < house.maxZ
    );
  }

  private insideRoom(x: number, z: number) {
    return this.city.rooms.find(
      (room) => x > room.minX + 0.6 && x < room.maxX - 0.6 && z > room.minZ + 0.6 && z < room.maxZ - 0.6,
    );
  }

  private blocked(x: number, z: number) {
    return this.crowdBlocked(x, z, this.walkerFloor * FLOOR_H);
  }
}

function nearest(roads: number[], value: number) {
  return roads.reduce((best, road) => (Math.abs(road - value) < Math.abs(best - value) ? road : best));
}

function snapToRoad(x: number, z: number, roads: number[]) {
  let bestX = x;
  let bestZ = z;
  let best = Infinity;
  for (const road of roads) {
    const dx = Math.abs(x - road);
    if (dx < best) {
      best = dx;
      bestX = road;
      bestZ = z;
    }
    const dz = Math.abs(z - road);
    if (dz < best) {
      best = dz;
      bestX = x;
      bestZ = road;
    }
  }
  return { x: bestX, z: bestZ };
}

function roadRoute(px: number, pz: number, tx: number, tz: number, roads: number[]) {
  const start = snapToRoad(px, pz, roads);
  const end = snapToRoad(tx, tz, roads);
  const points = [{ x: px, z: pz }];
  const push = (x: number, z: number) => {
    const last = points[points.length - 1];
    if (!last || Math.hypot(last.x - x, last.z - z) > 0.4) points.push({ x, z });
  };
  push(start.x, start.z);
  const onRoad = (value: number) => roads.some((road) => Math.abs(road - value) < 0.4);
  if (Math.abs(start.x - end.x) < 0.4 || Math.abs(start.z - end.z) < 0.4) push(end.x, end.z);
  else if (onRoad(start.x) && onRoad(end.z)) {
    push(start.x, end.z);
    push(end.x, end.z);
  } else if (onRoad(start.z) && onRoad(end.x)) {
    push(end.x, start.z);
    push(end.x, end.z);
  } else {
    const lane = nearest(roads, (start.z + end.z) / 2);
    push(start.x, lane);
    push(end.x, lane);
    push(end.x, end.z);
  }
  push(tx, tz);
  return points;
}

function pushCircle(x: number, z: number, radius: number, box: { minX: number; maxX: number; minZ: number; maxZ: number }) {
  const closestX = Math.max(box.minX, Math.min(x, box.maxX));
  const closestZ = Math.max(box.minZ, Math.min(z, box.maxZ));
  const dx = x - closestX;
  const dz = z - closestZ;
  const d2 = dx * dx + dz * dz;
  if (d2 >= radius * radius) return { x, z };
  if (d2 < 1e-8) {
    const left = x - box.minX;
    const right = box.maxX - x;
    const down = z - box.minZ;
    const up = box.maxZ - z;
    const min = Math.min(left, right, down, up);
    if (min === left) return { x: box.minX - radius, z };
    if (min === right) return { x: box.maxX + radius, z };
    if (min === down) return { x, z: box.minZ - radius };
    return { x, z: box.maxZ + radius };
  }
  const dist = Math.sqrt(d2);
  const push = (radius - dist) / dist;
  return { x: x + dx * push, z: z + dz * push };
}
