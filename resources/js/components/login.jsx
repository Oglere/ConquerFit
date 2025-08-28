import React, { useState } from 'react';

export default function Login({ onLogin, onSwitchToRegister }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userFound = users.find(user => user.email === email && user.password === password);

        if (userFound) {
            setError('');
            onLogin();
        } else {
            setError("Invalid credentials or account doesn't exist.");
        }
    };

    return (
        <div style={styles.container}>
            <form style={styles.form} onSubmit={handleSubmit}>
                <h2 style={styles.title}>Login</h2>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={styles.input}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={styles.input}
                />
                <button type="submit" style={styles.button}>Login</button>
                {error && <div style={styles.error}>{error}</div>}
                <p>
                    Don't have an account?{' '}
                    <button
                        className="link-button"
                        onClick={onSwitchToRegister}
                        type='button'
                        style={styles.link}
                    >
                        Register
                    </button>

                </p>
            </form>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'red',
    },
    form: {
        padding: 20,
        borderRadius: 10,
        background: '#fff',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        width: 300,
        display: 'flex',
        flexDirection: 'column',
    },
    title: {
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        marginBottom: 15,
        padding: 10,
        fontSize: 16,
    },
    button: {
        padding: 10,
        fontSize: 16,
        backgroundColor: '#28a745',
        color: '#fff',
        border: 'none',
        borderRadius: 5,
        cursor: 'pointer',
    },
    error: {
        color: 'red',
        marginTop: 10,
        textAlign: 'center',
    },
    link: {
        background: 'none',
        border: 'none',
        color: '#007bff',
        cursor: 'pointer',
        padding: 0,
        textDecoration: 'underline',
    }
};
