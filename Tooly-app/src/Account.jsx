import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

function Account() {
  const { user, isLoading, setUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user && isLoading === false) {
      navigate("/login");
    }
  }, [user, isLoading]);

  if (isLoading || !user) {
    return null;
  }

  async function logoutHandler() {
    const response = await fetch("http://localhost:3001/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    }).then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        return null;
      }
    });
    setUser(null);
  }

  return (
    <>
      <div>
        <p>{user.name}</p>
        <p>{user.mobile_number}</p>
        <p>{user.email}</p>
        <button type="button" onClick={logoutHandler}>
          logout
        </button>
      </div>
    </>
  );
}
export default Account;
