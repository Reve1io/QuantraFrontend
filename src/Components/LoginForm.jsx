//import useLogin from "../hooks/useLogin.jsx";
import { useState } from "react";
import CircularProgress from '@mui/material/CircularProgress';
import { useAuth } from '/src/hooks/useAuth.jsx';

export default function LoginForm() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        async function loginUser() {
            setLoading(true);
            try {
                const response = await fetch('https://quantra-back.duckdns.org/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({email, password})
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || "Ошибка входа");
                }

                const result = await response.json();
                console.log(result);
                setLoading(false);
                login(result.user, result.token);
            } catch (error) {
                console.error(error.message);
                setError(error.message);
                setLoading(false);
            }
        }
        loginUser();

    };

    return (
        <>
            { (loading === true) ? <CircularProgress /> : (
                <form onSubmit={handleSubmit} style={{ maxWidth: 300, margin: "40px auto" }}>
                    <h2>Вход</h2>

                    <input
                        type="email"
                        placeholder="Почта"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ display: "block", width: "100%", marginBottom: 10 }}
                    />

                    <input
                        type="password"
                        placeholder="Пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ display: "block", width: "100%", marginBottom: 10 }}
                    />

                    <button type="submit" style={{ width: "100%" }}>
                        Войти
                    </button>

                    {error && <p style={{ color: "red" }}>{error}</p>}
                </form>
            )}
        </>
    )
}