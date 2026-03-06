import React from 'react'
import { BookOpen, TrendingUp, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-gray-900 to-gray-950">
        <BookOpen className="w-16 h-16 text-blue-400 mb-4" />
        <h1 className="text-4xl font-bold mb-4">Welcome to Books Store</h1>
        <p className="text-gray-400 text-lg max-w-xl mb-8">
          Discover your next favorite book. Browse our curated collection of titles across every genre.
        </p>
        <Link
          to='/books'
          className="bg-blue-500 hover:bg-blue-600 transition-colors duration-200 text-white font-semibold px-6 py-3 rounded-lg"
        >
          Browse Books
        </Link>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 py-16 max-w-5xl mx-auto">
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col items-center text-center shadow">
          <BookOpen className="w-8 h-8 text-blue-400 mb-3" />
          <h3 className="text-lg font-semibold mb-2">Wide Selection</h3>
          <p className="text-gray-400 text-sm">Thousands of books across all genres and categories.</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col items-center text-center shadow">
          <TrendingUp className="w-8 h-8 text-blue-400 mb-3" />
          <h3 className="text-lg font-semibold mb-2">Trending Titles</h3>
          <p className="text-gray-400 text-sm">Stay up to date with the most popular reads right now.</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col items-center text-center shadow">
          <Star className="w-8 h-8 text-blue-400 mb-3" />
          <h3 className="text-lg font-semibold mb-2">Top Rated</h3>
          <p className="text-gray-400 text-sm">Handpicked books loved and rated by our community.</p>
        </div>
      </section>

    </div>
  )
}