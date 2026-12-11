import { useEffect, createContext, useState, useContext } from "react";
const AuthContext = createContext();

function useAuth() {
  return useContext(AuthContext);
}
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setLoading] = useState(true);
  /*isLoading is a state used to ensure that if anything were to happen during the fetch process which calls for a refresh, the states do not go out of sync. two ways user === null, one is if the user is logged out, second is if there is a timing issue, since the component is rendered as soon as the site is loaded, and when that happens user is null, to prevent user being null forever, we introduced a waiting state it stops Account's redirect from firing based on a null that might 
  still just be "haven't heard back yet," not "confirmed empty."*/
  useEffect(() => {
    fetch("http://localhost:3001/me", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    })
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          return null;
        }
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <AuthContext.Provider value={{ user, setUser, isLoading, setLoading }}>
        {children}
      </AuthContext.Provider>
    </>
  );
}

export default AuthProvider;
export { useAuth };
