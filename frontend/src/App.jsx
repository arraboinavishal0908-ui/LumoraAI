import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Reading from "./pages/Reading";
import Logic from "./pages/Logic";
import Numeracy from "./pages/Numeracy";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public Routes */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />


        {/* Protected Dashboard */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />


        {/* Protected Reading */}

        <Route
          path="/reading"
          element={
            <ProtectedRoute>
              <Reading />
            </ProtectedRoute>
          }
        />


        {/* Temporary Learning Pages */}

        <Route
          path="/logic"
          element={
            <ProtectedRoute>
              <Logic/>
            </ProtectedRoute>
          }
        />

        <Route
          path="/numeracy"
          element={
            <ProtectedRoute>
              <Numeracy/>
            </ProtectedRoute>
          }
        />

        <Route
          path="/critical-thinking"
          element={
            <ProtectedRoute>
              <LearningPlaceholder title="Critical Thinking" />
            </ProtectedRoute>
          }
        />


        {/* Fallback */}

        <Route
          path="*"
          element={<Home />}
        />

      </Routes>

    </BrowserRouter>
  );
}


/* --------------------------------
   Temporary Learning Page
-------------------------------- */

function LearningPlaceholder({ title }) {
  return (
    <main
      style={{
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1>{title}</h1>

      <p>
        This learning module is coming next.
      </p>

    </main>
  );
}


export default App;