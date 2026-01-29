import React, { useRef, useEffect, useState } from 'react';
import { Button, Reveal, Section, TechCard } from './UI';
import { IconCheck, IconLock, IconFire, IconAlertTriangle, IconPlus, IconMinus } from './Icons';

// --- Roadmap ---
export const Roadmap = () => {
    const steps = [
        { title: "Оцифровка показателей и аудит", artifact: "Artifact: P&L Report" },
        { title: "Систематизация менеджмента", artifact: "Artifact: Регламенты" },
        { title: "Управление продажами", artifact: "Artifact: Прогноз лидов" },
        { title: "Стратегия роста", artifact: "Artifact: Roadmap 2025" },
    ];

    const containerRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // Calculate how much of the section has been scrolled past
            const start = rect.top - windowHeight / 2;
            const end = rect.height;

            let percentage = (start * -1) / end;
            percentage = Math.max(0, Math.min(1, percentage));
            setProgress(percentage);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Section id="system">
            <div className="flex flex-col md:flex-row gap-12 md:gap-24 relative" ref={containerRef}>
                {/* Sticky Header */}
                <div className="md:w-1/3 md:sticky md:top-32 h-fit">
                    <Reveal>
                        <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase block mb-4">/ SYSTEM_CORE</span>
                        <h2 className="text-3xl md:text-4xl font-bold uppercase text-white mb-6">Трек развития бизнеса</h2>
                        <p className="text-text-secondary leading-relaxed">
                            12 недель работы. 4 спринта по ключевым областям бизнеса. Последовательное внедрение инструментов.
                        </p>
                    </Reveal>
                </div>

                {/* Timeline */}
                <div className="md:w-2/3 relative pl-8 border-l border-white/10">
                    {/* Progress Line */}
                    <div
                        className="absolute left-[-1px] top-0 w-[2px] bg-accent transition-all duration-100 ease-out"
                        style={{ height: `${progress * 100}%` }}
                    ></div>

                    <div className="space-y-24">
                        {steps.map((step, idx) => (
                            <Reveal key={idx} delay={idx * 100} className="relative group">
                                <div className={`absolute -left-[41px] top-0 w-5 h-5 rounded-full border-2 ${idx / steps.length < progress ? 'bg-accent border-accent' : 'bg-background border-white/20'} flex items-center justify-center transition-colors duration-500`}>
                                    {idx / steps.length < progress && <IconCheck className="w-3 h-3 text-white" />}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded text-xs text-accent uppercase tracking-wider">
                                    <IconLock className="w-3 h-3" />
                                    {step.artifact}
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

// --- Mentor ---
export const Mentor = () => {
    return (
        <section id="author" className="bg-secondary text-surface py-32 px-4 relative overflow-hidden">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <Reveal>
                    <div className="relative aspect-[4/5] bg-gray-200 overflow-hidden rounded-sm">
                        <img src="businessman-working-office-man-uses-phone-guy-is-sitting-office.jpg" alt="Mentor" className="w-full h-full object-cover grayscale contrast-125" />
                        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-4 max-w-xs">
                            <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Основатель</p>
                            <p className="font-bold text-lg">ИВАН ИВАНОВ</p>
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={200}>
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 uppercase tracking-tight">
                        Я не верю в мотивационные речи.
                    </h2>
                    <blockquote className="text-xl md:text-2xl leading-relaxed font-light border-l-4 border-accent pl-6 mb-12">
                        «В бизнесе работают только цифры, регламенты и жесткая дисциплина. Хаос нельзя масштабировать.»
                    </blockquote>

                    <div className="grid grid-cols-2 gap-8 mb-12">
                        <div>
                            <div className="text-4xl font-bold mb-1">12 лет</div>
                            <div className="text-xs uppercase tracking-wider text-gray-500">Опыта в управлении</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold mb-1">XXX млн</div>
                            <div className="text-xs uppercase tracking-wider text-gray-500">Оборот проектов</div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

// --- Cases ---
export const Cases = () => {
    return (
        <Section id="cases">
            <Reveal className="mb-16">
                <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase block mb-4">/ PROOF_OF_WORK</span>
                <h2 className="text-3xl md:text-4xl font-bold uppercase text-white">Кейсы участников</h2>
            </Reveal>

            {/* Cinematic Wide Card */}
            <Reveal>
                <div className="relative w-full aspect-[21/9] bg-zinc-900 rounded-lg overflow-hidden border border-white/10 group">
                    <img src="954c65b8-cb2e-4337-8433-f97384a43c2c.jpg" alt="Case Study" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out" />

                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

                    <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col md:flex-row items-end justify-between gap-8">
                        <div>
                            <div className="text-accent text-xs font-bold uppercase mb-2">Ниша: Производство мебели</div>
                            <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">Рост выручки <span className="text-accent">+140%</span></h3>
                            <p className="text-text-secondary max-w-xl">Внедрили сквозную аналитику, уволили неэффективного РОПа, пересобрали воронку продаж.</p>
                        </div>
                        <Button variant="outline" className="border-white text-white whitespace-nowrap">
                            [Смотреть разбор]
                        </Button>
                    </div>
                </div>
            </Reveal>
        </Section>
    );
};

// --- Pricing ---
export const Pricing = () => {
    return (
        <Section id="price">
            <div className="text-center mb-16">
                <Reveal>
                    <h2 className="text-3xl md:text-5xl font-bold uppercase text-white mb-4">Выберите свой трек</h2>
                    <p className="text-text-secondary">Инвестиция, которая окупается в среднем за 2 месяца</p>
                </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Group Track */}
                <Reveal delay={100} className="h-full">
                    <div className="h-full p-8 border border-white/10 bg-surface/50 flex flex-col relative group hover:border-white/30 transition-colors">
                        <div className="mb-8">
                            <div className="text-sm text-text-secondary uppercase tracking-widest mb-2">Group Track</div>
                            <div className="text-3xl font-bold text-white">8 недель</div>
                        </div>
                        <ul className="space-y-4 mb-12 flex-1 text-sm text-text-secondary">
                            <li className="flex items-start gap-3"><IconCheck className="w-5 h-5 text-accent shrink-0" /> Работа в мини-группе</li>
                            <li className="flex items-start gap-3"><IconCheck className="w-5 h-5 text-accent shrink-0" /> Доступ к базе знаний</li>
                            <li className="flex items-start gap-3"><IconCheck className="w-5 h-5 text-accent shrink-0" /> Еженедельные разборы</li>
                        </ul>
                        <div className="mt-auto">
                            <div className="text-2xl font-bold text-white mb-4">[Сумма] ₽</div>
                            <Button variant="primary" className="w-full">[Подать заявку]</Button>
                        </div>
                    </div>
                </Reveal>

                {/* Personal Track (VIP) */}
                <Reveal delay={200} className="h-full">
                    <div className="h-full p-8 border border-accent/50 bg-accent/5 flex flex-col relative overflow-hidden">
                        <div className="absolute top-4 right-4 flex items-center gap-1 text-xs text-accent font-bold uppercase border border-accent/30 px-2 py-1 rounded">
                            <IconFire className="w-3 h-3" /> Осталось 2 места
                        </div>

                        <div className="mb-8">
                            <div className="text-sm text-accent uppercase tracking-widest mb-2">Personal Track</div>
                            <div className="text-3xl font-bold text-white">12 недель</div>
                        </div>
                        <ul className="space-y-4 mb-12 flex-1 text-sm text-white/80">
                            <li className="flex items-start gap-3"><IconCheck className="w-5 h-5 text-accent shrink-0" /> Личное менторство</li>
                            <li className="flex items-start gap-3"><IconCheck className="w-5 h-5 text-accent shrink-0" /> Выездной аудит бизнеса</li>
                            <li className="flex items-start gap-3"><IconCheck className="w-5 h-5 text-accent shrink-0" /> Стратегическая сессия с командой</li>
                            <li className="flex items-start gap-3"><IconCheck className="w-5 h-5 text-accent shrink-0" /> 24/7 Поддержка в Telegram</li>
                        </ul>
                        <div className="mt-auto">
                            <div className="text-2xl font-bold text-white mb-4">[Сумма] ₽</div>
                            <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-white">
                                [Записаться]
                            </Button>
                        </div>
                    </div>
                </Reveal>
            </div>
        </Section>
    );
};

// --- Warning ---
export const Warning = () => {
    return (
        <section className="py-20 bg-zinc-900 border-y border-white/5">
            <div className="max-w-[1440px] mx-auto px-4 md:px-8">
                <Reveal>
                    <div className="flex flex-col md:flex-row items-start gap-8">
                        <div className="md:w-1/3">
                            <div className="flex items-center gap-3 text-red-500 mb-4">
                                <IconAlertTriangle />
                                <h3 className="font-bold uppercase tracking-widest">Кому методология не подойдет</h3>
                            </div>
                        </div>
                        <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h4 className="font-bold text-white mb-2">Стадия MVP</h4>
                                <p className="text-sm text-text-secondary">Если у вас еще нет продаж и проверенной бизнес-модели.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-white mb-2">Поиск исполнителя</h4>
                                <p className="text-sm text-text-secondary">Мы не делаем работу за вас. Мы строим систему вашими руками.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-white mb-2">Нет времени</h4>
                                <p className="text-sm text-text-secondary">Требуется 4-6 часов в неделю на внедрение инструментов.</p>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

// --- FAQ ---
export const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const items = [
        { q: "У меня специфическая ниша, это сработает?", a: "Инструменты менеджмента (P&L, KPI, оргструктура) универсальны для 95% бизнесов." },
        { q: "Какая нагрузка в неделю?", a: "Рассчитывайте на 4-6 часов плотной работы. Это не обучение, это перестройка процессов." },
        { q: "Какие гарантии?", a: "Мы гарантируем качество методологии. Результат зависит от вашего внедрения." },
        { q: "Возможна ли оплата от юрлица?", a: "Да, мы работаем официально, предоставляем закрывающие документы." },
    ];

    return (
        <Section>
            <h2 className="text-3xl font-bold uppercase text-white mb-12">FAQ</h2>
            <div className="max-w-3xl mx-auto border-t border-white/10">
                {items.map((item, idx) => (
                    <div key={idx} className="border-b border-white/10">
                        <button
                            className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                        >
                            <span className="font-medium text-lg text-white group-hover:text-accent transition-colors pr-8">{item.q}</span>
                            <span className="text-accent">
                                {openIndex === idx ? <IconMinus /> : <IconPlus />}
                            </span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-40 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
                            <p className="text-text-secondary">{item.a}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};

// --- Footer & Form ---
export const Footer = () => {
    return (
        <footer id="form" className="bg-[#050505] pt-24 pb-12 px-4 border-t border-white/5">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <Reveal>
                    <h2 className="text-4xl md:text-6xl font-bold uppercase text-white mb-6">Записаться на диагностику</h2>
                    <p className="text-text-secondary mb-12">Оставьте заявку на стратегическую сессию. Разберем вашу ситуацию.</p>

                    <form className="max-w-md mx-auto space-y-4">
                        <input type="text" placeholder="Имя" className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-accent focus:outline-none focus:bg-white/10 transition-colors" />
                        <input type="tel" placeholder="Телефон" className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-accent focus:outline-none focus:bg-white/10 transition-colors" />
                        <input type="text" placeholder="Ник в Telegram" className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-accent focus:outline-none focus:bg-white/10 transition-colors" />
                        <select className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-accent focus:outline-none focus:bg-white/10 transition-colors appearance-none">
                            <option value="" disabled selected>Текущий оборот</option>
                            <option value="300-500">300k - 500k</option>
                            <option value="500-1m">500k - 1m</option>
                            <option value="1m+">1m+</option>
                        </select>
                        <Button variant="primary" className="w-full mt-4">
                            [Отправить заявку]
                        </Button>
                        <p className="text-[10px] text-text-secondary/50 mt-4">
                            Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.
                        </p>
                    </form>
                </Reveal>
            </div>

            <div className="max-w-[1440px] mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-text-secondary gap-4">
                <div>© 2024 БИЗНЕС-ОРБИТА. Все права защищены.</div>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white">Политика конфиденциальности</a>
                    <a href="#" className="hover:text-white">Договор-оферта</a>
                </div>
                <div className="flex gap-4">
                    <span className="opacity-50">Designed for CRO</span>
                </div>
            </div>
        </footer>
    );
};
