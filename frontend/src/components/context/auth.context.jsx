import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getAccountAPI } from "../../util/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAccount = async () => {
      const token = localStorage.getItem("access_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await getAccountAPI();
        setAuth({
          isAuthenticated: true,
          user: res?.DT?.user || null
        });
      } catch (error) {
        localStorage.removeItem("access_token");
        setAuth({
          isAuthenticated: false,
          user: null
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAccount();
  }, []);

  const login = ({ access_token, user }) => {
    localStorage.setItem("access_token", access_token);
    setAuth({
      isAuthenticated: true,
      user
    });
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setAuth({
      isAuthenticated: false,
      user: null
    });
  };

  const value = useMemo(
    () => ({
      auth,
      loading,
      login,
      logout
    }),
    [auth, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
