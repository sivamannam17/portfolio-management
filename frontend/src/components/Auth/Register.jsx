const Register = () => {
  const submit = async () => {
    await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "User",
        email: "test@gmail.com",
        password: "1234"
      })
    });
  };

  return <button onClick={submit}>Register</button>;
};

export default Register;
