import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import {
  N8N_WEBHOOK_URL,
  RESUME_MAX_SIZE_MB,
  RESUME_ALLOWED_TYPES,
  RESUME_ALLOWED_EXTENSIONS,
} from '@/config/site'

const EMAIL = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
const ESPERA_MS = 60000

function validarCurriculo(lista) {
  const arquivo = lista?.[0]
  if (!arquivo) return 'Currículo é obrigatório'
  if (arquivo.size > RESUME_MAX_SIZE_MB * 1024 * 1024) return `O arquivo excede o limite de ${RESUME_MAX_SIZE_MB} MB`
  // alguns aparelhos não informam o tipo do arquivo; aí vale a extensão
  const aceito = arquivo.type
    ? RESUME_ALLOWED_TYPES.includes(arquivo.type)
    : RESUME_ALLOWED_EXTENSIONS.some((e) => arquivo.name.toLowerCase().endsWith(e))
  return aceito || `Formato não suportado. Aceitos: ${RESUME_ALLOWED_EXTENSIONS.join(', ')}`
}

function Campo({ id, rotulo, erro, largo, children }) {
  return (
    <div className={largo ? 'pe-largo' : undefined}>
      <label htmlFor={`careers-${id}`}>{rotulo}</label>
      {React.cloneElement(children, {
        id: `careers-${id}`,
        'aria-invalid': erro ? true : undefined,
        'aria-describedby': erro ? `careers-${id}-erro` : undefined,
      })}
      {erro && <p className="tc-erro" id={`careers-${id}-erro`} data-testid={`error-${id}`}>{erro.message}</p>}
    </div>
  )
}

export default function CareersForm() {
  const [resultado, setResultado] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm()

  const enviar = async (dados) => {
    setResultado('')
    const corpo = new FormData()
    for (const campo of ['name', 'email', 'phone', 'message']) corpo.append(campo, dados[campo].trim())
    corpo.append('resume', dados.resume[0])
    try {
      const resposta = await fetch(N8N_WEBHOOK_URL, { method: 'POST', body: corpo, signal: AbortSignal.timeout(ESPERA_MS) })
      if (!resposta.ok) throw new Error('envio recusado')
      reset()
      setResultado('enviado')
    } catch {
      setResultado('falhou')
    }
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="pe-form tc-form" data-testid="careers-form">
      <h2 className="pe-largo">Envie sua candidatura</h2>
      <Campo id="name" rotulo="Nome completo" erro={errors.name} largo>
        <input type="text" autoComplete="name" {...register('name', { required: 'Nome é obrigatório' })} />
      </Campo>
      <Campo id="email" rotulo="E-mail" erro={errors.email}>
        <input
          type="email" autoComplete="email"
          {...register('email', { required: 'E-mail é obrigatório', pattern: { value: EMAIL, message: 'E-mail inválido' } })}
        />
      </Campo>
      <Campo id="phone" rotulo="Telefone" erro={errors.phone}>
        <input type="tel" autoComplete="tel" placeholder="(84) 90000-0000" {...register('phone', { required: 'Telefone é obrigatório' })} />
      </Campo>
      <Campo id="message" rotulo="Conte sobre você e sua experiência" erro={errors.message} largo>
        <textarea rows={4} {...register('message', { required: 'Mensagem é obrigatória' })} />
      </Campo>
      <Campo id="resume" rotulo={`Currículo em PDF, DOC ou DOCX, até ${RESUME_MAX_SIZE_MB} MB`} erro={errors.resume} largo>
        <input
          type="file" accept={RESUME_ALLOWED_EXTENSIONS.join(',')} data-testid="resume-input"
          {...register('resume', { validate: validarCurriculo })}
        />
      </Campo>
      <div className="pe-largo tc-envio">
        <button type="submit" className="pg-botao" disabled={isSubmitting} data-testid="submit-careers">
          {isSubmitting ? 'Enviando' : 'Enviar candidatura'}
        </button>
        <p>Veja como cuidamos dos seus dados na <Link to="/privacidade">Política de Privacidade</Link>.</p>
      </div>
      <div className="pe-largo tc-resultado" role="status">
        {resultado === 'enviado' && <p>Candidatura enviada com sucesso. Entraremos em contato em breve.</p>}
        {resultado === 'falhou' && (
          <p>
            Não foi possível enviar sua candidatura. Tente de novo em instantes ou{' '}
            <WhatsAppLink message="Olá! Quero enviar meu currículo.">mande o currículo pelo WhatsApp</WhatsAppLink>.
          </p>
        )}
      </div>
    </form>
  )
}
