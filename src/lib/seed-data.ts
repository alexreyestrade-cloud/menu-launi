export const CATEGORIES = [
  { id: 'botanitas', name: 'Botanitas',          icon: '🥘', color: '#84CC16', order: 1 },
  { id: 'charolas',  name: 'Charolas',           icon: '🍽️', color: '#F43F5E', order: 2 },
  { id: 'res',       name: 'Res',               icon: '🥩', color: '#C45022', order: 3 },
  { id: 'puerco',    name: 'Puerco',             icon: '🐷', color: '#E8A020', order: 4 },
  { id: 'mariscos',  name: 'Mariscos',           icon: '🦐', color: '#0EA5E9', order: 5 },
  { id: 'snacks',    name: 'Snacks',             icon: '🍟', color: '#F97316', order: 6 },
  { id: 'chelas',    name: 'Chelas',             icon: '🍺', color: '#F59E0B', order: 7 },
  { id: 'botellas',  name: 'Botellas',           icon: '🥃', color: '#8B5CF6', order: 8 },
  { id: 'refrescos', name: 'Refrescos y Bebidas',icon: '🥤', color: '#06B6D4', order: 9 },
  { id: 'postres',   name: 'Postres',            icon: '🍮', color: '#EC4899', order: 10 },
  { id: 'extras',    name: 'Extras',             icon: '✨', color: '#10B981', order: 11 },
];

export const PRODUCTS = [
  // ── RES ──────────────────────────────────────────────────────────────────
  { name: 'Asada',             category: 'res', price: 130, halfPrice: 75,  available: true, featured: true  },
  { name: 'Puntas al Albañil', category: 'res', price: 140, halfPrice: 80,  available: true, featured: true  },
  { name: 'Carne Tartara',     category: 'res', price: 110, halfPrice: 60,  available: true, featured: false },
  { name: 'Tripa',             category: 'res', price: 120,                 available: true, featured: false },
  { name: 'Corazón',           category: 'res', price: 80,                  available: true, featured: false },
  { name: 'Tasajo',            category: 'res', price: 140,                 available: true, featured: false },

  // ── PUERCO ───────────────────────────────────────────────────────────────
  { name: 'Costilla',          category: 'puerco', price: 130, halfPrice: 75,  available: true, featured: true  },
  { name: 'Chorizo',           category: 'puerco', price: 110, halfPrice: 65,  available: true, featured: false },
  { name: 'Longaniza',         category: 'puerco', price: 110, halfPrice: 65,  available: true, featured: false },
  { name: 'Menudencia',        category: 'puerco', price: 60,                  available: true, featured: false },
  { name: 'Chicharrón s/v',    category: 'puerco', price: 60,                  available: true, featured: false },
  { name: 'Patita',            category: 'puerco', price: 70,                  available: true, featured: false },
  { name: 'Carraca',           category: 'puerco', price: 120,                 available: true, featured: false },

  // ── MARISCOS ─────────────────────────────────────────────────────────────
  { name: 'Pulpa Uni',             category: 'mariscos', price: 130,                  available: true, featured: true  },
  { name: 'Ensalada de Pulpa',     category: 'mariscos', price: 130,                  available: true, featured: false },
  { name: 'Pulpa Agua Chile',      category: 'mariscos', price: 130,                  available: true, featured: true  },
  { name: 'Camarón Seco c/q',      category: 'mariscos', price: 100,                  available: true, featured: false },
  { name: 'Ens. Camarón Seco',     category: 'mariscos', price: 100, halfPrice: 60,   available: true, featured: false },
  { name: 'Al mojo',               category: 'mariscos', price: 140, halfPrice: 80,   available: true, featured: false },
  { name: 'Hueva',                 category: 'mariscos', price: null, priceLabel: 'Precio al pedir', available: true, featured: false },
  { name: 'Macabil',               category: 'mariscos', price: 80,                   available: true, featured: false },
  { name: 'Seco Aguachile',        category: 'mariscos', price: 100, halfPrice: 60,   available: true, featured: false },

  // ── BOTANITAS (todas $50) ─────────────────────────────────────────────────
  { name: 'Tinga',        category: 'botanitas', price: 50, available: true, featured: false },
  { name: 'Cotija',       category: 'botanitas', price: 50, available: true, featured: false },
  { name: 'Salpicón',     category: 'botanitas', price: 50, available: true, featured: false },
  { name: 'Quesillo',     category: 'botanitas', price: 50, available: true, featured: false },
  { name: 'Butifarra',    category: 'botanitas', price: 50, available: true, featured: false },
  { name: 'Frijoles UNI', category: 'botanitas', price: 50, available: true, featured: false },
  { name: 'Ensalada Rusa',category: 'botanitas', price: 50, available: true, featured: false },

  // ── SNACKS ────────────────────────────────────────────────────────────────
  { name: 'Alitas (BBQ, Parm., Limón, Búfalo)',              category: 'snacks', price: null, priceLabel: 'Precio al pedir', available: true, featured: true  },
  { name: 'Papas Gajo (Preparadas)',                         category: 'snacks', price: 90,  available: true, featured: false },
  { name: 'Papas a la Francesa',                             category: 'snacks', price: 70,  available: true, featured: false },
  { name: 'Paq. Infantil (Nuggets, Papas, Jugo, Libro p/Colorear)', category: 'snacks', price: 80, available: true, featured: false },
  { name: 'Cacahuates Enchilados y C/cáscara',               category: 'snacks', price: 20,  available: true, featured: false },
  { name: 'Palomitas Microondas',                            category: 'snacks', price: 40,  available: true, featured: false },
  { name: 'Guacamole',                                       category: 'snacks', price: 80,  available: true, featured: false },

  // ── POSTRES ───────────────────────────────────────────────────────────────
  { name: 'Flan Napolitano', category: 'postres', price: 40, available: true, featured: false },
  { name: 'Fresas con Crema', category: 'postres', price: 40, available: true, featured: false },

  // ── REFRESCOS Y BEBIDAS ──────────────────────────────────────────────────
  { name: 'Refrescos',                                             category: 'refrescos', price: 35, available: true, featured: false },
  { name: 'Arizona',                                               category: 'refrescos', price: 35, available: true, featured: false },
  { name: 'Power',                                                 category: 'refrescos', price: 40, available: true, featured: false },
  { name: 'Mineral 2L',                                            category: 'refrescos', price: 80, available: true, featured: false },
  { name: 'Electrolic',                                            category: 'refrescos', price: 40, available: true, featured: false },
  { name: 'Jarras Aguas (Jamaica, Horchata, Limón, Tascalate)',    category: 'refrescos', price: 80, available: true, featured: true  },
  { name: 'Coca Cola 2.5L',                                        category: 'refrescos', price: 80, available: true, featured: false },
  { name: 'Clamato',                                               category: 'refrescos', price: 45, available: true, featured: false },
  { name: 'Chirimico',                                             category: 'refrescos', price: 40, available: true, featured: false },
  { name: 'Caribe',                                                category: 'refrescos', price: 40, available: true, featured: false },
  { name: 'Mineral 600ml',                                         category: 'refrescos', price: 35, available: true, featured: false },
  { name: 'Agua',                                                  category: 'refrescos', price: 30, available: true, featured: false },

  // ── CHELAS ───────────────────────────────────────────────────────────────
  { name: 'Corona Fam',                           category: 'chelas', price: 60,  available: true, featured: false },
  { name: 'XX',                                   category: 'chelas', price: 60,  available: true, featured: false },
  { name: 'TKT',                                  category: 'chelas', price: 60,  available: true, featured: false },
  { name: 'Modelo Litro',                         category: 'chelas', price: 65,  available: true, featured: false },
  { name: 'Modelo Lata',                          category: 'chelas', price: 35,  available: true, featured: false },
  { name: 'Modelo Clara',                         category: 'chelas', price: 35,  available: true, featured: false },
  { name: '½ Corona',                             category: 'chelas', price: 30,  available: true, featured: false },
  { name: '½ Victoria',                           category: 'chelas', price: 30,  available: true, featured: false },
  { name: 'Michelada Clásica/Mango — Jarra Litro (XX, TKT, Corona)',  category: 'chelas', price: 100, available: true, featured: true },
  { name: 'Micheladas ½ (Corona, Victoria, Modelo)',                   category: 'chelas', price: 60,  available: true, featured: false },

  // ── BOTELLAS ─────────────────────────────────────────────────────────────
  { name: 'Black and White', category: 'botellas', price: null, priceLabel: 'Precio al pedir', available: true, featured: false },
  { name: 'Bacardí',         category: 'botellas', price: null, priceLabel: 'Precio al pedir', available: true, featured: false },
  { name: '100 Años',        category: 'botellas', price: null, priceLabel: 'Precio al pedir', available: true, featured: false },
  { name: 'Don Julio',       category: 'botellas', price: null, priceLabel: 'Precio al pedir', available: true, featured: true  },
  { name: 'Maestro Dobel',   category: 'botellas', price: null, priceLabel: 'Precio al pedir', available: true, featured: false },

  // ── EXTRAS ───────────────────────────────────────────────────────────────
  { name: 'Aceitunas',   category: 'extras', price: 40, available: true, featured: false },
  { name: 'Queso Crema', category: 'extras', price: 25, available: true, featured: false },

  // ── CHAROLAS ─────────────────────────────────────────────────────────────
  {
    name: 'Charola para 6 Personas',
    category: 'charolas',
    price: 400,
    description: '4 Botanitas + 3 A Elegir: Patita, Corazón, Carraca, Costillita, Chorizo, Longaniza, Asada, Macabil, Tártara, Puntas',
    available: true,
    featured: true,
  },
  {
    name: 'Charola para 8 Personas',
    category: 'charolas',
    price: 600,
    description: '3 Botanitas + 4 Botanas a Elegir de Nuestra Carta',
    available: true,
    featured: true,
  },
];
