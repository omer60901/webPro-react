import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { api } from '../api.js';
import '../styles/home.css';

const sorters = {
  name: (a, b) => a.title.localeCompare(b.title),
  category: (a, b) => a.category.localeCompare(b.category),
  price: (a, b) => a.price - b.price,
};

function ProductCard({ product, onAdd, onDetails }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <div className="product-info">
        <p className="product-title">{product.title}</p>
        <p className="product-price">Price: ${product.price}</p>
      </div>
      <button className="buy-button" onClick={() => onAdd(product)}>Add to Cart</button>
      <button className="buy-button" onClick={() => onDetails(product)}>Details...</button>
    </div>
  );
}

function ProductModal({ product, onAdd }) {
  return (
    <>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <button className="buy-button" onClick={() => onAdd(product)}>Add to Cart</button>
    </>
  );
}

function CartModal({ cart, onRemove, onConfirm }) {
  const total = cart.reduce((sum, p) => sum + p.price, 0);
  return (
    <div className="modal-content">
      <ul>
        {cart.map((product, index) => (
          <li key={index}>
            {product.title} - ${product.price}
            <button onClick={() => onRemove(index)}>Delete</button>
          </li>
        ))}
      </ul>
      <p>Total Products: {cart.length}, Total Price: ${total.toFixed(2)}</p>
      <button onClick={onConfirm}>Confirm</button>
    </div>
  );
}

export default function Home() {
  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState('name');
  const [cart, setCart] = useState([]);
  const [modal, setModal] = useState(null); // { type: 'product', product } | { type: 'cart' }
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then((res) => setProducts(res.data))
      .catch((error) => console.error('Data error:', error));
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modal]);

  const sorted = useMemo(() => [...products].sort(sorters[sortBy]), [products, sortBy]);

  const addToCart = (product) => setCart((c) => [...c, product]);
  const removeFromCart = (index) => setCart((c) => c.filter((_, i) => i !== index));

  async function confirmOrder() {
    const total = cart.reduce((sum, p) => sum + p.price, 0);
    try {
      const res = await api.post('/orders', { items: cart, total });
      if (res.data !== undefined) {
        alert('thank you for the order');
        setCart([]);
        setModal(null);
        navigate('/');
      }
    } catch (error) {
      console.error('Error placing order, ' + error);
    }
  }

  return (
    <div className="home-page">
      <header><h1>you are welcome !!!</h1></header>

      <nav>
        <a href="#">menu</a>
        <a href="#">catalog</a>
        <a href="#">contacts</a>
      </nav>

      <div id="sort-options">
        <label>
          sort by:{' '}
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">name</option>
            <option value="category">category</option>
            <option value="price">price</option>
          </select>
        </label>
      </div>

      <section>
        <h2>sale!</h2>
        <div className="card-container">
          {sorted.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={addToCart}
              onDetails={(product) => setModal({ type: 'product', product })} />
          ))}
        </div>
      </section>

      <div id="cart">
        <button onClick={() => setModal({ type: 'cart' })}>go to cart ({cart.length})</button>
      </div>

      {modal && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content">
            <span className="close" onClick={() => setModal(null)}>&times;</span>
            <div className="product-details-container">
              {modal.type === 'product'
                ? <ProductModal product={modal.product} onAdd={addToCart} />
                : <CartModal cart={cart} onRemove={removeFromCart} onConfirm={confirmOrder} />}
            </div>
          </div>
        </div>
      )}

      <footer><p>your advertisment could be here! contact us for more... </p></footer>
    </div>
  );
}
