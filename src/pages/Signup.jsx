function Signup() {
  return (
    <main className="container auth-container">
      <h1>Create Account</h1>
      <p className="subtitle">Join ShopEase today.</p>

      <form className="auth-form">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Create a password"
        />

        <button type="button">Sign Up</button>
      </form>
    </main>
  );
}

export default Signup;