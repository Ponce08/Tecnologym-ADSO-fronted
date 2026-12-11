import type { Product } from '../services/productService';

interface Props {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: Props) {
  const price = Number(product.price);

  const imageUrl = Array.isArray(product.image) ? product.image[0] : '';

  return (
    <article className="product-card">
      <div className="product-image">
        {imageUrl ? (
          <img src={imageUrl} alt={product.name} />
        ) : (
          <span>Sin imagen disponible</span>
        )}
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <strong>
          {price.toLocaleString('es-CO', {
            style: 'currency',
            currency: 'COP',
            maximumFractionDigits: 0,
          })}
        </strong>

        <small>
          {product.stock > 0
            ? `${product.stock} unidades disponibles`
            : 'Agotado'}
        </small>

        <button
          disabled={product.stock <= 0 || !product.active}
          onClick={() => onAddToCart(product)}
        >
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}
