import { useEffect, useState } from 'react';
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';
import { db } from '../firebase/firebaseinit';
import { getProductImage, getFallbackImage } from '../data/productImages';

function AddItem() {
  const [products, setProducts] = useState([]);
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const fetchProducts = async () => {
    try {
      setError('');
      const snapshot = await getDocs(collection(db, 'pstock'));
      const list = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        item: docSnap.data().item,
        quantity: Number(docSnap.data().quantity)
      }));
      setProducts(list);
    } catch (err) {
      console.error('Load inventory error:', err);
      setError('Failed to load inventory.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const trimmedName = itemName.trim();
    const parsedQty = Number(quantity);

    if (!trimmedName) {
      return setError('Product name is required.');
    }
    if (!Number.isInteger(parsedQty) || parsedQty <= 0) {
      return setError('Quantity must be a positive whole number.');
    }

    try {
      setSubmitting(true);
      const docRef = await addDoc(collection(db, 'pstock'), {
        item: trimmedName,
        quantity: parsedQty
      });

      setProducts((prev) => [
        ...prev,
        { id: docRef.id, item: trimmedName, quantity: parsedQty }
      ]);
      setItemName('');
      setQuantity('');
      setMessage(`Added "${trimmedName}" to inventory.`);
    } catch (err) {
      console.error('Add product error:', err);
      setError('Failed to add product.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (productId, productName) => {
    setError('');
    setMessage('');
    setDeletingId(productId);

    try {
      await deleteDoc(doc(db, 'pstock', productId));
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setMessage(`Deleted "${productName}".`);
    } catch (err) {
      console.error('Delete product error:', err);
      setError('Failed to delete product.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="container">
      <h1>Admin Inventory Dashboard</h1>
      <p className="subtitle">Add new products or remove existing stock.</p>

      {error && <p className="error-message">{error}</p>}
      {message && <p className="success-message">{message}</p>}

      <form
        className="auth-form"
        onSubmit={handleAddProduct}
        style={{ maxWidth: '500px', marginBottom: '36px' }}
      >
        <label>Product Name</label>
        <input
          type="text"
          placeholder="e.g., Webcam"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />

        <label>Quantity</label>
        <input
          type="number"
          min="1"
          step="1"
          placeholder="e.g., 10"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Product'}
        </button>
      </form>

      <h2 className="section-title">Current Inventory</h2>

      {loading ? (
        <p>Loading inventory...</p>
      ) : products.length === 0 ? (
        <p>No products in inventory.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={getProductImage(product.item)}
                alt={product.item}
                className="product-thumb"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = getFallbackImage(product.item);
                }}
              />
              <h3>{product.item}</h3>
              <p>Quantity: {product.quantity}</p>
              <button
                className="remove-btn"
                style={{ width: '100%' }}
                disabled={deletingId === product.id}
                onClick={() => handleDeleteProduct(product.id, product.item)}
              >
                {deletingId === product.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default AddItem;