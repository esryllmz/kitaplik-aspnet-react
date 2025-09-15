import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createBook } from '../api/books'
import { useState } from 'react'
import { Link } from 'react-router-dom'


export default function AddBook() {
    const qc = useQueryClient()
    const [form, setForm] = useState({ title: '', author: '', year: 2020, categoryId: 1 })

    const add = useMutation({
        mutationFn: () => createBook(form),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['books'] })
            alert('Kitap eklendi')
        }
    })

    return (
        <div className="container">
            <div className="header">
                <div className="title">+ Kitap Ekle</div>
                <Link to="/"><button className="btn-ghost">← Liste</button></Link>
            </div>
            <div className="content">
                <div className="form">
                    <input className="input" placeholder="Başlık" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                    <input className="input" placeholder="Yazar" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
                    <input className="input" type="number" value={form.year} onChange={e => setForm({ ...form, year: parseInt(e.target.value) })} />
                    <select className="select" value={form.categoryId} onChange={e => setForm({ ...form, categoryId: parseInt(e.target.value) })}>
                        <option value={1}>Roman</option>
                        <option value={2}>Bilim</option>
                        <option value={3}>Tarih</option>
                    </select>
                    <button className="btn" onClick={() => add.mutate()}>Kaydet</button>
                </div>
            </div>
        </div>
    )
}
