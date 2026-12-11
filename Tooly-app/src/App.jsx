import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Bags from "./Bags.jsx";
import Home from "./Home.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import AuthProvider from "./AuthProvider.jsx";
import Account from "./Account.jsx";
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Home />}></Route>
          <Route path="/category/:categoryName" element={<Home />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/account" element={<Account />}></Route>
          <Route path="/cart" element={<Home />}></Route>
          <Route path="/about" element={<Home />}></Route>
          <Route path="/contact" element={<Home />}></Route>
          <Route path="/shop/:category" element={<Home />}></Route>
          <Route path="/product/:id" element={<Home />}></Route>
        </Routes>
        <Footer />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
