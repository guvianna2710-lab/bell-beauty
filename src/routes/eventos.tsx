import { createFileRoute } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { Check, Send, Sparkles } from 'lucide-react';
import { salon, pageHead, whatsappUrl } from '@/config/salon';
import { PageIntro } from '@/components/layout';
import { Reveal, Tilt } from '@/components/fx';
import { requestEvent } from '@/lib/api';
import { phoneMask, todaySP } from '@/lib/booking';

export const Route = createFileRoute('/eventos')({ head: () => pageHead('Noivas & Eventos'), component: Events });

function Events() {
  const [pkg, setPkg] = useState(salon.eventPackages[1]!.name);
  const [f, setF] = useState({ name: '', whatsapp: '', email: '', date: '', message: '' });
  const m = useMutation({ mutationFn: requestEvent });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: k === 'whatsapp' ? phoneMask(e.target.value) : e.target.value });
  return (
    <main>
      <PageIntro eyebrow="NOIVAS · FORMATURAS · FESTAS" title={<>O seu grande dia <em>merece a Bell Beauty.</em></>}>
        Make, penteado e cuidados completos para noivas, madrinhas, formandas e convidadas.
      </PageIntro>
      <section className="container page-pad">
        <div className="pkg-grid">
          {salon.eventPackages.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <Tilt className={`pkg ${pkg === p.name ? 'selected' : ''}`} max={6}>
                <button type="button" onClick={() => { setPkg(p.name); document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' }); }}>
                  <span className="pkg-sub">{p.subtitle}</span>
                  <h3>{p.name}</h3>
                  <ul>{p.items.map((it) => <li key={it}><Check size={15} />{it}</li>)}</ul>
                  <span className="pkg-price">Sob consulta</span>
                  <span className="btn btn-outline btn-sm">{pkg === p.name ? 'Selecionado' : 'Escolher'}</span>
                </button>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal className="panel event-form" id="orcamento">
          {m.isSuccess ? (
            <div className="success">
              <Sparkles size={40} />
              <h2>Pedido enviado!</h2>
              <p>O salão vai entrar em contato pelo WhatsApp para montar o seu orçamento.</p>
              <a className="btn btn-ghost" href={whatsappUrl(`Olá! Acabei de pedir um orçamento de ${pkg} pelo site para ${f.date.split('-').reverse().join('/')}.`)} target="_blank" rel="noreferrer">Adiantar pelo WhatsApp</a>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); m.mutate({ ...f, pkg }); }}>
              <h2>Peça seu orçamento</h2>
              <p className="muted">Pacote escolhido: <b className="gold-text">{pkg}</b></p>
              <div className="fields">
                <label>Nome<input required minLength={2} maxLength={100} value={f.name} onChange={set('name')} autoComplete="name" /></label>
                <label>WhatsApp<input required type="tel" value={f.whatsapp} onChange={set('whatsapp')} placeholder="(51) 99999-9999" autoComplete="tel" /></label>
                <label>E-mail <small>(opcional)</small><input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
                <label>Data do evento<input required type="date" min={todaySP()} value={f.date} onChange={set('date')} /></label>
                <label className="full">Conte um pouco do evento <small>(opcional)</small><textarea maxLength={2000} value={f.message} onChange={set('message')} placeholder="Horário, local, quantas pessoas vão se arrumar…" /></label>
              </div>
              {m.error && <p className="alert">{m.error.message}</p>}
              <button className="btn btn-gold btn-lg" disabled={m.isPending}><Send size={17} />{m.isPending ? 'Enviando…' : 'Enviar pedido'}</button>
            </form>
          )}
        </Reveal>
      </section>
    </main>
  );
}
