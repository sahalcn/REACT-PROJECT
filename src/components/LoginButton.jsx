// import React, { useContext } from "react";
// import { AuthContext } from "./AuthContext";

const LoginButton = () => {
  const { isLoggedIn, toggleLogin } = useContext(AuthContext);

  return (
    <button onClick={toggleLogin}>
      {isLoggedIn ? "Logout" : "Login"}
    </button>
  );
};

export default LoginButton;
