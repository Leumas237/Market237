import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const CATEGORIES = ['Toutes', 'Véhicules', 'Immobilier', 'Téléphonie', 'Électronique', 'Mode', 'Autres']

export function Home() {
  const [ads, setAds] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Toutes')

  useEffect(() => {
    fetchAds()
  }, [search, category])

  async function fetchAds() {
    setLoading(true)
    let query = supabase.from('ads').select('*').order('created_at', { ascending: false })

    if (search.trim()) {
      query = query.ilike('title', `%${search.trim()}%`)
    }
    if (category !== 'Toutes') {
      query = query.eq('category', category)
    }

    const { data, error } = await query
    if (!error) setAds(data)
    setLoading(false)
  }

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Rechercher une annonce..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Chargement...</p>
      ) : ads.length === 0 ? (
        <p className="text-gray-500">Aucune annonce trouvée.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ads.map((ad) => (
            <Link
              key={ad.id}
              to={`/ads/${ad.id}`}
              className="rounded-lg border border-gray-200 dark:border-gray-800 p-4 hover:shadow-md transition"
            >
              {ad.photo_url && (
                <img
                  src={ad.photo_url}
                  alt={ad.title}
                  className="w-full h-40 object-cover rounded-md mb-3"
                />
              )}
              <h2 className="font-semibold text-lg truncate">{ad.title}</h2>
              <p className="text-purple-600 font-medium">{ad.price?.toLocaleString('fr-FR')} FCFA</p>
              <p className="text-sm text-gray-500">
                {ad.category} · {ad.city}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
