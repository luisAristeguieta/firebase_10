import type { Producto } from "../types/producto";

interface ProductoListProps {
  productos: Producto[];
  cargando: boolean;
  eliminandoId: string | null;
  filtroTecnologia: boolean;
  indexErrorUrl: string | null;
  errorConsulta: string | null;
  onCambiarFiltro: (soloTecnologia: boolean) => void;
  onEditar: (producto: Producto) => void;
  onEliminar: (producto: Producto) => void;
}

export function ProductoList({
  productos,
  cargando,
  eliminandoId,
  filtroTecnologia,
  indexErrorUrl,
  errorConsulta,
  onCambiarFiltro,
  onEditar,
  onEliminar,
}: ProductoListProps) {
  return (
    <section className="card list-card" aria-labelledby="list-title">
      <div className="card-header list-header-row">
        <div>
          <div className="header-badge-row" style={{ marginBottom: "8px" }}>
            <span className="pill-tag pill-periwinkle">
              {productos.length}{" "}
              {productos.length === 1 ? "producto" : "productos"}
            </span>
            <span className="pill-tag pill-mint">
              Sincronización en vivo activa (onSnapshot)
            </span>
          </div>
          <h2 id="list-title" className="card-title">
            Inventario en Cloud Firestore
          </h2>
          <p className="card-subtitle">
            {filtroTecnologia
              ? 'Consulta compuesta en tiempo real: categoría "Tecnología", stock > 0, ordenado por stock ascendente.'
              : "Listado general actualizado automáticamente mediante onSnapshot()."}
          </p>
        </div>

        <div className="filter-toggle" role="group" aria-label="Filtro de inventario">
          <button
            type="button"
            className={!filtroTecnologia ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
            onClick={() => onCambiarFiltro(false)}
            disabled={cargando}
          >
            Ver todos
          </button>
          <button
            type="button"
            className={filtroTecnologia ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
            onClick={() => onCambiarFiltro(true)}
            disabled={cargando}
          >
            Filtrar: Tecnología con stock &gt; 0
          </button>
        </div>
      </div>

      {errorConsulta && (
        <div className="alert alert-error" role="alert">
          <p style={{ margin: "0 0 8px" }}>
            <strong>Error en la consulta de Firestore:</strong> {errorConsulta}
          </p>
          {indexErrorUrl && (
            <a
              href={indexErrorUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary btn-sm"
              style={{ display: "inline-block", textDecoration: "none" }}
            >
              Crear índice compuesto en Firebase Console
            </a>
          )}
        </div>
      )}

      {cargando ? (
        <p className="empty-state">Cargando productos desde Firestore...</p>
      ) : productos.length === 0 ? (
        <p className="empty-state">
          {filtroTecnologia
            ? 'No hay productos de "Tecnología" con stock mayor a 0.'
            : "No hay productos registrados en la colección productos."}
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
                <th className="actions-col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => {
                const estaEliminando = eliminandoId === producto.id;
                return (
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
                    <td className="actions-col">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn-secondary btn-sm"
                          onClick={() => onEditar(producto)}
                          disabled={estaEliminando}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="btn-danger btn-sm"
                          onClick={() => onEliminar(producto)}
                          disabled={estaEliminando}
                        >
                          {estaEliminando ? "Eliminando..." : "Eliminar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
