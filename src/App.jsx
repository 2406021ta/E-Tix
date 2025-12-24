import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./components/public/Home";
import Beranda from "./components/public/Beranda";
import Login from "./components/auth/Login";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/beranda" element={<Beranda />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
