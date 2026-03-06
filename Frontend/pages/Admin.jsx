import React, { useState } from 'react'
import axios from 'axios'
import { ShieldCheck, ImagePlus, BookPlus, DollarSign, PlusCircle, CheckCircle, XCircle } from 'lucide-react'

export default function Admin() {

  let apiUrl = import.meta.env.VITE_API_URL;

  const [status, setStatus] = useState(null) // 'success' | 'error' | null
  const [loading, setLoading] = useState(false)

  let handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    let bookData = {
      poster: e.target.poster.value,
      title: e.target.title.value,
      price: e.target.price.value
    }

    try {
      const response = await axios.post(`${apiUrl}/addBook`, bookData)
      console.log("Book Added:", response.data)
      setStatus('success')
      e.target.reset()
    } catch (error) {
      console.error("Error:", error)
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-6 py-16">

      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <ShieldCheck className="w-8 h-8 text-blue-400" />
        <h2 className="text-3xl font-bold">Admin Panel</h2>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md flex flex-col gap-5"
      >

        {/* Poster URL */}
        <div className="flex items-center gap-3 bg-gray-700 rounded-lg px-4 py-3">
          <ImagePlus className="w-5 h-5 text-blue-400 shrink-0" />
          <input
            type="text"
            name="poster"
            placeholder="Enter Book Image URL..."
            required
            className="bg-transparent outline-none w-full text-white placeholder-gray-400"
          />
        </div>

        {/* Title */}
        <div className="flex items-center gap-3 bg-gray-700 rounded-lg px-4 py-3">
          <BookPlus className="w-5 h-5 text-blue-400 shrink-0" />
          <input
            type="text"
            name="title"
            placeholder="Enter Book Title..."
            required
            className="bg-transparent outline-none w-full text-white placeholder-gray-400"
          />
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 bg-gray-700 rounded-lg px-4 py-3">
          <DollarSign className="w-5 h-5 text-blue-400 shrink-0" />
          <input
            type="number"
            name="price"
            placeholder="Enter Book Price..."
            required
            className="bg-transparent outline-none w-full text-white placeholder-gray-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-800 disabled:cursor-not-allowed transition-colors duration-200 font-semibold py-3 rounded-lg"
        >
          <PlusCircle className="w-5 h-5" />
          {loading ? "Adding..." : "Add Book"}
        </button>

        {/* Status Messages */}
        {status === 'success' && (
          <div className="flex items-center gap-2 text-green-400 bg-green-400/10 px-4 py-3 rounded-lg">
            <CheckCircle className="w-5 h-5" />
            Book added successfully!
          </div>
        )}
        {status === 'error' && (
          <div className="flex items-center gap-2 text-red-400 bg-red-400/10 px-4 py-3 rounded-lg">
            <XCircle className="w-5 h-5" />
            Failed to add book. Please try again.
          </div>
        )}

      </form>
    </div>
  )
}