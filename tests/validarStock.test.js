const { validarStock } = require('../src/inventario');

describe('validarStock', () => {
  test('solicitar exactamente la cantidad disponible en stock devuelve true', () => {
    const producto = { stock: 10 };
    expect(validarStock(producto, 10)).toBe(true);
  });

  test('solicitar una unidad más de la disponible devuelve false', () => {
    const producto = { stock: 10 };
    expect(validarStock(producto, 11)).toBe(false);
  });

  test('solicitar 0 unidades devuelve false', () => {
    const producto = { stock: 10 };
    expect(validarStock(producto, 0)).toBe(false);
  });

  test('solicitar una cantidad negativa devuelve false', () => {
    const producto = { stock: 10 };
    expect(validarStock(producto, -5)).toBe(false);
  });
});
