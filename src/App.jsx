import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Projects from './pages/Projects';
import Shenanigans from './pages/Shenanigans';
import ProjectSpecs from './pages/ProjectSpecs'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/shenanigans" element={<Shenanigans />} />
        <Route
          path="/projects/:id"
          element={<ProjectSpecs />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;