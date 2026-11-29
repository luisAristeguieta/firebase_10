import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import type { Producto, ProductoInput } from "../types/producto";

const COLLECTION_NAME = "productos";

export async function crearProducto(data: ProductoInput): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    nombre: data.nombre.trim(),
    categoria: data.categoria.trim(),
    precio: data.precio,
    stock: data.stock,
    proveedor: {
      nombre: data.proveedor.nombre.trim(),
      ciudad: data.proveedor.ciudad.trim(),
    },
  });

  return docRef.id;
}

export async function obtenerProductos(): Promise<Producto[]> {
  const snapshot = await getDocs(collection(db, COLLECTION_NAME));

  return snapshot.docs.map((documento) => {
    const data = documento.data();
    const proveedorData = data.proveedor as
      | { nombre?: string; ciudad?: string }
      | undefined;

    return {
      id: documento.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      categoria: typeof data.categoria === "string" ? data.categoria : "",
      precio: typeof data.precio === "number" ? data.precio : 0,
      stock: typeof data.stock === "number" ? data.stock : 0,
      proveedor: {
        nombre:
          typeof proveedorData?.nombre === "string"
            ? proveedorData.nombre
            : "Sin asignar",
        ciudad:
          typeof proveedorData?.ciudad === "string"
            ? proveedorData.ciudad
            : "N/A",
      },
    };
  });
}

export async function actualizarProducto(
  id: string,
  data: Partial<ProductoInput>
): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, data);
}

export async function eliminarProducto(id: string): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
}
