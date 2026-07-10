import "../styles/Login.css";

function Login(){
    return (
        <div>
    <h1>Login</h1>

    <p>Employee ID</p>
    <input type="text" placeholder="Enter Employee ID" />

    <p>Password</p>
    <input type="password" placeholder="Enter Password" />

    <button>Login</button>
  </div>
);
}

export default Login;