import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import WithdrawalsPage from "./pages/WithdrawalsPage";
import AdminCorrespondentsPage from "./pages/AdminCorrespondentsPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<WithdrawalsPage />} />
        <Route
          path="/admin/correspondents"
          element={<AdminCorrespondentsPage />}
        />
        {/* <Route path="/admin/transactions" element={<AdminTransactionsPage />} /> //! Falta hacer esta page */}
      </Routes>
    </Router>
  );
}

export default App;
