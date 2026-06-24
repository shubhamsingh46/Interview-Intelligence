import React, { useState } from 'react'
import '../auth.form.scss'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Login = () => {
    const navigate = useNavigate()
    const {loading, handleLogin } = useAuth()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [remember, setRemember] = useState(true)

    const hadleSumbit = async (e) => {
        e.preventDefault()
        await handleLogin({ email, password })
        navigate('/')
    }

    if (loading) return <main><h1>Loading...</h1></main>

    return (
        <main className="auth-main">
            <div className="glass-card">
                <h1>Login</h1>
                <p className="subtitle">Welcome back please login to your account</p>

                <form onSubmit={hadleSumbit}>
                    <div className="input-group">
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="User Name"
                        />
                        <span className="input-icon">&#128100;</span>
                    </div>

                    <div className="input-group">
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                        />
                        <span
                            className="input-icon"
                            onClick={() => setShowPassword(p => !p)}
                        >
                            {showPassword ? '👁' : '🙈'}
                        </span>
                    </div>

                    <div className="remember-row">
                        <span
                            className={`custom-check ${remember ? 'checked' : ''}`}
                            onClick={() => setRemember(r => !r)}
                        />
                        <span>Remember me</span>
                    </div>

                    <button className="button primary-button" type="submit">Login</button>
                </form>

                <p className="signup-row">
                    Don't have an account? <Link to="/register">Signup</Link>
                </p>
            </div>
        </main>
    )
}

export default Login