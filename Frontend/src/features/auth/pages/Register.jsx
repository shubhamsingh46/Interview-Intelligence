import React, { useState } from 'react'
import '../auth.form.scss'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Register = () => {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    const { loading, handleRegister } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleRegister({ username, email, password })
        navigate("/")
    }

    if (loading) return <main><h1>Loading.......</h1></main>

    return (
        <main className="auth-main">
            <div className="glass-card">
                <h1>Register</h1>
                <p className="subtitle">Create your account to get started</p>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input
                            onChange={(e) => setUsername(e.target.value)}
                            type="text"
                            id="username"
                            name="username"
                            placeholder="User Name"
                        />
                        <span className="input-icon">&#128100;</span>
                    </div>

                    <div className="input-group">
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Email Address"
                        />
                        <span className="input-icon">&#9993;</span>
                    </div>

                    <div className="input-group">
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            placeholder="Password"
                        />
                        <span
                            className="input-icon"
                            onClick={() => setShowPassword(p => !p)}
                        >
                            {showPassword ? '👁' : '🙈'}
                        </span>
                    </div>

                    <button className="button primary-button" type="submit">Register</button>
                </form>

                <p className="signup-row">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </main>
    )
}

export default Register