import { useState, type FormEvent } from "react";
import { crearProducto } from "../services/productoService";

export function ProductoForm() {
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("Tecnología");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [guardando, setGuardando] = useState(false);

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setStock("");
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

    setGuardando(true);
    try {
      const id = await crearProducto({
        nombre: nombreTrimmed,
        categoria: categoriaTrimmed,
        precio: precioNum,
        stock: stockNum,
        proveedor: {
          nombre: "Sin asignar",
          ciudad: "N/A",
        },
      });
      limpiarFormulario();
      alert(`Producto registrado exitosamente. ID generado: ${id}`);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error desconocido al guardar.";
      alert(`No se pudo registrar el producto: ${message}`);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="card form-card" aria-labelledby="form-title">
      <div className="card-header">
        <span className="pill-tag pill-mint">Cloud Firestore</span>
        <h2 id="form-title" className="card-title">
          Registrar nuevo producto
        </h2>
        <p className="card-subtitle">
          Ingresa los datos del producto para almacenarlo en la colección{" "}
          <code>productos</code>.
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
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
            disabled={guardando}
          >
            {guardando ? "Guardando en Firestore..." : "Registrar producto"}
          </button>
        </div>
      </form>
    </section>
  );
}
