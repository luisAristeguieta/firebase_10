import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter,
  updateDoc,
  where,
  type QueryDocumentSnapshot,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "../firebase/config";
import type { Producto, ProductoInput } from "../types/producto";

const COLLECTION_NAME = "productos";

function mapDocumentoAProducto(documento: QueryDocumentSnapshot): Producto {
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
}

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
  return snapshot.docs.map(mapDocumentoAProducto);
}

export async function obtenerTecnologiaDisponible(): Promise<Producto[]> {
  const q = query(
    collection(db, COLLECTION_NAME),
    where("categoria", "==", "Tecnología"),
    where("stock", ">", 0),
    orderBy("stock", "asc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(mapDocumentoAProducto);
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

export function suscribirProductos(
  soloTecnologia: boolean,
  onNext: (productos: Producto[]) => void,
  onError: (error: Error) => void
): Unsubscribe {
  const consulta = soloTecnologia
    ? query(
        collection(db, COLLECTION_NAME),
        where("categoria", "==", "Tecnología"),
        where("stock", ">", 0),
        orderBy("stock", "asc")
      )
    : collection(db, COLLECTION_NAME);

  return onSnapshot(
    consulta,
    (snapshot) => {
      onNext(snapshot.docs.map(mapDocumentoAProducto));
    },
    (error) => {
      onError(error);
    }
  );
}

export interface PaginaProductos {
  productos: Producto[];
  ultimoDoc: QueryDocumentSnapshot | null;
  tieneMas: boolean;
}

export async function obtenerProductosPaginados(
  cursor?: QueryDocumentSnapshot | null
): Promise<PaginaProductos> {
  const ref = collection(db, COLLECTION_NAME);
  const consulta = cursor
    ? query(ref, orderBy("nombre", "asc"), startAfter(cursor), limit(5))
    : query(ref, orderBy("nombre", "asc"), limit(5));

  const snapshot = await getDocs(consulta);
  const docs = snapshot.docs;

  return {
    productos: docs.map(mapDocumentoAProducto),
    ultimoDoc: docs.length > 0 ? docs[docs.length - 1] : null,
    tieneMas: docs.length === 5,
  };
}
