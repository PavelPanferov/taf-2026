import React from 'react';
import { SlideProps } from '../types';
import { Card, Tag, SlideHeader, ScreenFrame } from './UI';
import {
  Heart, ArrowRight,
  Mic, Search, Brain, Eye, Database,
  Code2, Trophy, Users,
  Zap, FileText, Send, Rocket,
  Shield, Clock, BarChart3,
  MessageSquare, Terminal,
  Target, Star, Lightbulb, ChevronRight,
  Globe, Image, BookOpen, Compass,
  Table, Wrench
} from 'lucide-react';

const base = import.meta.env.BASE_URL;
const TOTAL = 18;

// ═══════════════════════════════════════════
// БЛОК 1: ВСТУПЛЕНИЕ [0:00—3:00]
// ═══════════════════════════════════════════

// ─── SLIDE 01: Титульный ─────────────────────────────────────────

export const Slide01Title: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 text-center relative">
    <div className="anim-fade-up">
      <Tag>TMF 2026 | 14 февраля</Tag>
    </div>
    <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight mt-8 anim-fade-up-d1 leading-[1.05]">
      <span className="text-primary">Hacking</span> the Agency
    </h1>
    <p className="text-2xl md:text-3xl text-slate-400 mt-6 anim-fade-up-d2 max-w-4xl leading-relaxed">
      Как строить свои AI-продукты,<br />а не покупать чужие
    </p>
    <div className="mt-14 anim-fade-up-d3">
      <div className="flex items-center gap-5 justify-center">
        <div className="w-1.5 h-14 bg-primary rounded-full" />
        <div className="text-left">
          <p className="text-3xl font-semibold">Павел Панферов</p>
          <p className="text-xl text-slate-400 font-mono">CDTO, We Digital</p>
        </div>
      </div>
    </div>
  </div>
);

// ─── SLIDE 02: Знакомство ──────────────────────────────────────

export const Slide02About: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-8 md:p-12 relative">
    <SlideHeader tag="знакомство" slideNum={2} total={TOTAL} />
    <div className="flex-1 flex items-center gap-10">
      {/* Left: Photo + Info */}
      <div className="w-[320px] flex-shrink-0 anim-fade-left">
        <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 w-[280px] h-[340px] relative mx-auto">
          <img src={`${base}pavel-photo.jpg`} alt="Павел Панферов" className="w-full h-full object-cover object-top" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5">
            <h3 className="text-2xl font-bold text-white">Павел Панферов</h3>
            <p className="text-sm text-white/70 font-mono font-bold mt-1">CDTO, WE DIGITAL</p>
          </div>
        </div>
        <div className="mt-5 space-y-3">
          {[
            "Топ-1 маркетинговое агентство ЦА",
            "3+ года в AI, сооснователь AI Lab",
            "Строю внутренние продукты на AI",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-lg text-slate-300">
              <ArrowRight size={16} className="text-primary flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Right: Question to audience */}
      <div className="flex-1 anim-fade-right flex flex-col gap-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-5">
            <Users size={28} className="text-primary" />
            <h3 className="text-2xl font-bold">Вопрос к залу</h3>
          </div>
          <p className="text-3xl font-semibold leading-relaxed">
            Кто пользуется <span className="text-primary">Claude Code</span> / <span className="text-primary">GPT Codex</span><br />
            или слышал про них?
          </p>
          <p className="text-xl text-slate-400 mt-4">
            Поднимите руку.
          </p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <Target size={24} className="text-primary" />
            <h3 className="text-xl font-bold">Сегодня я покажу</h3>
          </div>
          <p className="text-xl text-slate-300 leading-relaxed">
            Как мы за <span className="text-white font-semibold">$100/мес</span> и <span className="text-white font-semibold">без команды разработки</span> построили два продукта, которые изменили работу агентства.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// ─── SLIDE 03: 14 февраля ────────────────────────────────────────

export const Slide03WakeUp: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 text-center relative">
    <div className="max-w-5xl">
      <div className="anim-fade-up">
        <p className="text-xl font-mono text-slate-500 uppercase tracking-[0.3em] mb-8">вспомните</p>
      </div>
      <h2 className="text-5xl md:text-7xl font-bold leading-tight anim-fade-up-d1">
        Февраль <span className="text-slate-500">2020</span>
      </h2>
      <p className="text-2xl text-slate-400 mt-6 anim-fade-up-d2 max-w-3xl mx-auto leading-relaxed">
        Дети в школе. Вы жмёте руки. Планируете отпуск.<br />
        Через <span className="text-white font-semibold">три недели</span> мир изменился.
      </p>
      <div className="mt-14 anim-fade-up-d3">
        <h2 className="text-5xl md:text-7xl font-bold leading-tight">
          Февраль <span className="text-primary">2026</span>
        </h2>
        <p className="text-2xl text-slate-300 mt-6 max-w-3xl mx-auto leading-relaxed">
          Мы в фазе <span className="text-primary font-semibold">«это преувеличение»</span>.<br />
          Того, что больше ковида.
        </p>
      </div>
      <div className="mt-10 anim-fade-up-d4">
        <p className="text-base text-slate-600">
          Matt Shumer · <span className="text-slate-500">«Something Big Is Happening»</span> · 9 фев 2026
        </p>
      </div>
    </div>
  </div>
);

// ─── SLIDE 03b: Timeline — скорость прогресса ────────────────────

export const Slide03bTimeline: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative">
    <div className="max-w-5xl w-full">
      <h2 className="text-3xl md:text-5xl font-bold mb-14 anim-fade-up text-center">
        Скорость, к которой <span className="text-primary">мы не готовы</span>
      </h2>
      <div className="space-y-5">
        {[
          { year: '2022', text: 'AI не мог посчитать 7 × 8', color: 'text-slate-500', bg: 'bg-slate-700/30', delay: 'anim-fade-up-d1' },
          { year: '2023', text: 'Сдал экзамен на адвоката', color: 'text-slate-400', bg: 'bg-slate-700/40', delay: 'anim-fade-up-d2' },
          { year: '2024', text: 'Пишет рабочий софт, объясняет науку', color: 'text-slate-300', bg: 'bg-slate-700/50', delay: 'anim-fade-up-d3' },
          { year: '2025', text: 'Лучшие инженеры мира передают работу AI', color: 'text-white', bg: 'bg-white/5', delay: 'anim-fade-up-d4' },
          { year: '2026', text: 'AI пишет код, сам тестирует, сам итерирует. Новая эра.', color: 'text-primary', bg: 'bg-primary/10 border-primary/20', delay: 'anim-fade-up-d4' },
        ].map((item) => (
          <div key={item.year} className={`flex items-center gap-6 ${item.delay}`}>
            <span className={`text-3xl font-bold font-mono w-20 flex-shrink-0 text-right ${item.color}`}>{item.year}</span>
            <div className={`flex-1 ${item.bg} border border-white/10 rounded-xl px-8 py-4`}>
              <p className={`text-xl ${item.color}`}>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-lg text-slate-500 mt-10 anim-fade-up-d4">
        Сложность задач, решаемых AI автономно, <span className="text-white font-semibold">удваивается каждые 4-7 месяцев</span>
      </p>
    </div>
  </div>
);

// ─── SLIDE 04: Проблема SaaS ─────────────────────────────────────

export const Slide04SaasProblem: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 text-center relative">
    <div className="max-w-5xl">
      <div className="anim-fade-up mb-10">
        <div className="flex items-center justify-center gap-4 opacity-40 mb-4">
          <div className="bg-slate-700/50 border border-slate-600 rounded-xl px-5 py-3 text-lg font-mono text-slate-500 -rotate-3">Bitrix</div>
          <div className="bg-slate-700/50 border border-slate-600 rounded-xl px-5 py-3 text-lg font-mono text-slate-500 rotate-2 -mt-2">Jira</div>
          <div className="bg-slate-700/50 border border-slate-600 rounded-xl px-5 py-3 text-lg font-mono text-slate-500 -rotate-1 mt-1">Salesforce</div>
          <div className="bg-slate-700/50 border border-slate-600 rounded-xl px-5 py-3 text-lg font-mono text-slate-500 rotate-3">SAP</div>
          <div className="bg-slate-700/50 border border-slate-600 rounded-xl px-5 py-3 text-lg font-mono text-slate-500 -rotate-2 -mt-3">1С</div>
        </div>
        <p className="text-xl font-mono text-red-400/60 tracking-[0.3em] uppercase">legacy</p>
      </div>
      <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight anim-fade-up-d1">
        Эра «коробочных решений»<br />
        <span className="text-primary">закончилась</span>.
      </h2>
      <div className="mt-10 anim-fade-up-d3">
        <p className="text-2xl text-slate-300">
          Если вы понимаете бизнес-логику —<br />
          вы можете <span className="text-white font-semibold">дописать свой софт</span>.
        </p>
        <p className="text-lg text-slate-500 mt-6 anim-fade-up-d4">
          Юристы, финансисты, маркетологи — все в одной лодке.<br />
          Кто адаптируется первым — <span className="text-slate-300">заберёт клиентов остальных</span>.
        </p>
      </div>
    </div>
  </div>
);


// ═══════════════════════════════════════════
// БЛОК 2: КЕЙСЫ [3:00—10:00]
// ═══════════════════════════════════════════

// ─── SLIDE 05: InfluenceHub ──────────────────────────────────────

export const Slide05InfluenceHub: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-8 md:p-12 relative">
    <SlideHeader tag="influence hub" slideNum={5} total={TOTAL} />
    <div className="flex-1 flex items-center gap-10">
      {/* Left: Before/After */}
      <div className="w-[35%] anim-fade-left">
        <div className="mb-8">
          <p className="text-lg font-mono text-slate-500 uppercase tracking-wider mb-4">Было</p>
          <div className="space-y-3 text-xl text-slate-400">
            <div className="flex items-center gap-3"><Clock size={22} className="text-slate-500 flex-shrink-0" /> 4 часа / неделю на ресерч</div>
            <div className="flex items-center gap-3"><FileText size={22} className="text-slate-500 flex-shrink-0" /> Excel и «мне кажется»</div>
          </div>
        </div>
        <div className="w-full h-px bg-slate-700 my-6" />
        <div>
          <p className="text-lg font-mono text-primary uppercase tracking-wider mb-4">Стало</p>
          <div className="space-y-3 text-xl text-white font-semibold">
            <div className="flex items-center gap-3"><Zap size={22} className="text-primary flex-shrink-0" /> 374 блогера в базе</div>
            <div className="flex items-center gap-3"><BarChart3 size={22} className="text-primary flex-shrink-0" /> 50+ метрик анализа</div>
            <div className="flex items-center gap-3"><Eye size={22} className="text-primary flex-shrink-0" /> Клиент видит данные</div>
          </div>
        </div>
      </div>
      {/* Right: Real screenshot */}
      <div className="w-[65%] anim-fade-right">
        <ScreenFrame title="influence.wedigital.uz">
          <div className="relative w-full aspect-[16/11] rounded-lg overflow-hidden">
            <img
              src={`${base}screenshot-influencehub.png`}
              alt="InfluenceHub — База блогеров"
              className="w-full h-full object-cover object-left-top"
            />
          </div>
        </ScreenFrame>
      </div>
    </div>
  </div>
);

// ─── SLIDE 06: InfluenceHub — для менеджеров и клиентов ──────────

export const Slide06HubBothSides: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-6 md:p-8 relative">
    <SlideHeader tag="influence hub" slideNum={6} total={TOTAL} />
    <div className="flex-1 flex items-start gap-6 mt-2 overflow-hidden">
      {/* Left: Менеджеры */}
      <div className="w-[50%] anim-fade-left flex flex-col min-h-0">
        <p className="text-base font-mono text-primary uppercase tracking-wider mb-2">Для менеджеров</p>
        <p className="text-lg text-slate-400 mb-3">
          Аналитика по блогерам: метрики, CPM, аудитория, подсказки.
        </p>
        <ScreenFrame title="Ключевые метрики подборки">
          <div className="relative w-full overflow-hidden rounded-lg" style={{ maxHeight: 'calc(100vh - 280px)' }}>
            <img
              src={`${base}screenshot-client-metrics.png`}
              alt="InfluenceHub — метрики подборки"
              className="w-full h-auto object-cover object-top"
            />
          </div>
        </ScreenFrame>
      </div>
      {/* Right: Клиенты */}
      <div className="w-[50%] anim-fade-right flex flex-col min-h-0">
        <p className="text-base font-mono text-emerald-400 uppercase tracking-wider mb-2">Для клиентов</p>
        <p className="text-lg text-slate-400 mb-3">
          Готовая презентация: вовлечённость, охваты, рост — понятно без звонка.
        </p>
        <ScreenFrame title="Презентация клиенту">
          <div className="relative w-full overflow-hidden rounded-lg" style={{ maxHeight: 'calc(100vh - 280px)' }}>
            <img
              src={`${base}screenshot-client-engagement.png`}
              alt="InfluenceHub — клиентская презентация"
              className="w-full h-auto object-cover object-top"
            />
          </div>
        </ScreenFrame>
      </div>
    </div>
  </div>
);

// ─── SLIDE 07: WeTracker — боль и решение ────────────────────────

export const Slide07WeTracker: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-8 md:p-12 relative">
    <SlideHeader tag="we tracker" slideNum={7} total={TOTAL} />
    <div className="flex-1 flex items-center gap-12">
      <div className="w-[45%] anim-fade-left">
        {/* Pain */}
        <div className="mb-8">
          <p className="text-lg font-mono text-red-400/60 uppercase tracking-wider mb-4">Боль</p>
          <p className="text-2xl text-slate-300 leading-relaxed">
            Клиент спрашивает: <span className="text-white font-semibold">«Почему баннер стоит 8 часов?»</span>
          </p>
          <p className="text-xl text-slate-500 mt-3">
            А у нас нет ответа в цифрах.
          </p>
        </div>
        <div className="w-full h-px bg-slate-700 my-6" />
        {/* Solution */}
        <div>
          <p className="text-lg font-mono text-primary uppercase tracking-wider mb-4">Решение</p>
          <p className="text-2xl text-white font-semibold leading-relaxed mb-6">
            Трекинг времени с геймификацией
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <Zap size={22} className="text-orange-400" />
              </div>
              <span className="text-xl text-slate-200">Стрики и ачивки</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Shield size={22} className="text-emerald-400" />
              </div>
              <span className="text-xl text-slate-200">Прозрачный отчёт клиенту</span>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[55%] anim-fade-right flex items-center justify-center">
        {/* Phone frame with GIF */}
        <div className="relative w-[280px]">
          <div className="bg-slate-800 rounded-[2.5rem] p-3 border border-slate-700 shadow-2xl">
            <div className="bg-black rounded-[2rem] overflow-hidden">
              <div className="w-full aspect-[9/19.5] overflow-hidden">
                <img
                  src={`${base}we-tracker-demo.gif`}
                  alt="WE Tracker — демо"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);


// ═══════════════════════════════════════════
// БЛОК 3: МЕТОДОЛОГИЯ [10:00—22:00]
// ═══════════════════════════════════════════

// ─── SLIDE 08: Алгоритм (3 шага) ────────────────────────────────

export const Slide08Algorithm: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 text-center relative">
    <div className="max-w-5xl">
      <div className="anim-fade-up mb-6">
        <Tag>Методология</Tag>
      </div>
      <h2 className="text-4xl md:text-5xl font-bold mb-14 anim-fade-up-d1">
        Как мы это <span className="text-primary">строим</span>
      </h2>
      <div className="flex items-center justify-center gap-6 md:gap-8">
        <div className="flex-1 anim-fade-up-d1">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-5">
              <Search size={36} className="text-primary" />
            </div>
            <p className="text-lg font-mono text-primary mb-2">01</p>
            <p className="text-2xl font-bold">AI-Аудит</p>
            <p className="text-lg text-slate-400 mt-2">Вытащить боль</p>
          </div>
        </div>
        <ArrowRight size={36} className="text-slate-600 flex-shrink-0 anim-fade-up-d2" />
        <div className="flex-1 anim-fade-up-d2">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-5">
              <Target size={36} className="text-primary" />
            </div>
            <p className="text-lg font-mono text-primary mb-2">02</p>
            <p className="text-2xl font-bold">Матрица</p>
            <p className="text-lg text-slate-400 mt-2">Отсеять лишнее</p>
          </div>
        </div>
        <ArrowRight size={36} className="text-slate-600 flex-shrink-0 anim-fade-up-d3" />
        <div className="flex-1 anim-fade-up-d3">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-5">
              <Terminal size={36} className="text-primary" />
            </div>
            <p className="text-lg font-mono text-primary mb-2">03</p>
            <p className="text-2xl font-bold">Сборка</p>
            <p className="text-lg text-slate-400 mt-2">Claude Code + API</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─── SLIDE 09: Шаг 1 — AI-Интервью ──────────────────────────────

export const Slide09AIInterview: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-8 md:p-12 relative">
    <SlideHeader tag="Шаг 1: Аудит" slideNum={9} total={TOTAL} />
    <div className="flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full">
      <h2 className="text-3xl md:text-5xl font-bold mb-4 anim-fade-up leading-tight">
        Аудит процессов за <span className="text-primary">15 минут</span>
      </h2>
      <p className="text-xl text-slate-400 mb-8 anim-fade-up-d1">
        Не проводите совещания. Запустите этот промпт.
      </p>
      <div className="anim-fade-up-d2">
        <div className="bg-[#0d1117] border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
          <div className="flex items-center gap-2 px-5 py-3 bg-[#161b22] border-b border-slate-700">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-3 text-sm text-slate-500 font-mono">prompt.txt</span>
          </div>
          <div className="px-8 py-6">
            <p className="font-mono text-base md:text-lg leading-[1.8] text-emerald-300/90">
              <span className="text-slate-400">Ты —</span> <span className="text-white">Senior бизнес-аналитик</span><span className="text-slate-400">.</span><br />
              <span className="text-slate-400">Задача:</span> <span className="text-white">проинтервьюировать меня</span><span className="text-slate-400">, чтобы найти процессы,</span><br />
              <span className="text-slate-400">которые можно</span> <span className="text-white">автоматизировать или улучшить с помощью AI</span><span className="text-slate-400">.</span><br /><br />
              <span className="text-yellow-300">Правила:</span><br />
              <span className="text-slate-400">• Задавай строго по</span> <span className="text-primary">1 вопросу</span> <span className="text-slate-400">за раз</span><br />
              <span className="text-slate-400">• Начни с общего:</span> <span className="text-white">роль, чем занимаюсь, типичный день</span><br />
              <span className="text-slate-400">• Копай вглубь:</span> <span className="text-white">где теряется время, что руками, что раздражает</span><br />
              <span className="text-slate-400">• Если ответ поверхностный — переспрашивай:</span><br />
              <span className="text-slate-500">  «Сколько времени?», «Как часто?», «Что будет, если не сделать?»</span><br />
              <span className="text-slate-400">•</span> <span className="text-red-400">Не предлагай решения до конца интервью</span>
            </p>
          </div>
        </div>
      </div>
      <p className="text-xl text-slate-400 mt-6 anim-fade-up-d3">
        Отправьте руководителям отделов. <span className="text-white font-semibold">15 минут — и у вас список болей.</span>
      </p>
    </div>
  </div>
);

// ─── SLIDE 10: Шаг 2 — Матрица приоритизации ────────────────────

export const Slide10Matrix: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-8 md:p-12 relative">
    <SlideHeader tag="Шаг 2: Выбор" slideNum={10} total={TOTAL} />
    <div className="flex-1 flex items-center justify-center">
      <div className="w-full max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 anim-fade-up text-center">
          Куда направить ресурсы?
        </h2>
        <p className="text-lg text-slate-400 mb-8 anim-fade-up text-center">
          Нанесите идеи из аудита на матрицу. Начните с правого верхнего угла.
        </p>
        <div className="relative anim-fade-up-d1">
          {/* Y-axis label */}
          <div className="absolute -left-2 top-1/2 -translate-y-1/2 -translate-x-full">
            <p className="text-base font-mono text-slate-500 [writing-mode:vertical-lr] rotate-180 tracking-wider">
              Ценность для клиента ↑
            </p>
          </div>
          {/* X-axis label */}
          <p className="text-base font-mono text-slate-500 tracking-wider absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
            Внутренняя эффективность →
          </p>
          {/* 2x2 Grid */}
          <div className="grid grid-cols-2 grid-rows-2 border border-slate-600 rounded-xl overflow-hidden">
            {/* Top-Left: Wow */}
            <div className="border-r border-b border-slate-600 p-6 bg-yellow-500/[0.03] min-h-[150px]">
              <p className="text-lg font-bold text-yellow-400/80 mb-2">Вау-эффект</p>
              <p className="text-base text-slate-500 mb-4">Клиент доволен, но вы не экономите</p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-sm px-3 py-1.5 rounded-full">Персональные дашборды</span>
                <span className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-sm px-3 py-1.5 rounded-full">Видео-отчёты</span>
              </div>
            </div>
            {/* Top-Right: WIN-WIN */}
            <div className="border-b border-slate-600 p-6 bg-primary/[0.05] min-h-[150px] relative">
              <p className="text-lg font-bold text-primary mb-2">Начинайте здесь</p>
              <p className="text-base text-slate-400 mb-4">Польза клиенту + экономия вам</p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-primary/15 border border-primary/30 text-white text-sm px-3 py-1.5 rounded-full font-medium">Аналитика подрядчиков</span>
                <span className="bg-primary/15 border border-primary/30 text-white text-sm px-3 py-1.5 rounded-full font-medium">Трекинг задач с отчётом</span>
              </div>
              <Star size={20} className="text-primary absolute top-4 right-4" fill="currentColor" />
            </div>
            {/* Bottom-Left: Low priority */}
            <div className="border-r border-slate-600 p-6 bg-red-500/[0.02] min-h-[150px]">
              <p className="text-lg font-bold text-red-400/70 mb-2">Не тратьте время</p>
              <p className="text-base text-slate-500 mb-4">Ни вам, ни клиенту</p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-red-500/10 border border-red-500/20 text-red-300/70 text-sm px-3 py-1.5 rounded-full">AI-генерация ради фана</span>
                <span className="bg-red-500/10 border border-red-500/20 text-red-300/70 text-sm px-3 py-1.5 rounded-full">Чат-бот «для галочки»</span>
              </div>
            </div>
            {/* Bottom-Right: Cost optimization */}
            <div className="p-6 bg-emerald-500/[0.02] min-h-[150px]">
              <p className="text-lg font-bold text-emerald-400/80 mb-2">Тихая оптимизация</p>
              <p className="text-base text-slate-500 mb-4">Клиент не видит, но маржа растёт</p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm px-3 py-1.5 rounded-full">Транскрибация встреч</span>
                <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm px-3 py-1.5 rounded-full">Авто-отчёты</span>
              </div>
            </div>
          </div>
        </div>
        {/* Quick Filter — below matrix */}
        <div className="flex items-center justify-center gap-6 mt-14 anim-fade-up-d2">
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-3">
            <span className="text-sm font-mono text-primary">?1</span>
            <span className="text-base text-slate-300">Клиент увидит разницу?</span>
          </div>
          <span className="text-2xl text-slate-600">+</span>
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-3">
            <span className="text-sm font-mono text-primary">?2</span>
            <span className="text-base text-slate-300">Сэкономит &gt;5 часов/неделю?</span>
          </div>
          <span className="text-2xl text-slate-600">=</span>
          <div className="flex items-center gap-3 bg-primary/10 border border-primary/30 rounded-xl px-5 py-3">
            <span className="text-base text-white font-semibold">Оба «да» → <span className="text-primary">строй первым</span></span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─── SLIDE 11: Шаг 3 — Claude Code ──────────────────────────────

export const Slide11ClaudeCode: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-8 md:p-12 relative">
    <SlideHeader tag="Шаг 3: Сборка" slideNum={11} total={TOTAL} />
    <div className="flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full">
      <h2 className="text-3xl md:text-5xl font-bold mb-3 anim-fade-up">
        Цикл сборки — <span className="text-primary">от боли до MVP</span>
      </h2>
      <p className="text-xl text-slate-400 mb-16 anim-fade-up-d1">
        Повторяемый процесс. Каждый круг = новый продукт.
      </p>
      {/* Pipeline — clean horizontal chain */}
      <div className="flex items-center justify-center gap-3 anim-fade-up-d2">
        {[
          { icon: Mic, title: 'Запиши боль', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
          { icon: FileText, title: 'Транскрибируй', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
          { icon: Brain, title: 'Опиши MVP', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
          { icon: Terminal, title: 'Собери', color: 'text-primary', bg: 'bg-primary/10 border-primary/20' },
          { icon: Users, title: 'Покажи', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
          { icon: Rocket, title: 'Итерируй', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
        ].map((step, i, arr) => (
          <React.Fragment key={step.title}>
            <div className="flex flex-col items-center gap-3">
              <div className={`w-16 h-16 rounded-2xl ${step.bg} border flex items-center justify-center`}>
                <step.icon size={28} className={step.color} />
              </div>
              <p className="text-base font-semibold text-white whitespace-nowrap">{step.title}</p>
            </div>
            {i < arr.length - 1 && (
              <ChevronRight size={20} className="text-slate-600 flex-shrink-0 mt-[-24px]" />
            )}
          </React.Fragment>
        ))}
      </div>
      {/* Bottom line — compact stats */}
      <p className="text-center text-lg text-slate-500 mt-16 anim-fade-up-d3">
        <span className="text-white font-semibold">1 человек</span>
        {' · '}
        <span className="text-primary font-semibold">3 недели</span>
        {' · '}
        <span className="text-white font-semibold">$100/мес</span>
        {' → '}
        <span className="text-primary font-bold">MVP готов</span>
      </p>
    </div>
  </div>
);


// ─── SLIDE 12: Vibe Coding vs Vibe Debugging (мем) ──────────────

export const Slide12Memes: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative">
    <div className="max-w-6xl w-full flex flex-col items-center">
      <div className="anim-fade-up mb-8 flex items-end justify-center gap-8 max-w-7xl">
        <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 flex-1 max-w-[620px]">
          <img
            src={`${base}meme-vibe-coding.png`}
            alt="Vibe Coding"
            className="w-full h-auto block"
          />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 flex-1 max-w-[620px]">
          <img
            src={`${base}meme-vibe-debugging.png`}
            alt="Vibe Debugging"
            className="w-full h-auto block"
          />
        </div>
      </div>
      <p className="text-2xl text-slate-400 anim-fade-up-d1 text-center">
        Без понимания бизнес-логики — <span className="text-white font-semibold">это ваше будущее</span>.
      </p>
    </div>
  </div>
);


// ═══════════════════════════════════════════
// БЛОК 4: СТЕК И СОВЕТЫ [22:00—27:00]
// ═══════════════════════════════════════════

// ─── SLIDE 13: Мой стек инструментов ─────────────────────────────

export const Slide13Toolstack: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-8 md:p-12 relative">
    <SlideHeader tag="Инструменты" slideNum={13} total={TOTAL} />
    <div className="flex-1 flex flex-col justify-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-10 anim-fade-up">
        Мой стек <span className="text-primary">прямо сейчас</span>
      </h2>
      <div className="flex gap-8 items-start">
        <div className="grid grid-cols-2 gap-5 flex-1">
          {[
            { icon: Table, label: 'Таблицы / Excel', tool: 'Claude', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', delay: 'anim-fade-up-d1' },
            { icon: Search, label: 'Ресерч', tool: 'Perplexity, ChatGPT, Grok', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20', delay: 'anim-fade-up-d1' },
            { icon: Terminal, label: 'Создание продуктов', tool: 'Claude Code — $100/мес', color: 'text-primary', bg: 'bg-primary/10 border-primary/20', delay: 'anim-fade-up-d2' },
            { icon: Image, label: 'Генерация картинок', tool: 'NanaBanana Pro', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', delay: 'anim-fade-up-d2' },
            { icon: BookOpen, label: 'Работа с информацией', tool: 'NotebookLM', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', delay: 'anim-fade-up-d3' },
            { icon: Compass, label: 'AI Браузер', tool: 'Comet', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20', delay: 'anim-fade-up-d3' },
          ].map((item) => (
            <div key={item.label} className={`flex items-center gap-5 bg-white/5 border border-white/10 rounded-xl px-6 py-5 ${item.delay}`}>
              <div className={`w-12 h-12 rounded-xl ${item.bg} border flex items-center justify-center flex-shrink-0`}>
                <item.icon size={24} className={item.color} />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-lg text-slate-400">{item.label}</span>
                <p className="text-xl font-semibold text-white truncate">{item.tool}</p>
              </div>
            </div>
          ))}
        </div>
        {/* QR to Notion tools list */}
        <div className="flex-shrink-0 flex flex-col items-center gap-4 anim-fade-up-d3">
          <div className="bg-white rounded-2xl p-3 w-40 h-40 shadow-lg shadow-white/5">
            <img
              src={`${base}qr-notion-tools.png`}
              alt="QR — AI инструменты 2026"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-sm text-slate-400 text-center leading-snug max-w-[170px]">
            Топовые AI инструменты<br />2026 года
          </p>
        </div>
      </div>
    </div>
  </div>
);

// ─── SLIDE 14: Практические советы ───────────────────────────────

export const Slide14Tips: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col p-8 md:p-12 relative">
    <SlideHeader tag="Советы" slideNum={14} total={TOTAL} />
    <div className="flex-1 flex flex-col justify-center max-w-5xl">
      <h2 className="text-4xl md:text-5xl font-bold mb-10 anim-fade-up">
        Что начать <span className="text-primary">завтра</span>
      </h2>
      <div className="space-y-5">
        {[
          { num: '01', title: 'Записывайте все встречи', desc: 'TLDV, Otter или просто диктофон. Транскрибируйте. Это ваш «золотой контекст» для AI.', delay: 'anim-fade-up-d1' },
          { num: '02', title: 'Проведите AI-аудит', desc: 'Промпт со слайда 7. 15 минут на отдел — у вас карта болей, о которых не знали.', delay: 'anim-fade-up-d2' },
          { num: '03', title: 'Запускайте уродливую v1', desc: 'Первая версия должна быть стыдной. Если не стыдно — вы слишком долго ждали.', delay: 'anim-fade-up-d3' },
          { num: '04', title: 'Запускайте цикл обратной связи', desc: 'Собрали ОС, баги, ошибки — скинули в агента — доработали. И так по кругу.', delay: 'anim-fade-up-d4' },
        ].map((tip) => (
          <div key={tip.num} className={`flex items-start gap-6 ${tip.delay}`}>
            <span className="text-3xl font-bold text-primary font-mono w-12 flex-shrink-0 mt-1">{tip.num}</span>
            <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-8 py-5">
              <p className="text-xl font-semibold text-white">{tip.title}</p>
              <p className="text-lg text-slate-400 mt-1">{tip.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);


// ═══════════════════════════════════════════
// БЛОК 5: ФИНАЛ [27:00—30:00]
// ═══════════════════════════════════════════

// ─── SLIDE 15: Vision ────────────────────────────────────────────

export const Slide15Vision: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 text-center relative">
    <div className="max-w-5xl">
      <div className="anim-fade-up">
        <Tag>окно возможностей</Tag>
      </div>
      <h2 className="text-4xl md:text-6xl font-bold leading-tight mt-10 anim-fade-up-d1">
        Окно <span className="text-primary">открыто</span>.
      </h2>
      <div className="mt-8 anim-fade-up-d2">
        <p className="text-2xl md:text-3xl text-slate-300 leading-relaxed">
          Прямо сейчас большинство компаний<br />
          <span className="text-white font-semibold">всё ещё игнорируют это</span>.
        </p>
        <p className="text-2xl md:text-3xl text-white leading-relaxed mt-8">
          Тот, кто придёт на встречу и скажет:<br />
          <span className="text-primary font-semibold">«Я сделал это за час вместо трёх дней»</span> —<br />
          станет самым ценным человеком в комнате.
        </p>
      </div>
      <p className="text-xl text-slate-500 mt-10 anim-fade-up-d3">
        Это окно не будет открыто долго.
      </p>
    </div>
  </div>
);

// ─── SLIDE 16: Цитата ────────────────────────────────────────────

export const Slide16Quote: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-16 text-center relative">
    <div className="max-w-5xl">
      <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight anim-fade-up">
        Ваш главный актив —<br />
        <span className="text-primary">не код</span>.
      </h2>
      <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-slate-300 anim-fade-up-d1 mt-6">
        А понимание своего бизнеса.<br />
        AI просто помогает это реализовать.
      </h2>
      <div className="mt-12 anim-fade-up-d2">
        <div className="bg-white/5 border border-white/10 rounded-2xl px-10 py-6 inline-block">
          <p className="text-xl text-slate-400">
            <span className="text-2xl text-primary font-bold">1 час в день</span> экспериментов с AI —<br />
            через 6 месяцев вы поймёте больше,<br />
            чем <span className="text-white font-semibold">99% людей вокруг</span>.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// ─── SLIDE 17: CTA + Telegram ───────────────────────────────────

export const Slide17CTA: React.FC<SlideProps> = () => (
  <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 text-center relative">
    <div className="max-w-5xl">
      <h2 className="text-4xl md:text-6xl font-bold mb-4 anim-fade-up">
        Спасибо!
      </h2>
      <p className="text-2xl text-slate-300 mb-12 anim-fade-up-d1">
        Напишите мне — поделюсь промптом и матрицей
      </p>
      <div className="flex items-center justify-center gap-14 anim-fade-up-d2">
        <div className="bg-white rounded-2xl p-4 w-52 h-52 shadow-lg shadow-white/5">
          <img
            src={`${base}qr-telegram.png`}
            alt="Telegram QR"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="text-left">
          <p className="text-3xl font-bold">Павел Панферов</p>
          <p className="text-xl text-slate-400 font-mono mt-1">CDTO, We Digital</p>
          <div className="mt-6 flex items-center gap-4">
            <Send size={22} className="text-primary" />
            <p className="text-2xl text-white font-semibold font-mono">@panferovp</p>
          </div>
          <p className="text-lg text-slate-500 mt-2">t.me/panferovp</p>
        </div>
      </div>
    </div>
  </div>
);


// ═══════════════════════════════════════════
// EXPORT
// ═══════════════════════════════════════════

export const ALL_SLIDES: React.FC<SlideProps>[] = [
  Slide01Title,
  Slide03WakeUp,
  Slide02About,
  Slide03bTimeline,
  Slide04SaasProblem,
  Slide05InfluenceHub,
  Slide06HubBothSides,
  Slide07WeTracker,
  Slide08Algorithm,
  Slide09AIInterview,
  Slide10Matrix,
  Slide11ClaudeCode,
  Slide12Memes,
  Slide13Toolstack,
  Slide14Tips,
  Slide15Vision,
  Slide16Quote,
  Slide17CTA,
];
