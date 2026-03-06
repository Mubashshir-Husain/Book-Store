import React, { useState, useEffect } from 'react'
import axios from "axios"
import { BookMarked, Loader2, Pencil, Trash2, DollarSign } from 'lucide-react'

export default function Books() {

  let apiUrl = import.meta.env.VITE_API_URL;

  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  // ================= FETCH BOOKS =================
  useEffect(() => {
    async function getBooks() {
      try {
        const response = await axios.get(`${apiUrl}/getBook`)
        setBooks(response.data.data)
      } catch (error) {
        console.error("Failed to fetch books:", error)
      } finally {
        setLoading(false)
      }
    }
    getBooks()
  }, [])

  // ================= DELETE =================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this book?")
    if (!confirmDelete) return
    try {
      await axios.delete(`${apiUrl}/deleteBook/${id}`)
      setBooks(prev => prev.filter(book => book._id !== id))
    } catch (error) {
      console.error("Delete failed:", error)
    }
  }

  // ================= UPDATE =================
  const handleUpdate = async (book) => {
    const newPoster = prompt("Enter new poster", book.poster)
    const newTitle = prompt("Enter new title", book.title)
    const newPrice = prompt("Enter new price", book.price)
    if (!newTitle || !newPrice) return
    try {
      await axios.put(`${apiUrl}/updateBook/${book._id}`, {
        title: newTitle,
        price: newPrice,
        poster: newPoster
      })
      setBooks(prev =>
        prev.map(b =>
          b._id === book._id ? { ...b, title: newTitle, price: newPrice, poster: newPoster } : b
        )
      )
    } catch (error) {
      console.error("Update failed:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-10 py-12">

      {/* Header */}
      <div className="flex items-center gap-3 mb-10 border-b border-gray-800 pb-6">
        <BookMarked className="w-9 h-9 text-blue-400" />
        <div>
          <h2 className="text-3xl font-bold">Book Store</h2>
          <p className="text-gray-400 text-sm mt-1">{books.length} books available</p>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
          <p className="text-gray-400 text-sm">Loading books...</p>
        </div>
      )}

      {/* Books Grid */}
      {!loading && books.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((book) => (
            <div
              key={book._id}
              className="group bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-500/20 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Book Cover */}
              <div className="relative overflow-hidden">
                <img
                  src={book.poster}
                  alt={book.title}
                  className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Book Info */}
              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-base font-semibold mb-1 truncate">{book.title}</h3>
                <div className="flex items-center gap-1 text-blue-400 font-bold text-sm mb-4">
                  <DollarSign className="w-4 h-4" />
                  {book.price}
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-auto">
                  <button
                    onClick={() => handleUpdate(book)}
                    className="flex-1 flex items-center justify-center gap-1 bg-blue-500/10 hover:bg-blue-500 border border-blue-500/30 hover:border-blue-500 text-blue-400 hover:text-white py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Update
                  </button>

                  <button
                    onClick={() => handleDelete(book._id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-red-500/10 hover:bg-red-500 border border-red-500/30 hover:border-red-500 text-red-400 hover:text-white py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && books.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 text-gray-500">
          <div className="bg-gray-800 p-6 rounded-full mb-6">
            <BookMarked className="w-14 h-14 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No books found</h3>
          <p className="text-sm text-gray-600">Add some books from the Admin panel.</p>
        </div>
      )}

    </div>
  )
}