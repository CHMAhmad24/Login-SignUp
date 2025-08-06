import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login_Signup from './Javascript/Login_Signup';
import DummyPage from './Pages/DummyPage';  // We'll create this soon

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login_Signup />} />
        <Route path="/dummy" element={<DummyPage />} />
      </Routes>
    </Router>
  );
}

export default App;
