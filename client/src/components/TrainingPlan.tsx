import { BookOpen, Users, Award, TrendingUp, CheckCircle2, Clock, DollarSign, Target } from "lucide-react";

export default function TrainingPlan() {
  const phases = [
    {
      phase: "Fase 1",
      title: "Onboarding Intensivo",
      duration: "30 dias",
      icon: Users,
      color: "from-purple-600 to-purple-700",
      weeks: [
        {
          week: "Semana 1",
          title: "Imersão na Neodent e Mercado",
          topics: [
            "Cultura organizacional e história da empresa",
            "Panorama do mercado odontológico brasileiro",
            "Distribuição regional e oportunidades"
          ]
        },
        {
          week: "Semana 2",
          title: "Produtos e Tecnologia",
          topics: [
            "Portfólio completo de implantes (Drive, GM, Alvim)",
            "Componentes protéticos e acessórios",
            "Tratamentos de superfície e diferenciais"
          ]
        },
        {
          week: "Semana 3",
          title: "Metodologia Inside Sales",
          topics: [
            "Fundamentos de vendas remotas B2B",
            "SPIN Selling e qualificação consultiva",
            "Funil de vendas e métricas de performance"
          ]
        },
        {
          week: "Semana 4",
          title: "Ferramentas e Prática",
          topics: [
            "Domínio do CRM (HubSpot)",
            "Stack tecnológico completo",
            "Prática supervisionada com leads reais",
            "Certificação SDR Nível 1"
          ]
        }
      ]
    },
    {
      phase: "Fase 2",
      title: "Especialização Técnica",
      duration: "30 dias",
      icon: BookOpen,
      color: "from-pink-600 to-pink-700",
      weeks: [
        {
          week: "Semana 5-6",
          title: "Aprofundamento Técnico",
          topics: [
            "Casos clínicos complexos (All-on-4, carga imediata)",
            "Workflow digital e planejamento",
            "Estudos científicos e evidências"
          ]
        },
        {
          week: "Semana 7-8",
          title: "Vendas Avançadas",
          topics: [
            "Técnicas de negociação e fechamento",
            "Gestão de objeções complexas",
            "Relacionamento e pós-venda"
          ]
        },
        {
          week: "Semana 9-10",
          title: "Prática Intensiva",
          topics: [
            "40 ligações/dia + 10 MQLs/semana",
            "Shadowing de Account Executives",
            "Mentoria 1:1 semanal"
          ]
        }
      ]
    },
    {
      phase: "Fase 3",
      title: "Certificação e Excelência",
      duration: "30 dias",
      icon: Award,
      color: "from-purple-700 to-pink-600",
      weeks: [
        {
          week: "Semana 11-12",
          title: "Preparação AE (Top 30%)",
          topics: [
            "Apresentações comerciais e demos virtuais",
            "Elaboração de propostas comerciais",
            "Gestão de grandes contas"
          ]
        },
        {
          week: "Semana 13",
          title: "Certificação Final",
          topics: [
            "Avaliação teórica e prática (100 pontos)",
            "Certificações: SDR Certificado, Expert ou Master",
            "Bônus de certificação (até R$ 2.000)"
          ]
        }
      ]
    },
    {
      phase: "Fase 4",
      title: "Desenvolvimento Contínuo",
      duration: "Ongoing",
      icon: TrendingUp,
      color: "from-pink-700 to-purple-600",
      weeks: [
        {
          week: "Mensal",
          title: "Educação Permanente",
          topics: [
            "Treinamentos mensais (4h/mês)",
            "Certificações externas (HubSpot, SPIN)",
            "Mentoria quinzenal e coaching",
            "Gamificação e reconhecimento"
          ]
        }
      ]
    }
  ];

  const kpis = [
    { label: "Taxa de Aprovação", value: ">90%", icon: CheckCircle2, color: "text-green-600" },
    { label: "Tempo de Ramp-up", value: "<60 dias", icon: Clock, color: "text-blue-600" },
    { label: "Conversão Lead→MQL", value: ">15%", icon: Target, color: "text-purple-600" },
    { label: "ROI do Treinamento", value: "4 meses", icon: DollarSign, color: "text-pink-600" }
  ];

  const investment = [
    { item: "Consultoria externa", cost: "R$ 30.000" },
    { item: "Especialistas técnicos", cost: "R$ 20.000" },
    { item: "Materiais e amostras", cost: "R$ 16.000" },
    { item: "Plataforma LMS", cost: "R$ 4.000" },
    { item: "Certificações externas", cost: "R$ 10.000" },
    { item: "Bônus de certificação", cost: "R$ 20.000" },
    { item: "Viagens e visitas", cost: "R$ 16.000" },
    { item: "Outros", cost: "R$ 4.000" }
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full mb-6">
          <BookOpen className="w-6 h-6" />
          <span className="font-semibold text-lg">Plano de Treinamento Inside Sales</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Capacitação Completa em 90 Dias
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Programa estruturado para transformar novos colaboradores em SDRs certificados e de alta performance, com foco em conhecimento técnico, vendas consultivas e domínio de ferramentas.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-600">
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`w-6 h-6 ${kpi.color}`} />
                <span className="text-sm font-medium text-gray-600">{kpi.label}</span>
              </div>
              <div className="text-3xl font-bold text-gray-900">{kpi.value}</div>
            </div>
          );
        })}
      </div>

      {/* Phases */}
      <div className="space-y-8">
        {phases.map((phase, phaseIndex) => {
          const Icon = phase.icon;
          return (
            <div key={phaseIndex} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className={`bg-gradient-to-r ${phase.color} text-white p-6`}>
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-sm font-medium opacity-90">{phase.phase}</div>
                    <h3 className="text-2xl font-bold">{phase.title}</h3>
                    <div className="text-sm opacity-90 mt-1">Duração: {phase.duration}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {phase.weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="border-l-4 border-purple-200 pl-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {week.week}
                      </div>
                      <h4 className="text-lg font-bold text-gray-900">{week.title}</h4>
                    </div>
                    <ul className="space-y-2">
                      {week.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-start gap-2 text-gray-700">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Investment */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <DollarSign className="w-8 h-8 text-purple-600" />
          Investimento em Treinamento
        </h3>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h4 className="font-semibold text-gray-900 mb-4">Breakdown de Custos (20 pessoas)</h4>
            <div className="space-y-3">
              {investment.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-gray-700">{item.item}</span>
                  <span className="font-semibold text-gray-900">{item.cost}</span>
                </div>
              ))}
              <div className="border-t-2 border-purple-200 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900 text-lg">TOTAL</span>
                  <span className="font-bold text-purple-600 text-2xl">R$ 120.000</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <h4 className="font-semibold text-gray-900 mb-4">ROI do Treinamento</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-gray-900">Redução de 40% no ramp-up</div>
                  <div className="text-sm text-gray-600">De 6 para 3 meses até produtividade plena</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-gray-900">Aumento de 25% na conversão</div>
                  <div className="text-sm text-gray-600">Melhor qualificação e abordagem</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-gray-900">Redução de 30% no turnover</div>
                  <div className="text-sm text-gray-600">Maior engajamento e preparo</div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 mt-4">
                <div className="text-sm text-gray-700 mb-1">Payback do Investimento</div>
                <div className="text-3xl font-bold text-purple-600">4 meses</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md">
          <h4 className="font-semibold text-gray-900 mb-3">Certificações Oferecidas</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border-2 border-gray-200 rounded-lg p-4 text-center">
              <Award className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <div className="font-bold text-gray-900">SDR Certificado</div>
              <div className="text-sm text-gray-600 mb-2">70-84 pontos</div>
              <div className="text-green-600 font-semibold">Bônus: R$ 500</div>
            </div>
            <div className="border-2 border-purple-300 rounded-lg p-4 text-center bg-purple-50">
              <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="font-bold text-gray-900">SDR Expert</div>
              <div className="text-sm text-gray-600 mb-2">85-94 pontos</div>
              <div className="text-green-600 font-semibold">Bônus: R$ 1.000</div>
            </div>
            <div className="border-2 border-pink-300 rounded-lg p-4 text-center bg-gradient-to-br from-purple-50 to-pink-50">
              <Award className="w-8 h-8 text-pink-600 mx-auto mb-2" />
              <div className="font-bold text-gray-900">SDR Master</div>
              <div className="text-sm text-gray-600 mb-2">95-100 pontos</div>
              <div className="text-green-600 font-semibold">Bônus: R$ 2.000</div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Visual */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Cronograma Visual</h3>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-600 via-pink-600 to-purple-600"></div>
          
          {phases.slice(0, 3).map((phase, index) => (
            <div key={index} className={`mb-12 flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 shadow-md">
                  <div className="text-sm font-semibold text-purple-600 mb-1">{phase.phase}</div>
                  <div className="font-bold text-gray-900 text-lg mb-2">{phase.title}</div>
                  <div className="text-sm text-gray-600">{phase.duration}</div>
                </div>
              </div>
              <div className="w-2/12 flex justify-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10">
                  {index + 1}
                </div>
              </div>
              <div className="w-5/12"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

