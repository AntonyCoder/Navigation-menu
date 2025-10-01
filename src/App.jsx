import './App.css';
import { Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage.jsx';
import TimeAttackPage from './components/TimeAttackPage';
import ForzaPage from './components/ForzaPage';
import DriftPage from './components/DriftPage';
import Menu from './components/Menu';

function App() {

    return (
        <div>
            <Menu />
            <div className="page">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/drift" element={<DriftPage />} />
                    <Route path="/timeattack" element={<TimeAttackPage />} />
                    <Route path="/forza" element={<ForzaPage />} />
                </Routes>
            </div>
        </div>

    )
}

export default App;