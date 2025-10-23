import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Target, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Mail, 
  Search, 
  Share2, 
  Video,
  FileText,
  Smartphone,
  BarChart3
} from "lucide-react";

export default function MarketingPlan() {
  return (
    <div className="space-y-6">
      {/* Overview */}
      <Card className="bg-gradient-to-br from-[#6F2C91] to-[#8B4AA8] text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Plano de Marketing Digital para Geração de Leads</CardTitle>
          <CardDescription className="text-white/90">
            Estratégia completa para alimentar o funil de Inside Sales com leads qualificados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: 'Meta de Leads/Mês', value: '500 MQLs', icon: <Users /> },
              { label: 'Taxa de Conversão SQL', value: '40%', icon: <TrendingUp /> },
              { label: 'CAC Projetado', value: 'R$ 180', icon: <DollarSign /> },
              { label: 'Investimento Mensal', value: 'R$ 90K', icon: <Target /> },
            ].map((metric, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
                <div className="flex justify-center mb-2">{metric.icon}</div>
                <div className="text-sm opacity-90">{metric.label}</div>
                <div className="text-2xl font-bold mt-1">{metric.value}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Estratégias por Canal */}
      <Tabs defaultValue="seo" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="sem">SEM/PPC</TabsTrigger>
          <TabsTrigger value="social">Social Media</TabsTrigger>
          <TabsTrigger value="content">Conteúdo</TabsTrigger>
          <TabsTrigger value="email">E-mail</TabsTrigger>
          <TabsTrigger value="automation">Automação</TabsTrigger>
        </TabsList>

        {/* SEO */}
        <TabsContent value="seo">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#6F2C91] to-[#8B4AA8] rounded-lg flex items-center justify-center text-white">
                  <Search className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>SEO - Search Engine Optimization</CardTitle>
                  <CardDescription>Posicionamento orgânico no Google para termos estratégicos</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2 text-[#6F2C91]">Palavras-chave Prioritárias</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'implantes dentários preço',
                    'implante dentário curitiba',
                    'neodent helix gm',
                    'implante osseointegrado',
                    'curso implantodontia',
                    'componentes protéticos',
                    'scanner intraoral',
                    'cirurgia guiada implantes'
                  ].map((kw, idx) => (
                    <Badge key={idx} variant="outline">{kw}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-[#6F2C91]">Ações e Táticas</h4>
                <ul className="space-y-2">
                  {[
                    { action: 'Blog técnico com 8 artigos/mês', detail: 'Casos clínicos, técnicas cirúrgicas, comparativos de produtos' },
                    { action: 'Otimização on-page', detail: 'Meta tags, schema markup, velocidade de carregamento' },
                    { action: 'Link building', detail: 'Parcerias com portais odontológicos (Dental Tribune, Odonto Magazine)' },
                    { action: 'SEO local', detail: 'Google Meu Negócio otimizado para distribuidores' },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-[#6F2C91] font-bold mt-1">✓</span>
                      <div>
                        <span className="font-medium">{item.action}:</span>
                        <span className="text-muted-foreground ml-1">{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">Investimento Mensal</div>
                    <div className="text-sm text-muted-foreground">Agência SEO + Redação + Ferramentas</div>
                  </div>
                  <div className="text-2xl font-bold text-[#6F2C91]">R$ 15.000</div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-[#6F2C91]">Ferramentas Recomendadas</h4>
                <div className="grid md:grid-cols-3 gap-3">
                  {[
                    { tool: 'SEMrush', cost: 'R$ 600/mês', desc: 'Pesquisa de palavras-chave e análise de concorrentes' },
                    { tool: 'Ahrefs', cost: 'R$ 500/mês', desc: 'Monitoramento de backlinks e autoridade de domínio' },
                    { tool: 'Google Search Console', cost: 'Gratuito', desc: 'Monitoramento de performance orgânica' },
                  ].map((item, idx) => (
                    <Card key={idx} className="bg-white">
                      <CardContent className="p-4">
                        <div className="font-semibold text-sm">{item.tool}</div>
                        <div className="text-xs text-[#6F2C91] font-medium my-1">{item.cost}</div>
                        <div className="text-xs text-muted-foreground">{item.desc}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SEM/PPC */}
        <TabsContent value="sem">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#E91E8C] to-[#D0C6E5] rounded-lg flex items-center justify-center text-white">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>SEM/PPC - Mídia Paga</CardTitle>
                  <CardDescription>Google Ads, Facebook Ads e LinkedIn Ads para geração imediata de leads</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  {
                    platform: 'Google Ads',
                    budget: 'R$ 35.000/mês',
                    campaigns: [
                      'Search: palavras-chave de alta intenção',
                      'Display: remarketing para visitantes do site',
                      'YouTube: vídeos de casos clínicos'
                    ],
                    kpis: 'CPC: R$ 8-12 | CTR: 4-6% | Conv: 12-15%'
                  },
                  {
                    platform: 'Facebook/Instagram Ads',
                    budget: 'R$ 20.000/mês',
                    campaigns: [
                      'Lead Ads: formulários nativos',
                      'Carousel: portfólio de produtos',
                      'Stories: depoimentos de dentistas'
                    ],
                    kpis: 'CPL: R$ 45-60 | CTR: 2-3% | Conv: 8-10%'
                  },
                  {
                    platform: 'LinkedIn Ads',
                    budget: 'R$ 15.000/mês',
                    campaigns: [
                      'Sponsored Content: artigos técnicos',
                      'InMail: convites para webinars',
                      'Segmentação: dentistas, implantodontistas'
                    ],
                    kpis: 'CPL: R$ 80-100 | CTR: 1-2% | Conv: 15-20%'
                  },
                ].map((platform, idx) => (
                  <Card key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50">
                    <CardHeader>
                      <CardTitle className="text-lg">{platform.platform}</CardTitle>
                      <Badge className="w-fit bg-[#6F2C91] text-white">{platform.budget}</Badge>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <div className="text-sm font-semibold mb-1">Campanhas:</div>
                        <ul className="text-xs space-y-1">
                          {platform.campaigns.map((camp, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className="text-[#6F2C91]">•</span>
                              <span>{camp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="text-xs bg-white p-2 rounded">
                        <span className="font-semibold">KPIs:</span> {platform.kpis}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">Investimento Total em Mídia Paga</div>
                    <div className="text-sm text-muted-foreground">Google + Meta + LinkedIn</div>
                  </div>
                  <div className="text-2xl font-bold text-[#6F2C91]">R$ 70.000/mês</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Media */}
        <TabsContent value="social">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#6F2C91] to-[#E91E8C] rounded-lg flex items-center justify-center text-white">
                  <Share2 className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Social Media Orgânico</CardTitle>
                  <CardDescription>Construção de autoridade e engajamento nas redes sociais</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    platform: 'Instagram',
                    frequency: '5 posts/semana',
                    content: ['Casos clínicos antes/depois', 'Dicas técnicas em carrossel', 'Reels educativos', 'Stories diários'],
                    goal: '50K seguidores em 6 meses'
                  },
                  {
                    platform: 'LinkedIn',
                    frequency: '3 posts/semana',
                    content: ['Artigos técnicos', 'Webinars e eventos', 'Conquistas e cases', 'Vagas e cultura'],
                    goal: '30K seguidores em 6 meses'
                  },
                  {
                    platform: 'YouTube',
                    frequency: '2 vídeos/semana',
                    content: ['Tutoriais cirúrgicos', 'Entrevistas com especialistas', 'Lançamentos de produtos', 'FAQ técnico'],
                    goal: '20K inscritos em 6 meses'
                  },
                  {
                    platform: 'Facebook',
                    frequency: '3 posts/semana',
                    content: ['Grupos de dentistas', 'Lives com especialistas', 'Promoções exclusivas', 'Depoimentos'],
                    goal: 'Grupo com 10K membros'
                  },
                ].map((social, idx) => (
                  <Card key={idx}>
                    <CardHeader>
                      <CardTitle className="text-lg text-[#6F2C91]">{social.platform}</CardTitle>
                      <Badge variant="outline">{social.frequency}</Badge>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <div className="text-sm font-semibold mb-1">Conteúdo:</div>
                        <ul className="text-xs space-y-1">
                          {social.content.map((item, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className="text-[#6F2C91]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="text-xs bg-purple-50 p-2 rounded font-medium">
                        Meta: {social.goal}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">Investimento Mensal</div>
                    <div className="text-sm text-muted-foreground">Social Media Manager + Designer + Videomaker</div>
                  </div>
                  <div className="text-2xl font-bold text-[#6F2C91]">R$ 25.000</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Content Marketing */}
        <TabsContent value="content">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8B4AA8] to-[#D0C6E5] rounded-lg flex items-center justify-center text-white">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Marketing de Conteúdo</CardTitle>
                  <CardDescription>Materiais ricos para nutrição e conversão de leads</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    type: 'E-books',
                    examples: [
                      'Guia Completo de Implantodontia Digital',
                      'Protocolos de Cirurgia Guiada',
                      '10 Casos Clínicos de Sucesso com Neodent'
                    ],
                    frequency: '2/mês',
                    cost: 'R$ 3.000/unidade'
                  },
                  {
                    type: 'Webinars',
                    examples: [
                      'Técnicas Avançadas com Helix GM',
                      'Carga Imediata: Mitos e Verdades',
                      'Odontologia Digital na Prática'
                    ],
                    frequency: '4/mês',
                    cost: 'R$ 2.000/evento'
                  },
                  {
                    type: 'Whitepapers',
                    examples: [
                      'Estudo de Longevidade de Implantes Neodent',
                      'ROI da Odontologia Digital',
                      'Análise Comparativa de Conexões Protéticas'
                    ],
                    frequency: '1/mês',
                    cost: 'R$ 5.000/unidade'
                  },
                  {
                    type: 'Infográficos',
                    examples: [
                      'Anatomia do Implante Perfeito',
                      'Fluxo Digital: Do Scanner à Prótese',
                      'Mercado de Implantes no Brasil'
                    ],
                    frequency: '4/mês',
                    cost: 'R$ 800/unidade'
                  },
                ].map((content, idx) => (
                  <Card key={idx} className="bg-gradient-to-br from-purple-50 to-white">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg text-[#6F2C91]">{content.type}</CardTitle>
                        <Badge variant="outline">{content.frequency}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <div className="text-sm font-semibold mb-1">Exemplos:</div>
                        <ul className="text-xs space-y-1">
                          {content.examples.map((ex, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className="text-[#6F2C91]">•</span>
                              <span>{ex}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="text-sm font-medium text-[#6F2C91]">
                        Custo: {content.cost}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">Investimento Mensal em Conteúdo</div>
                    <div className="text-sm text-muted-foreground">E-books + Webinars + Whitepapers + Infográficos</div>
                  </div>
                  <div className="text-2xl font-bold text-[#6F2C91]">R$ 20.000</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* E-mail Marketing */}
        <TabsContent value="email">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#6F2C91] to-[#8B4AA8] rounded-lg flex items-center justify-center text-white">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>E-mail Marketing</CardTitle>
                  <CardDescription>Nutrição de leads e relacionamento contínuo</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-3 text-[#6F2C91]">Fluxos de Nutrição</h4>
                <div className="space-y-3">
                  {[
                    {
                      flow: 'Boas-vindas (5 e-mails)',
                      trigger: 'Download de material rico',
                      emails: ['Apresentação Neodent', 'Portfólio de produtos', 'Casos de sucesso', 'Convite para webinar', 'Oferta especial']
                    },
                    {
                      flow: 'Nutrição de leads frios (8 e-mails)',
                      trigger: 'Lead sem interação há 30 dias',
                      emails: ['Novidades do setor', 'Dica técnica', 'E-book gratuito', 'Convite para evento', 'Case clínico', 'Promoção', 'Pesquisa de interesse', 'Última chance']
                    },
                    {
                      flow: 'Pós-webinar (3 e-mails)',
                      trigger: 'Participação em webinar',
                      emails: ['Agradecimento + gravação', 'Material complementar', 'Agendamento de demo']
                    },
                  ].map((flow, idx) => (
                    <Card key={idx} className="bg-purple-50">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-semibold text-[#6F2C91]">{flow.flow}</div>
                          <Badge variant="outline" className="text-xs">{flow.trigger}</Badge>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {flow.emails.map((email, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {i + 1}. {email}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-[#6F2C91]">Ferramentas Recomendadas</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    { tool: 'RD Station', cost: 'R$ 2.500/mês', desc: 'Automação de marketing completa, integração com CRM' },
                    { tool: 'HubSpot', cost: 'R$ 3.800/mês', desc: 'Plataforma all-in-one com CRM gratuito integrado' },
                  ].map((item, idx) => (
                    <Card key={idx}>
                      <CardContent className="p-4">
                        <div className="font-semibold">{item.tool}</div>
                        <div className="text-sm text-[#6F2C91] font-medium my-1">{item.cost}</div>
                        <div className="text-xs text-muted-foreground">{item.desc}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">Investimento Mensal</div>
                    <div className="text-sm text-muted-foreground">Plataforma + Copywriter + Designer</div>
                  </div>
                  <div className="text-2xl font-bold text-[#6F2C91]">R$ 10.000</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Automação */}
        <TabsContent value="automation">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#E91E8C] to-[#8B4AA8] rounded-lg flex items-center justify-center text-white">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle>Automação e Ferramentas</CardTitle>
                  <CardDescription>Stack tecnológico para otimização de processos</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  {
                    category: 'CRM',
                    tools: [
                      { name: 'HubSpot CRM', cost: 'Gratuito' },
                      { name: 'Salesforce', cost: 'R$ 400/usuário' },
                      { name: 'Pipedrive', cost: 'R$ 150/usuário' },
                    ],
                    recommended: 'HubSpot CRM'
                  },
                  {
                    category: 'Automação de Marketing',
                    tools: [
                      { name: 'RD Station', cost: 'R$ 2.500/mês' },
                      { name: 'HubSpot Marketing', cost: 'R$ 3.800/mês' },
                      { name: 'ActiveCampaign', cost: 'R$ 800/mês' },
                    ],
                    recommended: 'RD Station'
                  },
                  {
                    category: 'Analytics',
                    tools: [
                      { name: 'Google Analytics 4', cost: 'Gratuito' },
                      { name: 'Hotjar', cost: 'R$ 500/mês' },
                      { name: 'Mixpanel', cost: 'R$ 1.200/mês' },
                    ],
                    recommended: 'GA4 + Hotjar'
                  },
                  {
                    category: 'Chatbot',
                    tools: [
                      { name: 'Drift', cost: 'R$ 2.000/mês' },
                      { name: 'Intercom', cost: 'R$ 1.500/mês' },
                      { name: 'ManyChat', cost: 'R$ 300/mês' },
                    ],
                    recommended: 'Intercom'
                  },
                  {
                    category: 'Landing Pages',
                    tools: [
                      { name: 'Unbounce', cost: 'R$ 800/mês' },
                      { name: 'Leadpages', cost: 'R$ 600/mês' },
                      { name: 'Instapage', cost: 'R$ 1.000/mês' },
                    ],
                    recommended: 'Unbounce'
                  },
                  {
                    category: 'Webinars',
                    tools: [
                      { name: 'Zoom Webinar', cost: 'R$ 600/mês' },
                      { name: 'GoToWebinar', cost: 'R$ 800/mês' },
                      { name: 'Demio', cost: 'R$ 700/mês' },
                    ],
                    recommended: 'Zoom Webinar'
                  },
                ].map((cat, idx) => (
                  <Card key={idx} className="bg-gradient-to-br from-purple-50 to-white">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#6F2C91]">{cat.category}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="space-y-1">
                        {cat.tools.map((tool, i) => (
                          <div key={i} className="flex justify-between text-xs">
                            <span>{tool.name}</span>
                            <span className="text-muted-foreground">{tool.cost}</span>
                          </div>
                        ))}
                      </div>
                      <Badge className="w-full justify-center bg-[#6F2C91] text-white">
                        ✓ {cat.recommended}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">Investimento Total em Ferramentas</div>
                    <div className="text-sm text-muted-foreground">Stack completo de automação e analytics</div>
                  </div>
                  <div className="text-2xl font-bold text-[#6F2C91]">R$ 12.000/mês</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Budget Summary */}
      <Card className="bg-gradient-to-br from-[#6F2C91] to-[#8B4AA8] text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Resumo de Investimento em Marketing Digital</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { item: 'SEO (Agência + Redação + Ferramentas)', value: 'R$ 15.000' },
              { item: 'SEM/PPC (Google + Meta + LinkedIn)', value: 'R$ 70.000' },
              { item: 'Social Media (Equipe + Produção)', value: 'R$ 25.000' },
              { item: 'Marketing de Conteúdo (E-books + Webinars + Whitepapers)', value: 'R$ 20.000' },
              { item: 'E-mail Marketing (Plataforma + Equipe)', value: 'R$ 10.000' },
              { item: 'Ferramentas e Automação', value: 'R$ 12.000' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center py-2 border-b border-white/20">
                <span>{item.item}</span>
                <span className="font-bold text-lg">{item.value}</span>
              </div>
            ))}
            <div className="flex justify-between items-center pt-4 text-2xl font-bold">
              <span>TOTAL MENSAL</span>
              <span>R$ 152.000</span>
            </div>
            <div className="flex justify-between items-center text-lg">
              <span>TOTAL ANUAL</span>
              <span>R$ 1.824.000</span>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
              <div className="text-sm opacity-90">Meta de Leads/Mês</div>
              <div className="text-3xl font-bold mt-1">500 MQLs</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
              <div className="text-sm opacity-90">Custo por Lead (CPL)</div>
              <div className="text-3xl font-bold mt-1">R$ 304</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
              <div className="text-sm opacity-90">SQLs para Inside Sales</div>
              <div className="text-3xl font-bold mt-1">200/mês</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

