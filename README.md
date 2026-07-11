# Pruebas Unitarias de Sistema de Inventario

Este proyecto contiene la suite de pruebas unitarias para un módulo de inventario utilizando **Jest** como test runner.

## Estructura del Proyecto

```text
pruebas-inventario/
├── src/
│   ├── inventario.js
│   └── notificaciones.js
├── tests/
│   ├── calcularTotalInventario.test.js
│   ├── aplicarDescuento.test.js
│   ├── validarStock.test.js
│   ├── registrarVenta.test.js
│   └── calcularDiasParaCaducidad.test.js
├── package.json
└── README.md
```

## Requisitos Previos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión 14 o superior recomendada).

## Instalación

Para instalar las dependencias necesarias (incluyendo Jest), ejecuta el siguiente comando desde la raíz del proyecto (`pruebas-inventario`):

```bash
npm install
```

## Ejecución de Pruebas

Para correr todas las pruebas unitarias:

```bash
npm test
```

Para correr las pruebas de un archivo específico (por ejemplo, `validarStock.test.js`):

```bash
npx jest tests/validarStock.test.js
```

## Reporte de Cobertura

Para generar y ver el reporte de cobertura de código:

```bash
npm run coverage
```

Esto ejecutará `jest --coverage` y mostrará una tabla con el porcentaje de líneas y ramas cubiertas por las pruebas, además de crear una carpeta `coverage/` con un reporte en formato HTML interactivo.
