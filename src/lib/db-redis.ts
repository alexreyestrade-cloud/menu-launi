import { Redis } from '@upstash/redis';
import { PRODUCTS, CATEGORIES } from './seed-data';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const KEYS = { products: 'uni:products', categories: 'uni:categories' } as const;

type Row = Record<string, unknown>;

// ── Helpers ─────────────────────────────────────────────────────

async function getAll<T>(key: string): Promise<T[]> {
  const data = await redis.get<T[]>(key);
  return data ?? [];
}

async function setAll(key: string, data: Row[]): Promise<void> {
  await redis.set(key, JSON.stringify(data));
}

// Siembra datos si Redis está vacío (primer arranque)
async function seedIfEmpty(): Promise<void> {
  const existing = await redis.get(KEYS.products);
  if (existing) return;
  const products = PRODUCTS.map((p, i) => ({ ...p, _id: `local-${i + 1}` }));
  await Promise.all([
    redis.set(KEYS.products,    JSON.stringify(products)),
    redis.set(KEYS.categories,  JSON.stringify(CATEGORIES)),
  ]);
}

// ── Products ─────────────────────────────────────────────────────

export async function getProducts(filters: { category?: string; available?: boolean } = {}) {
  await seedIfEmpty();
  const products = await getAll<Row>(KEYS.products);
  return products.filter((p) => {
    if (filters.category && filters.category !== 'all' && p.category !== filters.category) return false;
    if (filters.available && !p.available) return false;
    return true;
  });
}

export async function getProductById(id: string) {
  const products = await getAll<Row>(KEYS.products);
  return products.find((p) => p._id === id) ?? null;
}

export async function createProduct(data: Row) {
  const products = await getAll<Row>(KEYS.products);
  const product = { ...data, _id: `local-${Date.now()}` };
  products.push(product);
  await setAll(KEYS.products, products);
  return product;
}

export async function updateProduct(id: string, data: Row) {
  const products = await getAll<Row>(KEYS.products);
  const idx = products.findIndex((p) => p._id === id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...data, _id: id };
  await setAll(KEYS.products, products);
  return products[idx];
}

export async function deleteProduct(id: string) {
  const products = await getAll<Row>(KEYS.products);
  const next = products.filter((p) => p._id !== id);
  if (next.length === products.length) return false;
  await setAll(KEYS.products, next);
  return true;
}

// ── Categories ───────────────────────────────────────────────────

export async function getCategories() {
  await seedIfEmpty();
  // Categorías vienen siempre del código — son config, no datos de usuario
  return [...CATEGORIES].sort((a, b) => a.order - b.order);
}

export async function createCategory(data: Row) {
  const cats = await getAll<Row>(KEYS.categories);
  cats.push(data);
  await setAll(KEYS.categories, cats);
  return data;
}

export async function deleteCategoryById(id: string) {
  const cats = await getAll<Row>(KEYS.categories);
  await setAll(KEYS.categories, cats.filter((c) => c.id !== id));
}

// ── Ticker ───────────────────────────────────────────────────────

const TICKER_KEY = 'uni:ticker';
const DEFAULT_TICKER = 'SABOR AUTÉNTICO ✦ TRADICIÓN FAMILIAR ✦ LA UNI RESTOBAR ✦';

export async function getTicker(): Promise<string> {
  const text = await redis.get<string>(TICKER_KEY);
  return text ?? DEFAULT_TICKER;
}

export async function setTicker(text: string): Promise<void> {
  await redis.set(TICKER_KEY, text);
}
