const { calcularDiasParaCaducidad } = require('../src/inventario');

describe('calcularDiasParaCaducidad', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    // Fijamos "hoy" en una fecha fija conocida: 11 de julio de 2026 a las 12:00:00 UTC
    jest.setSystemTime(new Date('2026-07-11T12:00:00.000Z'));
  });

  afterEach(() => {
    // Restauramos los timers reales después de cada test
    jest.useRealTimers();
  });

  test('fecha de caducidad 10 días en el futuro devuelve 10', () => {
    // 10 días después de 2026-07-11T12:00:00.000Z es 2026-07-21T12:00:00.000Z
    const fechaFutura = '2026-07-21T12:00:00.000Z';
    expect(calcularDiasParaCaducidad(fechaFutura)).toBe(10);
  });

  test('fecha de caducidad igual a hoy devuelve 0', () => {
    // Misma fecha y hora
    const fechaHoy = '2026-07-11T12:00:00.000Z';
    expect(calcularDiasParaCaducidad(fechaHoy)).toBe(0);
  });

  test('fecha de caducidad ya pasada devuelve un número negativo', () => {
    // 10 días antes: 2026-07-01T12:00:00.000Z
    const fechaPasada = '2026-07-01T12:00:00.000Z';
    expect(calcularDiasParaCaducidad(fechaPasada)).toBe(-10);
  });
});
