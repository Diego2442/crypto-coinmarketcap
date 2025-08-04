
# Crypto Portfolio Tracker 🪙📊

Este es un proyecto fullstack construido con **Next.js**, **NestJS**, **MongoDB** y **Zustand**, cuyo propósito es permitir a los usuarios rastrear sus criptomonedas favoritas, ver información detallada sobre sus precios y estadísticas, y mantenerse actualizados mediante un sistema automatizado.

---

## 🚀 Propósito

- ✅ Consultar y visualizar información actualizada de criptomonedas.
- ✅ Crear una lista personalizada de criptomonedas favoritas.
- ✅ Automatizar la actualización de datos cada minuto mediante tareas programadas (`@nestjs/schedule`).
- ✅ Explorar detalles como:
  - Precio actual
  - Volumen de 24h
  - Porcentaje de cambio en 1h, 24h, 7d, 30d, etc.

---

## 🛠️ Tecnologías usadas

| Parte         | Tecnología                              |
|---------------|------------------------------------------|
| Frontend      | Next.js (App Router), React, TypeScript |
| UI            | Tailwind CSS, MUI (Material UI)         |
| Estado global | Zustand                                 |
| Backend       | NestJS                                  |
| Cron Jobs     | @nestjs/schedule                        |
| Base de datos | MongoDB                                 |
| Comunicación  | REST API                                |

---

## 📁 Estructura básica del proyecto

```
crypto-portfolio-tracker/
│
├── app/                        # Frontend
│   └── src/
│       ├── components/         # Componentes reutilizables
│       ├── pages/              # Rutas del App Router (Next.js)
│       ├── store/              # Zustand (estado global)
│       ├── utils/              # Funciones auxiliares (formato moneda, etc.)
│       ├── data/               # Datos estáticos o mocks
│       └── schema/             # Tipos y validaciones (Zod, TypeScript)
│
├── backend/                    # Backend (NestJS)
│   └── src/
│       ├── crypto/
│       │   ├── crypto.service.ts     # Lógica principal
│       │   ├── crypto.controller.ts  # Endpoints REST
│       │   └── crypto.scheduler.ts   # Cron que actualiza precios
│       └── app.module.ts
```

---

## ⚙️ Funcionalidades principales

- 📊 Tabla personalizada con criptomonedas seleccionadas.
- ✅ Selección de criptomonedas favoritas desde un modal con checkbox.
- 🔄 Actualización automática cada minuto desde el backend (usando CRON).
- 🔍 Vista detallada de cada cripto (con ruta tipo `/bitcoin`, `/ethereum`, etc).
- 💾 Estado persistente en localStorage gracias a Zustand.
- 📈 Gráfica con historial de precios.

---

## 🔌 API REST (NestJS)

### `GET /crypto`
Obtiene todas las criptomonedas disponibles.

### `GET /crypto/:id`
Devuelve los datos históricos y actuales de una criptomoneda.

### `POST /crypto`
Agrega nuevas criptomonedas o actualiza datos desde una fuente externa.

---

## ⏰ CRON: Actualización de precios

Archivo: `crypto.scheduler.ts`

```ts
@Injectable()
export class CryptoScheduler {
  constructor(private readonly cryptoService: CryptoService) {}

  @Cron('*/1 * * * *') // cada 1 minuto
  async handleCron() {
    await this.cryptoService.updateCryptos();
  }
}
```

Esto actualiza los precios automáticamente cada minuto en la base de datos.

---

## ▶️ Cómo ejecutar

### 1. Backend

```bash
cd backend
npm install
npm run start:dev
```

Asegúrate de tener MongoDB corriendo.

### 2. Frontend

```bash
cd app
npm install
npm run dev
```

Asegúrate de tener una variable de entorno `.env.local` con:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## 📌 Notas importantes

- La lista de criptomonedas se actualiza automáticamente cada minuto en el backend.
- El frontend usa Zustand para manejar una lista de criptomonedas seleccionadas.
- Las gráficas se generan con datos reales tomados del backend.
- Está preparado para escalar con más detalles por criptomoneda o autenticación futura.

---

## 🧑‍💻 Autor

Hecho con 💚 por [Andres Tovar]  
Siéntete libre de contribuir o reportar problemas.

---
