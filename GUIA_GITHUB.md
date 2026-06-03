# Guia para Subir y Trabajar el Proyecto en GitHub

Esta guia esta pensada para el lider del equipo y para los integrantes.

## Parte del Lider

Responsabilidades principales:

- Crear el repositorio en GitHub con la rama principal `main`.
- Subir la estructura inicial del proyecto.
- Crear la rama `development`.
- Crear una rama por cada integrante desde `development`.
- Revisar pull requests y fusionarlos hacia `development`.
- Mantener `main` como rama estable.

## Comandos para Subir el Proyecto por Primera Vez

Reemplaza `TU_USUARIO` y `NOMBRE_REPOSITORIO` por los datos reales de GitHub.

```bash
git remote add origin https://github.com/TU_USUARIO/NOMBRE_REPOSITORIO.git
git push -u origin main
git switch development
git push -u origin development
```

## Crear Ramas para Integrantes

Ejemplo con tres integrantes. Cambia los nombres por los nombres reales del equipo.

```bash
git switch development

git switch -c nombre-integrante-1
git push -u origin nombre-integrante-1

git switch development
git switch -c nombre-integrante-2
git push -u origin nombre-integrante-2

git switch development
git switch -c nombre-integrante-3
git push -u origin nombre-integrante-3

git switch development
```

## Comandos para Cada Integrante

Cada integrante debe clonar el repositorio y cambiarse a su rama.

```bash
git clone https://github.com/TU_USUARIO/NOMBRE_REPOSITORIO.git
cd NOMBRE_REPOSITORIO
git fetch --all
git switch nombre-de-su-rama
npm install
npm run dev
```

Si Git no crea la rama local automaticamente:

```bash
git switch -c nombre-de-su-rama origin/nombre-de-su-rama
```

## Primer Commit de Cada Integrante

Antes del commit:

```bash
npm run lint
npm run build
git status
```

Guardar cambios:

```bash
git add .
git commit -m "Agrega mejora inicial de mi seccion"
git push
```

## Pull Request

En GitHub:

- Ir a la rama del integrante.
- Crear un Pull Request hacia `development`.
- El lider revisa los cambios.
- Si todo esta correcto, el lider aprueba y hace merge hacia `development`.

## Evidencias para Classroom

Cada integrante debe capturar o grabar:

- Creacion o cambio a su rama.
- Desarrollo de una caracteristica pequena.
- Ejecucion de `git status`.
- Primer commit con mensaje descriptivo.
- Push de su rama a GitHub.
