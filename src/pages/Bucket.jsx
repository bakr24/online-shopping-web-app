
import { useBucket } from '../context/BucketContext';

function Bucket() {

  const {
    bucket,
    bucketCount,
    increaseQuantity,
    decreaseQuantity,
    removeFromBucket,
    clearBucket
  } = useBucket();

  return (
    <main className="container">

      <h1>My Shopping Bucket</h1>

      <p className="subtitle">
        Total Items: {bucketCount}
      </p>

      {bucket.length === 0 ? (

        <div className="empty-state">
          <h2>Your bucket is empty</h2>
          <p>Start shopping to add products to your bucket.</p>
        </div>

      ) : (

        <>
          <div className="bucket-list">

            {bucket.map((product) => (

              <div className="bucket-card" key={product.id}>

                <div>
                  <h3>{product.item}</h3>

                  <p>Available Stock: {product.stock}</p>

                  <p>Selected Quantity: {product.quantity}</p>
                </div>

                <div className="quantity-controls">

                  <button onClick={() => decreaseQuantity(product.id)}>
                    -
                  </button>

                  <span>{product.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(product.id)}
                    disabled={product.quantity >= product.stock}
                  >
                    +
                  </button>

                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromBucket(product.id)}
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

          <button className="clear-btn" onClick={clearBucket}>
            Clear Bucket
          </button>
        </>

      )}

    </main>
  );
}

export default Bucket;
