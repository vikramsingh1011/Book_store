// import React, { createContext, useState, useContext } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const initialAuthUser = localStorage.getItem("users");
//   const [AuthUser, setAuthUser] = useState(
//     initialAuthUser ? JSON.parse(initialAuthUser) : undefined
//   );

//   return (
//     <AuthContext.Provider value={[AuthUser, setAuthUser]}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // custom hook
// export const useAuth = () => useContext(AuthContext);



// import React, { createContext, useState, useContext } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const initialAuthUser = localStorage.getItem("users");
//   const [authUser, setAuthUser] = useState(
//     initialAuthUser ? JSON.parse(initialAuthUser) : null
//   );

//   return (
//     <AuthContext.Provider value={[authUser, setAuthUser]}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // custom hook
// export const useAuth = () => useContext(AuthContext);













//final


import React, { createContext, useState, useContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const initialAuthUser = localStorage.getItem("users");
  const [authUser, setAuthUser] = useState(
    initialAuthUser ? JSON.parse(initialAuthUser) : null
  );

  return (
    <AuthContext.Provider value={[authUser, setAuthUser]}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => useContext(AuthContext);
