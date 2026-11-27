export type ShopKind = "clothes" | "accessory" | "food" | "hair";

export type ShopItem = {
  id: string;
  name: string;
  price: number;
  color?: number;
  wear?: string;
};

export const SHOP_ITEMS: Record<ShopKind, ShopItem[]> = {
  clothes: [
    { id: "red", name: "Red jacket", price: 8, color: 0xe25b5b },
    { id: "blue", name: "Blue hoodie", price: 8, color: 0x3d7ec9 },
    { id: "yellow", name: "Sunny shirt", price: 5, color: 0xf2d34b },
    { id: "green", name: "Green tee", price: 6, color: 0x3ddc84 },
    { id: "pink", name: "Pink top", price: 8, color: 0xf48fb1 },
    { id: "black", name: "Cool black", price: 12, color: 0x2c313a },
    { id: "orange", name: "Orange hoodie", price: 8, color: 0xff8a3d },
    { id: "purple", name: "Purple sweater", price: 9, color: 0xb07be0 },
    { id: "white", name: "White tee", price: 5, color: 0xf7f4ee },
    { id: "cap", name: "Cap", price: 6, wear: "cap" },
    { id: "scarf", name: "Scarf", price: 7, wear: "scarf" },
    { id: "vest", name: "Vest", price: 8, wear: "vest" },
  ],
  accessory: [
    { id: "none", name: "No jewelry", price: 0 },
    { id: "earrings", name: "Earrings", price: 6 },
    { id: "necklace", name: "Necklace", price: 8 },
    { id: "bracelet", name: "Bracelet", price: 7 },
    { id: "glasses", name: "Sunglasses", price: 8 },
    { id: "bow", name: "Bow", price: 5 },
    { id: "crown", name: "Crown", price: 15 },
  ],
  food: [
    { id: "cookie", name: "Cookie", price: 3 },
    { id: "smoothie", name: "Smoothie", price: 5 },
    { id: "burger", name: "Burger", price: 6 },
    { id: "slice", name: "Pizza slice", price: 7 },
  ],
  hair: [
    { id: "short", name: "Short cut", price: 6 },
    { id: "buzz", name: "Buzz cut", price: 5 },
    { id: "long", name: "Long hair", price: 10 },
    { id: "curly", name: "Curly hair", price: 9 },
    { id: "ponytail", name: "Ponytail", price: 8 },
    { id: "bun", name: "Top bun", price: 8 },
    { id: "spiky", name: "Spiky hair", price: 9 },
    { id: "pigtails", name: "Pigtails", price: 8 },
  ],
};

const STALL_ITEMS: Record<string, ShopItem[]> = {
  pizza: [
    { id: "cheese", name: "Cheese slice", price: 4 },
    { id: "pepperoni", name: "Pepperoni slice", price: 5 },
    { id: "veggie", name: "Veggie slice", price: 5 },
    { id: "meat", name: "Meat feast", price: 7 },
    { id: "garlic", name: "Garlic bread", price: 3 },
    { id: "sticks", name: "Pizza sticks", price: 4 },
  ],
  taco: [
    { id: "taco", name: "Taco", price: 4 },
    { id: "burrito", name: "Burrito", price: 6 },
    { id: "nachos", name: "Nachos", price: 5 },
    { id: "quesa", name: "Quesadilla", price: 6 },
    { id: "rice", name: "Rice bowl", price: 6 },
    { id: "churro", name: "Churro", price: 3 },
  ],
  burger: [
    { id: "burger", name: "Cheeseburger", price: 6 },
    { id: "fries", name: "Fries", price: 4 },
    { id: "double", name: "Double burger", price: 8 },
    { id: "chicken", name: "Chicken burger", price: 7 },
    { id: "rings", name: "Onion rings", price: 4 },
    { id: "shake", name: "Milkshake", price: 5 },
  ],
  noodle: [
    { id: "bowl", name: "Noodle bowl", price: 7 },
    { id: "soup", name: "Soup", price: 5 },
    { id: "spicy", name: "Spicy noodles", price: 7 },
    { id: "dumpling", name: "Dumplings", price: 6 },
    { id: "rice", name: "Fried rice", price: 6 },
    { id: "rolls", name: "Egg rolls", price: 4 },
  ],
  smoothie: [
    { id: "berry", name: "Berry smoothie", price: 5 },
    { id: "mango", name: "Mango smoothie", price: 5 },
    { id: "banana", name: "Banana smoothie", price: 5 },
    { id: "strawberry", name: "Strawberry smoothie", price: 5 },
    { id: "green", name: "Green smoothie", price: 6 },
    { id: "peanut", name: "Peanut smoothie", price: 6 },
  ],
  snacks: [
    { id: "cookie", name: "Cookie", price: 3 },
    { id: "chips", name: "Chips", price: 3 },
    { id: "pretzel", name: "Pretzel", price: 4 },
    { id: "popcorn", name: "Popcorn", price: 4 },
    { id: "candy", name: "Candy", price: 2 },
    { id: "bar", name: "Granola bar", price: 3 },
  ],
  donut: [
    { id: "glazed", name: "Glazed donut", price: 3 },
    { id: "chocolate", name: "Chocolate donut", price: 4 },
    { id: "sprinkle", name: "Sprinkle donut", price: 4 },
    { id: "jelly", name: "Jelly donut", price: 4 },
    { id: "maple", name: "Maple bar", price: 4 },
    { id: "holes", name: "Donut holes", price: 3 },
  ],
  bakery: [
    { id: "roll", name: "Cinnamon roll", price: 4 },
    { id: "croissant", name: "Croissant", price: 4 },
    { id: "muffin", name: "Muffin", price: 3 },
    { id: "bagel", name: "Bagel", price: 4 },
    { id: "cookie", name: "Bakery cookie", price: 3 },
    { id: "brownie", name: "Brownie", price: 4 },
  ],
  juice: [
    { id: "orange", name: "Orange juice", price: 3 },
    { id: "fruit", name: "Fruit cup", price: 4 },
    { id: "apple", name: "Apple juice", price: 3 },
    { id: "lemon", name: "Lemonade", price: 3 },
    { id: "berry", name: "Berry juice", price: 4 },
    { id: "blend", name: "Fruit smoothie", price: 5 },
  ],
  scoop: [
    { id: "cone", name: "Ice cream cone", price: 4 },
    { id: "sundae", name: "Sundae", price: 6 },
    { id: "shake", name: "Ice cream shake", price: 5 },
    { id: "split", name: "Banana split", price: 7 },
    { id: "sandwich", name: "Ice cream sandwich", price: 5 },
    { id: "float", name: "Ice cream float", price: 5 },
  ],
  sandwich: [
    { id: "turkey", name: "Turkey sandwich", price: 6 },
    { id: "cheese", name: "Grilled cheese", price: 5 },
    { id: "ham", name: "Ham sandwich", price: 6 },
    { id: "veggie", name: "Veggie sandwich", price: 5 },
    { id: "blt", name: "BLT", price: 6 },
    { id: "combo", name: "Soup and sandwich", price: 8 },
  ],
  "fair-cake": [{ id: "cake", name: "Funnel cake", price: 5 }],
  "fair-dog": [{ id: "dog", name: "Corn dog", price: 4 }],
  "fair-fluff": [{ id: "fluff", name: "Cotton candy", price: 4 }],
  "fair-pop": [{ id: "pop", name: "Popcorn", price: 3 }],
  "fair-lemon": [{ id: "lemon", name: "Lemonade", price: 3 }],
  "fair-apple": [{ id: "apple", name: "Caramel apple", price: 4 }],
  "pickup-fair": [{ id: "ticket", name: "Park ticket", price: 5 }],
  chicken: [
    { id: "fried", name: "Fried chicken", price: 7 },
    { id: "basket", name: "Chicken and fries", price: 8 },
    { id: "tenders", name: "Chicken tenders", price: 6 },
    { id: "wings", name: "Wings", price: 7 },
    { id: "biscuit", name: "Biscuit", price: 3 },
    { id: "slaw", name: "Coleslaw", price: 3 },
  ],
};

export function itemsForStall(id: string, kind: ShopKind) {
  return STALL_ITEMS[id] ?? SHOP_ITEMS[kind];
}

export function shopBlurb(kind: ShopKind) {
  if (kind === "clothes") return "Pick a shirt, cap, scarf, or vest. You can wear more than one.";
  if (kind === "accessory") return "Add jewelry. It stays on with your clothes.";
  if (kind === "hair") return "Pick a hair style. It stays on when you leave.";
  return "Buy food, sit at a table, and eat it.";
}
