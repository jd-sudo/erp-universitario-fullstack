import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function Register() {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' })
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            // Enviamos los datos al nuevo endpoint que creamos en Django
            await axios.post('http://127.0.0.1:8000/api/register/', formData)
            alert("✅ ¡Usuario creado con éxito! Ahora inicia sesión.")
            navigate('/login') // Redirigir al login
        } catch (error) {
            alert("❌ Error al registrar. Quizás el usuario ya existe.")
        }
    }

    // REUSAMOS LOS MISMOS ESTILOS PARA MANTENER LA IDENTIDAD VISUAL
    const styles = {
        container: {
            height: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
            width: '100%', padding: '12px', background: '#764ba2', // Color un poco diferente (Morado)
            color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={{ color: '#333', marginBottom: '10px' }}>Crear Cuenta 🚀</h2>
                <p style={{ color: '#666', marginBottom: '30px' }}>Únete al ERP Universitario</p>

                <form onSubmit={handleSubmit}>
                    <input
                        style={styles.input} placeholder="Usuario" required
                        value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })}
                    />
                    <input
                        style={styles.input} type="email" placeholder="Correo Electrónico" required
                        value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                    <input
                        style={styles.input} type="password" placeholder="Contraseña" required
                        value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })}
                    />
                    <button type="submit" style={styles.button}>Registrarse</button>
                </form>

                <Link to="/login" style={{ ...styles.link, display: 'block', marginTop: '15px', color: '#667eea', textDecoration: 'none' }}>
                    ¿Ya tienes cuenta? <b>Inicia Sesión</b>
                </Link>
            </div>
        </div>
    )
}

export default Register