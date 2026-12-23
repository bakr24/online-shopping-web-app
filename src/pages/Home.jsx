import { useEffect, useState } from 'react';
import { useBucket } from '../context/BucketContext';

import {
  collection,
  getDocs
} from 'firebase/firestore';

import { db } from '../firebase/firebaseinit';

function Home() {

  // Store products
  const [productInfo, setProductInfo] = useState([]);

  // Loading state
  const [loading, setLoading] = useState(true);

  const { addToBucket } = useBucket();
  // Error state
  const [error, setError] = useState('');

  // Fetch products from Firebase
  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const querySnapshot = await getDocs(
          collection(db, 'pstock')
        );

        const products = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          item: doc.data().item,
          quantity: Number(doc.data().quantity)
        }));

        setProductInfo(products);

      } catch (error) {

        console.error('Firebase Error:', error);

        setError('Unable to load products.');

      } finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, []);

  return (

    <main className="container">

      <h1>Welcome to ShopEase</h1>

      <p className="subtitle">
        Discover products and enjoy a simple shopping experience.
      </p>

      <h2 className="section-title">
        Our Products
      </h2>

      {loading && <p>Loading products...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && productInfo.length === 0 && (
        <p>No products available.</p>
      )}

      <div className="product-grid">

        {productInfo.map((item) => (

          <div className="product-card" key={item.id}>

            <h3>{item.item}</h3>

            <p>
              Available Quantity: {item.quantity}
            </p>

           <button
  disabled={item.quantity <= 0}
  className="buy-btn"
  onClick={() => addToBucket(item)}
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