interface Producto {
  nombre: string;
  precio: number;
  categoria: string;
}

const productos: Producto[] = [
  { nombre: "Laptop", precio: 3500, categoria: "Tecnología" },
  { nombre: "Camiseta", precio: 50, categoria: "Ropa" },
  { nombre: "Libro", precio: 80, categoria: "Educación" }
];

console.log(" Lista de productos:");
productos.forEach((p) => {
  console.log(`- ${p.nombre} (${p.categoria}): $${p.precio}`);
});
