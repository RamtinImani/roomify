import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthProvider";
import { useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("testuser@gmail.com");
  const [password, setPassword] = useState("test11228");
  const { loginUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  //! Login user handler
  const handleLoginUser = (event) => {
    event.preventDefault();
    if (!email || !password) return;
    if (email && password) loginUser(email, password);
  };

  //! Navigate authenticated user
  useEffect(() => {
    if (isAuthenticated) navigate("/", { replace: true });
  }, [isAuthenticated, navigate]);

  return (
    <div>
      <div className="loginContainer">
        <h2>Login</h2>
        <form onSubmit={handleLoginUser} className="form">
          <div className="formControl">
            <label htmlFor="email">Email:</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="text"
              name="email"
              id="email"
            />
          </div>
          <div className="formControl">
            <label htmlFor="password">Password:</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              name="password"
              id="password"
            />
          </div>
          <div className="buttons">
            <button type="submit" className="btn btn--primary">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
