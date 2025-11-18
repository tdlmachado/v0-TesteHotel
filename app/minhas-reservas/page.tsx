'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface Reserva {
  numero: number
  qualidade: string
  preco: string
  dataReserva: string
}

export default function MinhasReservasPage() {
  const router = useRouter()
  const [reservas, setReservas] = useState<Reserva[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const usuarioLogado = localStorage.getItem('usuarioLogado')
    if (!usuarioLogado) {
      router.push('/login')
      return
    }

    const minhasReservas = JSON.parse(localStorage.getItem('minhasReservas') || '[]')
    setReservas(minhasReservas)
    setLoading(false)
  }, [router])

  const cancelarReserva = (index: number) => {
    const novasReservas = reservas.filter((_, i) => i !== index)
    setReservas(novasReservas)
    localStorage.setItem('minhasReservas', JSON.stringify(novasReservas))
    alert('Reserva cancelada!')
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
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Minhas Reservas</h1>
          <Link href="/dashboard">
            <Button variant="outline">Voltar</Button>
          </Link>
        </div>

        {reservas.length === 0 ? (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-8 text-center">
              <p className="text-slate-400 text-lg">Você não possui reservas</p>
              <Link href="/quartos">
                <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                  Fazer uma reserva
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {reservas.map((reserva, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-slate-400">Quarto</p>
                      <p className="text-2xl font-bold text-white">#{reserva.numero}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Qualidade</p>
                      <p className="text-lg text-white font-medium">{reserva.qualidade}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Preço por Noite</p>
                      <p className="text-lg text-blue-400 font-medium">R$ {reserva.preco}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Data da Reserva</p>
                      <p className="text-lg text-white font-medium">{reserva.dataReserva}</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => cancelarReserva(index)}
                    variant="destructive"
                    className="w-full"
                  >
                    Cancelar Reserva
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
