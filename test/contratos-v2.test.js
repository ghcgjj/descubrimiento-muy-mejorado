/**
 * Contratos @2 (v0.2.17): Descubrimiento manda anadir-al-carrito@2 (precio en `moneda`) y escucha
 * carrito-cambiado@2 (mono-moneda) y lista-pedidos-cambiada@2 (causa + revision).
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import '../src/main.js';
import { EVT_CARRITO, EVT_CARRITO_CAMBIADO, EVT_CHECKOUT, EVT_LISTA, EVT_MONEDA } from '../src/element.js';

const ANADIR2 = 'ucjc:descubrimiento:anadir-al-carrito@2';
const CARRITO2 = 'ucjc:compra:carrito-cambiado@2';
const LISTA2 = 'ucjc:datos:lista-pedidos-cambiada@2';
const TASAS = { EUR: 1, USD: 1.1, GBP: 0.85 };
const red = (n) => Math.round(n * 100) / 100;
const ahora = () => new Date().toISOString();
const mandar = (n, detail) => window.dispatchEvent(new CustomEvent(n, { detail }));
let el; let quitar;
const on = (n, f) => { const g = (e) => f(e.detail); window.addEventListener(n, g); quitar.push(() => window.removeEventListener(n, g)); };
const $ = (s) => el.shadowRoot.querySelector(s);
const anadir = (id) => el.tarjetas.get(id).querySelector(`[data-quick="${id}"]`).click();
const marca = (id) => el.tarjetas.get(id).querySelector('[data-en-carrito]');
const mini = () => { if ($('[data-mini-panel]').hidden) $('[data-mini]').click(); return $('[data-mini-panel]').textContent.replace(/\s+/g, ' '); };
const carrito2 = (precio, cantidad, moneda) => mandar(CARRITO2, { lineas: cantidad ? [{ productoId: 'prod-105', nombre: 'Mochila UCJC', precio, cantidad }] : [], totalLineas: cantidad, moneda, momento: ahora() });
const lista2 = (usuarioId, totalPedidos, causa, revision, ultimoPedidoId = totalPedidos ? `PED-${totalPedidos}` : null) => mandar(LISTA2, { usuarioId, totalPedidos, ultimoPedidoId, momento: ahora(), causa, revision });

/** Compra de mentira que responde al instante, como las de verdad: guarda euros y anuncia tras cada cambio. */
const compra = ({ v2 = true } = {}) => {
  let moneda = 'EUR'; const lineas = new Map();
  const decir = () => {
    const ls = [...lineas].map(([productoId, l]) => ({ productoId, ...l }));
    const totalLineas = ls.reduce((t, l) => t + l.cantidad, 0);
    const enMoneda = ls.map((l) => ({ ...l, precio: red(l.precio * TASAS[moneda]) }));
    // Compra A (solo @1) manda el precio en la moneda del catálogo; B y C mandan el @1 en euros y el @2 en `moneda`.
    mandar(EVT_CARRITO_CAMBIADO, { lineas: v2 ? ls : enMoneda, totalLineas, momento: ahora() });
    if (v2) mandar(CARRITO2, { lineas: enMoneda, totalLineas, moneda, momento: ahora() });
  };
  on(EVT_CARRITO, (d) => { const l = lineas.get(d.productoId); if (l) l.cantidad += d.cantidad; else lineas.set(d.productoId, { nombre: d.nombre, precio: d.precio, cantidad: d.cantidad }); decir(); });
  on(EVT_MONEDA, (d) => { if (d.moneda !== moneda) { moneda = d.moneda; decir(); } });
};

beforeEach(() => {
  quitar = [];
  localStorage.clear();
  document.body.innerHTML = '';
  el = document.createElement('ucjc-descubrimiento');
  document.body.appendChild(el);
});
afterEach(() => { quitar.forEach((f) => f()); el.remove(); });

describe('anadir-al-carrito@2 (lo manda Descubrimiento)', () => {
  it('cada clic manda el @1 en euros y justo detrás el @2 con el precio en la moneda del catálogo', () => {
    const ev = [];
    on(EVT_CARRITO, (d) => ev.push(['@1', d]));
    on(ANADIR2, (d) => ev.push(['@2', d]));
    el.cambiarMoneda('USD');
    anadir('prod-105');
    expect(ev).toEqual([
      ['@1', { productoId: 'prod-105', nombre: 'Mochila UCJC', precio: 29.9, cantidad: 1 }],
      ['@2', { productoId: 'prod-105', nombre: 'Mochila UCJC', precio: 32.89, cantidad: 1, moneda: 'USD' }],
    ]);
  });

  it('en euros el precio es el mismo en los dos', () => {
    const ev = [];
    on(ANADIR2, (d) => ev.push(d));
    anadir('prod-105');
    expect(ev).toEqual([{ productoId: 'prod-105', nombre: 'Mochila UCJC', precio: 29.9, cantidad: 1, moneda: 'EUR' }]);
  });
});

describe('escenario de la mesa: añadir en €, en $ y otra vez en €', () => {
  it.each([['con @2', true], ['con solo @1', false]])('Compra %s: una línea, cantidad 3, sin contar doble', (_, v2) => {
    compra({ v2 });
    anadir('prod-105');
    expect($('[data-bolsa]').textContent).toBe('1');
    el.cambiarMoneda('USD');
    anadir('prod-105');
    expect($('[data-bolsa]').textContent).toBe('2');
    expect(mini()).toMatch(/2 × 32,89\s*(US\$|USD)/);
    expect(mini()).toMatch(/65,78\s*(US\$|USD)/);
    el.cambiarMoneda('EUR');
    anadir('prod-105');
    expect($('[data-bolsa]').textContent).toBe('3');
    expect(marca('prod-105').textContent).toBe('En el carrito (3)');
    expect(mini()).toMatch(/3 × 29,90\s*€/);
    expect($('[data-mini-panel]').querySelectorAll('.mini-lista li')).toHaveLength(1);
  });
});

describe('carrito-cambiado@2 (lo escucha Descubrimiento)', () => {
  it('pinta el precio tal como viene en su moneda, sin volver a convertirlo', () => {
    el.cambiarMoneda('USD');
    carrito2(33.1, 2, 'USD');
    expect(marca('prod-105').textContent).toBe('En el carrito (2)');
    expect(mini()).toMatch(/2 × 33,10\s*(US\$|USD)/);
    expect(mini()).not.toContain('se cobra en euros');
  });

  it('con @2 recibido, el @1 que llegue detrás no lo pisa; un @2 sin moneda válida se ignora', () => {
    carrito2(29.9, 2, 'EUR');
    mandar(EVT_CARRITO_CAMBIADO, { lineas: [], totalLineas: 0, momento: ahora() });
    carrito2(1, 7, 'XXX');
    expect($('[data-bolsa]').textContent).toBe('2');
  });
});

describe('lista-pedidos-cambiada@2 (lo escucha Descubrimiento)', () => {
  it('«Vuelve a comprar» ignora las revisiones viejas y desaparece con el logout (serie aparte)', () => {
    lista2('u-1', 3, 'login', 5);
    expect($('[data-vuelve]').textContent).toContain('PED-3');
    lista2('u-1', 1, 'carga', 5);
    mandar(EVT_LISTA, { usuarioId: 'u-1', totalPedidos: 1, ultimoPedidoId: 'PED-1', momento: ahora() });
    expect($('[data-vuelve]').textContent).toContain('PED-3');
    lista2(null, 0, 'logout', 1);
    expect($('[data-vuelve]').hidden).toBe(true);
  });

  it('solo la causa «pedido» termina el pago en curso y recuerda lo comprado', () => {
    carrito2(29.9, 2, 'EUR');
    mandar(EVT_CHECKOUT, { totalLineas: 2, totalImporte: 59.8, moneda: 'EUR', momento: ahora() });
    lista2('u-1', 1, 'login', 1, 'PED-VIEJO');
    expect($('[data-aviso-pago]').hidden).toBe(false);
    expect($('[data-vuelve] [data-repetir="prod-105"][data-cantidad="2"]')).toBeNull();
    lista2('u-1', 2, 'pedido', 2, 'PED-NUEVO');
    expect($('[data-aviso-pago]').hidden).toBe(true);
    expect($('[data-vuelve] [data-repetir="prod-105"][data-cantidad="2"]')).toBeTruthy();
  });
});

it('al quitar la pieza deja de escuchar los @2', () => {
  el.remove();
  carrito2(10, 5, 'EUR');
  expect($('[data-bolsa]').textContent).toBe('0');
});
