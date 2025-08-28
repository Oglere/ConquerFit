import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

import Login from './components/Login';
import Register from './components/Register';
import Inventory from './components/Inventory';

function App() {
    const [page, setPage] = useState('login');

    const handleLogin = () => setPage('inventory');
    const handleRegister = () => setPage('inventory');

    return (
        <div className="app">
            {page === 'login' && (
                <>
                    <Login
                        onLogin={handleLogin}
                        onSwitchToRegister={() => setPage('register')}
                    />
                </>
            )}

            {page === 'register' && (
                <>
                    <Register
                        onRegister={handleRegister}
                        onSwitchToLogin={() => setPage('login')}
                    />
                </>
            )}

            {page === 'inventory' && <Inventory />}
        </div>
    );
}

const root = document.getElementById('root');
if (root) {
    ReactDOM.createRoot(root).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
