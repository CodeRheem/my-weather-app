import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import WeatherApp from "./pages/WeatherApp";


function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
          <ProtectedRoute>
            <h1>Welcome to the Dashboard</h1>
            <WeatherApp />
          </ProtectedRoute>
        }
        />
      </Routes>
    </div>
  );
}

export default App;
