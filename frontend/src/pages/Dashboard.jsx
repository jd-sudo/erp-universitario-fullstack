import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
    const [products, setProducts] = useState([])
    const navigate = useNavigate()

    // ESTADOS DEL FORMULARIO
    const [form, setForm] = useState({ name: '', price: '', stock: 0 })
    const [isEditing, setIsEditing] = useState(false) // ¿Estamos editando?
    const [editId, setEditId] = useState(null) // ¿Qué ID estamos editando?

    // ESTADO PARA KARDEX (Movimientos)
    const [kardex, setKardex] = useState({ movement_type: 'IN', quantity: 1, comment: '' })
    const [selectedProduct, setSelectedProduct] = useState('')

    // 1. SEGURIDAD Y CARGA INICIAL
    useEffect(() => {
        const token = localStorage.getItem('access_token')
        if (!token) {
            navigate('/login')
        } else {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
            fetchProducts()
        }
    }, [])

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://127.0.0.1:8000/api/products/')
            setProducts(res.data)
        } catch (error) { console.error(error) }
    }

    // 2. FUNCIÓN ELIMINAR (DELETE) 🗑️
    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de borrar este producto? Se borrará su historial.")) {
            try {
                await axios.delete(`http://127.0.0.1:8000/api/products/${id}/`)
                alert("🗑️ Producto eliminado")
                fetchProducts() // Refrescar lista
            } catch (error) {
                alert("Error al eliminar")
            }
        }
    }

    // 3. PREPARAR EDICIÓN (Subir datos al formulario) ✏️
    const handleEdit = (product) => {
        setForm({ name: product.name, price: product.price, stock: product.stock }) // Llenar inputs
        setIsEditing(true) // Cambiar modo
        setEditId(product.id) // Guardar ID
    }

    // 4. GUARDAR (Crear O Editar) 💾
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (isEditing) {
                // MODO EDICIÓN (PUT)
                await axios.put(`http://127.0.0.1:8000/api/products/${editId}/`, form)
                alert("✅ Producto Actualizado")
                setIsEditing(false)
                setEditId(null)
            } else {
                // MODO CREACIÓN (POST)
                await axios.post('http://127.0.0.1:8000/api/products/', form)
                alert("✨ Producto Creado")
            }
            setForm({ name: '', price: '', stock: 0 }) // Limpiar
            fetchProducts()
        } catch (error) {
            alert("Error al guardar. Revisa los datos.")
        }
    }

    // 5. PROCESAR KARDEX (Movimientos)
    const handleKardex = async (e) => {
        e.preventDefault()
        try {
            await axios.post('http://127.0.0.1:8000/api/movements/', {
                product: selectedProduct,
                ...kardex
            })
            alert("📦 Movimiento registrado")
            setKardex({ movement_type: 'IN', quantity: 1, comment: '' })
            fetchProducts()
        } catch (error) { alert("Error en movimiento (¿Stock insuficiente?)") }
    }

    const handleLogout = () => {
        localStorage.removeItem('access_token')
        navigate('/login')
    }

    // --- ESTILOS SIMPLES ---
    const btnStyle = { padding: '8px 12px', border: 'none', borderRadius: '5px', cursor: 'pointer', color: 'white', fontWeight: 'bold' }

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', background: '#f4f4f9', minHeight: '100vh' }}>

            {/* HEADER */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1 style={{ color: '#2c3e50' }}>🏭 Panel de Control ERP</h1>
                <button onClick={handleLogout} style={{ ...btnStyle, background: '#e74c3c' }}>Cerrar Sesión 🚪</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

                {/* FORMULARIO DE PRODUCTOS (CRUD) */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ color: isEditing ? '#f39c12' : '#3498db' }}>
                        {isEditing ? '✏️ Editando Producto' : '✨ Nuevo Producto'}
                    </h3>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <input placeholder="Nombre" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required style={{ padding: '10px' }} />
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input type="number" placeholder="Precio" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required style={{ padding: '10px', flex: 1 }} />
                            <input type="number" placeholder="Stock Inicial" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} disabled={isEditing} style={{ padding: '10px', flex: 1, background: isEditing ? '#eee' : 'white' }} title="El stock se edita por Kardex" />
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button type="submit" style={{ ...btnStyle, background: isEditing ? '#f39c12' : '#3498db', flex: 1 }}>
                                {isEditing ? 'Actualizar Producto' : 'Guardar Producto'}
                            </button>
                            {isEditing && (
                                <button type="button" onClick={() => { setIsEditing(false); setForm({ name: '', price: '', stock: 0 }) }} style={{ ...btnStyle, background: '#95a5a6' }}>
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* FORMULARIO DE KARDEX */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderLeft: '5px solid #27ae60' }}>
                    <h3 style={{ color: '#27ae60' }}>📦 Registrar Movimiento</h3>
                    <form onSubmit={handleKardex} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <select value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)} required style={{ padding: '10px' }}>
                            <option value="">Selecciona un producto...</option>
                            {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <select value={kardex.movement_type} onChange={e => setKardex({ ...kardex, movement_type: e.target.value })} style={{ padding: '10px', flex: 1 }}>
                                <option value="IN">📥 ENTRADA</option>
                                <option value="OUT">📤 SALIDA</option>
                            </select>
                            <input type="number" placeholder="Cant." value={kardex.quantity} onChange={e => setKardex({ ...kardex, quantity: e.target.value })} required style={{ padding: '10px', width: '80px' }} />
                        </div>
                        <button type="submit" style={{ ...btnStyle, background: '#27ae60' }}>Procesar</button>
                    </form>
                </div>
            </div>

            {/* TABLA DE LISTADO */}
            <h3 style={{ marginTop: '30px', borderBottom: '2px solid #ddd' }}>📊 Inventario Actual</h3>
            <div style={{ display: 'grid', gap: '10px', marginTop: '20px' }}>
                {products.map(p => (
                    <div key={p.id} style={{ background: 'white', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #eee' }}>
                        <div>
                            <strong style={{ fontSize: '1.1em' }}>{p.name}</strong>
                            <div style={{ color: '#7f8c8d', fontSize: '0.9em' }}>Precio: ${p.price}</div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <span style={{ fontWeight: 'bold', color: p.stock < 5 ? '#e74c3c' : '#2c3e50' }}>
                                Stock: {p.stock}
                            </span>

                            <div style={{ display: 'flex', gap: '5px' }}>
                                <button onClick={() => handleEdit(p)} style={{ ...btnStyle, background: '#f1c40f', color: 'black' }}>✏️</button>
                                <button onClick={() => handleDelete(p.id)} style={{ ...btnStyle, background: '#e74c3c' }}>🗑️</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Dashboard