import { CSS } from './estilos.js';
import {
  CATEGORIAS, COLORES, PRODUCTOS, PRODUCTOS_POR_ID, BLACK_FRIDAY,
  precioBF, formatoMoneda, formatoImporte, MONEDAS, filtrar, redondear,
} from './catalogo.js';
import { ilustracion } from './arte.js';
import { Globo, CIUDADES, MADRID } from './globo.js';
import { textos, esIngles } from './textos.js';

export const EVT_CARRITO = 'ucjc:descubrimiento:anadir-al-carrito@1';
export const EVT_CAMPANA = 'ucjc:descubrimiento:campana-cambiada@1';
export const EVT_MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
/** Contratos del 09/12 (v0.2.16). */
export const EVT_SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1'; // lo manda Descubrimiento
export const EVT_CARRITO_CAMBIADO = 'ucjc:compra:carrito-cambiado@1';
export const EVT_PREFERENCIAS = 'ucjc:identidad:preferencias-cambiadas@1';
export const EVT_CHECKOUT = 'ucjc:compra:checkout-iniciado@1';
export const EVT_LISTA = 'ucjc:datos:lista-pedidos-cambiada@1';
/** Contratos @2 del 14/12 (v0.2.17). El @1 sigue vigente: anadir se manda en @1 y @2; los otros se escuchan en los dos. */
export const EVT_CARRITO2 = 'ucjc:descubrimiento:anadir-al-carrito@2'; // lo manda Descubrimiento
export const EVT_CARRITO_CAMBIADO2 = 'ucjc:compra:carrito-cambiado@2';
export const EVT_LISTA2 = 'ucjc:datos:lista-pedidos-cambiada@2';

/** presentacion-campus@1: se emite con ucjcCampus.emitir si el shell lo ofrece; si no, con window.dispatchEvent. */
function emitir(nombre, detail) {
  if (window.ucjcCampus?.version === '1') return window.ucjcCampus.emitir(nombre, detail);
  window.dispatchEvent(new CustomEvent(nombre, { detail }));
  return null;
}
function escuchar(nombre, fn) {
  if (window.ucjcCampus?.version === '1') return window.ucjcCampus.escuchar(nombre, fn);
  window.addEventListener(nombre, fn);
  return () => window.removeEventListener(nombre, fn);
}

/** detail EXACTO de campana-cambiada@1 (firmado): activa, codigo, etiqueta, momento. */
export function detalleCampana(activa) {
  return { activa: !!activa, codigo: BLACK_FRIDAY.codigo, etiqueta: BLACK_FRIDAY.etiqueta, momento: new Date().toISOString() };
}

/** detail EXACTO de seleccion-cambiada@1: productoId, nombre, precio (euros, como en el carrito) y momento; todo null al cerrar. */
export function detalleSeleccion(producto) {
  return producto
    ? { productoId: producto.id, nombre: producto.nombre, precio: redondear(producto.precio), momento: new Date().toISOString() }
    : { productoId: null, nombre: null, precio: null, momento: new Date().toISOString() };
}

const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const azar = (a) => a[Math.floor(Math.random() * a.length)];
const K_PEDIDOS = 'ucjc-descubrimiento:pedidos';
const leer = (k) => { try { return JSON.parse(globalThis.localStorage?.getItem(k) || 'null'); } catch { return null; } };
const escribir = (k, v) => { try { globalThis.localStorage?.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };

/**
 * Construye el detail EXACTO del contrato @1: productoId, nombre, precio, cantidad. Nada más.
 * Para que Compra A y B agrupen bien, el mismo producto viaja SIEMPRE con el mismo id y el mismo
 * nombre de catálogo (talla, color e idioma se eligen aquí pero no viajan: no están en el contrato).
 */
export function detalleCarrito(producto, { precio = producto.precio, cantidad = 1 } = {}) {
  return {
    productoId: producto.id,
    nombre: producto.nombre,
    precio: redondear(precio),
    cantidad: Math.max(1, Math.floor(Number(cantidad) || 1)),
  };
}

/** detail EXACTO de anadir-al-carrito@2: el mismo del @1 con `moneda` y el precio unitario en esa moneda. */
export function detalleCarrito2(detalle1, moneda) {
  return { ...detalle1, precio: redondear(detalle1.precio * MONEDAS[moneda].tasa), moneda };
}

const ICONO = {
  bolsa: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  lupa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  cerrar: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  mas: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  ok: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
  rayo: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  candado: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  repetir: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/></svg>',
};

const CAPITULOS = [
  { id: 'intro', foco: null, zoom: 0.95 },
  { id: 'madrid', foco: MADRID, zoom: 1.8, producto: 'prod-102', lugar: 'Villafranca del Castillo', titulo: 'Todo empieza <em>en el campus</em>.', texto: 'La sudadera de siempre, la que se ve en cada pasillo, a mitad de precio solo estos cuatro días.' },
  { id: 'europa', foco: [47, 6], zoom: 1.55, producto: 'prod-101', lugar: 'Europa', titulo: 'Hasta donde <em>te lleve el Erasmus</em>.', texto: 'Lisboa, París, Berlín: la camiseta técnica llega en 48 horas.' },
  { id: 'america', foco: [8, -72], zoom: 1.35, producto: 'prod-110', lugar: 'Latinoamérica', titulo: 'Al otro lado <em>del Atlántico</em>.', texto: 'De Bogotá a Buenos Aires, antiguos alumnos que siguen llevando el campus consigo.' },
  { id: 'mundo', foco: null, zoom: 1, titulo: 'Ofertas relámpago' },
  { id: 'misterio', foco: [20, 120], zoom: 1.1, titulo: 'La caja misteriosa' },
  { id: 'todo', foco: null, zoom: 0.8, titulo: 'Todo el catálogo, rebajado' },
];

export class UcjcDescubrimiento extends HTMLElement {
  static get observedAttributes() { return ['modo']; }

  constructor() {
    super();
    this.estado = { categoria: 'todo', texto: '', orden: 'destacados' };
    this.colores = {};
    this.enBolsa = 0;
    this.modo = 'normal';
    this.moneda = 'EUR';
    this.tarjetas = new Map();
    this.detalle = null;
    this.lineas = new Map(); // productoId -> { nombre, precio, moneda, cantidad } (lo que dice Compra con carrito-cambiado, o lo enviado)
    this._carritoV2 = false; // ya ha llegado un carrito-cambiado@2: el @1 gemelo sobra
    this._listaV2 = false;
    this._revisiones = new Map(); // lista-pedidos-cambiada@2: última revision vista por usuarioId (null aparte)
    this.prefs = { idioma: 'es', densidad: 'comoda' }; // preferencias-cambiadas@1
    this.checkout = null;    // checkout-iniciado@1 { totalLineas, totalImporte, moneda }
    this.lista = null;       // lista-pedidos-cambiada@1 { usuarioId, totalPedidos, ultimoPedidoId }
    this._ultimasLineas = []; // última cesta con productos (para saber qué había en el pedido)
    this.reducido = !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    this._timers = [];
  }

  connectedCallback() {
    if (window.ucjcCampus?.version !== '1') console.warn('[descubrimiento] sin campus: se usan los valores de reserva');
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      this._enlazarRaiz();
      this._montar();
    }
    this._bajas = [
      escuchar(EVT_CARRITO_CAMBIADO, (e) => this._recibirCarrito(e.detail)),
      escuchar(EVT_PREFERENCIAS, (e) => this._recibirPreferencias(e.detail)),
      escuchar(EVT_CHECKOUT, (e) => this._recibirCheckout(e.detail)),
      escuchar(EVT_LISTA, (e) => this._recibirLista(e.detail)),
      escuchar(EVT_CARRITO_CAMBIADO2, (e) => this._recibirCarrito2(e.detail)),
      escuchar(EVT_LISTA2, (e) => this._recibirLista2(e.detail)),
    ];
    if (this.getAttribute('modo') === 'black-friday') this.cambiarModo('bf', { sinCortina: true });
    else this._emitirCampana(); // al cargar se avisa del estado actual (contrato campana-cambiada@1)
    this.cambiarMoneda(this.moneda, { emitirSiempre: true }); // moneda-cambiada@1 al cargar
    this._heroGiro = setInterval(() => this._rotarHero(), 3800);
  }

  disconnectedCallback() {
    clearInterval(this._heroGiro);
    this._pararBF();
    (this._bajas || []).forEach((baja) => baja());
    this._bajas = [];
  }

  attributeChangedCallback(nombre, antes, ahora) {
    if (!this.shadowRoot || antes === ahora) return;
    this.cambiarModo(ahora === 'black-friday' ? 'bf' : 'normal');
  }

  get t() { return textos(this.prefs.idioma); }
  get _en() { return esIngles(this.prefs.idioma); }
  nombreDe(p) { return this._en ? p.en.nombre : p.nombre; }
  _cat(id) { return this.t.cat[id] || id; }
  _color(c) { return this.t.colores[c] || COLORES[c].nombre; }
  _estrellas(v) { return `<span class="estrellas" style="--v:${(v / 5) * 100}%" aria-label="${esc(this.t.deCinco(this._en ? v : String(v).replace('.', ',')))}">★★★★★</span>`; }

  /** Precio (siempre en euros en el catálogo) mostrado en la moneda elegida y al estilo del idioma. */
  fmt(eurosN) { return formatoMoneda(eurosN, this.moneda, this.prefs.idioma); }

  /** Importe de una línea del carrito: si ya viene en la moneda del catálogo se pinta tal cual, sin volver a convertirlo. */
  fmtLinea(l, cantidad = 1) {
    if (l.moneda === this.moneda) return formatoImporte(l.precio * cantidad, this.moneda, this.prefs.idioma);
    return this.fmt((l.precio / MONEDAS[l.moneda].tasa) * cantidad);
  }

  /** moneda-cambiada@1: al cargar y al cambiar. El anadir-al-carrito@1 va siempre en euros; el @2, en esta moneda. */
  cambiarMoneda(moneda, { emitirSiempre = false } = {}) {
    if (!MONEDAS[moneda]) return;
    const cambia = moneda !== this.moneda;
    this.moneda = moneda;
    if (this.shadowRoot && cambia) {
      this.$$('[data-moneda]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.moneda === moneda)));
      this._refrescarPrecios();
    }
    if (cambia || emitirSiempre) emitir(EVT_MONEDA, { moneda, momento: new Date().toISOString() });
  }

  _refrescarPrecios() {
    PRODUCTOS.forEach((p) => this.tarjetas.set(p.id, this._crearTarjeta(p)));
    this._pintarGrid(true);
    this._marcarCarrito();
    const id = this.$('[data-hero-prod]')?.dataset.id;
    if (id) this.$('[data-hero-precio]').textContent = this.fmt(PRODUCTOS_POR_ID[id].precio);
    if (this.detalle) { const d = this.detalle; this.cerrarDetalle(true, { silencio: true }); this.abrirDetalle(d.id, null, { silencio: true }); }
    if (this.modo === 'bf') { this._pararBF(); this._iniciarBF(); }
    if (!this.$('[data-mini-panel]').hidden) this._pintarMini();
    this._pintarAvisos();
  }

  $(s) { return this.shadowRoot.querySelector(s); }
  $$(s) { return [...this.shadowRoot.querySelectorAll(s)]; }

  /* ------------------------------------------------------------------ eventos */

  /**
   * anadir-al-carrito @1 (euros) y, justo detrás, @2 (en la moneda del catálogo). Van seguidos y en este orden
   * porque así Compra los reconoce como un solo clic; una Compra que solo conozca el @1 no nota nada.
   */
  _emitirCarrito(detail) {
    const detail2 = detalleCarrito2(detail, this.moneda);
    emitir(EVT_CARRITO, detail);
    emitir(EVT_CARRITO2, detail2);
  }

  /** campana-cambiada@1 (firmado): al cargar, al encender y al apagar el Black Friday. */
  _emitirCampana() {
    emitir(EVT_CAMPANA, detalleCampana(this.modo === 'bf'));
  }

  /** carrito-cambiado@1: «En el carrito (2)» en las tarjetas, contador de la bolsa y mini cesta con lo que dice Compra. */
  _recibirCarrito(d = {}) {
    if (this._carritoV2) return;
    this._ponerCarrito(d, this.moneda); // el @1 no dice la moneda: es la que marca moneda-cambiada@1
  }

  /** carrito-cambiado@2: igual, con los precios en `moneda` (carrito mono-moneda). */
  _recibirCarrito2(d = {}) {
    if (!Object.hasOwn(MONEDAS, d.moneda) || !Array.isArray(d.lineas)) return; // no cumple el contrato
    this._carritoV2 = true;
    this._ponerCarrito(d, d.moneda);
  }

  _ponerCarrito(d, moneda) {
    const lineas = Array.isArray(d.lineas) ? d.lineas : [];
    this.lineas = new Map(lineas.filter((l) => l && l.productoId).map((l) => [String(l.productoId), { nombre: String(l.nombre ?? l.productoId), precio: Number(l.precio) || 0, moneda, cantidad: Math.max(0, Number(l.cantidad) || 0) }]));
    this.enBolsa = Number(d.totalLineas) || [...this.lineas.values()].reduce((t, l) => t + l.cantidad, 0);
    if (this.lineas.size) this._ultimasLineas = lineas.map((l) => ({ productoId: String(l.productoId), nombre: String(l.nombre ?? ''), precio: Number(l.precio) || 0, cantidad: Number(l.cantidad) || 1 }));
    if (!this.enBolsa) this.checkout = null; // carrito vacío: el pago terminó o se canceló
    if (!this.shadowRoot) return;
    const n = this.$('[data-bolsa]');
    if (n) n.textContent = this.enBolsa;
    this._marcarCarrito();
    if (!this.$('[data-mini-panel]').hidden) this._pintarMini();
    this._pintarAvisos();
  }

  /** preferencias-cambiadas@1: traduce los textos del catálogo y junta las tarjetas en modo compacto. */
  _recibirPreferencias(d = {}) {
    const idioma = String(d.idioma || 'es').slice(0, 8);
    const densidad = d.densidad === 'compacta' ? 'compacta' : 'comoda';
    const cambiaIdioma = idioma !== this.prefs.idioma;
    this.prefs = { idioma, densidad };
    this.setAttribute('lang', idioma);
    this.toggleAttribute('data-compacta', densidad === 'compacta');
    if (cambiaIdioma && this.shadowRoot) this._rehacer();
  }

  /** checkout-iniciado@1: aviso de pago en curso y pausa de «añadir» para no duplicar. */
  _recibirCheckout(d = {}) {
    const n = Number(d.totalLineas) || 0;
    if (n < 1) return; // el contrato nunca lo manda con el carrito vacío
    this.checkout = { totalLineas: n, totalImporte: Number(d.totalImporte) || 0, moneda: MONEDAS[d.moneda] ? d.moneda : 'EUR' };
    if (this.shadowRoot) this._pintarAvisos();
  }

  /** lista-pedidos-cambiada@1: bloque «Vuelve a comprar» con el último pedido. */
  _recibirLista(d = {}) {
    if (this._listaV2) return;
    const antes = this.lista?.ultimoPedidoId;
    this._ponerLista(d);
    // Un pedido nuevo: se recuerda qué había en la cesta para poder repetirlo.
    if (this.lista?.ultimoPedidoId && this.lista.ultimoPedidoId !== antes) this._recordarPedido(this.lista.ultimoPedidoId);
    if (this.lista) this.checkout = null; // el pedido ya está en «Mis pedidos»
    if (this.shadowRoot) this._pintarAvisos();
  }

  /** lista-pedidos-cambiada@2: ignora los ecos viejos (revision) y usa la causa para saber si hay un pedido nuevo. */
  _recibirLista2(d = {}) {
    const clave = d.usuarioId ?? null;
    if (!Number.isInteger(d.revision) || d.revision < 1) return;
    if (d.revision <= (this._revisiones.get(clave) ?? 0)) return;
    this._revisiones.set(clave, d.revision);
    this._listaV2 = true;
    this._ponerLista(d);
    if (d.causa === 'pedido') {
      if (this.lista?.ultimoPedidoId) this._recordarPedido(this.lista.ultimoPedidoId);
      this.checkout = null;
    }
    if (this.shadowRoot) this._pintarAvisos();
  }

  _ponerLista(d) {
    this.lista = d.usuarioId && Number(d.totalPedidos) > 0 ? { usuarioId: String(d.usuarioId), totalPedidos: Number(d.totalPedidos), ultimoPedidoId: d.ultimoPedidoId ? String(d.ultimoPedidoId) : null } : null;
  }

  _recordarPedido(id) {
    const guardados = leer(K_PEDIDOS) || {};
    if (guardados[id] || !this._ultimasLineas.length) return;
    guardados[id] = this._ultimasLineas;
    escribir(K_PEDIDOS, guardados);
  }

  /* ------------------------------------------------------------------ montaje */

  /** Oyentes de la raíz: se ponen una sola vez (el contenido se puede rehacer al cambiar de idioma). */
  _enlazarRaiz() {
    this.shadowRoot.addEventListener('click', (e) => this._clic(e));
    this.shadowRoot.addEventListener('pointerdown', (e) => {
      const panel = this.$('[data-mini-panel]');
      if (panel && !panel.hidden && !e.target.closest('[data-mini-panel], [data-mini]')) this._alternarMini(false);
    });
    this.shadowRoot.addEventListener('keydown', (e) => {
      if (e.key === '/' && !e.target.closest?.('input,select,textarea')) { e.preventDefault(); this.$('[data-buscar]')?.focus(); }
      if (e.key === 'Escape' && this.detalle) this.cerrarDetalle();
      if (e.key === 'Escape' && this.$('[data-mini-panel]') && !this.$('[data-mini-panel]').hidden) this._alternarMini(false);
    });
  }

  _montar() {
    const t = this.t;
    const destacado = PRODUCTOS_POR_ID['prod-102'];
    this.shadowRoot.innerHTML = `<style>${CSS}</style>
    <div class="d" data-modo="${this.modo}" data-reducido="${this.reducido}">
      <header class="top">
        <div class="marca"><span class="sello">UCJC</span><span class="marca-txt">${this._en ? 'Store' : 'Tienda'} <b>${this._en ? 'Discovery' : 'Descubrimiento'}</b></span></div>
        <div class="modos" role="tablist" aria-label="${esc(t.modoTienda)}">
          <span class="pildora" aria-hidden="true"></span>
          <button type="button" role="tab" data-modo="normal" aria-selected="${this.modo === 'normal'}">${esc(t.tienda)}</button>
          <button type="button" role="tab" data-modo="bf" aria-selected="${this.modo === 'bf'}"><i class="led"></i>Black Friday</button>
        </div>
        <div class="derecha">
        <div class="monedas" role="group" aria-label="${esc(t.moneda)}">${Object.entries(MONEDAS).map(([c, m]) => `<button type="button" data-moneda="${c}" aria-pressed="${c === this.moneda}" title="${m.nombre}">${m.simbolo} ${c}</button>`).join('')}</div>
        <button type="button" class="bolsa" data-bolsa-ico data-mini aria-expanded="false" aria-controls="mini" aria-label="${esc(t.verCesta)}">${ICONO.bolsa}<span data-bolsa>${this.enBolsa}</span></button>
        </div>
        <div class="mini" id="mini" data-mini-panel hidden></div>
      </header>
      <div class="aviso-pago" data-aviso-pago role="status" hidden></div>

      <div class="vista vista-normal"${this.modo === 'bf' ? ' hidden' : ''}>
        <section class="hero">
          <div class="hero-txt">
            <p class="eyebrow"><span></span>${esc(t.eyebrow)}</p>
            <h1>${t.h1}</h1>
            <p class="lead">${esc(t.lead)}</p>
            <div class="hero-cta">
              <button type="button" class="btn primario" data-ir-catalogo>${esc(t.verColeccion)}</button>
              <button type="button" class="btn fantasma" data-modo="bf"><i class="led"></i>${esc(t.bfFecha)}</button>
            </div>
            <dl class="cifras"><div><dt>${this._en ? '4.8' : '4,8'}</dt><dd>${this._estrellas(4.8)} ${esc(t.resenas)}</dd></div><div><dt>24 h</dt><dd>${esc(t.recogida)}</dd></div><div><dt>${this._en ? '30 days' : '30 días'}</dt><dd>${esc(t.devolucion)}</dd></div></dl>
          </div>
          <div class="hero-arte" data-hero>
            <div class="mancha"></div>
            <div class="hero-prod" data-hero-prod data-id="${destacado.id}">${ilustracion(destacado, 'granate')}</div>
            <div class="flota f1"><b data-hero-nombre>${esc(this.nombreDe(destacado))}</b><small data-hero-precio>${this.fmt(destacado.precio)}</small></div>
            <div class="flota f2">${this._estrellas(4.9)}<small>${esc(t.cita)}</small></div>
          </div>
        </section>

        <div class="cinta" aria-hidden="true"><div class="cinta-pista">${Array(2).fill(t.cinta
          .map((x) => `<span>${esc(x)}</span><i>✦</i>`).join('')).join('')}</div></div>

        <section class="vuelve" data-vuelve hidden></section>

        <section class="catalogo" data-catalogo>
          <div class="barra">
            <label class="buscador">${ICONO.lupa}<input type="search" placeholder="${esc(t.buscarPh)}" aria-label="${esc(t.buscar)}" data-buscar value="${esc(this.estado.texto)}"><kbd>/</kbd></label>
            <div class="cats" role="tablist" aria-label="${esc(t.categorias)}">
              <span class="cats-ind" aria-hidden="true"></span>
              ${CATEGORIAS.map((c) => `<button type="button" role="tab" data-cat="${c.id}" aria-selected="${c.id === this.estado.categoria}">${esc(this._cat(c.id))}<sup>${c.id === 'todo' ? PRODUCTOS.length : PRODUCTOS.filter((p) => p.categoria === c.id).length}</sup></button>`).join('')}
            </div>
            <label class="orden"><span>${esc(t.ordenar)}</span><select data-orden aria-label="${esc(t.ordenarAria)}">
              ${[['destacados', t.destacados], ['precio-asc', t.precioAsc], ['precio-desc', t.precioDesc], ['valoracion', t.valoracion]].map(([v, x]) => `<option value="${v}"${v === this.estado.orden ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>
          </div>
          <p class="resultado" data-resultado aria-live="polite"></p>
          <div class="grid" data-grid></div>
          <div class="vacio" data-vacio hidden><b>${esc(t.nadaTit)}</b><span>${esc(t.nadaTxt)}</span><button type="button" class="btn fantasma" data-reset>${esc(t.verTodo)}</button></div>
        </section>
      </div>

      <div class="vista vista-bf" data-vista-bf${this.modo === 'bf' ? '' : ' hidden'}></div>
      <div class="cortina" aria-hidden="true"><span>Black Friday</span></div>
      <div class="detalle" data-detalle hidden></div>
      <div class="toast" role="status" data-toast></div>
    </div>`;

    this.$('[data-buscar]').addEventListener('input', (e) => { this.estado.texto = e.target.value; this._pintarGrid(); });
    this.$('[data-orden]').addEventListener('change', (e) => { this.estado.orden = e.target.value; this._pintarGrid(); });
    this.$('[data-buscar]').addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.target.value = ''; this.estado.texto = ''; this._pintarGrid(); } });
    this.$('.d').addEventListener('pointermove', (e) => {
      if (this.modo !== 'bf') return;
      const r = this.$('.d').getBoundingClientRect();
      this.$('.d').style.setProperty('--mx', `${e.clientX - r.left}px`);
      this.$('.d').style.setProperty('--my', `${e.clientY - r.top}px`);
    });
    PRODUCTOS.forEach((p) => this.tarjetas.set(p.id, this._crearTarjeta(p)));
    this._pintarGrid(true);
    this._marcarCarrito();
    this._pintarAvisos();
    requestAnimationFrame(() => this._moverIndicadores());
  }

  /** Vuelve a montar la pieza en otro idioma conservando búsqueda, filtros, moneda, modo y cesta. */
  _rehacer() {
    const detalle = this.detalle?.id;
    const bf = this.modo === 'bf';
    if (bf) this._pararBF();
    this.detalle = null;
    this._montar();
    if (bf) this._iniciarBF();
    if (detalle) this.abrirDetalle(detalle, null, { silencio: true });
  }

  /* -------------------------------------------------------------------- clics */

  _clic(e) {
    const t = e.target.closest('button, [data-abrir]');
    if (!t) return;
    const d = t.dataset;
    if (d.moneda) return this.cambiarMoneda(d.moneda);
    if ('mini' in d) return this._alternarMini();
    if ('miniCerrar' in d) return this._alternarMini(false);
    if ('irCompra' in d) { this._alternarMini(false); return document.querySelector('ucjc-compra')?.scrollIntoView({ behavior: this.reducido ? 'auto' : 'smooth', block: 'start' }); }
    if ('irPedidos' in d) return document.querySelector('ucjc-pedidos')?.scrollIntoView({ behavior: this.reducido ? 'auto' : 'smooth', block: 'start' });
    if ('seguir' in d) { this.checkout = null; return this._pintarAvisos(); }
    if (d.repetir) { const p = PRODUCTOS_POR_ID[d.repetir]; return p && this.anadir(p, { cantidad: Number(d.cantidad) || 1 }, t.querySelector('.arte')); }
    if (d.modo) return this.cambiarModo(d.modo);
    if (d.cat) { this.estado.categoria = d.cat; this.$$('[data-cat]').forEach((b) => b.setAttribute('aria-selected', String(b === t))); this._moverIndicadores(); return this._pintarGrid(); }
    if ('reset' in d) { this.estado = { categoria: 'todo', texto: '', orden: 'destacados' }; this.$('[data-buscar]').value = ''; this.$('[data-orden]').value = 'destacados'; this.$$('[data-cat]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.cat === 'todo'))); this._moverIndicadores(); return this._pintarGrid(); }
    if ('irCatalogo' in d) return this.$('[data-catalogo]').scrollIntoView({ behavior: this.reducido ? 'auto' : 'smooth', block: 'start' });
    if (d.color) return this._cambiarColor(d.id, d.color);
    if (d.abrir) return this.abrirDetalle(d.abrir, t.querySelector('.arte'));
    if (d.quick) {
      const p = PRODUCTOS_POR_ID[d.quick];
      if (p.tallas.length && !d.talla) return t.closest('.card').classList.toggle('elige-talla');
      t.closest('.card')?.classList.remove('elige-talla');
      return this.anadir(p, {}, t.closest('.card').querySelector('.arte'));
    }
    if ('cerrar' in d) return this.cerrarDetalle();
    if (d.detColor) return this._detalleColor(d.detColor);
    if (d.detTalla) { this.detalle.talla = d.detTalla; this.$$('[data-det-talla]').forEach((b) => b.setAttribute('aria-pressed', String(b === t))); this.$('[data-det-aviso]').textContent = ''; return; }
    if (d.detCant) { this.detalle.cantidad = Math.max(1, Math.min(9, this.detalle.cantidad + Number(d.detCant))); this.$('[data-det-num]').textContent = this.detalle.cantidad; return; }
    if ('detAnadir' in d) return this._anadirDesdeDetalle(t);
    if (d.rel) { this.cerrarDetalle(true, { silencio: true }); return setTimeout(() => this.abrirDetalle(d.rel, this.tarjetas.get(d.rel)?.querySelector('.arte')), this.reducido ? 0 : 260); }
    if (d.bfAnadir) return this._anadirBF(t);
    if (d.ir != null) return this._irCapitulo(Number(d.ir));
    if ('misterio' in d) return this._abrirMisterio(t);
  }

  /* ---------------------------------------------------------------- catálogo */

  _crearTarjeta(p) {
    const t = this.t;
    const color = this.colores[p.id] || p.colores[0];
    this.colores[p.id] = color;
    const etiqueta = this._en ? p.en.etiqueta : p.etiqueta;
    const a = document.createElement('article');
    a.className = 'card';
    a.dataset.id = p.id;
    a.style.setProperty('--tinte', COLORES[color].fondo);
    a.innerHTML = `
      <div class="card-visual"><button type="button" class="card-media" data-abrir="${p.id}" aria-label="${esc(t.ver(this.nombreDe(p)))}">
        ${etiqueta ? `<span class="tag">${esc(etiqueta)}</span>` : ''}
        <span class="en-carrito" data-en-carrito hidden></span>
        <span class="arte">${ilustracion(p, color)}</span>
        <span class="ver">${esc(t.verProducto)}</span>
      </button>
      <div class="quick">
        <button type="button" class="quick-btn" data-quick="${p.id}">${ICONO.mas}<span>${esc(p.tallas.length ? t.anadirRapido : t.anadir)}</span></button>
        ${p.tallas.length ? `<div class="quick-tallas" role="group" aria-label="${esc(t.eligeTalla)}">${p.tallas.map((x) => `<button type="button" data-quick="${p.id}" data-talla="${x}">${x}</button>`).join('')}</div>` : ''}
      </div></div>
      <div class="card-info">
        <div><h3>${esc(this.nombreDe(p))}</h3><p>${esc(this._cat(p.categoria))} · ${this._estrellas(p.valoracion)} <span class="n">(${p.resenas})</span></p></div>
        <b class="precio">${this.fmt(p.precio)}</b>
      </div>
      <div class="swatches" role="radiogroup" aria-label="${esc(t.color)}">${p.colores.map((c) => `<button type="button" role="radio" data-id="${p.id}" data-color="${c}" aria-checked="${c === color}" aria-label="${esc(this._color(c))}" title="${esc(this._color(c))}" style="--c:${COLORES[c].fondo}"></button>`).join('')}<span class="color-nombre">${esc(this._color(color))}</span></div>`;
    return a;
  }

  /** «En el carrito (n)» en las tarjetas de los productos que Compra dice que están en el carrito. */
  _marcarCarrito() {
    this.tarjetas.forEach((card, id) => {
      const l = this.lineas.get(id);
      const marca = card.querySelector('[data-en-carrito]');
      if (!marca) return;
      const n = l ? l.cantidad : 0;
      marca.hidden = !n;
      marca.textContent = n ? this.t.enCarrito(n) : '';
      card.classList.toggle('en-cesta', !!n);
    });
  }

  _cambiarColor(id, color) {
    this.colores[id] = color;
    const card = this.tarjetas.get(id);
    const p = PRODUCTOS_POR_ID[id];
    card.style.setProperty('--tinte', COLORES[color].fondo);
    card.querySelectorAll('[data-color]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.color === color)));
    card.querySelector('.color-nombre').textContent = this._color(color);
    const arte = card.querySelector('.arte');
    if (this.reducido || !arte.animate) { arte.innerHTML = ilustracion(p, color); return; }
    arte.animate([{ opacity: 1, transform: 'scale(1) rotate(0)' }, { opacity: 0, transform: 'scale(.86) rotate(-6deg)' }], { duration: 160, easing: 'ease-in' }).onfinish = () => {
      arte.innerHTML = ilustracion(p, color);
      arte.animate([{ opacity: 0, transform: 'scale(.86) rotate(6deg)' }, { opacity: 1, transform: 'scale(1) rotate(0)' }], { duration: 320, easing: 'cubic-bezier(.2,1.4,.4,1)' });
    };
  }

  _pintarGrid(inicial = false) {
    const grid = this.$('[data-grid]');
    const lista = filtrar(PRODUCTOS, this.estado);
    const antes = new Map();
    if (!inicial) [...grid.children].forEach((c) => antes.set(c.dataset.id, c.getBoundingClientRect()));
    grid.replaceChildren(...lista.map((p) => this.tarjetas.get(p.id)));
    this.$('[data-vacio]').hidden = lista.length > 0;
    const q = this.estado.texto.trim();
    this.$('[data-resultado]').textContent = this.t.resultado(lista.length, q, this.estado.categoria !== 'todo' ? this._cat(this.estado.categoria) : '');
    if (this.reducido || !grid.animate) return;
    lista.forEach((p, i) => {
      const el = this.tarjetas.get(p.id);
      const r0 = antes.get(p.id);
      if (r0) {
        const r1 = el.getBoundingClientRect();
        const dx = r0.left - r1.left; const dy = r0.top - r1.top;
        if (dx || dy) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
      } else {
        el.animate([{ opacity: 0, transform: 'translateY(28px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: Math.min(i, 10) * 45, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      }
    });
  }

  _moverIndicadores() {
    const mover = (contenedor, activo, ind) => {
      if (!contenedor || !activo || !ind) return;
      const c = contenedor.getBoundingClientRect(); const a = activo.getBoundingClientRect();
      ind.style.width = `${a.width}px`;
      ind.style.transform = `translateX(${a.left - c.left + contenedor.scrollLeft}px)`;
    };
    mover(this.$('.cats'), this.$('[data-cat][aria-selected="true"]'), this.$('.cats-ind'));
    mover(this.$('.modos'), this.$('.modos [aria-selected="true"]'), this.$('.pildora'));
  }

  _rotarHero() {
    if (this.modo !== 'normal' || document.hidden) return;
    const orden = ['prod-102', 'prod-101', 'prod-110', 'prod-109', 'prod-105', 'prod-113'];
    const caja = this.$('[data-hero-prod]');
    if (!caja) return;
    const sig = orden[(orden.indexOf(caja.dataset.id) + 1) % orden.length];
    const p = PRODUCTOS_POR_ID[sig];
    const poner = () => {
      caja.dataset.id = sig;
      caja.innerHTML = ilustracion(p, p.colores[0]);
      this.$('[data-hero-nombre]').textContent = this.nombreDe(p);
      this.$('[data-hero-precio]').textContent = this.fmt(p.precio);
    };
    if (this.reducido || !caja.animate) return poner();
    caja.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(-40px) rotate(-8deg) scale(.9)' }], { duration: 380, easing: 'ease-in' }).onfinish = () => {
      poner();
      caja.animate([{ opacity: 0, transform: 'translateX(50px) rotate(10deg) scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.2,1.3,.3,1)' });
    };
  }

  /* ------------------------------------------------- avisos de los contratos nuevos */

  _pintarAvisos() {
    const t = this.t;
    const caja = this.$('[data-aviso-pago]');
    if (caja) {
      caja.hidden = !this.checkout;
      caja.innerHTML = this.checkout
        ? `<span class="aviso-ico">${ICONO.candado}</span><div><b>${esc(t.pagoTit)}</b><small>${esc(t.pagoTxt(this.checkout.totalLineas, formatoMoneda(this.checkout.totalImporte / (MONEDAS[this.checkout.moneda]?.tasa || 1), this.checkout.moneda, this.prefs.idioma)))}</small></div><button type="button" class="btn fantasma" data-seguir>${esc(t.seguir)}</button>`
        : '';
      this.$('.d')?.classList.toggle('pagando', !!this.checkout);
    }
    const vuelve = this.$('[data-vuelve]');
    if (!vuelve) return;
    if (!this.lista) { vuelve.hidden = true; vuelve.innerHTML = ''; return; }
    const guardadas = (leer(K_PEDIDOS) || {})[this.lista.ultimoPedidoId] || null;
    const items = (guardadas && guardadas.length ? guardadas : ['prod-102', 'prod-101', 'prod-110'].map((id) => ({ productoId: id, cantidad: 1 })))
      .map((l) => ({ p: PRODUCTOS_POR_ID[l.productoId], cantidad: l.cantidad || 1 })).filter((x) => x.p).slice(0, 4);
    vuelve.hidden = false;
    vuelve.innerHTML = `
      <div class="vuelve-cab"><span class="vuelve-ico">${ICONO.repetir}</span><div><h2>${esc(t.vuelve)}</h2>
        <p>${esc(t.ultimoPedido(this.lista.ultimoPedidoId || '—', this.lista.totalPedidos))} ${esc(guardadas ? t.ultimoCon : t.sugerencias)}</p></div>
        ${document.querySelector('ucjc-pedidos') ? `<button type="button" class="btn fantasma" data-ir-pedidos>${esc(t.verPedidos)}</button>` : ''}</div>
      <div class="vuelve-fila">${items.map(({ p, cantidad }) => `<button type="button" class="vuelve-item" data-repetir="${p.id}" data-cantidad="${cantidad}" style="--tinte:${COLORES[p.colores[0]].fondo}"><span class="arte">${ilustracion(p)}</span><span class="vuelve-txt"><b>${esc(this.nombreDe(p))}</b><small>${cantidad > 1 ? `${cantidad} × ` : ''}${this.fmt(p.precio)}</small></span><span class="vuelve-mas">${ICONO.mas}${esc(t.repetir)}</span></button>`).join('')}</div>`;
  }

  /* -------------------------------------------------------------- añadir */

  anadir(producto, { precio = producto.precio, cantidad = 1 } = {}, origen = null) {
    if (this.checkout) {
      // checkout-iniciado@1: con un pago en curso no se añade nada (evita duplicados).
      this._toast(esc(this.t.pausa), true);
      this.$('[data-aviso-pago]')?.animate?.([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 320 });
      return null;
    }
    const detail = detalleCarrito(producto, { precio, cantidad });
    // Primero se apunta aquí (por si no hay Compra) y luego se manda: Compra contesta al instante con
    // carrito-cambiado y lo que diga sustituye a esto. Al revés, la misma unidad contaba dos veces.
    this.enBolsa += detail.cantidad;
    const l = this.lineas.get(detail.productoId);
    if (l) l.cantidad += detail.cantidad; else this.lineas.set(detail.productoId, { nombre: detail.nombre, precio: detail.precio, moneda: 'EUR', cantidad: detail.cantidad });
    this._emitirCarrito(detail);
    const n = this.$('[data-bolsa]');
    n.textContent = this.enBolsa;
    this._marcarCarrito();
    if (!this.$('[data-mini-panel]').hidden) this._pintarMini();
    this._volar(origen);
    this._toast(`<b>${esc(this.t.anadido)}</b> ${esc(this.nombreDe(producto))}${detail.cantidad > 1 ? ` × ${detail.cantidad}` : ''} · ${this.fmt(detail.precio)}`);
    return detail;
  }

  _alternarMini(abrir) {
    const panel = this.$('[data-mini-panel]');
    const boton = this.$('[data-mini]');
    const ver = abrir ?? panel.hidden;
    if (ver) this._pintarMini();
    panel.hidden = !ver;
    boton.setAttribute('aria-expanded', String(ver));
    if (ver && !this.reducido) panel.animate?.([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }

  _pintarMini() {
    const t = this.t;
    const lineas = [...this.lineas.entries()].filter(([, l]) => l.cantidad > 0);
    // Se suma en la moneda del catálogo; las líneas de Compra ya vienen en ella.
    const enCatalogo = (l) => (l.moneda === this.moneda ? l.precio : redondear((l.precio / MONEDAS[l.moneda].tasa) * MONEDAS[this.moneda].tasa));
    const total = lineas.reduce((s, [, l]) => s + enCatalogo(l) * l.cantidad, 0);
    const hayCompra = !!document.querySelector('ucjc-compra');
    this.$('[data-mini-panel]').innerHTML = `
      <div class="mini-cab"><b>${esc(t.cesta)}</b><button type="button" class="mini-x" data-mini-cerrar aria-label="${esc(t.cerrar)}">${ICONO.cerrar}</button></div>
      ${lineas.length ? `<ul class="mini-lista">${lineas.map(([id, l]) => {
        const p = PRODUCTOS_POR_ID[id];
        return `<li><span class="mini-arte">${p ? ilustracion(p) : ''}</span><span class="mini-txt"><b>${esc(p ? this.nombreDe(p) : l.nombre)}</b><small>${l.cantidad} × ${this.fmtLinea(l)}</small></span><b>${this.fmtLinea(l, l.cantidad)}</b></li>`;
      }).join('')}</ul>
      <p class="mini-total"><span>${esc(t.totalAnadido)}</span><b>${formatoImporte(total, this.moneda, this.prefs.idioma)}</b></p>` : `<p class="mini-vacio">${esc(t.cestaVacia)}</p>`}
      ${hayCompra ? `<button type="button" class="btn primario mini-ir" data-ir-compra>${esc(t.irCarrito)}</button>` : ''}
      <p class="mini-nota">${this.moneda !== 'EUR' ? esc(t.notaMoneda(t.monedaNombre[this.moneda])) : ''}${esc(t.notaCarrito)}</p>`;
  }

  _volar(origen) {
    const bolsa = this.$('[data-bolsa-ico]');
    const bump = () => bolsa.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    if (this.reducido || !origen || !origen.animate) return bump();
    const a = origen.getBoundingClientRect(); const b = bolsa.getBoundingClientRect();
    if (!a.width) return bump();
    const fantasma = document.createElement('div');
    fantasma.className = 'vuelo';
    fantasma.innerHTML = origen.innerHTML;
    Object.assign(fantasma.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    this.$('.d').appendChild(fantasma);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2); const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    fantasma.animate([
      { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
      { transform: `translate(${dx * 0.45}px,${dy * 0.45 - 120}px) scale(.55) rotate(-14deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px,${dy}px) scale(.08) rotate(10deg)`, opacity: 0.4 },
    ], { duration: 820, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { fantasma.remove(); bump(); };
  }

  _toast(html, aviso = false) {
    const t = this.$('[data-toast]');
    t.innerHTML = `<span class="toast-ok">${aviso ? ICONO.candado : ICONO.ok}</span><span>${html}</span>`;
    t.classList.toggle('pausa', aviso);
    t.classList.add('visible');
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => t.classList.remove('visible'), aviso ? 3600 : 2600);
  }

  /* -------------------------------------------------------------- detalle */

  /** Abre la ficha y manda seleccion-cambiada@1 (salvo al rehacerla por moneda o idioma). */
  abrirDetalle(id, origen = null, { silencio = false } = {}) {
    const t = this.t;
    const p = PRODUCTOS_POR_ID[id];
    if (!p) return;
    this.detalle = { id, color: this.colores[id] || p.colores[0], talla: null, cantidad: 1 };
    if (!silencio) emitir(EVT_SELECCION, detalleSeleccion(p));
    const caja = this.$('[data-detalle]');
    const rel = PRODUCTOS.filter((x) => x.id !== id && x.categoria === p.categoria).concat(PRODUCTOS.filter((x) => x.id !== id && x.categoria !== p.categoria)).slice(0, 4);
    const etiqueta = this._en ? p.en.etiqueta : p.etiqueta;
    const enCarrito = this.lineas.get(id)?.cantidad || 0;
    caja.innerHTML = `
      <div class="det-fondo" data-cerrar></div>
      <div class="det-panel" role="dialog" aria-modal="true" aria-label="${esc(this.nombreDe(p))}">
        <button type="button" class="det-cerrar" data-cerrar aria-label="${esc(t.cerrar)}">${ICONO.cerrar}</button>
        <div class="det-media" style="--tinte:${COLORES[this.detalle.color].fondo}">
          ${etiqueta ? `<span class="tag">${esc(etiqueta)}</span>` : ''}
          ${enCarrito ? `<span class="en-carrito">${esc(t.enCarrito(enCarrito))}</span>` : ''}
          <div class="det-arte" data-det-arte>${ilustracion(p, this.detalle.color)}</div>
        </div>
        <div class="det-info">
          <p class="det-cat">${esc(this._cat(p.categoria))} · ${esc(t.oficial)}</p>
          <h2>${esc(this.nombreDe(p))}</h2>
          <p class="det-val">${this._estrellas(p.valoracion)} <b>${this._en ? p.valoracion : String(p.valoracion).replace('.', ',')}</b> <span>${esc(t.resenasN(p.resenas))}</span></p>
          <p class="det-precio">${this.fmt(p.precio)}<small>${esc(t.iva)}</small></p>
          <p class="det-desc">${esc(this._en ? p.en.descripcion : p.descripcion)}</p>
          <div class="det-bloque"><span class="det-et">${esc(t.color)} · <b data-det-color-nombre>${esc(this._color(this.detalle.color))}</b></span>
            <div class="swatches grandes">${p.colores.map((c) => `<button type="button" role="radio" data-det-color="${c}" aria-checked="${c === this.detalle.color}" aria-label="${esc(this._color(c))}" style="--c:${COLORES[c].fondo}"></button>`).join('')}</div></div>
          ${p.tallas.length ? `<div class="det-bloque"><span class="det-et">${esc(t.talla)}</span><div class="tallas">${p.tallas.map((x) => `<button type="button" data-det-talla="${x}" aria-pressed="false">${x}</button>`).join('')}</div><p class="det-aviso" data-det-aviso></p></div>` : ''}
          <div class="det-compra">
            <div class="cantidad"><button type="button" data-det-cant="-1" aria-label="${esc(t.menos)}">−</button><span data-det-num>1</span><button type="button" data-det-cant="1" aria-label="${esc(t.mas)}">+</button></div>
            <button type="button" class="btn primario grande" data-det-anadir><span>${esc(t.anadirCesta)}</span></button>
          </div>
          <details class="det-acc" open><summary>${esc(t.detalles)}</summary><ul>${(this._en ? p.en.detalles : p.detalles).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>
          <details class="det-acc"><summary>${esc(t.envio)}</summary><p>${esc(t.envioTxt)}</p></details>
          <div class="rel"><p class="det-et">${esc(t.combina)}</p><div class="rel-fila">${rel.map((r) => `<button type="button" class="rel-item" data-rel="${r.id}" style="--tinte:${COLORES[r.colores[0]].fondo}"><span class="arte">${ilustracion(r)}</span><small>${esc(this.nombreDe(r))}</small><b>${this.fmt(r.precio)}</b></button>`).join('')}</div></div>
        </div>
      </div>`;
    caja.hidden = false;
    const panel = caja.querySelector('.det-panel');
    const destino = caja.querySelector('.det-arte');
    panel.querySelector('[data-cerrar]').focus({ preventScroll: true });
    if (this.reducido || !panel.animate || silencio) return;
    caja.querySelector('.det-fondo').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
    panel.animate([{ opacity: 0, transform: 'translateY(40px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.9,.2,1)' });
    // Morph de la ilustración desde la tarjeta hasta el panel (FLIP).
    if (origen) {
      const a = origen.getBoundingClientRect(); const b = destino.getBoundingClientRect();
      if (a.width && b.width) {
        const s = a.width / b.width;
        destino.animate([
          { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${s})`, transformOrigin: 'top left' },
          { transform: 'none', transformOrigin: 'top left' },
        ], { duration: 640, easing: 'cubic-bezier(.2,.9,.1,1)' });
      }
    }
    panel.querySelectorAll('.det-info > *').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 120 + i * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
  }

  /** Cierra la ficha y manda seleccion-cambiada@1 con todo a null (salvo al rehacerla). */
  cerrarDetalle(rapido = false, { silencio = false } = {}) {
    const caja = this.$('[data-detalle]');
    if (!this.detalle) return;
    const id = this.detalle.id;
    this.detalle = null;
    if (!silencio) emitir(EVT_SELECCION, detalleSeleccion(null));
    const fin = () => { caja.hidden = true; caja.innerHTML = ''; };
    if (this.reducido || rapido || !caja.animate) return fin();
    caja.querySelector('.det-fondo').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' });
    caja.querySelector('.det-panel').animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(30px) scale(.98)' }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).onfinish = fin;
    this.tarjetas.get(id)?.querySelector('.card-media')?.focus({ preventScroll: true });
  }

  _detalleColor(color) {
    const p = PRODUCTOS_POR_ID[this.detalle.id];
    this.detalle.color = color;
    this.$$('[data-det-color]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.detColor === color)));
    this.$('[data-det-color-nombre]').textContent = this._color(color);
    this.$('.det-media').style.setProperty('--tinte', COLORES[color].fondo);
    const arte = this.$('[data-det-arte]');
    arte.innerHTML = ilustracion(p, color);
    arte.animate?.([{ opacity: 0, transform: 'rotate(-5deg) scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: this.reducido ? 0 : 420, easing: 'cubic-bezier(.2,1.3,.4,1)' });
    this._cambiarColor(p.id, color);
  }

  _anadirDesdeDetalle(boton) {
    const t = this.t;
    const p = PRODUCTOS_POR_ID[this.detalle.id];
    if (p.tallas.length && !this.detalle.talla) {
      this.$('[data-det-aviso]').textContent = t.eligeParaSeguir;
      this.$('.tallas').animate?.([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 });
      return;
    }
    if (!this.anadir(p, { cantidad: this.detalle.cantidad }, this.$('[data-det-arte]'))) return;
    boton.classList.add('hecho');
    boton.innerHTML = `${ICONO.ok}<span>${esc(t.anadido)}</span>`;
    setTimeout(() => { if (boton.isConnected) { boton.classList.remove('hecho'); boton.innerHTML = `<span>${esc(t.anadirOtra)}</span>`; } }, 1600);
  }

  /* ------------------------------------------------------------ modo */

  cambiarModo(modo, { sinCortina = false } = {}) {
    if (modo === this.modo) return;
    this.modo = modo;
    if (!this.shadowRoot) return;
    this.$$('.modos [data-modo]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.modo === modo)));
    this._moverIndicadores();
    if (this.detalle) this.cerrarDetalle(true);
    const aplicar = () => {
      this.$('.d').dataset.modo = modo;
      this.$('.vista-normal').hidden = modo !== 'normal';
      this.$('[data-vista-bf]').hidden = modo !== 'bf';
      if (modo === 'bf') this._iniciarBF(); else this._pararBF();
      this._moverIndicadores();
    };
    this._emitirCampana();
    const cortina = this.$('.cortina');
    if (sinCortina || this.reducido || !cortina.animate) return aplicar();
    if (this.getBoundingClientRect().top < 0) this.scrollIntoView({ behavior: 'smooth', block: 'start' });
    cortina.classList.add('activa');
    cortina.dataset.hacia = modo;
    cortina.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 420, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' }).onfinish = () => {
      aplicar();
      cortina.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: 520, delay: 160, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' }).onfinish = () => cortina.classList.remove('activa');
    };
  }

  /* ------------------------------------------------------- Black Friday */

  _iniciarBF() {
    const vista = this.$('[data-vista-bf]');
    if (!vista.firstElementChild) vista.innerHTML = this._tplBF();
    const canvas = vista.querySelector('canvas');
    if (!this.globo && canvas.getContext && canvas.getContext('2d')) this.globo = new Globo(canvas, { reducido: this.reducido });
    this._stats = this._stats || { pedidos: 1284, ventas: 23517.4, paises: 19, porMin: 42 };
    this._timers.push(setInterval(() => this._latido(), this.reducido ? 2600 : 1400));
    this._timers.push(setInterval(() => this._reloj(), 1000));
    this._reloj();
    this._observarCapitulos();
  }

  _pararBF() {
    this._timers.forEach(clearInterval);
    this._timers = [];
    this._io?.disconnect();
    this._io = null;
    this.globo?.destruir();
    this.globo = null;
    const vista = this.$('[data-vista-bf]');
    if (vista) vista.innerHTML = '';
  }

  _tplBF() {
    const romanos = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
    const tarjetaCap = (c, i) => {
      const p = PRODUCTOS_POR_ID[c.producto];
      return `<section class="cap cap-oferta" data-cap="${i}">
        <div class="cap-caja">
          <p class="cap-num">${romanos[i]} — ${c.lugar}</p>
          <h3>${c.titulo}</h3><p class="cap-txt">${c.texto}</p>
          ${this._tplOfertaBF(p, BLACK_FRIDAY.descuentos[p.id], 'grande')}
        </div></section>`;
    };
    return `
    <div class="bf" data-bf>
      <div class="bf-scroll" data-bf-scroll tabindex="0" aria-label="Black Friday: desliza para recorrer el mapa">
        <div class="bf-escena" data-escena>
          <canvas class="globo" aria-label="Mapa con pedidos simulados"></canvas>
          <dl class="hud libro">
            <div><dt>Pedidos / min</dt><dd data-s-min>42</dd></div>
            <div><dt>Vendido</dt><dd data-s-ventas>23.517 €</dd></div>
            <div><dt>Ciudades</dt><dd data-s-paises>19</dd></div>
          </dl>
          <p class="hud feed-et">Últimos pedidos</p>
          <ol class="hud feed" data-feed aria-live="off"></ol>
          <nav class="hud capitulos" aria-label="Capítulos">${CAPITULOS.map((c, i) => `<button type="button" data-ir="${i}" aria-label="Ir a ${c.titulo ? c.titulo.replace(/<[^>]+>/g, '') : 'inicio'}">${romanos[i]}</button>`).join('')}</nav>
          <p class="hud aviso-sim">Pedidos simulados para la demostración. El mapa se puede arrastrar.</p>
        </div>
        <div class="bf-caps">
          <section class="cap cap-intro" data-cap="0">
            <p class="bf-sello">Tienda UCJC · Edición limitada</p>
            <h2 class="bf-titulo"><span>Black</span><em>Friday</em></h2>
            <div class="bf-regla"></div>
            <p class="bf-sub">Del 27 al 30 de noviembre, hasta la mitad de precio en toda la colección.</p>
            <div class="reloj" data-reloj><p data-reloj-et>Empieza en</p><div><span><b data-r="d">00</b>días</span><span><b data-r="h">00</b>h</span><span><b data-r="m">00</b>min</span><span><b data-r="s">00</b>s</span></div></div>
            <p class="desliza">Desliza<span></span></p>
          </section>
          ${CAPITULOS.slice(1, 4).map((c, i) => tarjetaCap(c, i + 1)).join('')}
          <section class="cap cap-relampago" data-cap="4">
            <div class="cap-caja ancha">
              <p class="cap-num">V — Por tiempo limitado</p>
              <h3>Tres piezas, <em>unas horas</em>.</h3>
              <p class="cap-txt">Precio especial mientras dure el contador o queden unidades.</p>
              <div class="relampagos">${BLACK_FRIDAY.relampago.map((id, i) => { const p = PRODUCTOS_POR_ID[id]; return `<div class="relampago" data-relampago="${i}">${this._tplOfertaBF(p, BLACK_FRIDAY.descuentos[id] + 10, 'mini')}<div class="stock"><span>Quedan <b data-stock>${24 - i * 7}</b></span><i><em data-stock-barra style="width:${100 - i * 25}%"></em></i></div><p class="cuenta" data-cuenta>14:59</p></div>`; }).join('')}</div>
            </div>
          </section>
          <section class="cap cap-misterio" data-cap="5">
            <div class="cap-caja centro">
              <p class="cap-num">VI — Para quien llegue hasta aquí</p>
              <h3>El sobre <em>lacrado</em></h3>
              <p class="cap-txt">Uno por persona. Dentro, una pieza de la colección a&nbsp;−${BLACK_FRIDAY.misterio.descuento}&nbsp;%.</p>
              <button type="button" class="sobre" data-misterio aria-label="Abrir el sobre"><span class="solapa"></span><span class="lacre">U</span></button>
              <div class="premio" data-premio hidden></div>
            </div>
          </section>
          <section class="cap cap-todo" data-cap="6">
            <div class="cap-caja ancha">
              <p class="cap-num">VII — La colección</p>
              <h3>Todo, <em>rebajado</em>.</h3>
              <div class="bf-grid">${PRODUCTOS.map((p) => this._tplOfertaBF(p, BLACK_FRIDAY.descuentos[p.id], 'grid')).join('')}</div>
              <button type="button" class="btn fantasma claro volver" data-modo="normal">Volver a la tienda</button>
            </div>
          </section>
        </div>
      </div>
    </div>`;
  }

  _tplOfertaBF(p, desc, tam) {
    const final = precioBF(p, desc);
    const color = p.colores[0];
    const tallas = p.tallas.length
      ? `<div class="bf-tallas"><span>Elige talla para añadir</span>${p.tallas.map((t) => `<button type="button" data-bf-anadir="${p.id}" data-talla="${t}" data-desc="${desc}">${t}</button>`).join('')}</div>`
      : `<button type="button" class="btn bf-btn" data-bf-anadir="${p.id}" data-desc="${desc}">Añadir a la cesta</button>`;
    return `<article class="oferta oferta-${tam}">
      <div class="oferta-arte"><span class="desc">−${desc} %</span><span class="arte">${ilustracion(p, color)}</span></div>
      <div class="oferta-info"><h4>${esc(p.nombre)}</h4><p class="precios"><b>${this.fmt(final)}</b><s>${this.fmt(p.precio)}</s></p></div>
      ${tallas}
    </article>`;
  }

  _anadirBF(boton) {
    const p = PRODUCTOS_POR_ID[boton.dataset.bfAnadir];
    const desc = Number(boton.dataset.desc);
    const origen = boton.closest('.oferta, .premio')?.querySelector('.arte');
    this.anadir(p, { precio: precioBF(p, desc) }, origen);
  }

  _latido() {
    const s = this._stats;
    const [ciudad, la, lo] = azar(CIUDADES);
    const p = azar(PRODUCTOS);
    const n = 1 + Math.floor(Math.random() * 3);
    s.pedidos += n;
    s.ventas += precioBF(p) * n;
    s.porMin = Math.max(18, Math.min(140, s.porMin + Math.round((Math.random() - 0.45) * 8)));
    if (Math.random() < 0.08 && s.paises < CIUDADES.length) s.paises++;
    this.globo?.disparar([la, lo], ciudad);
    const set = (sel, v) => { const el = this.$(sel); if (el) el.textContent = v; };
    set('[data-s-min]', s.porMin);
    set('[data-s-ventas]', `${Math.round(s.ventas).toLocaleString('es-ES')} €`);
    set('[data-s-paises]', s.paises);
    const feed = this.$('[data-feed]');
    if (feed) {
      const li = document.createElement('li');
      li.innerHTML = `<b>${esc(ciudad)}</b><span>${esc(p.nombre)}</span>`;
      feed.prepend(li);
      while (feed.children.length > 5) feed.lastElementChild.remove();
    }
  }

  _reloj() {
    const ahora = Date.now();
    const ini = Date.parse(BLACK_FRIDAY.inicio); const fin = Date.parse(BLACK_FRIDAY.fin);
    const objetivo = ahora < ini ? ini : fin;
    const et = this.$('[data-reloj-et]');
    if (et) et.textContent = ahora < ini ? 'Empieza en' : ahora < fin ? 'Termina en' : 'Ha terminado (pero las ofertas siguen en la demo)';
    let r = Math.max(0, objetivo - ahora) / 1000;
    const v = { d: Math.floor(r / 86400), h: Math.floor((r % 86400) / 3600), m: Math.floor((r % 3600) / 60), s: Math.floor(r % 60) };
    Object.entries(v).forEach(([k, n]) => { const el = this.$(`[data-r="${k}"]`); if (el) el.textContent = String(n).padStart(2, '0'); });
    // Relámpagos: ventanas de 15 min y stock que baja.
    this.$$('[data-relampago]').forEach((el, i) => {
      const ventana = 15 * 60;
      const resto = ventana - (Math.floor(ahora / 1000 + i * 293) % ventana);
      el.querySelector('[data-cuenta]').textContent = `${String(Math.floor(resto / 60)).padStart(2, '0')}:${String(resto % 60).padStart(2, '0')}`;
      const st = el.querySelector('[data-stock]');
      let n = Number(st.textContent);
      if (Math.random() < 0.18) n = n <= 1 ? 30 - i * 6 : n - 1;
      st.textContent = n;
      el.querySelector('[data-stock-barra]').style.width = `${Math.min(100, (n / 30) * 100)}%`;
      el.classList.toggle('casi', n <= 5);
    });
  }

  _observarCapitulos() {
    const raiz = this.$('[data-bf-scroll]');
    if (!raiz || typeof IntersectionObserver === 'undefined') return;
    this._io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        const i = Number(e.target.dataset.cap);
        const c = CAPITULOS[i];
        e.target.classList.add('visto');
        this.$$('.capitulos [data-ir]').forEach((b, j) => b.classList.toggle('activo', j === i));
        this.$('[data-escena]').dataset.cap = c.id;
        if (!this.globo) return;
        this.globo.etiquetas = !['intro', 'todo'].includes(c.id);
        if (c.foco) this.globo.enfocar(c.foco[0], c.foco[1], c.zoom); else this.globo.liberar(c.zoom);
      });
    }, { root: raiz, rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    this.$$('[data-cap]').forEach((s) => this._io.observe(s));
  }

  _irCapitulo(i) {
    const sc = this.$('[data-bf-scroll]'); const sec = this.$(`[data-cap="${i}"]`);
    if (!sc || !sec) return;
    sc.scrollTo({ top: sc.scrollTop + sec.getBoundingClientRect().top - sc.getBoundingClientRect().top, behavior: this.reducido ? 'auto' : 'smooth' });
  }

  _abrirMisterio(boton) {
    if (boton.classList.contains('abierta')) return;
    boton.classList.add('abierta');
    setTimeout(() => boton.classList.add('guardada'), this.reducido ? 0 : 650);
    setTimeout(() => {
      const { id, descuento } = BLACK_FRIDAY.misterio;
      const premio = this.$('[data-premio]');
      premio.innerHTML = `<p class="premio-et">Dentro había…</p>${this._tplOfertaBF(PRODUCTOS_POR_ID[id], descuento, 'grande')}`;
      premio.hidden = false;
      premio.animate?.([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }, this.reducido ? 0 : 1100);
  }
}
