import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { DashboardPage } from './pages/DashboardPage';
import { TributesPage } from './pages/TributesPage';
import { DistrictsPage } from './pages/DistrictsPage';
//import { CapitolPage } from './pages/CapitolPage';
//import { GamesPage } from './pages/GamesPage';

export function App() {
    return (
        <BrowserRouter>
        <Navbar />

        <main id="main-content" className="hud-container">
            <Routes>
            <Route path="*" element={<Navigate to="/" replace />} />
            <Route path="/" element={<DashboardPage/>} />
            <Route path="/tributos" element={<TributesPage />} />
            <Route path="/distritos" element={<DistrictsPage />} />
            </Routes>
        </main>
        </BrowserRouter>
    );
}

export default App;