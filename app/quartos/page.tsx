'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { createClient } from '@/lib/supabase-client'

interface Quarto {
  id: number
  nome: string
  descricao: string
  preco: number
  qualidade: string
  imagem_url: string
}

export default function QuartosPage() {
  const router = useRouter()
  const supabase = createClient()
  const [quartos, setQuartos] = useState<Quarto[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const usuarioLogado = localStorage.getItem('usuarioLogado')
    if (!usuarioLogado) {
      router.push('/login')
      return
    }

    const fetchQuartos = async () => {
      try {
        const { data, error } = await supabase
          .from('quartos')
          .select('*')
          .order('id', { ascending: true })

        if (error) {
          console.error('Erro ao buscar quartos:', error)
          setLoading(false)
          return
        }

        setQuartos(data || [])
        setLoading(false)
      } catch (err) {
        console.error('Erro:', err)
        setLoading(false)
      }
    }

    fetchQuartos()
  }, [router, supabase])

  const handleReserva = async (quarto: Quarto) => {
    try {
      const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || '{}')
      
      const { error } = await supabase
        .from('reservas')
        .insert([
          {
            user_id: usuarioLogado.id,
            quarto_id: quarto.id,
            data_inicio: new Date().toISOString().split('T')[0],
            data_fim: new Date(Date.now() + 86400000).toISOString().split('T')[0],
            status: 'ativa',
          },
        ])

      if (error) {
        alert('Erro ao fazer reserva: ' + error.message)
        return
      }

      alert(`${quarto.nome} reservado com sucesso!`)
    } catch (err: any) {
      alert('Erro ao reservar: ' + err.message)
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
          <h1 className="text-3xl font-bold text-white">Quartos Disponíveis</h1>
          <Link href="/dashboard">
            <Button variant="outline">Voltar</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quartos.map((quarto) => (
            <Card key={quarto.id} className="bg-slate-800 border-slate-700 overflow-hidden hover:border-blue-500 transition-all">
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${quarto.imagem_url})` }}>
                <div className="h-full bg-black/40 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">{quarto.nome}</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <p className="text-sm text-slate-300">{quarto.descricao}</p>
                  <div>
                    <p className="text-sm text-slate-400">Qualidade</p>
                    <p className="text-lg font-semibold text-white">{quarto.qualidade}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Preço por Noite</p>
                    <p className="text-2xl font-bold text-blue-400">R$ {quarto.preco.toFixed(2)}</p>
                  </div>
                  <Button
                    onClick={() => handleReserva(quarto)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4"
                  >
                    Reservar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
