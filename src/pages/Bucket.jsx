function Bucket() {
  return (
    <main className="container">
      <h1>My Shopping Bucket</h1>
      <p className="subtitle">
        All your purchased products will appear here.
      </p>

      <div className="empty-state">
        <h2>Your bucket is empty</h2>
        <p>Start shopping to add products to your bucket.</p>
      </div>
    </main>
  );
}

export default Bucket;