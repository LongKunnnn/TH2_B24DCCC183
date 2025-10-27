import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import WeatherApp from "./components/WeatherApp";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import NewsApp from "./components/NewsApp";
import "./App.css";


const App: React.FC = () => {
  return (
    <Router>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <h1>🌐 React Exercise</h1>
        <nav>
          <Link to="/">Thời tiết</Link> |{" "}
          <Link to="/students">Danh sách sinh viên</Link> |{" "}
          <Link to="/news">Tin tức</Link>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<WeatherApp />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/news" element={<NewsApp />} />
      </Routes>
    </Router>
  );
};

export default App;
