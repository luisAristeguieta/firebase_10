import { useEffect, useState, type FormEvent } from "react";
import {
  actualizarProducto,
  crearProducto,
} from "../services/productoService";
import type { Producto } from "../types/producto";

interface ProductoFormProps {
  productoSeleccionado: Producto | null;
  onGuardadoExitoso: () => void;
  onCancelarEdicion: () => void;
}

export function ProductoForm({
  productoSeleccionado,
  onGuardadoExitoso,
  onCancelarEdicion,
}: ProductoFormProps) {
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("Tecnología");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [proveedorNombre, setProveedorNombre] = useState("");
  const [proveedorCiudad, setProveedorCiudad] = useState("");
  const [guardando, setGuardando] = useState(false);

  const enEdicion = productoSeleccionado !== null;

  useEffect(() => {
    if (productoSeleccionado) {
      setNombre(productoSeleccionado.nombre);
      setCategoria(productoSeleccionado.categoria);
      setPrecio(String(productoSeleccionado.precio));
      setStock(String(productoSeleccionado.stock));
      setProveedorNombre(productoSeleccionado.proveedor?.nombre ?? "");
      setProveedorCiudad(productoSeleccionado.proveedor?.ciudad ?? "");
    } else {
      limpiarFormulario();
    }
  }, [productoSeleccionado]);

  const limpiarFormulario = () => {
    setNombre("");
    setCategoria("Tecnología");
    setPrecio("");
    setStock("");
    setProveedorNombre("");
    setProveedorCiudad("");
  };

  const guardarProducto = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nombreTrimmed = nombre.trim();
    const categoriaTrimmed = categoria.trim();
    const precioNum = Number(precio);
    const stockNum = Number(stock);

    if (!nombreTrimmed) {
      alert("El nombre del producto es obligatorio y no puede estar vacío.");
      return;
    }

    if (!categoriaTrimmed) {
      alert("La categoría del producto es obligatoria.");
      return;
    }

    if (precio.trim() === "" || Number.isNaN(precioNum) || precioNum < 0) {
      alert("El precio debe ser un número válido mayor o igual a 0.");
      return;
    }

    if (stock.trim() === "" || Number.isNaN(stockNum) || stockNum < 0) {
      alert("El stock debe ser un número válido mayor o igual a 0.");
      return;
    }

    const proveedorFinal = {
      nombre: proveedorNombre.trim() || "Sin asignar",
      ciudad: proveedorCiudad.trim() || "N/A",
    };

    setGuardando(true);
    try {
      if (enEdicion && productoSeleccionado) {
        await actualizarProducto(productoSeleccionado.id, {
          nombre: nombreTrimmed,
          categoria: categoriaTrimmed,
          precio: precioNum,
          stock: stockNum,
          proveedor: proveedorFinal,
        });
        limpiarFormulario();
        onCancelarEdicion();
        onGuardadoExitoso();
        alert(`Producto "${nombreTrimmed}" actualizado correctamente.`);
      } else {
        const id = await crearProducto({
          nombre: nombreTrimmed,
          categoria: categoriaTrimmed,
          precio: precioNum,
          stock: stockNum,
          proveedor: proveedorFinal,
        });
        limpiarFormulario();
        onGuardadoExitoso();
        alert(`Producto registrado exitosamente. ID generado: ${id}`);
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error desconocido al guardar.";
      alert(`No se pudo guardar el producto: ${message}`);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="card form-card" aria-labelledby="form-title">
      <div className="card-header">
        <span className="pill-tag pill-mint">
          {enEdicion ? "Modo edición" : "Cloud Firestore"}
        </span>
        <h2 id="form-title" className="card-title">
          {enEdicion ? "Editar producto" : "Registrar nuevo producto"}
        </h2>
        <p className="card-subtitle">
          {enEdicion
            ? `Modificando el documento ${productoSeleccionado.id} en la colección productos.`
            : "Ingresa los datos del producto y su proveedor para almacenarlo en la colección productos."}
        </p>
      </div>

      <form onSubmit={guardarProducto} className="product-form" noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="nombre">Nombre del producto</label>
            <input
              id="nombre"
              type="text"
              placeholder="Ej. Laptop HP Pavilion"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              disabled={guardando}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="categoria">Categoría</label>
            <input
              id="categoria"
              type="text"
              placeholder="Ej. Tecnología"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              disabled={guardando}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="precio">Precio (USD)</label>
            <input
              id="precio"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              disabled={guardando}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="stock">Stock disponible</label>
            <input
              id="stock"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              disabled={guardando}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="proveedorNombre">Nombre del proveedor</label>
            <input
              id="proveedorNombre"
              type="text"
              placeholder="Ej. Distribuidora ABC"
              value={proveedorNombre}
              onChange={(e) => setProveedorNombre(e.target.value)}
              disabled={guardando}
            />
          </div>

          <div className="field">
            <label htmlFor="proveedorCiudad">Ciudad del proveedor</label>
            <input
              id="proveedorCiudad"
              type="text"
              placeholder="Ej. Quito"
              value={proveedorCiudad}
              onChange={(e) => setProveedorCiudad(e.target.value)}
              disabled={guardando}
            />
          </div>
        </div>

        <div className="form-actions">
          {enEdicion && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                limpiarFormulario();
                onCancelarEdicion();
              }}
              disabled={guardando}
            >
              Cancelar edición
            </button>
          )}
          <button type="submit" className="btn-primary" disabled={guardando}>
            {guardando
              ? "Guardando en Firestore..."
              : enEdicion
                ? "Guardar cambios"
                : "Registrar producto"}
          </button>
        </div>
      </form>
    </section>
  );
}
