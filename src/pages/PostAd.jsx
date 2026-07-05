import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

const CATEGORIES = ['Véhicules', 'Immobilier', 'Téléphonie', 'Électronique', 'Mode', 'Autres']

export function PostAd() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    category: CATEGORIES[0],
    city: '',
    contact_phone: '',
  })
  const [photo, setPhoto] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      let photo_url = null

      if (photo) {
        const fileExt = photo.name.split('.').pop()
        const filePath = `${user.id}/${Date.now()}.${fileExt}`
        const { error: uploadError } = await supabase.storage
          .from('ad-photos')
          .upload(filePath, photo)
        if (uploadError) throw uploadError

        const { data } = supabase.storage.from('ad-photos').getPublicUrl(filePath)
        photo_url = data.publicUrl
      }

      const { error: insertError } = await supabase.from('ads').insert({
        user_id: user.id,
        title: form.title,
        description: form.description,
        price: Number(form.price),
        category: form.category,
        city: form.city,
        contact_phone: form.contact_phone,
        photo_url,
      })
      if (insertError) throw insertError

      navigate('/my-ads')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Publier une annonce</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="title"
          placeholder="Titre"
          required
          value={form.title}
          onChange={handleChange}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        />
        <textarea
          name="description"
          placeholder="Description"
          required
          rows={4}
          value={form.description}
          onChange={handleChange}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        />
        <input
          name="price"
          type="number"
          min="0"
          placeholder="Prix (FCFA)"
          required
          value={form.price}
          onChange={handleChange}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          name="city"
          placeholder="Ville / quartier"
          required
          value={form.city}
          onChange={handleChange}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        />
        <input
          name="contact_phone"
          placeholder="Numéro de contact (+237...)"
          required
          value={form.contact_phone}
          onChange={handleChange}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-purple-600 text-white px-4 py-2 hover:bg-purple-700 disabled:opacity-50"
        >
          {submitting ? 'Publication...' : 'Publier'}
        </button>
      </form>
    </div>
  )
}
