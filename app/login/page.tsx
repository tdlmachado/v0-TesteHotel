'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase-client'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()
  const [formData, setFormData] = useState({ email: '', senha: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    }
  }, [searchParams])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (!formData.email || !formData.senha) {
        setError('Preencha email e senha')
        setLoading(false)
        return
      }

      const { data: users, error: queryError } = await supabase
        .from('users')
        .select('*')
        .eq('email', formData.email)
        .eq('password', formData.senha)
        .single()

      if (queryError || !users) {
        setError('Email ou senha incorretos')
        setLoading(false)
        return
      }

      localStorage.setItem('usuarioLogado', JSON.stringify({
        id: users.id,
        nome: users.name,
        email: users.email,
        cpf: users.cpf,
        telefone: users.phone,
        endereco: users.address,
      }))

      router.push('/dashboard')
    } catch (err: any) {
      setError('Erro ao fazer login: ' + err.message)
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-2xl text-white">Login - Usuário</CardTitle>
          <CardDescription className="text-slate-400">Entre com suas credenciais</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-900/30 border border-red-700 rounded text-red-200 text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="p-3 bg-green-900/30 border border-green-700 rounded text-green-200 text-sm">
                Cadastro realizado com sucesso! Faça login com suas credenciais.
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                placeholder="seu@email.com"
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

          <div className="mt-4 space-y-2 text-center">
            <p className="text-sm text-slate-400">
              Não tem cadastro?{' '}
              <Link href="/register" className="text-blue-400 hover:text-blue-300">
                Cadastre-se aqui
              </Link>
            </p>
            <p className="text-sm text-slate-400">
              <Link href="/" className="text-blue-400 hover:text-blue-300">
                Voltar ao início
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
