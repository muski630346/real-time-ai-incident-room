import {
  Routes,
  Route
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import IncidentDetails from "./pages/IncidentDetails";

function App() {

  return (
    <Routes>

      <Route
        path="/"
        element={<Dashboard />}
      />

      <Route
        path="/incident/:id"
        element={<IncidentDetails />}
      />

    </Routes>
  );

}

export default App;