// import React, { useContext } from "react";
// import { AuthContext } from "./AuthContext";

const LoginStatus = () => {
  const { isLoggedIn } = useContext(AuthContext);

  return (
    <h2>
      {isLoggedIn ? "Welcome User" : "Please Login"}
    </h2>
  );
};

export default LoginStatus;
