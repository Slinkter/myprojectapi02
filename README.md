# 👥 UserApp Pro — Enterprise User & Resource Management

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite)](https://vitejs.dev)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.2-764ABC?style=flat&logo=redux)](https://redux-toolkit.js.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat&logo=tailwindcss)](https://tailwindcss.com)
[![Zod](https://img.shields.io/badge/Validation-Zod-3E67B1?style=flat&logo=zod)](https://zod.dev)
[![Vitest](https://img.shields.io/badge/Testing-Vitest-FCC72B?style=flat&logo=vitest)](https://vitest.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Aplicación frontend de nivel empresarial para la administración y consulta de directorios de usuarios y publicaciones. Diseñada aplicando **Feature-Sliced Design (FSD)**, principios **Clean Code** y gestión de estado predecible con **Redux Toolkit**.

---

## 🎯 Características Principales

- **Directorio Interactivo de Usuarios**: Listado en tiempo real con filtrado rápido y visualización en tarjetas responsivas.
- **Detalle de Usuario & Perfil Completo**: Consulta de información corporativa, dirección y datos de contacto normalizados.
- **Feed de Publicaciones Asociadas**: Carga asíncrona de posts vinculados a cada usuario con estados de carga optimizados.
- **Validación de Esquema con Zod**: Blindaje de modelos de dominio garantizando que los datos de la API cumplan con los contratos tipados.
- **Gestión de Estado Robusta**: Manejo de acciones asíncronas mediante `createAsyncThunk` y selectores memorizados de Redux Toolkit.
- **Cobertura de Pruebas**: Suite completa de tests unitarios y de integración con Vitest y React Testing Library.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología | Función |
| :--- | :--- | :--- |
| **Framework** | React 18.3 | Arquitectura basada en componentes funcionales y Hooks |
| **Bundler** | Vite 5.4 | Entorno de desarrollo y construcción optimizada |
| **Estado Global** | Redux Toolkit | Store centralizado con reducers y thunks normalizados |
| **Estilos** | Tailwind CSS 3.4 | Sistema de diseño atómico y componentes responsivos |
| **Validación** | Zod | Validación de datos externos en tiempo de ejecución |
| **Testing** | Vitest + Testing Library | Pruebas de integración de componentes y reducers |

---

## 🏗️ Estructura FSD (Feature-Sliced Design)

```text
src/
├── app/           # Configuración del Store Redux, Providers y estilos raíz
├── pages/         # Páginas principales: UserListPage, UserDetailPage
├── widgets/       # Ensambladores de UI: UserHeader, UserPostsList
├── features/      # Casos de uso: búsqueda de usuarios, selección y filtrado
├── entities/      # Dominio de Usuario y Post: slices, mappers y esquemas Zod
└── shared/        # UI Kit base (botones, inputs, spinners), cliente HTTP y helpers
```

---

## 🚀 Inicio Rápido

### Requisitos Previos
- **Node.js**: v18.0 o superior
- **pnpm**: v9.0 o superior

### Instalación y Ejecución

1. **Clonar e instalar dependencias:**
   ```bash
   pnpm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```

3. **Ejecutar en entorno de desarrollo:**
   ```bash
   pnpm run dev
   ```

4. **Ejecutar suite de tests:**
   ```bash
   pnpm run test
   ```

5. **Compilar para producción:**
   ```bash
   pnpm run build
   ```

---

## 📄 Licencia

Este proyecto está bajo la Licencia **MIT**. Consulta el archivo `LICENSE` para más detalles.
