'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold text-white">Sistema de Cadastro</h1>
          <p className="text-slate-300">Gerenciar usuários e reservas</p>
        </div>

        <div className="space-y-4 pt-4">
          <Link href="/register" className="block">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg">
              Novo Cadastro
            </Button>
          </Link>

          <Link href="/login" className="block">
            <Button variant="outline" className="w-full py-6 text-lg text-slate-900">
              Login Usuário
            </Button>
          </Link>

          <Link href="/admin/login" className="block">
            <Button variant="outline" className="w-full py-6 text-lg text-slate-900">
              Acesso Administrativo
            </Button>
          </Link>
        </div>

        <div className="text-sm text-slate-400 pt-8">
          <p>Sistema de gerenciamento de usuários e reservas</p>
        </div>
      </div>
    </main>
  )
}
