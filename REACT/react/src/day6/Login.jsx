
const Login = () => {
  return (
    <div>
      <h2>Login</h2>

        <div>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" placeholder="Enter email" />
        </div>
        <div>
            <label htmlFor="password">Password:</label>
            <input type="password" id="password" name="password" placeholder="Enter password" />
        </div>
        <button type="submit">Login</button>

    </div>
  );
};

export default Login;