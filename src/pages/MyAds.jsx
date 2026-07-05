import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export function MyAds() {
  const { user } = useAuth()
  const [ads, setAds] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMyAds()
  }, [])

  async function fetchMyAds() {
    setLoading(true)
    const { data, error } = await supabase
      .from('ads')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    if (!error) setAds(data)
    setLoading(false)
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer cette annonce ?')) return
    await supabase.from('ads').delete().eq('id', id)
    setAds((prev) => prev.filter((ad) => ad.id !== id))
  }

  if (loading) return <p className="p-6">Chargement...</p>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Mes annonces</h1>
      {ads.length === 0 ? (
        <p className="text-gray-500">Vous n'avez publié aucune annonce.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {ads.map((ad) => (
            <div
              key={ad.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-800 p-4"
            >
              <div>
                <Link to={`/ads/${ad.id}`} className="font-semibold hover:underline">
                  {ad.title}
                </Link>
                <p className="text-sm text-gray-500">
                  {ad.price?.toLocaleString('fr-FR')} FCFA · {ad.city}
                </p>
              </div>
              <button
                onClick={() => handleDelete(ad.id)}
                className="text-red-600 text-sm hover:underline"
              >
                Supprimer
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
