import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

const Auth = () => {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="auth-container">
      <button onClick={() => setIsRegister(false)}>Sign In</button>
      <button onClick={() => setIsRegister(true)}>Register</button>

      {isRegister ? <Register /> : <Login />}
    </div>
  );
};

export default Auth;
