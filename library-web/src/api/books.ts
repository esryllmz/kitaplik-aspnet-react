// src/api/books.ts
import { api } from './client'

export type Book = {
  id: number; title: string; author: string; year: number; categoryName: string;
}
export type Paged<T> = { items: T[]; total: number; page: number; pageSize: number; }

// Backend PascalCase de dönebilir, burada camelCase'e normalize ediyoruz
function toBook(b: any): Book {
  return {
    id: b.id ?? b.Id,
    title: b.title ?? b.Title,
    author: b.author ?? b.Author,
    year: b.year ?? b.Year,
    categoryName: b.categoryName ?? b.CategoryName,
  }
}

function toPaged<T>(p: any, mapItem: (x:any)=>T): Paged<T> {
  const itemsRaw = p.items ?? p.Items ?? []
  return {
    items: (itemsRaw as any[]).map(mapItem),
    total: p.total ?? p.Total ?? 0,
    page: p.page ?? p.Page ?? 1,
    pageSize: p.pageSize ?? p.PageSize ?? (itemsRaw?.length ?? 0),
  }
}

export async function listBooks(params?: { q?: string; categoryId?: number; page?: number; pageSize?: number; }) {
  const { data } = await api.get('/books', { params })
  return toPaged(data, toBook)
}

export async function getBook(id:number){
  const { data } = await api.get(`/books/${id}`)
  return toBook(data)
}

export async function createBook(payload: { title:string; author:string; year:number; categoryId:number; }){
  const { data } = await api.post('/books', payload)
  return toBook(data)
}

export async function deleteBook(id:number){
  await api.delete(`/books/${id}`)
}
