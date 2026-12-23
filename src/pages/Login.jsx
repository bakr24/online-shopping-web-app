function Login() {
  return (
    <main className="container auth-container">
      <h1>Welcome Back</h1>
      <p className="subtitle">Login to your account.</p>

      <form className="auth-form">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
        />

        <button type="button">Login</button>
      </form>
    </main>
  );
}

export default Login;