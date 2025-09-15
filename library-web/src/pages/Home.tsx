import { listBooks, deleteBook, Book } from '../api/books'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { useState } from 'react'


export default function Home() {
    const qc = useQueryClient()
    const [q, setQ] = useState('')

    const books = useQuery({
        queryKey: ['books', q],
        queryFn: () => listBooks({ q, page: 1, pageSize: 20 })
    })

    const del = useMutation({
        mutationFn: (id: number) => deleteBook(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] })
    })

    return (
        <div className="container">
            <div className="header">
                <div className="title">📚 Kitaplar</div>
                <div style={{ display: 'flex', gap: 10 }}>
                    <input className="input" placeholder="Ara..." value={q} onChange={e => setQ(e.target.value)} />
                    <Link to="/add"><button className="btn">+ Kitap Ekle</button></Link>
                </div>
            </div>
            <div className="content">
                {!books.data?.items?.length ? (
                    <div className="empty">Hiç kayıt yok</div>
                ) : (
                    <table className="table">
                        <thead>
                            <tr><th>Başlık</th><th>Yazar</th><th>Yıl</th><th>Kategori</th><th /></tr>
                        </thead>
                        <tbody>
                            {(books.data?.items ?? []).map((b: Book) => (
                                <tr key={b.id} className="row">
                                    <td><Link className="link" to={`/books/${b.id}`}>{b.title}</Link></td>
                                    <td>{b.author}</td>
                                    <td>{b.year}</td>
                                    <td>{b.categoryName}</td>
                                    <td><button className="btn btn-danger" onClick={() => del.mutate(b.id)}>Sil</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}
