import React, { useState } from "react";
import axios from "axios";

function App() {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const registerUser = async () => {
try {
const res = await axios.post("http://localhost:8081/api/auth/register", {
name: name,
email: email,
password: password
});


  alert(res.data);

} catch (err) {
  alert("Register failed");
  console.error(err);
}

};

const loginUser = async () => {
try {
const res = await axios.post("http://localhost:8081/api/auth/login", {
email: email,
password: password
});


  alert(res.data);

} catch (err) {
  alert("Login failed");
  console.error(err);
}


};

return (
<div style={{ textAlign: "center", marginTop: "100px" }}>


  <h2>Auth System</h2>

  <input
    placeholder="Name"
    onChange={(e) => setName(e.target.value)}
  />

  <br /><br />

  <input
    placeholder="Email"
    onChange={(e) => setEmail(e.target.value)}
  />

  <br /><br />

  <input
    type="password"
    placeholder="Password"
    onChange={(e) => setPassword(e.target.value)}
  />

  <br /><br />

  <button onClick={registerUser}>Register</button>

  <br /><br />

  <button onClick={loginUser}>Login</button>

</div>


);
}

export default App;


