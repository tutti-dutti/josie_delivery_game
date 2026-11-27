import { gogo } from "./money";
import type { JobKind, Spot } from "./types";

export type Phase = "waiting" | "offer" | "to-pickup" | "to-dropoff" | "celebrate";

export type Order = {
  customer: string;
  food: string | null;
  pickup: Spot;
  dropoff: Spot;
  meters: number;
  pay: number;
  phase: Phase;
  timeLeft: number;
  timeMax: number;
  celebrate: number;
  tripBumps: number;
  cold: boolean;
  vip: boolean;
  starBonus: number;
};

const REGULARS = ["Sam", "Riley", "Jordan", "Casey", "Avery", "Quinn", "Morgan", "Taylor", "Reese", "Parker"];
const NICE = ["Mina", "Chris", "Robin", "Jamie", "Skye", "Alex"];
const SPECIAL = ["Mayor Lin", "Dr. Shah", "Coach Diaz", "Captain Okonkwo", "Chef Marlow"];
const VIPS = ["Amari", "Sol", "Luna", "Reign", "King"];

function customersFor(stars: number) {
  if (stars >= 5) return { names: VIPS, vip: true, bonus: 18 };
  if (stars >= 4) return { names: SPECIAL, vip: false, bonus: 10 };
  if (stars >= 3) return { names: NICE, vip: false, bonus: 5 };
  if (stars >= 2) return { names: NICE, vip: false, bonus: 2 };
  return { names: REGULARS, vip: false, bonus: 0 };
}

function guestName(order: Order) {
  return order.vip ? `VIP ${order.customer}` : order.customer;
}

const MENU: Record<string, string[]> = {
  "Pizza Planet": ["cheese slice", "pepperoni slice", "veggie slice", "meat feast", "garlic bread", "pizza sticks"],
  "Taco Town": ["taco", "burrito", "nachos", "quesadilla", "rice bowl", "churro"],
  "Burger Barn": ["cheeseburger", "fries", "double burger", "chicken burger", "onion rings", "milkshake"],
  "Noodle Nest": ["noodle bowl", "soup", "spicy noodles", "dumplings", "fried rice", "egg rolls"],
  "Smoothie Stop": ["berry smoothie", "mango smoothie", "banana smoothie", "strawberry smoothie", "green smoothie", "peanut smoothie"],
  "Donut Hole": ["glazed donut", "chocolate donut", "sprinkle donut", "jelly donut", "maple bar", "donut holes"],
  "Sunrise Bakery": ["cinnamon roll", "croissant", "muffin", "bagel", "bakery cookie", "brownie"],
  "Juice Bar": ["orange juice", "fruit cup", "apple juice", "lemonade", "berry juice", "fruit smoothie"],
  "Scoop Shop": ["ice cream cone", "sundae", "ice cream shake", "banana split", "ice cream sandwich", "ice cream float"],
  "Sandwich Shop": ["turkey sandwich", "grilled cheese", "ham sandwich", "veggie sandwich", "BLT", "soup and sandwich"],
  "Cluck House": ["fried chicken", "chicken and fries", "chicken tenders", "wings", "biscuit", "coleslaw"],
  "Funland Bites": ["funnel cake", "corn dog", "cotton candy", "popcorn", "lemonade", "caramel apple"],
};

const PACKAGES = ["a small box", "a big box", "a gift", "books", "toys", "shoes"];

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)]!;
}

function metersBetween(a: Spot, b: Spot) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

function choose(list: Spot[], from: { x: number; z: number }, minDist: number, avoid: Set<string>): Spot {
  const far = list.filter((spot) => !avoid.has(spot.id) && Math.hypot(spot.x - from.x, spot.z - from.z) >= minDist);
  const pool = far.length > 0 ? far : list.filter((spot) => !avoid.has(spot.id));
  return pick(pool.length > 0 ? pool : list);
}

export function makeOrder(
  kind: JobKind,
  spots: Spot[],
  from: { x: number; z: number },
  avoidId?: string,
  stars = 1,
  extraAvoid: string[] = [],
): Order {
  const avoid = new Set<string>(extraAvoid);
  if (avoidId) avoid.add(avoidId);
  const restaurants = spots.filter((spot) => spot.kind === "restaurant");
  const homes = spots.filter((spot) => spot.kind === "home");
  const shops = spots.filter((spot) => spot.kind === "place");
  const cabStops = spots.filter((spot) => spot.kind === "place" || spot.kind === "home");

  let pickup: Spot;
  let dropoff: Spot;
  let item: string | null = null;
  if (kind === "eats") {
    pickup = choose(restaurants, from, 20, avoid);
    dropoff = choose([...homes, ...spots.filter((spot) => spot.id === "fair")], pickup, 34, new Set([pickup.id, ...avoid]));
    item = pick(MENU[pickup.name] ?? ["snack"]);
  } else if (kind === "box") {
    pickup = choose(shops, from, 20, avoid);
    dropoff = choose([...homes, ...spots.filter((spot) => spot.id === "fairbites")], pickup, 34, new Set([pickup.id, ...avoid]));
    item = pick(PACKAGES);
  } else {
    pickup = choose(cabStops, from, 22, avoid);
    dropoff = choose(spots, pickup, 40, new Set([pickup.id, ...avoid]));
  }

  const tier = customersFor(stars);
  const customer = pick(tier.names);
  const meters = metersBetween(pickup, dropoff);
  if (tier.vip && kind === "eats") item = pick(["a chef's special", "a gold dessert", "a VIP feast"]);
  if (tier.vip && kind === "box") item = pick(["a jewel case", "a VIP gift", "a locked briefcase"]);
  return {
    customer,
    food: item,
    pickup,
    dropoff,
    meters,
    pay: listedPay(kind, meters) + tier.bonus,
    phase: "to-pickup",
    timeLeft: 0,
    timeMax: 1,
    celebrate: 0,
    tripBumps: 0,
    cold: false,
    vip: tier.vip,
    starBonus: tier.bonus,
  };
}

export function listedPay(kind: JobKind, meters: number) {
  if (kind === "eats") return Math.round(8 + meters * 0.06 + 3);
  if (kind === "box") return Math.round(7 + meters * 0.07 + 1);
  return Math.round(5 + meters * 0.08 + 1);
}

export function offerText(kind: JobKind, order: Order) {
  const who = guestName(order);
  if (kind === "eats") {
    return {
      title: `${order.food} for ${who}`,
      detail: `${order.pickup.name} → ${order.dropoff.name}. Walk in and get it at the counter. Then hand it over ${order.dropoff.name.startsWith("Funland") ? "at Funland" : "inside the house"}.`,
    };
  }
  if (kind === "box") {
    return {
      title: `Package for ${who}`,
      detail: `${order.pickup.name} → ${order.dropoff.name}. Walk in and get it at the counter. Then hand it over ${order.dropoff.name.startsWith("Funland") ? "at Funland" : "inside the house"}.`,
    };
  }
  return {
    title: `${who} needs a ride`,
    detail: `${order.pickup.name} → ${order.dropoff.name}`,
  };
}

export function describe(kind: JobKind, order: Order, dist: number, tooFast: boolean): { title: string; detail: string } {
  const away = `${Math.max(0, Math.round(dist))} m away`;
  if (order.phase === "to-pickup") {
    if (kind === "eats" || kind === "box") {
      return {
        title: `Pick up ${kind === "eats" ? `the ${order.food}` : order.food} at ${order.pickup.name}`,
        detail: tooFast
          ? "Slow down. Then get out and walk into the store."
          : `${away}. Walk in and pick it up at the counter.`,
      };
    }
    return {
        title: `Pick up ${guestName(order)}`,
      detail: tooFast ? "Slow down so they can get in." : `${order.pickup.name} · ${away}`,
    };
  }
  if (kind === "eats") {
    return {
      title: `Drive the food to ${order.dropoff.name}`,
      detail: tooFast ? "Park nearby, then walk inside." : `${guestName(order)} is waiting inside · ${away}`,
    };
  }
  if (kind === "box") {
    return {
      title: `Drive the package to ${order.dropoff.name}`,
      detail: tooFast ? "Park nearby, then walk inside." : `${guestName(order)} is waiting inside · ${away}`,
    };
  }
  return {
    title: `Drop off ${guestName(order)}`,
    detail: tooFast ? "Slow down so they can get out." : `${order.dropoff.name} · ${away}`,
  };
}

export function payout(kind: JobKind, order: Order): { dollars: number; banner: string } {
  const miles = order.meters;
  if (kind === "eats") {
    if (order.cold) {
      const dollars = Math.max(4, Math.round(6 + miles * 0.04)) + order.starBonus;
      return { dollars, banner: `The food got cold. You still earned ${gogo(dollars)} GoGoBucks.` };
    }
    const fresh = order.timeMax > 0 && order.timeLeft / order.timeMax > 0.45;
    const dollars = Math.round(8 + miles * 0.06 + (fresh ? 6 : 3)) + order.starBonus;
    const who = order.vip ? `VIP ${order.customer} loved it! ` : "";
    return {
      dollars,
      banner: fresh ? `${who}Still hot! You earned ${gogo(dollars)} GoGoBucks.` : `${who}Right on time. You earned ${gogo(dollars)} GoGoBucks.`,
    };
  }
  if (kind === "box") {
    const tip = order.tripBumps === 0 ? 6 : order.tripBumps === 1 ? 3 : 1;
    const dollars = Math.round(7 + miles * 0.07 + tip) + order.starBonus;
    const lead = order.vip
      ? `VIP ${order.customer}'s package is safe!`
      : order.tripBumps === 0
        ? "The box is safe!"
        : "The box got bumped, so the tip is smaller.";
    return { dollars, banner: `${lead} You earned ${gogo(dollars)} GoGoBucks.` };
  }
  const tip = order.tripBumps === 0 ? 6 : order.tripBumps === 1 ? 3 : 1;
  const dollars = Math.round(5 + miles * 0.08 + tip) + order.starBonus;
  const lead = order.tripBumps === 0 ? "Smooth trip!" : "You bumped something, so the tip is smaller.";
  return { dollars, banner: `${lead} ${guestName(order)} paid you ${gogo(dollars)} GoGoBucks.` };
}
