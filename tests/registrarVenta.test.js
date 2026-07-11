jest.mock('../src/notificaciones');
const { registrarVenta } = require('../src/inventario');
const { notificarStockBajo } = require('../src/notificaciones');

describe('registrarVenta', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('no llama a notificarStockBajo si el stock final es 5 o más, y reduce el stock correctamente', async () => {
    const producto = { nombre: 'Teclado', stock: 10 };
    const resultado = await registrarVenta(producto, 4); // stock queda en 6

    expect(resultado.stock).toBe(6);
    expect(notificarStockBajo).not.toHaveBeenCalled();
  });

  test('llama a notificarStockBajo si el stock final es menor a 5, y reduce el stock correctamente', async () => {
    const producto = { nombre: 'Mouse', stock: 10 };
    const resultado = await registrarVenta(producto, 6); // stock queda en 4

    expect(resultado.stock).toBe(4);
    expect(notificarStockBajo).toHaveBeenCalledTimes(1);
    expect(notificarStockBajo).toHaveBeenCalledWith(producto);
  });

  test('confirma que el stock se descontó correctamente en ambos casos de venta', async () => {
    const producto1 = { nombre: 'Producto A', stock: 10 };
    await registrarVenta(producto1, 3);
    expect(producto1.stock).toBe(7);

    const producto2 = { nombre: 'Producto B', stock: 8 };
    await registrarVenta(producto2, 5);
    expect(producto2.stock).toBe(3);
  });
});
