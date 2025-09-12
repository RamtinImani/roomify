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
      <div className="form-login">
        <h2 className="form-login__title">Login</h2>
        <form autoComplete="on" onSubmit={handleLoginUser}>
          <div className="form-control">
            <label htmlFor="email" className="form-control__label">
              Email:
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control__input"
              type="text"
              name="email"
              id="email"
            />
          </div>
          <div className="form-control">
            <label htmlFor="password" className="form-control__label">
              Password:
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control__input"
              type="password"
              name="password"
              id="password"
            />
          </div>
          <div>
            <button type="submit" className="btn btn--primary">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
