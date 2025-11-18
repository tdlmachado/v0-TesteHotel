'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function AdminLoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ usuario: '', senha: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Credenciais padrão do admin
    const ADMIN_USER = 'admin'
    const ADMIN_PASS = '1234'

    if (formData.usuario !== ADMIN_USER || formData.senha !== ADMIN_PASS) {
      setError('Usuário ou senha incorretos')
      setLoading(false)
      return
    }

    // Salvar sessão admin
    localStorage.setItem('adminLogado', JSON.stringify({ usuario: ADMIN_USER }))
    router.push('/admin/dashboard')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-2xl text-white">Login - Administrador</CardTitle>
          <CardDescription className="text-slate-400">Acesso restrito</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-900/30 border border-red-700 rounded text-red-200 text-sm">
                {error}
              </div>
            )}

            <div className="p-3 bg-blue-900/30 border border-blue-700 rounded text-blue-200 text-sm">
              <p className="font-medium">Dados de acesso:</p>
              <p>Usuário: admin</p>
              <p>Senha: 1234</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1">Usuário</label>
              <input
                type="text"
                name="usuario"
                value={formData.usuario}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                placeholder="admin"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1">Senha</label>
              <input
                type="password"
                name="senha"
                value={formData.senha}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                placeholder="Sua senha"
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <Link href="/" className="text-sm text-blue-400 hover:text-blue-300">
              Voltar ao início
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
