"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, full_name: fullName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Erreur lors de l'inscription");

      const loginRes = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const loginData = await loginRes.json();
      if (loginRes.ok && loginData.access_token) {
        localStorage.setItem("veralis_token", loginData.access_token);
        router.push("/dashboard");
      } else {
        router.push("/login");
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erreur d'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-[#111114] border border-zinc-800 rounded-2xl p-8 space-y-5 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold">V</div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Veralis V1 — Inscription</h1>
            <p className="text-xs text-zinc-400">Initialisation de votre compte</p>
          </div>
        </div>
        {error && <div className="p-3 text-sm bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl">{error}</div>}
        <div className="space-y-4">
          <input type="text" placeholder="Nom complet" value={fullName} onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-emerald-400 transition" />
          <input type="email" required placeholder="Adresse email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-emerald-400 transition" />
          <input type="password" required placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-emerald-400 transition" />
        </div>
        <button type="submit" disabled={loading}
          className="w-full py-3 bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-semibold text-sm rounded-xl transition cursor-pointer disabled:opacity-50">
          {loading ? "Création..." : "Créer mon compte"}
        </button>
        <p className="text-xs text-center text-zinc-400">
          Déjà inscrit ? <Link href="/login" className="text-emerald-400 hover:underline font-medium">Se connecter</Link>
        </p>
      </form>
    </div>
  );
}
