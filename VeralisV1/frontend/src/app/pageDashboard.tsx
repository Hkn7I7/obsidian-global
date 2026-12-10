import { useEffect, useState } from "react"

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      setError("Non authentifié")
      setLoading(false)
      return
    }

    fetch("http://localhost:8000/users/me", {
      headers: { Authorization: `Bearer ${token}` },
      credentials: "include",
    })
      .then((res) => {
        if (res.ok) return res.json()
        throw new Error("Non authentifié")
      })
      .then((data) => {
        setUser(data)
        setError(null)
      })
      .catch((e) => {
        setError(e.message || "Erreur")
        localStorage.removeItem("token")
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-md mx-auto bg-white rounded-lg p-8 shadow-lg">
          <p>Chargement...</p>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-md mx-auto bg-white rounded-lg p-8 shadow-lg">
          <p className="text-red-600">{error}</p>
          <p className="mt-4 text-center">
            <a href="/" className="text-blue-600 underline">Revenir à l'accueil</a>
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
        <h2 className="text-2xl font-bold mb-6">Tableau de bord</h2>

        <div className="mb-4">
          <p className="font-medium">Bonjour, {user.email}</p>
          <p className="text-gray-600">Utilisateur connecté</p>
        </div>

        <div className="mt-8">
          <button
            onClick={() => {
              localStorage.removeItem("token")
              window.location.href = "/"
            }}
            className="w-full py-2 px-4 bg-red-600 text-white rounded-md font-medium">
            Déconnexion
          </button>
        </div>
      </div>
    </main>
  )
}