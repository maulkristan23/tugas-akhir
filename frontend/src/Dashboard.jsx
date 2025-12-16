import { useEffect, useState } from 'react';
import api from './api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ nama: '', jumlah: '', satuan: '', deskripsi: '' });
    const [editId, setEditId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => { fetchItems(); }, []);

    const fetchItems = async () => {
        try {
            const response = await api.get('/items');
            setItems(response.data);
        } catch (error) {
            if (error.response && error.response.status === 401) navigate('/');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await api.put(`/items/${editId}`, form);
            } else {
                await api.post('/items', form);
            }
            resetForm();
            fetchItems();
        } catch (error) {
            alert('Gagal menyimpan data.');
        }
    };

    const handleDelete = async (id) => {
        if (confirm('Yakin ingin menghapus barang ini?')) {
            await api.delete(`/items/${id}`);
            fetchItems();
        }
    };

    const handleEdit = (item) => {
        setEditId(item.id);
        setForm({
            nama: item.nama,
            jumlah: item.jumlah,
            satuan: item.satuan,
            deskripsi: item.deskripsi || ''
        });
    };

    const resetForm = () => {
        setForm({ nama: '', jumlah: '', satuan: '', deskripsi: '' });
        setEditId(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div className="container">
            {/* Header Section */}
            <div className="header-row">
                <h1>📦 Sistem Gudang</h1>
                <button onClick={handleLogout} className="btn btn-danger btn-sm">
                    Logout
                </button>
            </div>

            {/* Form Section */}
            <div className="card">
                <h3>{editId ? '✏️ Edit Barang' : '➕ Tambah Barang Baru'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input 
                            type="text" 
                            placeholder="Nama Barang" 
                            value={form.nama} 
                            onChange={e => setForm({...form, nama: e.target.value})} 
                            required 
                        />
                    </div>
                    
                    <div className="form-row">
                        <input 
                            type="number" 
                            placeholder="Jumlah" 
                            value={form.jumlah} 
                            onChange={e => setForm({...form, jumlah: e.target.value})} 
                            required 
                        />
                        <input 
                            type="text" 
                            placeholder="Satuan" 
                            value={form.satuan} 
                            onChange={e => setForm({...form, satuan: e.target.value})} 
                            required 
                        />
                    </div>

                    <div className="form-group">
                        <textarea 
                            placeholder="Deskripsi (Opsional)" 
                            value={form.deskripsi} 
                            onChange={e => setForm({...form, deskripsi: e.target.value})}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button type="submit" className="btn btn-primary" style={{ width: 'auto', flex: 1 }}>
                            {editId ? 'Update Data' : 'Simpan Data'}
                        </button>
                        {editId && (
                            <button type="button" onClick={resetForm} className="btn btn-secondary">
                                Batal
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Table Section */}
            <div className="card">
                <h3>📋 Daftar Stok Barang</h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th width="30%">Nama Barang</th>
                                <th width="15%">Jumlah</th>
                                <th width="20%">satuan</th>
                                <th width="20%">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length === 0 ? (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>
                                        Belum ada data barang. Silakan tambah data.
                                    </td>
                                </tr>
                            ) : (
                                items.map(item => (
                                    <tr key={item.id}>
                                        <td>
                                            <strong>{item.nama}</strong>
                                            {item.deskripsi && <div style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '4px' }}>{item.description}</div>}
                                        </td>
                                        <td>{item.jumlah} Unit</td>
                                        <td>{item.satuan}</td>
                                        <td>
                                            <button onClick={() => handleEdit(item)} className="btn btn-edit btn-sm">Edit</button>
                                            <button onClick={() => handleDelete(item.id)} className="btn btn-danger btn-sm">Hapus</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}