import { createContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const [isLogged, setIsLogged] = useState(
    localStorage.getItem("isLogged") === "true",
  );

  const login = (userData) => {
  localStorage.setItem("user", JSON.stringify(userData));
  localStorage.setItem("isLogged", "true");

  setUser(userData);
  setIsLogged(true);
};

const logout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("isLogged");
  localStorage.removeItem("reservas");
  localStorage.removeItem("expiresAt");

  setUser(null);
  setIsLogged(false);
};
  return (
    <AuthContext.Provider
      value={{
        user,
        isLogged,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
