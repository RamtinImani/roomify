import { createContext, useContext, useReducer } from "react";

const authContext = createContext();

//! Reducer Initial States
const initialState = {
  user: null,
  isAuthenticated: false,
};

//! Fake User Data
const FAKE_USER = {
  userName: "Ramtin",
  userEmail: "testuser@gmail.com",
  userPassword: "test11228",
};

//! Reducer Function
function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload, isAuthenticated: true };
    case "LOGOUT":
      return { ...state, user: null, isAuthenticated: false };

    default:
      throw new Error("Unknown Action");
  }
}

function AuthProvider({ children }) {
  const [{ user, isAuthenticated }, dispatch] = useReducer(authReducer, initialState);

  //! Login User Action
  function loginUser(email, password) {
    if (email === FAKE_USER.userEmail && password === FAKE_USER.userPassword) {
      dispatch({ type: "LOGIN", payload: FAKE_USER });
    }
  }
  //! Logout User Action
  function logoutUser() {
    dispatch({ type: "LOGOUT" });
  }

  return (
    <authContext.Provider value={{ user, isAuthenticated, loginUser, logoutUser }}>
      {children}
    </authContext.Provider>
  );
}

export default AuthProvider;

export function useAuth() {
  return useContext(authContext);
}
