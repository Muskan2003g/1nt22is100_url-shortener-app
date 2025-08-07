
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import Stats from "./routes/Stats";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
