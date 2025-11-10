import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
const [isLoggedIn, setIsLoggedIn] = useState(false);

const checkAuth = async () => {
try {
await axios.get("http://localhost:3000/auth/profile", { withCredentials: true });
setIsLoggedIn(true);
} catch {
setIsLoggedIn(false);
}
};

useEffect(() => {
checkAuth();
}, []);

return (
<AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, checkAuth }}>
{children}
</AuthContext.Provider>
);
};