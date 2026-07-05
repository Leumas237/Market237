import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export function AdDetail() {
  const { id } = useParams()
  const [ad, setAd] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAd() {
      const { data } = await supabase.from('ads').select('*').eq('id', id).single()
      setAd(data)
      setLoading(false)
    }
    fetchAd()
  }, [id])

  if (loading) return <p className="p-6">Chargement...</p>
  if (!ad) return <p className="p-6">Annonce introuvable.</p>

  const whatsappLink = ad.contact_phone
    ? `https://wa.me/${ad.contact_phone.replace(/[^0-9]/g, '')}`
    : null

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <Link to="/" className="text-sm text-purple-600 hover:underline">
        &larr; Retour aux annonces
      </Link>

      {ad.photo_url && (
        <img src={ad.photo_url} alt={ad.title} className="w-full max-h-96 object-cover rounded-lg my-4" />
      )}

      <h1 className="text-2xl font-semibold">{ad.title}</h1>
      <p className="text-purple-600 text-xl font-medium mt-1">
        {ad.price?.toLocaleString('fr-FR')} FCFA
      </p>
      <p className="text-sm text-gray-500 mt-1">
        {ad.category} · {ad.city}
      </p>

      <p className="mt-4 whitespace-pre-wrap">{ad.description}</p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        {ad.contact_phone && (
          <a
            href={`tel:${ad.contact_phone}`}
            className="rounded-md bg-gray-100 dark:bg-gray-800 px-4 py-2 text-center"
          >
            📞 {ad.contact_phone}
          </a>
        )}
        {whatsappLink && (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-green-600 text-white px-4 py-2 text-center hover:bg-green-700"
          >
            Contacter sur WhatsApp
          </a>
        )}
      </div>
    </div>
  )
}
