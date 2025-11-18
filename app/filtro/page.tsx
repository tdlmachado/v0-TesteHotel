'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'

interface Quarto {
  numero: number
  qualidade: string
  preco: string
}

const QUALIDADES = ['Básica', 'Média', 'Vip', 'Suíte']
const PRECOS = ['119.90', '349.90', '689.90', '1245.90']

const TODOS_QUARTOS: Quarto[] = [
  { numero: 101, qualidade: 'Básica', preco: '119.90' },
  { numero: 102, qualidade: 'Média', preco: '349.90' },
  { numero: 103, qualidade: 'Vip', preco: '689.90' },
  { numero: 104, qualidade: 'Suíte', preco: '1245.90' },
  { numero: 105, qualidade: 'Básica', preco: '119.90' },
  { numero: 201, qualidade: 'Média', preco: '349.90' },
  { numero: 202, qualidade: 'Vip', preco: '689.90' },
  { numero: 203, qualidade: 'Suíte', preco: '1245.90' },
  { numero: 204, qualidade: 'Básica', preco: '119.90' },
  { numero: 205, qualidade: 'Média', preco: '349.90' },
]

export default function FiltroPage() {
  const router = useRouter()
  const [qualidadesSelecionadas, setQualidadesSelecionadas] = useState<string[]>([])
  const [precosSelecionados, setPrecosSelecionados] = useState<string[]>([])
  const [quartosFilterados, setQuartosFilterados] = useState<Quarto[]>([])
  const [mostraResultado, setMostraResultado] = useState(false)

  // Verificar autenticação
  if (typeof window !== 'undefined' && !localStorage.getItem('usuarioLogado')) {
    router.push('/login')
    return null
  }

  const handleQualidadeToggle = (qualidade: string) => {
    setQualidadesSelecionadas((prev) =>
      prev.includes(qualidade)
        ? prev.filter((q) => q !== qualidade)
        : [...prev, qualidade]
    )
  }

  const handlePrecoToggle = (preco: string) => {
    setPrecosSelecionados((prev) =>
      prev.includes(preco)
        ? prev.filter((p) => p !== preco)
        : [...prev, preco]
    )
  }

  const aplicarFiltro = () => {
    let resultado = TODOS_QUARTOS

    if (qualidadesSelecionadas.length > 0 || precosSelecionados.length > 0) {
      resultado = resultado.filter(
        (quarto) =>
          (qualidadesSelecionadas.length === 0 || qualidadesSelecionadas.includes(quarto.qualidade)) &&
          (precosSelecionados.length === 0 || precosSelecionados.includes(quarto.preco))
      )
    }

    setQuartosFilterados(resultado)
    setMostraResultado(true)
  }

  const limparFiltro = () => {
    setQualidadesSelecionadas([])
    setPrecosSelecionados([])
    setMostraResultado(false)
  }

  const handleReserva = (quarto: Quarto) => {
    const reserva = {
      numero: quarto.numero,
      qualidade: quarto.qualidade,
      preco: quarto.preco,
      dataReserva: new Date().toLocaleDateString('pt-BR'),
    }
    const reservas = JSON.parse(localStorage.getItem('minhasReservas') || '[]')
    reservas.push(reserva)
    localStorage.setItem('minhasReservas', JSON.stringify(reservas))
    alert(`Quarto ${quarto.numero} reservado com sucesso!`)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Filtrar Quartos</h1>
          <Link href="/dashboard">
            <Button variant="outline">Voltar</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Painel de Filtros */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800 border-slate-700 sticky top-4">
              <CardHeader>
                <CardTitle className="text-white">Filtros</CardTitle>
                <CardDescription className="text-slate-400">Refine sua busca</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Filtro de Qualidade */}
                <div>
                  <h3 className="font-semibold text-white mb-3">Qualidade</h3>
                  <div className="space-y-2">
                    {QUALIDADES.map((qualidade) => (
                      <div key={qualidade} className="flex items-center space-x-2">
                        <Checkbox
                          id={`qual-${qualidade}`}
                          checked={qualidadesSelecionadas.includes(qualidade)}
                          onCheckedChange={() => handleQualidadeToggle(qualidade)}
                          className="bg-slate-700 border-slate-600"
                        />
                        <label htmlFor={`qual-${qualidade}`} className="text-slate-300 cursor-pointer">
                          {qualidade}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Filtro de Preço */}
                <div>
                  <h3 className="font-semibold text-white mb-3">Preço</h3>
                  <div className="space-y-2">
                    {PRECOS.map((preco) => (
                      <div key={preco} className="flex items-center space-x-2">
                        <Checkbox
                          id={`preco-${preco}`}
                          checked={precosSelecionados.includes(preco)}
                          onCheckedChange={() => handlePrecoToggle(preco)}
                          className="bg-slate-700 border-slate-600"
                        />
                        <label htmlFor={`preco-${preco}`} className="text-slate-300 cursor-pointer">
                          R$ {preco}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Botões de Ação */}
                <div className="space-y-2 pt-4">
                  <Button onClick={aplicarFiltro} className="w-full bg-blue-600 hover:bg-blue-700">
                    Aplicar Filtro
                  </Button>
                  <Button onClick={limparFiltro} variant="outline" className="w-full">
                    Limpar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Resultados */}
          <div className="lg:col-span-3">
            {!mostraResultado ? (
              <div className="flex items-center justify-center h-96 bg-slate-800 rounded-lg border border-slate-700">
                <p className="text-slate-400 text-lg">Selecione filtros e clique em "Aplicar Filtro"</p>
              </div>
            ) : quartosFilterados.length === 0 ? (
              <div className="flex items-center justify-center h-96 bg-slate-800 rounded-lg border border-slate-700">
                <p className="text-slate-400 text-lg">Nenhum quarto encontrado com estes filtros</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {quartosFilterados.map((quarto) => (
                  <Card key={quarto.numero} className="bg-slate-800 border-slate-700 overflow-hidden hover:border-blue-500 transition-all">
                    <div className="h-32 bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-white">#{quarto.numero}</p>
                        <p className="text-purple-100">Quarto</p>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-slate-400">Qualidade</p>
                          <p className="text-lg font-semibold text-white">{quarto.qualidade}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">Preço por Noite</p>
                          <p className="text-xl font-bold text-purple-400">R$ {quarto.preco}</p>
                        </div>
                        <Button
                          onClick={() => handleReserva(quarto)}
                          className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-3"
                        >
                          Reservar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
