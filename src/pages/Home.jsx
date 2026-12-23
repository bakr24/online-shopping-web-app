import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { useBucket } from '../context/BucketContext';
import { db } from '../firebase/firebaseinit';
import { getProductImage, getFallbackImage } from '../data/productImages';

function Home() {
  const [productInfo, setProductInfo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const bucketContext = useBucket();
  const addToBucket = bucketContext?.addToBucket;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'pstock'));
        const products = querySnapshot.docs.map((docSnap) => {
          const data = docSnap.data() || {};
          const qty = Number(data.quantity);
          return {
            id: docSnap.id,
            item: data.item ?? 'Unnamed Item',
            quantity: Number.isFinite(qty) ? qty : 0
          };
        });
        setProductInfo(products);
      } catch (err) {
        console.error('Firebase Error:', err);
        setError('Unable to load products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAdd = (product) => {
    if (typeof addToBucket !== 'function') {
      setError('Bucket context is not connected.');
      return;
    }

    addToBucket({
      id: product.id,
      item: product.item,
      stock: product.quantity,
      quantity: 1
    });
    setFeedback(`Added ${product.item} to your bucket.`);
  };

  return (
    <main className="container">
      <h1>Welcome to ShopEase</h1>
      <p className="subtitle">
        Discover products and enjoy a simple shopping experience.
      </p>

      <h2 className="section-title">Our Products</h2>

      {loading && <p>Loading products...</p>}
      {error && <p className="error-message">{error}</p>}
      {feedback && <p className="success-message">{feedback}</p>}

      {!loading && !error && productInfo.length === 0 && (
        <p>No products available.</p>
      )}

      <div className="product-grid">
        {productInfo.map((item) => (
          <div className="product-card" key={item.id}>
            <img
              src={getProductImage(item.item)}
              alt={item.item}
              className="product-thumb"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = getFallbackImage(item.item);
              }}
            />
            <h3>{item.item}</h3>
            <p>Available Quantity: {item.quantity}</p>
            <button
              disabled={item.quantity <= 0}
              className="buy-btn"
              onClick={() => handleAdd(item)}
            >
              {item.quantity <= 0 ? 'Out of Stock' : 'Add to Bucket'}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Home;