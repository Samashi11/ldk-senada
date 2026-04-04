import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Activities from "./pages/Activities";

function App() {
  return (
    <Routes>
      {/* Halaman Utama */}
      <Route path="/ldk-senada/" element={<Home />} />

      {/* Halaman Aktivitas */}
      <Route path="/ldk-senada/aktivitas" element={<Activities />} />

      {/* Kamu bisa tambah rute lain nanti seperti /about atau /articles */}
    </Routes>
  );
}

export default App;
