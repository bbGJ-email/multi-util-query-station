import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import AreaCode from "@/pages/AreaCode";
import Express from "@/pages/Express";
import Tax from "@/pages/Tax";
import DateConverter from "@/pages/DateConverter";
import StrokeCount from "@/pages/StrokeCount";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/area-code" element={<AreaCode />} />
        <Route path="/express" element={<Express />} />
        <Route path="/tax" element={<Tax />} />
        <Route path="/date-converter" element={<DateConverter />} />
        <Route path="/stroke-count" element={<StrokeCount />} />
      </Routes>
    </Router>
  );
}
