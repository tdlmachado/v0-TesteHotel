'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface Usuario {
  id: number
  nome: string
  email: string
  cpf: string
  telefone: string
  endereco: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const usuarioLogado = localStorage.getItem('usuarioLogado')
    if (!usuarioLogado) {
      router.push('/login')
      return
    }
    setUsuario(JSON.parse(usuarioLogado))
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('usuarioLogado')
    router.push('/')
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <p className="text-white">Carregando...</p>
      </main>
    )
  }

  if (!usuario) return null

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <Button onClick={handleLogout} variant="destructive">
            Sair
          </Button>
        </div>

        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Bem-vindo, {usuario.nome}!</CardTitle>
            <CardDescription className="text-slate-400">Seus dados cadastrais</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-400">Nome</p>
                <p className="text-lg text-white font-medium">{usuario.nome}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="text-lg text-white font-medium">{usuario.email}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">CPF</p>
                <p className="text-lg text-white font-medium">{usuario.cpf}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Telefone</p>
                <p className="text-lg text-white font-medium">{usuario.telefone}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-slate-400">Endereço</p>
                <p className="text-lg text-white font-medium">{usuario.endereco}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Link href="/quartos">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg">
              Visualizar Quartos
            </Button>
          </Link>
          <Link href="/filtro">
            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg">
              Filtrar Quartos
            </Button>
          </Link>
          <Link href="/minhas-reservas">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg">
              Minhas Reservas
            </Button>
          </Link>
        </div>

        <Link href="/">
          <Button variant="outline" className="w-full">
            Voltar ao início
          </Button>
        </Link>
      </div>
    </main>
  )
}
