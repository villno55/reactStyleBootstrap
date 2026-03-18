function UsersTable() {
    const Usuarios = [
        {id: 1,
        nombre: "pacho",
        correo: "cooooko@gmail.com"},
        {id: 2,
        nombre: "loco",
        correo: "prttta@gmail.com"},
        {id: 3,
        nombre: "villno55",
        correo: "suita@gmail.com"},
    ]
  return (
    <div>
      <h1>Tabla de usuarios</h1>
        
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
          </tr>
        </thead>
        <tbody>
      { Usuarios.map((e)=> (
        <tr key={e.id}>
            <td>{e.id}</td>
            <td>{e.nombre}</td>
            <td>{e.correo}</td>
          </tr>
      ))
          
        }
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
