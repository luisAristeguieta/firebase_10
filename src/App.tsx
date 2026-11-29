import { ProductoForm } from "./components/ProductoForm";

function App() {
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
        <ProductoForm />
      </main>
    </div>
  );
}

export default App;
