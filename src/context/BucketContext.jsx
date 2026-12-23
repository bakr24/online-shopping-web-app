
import { createContext, useContext, useEffect, useState } from 'react';

const BucketContext = createContext();

export function BucketProvider({ children }) {

  const [bucket, setBucket] = useState(() => {
    const savedBucket = localStorage.getItem('shopease-bucket');

    return savedBucket ? JSON.parse(savedBucket) : [];
  });

  useEffect(() => {
    localStorage.setItem('shopease-bucket', JSON.stringify(bucket));
  }, [bucket]);

  const addToBucket = (product) => {

  console.log('Adding product:', product);

  setBucket((previousBucket) => {

    console.log('Previous bucket:', previousBucket);

    const existingProduct = previousBucket.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      if (existingProduct.quantity >= existingProduct.stock) {
        return previousBucket;
      }

      return previousBucket.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    }

    if (Number(product.quantity) <= 0) {
      return previousBucket;
    }

    return [
      ...previousBucket,
      {
        id: product.id,
        item: product.item,
        stock: Number(product.quantity),
        quantity: 1
      }
    ];

  });

};

  const increaseQuantity = (productId) => {
    setBucket((previousBucket) =>
      previousBucket.map((item) =>
        item.id === productId && item.quantity < item.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (productId) => {
    setBucket((previousBucket) =>
      previousBucket
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromBucket = (productId) => {
    setBucket((previousBucket) =>
      previousBucket.filter((item) => item.id !== productId)
    );
  };

  const clearBucket = () => {
    setBucket([]);
  };

  const bucketCount = bucket.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BucketContext.Provider
      value={{
        bucket,
        bucketCount,
        addToBucket,
        increaseQuantity,
        decreaseQuantity,
        removeFromBucket,
        clearBucket
      }}
    >
      {children}
    </BucketContext.Provider>
  );

}

export function useBucket() {
  return useContext(BucketContext);
}
