import React, { useState } from 'react';

export default function Register({ onRegister, onSwitchToLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userExists = users.find(user => user.email === email);

        if (userExists) {
            setError("Account already exists.");
        } else if (email && password) {
            users.push({ email, password });
            localStorage.setItem('users', JSON.stringify(users));
            setError('');
            onRegister(); // navigate to login or inventory
        } else {
            setError("Please enter all fields.");
        }
    };

    return (
        <div style={styles.container}>
            <form style={styles.form} onSubmit={handleSubmit}>
                <h2 style={styles.title}>Register</h2>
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
                <button type="submit" style={styles.button}>Register</button>
                {error && <div style={styles.error}>{error}</div>}
                <p style={styles.switch}>
                    Already have an account?{' '}
                    <button
                        type="button"
                        onClick={onSwitchToLogin}
                        style={styles.link}
                    >
                        Login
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
        background: '#e3f2fd',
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
        backgroundColor: '#007bff',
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
    switch: {
        textAlign: 'center',
        marginTop: 10,
    },
    link: {
        background: 'none',
        border: 'none',
        color: '#007bff',
        cursor: 'pointer',
        textDecoration: 'underline',
        fontSize: '1rem',
        padding: 0,
    },
};
