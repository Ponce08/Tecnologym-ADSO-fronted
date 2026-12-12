import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';

import { productService } from '../services/productService';
import type { Product } from '../services/productService';
import ProductCard from '../components/ProductCard';
import { useAuth } from '../context/useAuth';
import { useNavigate } from 'react-router-dom';
import { cartService } from '../services/cartService';

export default function Home() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [cartCount, setCartCount] = useState(0);

  const loadCartCount = useCallback(async () => {
    if (!isAuthenticated) {
      setCartCount(0);
      return;
    }

    try {
      const response = await cartService.getMyCart();
      const cart = response.data;

      const count = cart.items.reduce(
        (total: number, item: { _quantity: number }) => total + item._quantity,
        0,
      );

      setCartCount(count);
    } catch (error) {
      console.error('No fue posible consultar el carrito:', error);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const load = async () => {
      await loadCartCount();
    };

    load();
  }, [loadCartCount]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const result = await productService.findAll();

        setProducts(result);
      } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
          setError(
            error.response?.data?.message ||
              'No fue posible cargar los productos.',
          );
        } else {
          setError('Ocurrió un error inesperado.');
        }
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleAddToCart = async (product: Product) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await cartService.addItem(product.id, 1);

      await loadCartCount();

      toast.success('¡Producto agregado al carrito!');

      setTimeout(() => setMessage(''), 2500);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.error?.message ||
            error.response?.data?.message ||
            'No fue posible agregar el producto al carrito.',
        );
      } else {
        setError('Ocurrió un error inesperado.');
      }
    }
  };

  return (
    <div className="home-container">
      <header className="navbar">
        <Link to="/" className="brand">
          TECNO<span>LOGYM</span>
        </Link>

        <nav>
          <a href="#catalogo">Productos</a>

          <Link to="/cart">Carrito({cartCount})</Link>

          {isAuthenticated ? (
            <>
              <span>Hola, {user?.firstName}</span>
              <button onClick={logout}>Salir</button>
            </>
          ) : (
            <>
              <Link to="/login">Ingresar</Link>
              <Link to="/register" className="register-link">
                Registrarse
              </Link>
            </>
          )}
        </nav>
      </header>

      <section className="hero">
        <p className="hero-label">TECNOLOGÍA Y RENDIMIENTO</p>

        <h1>Potencia tu entrenamiento.</h1>

        <p>
          Descubre productos tecnológicos diseñados para acompañar tu
          rendimiento deportivo.
        </p>

        <a href="#catalogo" className="hero-button">
          Ver productos
        </a>
      </section>

      <main id="catalogo" className="catalog">
        <div className="catalog-heading">
          <div>
            <p className="hero-label">NUESTRO CATÁLOGO</p>
            <h2>Productos destacados</h2>
          </div>

          <span>{products.length} productos</span>
        </div>

        {message && <p className="success-message">{message}</p>}

        {loading && <p>Cargando productos...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No hay productos disponibles.</p>
        )}

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </main>

      <footer className="footer">
        TECNOLOGYM © 2026 - Todos los derechos reservados.
      </footer>
    </div>
  );
}
