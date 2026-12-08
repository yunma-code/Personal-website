import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './components/home/home';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
