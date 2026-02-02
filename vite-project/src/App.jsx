import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./componets/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden overflow-y-auto">
        <Navbar />
        <div className="pt-20">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/movie/:id" element={<MovieDetail/>}/>
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
