// Word Alchemy — the compound-word dictionary.
// Every entry is two everyday English words that fuse into one real compound
// word. Stored as [first, second] pairs; the fused word is their concatenation.
// No proper nouns, no hyphens, no plurals: each part stands alone as a word.

export const COMPOUNDS = [
  ['RAIN', 'BOW'], ['RAIN', 'COAT'], ['RAIN', 'DROP'], ['RAIN', 'FALL'], ['RAIN', 'STORM'],
  ['SNOW', 'BALL'], ['SNOW', 'FLAKE'], ['SNOW', 'MAN'], ['SNOW', 'STORM'], ['SNOW', 'FALL'],
  ['SNOW', 'DROP'], ['SNOW', 'SHOE'], ['SNOW', 'BIRD'], ['SNOW', 'BOARD'], ['SNOW', 'PLOW'],
  ['SUN', 'LIGHT'], ['SUN', 'SET'], ['SUN', 'FLOWER'], ['SUN', 'BEAM'], ['SUN', 'SHINE'],
  ['SUN', 'BURN'], ['SUN', 'RISE'], ['SUN', 'ROOF'], ['SUN', 'SPOT'], ['SUN', 'TAN'],
  ['SUN', 'GLASSES'], ['SUN', 'FISH'],
  ['MOON', 'LIGHT'], ['MOON', 'BEAM'], ['MOON', 'CAKE'], ['MOON', 'FISH'],
  ['HONEY', 'MOON'], ['HONEY', 'BEE'], ['HONEY', 'COMB'], ['HONEY', 'DEW'],
  ['STAR', 'LIGHT'], ['STAR', 'FISH'], ['STAR', 'FRUIT'],
  ['DAY', 'LIGHT'],
  ['FIRE', 'FLY'], ['FIRE', 'WORK'], ['FIRE', 'BALL'], ['FIRE', 'PLACE'], ['FIRE', 'WOOD'],
  ['FIRE', 'MAN'], ['FIRE', 'TRUCK'], ['FIRE', 'HOUSE'], ['FIRE', 'PROOF'], ['FIRE', 'CRACKER'],
  ['WATER', 'FALL'], ['WATER', 'MELON'], ['WATER', 'PROOF'], ['WATER', 'COLOR'], ['WATER', 'WAY'],
  ['WATER', 'FRONT'], ['WATER', 'WORKS'], ['WATER', 'BED'], ['WATER', 'MARK'], ['WATER', 'LINE'],
  ['WATER', 'BIRD'], ['WATER', 'POWER'], ['WATER', 'SPOUT'], ['WATER', 'SKI'], ['WATER', 'COURSE'],
  ['WATER', 'CRAFT'], ['WATER', 'FOWL'],
  ['THUNDER', 'STORM'], ['THUNDER', 'BOLT'],
  ['LIGHT', 'HOUSE'], ['LIGHT', 'BULB'],
  ['FLASH', 'LIGHT'], ['STREET', 'LIGHT'],
  ['BUTTER', 'FLY'], ['BUTTER', 'CUP'], ['BUTTER', 'NUT'],
  ['DRAGON', 'FLY'], ['DRAGON', 'FRUIT'],
  ['HORSE', 'FLY'], ['HOUSE', 'FLY'],
  ['LADY', 'BUG'], ['GRASS', 'HOPPER'],
  ['SEA', 'HORSE'], ['SEA', 'SHELL'], ['SEA', 'SIDE'], ['SEA', 'SHORE'], ['SEA', 'FOOD'],
  ['SEA', 'WEED'], ['SEA', 'GULL'], ['SEA', 'PORT'], ['SEA', 'COAST'], ['SEA', 'SCAPE'], ['SEA', 'SICK'],
  ['JELLY', 'FISH'], ['GOLD', 'FISH'], ['CAT', 'FISH'], ['DOG', 'FISH'], ['SWORD', 'FISH'],
  ['SAIL', 'FISH'], ['CLOWN', 'FISH'], ['BLOW', 'FISH'], ['PUFFER', 'FISH'], ['CUTTLE', 'FISH'],
  ['SILVER', 'FISH'], ['CRAY', 'FISH'],
  ['BULL', 'DOG'], ['HOT', 'DOG'], ['WATCH', 'DOG'], ['SHEEP', 'DOG'], ['CORN', 'DOG'],
  ['BIRD', 'HOUSE'], ['DOG', 'HOUSE'], ['TREE', 'HOUSE'], ['GREEN', 'HOUSE'], ['WARE', 'HOUSE'],
  ['BOAT', 'HOUSE'], ['HEN', 'HOUSE'], ['PENT', 'HOUSE'], ['COURT', 'HOUSE'], ['SCHOOL', 'HOUSE'],
  ['ROAD', 'HOUSE'], ['STEAK', 'HOUSE'], ['CHOP', 'HOUSE'], ['MAD', 'HOUSE'], ['PLAY', 'HOUSE'],
  ['DOLL', 'HOUSE'],
  ['POP', 'CORN'], ['CUP', 'CAKE'], ['PAN', 'CAKE'], ['CHEESE', 'CAKE'], ['FRUIT', 'CAKE'],
  ['SHORT', 'CAKE'], ['GINGER', 'BREAD'], ['CORN', 'BREAD'], ['CORN', 'FIELD'],
  ['HOT', 'CAKE'], ['HOT', 'SHOT'], ['HOT', 'SPOT'], ['HOT', 'LINE'], ['HOT', 'HEAD'],
  ['MILK', 'SHAKE'],
  ['TOOTH', 'BRUSH'], ['TOOTH', 'PASTE'], ['TOOTH', 'ACHE'], ['TOOTH', 'PICK'],
  ['HAIR', 'BRUSH'], ['HAIR', 'CUT'], ['HAIR', 'LINE'], ['HAIR', 'PIN'], ['HAIR', 'BALL'], ['HAIR', 'SPRAY'],
  ['EYE', 'BALL'], ['EYE', 'BROW'], ['EYE', 'LASH'], ['EYE', 'LID'], ['EYE', 'GLASSES'],
  ['EYE', 'SIGHT'], ['EYE', 'SORE'], ['EYE', 'WITNESS'],
  ['EAR', 'DRUM'], ['EAR', 'MUFF'], ['EAR', 'PHONE'], ['EAR', 'RING'], ['EAR', 'SHOT'],
  ['EARTH', 'QUAKE'], ['EARTH', 'WORM'], ['EARTH', 'BOUND'],
  ['BOOK', 'WORM'], ['BOOK', 'CASE'], ['BOOK', 'STORE'], ['BOOK', 'SHOP'], ['BOOK', 'SHELF'],
  ['BOOK', 'LET'], ['BOOK', 'END'], ['BOOK', 'MARK'],
  ['KEY', 'BOARD'], ['KEY', 'CHAIN'], ['KEY', 'STONE'], ['KEY', 'HOLE'], ['KEY', 'WORD'],
  ['KEY', 'NOTE'], ['KEY', 'RING'],
  ['TEA', 'CUP'], ['TEA', 'POT'], ['TEA', 'SPOON'],
  ['TABLE', 'SPOON'], ['TABLE', 'CLOTH'], ['TABLE', 'TOP'], ['TABLE', 'WARE'], ['TABLE', 'LAND'],
  ['CROSS', 'WORD'], ['CROSS', 'ROAD'], ['CROSS', 'BOW'], ['CROSS', 'WALK'], ['CROSS', 'FIRE'],
  ['OVER', 'COAT'], ['OVER', 'PASS'], ['OVER', 'LOOK'], ['OVER', 'TIME'], ['OVER', 'HEAD'],
  ['OVER', 'FLOW'], ['OVER', 'LOAD'],
  ['UNDER', 'DOG'], ['UNDER', 'WEAR'], ['UNDER', 'GROUND'], ['UNDER', 'PASS'],
  ['UP', 'STAIRS'], ['UP', 'TOWN'], ['UP', 'BEAT'], ['UP', 'DATE'], ['UP', 'LOAD'],
  ['UP', 'HOLD'], ['UP', 'KEEP'], ['UP', 'GRADE'], ['UP', 'SIDE'],
  ['DOWN', 'STAIRS'], ['DOWN', 'TOWN'], ['DOWN', 'FALL'], ['DOWN', 'POUR'], ['DOWN', 'LOAD'],
  ['DOWN', 'GRADE'], ['DOWN', 'TIME'], ['DOWN', 'SIDE'],
  ['OUT', 'DOOR'], ['OUT', 'SIDE'], ['OUT', 'CAST'], ['OUT', 'COME'], ['OUT', 'FIT'],
  ['OUT', 'LINE'], ['OUT', 'LET'], ['OUT', 'LOOK'], ['OUT', 'POST'], ['OUT', 'PUT'],
  ['OUT', 'RAGE'], ['OUT', 'RUN'],
  ['IN', 'DOOR'], ['IN', 'SIDE'], ['IN', 'COME'], ['IN', 'FIELD'], ['IN', 'LAND'],
  ['IN', 'PUT'], ['IN', 'SET'], ['IN', 'SIGHT'], ['IN', 'TAKE'],
  ['BASKET', 'BALL'], ['VOLLEY', 'BALL'], ['BASE', 'BALL'], ['SOFT', 'BALL'], ['HARD', 'BALL'],
  ['GUM', 'BALL'], ['MOTH', 'BALL'], ['CANNON', 'BALL'], ['PIN', 'BALL'], ['PAINT', 'BALL'],
  ['HAND', 'BALL'], ['NET', 'BALL'], ['KICK', 'BALL'], ['DODGE', 'BALL'],
  ['STRAW', 'BERRY'], ['BLUE', 'BERRY'], ['BLACK', 'BERRY'], ['GOOSE', 'BERRY'], ['CLOUD', 'BERRY'],
  ['ELDER', 'BERRY'], ['RASP', 'BERRY'],
  ['GRAPE', 'FRUIT'], ['PASSION', 'FRUIT'],
  ['PINE', 'APPLE'], ['PEA', 'NUT'], ['CHEST', 'NUT'], ['HAZEL', 'NUT'], ['DOUGH', 'NUT'],
  ['EGG', 'PLANT'], ['EGG', 'SHELL'], ['EGG', 'HEAD'], ['EGG', 'CUP'], ['EGG', 'NOG'],
  ['CROSS', 'BOW'],
];

// Fused word for a pair of tiles, in either order; null when they do not fuse.
const FUSE_MAP = new Map();
for (const [a, b] of COMPOUNDS) {
  FUSE_MAP.set(`${a}|${b}`, a + b);
  FUSE_MAP.set(`${b}|${a}`, a + b);
}

export function fuseWords(a, b) {
  if (a === b) return null;
  return FUSE_MAP.get(`${a}|${b}`) ?? null;
}

// Every distinct part word, for dealing hands and drawing fresh tiles.
export const PARTS = [...new Set(COMPOUNDS.flat())];

// Deterministic PRNG so screenshot states reproduce exactly.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function random() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Deal a hand of `size` tiles that always holds at least one fusable pair:
// one whole compound's two parts, then random parts, shuffled.
export function dealHand(random, size = 8) {
  const pick = COMPOUNDS[Math.floor(random() * COMPOUNDS.length)];
  const hand = [pick[0], pick[1]];
  while (hand.length < size) {
    const part = PARTS[Math.floor(random() * PARTS.length)];
    if (!hand.includes(part)) hand.push(part);
  }
  for (let i = hand.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [hand[i], hand[j]] = [hand[j], hand[i]];
  }
  return hand;
}

// A fresh tile that is not already in the hand.
export function drawTile(random, hand) {
  for (let tries = 0; tries < 40; tries++) {
    const part = PARTS[Math.floor(random() * PARTS.length)];
    if (!hand.includes(part)) return part;
  }
  return PARTS[Math.floor(random() * PARTS.length)];
}
