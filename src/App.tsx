import { useEffect, useState } from "react";
import { ProductoForm } from "./components/ProductoForm";
import { ProductoList } from "./components/ProductoList";
import { ProductoPaginado } from "./components/ProductoPaginado";
import {
  eliminarProducto,
  suscribirProductos,
} from "./services/productoService";
import type { Producto } from "./types/producto";

function App() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [eliminandoId, setEliminandoId] = useState<string | null>(null);
  const [productoSeleccionado, setProductoSeleccionado] =
    useState<Producto | null>(null);
  const [filtroTecnologia, setFiltroTecnologia] = useState(false);
  const [indexErrorUrl, setIndexErrorUrl] = useState<string | null>(null);
  const [errorConsulta, setErrorConsulta] = useState<string | null>(null);

  useEffect(() => {
    setCargando(true);
    setIndexErrorUrl(null);
    setErrorConsulta(null);

    const unsubscribe = suscribirProductos(
      filtroTecnologia,
      (lista) => {
        setProductos(lista);
        setCargando(false);
      },
      (err) => {
        const message =
          err instanceof Error ? err.message : "Error desconocido al sincronizar.";
        const urlMatch = message.match(
          /https:\/\/console\.firebase\.google\.com\S+/
        );
        if (urlMatch) {
          setIndexErrorUrl(urlMatch[0]);
        }
        setErrorConsulta(message);
        setCargando(false);
      }
    );

    return () => unsubscribe();
  }, [filtroTecnologia]);

  const manejarEliminar = async (producto: Producto) => {
    const confirmado = confirm(
      `¿Seguro que deseas eliminar "${producto.nombre}" de Firestore?`
    );
    if (!confirmado) {
      return;
    }

    setEliminandoId(producto.id);
    try {
      await eliminarProducto(producto.id);
      if (productoSeleccionado?.id === producto.id) {
        setProductoSeleccionado(null);
      }
      alert(`Producto "${producto.nombre}" eliminado correctamente.`);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error desconocido al eliminar.";
      alert(`No se pudo eliminar el producto: ${message}`);
    } finally {
      setEliminandoId(null);
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-badge-row">
          <span className="pill-tag pill-marigold">Inventario</span>
          <span className="pill-tag pill-periwinkle">productos-2a9a6</span>
        </div>
        <h1 className="app-title">Gestión de Productos</h1>
        <p className="app-lead">
          Catálogo conectado en tiempo real con Cloud Firestore.
        </p>
      </header>

      <main className="app-main">
        <ProductoForm
          productoSeleccionado={productoSeleccionado}
          onGuardadoExitoso={() => {}}
          onCancelarEdicion={() => setProductoSeleccionado(null)}
        />

        <ProductoList
          productos={productos}
          cargando={cargando}
          eliminandoId={eliminandoId}
          filtroTecnologia={filtroTecnologia}
          indexErrorUrl={indexErrorUrl}
          errorConsulta={errorConsulta}
          onCambiarFiltro={(soloTecnologia) =>
            setFiltroTecnologia(soloTecnologia)
          }
          onEditar={(producto) => setProductoSeleccionado(producto)}
          onEliminar={(producto) => {
            void manejarEliminar(producto);
          }}
        />

        <ProductoPaginado />
      </main>
    </div>
  );
}

export default App;
