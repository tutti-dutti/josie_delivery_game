import "./style.css";
import { DeliveryGame } from "./game/Game";
import { GOGO, gogo } from "./game/money";
import { describePlay, parseSavedPlay } from "./game/save";
import type { DriveInput, HudState, JobKind, SavedPlay } from "./game/types";

const MONEY_KEY = "delivery-money";
const TRIPS_KEY = "delivery-trips";
const MONEY2_KEY = "delivery-money-2";
const TRIPS2_KEY = "delivery-trips-2";
const CARS_KEY = "delivery-cars";
const DRIVE_KEY = "delivery-drive";
const LOOK_KEY = "delivery-look";
const BAG_KEY = "delivery-bag";
const PLAY_KEY = "delivery-play";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Missing #app");

app.innerHTML = `
  <canvas id="view" hidden></canvas>
  <section id="menu">
    <div class="screen">
      <h1>Delivery!</h1>
      <p class="credit">Made by Josie Nguyen</p>
      <p class="lede">Pick a mode and earn GoGoBucks.</p>
      <p class="wallet" id="wallet"></p>
      <button id="continue" class="big resume" type="button" hidden>
        Continue
        <span id="continue-copy"></span>
      </button>
      <div class="jobs">
        <button class="job cab" type="button" data-job="cab">
          <span class="job-name">GoGo Cab</span>
          <span class="job-copy">Drive people, like a taxi.</span>
        </button>
        <button class="job box" type="button" data-job="box">
          <span class="job-name">GoGo Box</span>
          <span class="job-copy">Pick up packages and drop them off.</span>
        </button>
        <button class="job eats" type="button" data-job="eats">
          <span class="job-name">GoGo Eats</span>
          <span class="job-copy">Deliver food before it gets cold.</span>
        </button>
      </div>
      <div class="player-picks" id="player-picks">
        <button class="pick on" type="button" data-players="1">One player</button>
        <button class="pick" type="button" data-players="2">Two players</button>
      </div>
      <ul class="tips" id="tips">
        <li><b>Drive</b> W A S D or the arrow keys</li>
        <li><b>Q</b> honk</li>
        <li><b>U</b> accept the order</li>
        <li><b>T</b> turn orders off or on</li>
      </ul>
      <button id="tutorial-open" class="big how" type="button">How to play</button>
    </div>
  </section>
  <section id="tutorial" hidden>
    <div class="tutorial-card">
      <p class="eyebrow" id="tutorial-count">Step 1 of 6</p>
      <h2 id="tutorial-title">Get paid</h2>
      <p id="tutorial-body"></p>
      <div class="tutorial-nav">
        <button id="tutorial-back" class="big how" type="button">Back</button>
        <button id="tutorial-next" class="big play" type="button">Next</button>
      </div>
      <button id="tutorial-close" class="big how" type="button">Back to menu</button>
    </div>
  </section>
  <div id="hud" hidden>
    <aside id="phone" aria-label="Phone">
      <div class="phone-notch"></div>
      <div id="phone-screen">
        <p id="phone-title">Waiting</p>
        <p id="phone-body">No calls yet.</p>
        <p id="phone-pay" hidden></p>
        <button id="phone-accept" type="button" hidden>Accept (U)</button>
      </div>
      <button id="orders-toggle" type="button">Turn off orders</button>
    </aside>
    <aside id="phone2" aria-label="Player 2 phone">
      <div class="phone-notch"></div>
      <div id="phone2-screen">
        <p id="phone2-title">Waiting</p>
        <p id="phone2-body">A different order will ring later.</p>
        <p id="phone2-pay" hidden></p>
        <button id="phone2-accept" type="button" hidden>Accept</button>
      </div>
      <button id="orders2-toggle" type="button">Turn off orders</button>
    </aside>
    <header class="top">
      <div class="money-block">
        <div id="money-name">GoGoBucks</div>
        <div id="money"></div>
        <div id="mode">GoGo Cab</div>
        <div id="trips">Trips 0</div>
      </div>
      <div class="objective">
        <div id="title">Pick up a rider</div>
        <div id="detail">Drive to the pin</div>
        <div id="timer" hidden>
          <div id="timer-fill"></div>
          <span id="timer-label">Hot</span>
        </div>
      </div>
      <div class="actions">
        <button id="mute" type="button">Sound on</button>
        <button id="unstuck" type="button">Unstuck</button>
        <button id="menu-btn" type="button">Main menu</button>
        <button id="go-home" type="button">Go to house</button>
        <button id="back-car" type="button" hidden>Back to car</button>
        <button id="hop" type="button" hidden>Get out</button>
        <button id="sit" type="button" hidden>Sit</button>
      </div>
    </header>
    <canvas id="map" width="190" height="190"></canvas>
    <canvas id="map2" width="190" height="190"></canvas>
    <div id="compass" hidden>
      <div id="needle"></div>
      <span>This way</span>
    </div>
    <div id="compass2" hidden>
      <div id="needle2"></div>
      <span>This way</span>
    </div>
    <div id="banner" hidden></div>
    <div id="banner2" hidden></div>
    <section id="garage" hidden>
      <h2>Garage</h2>
      <p>Pay the salesperson.</p>
      <div id="garage-cars"></div>
    </section>
    <section id="shop" hidden>
      <h2 id="shop-title">Shop</h2>
      <p id="shop-detail"></p>
      <div id="shop-items"></div>
    </section>
    <section id="bag">
      <h2>Bag</h2>
      <p id="bag-empty">Nothing to eat yet.</p>
      <div id="bag-items"></div>
    </section>
    <div id="speedbox"><span id="mph">0</span><small id="unit">mph</small><em id="surface">Road</em></div>
    <div id="speedbox2"><span id="mph2">0</span><small id="unit2">mph</small><em id="surface2">Road</em></div>
    <div id="split"></div>
    <aside id="tag-p1" aria-label="Player 1 keys">
      <b>Player 1 keys</b>
      <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive</span>
      <span><kbd>Q</kbd> honk</span>
      <span><kbd>U</kbd> accept the order</span>
      <span><kbd>T</kbd> orders off or on</span>
      <span><kbd>M</kbd> main menu</span>
      <span><kbd>H</kbd> go to house</span>
      <span><kbd>G</kbd> get out</span>
      <span><kbd>I</kbd> get in</span>
      <span><kbd>B</kbd> back to car</span>
    </aside>
    <p id="tag-p2">Player 2</p>
    <p id="hints">W A S D drives. Q honks.</p>
    <div id="p1-actions">
      <button id="p1-sound" type="button">Sound on</button>
      <button id="p1-unstuck" type="button">Unstuck</button>
      <button id="p1-menu" type="button">Menu</button>
      <button id="p1-house" type="button">House</button>
      <button id="p1-out" type="button">Get out</button>
      <button id="p1-in" type="button">Get in</button>
      <button id="p1-back" type="button">Back to car</button>
      <button id="p1-sit" type="button" hidden>Sit</button>
    </div>
    <div id="p2-actions">
      <button id="p2-sound" type="button">Sound on</button>
      <button id="p2-unstuck" type="button">Unstuck</button>
      <button id="p2-menu" type="button">Menu</button>
      <button id="p2-house" type="button">House</button>
      <button id="p2-out" type="button">Get out</button>
      <button id="p2-in" type="button">Get in</button>
      <button id="p2-back" type="button">Back to car</button>
    </div>
    <div id="money2-block" class="money-block">
      <div id="money2-name">GoGoBucks</div>
      <div id="money2"></div>
      <div id="mode2">GoGo Cab</div>
      <div id="trips2">Trips 0</div>
    </div>
    <div id="controls">
      <button id="btn-left" type="button" aria-label="Turn left">←</button>
      <div class="pedals">
        <button id="btn-horn" type="button">Horn</button>
        <div class="pedal-row">
          <button id="btn-brake" type="button">Brake</button>
          <button id="btn-gas" type="button">Gas</button>
        </div>
      </div>
      <button id="btn-right" type="button" aria-label="Turn right">→</button>
    </div>
    <div id="controls2">
      <button id="btn2-left" type="button" aria-label="Player 2 turn left">←</button>
      <div class="pedals">
        <button id="btn2-horn" type="button">Horn</button>
        <div class="pedal-row">
          <button id="btn2-brake" type="button">Brake</button>
          <button id="btn2-gas" type="button">Gas</button>
        </div>
      </div>
      <button id="btn2-right" type="button" aria-label="Player 2 turn right">→</button>
    </div>
  </div>
  <div id="big-map" hidden>
    <div class="map-bar">
      <span id="map-label">Map</span>
      <button id="map-close" type="button" aria-label="Close map">X</button>
    </div>
    <canvas id="map-full"></canvas>
  </div>
  <div id="big-map-2" hidden>
    <div class="map-bar">
      <span>Player 2 map</span>
      <button id="map2-close" type="button" aria-label="Close player 2 map">X</button>
    </div>
    <canvas id="map-full-2"></canvas>
  </div>
`;

const menu = mustGet<HTMLElement>("#menu");
const hud = mustGet<HTMLElement>("#hud");
const view = mustGet<HTMLCanvasElement>("#view");
const map = mustGet<HTMLCanvasElement>("#map");
const map2 = mustGet<HTMLCanvasElement>("#map2");
const bigMap = mustGet<HTMLElement>("#big-map");
const bigMap2 = mustGet<HTMLElement>("#big-map-2");
const fullMap = mustGet<HTMLCanvasElement>("#map-full");
const fullMap2 = mustGet<HTMLCanvasElement>("#map-full-2");
const mapLabel = mustGet<HTMLElement>("#map-label");
const wallet = mustGet<HTMLElement>("#wallet");
const continueBtn = mustGet<HTMLButtonElement>("#continue");
const continueCopy = mustGet<HTMLElement>("#continue-copy");
const moneyEl = mustGet<HTMLElement>("#money");
const money2El = mustGet<HTMLElement>("#money2");
const mode2El = mustGet<HTMLElement>("#mode2");
const trips2El = mustGet<HTMLElement>("#trips2");
const modeEl = mustGet<HTMLElement>("#mode");
const tripsEl = mustGet<HTMLElement>("#trips");
const titleEl = mustGet<HTMLElement>("#title");
const detailEl = mustGet<HTMLElement>("#detail");
const timerEl = mustGet<HTMLElement>("#timer");
const timerFill = mustGet<HTMLElement>("#timer-fill");
const timerLabel = mustGet<HTMLElement>("#timer-label");
const bannerEl = mustGet<HTMLElement>("#banner");
const banner2El = mustGet<HTMLElement>("#banner2");
const hints = mustGet<HTMLElement>("#hints");
const mphEl = mustGet<HTMLElement>("#mph");
const unitEl = mustGet<HTMLElement>("#unit");
const surfaceEl = mustGet<HTMLElement>("#surface");
const hopBtn = mustGet<HTMLButtonElement>("#hop");
const sitBtn = mustGet<HTMLButtonElement>("#sit");
const backCarBtn = mustGet<HTMLButtonElement>("#back-car");
const shopPanel = mustGet<HTMLElement>("#shop");
const shopTitle = mustGet<HTMLElement>("#shop-title");
const shopDetail = mustGet<HTMLElement>("#shop-detail");
const shopItems = mustGet<HTMLElement>("#shop-items");
const bagEmpty = mustGet<HTMLElement>("#bag-empty");
const bagItems = mustGet<HTMLElement>("#bag-items");
let shopKey = "";
let bagKey = "";
const garagePanel = mustGet<HTMLElement>("#garage");
const garageCars = mustGet<HTMLElement>("#garage-cars");
let garageKey = "";
const compassEl = mustGet<HTMLElement>("#compass");
const needleEl = mustGet<HTMLElement>("#needle");
const phoneEl = mustGet<HTMLElement>("#phone");
const phoneTitleEl = mustGet<HTMLElement>("#phone-title");
const phoneBodyEl = mustGet<HTMLElement>("#phone-body");
const phonePayEl = mustGet<HTMLElement>("#phone-pay");
const phoneAccept = mustGet<HTMLButtonElement>("#phone-accept");
const ordersToggle = mustGet<HTMLButtonElement>("#orders-toggle");
const phone2El = mustGet<HTMLElement>("#phone2");
const phone2TitleEl = mustGet<HTMLElement>("#phone2-title");
const phone2BodyEl = mustGet<HTMLElement>("#phone2-body");
const phone2PayEl = mustGet<HTMLElement>("#phone2-pay");
const phone2Accept = mustGet<HTMLButtonElement>("#phone2-accept");
const orders2Toggle = mustGet<HTMLButtonElement>("#orders2-toggle");
const muteBtn = mustGet<HTMLButtonElement>("#mute");
const unstuckBtn = mustGet<HTMLButtonElement>("#unstuck");
const menuBtn = mustGet<HTMLButtonElement>("#menu-btn");

const input: DriveInput = { gas: false, brake: false, left: false, right: false };
const input2: DriveInput = { gas: false, brake: false, left: false, right: false };
const keys = new Set<string>();
const held = { gas: false, brake: false, left: false, right: false };
const held2 = { gas: false, brake: false, left: false, right: false };
let game: DeliveryGame | null = null;
let muted = false;
let shownMoney = 0;
let shownMoney2 = 0;
let players: 1 | 2 = 1;

function mustGet<T extends Element>(selector: string) {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Missing ${selector}`);
  return node;
}

function paintBucks(el: HTMLElement, text: string) {
  if (!text.includes(GOGO)) {
    el.textContent = text;
    return;
  }
  el.replaceChildren();
  const parts = text.split(GOGO);
  parts.forEach((part, index) => {
    if (index > 0) {
      const mark = document.createElement("span");
      mark.className = "gogobuck";
      mark.title = "GoGoBucks";
      mark.textContent = "G";
      el.append(mark);
    }
    if (part) el.append(part);
  });
}

function readCount(key: string) {
  try {
    const value = Number(localStorage.getItem(key));
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}

function readList(key: string) {
  try {
    return (localStorage.getItem(key) ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  } catch {
    return [];
  }
}

function writeList(key: string, values: string[]) {
  try {
    localStorage.setItem(key, values.join(","));
  } catch {
    /* private mode can block storage */
  }
}

function readText(key: string) {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function writeText(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode can block storage */
  }
}

function writeCount(key: string, value: number) {
  try {
    localStorage.setItem(key, String(Math.floor(value)));
  } catch {
    /* private mode can block storage */
  }
}

function paintWallet() {
  const money = readCount(MONEY_KEY);
  const trips = readCount(TRIPS_KEY);
  if (players === 2) {
    const money2 = readCount(MONEY2_KEY);
    const trips2 = readCount(TRIPS2_KEY);
    paintBucks(wallet, `P1 ${gogo(money)} · P2 ${gogo(money2)} GoGoBucks · ${trips + trips2} deliveries`);
    return;
  }
  paintBucks(wallet, trips > 0 ? `${gogo(money)} GoGoBucks · ${trips} deliveries` : `${gogo(money)} GoGoBucks`);
}

function syncInput() {
  const two = players === 2;
  input.gas = keys.has("KeyW") || held.gas || (!two && (keys.has("ArrowUp") || held2.gas));
  input.brake = keys.has("KeyS") || held.brake || (!two && (keys.has("ArrowDown") || held2.brake));
  input.left = keys.has("KeyA") || held.left || (!two && (keys.has("ArrowLeft") || held2.left));
  input.right = keys.has("KeyD") || held.right || (!two && (keys.has("ArrowRight") || held2.right));
  input2.gas = two && (keys.has("ArrowUp") || held2.gas);
  input2.brake = two && (keys.has("ArrowDown") || held2.brake);
  input2.left = two && (keys.has("ArrowLeft") || held2.left);
  input2.right = two && (keys.has("ArrowRight") || held2.right);
}

function renderHud(state: HudState) {
  if (state.money !== shownMoney) {
    shownMoney = state.money;
    moneyEl.classList.remove("bump");
    void moneyEl.offsetWidth;
    moneyEl.classList.add("bump");
  }
  paintBucks(moneyEl, gogo(state.money));
  modeEl.textContent = state.mode;
  tripsEl.textContent = `Trips ${state.trips}`;
  if (state.money2 !== shownMoney2) {
    shownMoney2 = state.money2;
    money2El.classList.remove("bump");
    void money2El.offsetWidth;
    money2El.classList.add("bump");
  }
  paintBucks(money2El, gogo(state.money2));
  mode2El.textContent = state.mode;
  trips2El.textContent = `Trips ${state.trips2}`;
  titleEl.textContent = state.title;
  detailEl.textContent = state.detail;
  mphEl.textContent = state.walking ? "Walk" : String(state.mph);
  unitEl.textContent = state.walking ? "" : "mph";
  surfaceEl.textContent = state.surface;
  hopBtn.hidden = state.canLeaveLine ? false : state.walking ? !state.canGetInCar : !state.canGetOut;
  hopBtn.textContent = state.canLeaveLine || !state.walking ? "Get out" : "Get in";
  hopBtn.style.display = state.canLeaveLine ? "inline-block" : "";
  sitBtn.hidden = !state.canSit && !state.sitting;
  sitBtn.textContent = state.sitting ? "Stand up" : "Sit";
  backCarBtn.hidden = !state.canReturnToCar;
  if (state.timer === null) timerEl.hidden = true;
  else {
    timerEl.hidden = false;
    const ratio = state.timerMax > 0 ? Math.max(0, state.timer / state.timerMax) : 0;
    timerFill.style.width = `${ratio * 100}%`;
    timerFill.style.background = ratio > 0.45 ? "#3ddc84" : ratio > 0.2 ? "#ffb020" : "#ff5d5d";
    timerLabel.textContent = state.timer <= 0 ? "Cold" : `Hot ${Math.ceil(state.timer)}s`;
  }
  compassEl.hidden = !state.showAim;
  needleEl.style.transform = `rotate(${state.aim}deg)`;
  phoneTitleEl.textContent = state.phoneTitle;
  phoneBodyEl.textContent = state.phoneBody;
  paintBucks(phonePayEl, state.phonePay);
  phonePayEl.hidden = state.phonePay.length === 0;
  phoneAccept.hidden = !state.canAccept;
  ordersToggle.textContent = state.ordersOff ? "Turn orders on (T)" : "Turn off orders (T)";
  ordersToggle.classList.toggle("off", state.ordersOff);
  phoneEl.classList.toggle("ringing", state.phoneRinging);
  phone2TitleEl.textContent = state.phone2Title;
  phone2BodyEl.textContent = state.phone2Body;
  paintBucks(phone2PayEl, state.phone2Pay);
  phone2PayEl.hidden = state.phone2Pay.length === 0;
  phone2Accept.hidden = !state.canAccept2;
  orders2Toggle.textContent = state.ordersOff2 ? "Turn orders on" : "Turn off orders";
  orders2Toggle.classList.toggle("off", state.ordersOff2);
  phone2El.classList.toggle("ringing", state.phone2Ringing);
  if (state.banner) {
    bannerEl.hidden = false;
    paintBucks(bannerEl, state.banner);
  } else bannerEl.hidden = true;
  if (players === 2 && state.banner2) {
    banner2El.hidden = false;
    paintBucks(banner2El, state.banner2);
  } else banner2El.hidden = true;
  renderGarage(state);
  renderShop(state);
  renderBag(state);
}

function renderGarage(state: HudState) {
  garagePanel.hidden = !state.garageOpen;
  if (!state.garageOpen) return;
  const key = state.cars.map((car) => `${car.id}:${car.owned}:${car.driving}:${state.money}`).join("|");
  if (key === garageKey) return;
  garageKey = key;
  garageCars.replaceChildren(
    ...state.cars.map((car) => {
      const button = document.createElement("button");
      button.type = "button";
      button.disabled = !car.owned && state.money < car.price;
      const stars = `${car.stars}★`;
      paintBucks(
        button,
        car.driving
          ? `${stars} ${car.name} — driving`
          : car.owned
            ? `Drive ${stars} ${car.name}`
            : `Buy ${stars} ${car.name} ${gogo(car.price)}`,
      );
      button.addEventListener("click", () => game?.buyCar(car.id));
      return button;
    }),
  );
}

function renderShop(state: HudState) {
  const shop = state.shop;
  shopPanel.hidden = !shop;
  if (!shop) {
    shopKey = "";
    return;
  }
  shopTitle.textContent = shop.title;
  shopDetail.textContent = shop.detail;
  const key = shop.items.map((item) => `${item.id}:${item.wearing}:${item.price}:${state.money}`).join("|");
  if (key === shopKey) return;
  shopKey = key;
  shopItems.replaceChildren(
    ...shop.items.map((item) => {
      const button = document.createElement("button");
      button.type = "button";
      const takeOff = item.toggle && item.wearing && item.id !== "none";
      const nothingOn = item.id === "none" && item.wearing;
      button.disabled = nothingOn || (!item.toggle && item.wearing) || (!item.wearing && item.price > 0 && state.money < item.price);
      paintBucks(
        button,
        takeOff
          ? `Take off ${item.name}`
          : nothingOn
            ? "No extras on"
            : item.id === "none"
              ? "Take extras off"
              : item.wearing
                ? `Wearing ${item.name}`
                : item.price === 0
                  ? item.name
                  : `${item.name} ${gogo(item.price)}`,
      );
      button.addEventListener("click", () => game?.buyShopItem(shop.id, item.id));
      return button;
    }),
  );
}

function readBag() {
  try {
    const raw = JSON.parse(localStorage.getItem(BAG_KEY) ?? "[]") as { id?: string; name?: string; count?: number }[];
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (item): item is { id: string; name: string; count: number } =>
        typeof item.id === "string" && typeof item.name === "string" && typeof item.count === "number" && item.count > 0,
    );
  } catch {
    return [];
  }
}

function writeBag(items: { id: string; name: string; count: number }[]) {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(items));
  } catch {
    /* private mode can block storage */
  }
}

function renderBag(state: HudState) {
  bagEmpty.hidden = state.bag.length > 0;
  const key = state.bag.map((item) => `${item.id}:${item.count}`).join("|");
  if (key === bagKey) return;
  bagKey = key;
  bagItems.replaceChildren(
    ...state.bag.map((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `Eat ${item.name} ×${item.count}`;
      button.addEventListener("click", () => game?.eatFood(item.id));
      return button;
    }),
  );
}

function readPlay() {
  return parseSavedPlay(readText(PLAY_KEY));
}

function remember() {
  if (!game) return;
  writeText(PLAY_KEY, JSON.stringify(game.capture()));
}

function paintContinue() {
  const saved = readPlay();
  continueBtn.hidden = !saved;
  if (saved) continueCopy.textContent = describePlay(saved);
}

function readLook() {
  const [color, extras, hair] = readText(LOOK_KEY).split("|");
  const shirt = Number(color);
  const styles = ["short", "buzz", "long", "curly", "ponytail", "bun", "spiky", "pigtails"];
  return {
    shirt: Number.isFinite(shirt) && shirt > 0 ? shirt : 0x355f9a,
    extras: extras && extras.length > 0 ? extras : "none",
    hair: hair && styles.includes(hair) ? hair : "short",
  };
}

function start(kind: JobKind, resume: SavedPlay | null = null) {
  game?.dispose();
  shownMoney = readCount(MONEY_KEY);
  shownMoney2 = readCount(MONEY2_KEY);
  const look = readLook();
  menu.hidden = true;
  hud.hidden = false;
  view.hidden = false;
  hud.classList.toggle("two-player", players === 2);
  hints.textContent = players === 2
    ? "Player 1 uses keys. U accepts an order. T turns orders off or on. Player 2 uses the mouse buttons on the right."
    : "W A S D drives. Q honks. U accepts an order. T turns orders off or on.";
  game = new DeliveryGame(
    view,
    map,
    kind,
    shownMoney,
    readCount(TRIPS_KEY),
    readList(CARS_KEY),
    readText(DRIVE_KEY),
    players,
    input,
    input2,
    renderHud,
    (money, trips) => {
      writeCount(MONEY_KEY, money);
      writeCount(TRIPS_KEY, trips);
    },
    (owned, driving) => {
      writeList(CARS_KEY, owned);
      writeText(DRIVE_KEY, driving);
    },
    look.shirt,
    look.extras,
    look.hair,
    (shirt, extras, hair) => {
      writeText(LOOK_KEY, `${shirt}|${extras}|${hair}`);
    },
    readBag(),
    writeBag,
    shownMoney2,
    readCount(TRIPS2_KEY),
    (money, trips) => {
      writeCount(MONEY2_KEY, money);
      writeCount(TRIPS2_KEY, trips);
    },
    players === 2 ? map2 : null,
    resume,
  );
  game.setMuted(muted);
  remember();
}

function sizeFullMap(canvas: HTMLCanvasElement, half: boolean) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, half ? window.innerWidth / 2 : window.innerWidth);
  const height = Math.max(1, window.innerHeight - 72);
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
}

function openMap(who: 1 | 2 = 1) {
  if (!game) return;
  const half = players === 2;
  if (who === 2) {
    bigMap2.hidden = false;
    sizeFullMap(fullMap2, true);
    game.setFullMap(fullMap2, 2);
    game.setMapHold(2, true);
    return;
  }
  bigMap.hidden = false;
  bigMap.classList.toggle("half", half);
  mapLabel.textContent = half ? "Player 1 map" : "Map";
  sizeFullMap(fullMap, half);
  game.setFullMap(fullMap, 1);
  game.setMapHold(1, true);
}

function closeMap(who?: 1 | 2) {
  if (who !== 2) {
    bigMap.hidden = true;
    bigMap.classList.remove("half");
    game?.setFullMap(null, 1);
    game?.setMapHold(1, false);
  }
  if (who !== 1) {
    bigMap2.hidden = true;
    game?.setFullMap(null, 2);
    game?.setMapHold(2, false);
  }
}

function backToMenu() {
  remember();
  closeMap();
  keys.clear();
  held.gas = held.brake = held.left = held.right = false;
  syncInput();
  game?.dispose();
  game = null;
  hud.hidden = true;
  view.hidden = true;
  menu.hidden = false;
  paintWallet();
  paintContinue();
}

const DRIVE_KEYS = ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];

function driveKey(event: KeyboardEvent) {
  if (event.code.startsWith("Key") || event.code.startsWith("Arrow")) return event.code;
  const letter = event.key.toLowerCase();
  if (letter === "w") return "KeyW";
  if (letter === "a") return "KeyA";
  if (letter === "s") return "KeyS";
  if (letter === "d") return "KeyD";
  if (letter === "q") return "KeyQ";
  if (letter === "p") return "KeyP";
  return "";
}

function trackDriveKey(event: KeyboardEvent, down: boolean) {
  const code = driveKey(event);
  if (down && !event.repeat && game && (code === "KeyU" || code === "KeyT")) {
    event.preventDefault();
    if (code === "KeyU") game.acceptOrder();
    else game.toggleOrders();
    return;
  }
  if (down && players === 2 && !event.repeat && game) {
    if (code === "KeyM") {
      event.preventDefault();
      backToMenu();
      return;
    }
    if (code === "KeyH") {
      event.preventDefault();
      game.goHome();
      return;
    }
    if (code === "KeyG") {
      event.preventDefault();
      game.getOut();
      return;
    }
    if (code === "KeyI") {
      event.preventDefault();
      game.getInCar();
      return;
    }
    if (code === "KeyB") {
      event.preventDefault();
      game.returnToCar();
      return;
    }
  }
  if (down && (code === "KeyQ" || code === "KeyP")) {
    event.preventDefault();
    if (code === "KeyQ") game?.honk();
    else game?.honkBuddy();
    return;
  }
  if (!code || !DRIVE_KEYS.includes(code)) return;
  event.preventDefault();
  if (down) keys.add(code);
  else keys.delete(code);
  syncInput();
}

window.addEventListener("keydown", (event) => trackDriveKey(event, true));
window.addEventListener("keyup", (event) => trackDriveKey(event, false));
window.addEventListener("blur", () => {
  keys.clear();
  held.gas = held.brake = held.left = held.right = false;
  syncInput();
});

function holdButton(id: string, flag: keyof typeof held) {
  const button = mustGet<HTMLButtonElement>(id);
  const down = (event: PointerEvent) => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    held[flag] = true;
    syncInput();
  };
  const up = (event: PointerEvent) => {
    held[flag] = false;
    syncInput();
    if (button.hasPointerCapture(event.pointerId)) button.releasePointerCapture(event.pointerId);
  };
  button.addEventListener("pointerdown", down);
  button.addEventListener("pointerup", up);
  button.addEventListener("pointercancel", up);
}

mustGet<HTMLButtonElement>("#btn-horn").addEventListener("pointerdown", (event) => {
  event.preventDefault();
  if (players === 2) game?.honkBuddy();
  else game?.honk();
});
holdButton("#btn-gas", "gas");
holdButton("#btn-brake", "brake");
holdButton("#btn-left", "left");
holdButton("#btn-right", "right");
mustGet<HTMLButtonElement>("#p2-menu").addEventListener("click", () => {
  if (players === 2) backToMenu();
});
mustGet<HTMLButtonElement>("#p2-house").addEventListener("click", () => {
  if (players === 2) game?.buddyGoHome();
});
mustGet<HTMLButtonElement>("#p2-out").addEventListener("click", () => {
  if (players === 2) game?.buddyGetOut();
});
mustGet<HTMLButtonElement>("#p2-in").addEventListener("click", () => {
  if (players === 2) game?.buddyGetIn();
});
mustGet<HTMLButtonElement>("#p2-back").addEventListener("click", () => {
  if (players === 2) game?.buddyReturn();
});

function setPlayers(count: 1 | 2) {
  players = count;
  paintWallet();
  for (const pick of document.querySelectorAll<HTMLButtonElement>(".pick")) {
    pick.classList.toggle("on", pick.dataset.players === String(count));
  }
  const tips = mustGet<HTMLElement>("#tips");
  tips.replaceChildren(
    ...(players === 2
      ? [
          ["Player 1", "W A S D · Q honk · U accept · T orders · M menu · H house · G out · I in · B car"],
          ["Player 2", "mouse buttons on the right"],
        ]
      : [
          ["Drive", "W A S D or the arrow keys"],
          ["Q", "honk"],
          ["U", "accept the order"],
          ["T", "turn orders off or on"],
        ]
    ).map(([name, copy]) => {
      const item = document.createElement("li");
      const strong = document.createElement("b");
      strong.textContent = name;
      item.append(strong, ` ${copy}`);
      return item;
    }),
  );
}

for (const button of document.querySelectorAll<HTMLButtonElement>(".pick")) {
  button.addEventListener("click", () => {
    setPlayers(button.dataset.players === "2" ? 2 : 1);
  });
}

for (const button of document.querySelectorAll<HTMLButtonElement>(".job")) {
  button.addEventListener("click", () => {
    const kind = button.dataset.job;
    if (kind === "cab" || kind === "box" || kind === "eats") start(kind);
  });
}

muteBtn.addEventListener("click", () => {
  muted = !muted;
  muteBtn.textContent = muted ? "Sound off" : "Sound on";
  game?.setMuted(muted);
});
unstuckBtn.addEventListener("click", () => game?.unstuck());
mustGet<HTMLButtonElement>("#go-home").addEventListener("click", () => game?.goHome());
backCarBtn.addEventListener("click", () => game?.returnToCar());
hopBtn.addEventListener("click", () => game?.toggleSeat());
sitBtn.addEventListener("click", () => game?.toggleChair());
phoneAccept.addEventListener("click", () => game?.acceptOrder());
ordersToggle.addEventListener("click", () => game?.toggleOrders());
phone2Accept.addEventListener("click", () => game?.acceptBuddyOrder());
orders2Toggle.addEventListener("click", () => game?.toggleBuddyOrders());
menuBtn.addEventListener("click", backToMenu);
map.addEventListener("click", () => openMap(1));
map2.addEventListener("click", () => openMap(2));
mustGet<HTMLButtonElement>("#map-close").addEventListener("click", () => closeMap(1));
mustGet<HTMLButtonElement>("#map2-close").addEventListener("click", () => closeMap(2));
window.addEventListener("resize", () => {
  if (!bigMap.hidden) sizeFullMap(fullMap, players === 2);
  if (!bigMap2.hidden) sizeFullMap(fullMap2, true);
});

const TUTORIAL = [
  {
    title: "Get paid",
    body: "Pick Cab, Box, or Eats. Deliver the order and earn GoGoBucks. Press Continue to pick up where you left off.",
  },
  {
    title: "Drive",
    body: "Stay on the gray roads. The buttons on a phone or iPad do the same thing.",
  },
  {
    title: "Controls",
    body: "One player uses the whole screen. W A S D drives, and the arrow keys do too. Q honks. U accepts an order. T turns orders off, and T again turns them on.\nTwo players split the screen. Player 1 uses W A S D and Q. U accepts. T turns orders off or on. M is the menu, H goes home, G gets out, I gets in, and B goes back to the car. Player 2 uses the arrow keys and P.\nDrag the screen to look around.",
  },
  {
    title: "Your phone",
    body: "The phone is at the top left. When it rings, read the pay and press U to accept. Press T to turn orders off, and press T again to turn them back on.",
  },
  {
    title: "Live your life",
    body: "Turn off orders. Buy food, then sit in an empty chair and eat.",
  },
  {
    title: "Food and packages",
    body: "Get out and walk in. The yellow arrow marks the counter. Drive to the house, go inside, and hand it over. Don't stop in the road.",
  },
  {
    title: "Taxi rides",
    body: "Slow down so they can get in. Drive to the pin and slow down so they can get out.",
  },
  {
    title: "Map and shops",
    body: "The blue line shows the way. Click the map, then press X. Visit your house, the mall, or the garage when you are not on a job.",
  },
];

const tutorial = mustGet<HTMLElement>("#tutorial");
const tutorialCount = mustGet<HTMLElement>("#tutorial-count");
const tutorialTitle = mustGet<HTMLElement>("#tutorial-title");
const tutorialBody = mustGet<HTMLElement>("#tutorial-body");
const tutorialBack = mustGet<HTMLButtonElement>("#tutorial-back");
const tutorialNext = mustGet<HTMLButtonElement>("#tutorial-next");
let tutorialStep = 0;

function showTutorialStep() {
  const page = TUTORIAL[tutorialStep];
  if (!page) return;
  tutorialCount.textContent = `Step ${tutorialStep + 1} of ${TUTORIAL.length}`;
  tutorialTitle.textContent = page.title;
  tutorialBody.textContent = page.body;
  tutorialBack.disabled = tutorialStep === 0;
  tutorialNext.textContent = tutorialStep === TUTORIAL.length - 1 ? "Done" : "Next";
}

function openTutorial() {
  tutorialStep = 0;
  showTutorialStep();
  tutorial.hidden = false;
}

function closeTutorial() {
  tutorial.hidden = true;
}

mustGet<HTMLButtonElement>("#tutorial-open").addEventListener("click", openTutorial);
mustGet<HTMLButtonElement>("#tutorial-close").addEventListener("click", closeTutorial);
tutorialBack.addEventListener("click", () => {
  tutorialStep = Math.max(0, tutorialStep - 1);
  showTutorialStep();
});
tutorialNext.addEventListener("click", () => {
  if (tutorialStep >= TUTORIAL.length - 1) {
    closeTutorial();
    return;
  }
  tutorialStep += 1;
  showTutorialStep();
});

continueBtn.addEventListener("click", () => {
  const saved = readPlay();
  if (!saved) return;
  setPlayers(saved.players);
  start(saved.kind, saved);
});
window.addEventListener("pagehide", remember);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") remember();
});
window.setInterval(remember, 1500);

paintWallet();
paintContinue();
