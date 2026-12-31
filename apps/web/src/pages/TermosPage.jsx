import React from 'react'
import Documento from '@/components/site/Documento'

const SECOES = [
  {
    id: 'introducao', titulo: 'Introdução e aceitação dos termos', corpo: (
      <>
        <p>
          Bem-vindo à <strong>Moisés Nunes Comunicação Visual</strong>. Ao acessar e utilizar nosso site, bem como ao contratar nossos serviços de comunicação visual, você expressamente concorda e aceita todos os termos e condições descritos neste documento.
        </p>
        <p>
          Caso não concorde com qualquer parte destes Termos de Uso, solicitamos que não utilize nossos serviços ou acesse nosso site. Estes termos constituem um acordo legal vinculativo entre você ("Cliente" ou "Usuário") e a nossa empresa.
        </p>
      </>
    ),
  },
  {
    id: 'definicoes', titulo: 'Definições e interpretações', corpo: (
      <>
        <ul>
          <li><strong>Serviços:</strong> Inclui todos os trabalhos de comunicação visual, fachadas em ACM, impressão digital, cortes a laser, router CNC, fardamentos, brindes e qualquer outro produto oferecido pela empresa.</li>
          <li><strong>Cliente:</strong> Qualquer pessoa física ou jurídica que contrate nossos serviços ou solicite orçamentos.</li>
          <li><strong>Site:</strong> Nossa plataforma online acessível através do domínio moisesnunes.com.br (ou domínios relacionados).</li>
          <li><strong>Projeto Final:</strong> A arte, peça física, fachada ou material impresso entregue como conclusão do serviço contratado.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'uso', titulo: 'Uso do site', corpo: (
      <>
        <p>
          Você concorda em usar nosso site apenas para fins legais e de maneira que não infrinja os direitos de terceiros, nem restrinja ou iniba o uso e usufruto do site por qualquer outra pessoa. Atividades proibidas incluem (mas não se limitam a):
        </p>
        <ul>
          <li>Tentativas de acesso não autorizado aos nossos sistemas.</li>
          <li>Uso de robôs, spiders, scrapers ou outros meios automatizados para acessar o site.</li>
          <li>Cópia, distribuição ou divulgação de qualquer parte do site sem permissão expressa.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'propriedade', titulo: 'Propriedade intelectual', corpo: (
      <>
        <p>
          Todo o conteúdo presente no site (textos, gráficos, logotipos, ícones, imagens e softwares) é de propriedade exclusiva da Moisés Nunes Comunicação Visual ou de seus fornecedores de conteúdo, e é protegido pelas leis de direitos autorais brasileiras e internacionais. O uso não autorizado desse material constitui violação de nossos direitos.
        </p>
      </>
    ),
  },
  {
    id: 'conteudo', titulo: 'Conteúdo do usuário', corpo: (
      <>
        <p>
          Ao nos fornecer imagens, logotipos, textos ou quaisquer outros materiais para a execução de um serviço, o Cliente garante que possui todos os direitos autorais, licenças e permissões necessárias para o uso desses materiais. A Moisés Nunes Comunicação Visual não se responsabiliza por infrações de direitos autorais causadas por arquivos enviados pelo Cliente.
        </p>
      </>
    ),
  },
  {
    id: 'direitos', titulo: 'Direitos sobre trabalhos e projetos', corpo: (
      <>
        <p>
          Salvo acordo prévio em contrato específico, os arquivos editáveis (projetos fontes, vetores, arquivos de modelagem 3D) criados pela nossa equipe permanecem sob propriedade intelectual da Moisés Nunes Comunicação Visual. O Cliente adquire o produto final (material impresso, letreiro físico, fachada instalada) ou a licença de uso das artes finais aprovadas.
        </p>
      </>
    ),
  },
  {
    id: 'portfolio', titulo: 'Uso de portfólio e galeria', corpo: (
      <>
        <p>
          Reservamo-nos o direito de fotografar os projetos executados e instalados e utilizar essas imagens em nosso portfólio, site, redes sociais e materiais promocionais, para fins de demonstração da nossa capacidade técnica. Caso o projeto contenha informações confidenciais não lançadas ao público, o Cliente deve nos notificar formalmente antes da conclusão.
        </p>
      </>
    ),
  },
  {
    id: 'pagamento', titulo: 'Políticas de pagamento', corpo: (
      <>
        <p>
          As condições de pagamento serão especificadas no orçamento aprovado. Em regra geral, os projetos são iniciados mediante o pagamento de um sinal (entrada) de 50%, com o saldo remanescente pago na entrega ou instalação do material. Atrasos no pagamento do sinal resultarão no adiamento do cronograma de produção.
        </p>
      </>
    ),
  },
  {
    id: 'confidencialidade', titulo: 'Confidencialidade de projetos', corpo: (
      <>
        <p>
          Comprometemo-nos a manter total sigilo sobre projetos, lançamentos e campanhas de clientes que não tenham sido veiculados ao público. Caso seja necessário assinar um Acordo de Não Divulgação (NDA), este deverá ser apresentado pelo Cliente no momento da solicitação de orçamento.
        </p>
      </>
    ),
  },
  {
    id: 'responsabilidades', titulo: 'Responsabilidades do cliente', corpo: (
      <>
        <p>
          É de inteira responsabilidade do Cliente:
        </p>
        <ul>
          <li>Revisar minuciosamente textos, cores e dimensões nas provas digitais antes de autorizar a produção física.</li>
          <li>Garantir a veracidade e legalidade das informações a serem veiculadas.</li>
          <li>Providenciar autorizações municipais e alvarás necessários para instalação de fachadas e tótens.</li>
          <li>Garantir infraestrutura adequada (energia elétrica, alvenaria) no local de instalação para recebimento dos letreiros.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'limitacao', titulo: 'Limitação de responsabilidade', corpo: (
      <>
        <p>
          Em nenhuma hipótese a Moisés Nunes Comunicação Visual será responsável por danos indiretos, lucros cessantes ou interrupções de negócios resultantes de atrasos justificados na entrega, falhas técnicas imprevistas, ou problemas de força maior. Nossa responsabilidade máxima limita-se ao valor total pago pelo projeto em questão.
        </p>
      </>
    ),
  },
  {
    id: 'isencao', titulo: 'Isenção de garantias', corpo: (
      <>
        <p>
          Embora utilizemos materiais de primeira linha e técnicas especializadas, pequenas variações de cores entre a tela (RGB) e a impressão física (CMYK), bem como dilatações naturais de materiais como ACM devido a intempéries climáticas, são características físicas da produção e não são consideradas defeitos, estando isentas de substituição gratuita.
        </p>
      </>
    ),
  },
  {
    id: 'indenizacao', titulo: 'Indenização', corpo: (
      <>
        <p>
          Você concorda em defender, indenizar e isentar a Moisés Nunes Comunicação Visual de toda e qualquer reivindicação, perda, responsabilidade, dano e custo (incluindo honorários advocatícios) decorrentes de violação destes Termos ou da violação de direitos de propriedade intelectual causados por materiais fornecidos por você.
        </p>
      </>
    ),
  },
  {
    id: 'modificacoes', titulo: 'Modificações dos termos', corpo: (
      <>
        <p>
          Reservamo-nos o direito de atualizar ou modificar estes Termos de Uso a qualquer momento, sem aviso prévio. A versão mais recente sempre estará disponível nesta página. O uso continuado de nossos serviços após tais alterações constituirá seu consentimento para tais mudanças.
        </p>
      </>
    ),
  },
  {
    id: 'rescisao', titulo: 'Rescisão e suspensão', corpo: (
      <>
        <p>
          Podemos cancelar orçamentos, suspender serviços em andamento ou rescindir contratos caso o Cliente apresente comportamento abusivo, descumprimento dos prazos de pagamento ou violação de qualquer disposição destes Termos de Uso.
        </p>
      </>
    ),
  },
  {
    id: 'lei', titulo: 'Lei aplicável e jurisdição', corpo: (
      <>
        <p>
          Estes termos são regidos e interpretados de acordo com as leis da República Federativa do Brasil. Quaisquer disputas ou controvérsias decorrentes destes Termos serão submetidas ao foro da Comarca de Pau dos Ferros, Estado do Rio Grande do Norte, renunciando-se a qualquer outro, por mais privilegiado que seja.
        </p>
      </>
    ),
  },
  {
    id: 'contato', titulo: 'Contato para dúvidas', corpo: (
      <>
        <p>
          Se você tiver alguma dúvida sobre estes Termos de Uso, por favor, entre em contato conosco através dos seguintes canais:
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
  {
    id: 'atualizacao', titulo: 'Data da última atualização', corpo: (
      <>
        <p>
          Este documento de Termos de Uso foi atualizado pela última vez em <strong>15 de Maio de 2026</strong>.
        </p>
      </>
    ),
  },
]

export default function TermosPage() {
  return (
    <Documento
      titulo="Termos de Uso"
      resumo="Leia atentamente estes termos antes de utilizar os serviços e produtos da Moisés Nunes Comunicação Visual."
      descricao="Termos de Uso da Moisés Nunes Comunicação Visual. Conheça as diretrizes, responsabilidades e políticas aplicáveis aos nossos serviços."
      vigencia="15 de maio de 2026"
      secoes={SECOES}
    />
  )
}
