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
  dataCadastro: string
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<number | null>(null)

  useEffect(() => {
    const adminLogado = localStorage.getItem('adminLogado')
    if (!adminLogado) {
      router.push('/admin/login')
      return
    }

    const usuariosData = JSON.parse(localStorage.getItem('usuarios') || '[]')
    setUsuarios(usuariosData)
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('adminLogado')
    router.push('/')
  }

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja deletar este usuário?')) {
      const novoUsuarios = usuarios.filter(u => u.id !== id)
      setUsuarios(novoUsuarios)
      localStorage.setItem('usuarios', JSON.stringify(novoUsuarios))
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <p className="text-white">Carregando...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Painel Administrativo</h1>
            <p className="text-slate-400 mt-1">Total de usuários: {usuarios.length}</p>
          </div>
          <Button onClick={handleLogout} variant="destructive">
            Sair
          </Button>
        </div>

        {usuarios.length === 0 ? (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-8 text-center">
              <p className="text-slate-400">Nenhum usuário cadastrado ainda</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {usuarios.map(usuario => (
              <Card key={usuario.id} className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-slate-400">Nome</p>
                      <p className="text-white font-medium">{usuario.nome}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Email</p>
                      <p className="text-white font-medium">{usuario.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">CPF</p>
                      <p className="text-white font-medium">{usuario.cpf}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Telefone</p>
                      <p className="text-white font-medium">{usuario.telefone}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm text-slate-400">Endereço</p>
                    <p className="text-white font-medium">{usuario.endereco}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleDelete(usuario.id)}
                      variant="destructive"
                      size="sm"
                    >
                      Deletar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <Link href="/" className="block mt-6">
          <Button variant="outline" className="w-full">
            Voltar ao início
          </Button>
        </Link>
      </div>
    </main>
  )
}
