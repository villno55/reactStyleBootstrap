import { useState } from "react";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mostrar, setMostrar] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMostrar(true);
  };

  return (
    <div>
      <h1>Registro</h1>
      <p>Por favor ingrese sus datos para loguearlo</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
        <p>Su nombre es {name}</p>
        <p>El email es {email}</p>
        <p>La contraseña es {password}</p>
      </div>
    </div>
  );
}

export default Register;
