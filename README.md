# Versionamiento Next Team

Proyecto inicial para practicar una estrategia de versionamiento con Next.js, Git y GitHub.

## Objetivo del Proyecto

Construir una app web responsiva con una estructura lista para que cada integrante trabaje en su propia rama, haga commits descriptivos y cree pull requests hacia `development`.

## Tecnologias

- Next.js
- React
- TypeScript
- CSS modular desde `src/app/globals.css`
- Git y GitHub

## Ramas de Trabajo

- `main`: rama estable del proyecto.
- `development`: rama de integracion del equipo.
- Ramas por integrante: se crean desde `development`, por ejemplo `ana`, `carlos`, `maria`.

La guia completa de comandos esta en `GUIA_GITHUB.md`.

## Como Ejecutar el Proyecto

```bash
npm install
npm run dev
```

Despues abre `http://localhost:3000`.

## Flujo de Trabajo del Equipo

1. Cada integrante clona el repositorio.
2. Cada integrante cambia a su rama personal.
3. Trabaja una mejora pequena y clara.
4. Ejecuta `npm run lint` y `npm run build` antes de subir cambios.
5. Hace commit con un mensaje descriptivo.
6. Sube su rama a GitHub.
7. Crea un pull request hacia `development`.

## Ideas de Mejoras para Integrantes

- Mejorar la seccion de beneficios en `src/data/features.ts`.
- Agregar integrantes reales en `src/data/team.ts`.
- Crear una nueva seccion de capturas o evidencias.
- Mejorar estilos responsivos en `src/app/globals.css`.
- Agregar una pagina nueva dentro de `src/app`.

## Convencion de Commits

Ejemplos:

```bash
git commit -m "Agrega tarjetas de beneficios"
git commit -m "Actualiza informacion del equipo"
git commit -m "Mejora estilos responsivos"
```
