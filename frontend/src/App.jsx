import { Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import Create from "./routes/Create";
import Completed from "./routes/Completed";
import Header from "./components/Header";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/completed" element={<Completed />} />
      </Routes>
    </div>
  );
}
