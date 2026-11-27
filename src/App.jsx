import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_BASE_URL, FRONTEND_URL } from "./api";
import { verifySession } from "./features/auth/authSlice";
function App() {
  const dispatch = useDispatch();
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    dispatch(verifySession());
  }, [dispatch]);

  useEffect(() => {
    if (authStatus === "failed") {
      window.location.href = `${FRONTEND_URL}/login`;
    }
  }, [authStatus]);

  if (authStatus !== "succeeded") return <h3>Loading...</h3>;

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
