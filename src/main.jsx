import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const solutions = [
  {
    id: '01',
    short: 'Prevenir paradas',
    title: 'Encontrar problemas antes da falha',
    message: 'Cuidar da máquina antes que ela pare.',
    detail: 'Acompanhamos vibração, temperatura, óleo e alinhamento para descobrir mudanças enquanto ainda há tempo de agir.',
    tags: ['Vibração', 'Temperatura', 'Óleo', 'Acompanhamento contínuo', 'Alinhamento', 'Balanceamento'],
  },
  {
    id: '02',
    short: 'Automação',
    title: 'Projetos elétricos e automação',
    message: 'Fazer a operação funcionar com mais controle.',
    detail: 'Projetamos e atualizamos painéis, comandos e instrumentos para deixar os processos mais seguros e fáceis de controlar.',
    tags: ['Painéis elétricos', 'Segurança elétrica e de máquinas', 'Controladores', 'Inversores', 'Medição e controle', 'Atualizações'],
  },
  {
    id: '03',
    short: 'Manutenção',
    title: 'Manutenção elétrica e mecânica',
    message: 'Manter a produção funcionando todos os dias.',
    detail: 'Cuidamos de motores, geradores, bombas, painéis, torres de resfriamento e outros equipamentos da fábrica.',
    tags: ['Elétrica', 'Mecânica', 'Prevenção', 'Correção', 'Motores', 'Equipamentos'],
  },
  {
    id: '04',
    short: 'Planejamento',
    title: 'Planejamento e controle da manutenção',
    message: 'Organizar o trabalho para evitar improvisos.',
    detail: 'Ajudamos a planejar serviços, organizar pedidos, acompanhar prazos e preparar a equipe para trabalhar melhor.',
    tags: ['Planejamento', 'Ordens de serviço', 'Prazos', 'Indicadores', 'Capacidade', 'Treinamento'],
  },
];

const photoSources = {
  hero: { src: '/images/hero-industrial.jpg', mobile: '/images/hero-industrial-mobile.jpg', width: 1535, height: 1024 },
  bearing: { src: '/images/asset-bearing.jpg', mobile: '/images/asset-bearing-mobile.jpg', width: 1774, height: 887 },
  technician: { src: '/images/technician-panel.jpg', mobile: '/images/technician-panel-mobile.jpg', width: 1536, height: 1024 },
};
const flowSteps = ['MÁQUINA', 'SENSOR', 'INFORMAÇÃO', 'ANÁLISE', 'PROBLEMA', 'AÇÃO'];

function Photo({ name, alt, className = '', sizes = '100vw', loading = 'lazy', fetchPriority = 'auto' }) {
  const source = photoSources[name];
  return <img className={className} src={source.src} srcSet={`${source.mobile} 768w, ${source.src} ${source.width}w`} sizes={sizes} width={source.width} height={source.height} loading={loading} decoding="async" fetchPriority={fetchPriority} alt={alt} />;
}

function BrandMark({ compact = false }) {
  return (
    <a className={`brand-mark ${compact ? 'brand-mark--compact' : ''}`} href="#top" aria-label="PIC Elétrica e Automação — início">
      <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-wordmark">PIC <small>ELÉTRICA E AUTOMAÇÃO</small></span>
    </a>
  );
}

function ArrowIcon() {
  return <span className="arrow-icon" aria-hidden="true">↗</span>;
}

function SectionLabel({ children, light = false }) {
  return <div className={`section-label ${light ? 'section-label--light' : ''}`}><span className="label-line" />{children}</div>;
}

function Reveal({ children, className = '', delay = 0, y = 24 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function IndustrialGrid({ className = '', label = 'CAMPO / 01' }) {
  return (
    <div className={`industrial-grid ${className}`} aria-hidden="true">
      <span className="grid-label">{label}</span>
      <span className="grid-coords">17° 43' 12" S&nbsp;&nbsp; / &nbsp;&nbsp;48° 06' 54" W</span>
      <span className="grid-cross grid-cross--one" /><span className="grid-cross grid-cross--two" />
    </div>
  );
}

function IndustrialAssetMonitor() {
  return (
    <div className="asset-monitor asset-monitor--photo" aria-label="Motor industrial monitorado em campo">
      <Photo name="hero" className="asset-monitor__image" sizes="100vw" loading="eager" fetchPriority="high" alt="Planta industrial com motor e equipamentos rotativos em operação" />
      <div className="asset-monitor__wash" />
      <IndustrialGrid label="ATIVO / MONITORAMENTO" />
      <div className="asset-scanline" />
      <svg className="asset-overlay" viewBox="0 0 840 530" aria-hidden="true">
        <defs><linearGradient id="sensorLine" x1="0" x2="1"><stop stopColor="#77b7ff" stopOpacity=".1" /><stop offset=".5" stopColor="#9bd2ff" stopOpacity=".9" /><stop offset="1" stopColor="#146cff" stopOpacity=".1" /></linearGradient></defs>
        <path d="M346 314 480 251 630 181" fill="none" stroke="url(#sensorLine)" strokeWidth="1.5" strokeDasharray="4 5" />
        <path d="M630 181 703 111 765 111" fill="none" stroke="url(#sensorLine)" strokeWidth="1.5" />
        <circle cx="346" cy="314" r="4" fill="#b5dcff" /><circle cx="630" cy="181" r="4" fill="#b5dcff" /><circle cx="703" cy="111" r="3" fill="#146cff" />
      </svg>
      <div className="asset-node asset-node--one"><span /><i>ROLAMENTO A</i></div>
      <div className="asset-node asset-node--two"><span /><i>SENSOR 02</i></div>
      <div className="asset-node asset-node--three"><span /><i>EIXO</i></div>
      <div className="asset-callout asset-callout--top"><span>MONITORAMENTO</span><strong>ATIVO</strong></div>
      <div className="asset-callout asset-callout--bottom"><span>MOTOR / 032</span><strong>CONDIÇÃO NORMAL</strong></div>
      <div className="asset-caption"><span>PLANTA INDUSTRIAL / 04</span><span>CONDIÇÃO ATUAL</span></div>
    </div>
  );
}

function SignalVisualizer({ stage = 0 }) {
  const status = ['MÁQUINA FUNCIONANDO', 'SINAIS ACOMPANHADOS', 'MUDANÇA ENCONTRADA', 'PLANO DE AÇÃO'][stage];
  return (
    <div className={`signal-visualizer signal-visualizer--stage-${stage}`}>
      <div className="signal-visualizer__canvas">
        <div className="signal-readout"><span>VIBRAÇÃO / SENSOR 02</span><strong>{stage >= 2 ? 'MUDANÇA NO FUNCIONAMENTO' : '2,8 mm/s'}</strong></div>
        <svg viewBox="0 0 760 280" preserveAspectRatio="none" role="img" aria-label={`Sinal de vibração: ${status}`}>
          <defs><linearGradient id="waveGrad" x1="0" x2="1"><stop stopColor="#146cff" /><stop offset=".55" stopColor="#86c4ff" /><stop offset="1" stopColor="#146cff" /></linearGradient></defs>
          <path className="signal-grid-line" d="M0 70H760M0 140H760M0 210H760" />
          <path className="signal-wave signal-wave--ghost" d="M0 140 C35 114 45 166 80 140 S125 114 160 140 S205 166 240 140 S285 114 320 140 S365 166 400 140 S445 114 480 140 S525 166 560 140 S605 114 640 140 S685 166 720 140 S745 114 760 140" />
          <path className="signal-wave" d="M0 140 C35 114 45 166 80 140 S125 114 160 140 S205 166 240 140 S285 114 320 140 S365 166 400 140 S445 166 480 140 S505 98 530 140 S550 190 572 140 S598 84 620 140 S642 204 665 140 S688 72 710 140 S738 206 760 140" />
          <path className="signal-marker" d="M0 140H760" />
        </svg>
        <div className="signal-anomaly"><span>!</span><strong>MUDANÇA ENCONTRADA</strong><small>mudança no equipamento</small></div>
      </div>
      <div className="signal-visualizer__footer"><strong>{status}</strong></div>
    </div>
  );
}

function ReliabilityCore() {
  const labels = ['VIBRAÇÃO', 'CÂMERA DE CALOR', 'ÓLEO', 'ALINHAMENTO', 'AUTOMAÇÃO', 'PLANEJAMENTO'];
  return (
    <div className="reliability-core" aria-label="Núcleo de confiabilidade e disciplinas técnicas">
      <div className="core-orbit core-orbit--outer" /><div className="core-orbit core-orbit--middle" /><div className="core-orbit core-orbit--inner" />
      <div className="core-cross core-cross--x" /><div className="core-cross core-cross--y" />
      <div className="core-center"><span>BASE / 01</span><strong>CONFIABILIDADE</strong><i>LEITURA DA OPERAÇÃO</i></div>
      {labels.map((label, index) => <span className={`core-label core-label--${index + 1}`} key={label}>{label}</span>)}
      <span className="core-dot core-dot--one" /><span className="core-dot core-dot--two" /><span className="core-dot core-dot--three" />
    </div>
  );
}

function SolutionVisual({ active }) {
  const visualAssets = ['bearing', 'technician', 'hero', 'technician'];
  const visualAlt = ['Motor e rolamento com sensor de vibração', 'Técnico realizando inspeção em painel elétrico', 'Planta industrial com equipamentos rotativos', 'Técnico e painel de automação industrial'];
  return (
    <div className={`solution-visual solution-visual--${active}`} aria-label={`Visualização técnica de ${solutions[active].short}`}>
      <Photo name={visualAssets[active]} sizes="(max-width: 760px) 100vw, 44vw" alt={visualAlt[active]} />
      <div className="solution-visual__wash" />
      <div className="solution-visual__index">0{active + 1}<span>/ 04</span></div>
      <div className="solution-hotspot solution-hotspot--one"><span />{active === 0 ? 'ROLAMENTO A' : active === 1 ? 'PAINEL / CONTROLE' : active === 2 ? 'MOTOR / 03' : 'CAMPO / PLANEJAMENTO'}</div>
      <div className="solution-hotspot solution-hotspot--two"><span />{active === 0 ? 'SENSOR 02' : active === 1 ? 'ENTRADA / 04' : active === 2 ? 'EIXO' : 'SINAL / PRONTO'}</div>
      {active === 0 && <div className="solution-photo-card"><span>VIBRAÇÃO</span><strong>2,8 <em>mm/s</em></strong><i><b /> NORMAL</i></div>}
      {active === 1 && <div className="solution-photo-card"><span>CONTROLE</span><strong>ATIVO</strong><i><b /> ESTÁVEL</i></div>}
      {active === 2 && <div className="solution-photo-card"><span>ESTADO DA MÁQUINA</span><strong>ACOMPANHAMENTO</strong><i><b /> ATIVO</i></div>}
      {active === 3 && <div className="solution-photo-card"><span>ORDEM DE SERVIÇO</span><strong>PLANEJADA</strong><i><b /> PRIORIDADE 02</i></div>}
      <div className="solution-visual__footer"><span>COMO TRABALHAMOS / {solutions[active].short.toUpperCase()}</span><span>PRONTO PARA AGIR</span></div>
    </div>
  );
}

function DataFlowEngine() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const [stage, setStage] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return undefined;
    const ctx = gsap.context(() => {
      const path = pathRef.current;
      const length = path?.getTotalLength?.() || 760;
      let lastStage = 0;
      if (path) {
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
      }
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 70%',
        scrub: reduced ? false : 0.7,
        onUpdate: (self) => {
          const progress = self.progress;
          sectionRef.current.style.setProperty('--flow-progress', progress);
          if (path) path.style.strokeDashoffset = length * (1 - progress);
          const nextStage = Math.min(5, Math.floor(progress * 6));
          if (nextStage !== lastStage) {
            lastStage = nextStage;
            setStage(nextStage);
          }
        },
      });
      return () => trigger.kill();
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="flow-section section-dark" id="tecnologia" ref={sectionRef}>
      <IndustrialGrid label="COMO ACOMPANHAMOS" />
      <div className="container flow-section__intro">
        <SectionLabel light>ACOMPANHAMENTO DA MÁQUINA</SectionLabel>
        <div className="flow-section__heading"><h2>A máquina avisa.<br /><span>A equipe age.</span></h2><p>Acompanhamos o que acontece no equipamento e mostramos qual deve ser o próximo passo.</p></div>
      </div>
      <div className="container flow-engine">
        <div className="flow-engine__diagram">
          <div className="flow-photo"><Photo name="bearing" sizes="(max-width: 760px) 145px, 255px" alt="Motor industrial e rolamento monitorados" /><div className="flow-photo__sensor"><span /><small>SENSOR 02</small></div></div>
          <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
            <path className="flow-path-bg" d="M95 150 C215 150 220 62 340 62 S485 150 575 150 S710 238 785 238 835 150 910 150" />
            <path className="flow-path" ref={pathRef} d="M95 150 C215 150 220 62 340 62 S485 150 575 150 S710 238 785 238 835 150 910 150" />
            <circle className="flow-packet" cx="95" cy="150" r="5" />
          </svg>
          <div className="flow-node flow-node--sensor"><span className="flow-node__dot" /><small>SENSOR / LEITURA</small><strong>SENSOR 02</strong></div>
          <div className="flow-node flow-node--analysis"><span className="flow-node__core" /><small>ANÁLISE</small><strong>SITUAÇÃO</strong></div>
          <div className="flow-decision"><span>PRÓXIMO PASSO</span><strong>VERIFICAR ROLAMENTO A</strong><i>serviço planejado</i></div>
        </div>
        <div className="flow-steps" aria-label="Etapas do fluxo de monitoramento">
          {flowSteps.map((item, index) => <div className={stage === index ? 'is-active' : ''} key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}
        </div>
      </div>
      <div className="container flow-section__note"><span className="note-rule" /><p>A PIC acompanha os equipamentos para sua equipe agir antes que um pequeno problema vire uma parada.</p></div>
    </section>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [menuOpen]);

  const links = [['Soluções', '#solucoes'], ['Tecnologia', '#tecnologia'], ['Empresa', '#empresa'], ['Contato', '#contato']];
  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--menu-open' : ''}`}>
        <div className="navbar__inner">
          <BrandMark />
          <nav className="navbar__links" aria-label="Navegação principal">
            {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
          </nav>
          <a className="button button--small navbar__cta" href="#contato">Falar com especialista <ArrowIcon /></a>
          <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.div className="mobile-menu" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }}>
          <div className="mobile-menu__grid" />
          <div className="mobile-menu__inner"><SectionLabel light>NAVEGAÇÃO / PIC</SectionLabel><nav>{links.map(([label, href], index) => <motion.a key={label} href={href} onClick={() => setMenuOpen(false)} initial={reduced ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .06, duration: .45 }}>{label}<ArrowIcon /></motion.a>)}</nav><div className="mobile-menu__footer"><span>Precisão. Inovação. Controle.</span><a href="mailto:jefferson.borges@piceletricaeautomacao.com.br">jefferson.borges@piceletricaeautomacao.com.br</a></div></div>
        </motion.div>}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  const root = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!root.current || reduced) return undefined;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 761px)', () => {
        gsap.to('.hero__scene', { scale: 1.07, yPercent: 4, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 } });
        gsap.to('.hero__copy', { y: -80, opacity: .2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '70% top', scrub: 1 } });
      });
    }, root);
    return () => { mm.revert(); ctx.revert(); };
  }, [reduced]);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__atmosphere" /><div className="hero__scene"><IndustrialAssetMonitor /></div><div className="hero__veil" />
      <div className="container hero__content"><div className="hero__copy"><Reveal><SectionLabel light>ENGENHARIA <i>•</i> MANUTENÇÃO <i>•</i> AUTOMAÇÃO</SectionLabel></Reveal><Reveal delay={.1}><h1>Sua indústria não precisa <em>esperar a falha acontecer.</em></h1></Reveal><Reveal delay={.2}><p className="hero__support">Unimos engenharia, manutenção, automação e dados para encontrar problemas cedo, evitar paradas inesperadas e manter sua produção em movimento.</p></Reveal><Reveal delay={.28}><div className="hero__actions"><a className="button" href="#contato">Falar com um especialista <ArrowIcon /></a><a className="text-link text-link--light" href="#solucoes">Conhecer soluções <span>↓</span></a></div></Reveal></div></div>
      <div className="hero__bottom"><span>PRECISÃO. INOVAÇÃO. CONTROLE.</span><span className="hero__scroll">ARRASTE PARA EXPLORAR <i>↓</i></span></div>
    </section>
  );
}

function SignalStory() {
  const root = useRef(null);
  const [stage, setStage] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!root.current) return undefined;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const createStory = (scrollDistance) => {
        let lastStage = 0;
        const trigger = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: `+=${scrollDistance}`, pin: '.signal-story__sticky', scrub: reduced ? false : .55, onUpdate: (self) => { root.current.style.setProperty('--story-progress', self.progress); const nextStage = Math.min(3, Math.floor(self.progress * 4)); if (nextStage !== lastStage) { lastStage = nextStage; setStage(nextStage); } } });
        return () => trigger.kill();
      };
      mm.add('(max-width: 760px)', () => createStory(560));
      mm.add('(min-width: 761px)', () => createStory(700));
    }, root);
    return () => { mm.revert(); ctx.revert(); };
  }, [reduced]);
  return (
    <section className="signal-story" ref={root}>
      <div className="signal-story__sticky">
        <div className="signal-story__backdrop"><Photo name="bearing" sizes="100vw" alt="Detalhe de um rolamento industrial com sensor físico" /><div className="signal-story__backdrop-wash" /></div>
      <div className="container signal-story__layout"><div className="signal-story__copy"><SectionLabel light>MANUTENÇÃO / SINAIS</SectionLabel><div className="signal-story__headline"><h2>Antes da falha,<br /><em>a máquina avisa.</em></h2><p>Vibração, calor, ruído e mudanças no funcionamento aparecem antes de a máquina parar.</p></div><a className="text-link text-link--light" href="#solucoes">Ver como evitamos paradas <ArrowIcon /></a></div><div className="signal-story__visual"><SignalVisualizer stage={stage} /></div></div>
        <div className="container signal-story__timeline"><div className="signal-story__stages"><span className={stage === 0 ? 'is-active' : ''}><b>01</b> MÁQUINA FUNCIONANDO</span><span className={stage === 1 ? 'is-active' : ''}><b>02</b> SINAIS ACOMPANHADOS</span><span className={stage === 2 ? 'is-active' : ''}><b>03</b> MUDANÇA ENCONTRADA</span><span className={stage === 3 ? 'is-active' : ''}><b>04</b> PLANO DE AÇÃO</span></div><div className="signal-story__progress"><i /></div></div>
        <div className="container signal-story__statement"><span>A PIC transforma sinais</span><strong>em ações no momento certo.</strong></div>
      </div>
    </section>
  );
}

function Positioning() {
  return (
    <section className="positioning section-light" id="empresa">
      <div className="container positioning__layout"><div className="positioning__eyebrow"><SectionLabel>PIC ELÉTRICA E AUTOMAÇÃO</SectionLabel><span className="eyebrow-index">/ 02</span></div><div className="positioning__main"><Reveal><h2>Engenharia para manter a operação <em>em movimento.</em></h2></Reveal><Reveal delay={.1}><p>A PIC reúne manutenção, elétrica, automação e planejamento para ajudar sua fábrica a trabalhar com mais segurança, menos surpresas e mais controle.</p></Reveal><div className="positioning__words"><span>MANUTENÇÃO <b>→ menos paradas</b></span><span>ENGENHARIA <b>→ mais segurança</b></span><span>AUTOMAÇÃO <b>→ mais controle</b></span><span>DADOS <b>→ decisões melhores</b></span></div></div><div className="positioning__core"><ReliabilityCore /></div></div>
    </section>
  );
}

function SolutionExplorer() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!root.current) return undefined;
    const rows = root.current.querySelectorAll('.solution-row');
    const triggers = Array.from(rows).map((row, index) => ScrollTrigger.create({ trigger: row, start: 'top 58%', end: 'bottom 58%', onEnter: () => setActive(index), onEnterBack: () => setActive(index) }));
    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);
  return (
    <section className="solutions section-dark" id="solucoes" ref={root}>
      <IndustrialGrid label="SISTEMA / SOLUÇÕES" />
      <div className="container solutions__header"><div><SectionLabel light>COMO PODEMOS AJUDAR</SectionLabel><h2>Quatro frentes.<br /><em>Um mesmo objetivo.</em></h2></div><p>Manter sua produção funcionando, com mais segurança e menos surpresas.</p></div>
      <div className="container solutions__explorer"><div className="solutions__index"><span>SOLUÇÕES</span>{solutions.map((solution, index) => <button type="button" className={active === index ? 'is-active' : ''} onClick={() => { setActive(index); document.getElementById(`solution-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }} key={solution.id}><strong>{solution.id}</strong><span>{solution.short}</span><i /></button>)}</div><div className="solutions__visual-wrap"><div className="solutions__visual-sticky"><SolutionVisual active={active} /></div></div><div className="solutions__content">{solutions.map((solution, index) => <article className={`solution-row ${active === index ? 'is-active' : ''}`} id={`solution-${index}`} key={solution.id}><span className="solution-row__number">{solution.id}</span><h3>{solution.title}</h3><strong>{solution.message}</strong><p>{solution.detail}</p><div className="solution-tags">{solution.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div></div>
      <div className="container solutions__footer"><span className="note-rule" /><p>Encontrar um problema cedo dá tempo para escolher a melhor solução.</p><a className="button button--outline" href="#tecnologia">Entender como acompanhamos <ArrowIcon /></a></div>
    </section>
  );
}

function TechnologySection() {
  return (
    <section className="technology section-light">
      <div className="container technology__top"><SectionLabel>TECNOLOGIA NO TRABALHO</SectionLabel><h2>Medir bem ajuda a <em>decidir melhor.</em></h2><p>Usamos instrumentos e sistemas conhecidos para entender o que está acontecendo e orientar o próximo passo.</p></div>
      <div className="container technology__visual"><div className="technology__image"><Photo name="technician" sizes="(max-width: 760px) 100vw, 60vw" alt="Técnico analisando um painel elétrico com câmera de calor" /><div className="technology__image-wash" /><span className="technology__image-label">CAMPO / MEDIÇÃO</span></div><div className="technology__modules"><div><span>01 / CÂMERA DE CALOR</span><strong>Inspeção</strong><p>Mostra pontos quentes em painéis e máquinas antes que causem uma falha.</p></div><div><span>02 / AUTOMAÇÃO</span><strong>Controle</strong><p>Organiza comandos e processos para a equipe operar com mais segurança.</p></div><div><span>03 / SENSORES</span><strong>Acompanhamento</strong><p>Registra mudanças de temperatura, vibração e funcionamento ao longo do tempo.</p></div></div></div>
    </section>
  );
}

function Benefits() {
  const benefits = [['01', 'Decisões baseadas em dados reais'], ['02', 'Descobrir falhas no começo'], ['03', 'Reduzir paradas e custos'], ['04', 'Mais segurança e confiança'], ['05', 'Aumentar a vida útil das máquinas']];
  return (
    <section className="benefits section-dark"><IndustrialGrid label="RESULTADO / OPERAÇÃO" /><div className="container benefits__layout"><div className="benefits__lead"><SectionLabel light>O QUE MELHORA NA FÁBRICA</SectionLabel><h2>O resultado não é o relatório.<br /><em>É a fábrica funcionando.</em></h2><p>Prevenir problemas começa antes de a máquina parar: é acompanhar de perto e agir enquanto ainda há tempo.</p></div><div className="benefits__list">{benefits.map(([index, text], position) => <Reveal key={index} delay={position * .05}><div className="benefit-line"><span>{index}</span><strong>{text}</strong><ArrowIcon /></div></Reveal>)}</div></div></section>
  );
}

function Authority() {
  const companies = ['Cosmed', 'Brainfarma', 'Teuto', 'Kingspan', 'Mondelez', 'Ypê', 'Kraft Heinz'];
  return (
    <section className="authority section-light"><div className="container authority__layout"><div className="authority__portrait"><div className="portrait-field"><Photo name="technician" sizes="(max-width: 760px) calc(100vw - 40px), 435px" alt="Técnico em atividade diante de um painel industrial" /><span className="portrait-label">LIDERANÇA TÉCNICA / 01</span><span className="portrait-coord">CAMPO / 2010—HOJE</span></div></div><div className="authority__copy"><SectionLabel>EXPERIÊNCIA NA INDÚSTRIA</SectionLabel><h2>Experiência prática<br />para resolver problemas <em>reais.</em></h2><p>Jefferson Borges Pereira trabalha com manutenção industrial desde 2010. Nesse tempo, atuou na parte elétrica, mecânica, automação e no planejamento de manutenção.</p><div className="authority__since"><strong>DESDE<br /><em>2010</em></strong><span>experiência em<br />manutenção industrial</span></div><p className="authority__roles">Elétrica <i>•</i> Mecânica <i>•</i> Automação <i>•</i> Planejamento <i>•</i> Liderança</p></div></div><div className="container authority__experience"><span className="experience-label">AMBIENTES INDUSTRIAIS ONDE ESSA EXPERIÊNCIA FOI CONSTRUÍDA</span><div className="experience-logos">{companies.map((company) => <span key={company}>{company}</span>)}</div></div></section>
  );
}

function ApplicationsPartners() {
  const applications = ['Acompanhamento de motores', 'Verificação de equipamentos', 'Inspeção com câmera de calor', 'Ajuste de eixos', 'Automação de máquinas', 'Organização da manutenção'];
  const partners = ['EasyVector', 'JG2', 'JD Serviços', 'IFM', 'BW Energia'];
  return (
    <section className="applications section-light"><div className="container applications__layout"><div className="applications__intro"><SectionLabel>ONDE ATUAMOS</SectionLabel><h2>Onde a PIC pode ajudar <em>sua fábrica.</em></h2><p>Algumas situações em que a experiência da PIC pode fazer diferença na sua operação.</p></div><div className="applications__work"><div className="applications__section-heading"><span>01</span><h3>Como podemos ajudar</h3></div><div className="application-list">{applications.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowIcon /></div>)}</div></div><div className="partners-column"><div className="partners-column__intro"><span className="applications__section-number">02</span><SectionLabel>PARCERIAS</SectionLabel><h3>Quando o projeto pede, juntamos forças para encontrar a melhor solução.</h3></div><div className="partner-list">{partners.map((partner, index) => <div key={partner}><span>0{index + 1}</span><strong>{partner}</strong><i>PARCEIRO / REDE TÉCNICA</i></div>)}</div></div></div></section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta section-dark" id="contato"><IndustrialGrid label="CONTATO / PRÓXIMO PASSO" /><div className="container final-cta__frame"><Photo name="hero" sizes="100vw" alt="Equipamentos industriais em operação ao anoitecer" /><div className="final-cta__image-wash" /><div className="final-cta__layout"><SectionLabel light>VAMOS CONVERSAR</SectionLabel><h2>Evite surpresas<br /><em>na manutenção.</em></h2><p>Conte o que está acontecendo na sua operação. A PIC ajuda a encontrar o caminho mais seguro para manter tudo funcionando.</p><a className="button button--large" href="mailto:jefferson.borges@piceletricaeautomacao.com.br">Falar com um especialista <ArrowIcon /></a><div className="final-cta__contacts"><a href="tel:+5562982273202">(62) 98227-3202</a><a href="mailto:jefferson.borges@piceletricaeautomacao.com.br">jefferson.borges@piceletricaeautomacao.com.br</a><a href="https://www.piceletricaeautomacao.com.br/">www.piceletricaeautomacao.com.br</a></div></div></div></section>
  );
}

function Footer() {
  return <footer className="footer section-dark"><div className="container footer__top"><BrandMark /><div className="footer__tagline">Precisão.<br />Inovação.<br />Controle.</div><nav>{[['Soluções', '#solucoes'], ['Tecnologia', '#tecnologia'], ['Empresa', '#empresa'], ['Contato', '#contato']].map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav></div><div className="container footer__bottom"><span>© {new Date().getFullYear()} PIC Elétrica e Automação</span><span>Engenharia, manutenção e automação para sua indústria.</span><span>Sistemas industriais</span></div></footer>;
}

function App() {
  useEffect(() => { document.documentElement.style.scrollBehavior = 'smooth'; return () => { document.documentElement.style.scrollBehavior = ''; }; }, []);
  return <div className="site"><Navbar /><main><Hero /><SignalStory /><Positioning /><SolutionExplorer /><DataFlowEngine /><TechnologySection /><Benefits /><Authority /><ApplicationsPartners /><FinalCTA /></main><Footer /><a className="floating-whatsapp" href="https://wa.me/5562982273202" aria-label="Falar com a PIC pelo WhatsApp"><span>WA</span><i>Falar com a PIC</i></a></div>;
}

createRoot(document.getElementById('root')).render(<App />);
