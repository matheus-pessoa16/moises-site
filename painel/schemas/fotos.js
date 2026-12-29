import { defineArrayMember, defineField, defineType } from 'sanity'
import { FRENTES } from './frentes.js'
import { formato, foto, fotoDeLista, semFundo } from './imagem.js'

const nomeDaFrente = (id) => FRENTES.find((f) => f.value === id)?.title

export const album = defineType({
  name: 'album',
  title: 'Álbum',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo', title: 'Nome do álbum', type: 'string',
      validation: (r) => r.required().max(40).error('Dê um nome de até 40 letras'),
    }),
    defineField({
      name: 'frente', title: 'Frente de trabalho', description: 'Em qual cor da galeria o álbum aparece.', type: 'string',
      options: { list: FRENTES }, validation: (r) => r.required().error('Escolha a frente'),
    }),
    defineField({
      name: 'posicao', title: 'Posição na galeria', description: 'O número menor aparece primeiro.', type: 'number',
      initialValue: 100, validation: (r) => r.required().error('Diga a posição'),
    }),
    defineField({
      name: 'fotos', title: 'Fotos',
      description: 'Arraste várias de uma vez para cá. A primeira é a capa; arraste para mudar a ordem.',
      type: 'array',
      of: [defineArrayMember({
        type: 'image',
        title: 'Foto',
        options: { accept: 'image/jpeg,image/png,image/webp' },
        fields: [defineField({ name: 'titulo', title: 'Legenda', description: 'Se ficar em branco, aparece o nome do álbum.', type: 'string' })],
        preview: { select: { title: 'titulo', media: 'asset' } },
      })],
      options: { layout: 'grid' },
      validation: (r) => r.required().min(1).error('O álbum precisa de pelo menos uma foto. Para tirá-lo do site, apague o álbum.'),
    }),
    defineField({
      name: 'video', title: 'Vídeo do Google Drive (opcional)', type: 'url',
      description: 'Cole o link de compartilhamento. No Drive, o vídeo precisa estar liberado para qualquer pessoa com o link.',
      validation: (r) => r.custom((v) => !v || /drive\.google\.com\/(file\/d\/|open\?id=|uc\?.*id=)[\w-]+/.test(v) || 'Use o link de um arquivo do Google Drive'),
    }),
  ],
  orderings: [{ name: 'posicao', title: 'Ordem na galeria', by: [{ field: 'posicao', direction: 'asc' }] }],
  preview: {
    select: { title: 'titulo', frente: 'frente', media: 'fotos.0.asset' },
    prepare: ({ title, frente, media }) => ({ title, subtitle: nomeDaFrente(frente), media }),
  },
})

export const frente = defineType({
  name: 'frente',
  title: 'Fotos da frente',
  type: 'document',
  fields: [
    defineField({
      name: 'fotos', title: 'As duas fotos',
      description: 'Aparecem em “Escolha pela cor” e na página Serviços, que usa a primeira. Para trocar, abra a foto e envie outra. As demais ficam na Galeria.',
      type: 'array',
      of: [defineArrayMember(fotoDeLista())],
      validation: (r) => r.required().length(2).error('São sempre duas fotos'),
    }),
  ],
  preview: {
    select: { id: '_id', media: 'fotos.0.asset' },
    prepare: ({ id, media }) => ({ title: nomeDaFrente(id.replace(/^drafts\./, '').replace('frente-', '')), media }),
  },
})

const CORES = [
  { value: '#da44ca', title: 'Magenta' }, { value: '#ff8a1a', title: 'Laranja' }, { value: '#00aedd', title: 'Ciano' },
  { value: '#00b63a', title: 'Verde' }, { value: '#ffc800', title: 'Amarelo' }, { value: '#ff3b48', title: 'Vermelho' },
]

export const festas = defineType({
  name: 'festas',
  title: 'Festas da página inicial',
  type: 'document',
  fields: [
    defineField({
      name: 'festas', title: 'Festas', description: 'De 2 a 4. Arraste para mudar a ordem.', type: 'array',
      validation: (r) => r.required().min(2).max(4).error('Deixe de 2 a 4 festas'),
      of: [defineArrayMember({
        type: 'object',
        name: 'festa',
        title: 'Festa',
        fields: [
          defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required().max(18).error('Use um nome de até 18 letras') }),
          defineField({ name: 'lugar', title: 'Lugar', description: 'Exemplo: Pau dos Ferros, 2025', type: 'string', validation: (r) => r.required().max(40).error('Diga o lugar, em até 40 letras') }),
          defineField({ name: 'texto', title: 'Frase', description: 'O que vocês fizeram nessa festa.', type: 'string', validation: (r) => r.required().max(90).error('Escreva uma frase de até 90 letras') }),
          defineField({ name: 'cor', title: 'Cor da linha', type: 'string', initialValue: CORES[0].value, options: { list: CORES }, validation: (r) => r.required().error('Escolha a cor') }),
          defineField({
            name: 'fotos', title: 'Fotos', description: 'De 1 a 6. A primeira abre a festa e ocupa a tela toda: prefira uma deitada e grande.', type: 'array',
            validation: (r) => r.required().min(1).max(6).error('Deixe de 1 a 6 fotos'),
            of: [defineArrayMember(fotoDeLista({
              campos: [defineField({ name: 'abreNoCelular', title: 'No celular, abrir a festa com esta foto', type: 'boolean', initialValue: false })],
            }))],
          }),
        ],
        preview: { select: { title: 'nome', subtitle: 'lugar', media: 'fotos.0.asset' } },
      })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Festas da página inicial' }) },
})

export const prateleira = defineType({
  name: 'prateleira',
  title: 'Peças em 3D e laser',
  type: 'document',
  fields: [
    defineField({
      name: 'pecas', title: 'Peças', description: 'De 4 a 5. Aparecem na página inicial e, as quatro primeiras, também na página Sobre.', type: 'array',
      validation: (r) => r.required().min(4).max(5).error('Deixe 4 ou 5 peças'),
      of: [defineArrayMember({
        type: 'object',
        name: 'peca',
        title: 'Peça',
        fields: [
          defineField({ name: 'nome', title: 'Nome', description: 'Uma palavra curta: ela aparece gigante atrás da peça.', type: 'string', validation: (r) => r.required().max(10).error('Use até 10 letras') }),
          defineField({ name: 'texto', title: 'Frase', type: 'string', validation: (r) => r.required().max(60).error('Escreva uma frase de até 60 letras') }),
          defineField(foto({
            title: 'Foto recortada', description: 'PNG com fundo transparente e a peça ocupando a foto toda.',
            minimo: 500, recorte: false, regras: [semFundo],
          })),
          defineField({
            name: 'fundo', title: 'Cor do fundo', type: 'string', initialValue: 'amarelo', validation: (r) => r.required().error('Escolha a cor'),
            options: { list: [
              { value: 'amarelo', title: 'Amarelo' }, { value: 'roxo', title: 'Roxo' }, { value: 'verde', title: 'Verde' },
              { value: 'azul', title: 'Azul' }, { value: 'vinho', title: 'Vinho' }, { value: 'preto', title: 'Preto' },
            ] },
          }),
          defineField({
            name: 'tamanho', title: 'Tamanho na tela', type: 'number', initialValue: 0.9, validation: (r) => r.required().error('Escolha o tamanho'),
            options: { layout: 'radio', direction: 'horizontal', list: [
              { value: 0.62, title: 'Pequeno' }, { value: 0.86, title: 'Médio' }, { value: 0.94, title: 'Grande' }, { value: 1, title: 'Máximo' },
            ] },
          }),
          defineField({ name: 'acende', title: 'A peça acende em vermelho', description: 'Põe um brilho vermelho atrás dela.', type: 'boolean', initialValue: false }),
        ],
        initialValue: { fundo: 'amarelo', tamanho: 0.86, acende: false },
        preview: { select: { title: 'nome', subtitle: 'texto', media: 'foto.asset' } },
      })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Peças em 3D e laser' }) },
})

export const montagem = defineType({
  name: 'montagem',
  title: 'Do chão à festa',
  type: 'document',
  fields: [
    defineField({
      name: 'texto', title: 'Frase abaixo do título', description: 'Conta de qual trabalho são as fotos.', type: 'string',
      validation: (r) => r.required().max(90).error('Escreva uma frase de até 90 letras'),
    }),
    defineField({
      name: 'etapas', title: 'Etapas', description: 'De 3 a 5, na ordem em que aconteceram. As duas primeiras também aparecem na página Sobre.', type: 'array',
      validation: (r) => r.required().min(3).max(5).error('Deixe de 3 a 5 etapas'),
      of: [defineArrayMember(fotoDeLista({
        title: 'Etapa', minimo: 1000,
        campos: [defineField({ name: 'legenda', title: 'Legenda', type: 'string', validation: (r) => r.required().max(45).error('Escreva uma legenda de até 45 letras') })],
      }))],
    }),
  ],
  preview: { prepare: () => ({ title: 'Do chão à festa' }) },
})

export const loja = defineType({
  name: 'loja',
  title: 'Fotos da loja',
  type: 'document',
  fields: [
    defineField(foto({ name: 'fachada', title: 'Fachada', description: 'Na página inicial e no alto da página Sobre. Deitada.', minimo: 1400 })),
    defineField(foto({ name: 'porta', title: 'Porta da loja', description: 'No fim da página Contato. Deitada.', minimo: 1200 })),
  ],
  preview: { select: { media: 'fachada.asset' }, prepare: ({ media }) => ({ title: 'Fotos da loja', media }) },
})

export const abertura = defineType({
  name: 'abertura',
  title: 'Abertura do site',
  type: 'document',
  fieldsets: [
    { name: 'cracha', title: 'O crachá' },
    { name: 'palco', title: 'O palco' },
  ],
  fields: [
    defineField(foto({
      name: 'cracha', title: 'Arte do crachá', fieldset: 'cracha',
      description: 'Só a arte, reta e sem o cordão, em 896 × 1400 px. Ela é aplicada num crachá em 3D.',
      minimo: 700, recorte: false, regras: [formato({ de: 0.58, ate: 0.7, ideal: '896 × 1400 px, em pé' })],
    })),
    defineField({
      name: 'cordao', title: 'Cor do cordão', type: 'string', fieldset: 'cracha', initialValue: 'roxo', validation: (r) => r.required().error('Escolha a cor'),
      options: { list: [
        { value: 'roxo', title: 'Roxo' }, { value: 'azul', title: 'Azul' }, { value: 'verde', title: 'Verde' },
        { value: 'vermelho', title: 'Vermelho' }, { value: 'preto', title: 'Preto' },
      ] },
    }),
    defineField(foto({
      name: 'palco', title: 'Foto do palco', fieldset: 'palco',
      description: 'Deitada, com 2880 px de largura ou mais. Marque o meio do palco como ponto principal. As faíscas e o público em movimento só existem na foto original da Finecap 2024.',
      minimo: 1900, regras: [formato({ de: 1.3, ate: 1.9, ideal: '2880 × 1920 px, deitada' })],
    })),
    defineField({ name: 'titulo', title: 'Nome da festa', type: 'string', fieldset: 'palco', validation: (r) => r.required().max(20).error('Use um nome de até 20 letras') }),
    defineField({ name: 'texto', title: 'Frase', type: 'string', fieldset: 'palco', validation: (r) => r.required().max(60).error('Escreva uma frase de até 60 letras') }),
  ],
  preview: { select: { media: 'palco.asset' }, prepare: ({ media }) => ({ title: 'Abertura do site', media }) },
})
