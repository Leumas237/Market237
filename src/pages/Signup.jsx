import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Signup() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    const { error } = await signUp(email, password)
    setSubmitting(false)
    if (error) {
      setError(error.message)
      return
    }
    setMessage('Compte créé ! Vérifiez votre email pour confirmer votre inscription.')
    setTimeout(() => navigate('/login'), 2500)
  }

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Inscription</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        />
        <input
          type="password"
          placeholder="Mot de passe (6 caractères min.)"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-900 dark:border-gray-700"
        />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {message && <p className="text-green-600 text-sm">{message}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-purple-600 text-white px-4 py-2 hover:bg-purple-700 disabled:opacity-50"
        >
          {submitting ? 'Création...' : "S'inscrire"}
        </button>
      </form>
      <p className="text-sm text-gray-500 mt-4">
        Déjà inscrit ?{' '}
        <Link to="/login" className="text-purple-600 hover:underline">
          Connexion
        </Link>
      </p>
    </div>
  )
}
