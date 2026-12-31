import React from 'react'
import Documento from '@/components/site/Documento'

const SECOES = [
  {
    id: 'introducao', titulo: 'Introdução', corpo: (
      <>
        <p>
          A <strong>Moisés Nunes Comunicação Visual</strong> ("nós", "nosso" ou "empresa") está comprometida em proteger a sua privacidade e garantir a segurança dos seus dados pessoais. Esta Política de Privacidade descreve como coletamos, usamos, processamos e divulgamos suas informações quando você utiliza nosso site e nossos serviços.
        </p>
        <p>
          Ao acessar nosso site ou utilizar nossos serviços, você concorda com as práticas descritas nesta política. Este documento foi elaborado em estrita conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018).
        </p>
      </>
    ),
  },
  {
    id: 'coleta', titulo: 'Informações que coletamos', corpo: (
      <>
        <p>
          Coletamos diferentes tipos de informações para fornecer e melhorar nossos serviços:
        </p>
        <ul>
          <li><strong>Dados de Contato:</strong> Nome, endereço de e-mail, número de telefone e nome da empresa, fornecidos voluntariamente ao preencher formulários de orçamento ou contato.</li>
          <li><strong>Dados de Navegação:</strong> Endereço IP, tipo de navegador, páginas visitadas, tempo gasto no site e outras estatísticas de diagnóstico.</li>
          <li><strong>Dados de Interação:</strong> Informações sobre como você interage com nossos anúncios e campanhas de marketing.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'uso', titulo: 'Como usamos suas informações', corpo: (
      <>
        <p>
          Utilizamos as informações coletadas para as seguintes finalidades:
        </p>
        <ul>
          <li>Fornecer, operar e manter nossos serviços de comunicação visual.</li>
          <li>Processar orçamentos e responder às suas dúvidas e solicitações.</li>
          <li>Melhorar, personalizar e expandir nosso site e ofertas.</li>
          <li>Compreender e analisar como você usa nosso site.</li>
          <li>Desenvolver novos produtos, serviços, recursos e funcionalidades.</li>
          <li>Comunicar-nos com você para fins de atendimento ao cliente, atualizações e marketing (com seu consentimento).</li>
          <li>Encontrar e prevenir fraudes.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'compartilhamento', titulo: 'Compartilhamento de dados', corpo: (
      <>
        <p>
          Não vendemos, alugamos ou comercializamos suas informações pessoais. Podemos compartilhar seus dados apenas nas seguintes situações:
        </p>
        <ul>
          <li><strong>Provedores de Serviço:</strong> Compartilhamos dados com empresas terceirizadas que facilitam nosso serviço (ex: hospedagem de site, análise de dados, atendimento ao cliente).</li>
          <li><strong>Parceiros de Marketing:</strong> Plataformas como META (Facebook/Instagram) para fins de publicidade direcionada e análise de métricas.</li>
          <li><strong>Obrigação Legal:</strong> Quando exigido por lei, intimação ou processo legal semelhante.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'cookies', titulo: 'Cookies e tecnologias de rastreamento', corpo: (
      <>
        <p>
          Utilizamos cookies e tecnologias de rastreamento semelhantes para rastrear a atividade em nosso site e armazenar certas informações.
        </p>
        <div>
          <h3>Pixel do Facebook (META) e Rastreamento de Conversão</h3>
          <p>
            Nosso site utiliza o Pixel do Facebook, uma ferramenta de análise da META Platforms, Inc. Esta ferramenta nos permite rastrear o comportamento dos usuários após clicarem em um anúncio do Facebook ou Instagram, medindo a eficácia de nossas campanhas publicitárias (rastreamento de conversão).
            </p>
        <p>
            Os dados coletados através do Pixel são anônimos para nós, mas são armazenados e processados pela META, que pode vincular essas informações à sua conta na rede social e utilizá-las para seus próprios fins promocionais, de acordo com a Política de Uso de Dados da META.
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'direitos', titulo: 'Seus direitos (LGPD)', corpo: (
      <>
        <p>
          Em conformidade com a Lei Geral de Proteção de Dados (LGPD), você possui os seguintes direitos em relação aos seus dados pessoais:
        </p>
        <ul>
          <li><strong>Confirmação e Acesso:</strong> Direito de confirmar a existência de tratamento e acessar seus dados.</li>
          <li><strong>Correção:</strong> Direito de corrigir dados incompletos, inexatos ou desatualizados.</li>
          <li><strong>Anonimização, Bloqueio ou Eliminação:</strong> Direito de solicitar a exclusão de dados desnecessários ou tratados em desconformidade com a lei.</li>
          <li><strong>Portabilidade:</strong> Direito de solicitar a transferência dos seus dados a outro fornecedor de serviço.</li>
          <li><strong>Revogação do Consentimento:</strong> Direito de revogar o consentimento a qualquer momento, sem afetar a legalidade do tratamento realizado anteriormente.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'seguranca', titulo: 'Segurança dos dados', corpo: (
      <>
        <p>
          A segurança dos seus dados é importante para nós. Implementamos medidas técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, lembre-se de que nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro.
        </p>
      </>
    ),
  },
  {
    id: 'retencao', titulo: 'Retenção de dados', corpo: (
      <>
        <p>
          Reteremos suas informações pessoais apenas pelo tempo necessário para os fins definidos nesta Política de Privacidade. Reteremos e usaremos suas informações na medida do necessário para cumprir nossas obrigações legais, resolver disputas e aplicar nossas políticas.
        </p>
      </>
    ),
  },
  {
    id: 'terceiros', titulo: 'Links para políticas de terceiros', corpo: (
      <>
        <p>
          Nosso site pode conter links para outros sites que não são operados por nós. Se você clicar em um link de terceiros, será direcionado para o site desse terceiro. Recomendamos fortemente que você revise a Política de Privacidade de todos os sites que visitar.
        </p>
        <div>
          <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
            Política de Privacidade da META (Facebook/Instagram)
          </a>
        </div>
      </>
    ),
  },
  {
    id: 'contato', titulo: 'Contato', corpo: (
      <>
        <p>
          Se você tiver alguma dúvida sobre esta Política de Privacidade ou desejar exercer seus direitos sob a LGPD, entre em contato com nosso Encarregado de Proteção de Dados (DPO) através dos seguintes canais:
        </p>
        <div>
          <p>Moisés Nunes Comunicação Visual</p>
          <p><strong>E-mail:</strong> <a href="mailto:moises.nunes.cvisual@outlook.com">moises.nunes.cvisual@outlook.com</a></p>
          <p><strong>Telefone:</strong> <a href="tel:+5584921768017">(84) 92176-8017</a></p>
          <p><strong>Endereço:</strong> Pau dos Ferros, RN - Brasil</p>
        </div>
      </>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <Documento
      titulo="Política de Privacidade"
      resumo="Entenda como a Moisés Nunes Comunicação Visual coleta, usa e protege suas informações pessoais em conformidade com a LGPD."
      descricao="Política de Privacidade e Proteção de Dados da Moisés Nunes Comunicação Visual. Saiba como tratamos seus dados em conformidade com a LGPD."
      vigencia="15 de maio de 2026"
      secoes={SECOES}
    />
  )
}
