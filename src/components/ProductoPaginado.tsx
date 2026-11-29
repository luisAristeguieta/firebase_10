import { useCallback, useEffect, useState } from "react";
import type { QueryDocumentSnapshot } from "firebase/firestore";
import { obtenerProductosPaginados } from "../services/productoService";
import type { Producto } from "../types/producto";

export function ProductoPaginado() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [paginaActual, setPaginaActual] = useState(1);
  const [ultimoDoc, setUltimoDoc] = useState<QueryDocumentSnapshot | null>(null);
  const [cursores, setCursores] = useState<(QueryDocumentSnapshot | null)[]>([
    null,
  ]);
  const [tieneMas, setTieneMas] = useState(false);

  const cargarPagina = useCallback(
    async (cursor: QueryDocumentSnapshot | null, numeroPagina: number) => {
      setCargando(true);
      try {
        const resultado = await obtenerProductosPaginados(cursor);
        setProductos(resultado.productos);
        setUltimoDoc(resultado.ultimoDoc);
        setTieneMas(resultado.tieneMas);
        setPaginaActual(numeroPagina);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Error desconocido al paginar.";
        alert(`No se pudo cargar la página: ${message}`);
      } finally {
        setCargando(false);
      }
    },
    []
  );

  useEffect(() => {
    void cargarPagina(null, 1);
  }, [cargarPagina]);

  const irSiguiente = async () => {
    if (!ultimoDoc || !tieneMas || cargando) {
      return;
    }
    const nuevaPagina = paginaActual + 1;
    setCursores((prev) => [...prev.slice(0, paginaActual), ultimoDoc]);
    await cargarPagina(ultimoDoc, nuevaPagina);
  };

  const irAnterior = async () => {
    if (paginaActual <= 1 || cargando) {
      return;
    }
    const paginaPrevia = paginaActual - 1;
    const cursorPrevio = cursores[paginaPrevia - 1] ?? null;
    await cargarPagina(cursorPrevio, paginaPrevia);
  };

  return (
    <section className="card list-card" aria-labelledby="paginated-title">
      <div className="card-header list-header-row">
        <div>
          <div className="header-badge-row" style={{ marginBottom: "8px" }}>
            <span className="pill-tag pill-marigold">
              Página {paginaActual}
            </span>
            <span className="pill-tag pill-periwinkle">
              limit(5) + startAfter()
            </span>
          </div>
          <h2 id="paginated-title" className="card-title">
            Catálogo paginado por cursores
          </h2>
          <p className="card-subtitle">
            Navegación ordenada por <code>nombre</code> ascendente con máximo 5
            documentos por página.
          </p>
        </div>

        <div className="filter-toggle">
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() => {
              void irAnterior();
            }}
            disabled={paginaActual <= 1 || cargando}
          >
            Anterior
          </button>
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={() => {
              void irSiguiente();
            }}
            disabled={!tieneMas || cargando}
          >
            Siguiente
          </button>
        </div>
      </div>

      {cargando ? (
        <p className="empty-state">Cargando página {paginaActual}...</p>
      ) : productos.length === 0 ? (
        <p className="empty-state">
          No hay más productos para mostrar en esta página.
        </p>
      ) : (
        <div className="table-wrapper">
          <table className="products-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Proveedor</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <td className="cell-strong">{producto.nombre}</td>
                  <td>
                    <span className="pill-tag pill-marigold">
                      {producto.categoria}
                    </span>
                  </td>
                  <td>${producto.precio.toFixed(2)}</td>
                  <td>{producto.stock}</td>
                  <td>
                    <div className="provider-cell">
                      <span className="provider-name">
                        {producto.proveedor?.nombre || "Sin asignar"}
                      </span>
                      <span className="provider-city">
                        {producto.proveedor?.ciudad || "N/A"}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
