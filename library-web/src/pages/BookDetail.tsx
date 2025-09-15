import { useQuery } from '@tanstack/react-query'
import { getBook } from '../api/books'
import { useParams, Link } from 'react-router-dom'


export default function BookDetail() {
    const { id } = useParams()
    const book = useQuery({
        queryKey: ['book', id],
        queryFn: () => getBook(Number(id))
    })

    return (
        <div className="container">
            <div className="header">
                <div className="title">Kitap Detayı</div>
                <Link to="/"><button className="btn-ghost">← Liste</button></Link>
            </div>
            <div className="content">
                {book.isLoading && <div>Yükleniyor...</div>}
                {book.isError && <div>Hata oluştu</div>}
                {book.data && (
                    <div className="form">
                        <div><span className="badge">Başlık</span> {book.data.title}</div>
                        <div><span className="badge">Yazar</span> {book.data.author}</div>
                        <div><span className="badge">Yıl</span> {book.data.year}</div>
                        <div><span className="badge">Kategori</span> {book.data.categoryName}</div>
                    </div>
                )}
            </div>
        </div>
    )
}
