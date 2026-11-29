import type { Producto } from "../types/producto";

interface ProductoListProps {
  productos: Producto[];
  cargando: boolean;
  eliminandoId: string | null;
  onEditar: (producto: Producto) => void;
  onEliminar: (producto: Producto) => void;
}

export function ProductoList({
  productos,
  cargando,
  eliminandoId,
  onEditar,
  onEliminar,
}: ProductoListProps) {
  return (
    <section className="card list-card" aria-labelledby="list-title">
      <div className="card-header list-header">
        <div>
          <span className="pill-tag pill-periwinkle">
            {productos.length}{" "}
            {productos.length === 1 ? "producto" : "productos"}
          </span>
          <h2 id="list-title" className="card-title">
            Inventario en Cloud Firestore
          </h2>
          <p className="card-subtitle">
            Listado de documentos obtenidos mediante <code>getDocs()</code>.
          </p>
        </div>
      </div>

      {cargando ? (
        <p className="empty-state">Cargando productos desde Firestore...</p>
      ) : productos.length === 0 ? (
        <p className="empty-state">
          No hay productos registrados en la colección <code>productos</code>.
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
