# 🍺 La UNI Restobar — Menú Digital

Menú digital interactivo y panel administrativo para **Restaurant Familiar "La UNI"**.

**Stack:** Next.js 16 · Tailwind CSS v4 · Framer Motion · MongoDB · Zustand · TypeScript

---

## ✨ Características

### Vista Pública
- Hero animado con logo, teléfono e Instagram
- Barra de categorías sticky con transición fluida
- Buscador de productos en tiempo real
- Tarjetas con animaciones al cargar y hover
- **Carrito de compras** con contador flotante
- Botón de WhatsApp para enviar pedido directo
- Totalmente responsive (móvil y desktop)
- Diseño oscuro tipo cantina/bar

### Panel Administrativo (`/admin`)
- Login seguro con JWT
- **CRUD completo** de productos
- Crear / editar / eliminar productos
- Filtrar y ordenar la tabla de productos
- Crear nuevas categorías
- Subir imagen por URL
- Toggle disponible / popular
- Dashboard con estadísticas
- Sembrar BD con el menú completo del PDF

---

## 🚀 Instalación local

### 1. Clona o descarga el proyecto

```bash
git clone https://github.com/TU_USUARIO/la-uni-restobar.git
cd la-uni-restobar
npm install
```

### 2. Configura MongoDB Atlas (gratis)

1. Ve a [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Crea una cuenta gratis → **Create a Free Cluster (M0)**
3. En **Database Access**: crea un usuario con contraseña
4. En **Network Access**: agrega `0.0.0.0/0` (permite todo)
5. En **Clusters** → **Connect** → **Drivers** → **Node.js**
6. Copia la URI de conexión

### 3. Configura el archivo .env.local

Edita el archivo `.env.local` en la raíz del proyecto:

```env
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster0.xxxxx.mongodb.net/launirestobar?retryWrites=true&w=majority
ADMIN_EMAIL=admin@launi.mx
ADMIN_PASSWORD=launi2024
JWT_SECRET=cambia-esto-por-algo-seguro
```

### 4. Corre el servidor

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

### 5. Siembra la base de datos

Una vez que el servidor esté corriendo, **siembra el menú completo**:

**Desde el panel admin:**
1. Ve a `/admin` → inicia sesión
2. Haz clic en **"Sembrar BD"**

**O con curl:**
```bash
curl -X POST http://localhost:3000/api/seed
```

---

## 🔐 Panel Admin

- URL: `http://localhost:3000/admin`
- Email: `admin@launi.mx`
- Contraseña: `launi2024`

---

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── page.tsx                    # Menú público
│   ├── layout.tsx                  # Layout global
│   ├── globals.css
│   ├── admin/
│   │   ├── page.tsx                # Login
│   │   └── dashboard/page.tsx      # CRUD dashboard
│   └── api/
│       ├── products/route.ts
│       ├── products/[id]/route.ts
│       ├── categories/route.ts
│       ├── auth/route.ts
│       └── seed/route.ts
├── components/
│   ├── Hero.tsx
│   ├── CategoryNav.tsx
│   ├── ProductCard.tsx
│   ├── MenuSection.tsx
│   ├── SearchBar.tsx
│   ├── CartDrawer.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   └── admin/ProductForm.tsx
├── lib/
│   ├── mongodb.ts
│   ├── auth.ts
│   └── seed-data.ts        # Todo el menú del PDF
├── models/
│   ├── Product.ts
│   └── Category.ts
├── store/cartStore.ts
└── types/index.ts
```

---

## 📤 Subir a GitHub

```bash
cd la-uni-restobar
git init
git add .
git commit -m "feat: menú digital La UNI Restobar"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/la-uni-restobar.git
git push -u origin main
```

---

## ☁️ Deploy en Vercel

1. Ve a [vercel.com](https://vercel.com) → **New Project**
2. Importa tu repositorio de GitHub
3. En **Environment Variables** agrega:
   - `MONGODB_URI`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `JWT_SECRET`
4. Haz clic en **Deploy** ✅
5. Una vez deployado, ejecuta `/api/seed` (POST) para sembrar la BD

---

## 📞 Contacto del restaurante

- 📱 Teléfono: **961-674-52-42**
- 📍 Envíos a domicilio
- 📸 Instagram: **@La UNI restobar**
