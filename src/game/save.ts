import { MODE_LABEL, type JobKind, type SavedOrder, type SavedPlay, type SavedSeat } from "./types";

const KINDS = new Set<JobKind>(["cab", "box", "eats"]);
const PHASES = new Set<SavedOrder["phase"]>(["offer", "to-pickup", "to-dropoff"]);
const RIDING = new Set(["fair-wheel", "fair-zoom", "fair-coaster", "fair-chair"]);

const PLACE: Record<string, string> = {
  "your-house": "your house",
  "house-2": "house 2",
  mall: "the mall",
  "mall-1": "the mall",
  "mall-2": "the mall",
  fairbites: "Funland",
  "fair-wheel": "the Ferris wheel",
  "fair-zoom": "the Spinning Tornado",
  "fair-coaster": "the Comet Zoom",
  "fair-chair": "the spinning chairs",
  "fair-spin": "the spinning cups",
  "fair-play": "a game",
  "fair-game": "a game",
};

function finite(value: unknown, min: number, max: number, fallback: number) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function flag(value: unknown) {
  return value === true;
}

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed.length > max ? trimmed.slice(0, max) : trimmed;
}

function seat(value: unknown): SavedSeat | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const venue = text(raw.venue, 40);
  if (!venue) return null;
  return {
    venue,
    x: finite(raw.x, -400, 500, 0),
    z: finite(raw.z, -400, 500, 0),
    floor: Math.round(finite(raw.floor, 0, 4, 0)),
  };
}

function order(value: unknown): SavedOrder | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const phase = raw.phase;
  const pickupId = text(raw.pickupId, 40);
  const dropoffId = text(raw.dropoffId, 40);
  const customer = text(raw.customer, 40);
  if (!PHASES.has(phase as SavedOrder["phase"]) || !pickupId || !dropoffId || !customer) return null;
  const food = raw.food === null ? null : text(raw.food, 40);
  return {
    customer,
    food: food && food.length > 0 ? food : null,
    pickupId,
    dropoffId,
    pickupName: text(raw.pickupName, 40) || pickupId,
    dropoffName: text(raw.dropoffName, 40) || dropoffId,
    meters: finite(raw.meters, 0, 2000, 40),
    pay: finite(raw.pay, 0, 500, 8),
    phase: phase as SavedOrder["phase"],
    timeLeft: finite(raw.timeLeft, 0, 600, 0),
    timeMax: finite(raw.timeMax, 1, 600, 30),
    tripBumps: Math.round(finite(raw.tripBumps, 0, 99, 0)),
    cold: flag(raw.cold),
    vip: flag(raw.vip),
    starBonus: finite(raw.starBonus, 0, 40, 0),
  };
}

export function parseSavedPlay(raw: string | null): SavedPlay | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const data = parsed as Record<string, unknown>;
    const kind = data.kind;
    if (data.v !== 1 || typeof kind !== "string" || !KINDS.has(kind as JobKind)) return null;
    return {
      v: 1,
      kind: kind as JobKind,
      players: data.players === 2 ? 2 : 1,
      ordersOff: flag(data.ordersOff),
      ordersOff2: flag(data.ordersOff2),
      fairTicket: flag(data.fairTicket),
      fairTicket2: flag(data.fairTicket2),
      onFoot: flag(data.onFoot),
      walkerX: finite(data.walkerX, -400, 500, -26),
      walkerZ: finite(data.walkerZ, -400, 500, -26),
      walkerHeading: finite(data.walkerHeading, -20, 20, 0),
      walkerFloor: Math.round(finite(data.walkerFloor, 0, 4, 0)),
      carX: finite(data.carX, -400, 500, -26),
      carZ: finite(data.carZ, -400, 500, -26),
      carHeading: finite(data.carHeading, -20, 20, 0),
      buddyOnFoot: flag(data.buddyOnFoot),
      buddyX: finite(data.buddyX, -400, 500, -16),
      buddyZ: finite(data.buddyZ, -400, 500, -26),
      buddyHeading: finite(data.buddyHeading, -20, 20, 0),
      buddyFloor: Math.round(finite(data.buddyFloor, 0, 4, 0)),
      buddyCarX: finite(data.buddyCarX, -400, 500, -16),
      buddyCarZ: finite(data.buddyCarZ, -400, 500, -26),
      buddyCarHeading: finite(data.buddyCarHeading, -20, 20, 0),
      seat: seat(data.seat),
      order: order(data.order),
      order2: order(data.order2),
    };
  } catch {
    return null;
  }
}

export function describePlay(play: SavedPlay): string {
  const mode = MODE_LABEL[play.kind];
  const players = play.players === 2 ? "Two players · " : "";
  const job = play.order ?? play.order2;
  if (job?.phase === "offer") return `${players}${mode} · phone is ringing`;
  if (job?.phase === "to-pickup") return `${players}${mode} · pick up at ${job.pickupName}`;
  if (job?.phase === "to-dropoff") return `${players}${mode} · drop off at ${job.dropoffName}`;
  if (play.seat?.venue === "fair-play" || play.seat?.venue === "fair-game") return `${players}${mode} · playing a game`;
  if (play.seat) {
    const place = PLACE[play.seat.venue] ?? "a seat";
    return RIDING.has(play.seat.venue) ? `${players}${mode} · on ${place}` : `${players}${mode} · sitting at ${place}`;
  }
  if (play.onFoot && play.ordersOff) return `${players}${mode} · walking, orders off`;
  if (play.onFoot) return `${players}${mode} · out of the car`;
  if (play.ordersOff) return `${players}${mode} · driving, orders off`;
  return `${players}${mode} · driving`;
}
