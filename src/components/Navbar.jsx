import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Navbar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800">
      <Link to="/" className="text-xl font-semibold text-purple-600">
        Market237
      </Link>
      <div className="flex items-center gap-4 text-sm">
        {user ? (
          <>
            <Link to="/post-ad" className="hover:text-purple-600">
              Publier une annonce
            </Link>
            <Link to="/my-ads" className="hover:text-purple-600">
              Mes annonces
            </Link>
            <button onClick={handleSignOut} className="hover:text-purple-600">
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-purple-600">
              Connexion
            </Link>
            <Link
              to="/signup"
              className="rounded-md bg-purple-600 px-3 py-1.5 text-white hover:bg-purple-700"
            >
              Inscription
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
