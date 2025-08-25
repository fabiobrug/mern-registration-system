import { useState, useEffect, useRef } from "react";
import "./style.scss";
import api from '../../services/api'


function Home() {
  const [users, setUsers] = useState([]);

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()


  async function getUsers() {
    const response = await api.get('/users', {
      headers: { "Cache-Control": "no-cache" } 
    });
    setUsers(response.data)
  }

  async function createUser() {
    await api.post('/users', {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
  }



  useEffect(() => {
    getUsers()
  },[])
  
  return (
    <div className="container">
      <form>
      <h1>Login</h1>
      <input placeholder="Name" name="name" type="text" ref={inputName} />
      <input placeholder="Age" name="age" type="number" ref={inputAge} />
      <input placeholder="Email" name="email" type="email" ref={inputEmail} />
      <button type="button" onClick={createUser}>Sign in</button>
      </form>
    </div>
  );
}

export default Home;
