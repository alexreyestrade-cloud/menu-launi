/**
 * Base de datos local en JSON — sin MongoDB, sin configuración.
 * Los datos se guardan en /data/db.json dentro del proyecto.
 * Funciona perfectamente en local. Para producción en Vercel
 * el menú público siempre usa los datos del seed-data.ts.
 */

import fs from 'fs';
import path from 'path';
import { PRODUCTS, CATEGORIES } from './seed-data';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

interface DB {
  products: Record<string, unknown>[];
  categories: Record<string, unknown>[];
}

// Lee o inicializa la BD
export function readDB(): DB {
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(raw) as DB;
    }
  } catch {
    // archivo corrupto → reiniciar
  }
  // Primera vez: sembrar con datos del PDF
  const initial: DB = {
    categories: CATEGORIES.map((c) => ({ ...c })),
    products: PRODUCTS.map((p, i) => ({ ...p, _id: `local-${i + 1}` })),
  };
  writeDB(initial);
  return initial;
}

export function writeDB(db: DB): void {
  // Asegura que exista el directorio /data
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

// ── Products ────────────────────────────────────────────────────

export function getProducts(filters: { category?: string; available?: boolean } = {}) {
  const db = readDB();
  return db.products.filter((p: Record<string, unknown>) => {
    if (filters.category && filters.category !== 'all' && p.category !== filters.category) return false;
    if (filters.available && !p.available) return false;
    return true;
  });
}

export function createProduct(data: Record<string, unknown>) {
  const db = readDB();
  const product = { ...data, _id: `local-${Date.now()}` };
  db.products.push(product);
  writeDB(db);
  return product;
}

export function updateProduct(id: string, data: Record<string, unknown>) {
  const db = readDB();
  const idx = db.products.findIndex((p: Record<string, unknown>) => p._id === id);
  if (idx === -1) return null;
  db.products[idx] = { ...db.products[idx], ...data, _id: id };
  writeDB(db);
  return db.products[idx];
}

export function deleteProduct(id: string) {
  const db = readDB();
  const before = db.products.length;
  db.products = db.products.filter((p: Record<string, unknown>) => p._id !== id);
  if (db.products.length === before) return false;
  writeDB(db);
  return true;
}

export function getProductById(id: string) {
  return readDB().products.find((p: Record<string, unknown>) => p._id === id) ?? null;
}

// ── Categories ─────────────────────────────────────────────────

export function getCategories() {
  const db = readDB();
  return [...db.categories].sort(
    (a: Record<string, unknown>, b: Record<string, unknown>) =>
      (a.order as number) - (b.order as number)
  );
}

export function createCategory(data: Record<string, unknown>) {
  const db = readDB();
  db.categories.push(data);
  writeDB(db);
  return data;
}

export function deleteCategoryById(id: string) {
  const db = readDB();
  db.categories = db.categories.filter((c: Record<string, unknown>) => c.id !== id);
  writeDB(db);
}
