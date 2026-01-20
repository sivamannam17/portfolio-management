const Login = () => {
  const submit = async () => {
    await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "test@gmail.com",
        password: "1234"
      })
    });
  };

  return <button onClick={submit}>Login</button>;
};

export default Login;
