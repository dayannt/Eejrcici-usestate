import { useState } from "react";

export  function ShoppingCart() {

  const products = [
    { id: 1, nombre: "Camisa", precio: 50 },
    { id: 2, nombre: "Zapatos", precio: 100 },
    { id: 3, nombre: "Gorra", precio: 30 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const productoExistente = cart.find(
      item => item.id === product.id
    );

    if (productoExistente) {
      setCart(
        cart.map(item =>
          item.id === product.id ? { ...item, cantidad: item.cantidad + 1 }: item
        )
      );
    } else {
      setCart([...cart, { ...product, cantidad: 1 }]);
    }
  };

  const incrementar = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    );
  };

  const disminuir = (id) => {
    setCart(
      cart
        .map(item =>
          item.id === id
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter(item => item.cantidad > 0)
    );
  };

  const eliminar = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  
  let totalProductos = 0;
  let totalPrecio = 0;

  for (let i = 0; i < cart.length; i++) {
    totalProductos += cart[i].cantidad;
    totalPrecio += cart[i].precio * cart[i].cantidad;
  }

  return (
    <div>
      <h2>Productos disponibles</h2>

      {products.map(product => (
        <div key={product.id}>
          <p>{product.nombre}</p>
          <p>${product.precio}</p>
          <button onClick={() => addToCart(product)}>
            Agregar
          </button>
        </div>
      ))}

      <h2>Carrito</h2>

      {cart.map(item => (
        <div key={item.id}>
          <p>{item.nombre}</p>
          <p>Cantidad: {item.cantidad}</p>
          <p>Total: ${item.precio * item.cantidad}</p>

          <button onClick={() => incrementar(item.id)}>+</button>
          <button onClick={() => disminuir(item.id)}>-</button>
          <button onClick={() => eliminar(item.id)}>
            Eliminar
          </button>
        </div>
      ))}

      <h3>Total productos: {totalProductos}</h3>
      <h3>Total precio: ${totalPrecio}</h3>
    </div>
  );
}