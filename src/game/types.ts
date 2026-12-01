export type JobKind = "cab" | "box" | "eats";

export type SpotKind = "restaurant" | "home" | "place";

export type Spot = {
  id: string;
  name: string;
  kind: SpotKind;
  x: number;
  z: number;
};

export type Collider = {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY?: number;
  maxY?: number;
};

export type DriveInput = {
  gas: boolean;
  brake: boolean;
  left: boolean;
  right: boolean;
};

export type HudState = {
  mode: string;
  money: number;
  trips: number;
  mph: number;
  surface: string;
  title: string;
  detail: string;
  timer: number | null;
  timerMax: number;
  aim: number;
  showAim: boolean;
  banner: string;
  phoneTitle: string;
  phoneBody: string;
  phonePay: string;
  phoneRinging: boolean;
  canAccept: boolean;
  ordersOff: boolean;
  walking: boolean;
  canSit: boolean;
  sitting: boolean;
  canGetOut: boolean;
  canLeaveLine: boolean;
  canGetInCar: boolean;
  canReturnToCar: boolean;
  garageOpen: boolean;
  cars: { id: string; name: string; price: number; stars: number; owned: boolean; driving: boolean }[];
  shop: null | {
    id: string;
    title: string;
    detail: string;
    items: { id: string; name: string; price: number; wearing: boolean; toggle: boolean }[];
  };
  bag: { id: string; name: string; count: number }[];
  money2: number;
  trips2: number;
  mph2: number;
  surface2: string;
  walking2: boolean;
  title2: string;
  detail2: string;
  aim2: number;
  showAim2: boolean;
  banner2: string;
  phone2Title: string;
  phone2Body: string;
  phone2Pay: string;
  phone2Ringing: boolean;
  canAccept2: boolean;
  ordersOff2: boolean;
};

export const MODE_LABEL: Record<JobKind, string> = {
  cab: "GoGo Cab",
  box: "GoGo Box",
  eats: "GoGo Eats",
};
