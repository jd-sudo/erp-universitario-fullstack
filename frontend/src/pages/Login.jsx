import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/token/', { username, password })
            localStorage.setItem('access_token', response.data.access)
            axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.access}`
            navigate('/dashboard')
        } catch (error) {
            alert("❌ Credenciales incorrectas")
        }
    }

    // ESTILOS (CSS IN JS)
    const styles = {
        container: {
            height: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', // Fondo Morado/Azul Moderno
            display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif'
        },
        card: {
            background: 'rgba(255, 255, 255, 0.95)',
            padding: '40px', borderRadius: '15px', width: '350px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)', textAlign: 'center'
        },
        input: {
            width: '100%', padding: '12px', marginBottom: '15px',
            borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px', boxSizing: 'border-box'
        },
        button: {
            width: '100%', padding: '12px', background: '#667eea', color: 'white',
            border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer',
            transition: 'background 0.3s'
        },
        link: {
            display: 'block', marginTop: '15px', color: '#764ba2', textDecoration: 'none', fontSize: '14px'
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={{ color: '#333', marginBottom: '10px' }}>Bienvenido de nuevo 👋</h2>
                <p style={{ color: '#666', marginBottom: '30px' }}>Ingresa a tu ERP Universitario</p>

                <form onSubmit={handleSubmit}>
                    <input style={styles.input} placeholder="Usuario" value={username} onChange={e => setUsername(e.target.value)} />
                    <input style={styles.input} type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} />
                    <button type="submit" style={styles.button}>Iniciar Sesión</button>
                </form>

                <Link to="/register" style={styles.link}>¿No tienes cuenta? <b>Regístrate aquí</b></Link>
            </div>
        </div>
    )
}

export default Login