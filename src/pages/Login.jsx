import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostrar, setMostrar] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMostrar(true)
  };


  return (
    <div>
      <h1>Login</h1>
      <p> ingresa sus datos</p>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Correo electronico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Ingresar</button>
      </form>
      <div hidden={mostrar == true ? false : true}>
      <p>El email es {email}</p>
      <p>La contraseña es {password}</p>
      </div>
    </div>
  );
}

export default Login;
