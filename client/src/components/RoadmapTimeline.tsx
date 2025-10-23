import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { useState } from "react";

interface TimelinePhase {
  id: number;
  month: string;
  title: string;
  description: string;
  tasks: string[];
  deliverables: string[];
  budget: string;
  status: 'completed' | 'in-progress' | 'pending';
}

const phases: TimelinePhase[] = [
  {
    id: 1,
    month: "Mês 1",
    title: "Fundação e Planejamento",
    description: "Estruturação inicial da operação Inside Sales",
    tasks: [
      "Definir estrutura organizacional e hierarquia",
      "Selecionar ferramentas tecnológicas (CRM, VoIP, automação)",
      "Criar playbooks de vendas e scripts iniciais",
      "Definir KPIs e metas por vendedor",
      "Mapear integração com marketing e campo"
    ],
    deliverables: [
      "Organograma aprovado",
      "Stack tecnológico definido",
      "Playbooks v1.0",
      "Dashboard de métricas configurado"
    ],
    budget: "R$ 80.000",
    status: 'pending'
  },
  {
    id: 2,
    month: "Mês 2",
    title: "Contratação e Treinamento",
    description: "Formação da equipe e capacitação inicial",
    tasks: [
      "Recrutar 2 SDRs (Sales Development Reps)",
      "Recrutar 3 Account Executives",
      "Recrutar 1 Sales Manager",
      "Treinamento em produtos Neodent (Helix GM, Titamax, Grand Morse)",
      "Treinamento em CRM e ferramentas",
      "Role-playing e simulações de vendas"
    ],
    deliverables: [
      "Equipe completa contratada",
      "Certificação em produtos",
      "Primeiras ligações de teste"
    ],
    budget: "R$ 120.000",
    status: 'pending'
  },
  {
    id: 3,
    month: "Mês 3",
    title: "Piloto e Ajustes",
    description: "Operação piloto com clientes selecionados",
    tasks: [
      "Selecionar 50 leads qualificados para piloto",
      "Iniciar prospecção ativa",
      "Realizar follow-up estruturado",
      "Coletar feedback de clientes",
      "Ajustar scripts e abordagens",
      "Otimizar processos com base em dados"
    ],
    deliverables: [
      "Primeiras vendas fechadas",
      "Relatório de performance piloto",
      "Scripts otimizados v2.0"
    ],
    budget: "R$ 100.000",
    status: 'pending'
  },
  {
    id: 4,
    month: "Mês 4",
    title: "Escala Inicial",
    description: "Expansão controlada da operação",
    tasks: [
      "Aumentar base de leads para 200/mês",
      "Contratar mais 2 SDRs",
      "Implementar automação de e-mails",
      "Integrar com campanhas de marketing digital",
      "Criar cadências de follow-up automatizadas"
    ],
    deliverables: [
      "200 leads qualificados/mês",
      "Taxa de conversão > 15%",
      "Automação funcionando"
    ],
    budget: "R$ 150.000",
    status: 'pending'
  },
  {
    id: 5,
    month: "Mês 5",
    title: "Otimização e Expansão",
    description: "Refinamento de processos e crescimento",
    tasks: [
      "Análise preditiva de churn",
      "Segmentação avançada de leads",
      "Implementar upsell e cross-sell",
      "Treinar equipe em produtos digitais (scanners, ClearCorrect)",
      "Expandir para novas regiões"
    ],
    deliverables: [
      "Modelo preditivo de churn",
      "Playbooks de upsell",
      "Cobertura de 3 novas regiões"
    ],
    budget: "R$ 180.000",
    status: 'pending'
  },
  {
    id: 6,
    month: "Mês 6",
    title: "Maturidade e Consolidação",
    description: "Operação em regime pleno",
    tasks: [
      "Equipe completa: 6 SDRs + 5 AEs + 2 Managers",
      "Processos documentados e padronizados",
      "Integração total com field sales",
      "Dashboard executivo em tempo real",
      "Programa de incentivos e gamificação"
    ],
    deliverables: [
      "Receita mensal: R$ 1,2M",
      "ROI: 388%",
      "NPS > 70",
      "Documentação completa"
    ],
    budget: "R$ 246.000",
    status: 'pending'
  }
];

export default function RoadmapTimeline() {
  const [selectedPhase, setSelectedPhase] = useState<number | null>(null);

  const getStatusIcon = (status: TimelinePhase['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: TimelinePhase['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Timeline Visual */}
      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#6F2C91] to-[#E91E8C]"></div>
        
        <div className="space-y-8">
          {phases.map((phase) => (
            <div
              key={phase.id}
              className={`relative pl-20 cursor-pointer transition-all ${
                selectedPhase === phase.id ? 'scale-105' : ''
              }`}
              onClick={() => setSelectedPhase(selectedPhase === phase.id ? null : phase.id)}
            >
              {/* Timeline Node */}
              <div className="absolute left-5 top-6 w-6 h-6 bg-white border-4 border-[#6F2C91] rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-[#6F2C91] rounded-full"></div>
              </div>

              <Card className={`${selectedPhase === phase.id ? 'border-[#6F2C91] shadow-lg' : ''}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="bg-[#6F2C91] text-white">
                          {phase.month}
                        </Badge>
                        {getStatusIcon(phase.status)}
                      </div>
                      <CardTitle className="text-xl text-[#6F2C91]">{phase.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{phase.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Investimento</div>
                      <div className="text-lg font-bold text-[#6F2C91]">{phase.budget}</div>
                    </div>
                  </div>
                </CardHeader>

                {selectedPhase === phase.id && (
                  <CardContent className="space-y-4 animate-in slide-in-from-top-2">
                    {/* Tasks */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#6F2C91] rounded-full"></span>
                        Tarefas Principais
                      </h4>
                      <ul className="space-y-1 ml-4">
                        {phase.tasks.map((task, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-[#6F2C91] mt-1">•</span>
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#E91E8C] rounded-full"></span>
                        Entregas Esperadas
                      </h4>
                      <div className="flex flex-wrap gap-2 ml-4">
                        {phase.deliverables.map((deliverable, idx) => (
                          <Badge key={idx} variant="secondary" className="bg-purple-100 text-purple-800">
                            {deliverable}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
        <CardHeader>
          <CardTitle>Resumo do Investimento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-sm text-muted-foreground">Investimento Total (6 meses)</div>
              <div className="text-2xl font-bold text-[#6F2C91]">R$ 876K</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground">Investimento Mensal Médio</div>
              <div className="text-2xl font-bold text-[#6F2C91]">R$ 146K</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground">Receita Mensal (Mês 6)</div>
              <div className="text-2xl font-bold text-green-600">R$ 1,2M</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground">ROI Projetado</div>
              <div className="text-2xl font-bold text-[#E91E8C]">388%</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

