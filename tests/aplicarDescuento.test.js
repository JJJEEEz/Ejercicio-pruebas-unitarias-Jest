const { aplicarDescuento } = require('../src/inventario');

describe('aplicarDescuento', () => {
  test('descuento de 0% devuelve el precio original', () => {
    expect(aplicarDescuento(100, 0)).toBe(100);
  });

  test('descuento de 100% devuelve 0', () => {
    expect(aplicarDescuento(150, 100)).toBe(0);
  });

  test('descuento de 20% sobre 100 devuelve 80', () => {
    expect(aplicarDescuento(100, 20)).toBe(80);
  });

  test('un porcentaje negativo lanza un error', () => {
    expect(() => aplicarDescuento(100, -10)).toThrow('Porcentaje de descuento inválido');
  });

  test('un porcentaje mayor a 100 lanza un error', () => {
    expect(() => aplicarDescuento(100, 150)).toThrow('Porcentaje de descuento inválido');
  });
});
