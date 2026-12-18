
import React from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

// Shared application state
import { WellnessProvider } from "./context/Wellness";

// Layout component
import Layout from "./components/Layout";

// Application pages
import Dashboard from "./pages/Dashboard";
import Records from "./pages/Records";
import Settings from "./pages/Settings";

// Global stylesheet
import "./style.css";

// Routes using the reusable Records component
const recordRoutes = [
  "activities",
  "appointments",
  "progress",
  "mood",
];

// Fallback page for invalid URLs
function NotFound() {
  return (
    <section className="panel">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Return to dashboard</Link>
    </section>
  );
}

// Main application component
function App() {
  return (
    <BrowserRouter>
      <WellnessProvider>
        <Routes>
          <Route element={<Layout />}>
            {/* Dashboard */}
            <Route index element={<Dashboard />} />

            {/* Reusable wellness record pages */}
            {recordRoutes.map((kind) => (
              <Route
                key={kind}
                path={kind}
                element={
                  <Records key={kind} kind={kind} />
                }
              />
            ))}

            {/* User preferences */}
            <Route
              path="settings"
              element={<Settings />}
            />

            {/* Invalid route handling */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </WellnessProvider>
    </BrowserRouter>
  );
}

// Initialise the React application
createRoot(document.getElementById("root")).render(
  <App />
);
