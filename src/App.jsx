import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RolePopup from './components/RolePopup';
import SoftwareDeveloper from './pages/SoftwareDeveloper';
import SolutionArchitect from './pages/SolutionArchitect';
import TeamBuilder from './pages/TeamBuilder';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RolePopup />} />
        <Route path="/developer" element={<SoftwareDeveloper />} />
        <Route path="/architect" element={<SolutionArchitect />} />
        <Route path="/teambuilder" element={<TeamBuilder />} />
      </Routes>
    </Router>
  );
}

export default App;