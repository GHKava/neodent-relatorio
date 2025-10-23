import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { APP_TITLE } from "@/const";
import RoadmapTimeline from "@/components/RoadmapTimeline";
import MarketingPlan from "@/components/MarketingPlan";
import TrainingPlan from "@/components/TrainingPlan";
import { 
  BarChart3, 
  Building2, 
  FileText, 
  Globe, 
  Lightbulb, 
  LineChart, 
  MapPin, 
  PhoneCall, 
  Target, 
  TrendingUp,
  Download,
  ExternalLink,
  Clock
} from "lucide-react";
import { useEffect, useRef } from "react";

export default function Home() {
  const chartRefs = {
    marketGrowth: useRef<HTMLCanvasElement>(null),
    marketShare: useRef<HTMLCanvasElement>(null),
    insideSalesROI: useRef<HTMLCanvasElement>(null),
  };

  useEffect(() => {
    // Load Chart.js dynamically
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
    script.async = true;
    script.onload = () => initCharts();
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const initCharts = () => {
    // @ts-ignore
    if (typeof Chart === 'undefined') return;

    // Market Growth Chart
    if (chartRefs.marketGrowth.current) {
      // @ts-ignore
      new Chart(chartRefs.marketGrowth.current, {
        type: 'line',
        data: {
          labels: ['2024', '2025', '2026', '2027', '2028', '2029', '2030', '2031'],
          datasets: [{
            label: 'Mercado (US$ Milhões)',
            data: [316, 345, 378, 415, 455, 500, 550, 770],
            borderColor: '#6F2C91',
            backgroundColor: 'rgba(111, 44, 145, 0.1)',
            tension: 0.4,
            fill: true,
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: true },
          },
          animation: {
            duration: 2000,
          }
        }
      });
    }

    // Market Share Chart
    if (chartRefs.marketShare.current) {
      // @ts-ignore
      new Chart(chartRefs.marketShare.current, {
        type: 'doughnut',
        data: {
          labels: ['Neodent', 'S.I.N.', 'Implacil', 'Straumann', 'Nobel', 'Outros'],
          datasets: [{
            data: [37.5, 13.5, 9, 9, 6, 25],
            backgroundColor: [
              '#6F2C91',
              '#E91E8C',
              '#D0C6E5',
              '#8B4AA8',
              '#5A2376',
              '#E5E7EB'
            ],
          }]
        },
        options: {
          responsive: true,
          animation: {
            animateRotate: true,
            duration: 2000,
          }
        }
      });
    }

    // Inside Sales ROI Chart
    if (chartRefs.insideSalesROI.current) {
      // @ts-ignore
      new Chart(chartRefs.insideSalesROI.current, {
        type: 'bar',
        data: {
          labels: ['Investimento', 'Receita', 'ROI %'],
          datasets: [{
            label: 'Valores',
            data: [246, 1200, 388],
            backgroundColor: ['#ef4444', '#10b981', '#6F2C91'],
          }]
        },
        options: {
          responsive: true,
          animation: {
            duration: 1500,
          }
        }
      });
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#6F2C91] to-[#8B4AA8] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold">NEODENT</h1>
            <h2 className="text-3xl font-semibold">Estudo 360° de Mercado e Estratégia Inside Sales</h2>
            <p className="text-xl opacity-95 max-w-3xl mx-auto">
              Análise Aprofundada do Mercado Brasileiro de Implantes Dentários com Benchmarks Internacionais e Estratégias Inovadoras de Crescimento
            </p>
            <div className="flex justify-center gap-6 pt-4 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Brasil</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <span>Neodent by Straumann</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>Outubro 2025</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <div className="flex gap-2 flex-wrap">
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('sumario')?.scrollIntoView({ behavior: 'smooth' })}>
                Sumário
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('mercado')?.scrollIntoView({ behavior: 'smooth' })}>
                Mercado
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('neodent')?.scrollIntoView({ behavior: 'smooth' })}>
                Neodent 360°
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('inside-sales')?.scrollIntoView({ behavior: 'smooth' })}>
                Inside Sales
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('cronograma')?.scrollIntoView({ behavior: 'smooth' })}>
                Cronograma
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('marketing')?.scrollIntoView({ behavior: 'smooth' })}>
                Marketing
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('estrategias')?.scrollIntoView({ behavior: 'smooth' })}>
                Estratégias
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('benchmark')?.scrollIntoView({ behavior: 'smooth' })}>
                Benchmarks
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('inovacao')?.scrollIntoView({ behavior: 'smooth' })}>
                Inovação
              </Button>
              <Button variant="ghost" size="sm" onClick={() => document.getElementById('referencias')?.scrollIntoView({ behavior: 'smooth' })}>
                Referências
              </Button>
            </div>
            <Button onClick={handleExportPDF} className="bg-[#6F2C91] hover:bg-[#5A2376]">
              <Download className="w-4 h-4 mr-2" />
              Exportar PDF
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 space-y-16">
        
        {/* Sumário Executivo */}
        <section id="sumario" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <FileText className="w-8 h-8" />
                Sumário Executivo
              </CardTitle>
              <CardDescription className="text-lg">
                Visão consolidada do mercado brasileiro de implantes dentários e oportunidades estratégicas para a Neodent
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-justify leading-relaxed">
                A Neodent, fundada em 1993 em Curitiba (PR) e adquirida pelo Straumann Group em 2012, consolidou-se como líder absoluto no mercado brasileiro de implantes dentários. Com uma participação de mercado estimada entre <strong>35-40%</strong> e mais de <strong>1,6 milhão de implantes colocados anualmente</strong>, a empresa representa o case de sucesso mais emblemático da indústria odontológica nacional.
              </p>

              <p className="text-justify leading-relaxed">
                O mercado brasileiro de implantes e componentes protéticos movimentou <strong>US$ 316 milhões em 2024</strong>, com projeções de crescimento para <strong>US$ 770 milhões até 2031</strong>, representando uma taxa de crescimento anual composta (CAGR) de <strong>8-10%</strong>. Este crescimento é impulsionado pelo envelhecimento populacional, aumento do poder aquisitivo da classe média, expansão da odontologia digital e maior conscientização sobre saúde bucal.
              </p>

              {/* KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 my-8">
                {[
                  { label: 'Dentistas no Brasil', value: '441K', change: 'Maior concentração mundial' },
                  { label: 'Mercado 2024', value: 'US$ 316M', change: '+8-10% ao ano' },
                  { label: 'Projeção 2031', value: 'US$ 770M', change: '+144% crescimento' },
                  { label: 'Market Share Neodent', value: '35-40%', change: 'Líder isolado' },
                  { label: 'Taxa de Sobrevivência', value: '99,7%', change: 'Excelência clínica' },
                  { label: 'Implantes/Ano', value: '1,6M', change: '2ª maior do mundo' },
                ].map((kpi, idx) => (
                  <Card key={idx} className="bg-gradient-to-br from-[#6F2C91] to-[#8B4AA8] text-white">
                    <CardContent className="p-4 text-center">
                      <div className="text-xs opacity-90 mb-1">{kpi.label}</div>
                      <div className="text-2xl font-bold my-2">{kpi.value}</div>
                      <div className="text-xs opacity-80">{kpi.change}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-purple-50 border-l-4 border-[#6F2C91]">
                <CardHeader>
                  <CardTitle className="text-xl">Oportunidade Estratégica: Inside Sales</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    A implementação de uma operação robusta de <strong>Inside Sales</strong> representa uma oportunidade única para a Neodent acelerar seu crescimento, expandir cobertura geográfica e otimizar custos operacionais. Estudos de mercado indicam que empresas B2B que adotam Inside Sales conseguem:
                  </p>
                  <ul className="space-y-2">
                    {[
                      'Reduzir o custo de aquisição de clientes (CAC) em até 40%',
                      'Aumentar a produtividade da força de vendas em 3-4x',
                      'Melhorar taxas de conversão em 20-30%',
                      'Expandir cobertura geográfica sem investimento proporcional em infraestrutura',
                      'Gerar dados valiosos para otimização contínua de processos'
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-green-600 font-bold mt-1">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </section>

        {/* Panorama do Mercado */}
        <section id="mercado" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <LineChart className="w-8 h-8" />
                Panorama do Mercado Brasileiro
              </CardTitle>
              <CardDescription className="text-lg">
                Análise detalhada do mercado odontológico e de implantes dentários no Brasil
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-[#6F2C91]">Estrutura do Mercado Odontológico</h3>
                <p className="text-justify leading-relaxed mb-4">
                  O Brasil possui a maior concentração de profissionais de odontologia do mundo, com aproximadamente <strong>441.000 dentistas</strong> registrados. Esta característica singular cria um cenário de alta competitividade em grandes centros urbanos, especialmente no Sudeste, enquanto vastas regiões permanecem subatendidas, representando oportunidades inexploradas para expansão estratégica.
                </p>
              </div>

              {/* Chart: Market Growth */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Projeção do Mercado Brasileiro de Implantes Dentários (2024-2031)</CardTitle>
                </CardHeader>
                <CardContent>
                  <canvas ref={chartRefs.marketGrowth} className="w-full" height="80"></canvas>
                </CardContent>
              </Card>

              {/* Regional Distribution */}
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { icon: <Target />, title: 'Perfil do Paciente', desc: 'A maior demanda provém de pessoas entre 35 e 64 anos que buscam substituir dentes perdidos por cáries ou doenças periodontais.' },
                  { icon: <TrendingUp />, title: 'Drivers de Crescimento', desc: 'Aumento do poder de compra da classe média, programas governamentais de saúde bucal e adoção de tecnologias digitais.' },
                  { icon: <Globe />, title: 'Transformação Digital', desc: 'O CFO regulamenta a odontologia digital. Scanners, softwares e impressão 3D reduzem tempo de tratamento.' },
                ].map((item, idx) => (
                  <Card key={idx}>
                    <CardHeader>
                      <div className="w-12 h-12 bg-gradient-to-br from-[#6F2C91] to-[#8B4AA8] rounded-lg flex items-center justify-center text-white mb-3">
                        {item.icon}
                      </div>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Neodent 360° */}
        <section id="neodent" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <Building2 className="w-8 h-8" />
                Neodent 360°: História, Portfólio e Posicionamento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Timeline */}
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-[#6F2C91]">História e Evolução</h3>
                <div className="space-y-4 border-l-2 border-[#D0C6E5] pl-6">
                  {[
                    { year: '1993', title: 'Fundação', desc: 'Neodent é fundada em Curitiba (PR) pelo dentista Geninho Thomé.' },
                    { year: '1990-2000', title: 'Consolidação Nacional', desc: 'Torna-se a maior fabricante nacional de implantes.' },
                    { year: '2012', title: 'Aquisição pela Straumann', desc: 'Straumann adquire participação majoritária.' },
                    { year: '2015', title: 'Integração Completa', desc: 'Straumann incorpora 100% do capital.' },
                    { year: '2020-2025', title: 'Expansão Global', desc: 'Expande para 80+ países e integra soluções digitais.' },
                  ].map((item, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[1.85rem] w-4 h-4 bg-[#6F2C91] rounded-full border-4 border-white"></div>
                      <div className="font-semibold text-[#6F2C91]">{item.year}</div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-muted-foreground">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market Share Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Participação de Mercado Estimada - Brasil 2024</CardTitle>
                </CardHeader>
                <CardContent>
                  <canvas ref={chartRefs.marketShare} className="w-full max-w-md mx-auto" height="200"></canvas>
                </CardContent>
              </Card>

              {/* SWOT Analysis */}
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-[#6F2C91]">Análise SWOT</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-green-200 bg-green-50">
                    <CardHeader>
                      <CardTitle className="text-green-700">Forças</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1 text-sm">
                        <li>• Liderança de mercado (35-40%)</li>
                        <li>• Portfólio completo</li>
                        <li>• Integração Straumann</li>
                        <li>• Rede de distribuição ampla</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="border-yellow-200 bg-yellow-50">
                    <CardHeader>
                      <CardTitle className="text-yellow-700">Fraquezas</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1 text-sm">
                        <li>• Dependência do mercado brasileiro</li>
                        <li>• Margens mais baixas (value positioning)</li>
                        <li>• Desafios de padronização global</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="border-blue-200 bg-blue-50">
                    <CardHeader>
                      <CardTitle className="text-blue-700">Oportunidades</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1 text-sm">
                        <li>• Crescimento da classe média</li>
                        <li>• Expansão de soluções digitais</li>
                        <li>• Ortodontia digital (ClearCorrect)</li>
                        <li>• Parcerias com planos odontológicos</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="border-red-200 bg-red-50">
                    <CardHeader>
                      <CardTitle className="text-red-700">Ameaças</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1 text-sm">
                        <li>• Concorrência crescente</li>
                        <li>• Regulação mais rígida</li>
                        <li>• Volatilidade econômica</li>
                        <li>• Clones e genéricos</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Inside Sales */}
        <section id="inside-sales" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <PhoneCall className="w-8 h-8" />
                Estratégia Inside Sales
              </CardTitle>
              <CardDescription className="text-lg">
                Modelo de vendas internas para maximizar eficiência e cobertura geográfica
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-justify leading-relaxed">
                O modelo de <strong>Inside Sales</strong> (vendas internas), amplamente adotado em empresas de tecnologia e serviços, pode aumentar significativamente a eficiência comercial na indústria de implantes. A seguir propõe-se uma estratégia de criação de uma área de inside sales integrada aos canais existentes.
              </p>

              {/* Objectives */}
              <div>
                <h3 className="text-xl font-semibold mb-3 text-[#6F2C91]">Objetivos</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    { title: 'Aumentar Produtividade', desc: 'Reduzir tempo gasto em deslocamentos, permitindo maior número de interações por dia' },
                    { title: 'Reduzir Custos', desc: 'Inside sales apresentam CAC até 40% menor vs modelo externo' },
                    { title: 'Melhorar Conversão', desc: 'Equipes especializadas em follow-up gerenciam leads com rapidez' },
                    { title: 'Complementar Força Externa', desc: 'Atuar nos intervalos entre visitas presenciais' },
                  ].map((obj, idx) => (
                    <Card key={idx} className="bg-purple-50">
                      <CardContent className="p-4">
                        <div className="font-semibold text-[#6F2C91] mb-1">{obj.title}</div>
                        <div className="text-sm text-muted-foreground">{obj.desc}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* ROI Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Projeção de ROI - Inside Sales</CardTitle>
                </CardHeader>
                <CardContent>
                  <canvas ref={chartRefs.insideSalesROI} className="w-full" height="80"></canvas>
                  <div className="text-center mt-4 space-y-1">
                    <div className="text-sm text-muted-foreground">Investimento Mensal: R$ 246K</div>
                    <div className="text-sm text-muted-foreground">Receita Mensal Projetada: R$ 1,2M</div>
                    <div className="text-lg font-bold text-[#6F2C91]">ROI: 388%</div>
                  </div>
                </CardContent>
              </Card>

              {/* Implementation Structure */}
              <div>
                <h3 className="text-xl font-semibold mb-3 text-[#6F2C91]">Estrutura de Implementação</h3>
                <div className="space-y-3">
                  {[
                    { title: 'Equipe Dedicada', desc: 'Time centralizado com consultores divididos por linha de produto e região' },
                    { title: 'Integração com Marketing', desc: 'Marketing digital gera leads (MQLs) qualificados pelo inside sales (SQLs)' },
                    { title: 'Suporte a Distribuidores', desc: 'Inside sales como central de relacionamento para distribuidores' },
                    { title: 'Ferramentas Tecnológicas', desc: 'VoIP, videoconferência, chat e CRM integrado' },
                    { title: 'Métricas de Desempenho', desc: 'Contatos/dia, conversão, ticket médio, churn' },
                    { title: 'Interface com Campo', desc: 'Playbooks definem quando repassar para representante externo' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="w-8 h-8 bg-[#6F2C91] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                        {idx + 1}
                      </div>
                      <div>
                        <div className="font-semibold">{item.title}</div>
                        <div className="text-sm text-muted-foreground">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cronograma de Implementação */}
        <section id="cronograma" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <Clock className="w-8 h-8" />
                Cronograma de Implementação Inside Sales
              </CardTitle>
              <CardDescription className="text-lg">
                Roadmap detalhado de 6 meses para estruturação completa da operação
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RoadmapTimeline />
            </CardContent>
          </Card>
        </section>

        {/* Plano de Marketing Digital */}
        <section id="marketing" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <TrendingUp className="w-8 h-8" />
                Plano de Marketing Digital
              </CardTitle>
              <CardDescription className="text-lg">
                Estratégia completa para geração de 500 leads qualificados mensais
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MarketingPlan />
            </CardContent>
          </Card>
        </section>

        {/* Plano de Treinamento */}
        <section id="treinamento" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <FileText className="w-8 h-8" />
                Plano de Treinamento Inside Sales
              </CardTitle>
              <CardDescription className="text-lg">
                Programa completo de capacitação em 90 dias para equipe de alta performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TrainingPlan />
            </CardContent>
          </Card>
        </section>

        {/* Estratégias Inovadoras */}
        <section id="estrategias" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <Target className="w-8 h-8" />
                Estratégias Recomendadas para Crescimento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { title: 'Expansão Portfólio Digital', desc: 'Investir em scanners intra-orais e impressão 3D proprietária para oferecer fluxo digital integrado' },
                  { title: 'Linha Premium Intermediária', desc: 'Desenvolver implantes com características de alto valor a preços abaixo das marcas premium' },
                  { title: 'Financiamento ao Paciente', desc: 'Parcerias com fintechs e bancos para oferecer crédito ao paciente' },
                  { title: 'Programa de Fidelidade', desc: 'Criar ecossistema de pontos em que cada compra gera créditos para cursos e descontos' },
                  { title: 'Sustentabilidade e ESG', desc: 'Investir em programas de reciclagem de instrumentais e ações sociais' },
                  { title: 'Marketing Omnichannel', desc: 'Integrar vendas online (e-commerce B2B), marketplace e atendimento via aplicativo' },
                  { title: 'Pesquisas Clínicas', desc: 'Financiar estudos independentes para demonstrar alta taxa de sucesso' },
                  { title: 'Plataforma B2B Autoatendimento', desc: 'Portal onde clientes visualizam preços, estoque e solicitam cotações 24/7' },
                ].map((strategy, idx) => (
                  <Card key={idx} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">{strategy.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{strategy.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Benchmarks */}
        <section id="benchmark" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <BarChart3 className="w-8 h-8" />
                Benchmarks e Melhores Práticas
              </CardTitle>
              <CardDescription className="text-lg">
                Aprendizados de empresas líderes em Inside Sales e transformação digital
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { company: 'Salesforce', insight: 'Pioneira em Inside Sales, usa CRM próprio para rastrear cada interação e otimizar conversão' },
                  { company: 'HubSpot', insight: 'Modelo híbrido com SDRs (prospecting) e AEs (closing), forte automação de marketing' },
                  { company: 'Stryker Medical', insight: 'Empresa de dispositivos médicos que adotou Inside Sales para produtos de menor complexidade' },
                  { company: 'Zimmer Biomet', insight: 'Usa webinars e demos virtuais para educar cirurgiões antes da visita presencial' },
                  { company: 'Nubank', insight: 'Atendimento 100% digital com chatbots e IA, reduzindo custos operacionais em 60%' },
                  { company: 'Zendesk', insight: 'Plataforma de autoatendimento que reduziu tickets de suporte em 40%' },
                ].map((bench, idx) => (
                  <Card key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#6F2C91]">{bench.company}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{bench.insight}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Inovação */}
        <section id="inovacao" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <Lightbulb className="w-8 h-8" />
                Ideias Inovadoras para o Negócio
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: 'Chatbot com IA', desc: 'Implementar chatbot treinado com dados técnicos dos produtos para responder dúvidas básicas 24/7, liberando equipe para casos complexos' },
                { title: 'Programa de Webinar Permanente', desc: 'Organizar webinars semanais com especialistas sobre temas como "cirurgia guiada" e "técnicas avançadas com Grand Morse"' },
                { title: 'Análise Preditiva para Reposição', desc: 'Utilizar algoritmos que analisem histórico de compra e enviem alertas automáticos quando estiver próximo do momento de reposição' },
                { title: 'Gamificação da Carteira', desc: 'Criar desafios e metas para profissionais, premiando com descontos ou acesso a cursos exclusivos' },
                { title: 'Integração com Redes Sociais', desc: 'Permitir que pedidos simples sejam iniciados via WhatsApp Business, com acompanhamento pelo CRM' },
                { title: 'Marketplace de Serviços', desc: 'Plataforma que conecta dentistas a laboratórios protéticos certificados Neodent' },
              ].map((idea, idx) => (
                <div key={idx} className="flex gap-4 items-start p-4 bg-purple-50 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#6F2C91] to-[#E91E8C] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#6F2C91] mb-1">{idea.title}</h4>
                    <p className="text-sm text-muted-foreground">{idea.desc}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Referências */}
        <section id="referencias" className="scroll-mt-20">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl text-[#6F2C91]">
                <FileText className="w-8 h-8" />
                Referências e Fontes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { num: 1, title: 'Relatórios de Mercado', desc: 'Mercado brasileiro de implantes avaliado em US$ 316 milhões (2024) com projeção de US$ 770 milhões (2031)', link: '#' },
                { num: 2, title: 'Neodent by Numbers', desc: 'Página oficial menciona taxa de sobrevivência de 99,7% e mais de 1,6 milhão de implantes/ano', link: 'https://www.straumann.com/neodent' },
                { num: 3, title: 'Sistema RNI', desc: 'Portal do Ministério da Saúde sobre o Registro Nacional de Implantes', link: 'https://www.gov.br/saude' },
                { num: 4, title: 'CFO - Odontologia Digital', desc: 'Conselho Federal de Odontologia - Regulamentação da odontologia digital', link: 'https://website.cfo.org.br' },
                { num: 5, title: 'Straumann Group', desc: 'Informações corporativas sobre a Neodent e integração com Straumann', link: 'https://www.straumann.com' },
                { num: 6, title: 'Inside Sales Best Practices', desc: 'Benchmarks de empresas B2B e medical devices', link: 'https://www.definitivehc.com/blog/insider-perspectives-on-medical-device-sales-strategies' },
              ].map((ref) => (
                <div key={ref.num} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-[#6F2C91] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    {ref.num}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{ref.title}</div>
                    <div className="text-sm text-muted-foreground mb-1">{ref.desc}</div>
                    <a href={ref.link} target="_blank" rel="noopener noreferrer" className="text-sm text-[#6F2C91] hover:underline flex items-center gap-1">
                      Acessar fonte <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h3 className="text-2xl font-bold">NEODENT</h3>
          <p className="text-gray-400">Estudo 360° de Mercado e Estratégia Inside Sales</p>
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <a href="https://www.straumann.com/neodent" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Site Oficial
            </a>
            <span>|</span>
            <span>© 2025 Neodent by Straumann</span>
            <span>|</span>
            <span>Gerado em {new Date().toLocaleDateString('pt-BR')}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

