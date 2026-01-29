import React, { useState } from 'react';
import { Button, Reveal, Section, TechCard } from './UI';
import { IconArrowRight, IconMenu, IconX, IconPlay } from './Icons';

// --- Header ---
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: '#problems', label: 'Проблемы' },
    { name: '#system', label: 'Система' },
    { name: '#cases', label: 'Кейсы' },
    { name: '#author', label: 'Автор' },
    { name: '#price', label: 'Тарифы' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 border-b border-white/5 glass">
      <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Simple Logo Icon */}
          <div className="w-8 h-8 rounded-full border border-accent flex items-center justify-center">
            <div className="w-4 h-2 border-b border-accent -rotate-12"></div>
          </div>
          <span className="font-bold text-lg tracking-tight text-white uppercase">БИЗНЕС-ОРБИТА</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.name}
              className="text-xs uppercase tracking-widest text-text-secondary hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="outline" className="text-xs py-3 px-6 rounded-none border-white/20">
            [Обсудить проект]
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <IconX /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-20 bg-background z-40 p-8 flex flex-col gap-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.name}
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-light text-white"
            >
              {link.label}
            </a>
          ))}
          <Button variant="outline" className="w-full mt-8">
            [Обсудить проект]
          </Button>
        </div>
      )}
    </header>
  );
};

// --- Hero ---
export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-4 overflow-hidden">
      {/* Background Grids - subtle parallax feeling */}
      <div className="absolute inset-0 bg-blueprint-grid bg-[size:40px_40px] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        <Reveal delay={100}>
          <span className="inline-block py-1 px-3 border border-accent/20 rounded-full bg-accent/5 text-accent text-[10px] uppercase tracking-[0.2em] mb-8">
            Orbit System v2.0
          </span>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-text-secondary mb-6 tracking-wide text-sm md:text-base">
            Практическая программа наставничества для собственников бизнеса с оборотом от 300 000 Р
          </p>
        </Reveal>

        <Reveal delay={300}>
          <h1 className="text-white font-extrabold uppercase leading-[1.1] tracking-tighter {letter-spacing: -0.03em;} mb-8"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            Превратите бизнес в актив,<br />который работает без вас
          </h1>
        </Reveal>

        <Reveal delay={400}>
          <p className="text-text-secondary max-w-2xl mx-auto mb-12 text-lg font-light leading-relaxed">
            За 12 недель вы внедрите управленческий учет (P&L), настроите КРІ для сотрудников и оцифруете воронки продаж. Переход от интуитивного ведения дел к стратегии и масштабированию на основе цифр.
          </p>
        </Reveal>

        <Reveal delay={500} className="flex flex-col items-center gap-4">
          <Button variant="primary" className="min-w-[280px]">
            Запустить Orbit System
          </Button>
          <div className="flex items-center gap-2 text-[10px] text-text-secondary uppercase tracking-widest mt-2 opacity-60">
            <span className="text-accent">▷</span> Powered by Telegram Mini App. Вход без регистрации.
          </div>
        </Reveal>

        {/* Social Proof */}
        <Reveal delay={600} className="mt-16 flex flex-col items-center">
          <div className="flex -space-x-3 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-zinc-800 overflow-hidden">
                <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" className="w-full h-full object-cover grayscale opacity-70 hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
          <span className="text-text-secondary text-sm mb-2">Присоединиться к потоку</span>
          <a href="#form" className="text-accent text-sm hover:underline flex items-center gap-1">
            или записаться на диагностику <IconArrowRight className="w-4 h-4" />
          </a>
        </Reveal>

        {/* Trust Bar */}
        <div className="mt-24 w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 border-t border-white/10 pt-8">
          <Reveal delay={700} className="flex flex-col items-center border-r-0 md:border-r border-white/10">
            <span className="text-3xl font-bold text-white mb-1">x2.5</span>
            <span className="text-xs text-text-secondary uppercase tracking-wider">Средний рост чистой прибыли</span>
          </Reveal>
          <Reveal delay={800} className="flex flex-col items-center border-r-0 md:border-r border-white/10">
            <span className="text-3xl font-bold text-white mb-1">45+</span>
            <span className="text-xs text-text-secondary uppercase tracking-wider">Ниш в работе</span>
          </Reveal>
          <Reveal delay={900} className="flex flex-col items-center">
            <span className="text-3xl font-bold text-white mb-1">3 месяца</span>
            <span className="text-xs text-text-secondary uppercase tracking-wider">Длительность программы</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

// --- Problems (Bento) ---
export const Problems = () => {
  const problems = [
    { title: "Микроменеджмент", desc: "Собственник замыкает решения на себе, становясь узким горлышком.", grid: "md:col-span-2" },
    { title: "Стагнация показателей", desc: "Оборот замер на одной отметке. Нет понимания рычагов роста.", grid: "md:col-span-1" },
    { title: "Отсутствие оцифровки", desc: "Решения принимаются интуитивно, а не на основе данных.", grid: "md:col-span-1" },
    { title: "Тактика вместо стратегии", desc: "Тушение пожаров занимает 90% времени. На развитие нет ресурса.", grid: "md:col-span-2" },
  ];

  return (
    <Section id="problems">
      <div className="mb-16">
        <Reveal>
          <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase block mb-4">/ ERROR_LOG</span>
          <h2 className="text-3xl md:text-4xl font-bold uppercase text-white max-w-2xl">
            Проведите диагностику:<br />
            <span className="text-text-secondary">Где система сбоит?</span>
          </h2>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {problems.map((item, idx) => (
          <div key={idx} className={`${item.grid}`}>
            <Reveal delay={idx * 100} className="h-full">
              <TechCard hoverEffect className="h-full flex flex-col justify-between min-h-[240px]">
                <div className="w-8 h-8 mb-6 rounded-full bg-red-500/10 flex items-center justify-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                </div>
              </TechCard>
            </Reveal>
          </div>
        ))}
      </div>

      <Reveal delay={500} className="mt-8 text-center border-t border-white/5 pt-8">
        <p className="text-text-secondary">
          Вы теряете примерно <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">20-30</span> часов в неделю на операционку.
        </p>
      </Reveal>
    </Section>
  )
}

// --- Platform (Visual) ---
export const Platform = () => {
  return (
    <Section className="!py-0">
      <div className="relative rounded-3xl bg-gradient-to-b from-[#111] to-[#070708] border border-white/10 overflow-hidden p-8 md:p-20 text-center">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold uppercase text-white mb-8 max-w-3xl mx-auto">
            Управление обучением и бизнесом в вашем кармане
          </h2>
        </Reveal>

        {/* iPhone Mockup CSS Construction */}
        <Reveal delay={200} className="mt-12 flex justify-center">
          <div className="relative w-[300px] h-[600px] bg-[#1a1a1a] rounded-[50px] border-[8px] border-[#2a2a2a] shadow-2xl shadow-accent/10">
            {/* Dynamic Island */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-20"></div>

            {/* Screen Content */}
            <div className="w-full h-full bg-[#0a0a0a] rounded-[42px] overflow-hidden flex flex-col text-left relative">
              {/* App Header */}
              <div className="pt-14 px-6 pb-4">
                <div className="text-xs text-text-secondary uppercase tracking-wider mb-1">Dashboard</div>
                <div className="text-2xl font-bold text-white">My Orbit</div>
              </div>

              {/* Chart Area */}
              <div className="px-6 py-4">
                <div className="h-32 bg-gradient-to-b from-accent/20 to-transparent rounded-xl border border-accent/20 flex items-end justify-between p-4 pb-0 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-accent/10 font-bold text-6xl select-none">$$$</div>
                  {[30, 50, 45, 70, 60, 90, 85].map((h, i) => (
                    <div key={i} className="w-2 bg-accent" style={{ height: `${h}%` }}></div>
                  ))}
                </div>
              </div>

              {/* List Items */}
              <div className="flex-1 px-6 space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs">
                      <IconPlay className="w-3 h-3" />
                    </div>
                    <div className="flex-1">
                      <div className="h-2 w-24 bg-white/20 rounded mb-1"></div>
                      <div className="h-1.5 w-16 bg-white/10 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Nav */}
              <div className="h-16 bg-[#111] border-t border-white/10 flex items-center justify-around px-6">
                <div className="w-6 h-6 bg-accent rounded-full opacity-100 shadow-[0_0_10px_#1098F7]"></div>
                <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                <div className="w-6 h-6 bg-white/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="flex flex-wrap justify-center gap-4 md:gap-12 mt-16 text-xs md:text-sm font-bold uppercase tracking-widest text-text-secondary">
            <span className="flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full"></span> LMS 2.0 via Telegram</span>
            <span className="flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full"></span> Live-Tracker Metrics</span>
            <span className="flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full"></span> Focus Mode</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};
