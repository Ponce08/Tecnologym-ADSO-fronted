import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import { cartService } from '../services/cartService';
import { productService } from '../services/productService';
import type { Product } from '../services/productService';

interface CartItem {
  id: string;
  productId: string;
  _quantity: number;
}

interface CartData {
  id: string;
  userId: string;
  items: CartItem[];
}

interface CartProduct extends CartItem {
  product: Product;
}

// Obtener productos del carrito y relacionarlos con el catálogo.
const fetchCartItems = async (): Promise<CartProduct[]> => {
  const [cartResponse, products] = await Promise.all([
    cartService.getMyCart(),
    productService.findAll(),
  ]);

  const cart: CartData = cartResponse.data;
  console.log(
    'PRIMER ELEMENTO DEL CARRITO:',
    JSON.stringify(cart.items[0], null, 2),
  );

  return cart.items
    .map((item) => {
      const product = products.find((product) => product.id === item.productId);

      return product ? { ...item, product } : null;
    })
    .filter((item): item is CartProduct => item !== null);
};

export default function Cart() {
  const [items, setItems] = useState<CartProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Cargar carrito al entrar a la página.
  useEffect(() => {
    let cancelled = false;

    fetchCartItems()
      .then((cartItems) => {
        if (!cancelled) {
          setItems(cartItems);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          if (axios.isAxiosError(error)) {
            setError(
              error.response?.data?.error?.message ||
                error.response?.data?.message ||
                'No fue posible cargar el carrito.',
            );
          } else {
            setError('Ocurrió un error inesperado.');
          }
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Actualizar cantidad.
  const updateQuantity = async (id: string, quantity: number) => {
    try {
      await cartService.updateItem(id, quantity);
      setItems(await fetchCartItems());
      setError('');
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.error?.message ||
            error.response?.data?.message ||
            'No fue posible actualizar la cantidad.',
        );
      } else {
        setError('Ocurrió un error inesperado.');
      }
    }
  };

  // Eliminar producto.
  const removeItem = async (id: string) => {
    try {
      await cartService.removeItem(id);
      setItems(await fetchCartItems());
      setError('');
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.error?.message ||
            error.response?.data?.message ||
            'No fue posible eliminar el producto.',
        );
      } else {
        setError('Ocurrió un error inesperado.');
      }
    }
  };

  // Vaciar carrito.
  const clearCart = async () => {
    try {
      await cartService.clear();
      setItems([]);
      setError('');
    } catch {
      setError('No fue posible vaciar el carrito.');
    }
  };

  // Calcular total.
  const total = items.reduce(
    (sum, item) => sum + Number(item.product.price) * item._quantity,
    0,
  );

  const formatPrice = (price: number) =>
    price.toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    });

  if (loading) {
    return (
      <main className="cart-page">
        <p>Cargando carrito...</p>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <Link to="/" className="back-link">
        ← Seguir comprando
      </Link>

      <h1>Mi carrito</h1>

      {error && <p className="error">{error}</p>}

      {items.length === 0 ? (
        <div className="empty-cart">
          <h2>Tu carrito está vacío</h2>
          <p>Descubre nuestros productos y encuentra lo que necesitas.</p>

          <Link to="/" className="hero-button">
            Ver productos
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img
                  src={item.product.image?.[0] || ''}
                  alt={item.product.name}
                />

                <div className="cart-item-info">
                  <h3>{item.product.name}</h3>

                  <strong>{formatPrice(Number(item.product.price))}</strong>

                  <div className="quantity-controls">
                    <button
                      disabled={item._quantity <= 1}
                      onClick={() =>
                        updateQuantity(item.productId, item._quantity - 1)
                      }
                    >
                      −
                    </button>

                    <span>{item._quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item._quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeItem(item.productId)}
                  >
                    Eliminar
                  </button>
                </div>

                <strong>
                  {formatPrice(Number(item.product.price) * item._quantity)}
                </strong>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>Resumen de compra</h2>

            <p>
              Productos: {items.reduce((sum, item) => sum + item._quantity, 0)}
            </p>

            <div className="cart-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <button className="checkout-button" disabled>
              Finalizar compra
            </button>

            <button className="remove-button" onClick={clearCart}>
              Vaciar carrito
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
