import { useMemo, useState, lazy, Suspense } from "react";
import type { CSSProperties, ReactNode } from "react";
import { BookOpen, Compass, MoonStar, Sparkles, Heart, Search, Menu, ChevronLeft, ChevronDown, Volume2, Sun, Library, Clock3, Gamepad2, Home, Settings2, CircleHelp, Check, X, ArrowLeft, Star, ShieldCheck } from "lucide-react";
import { worlds, quiz } from "./gameData";
import { QuranPage, AdhkarPage, PrayerPage, DiscoverPage, AssistantPage } from "./modules";

const NoorScene = lazy(() => import("./NoorScene"));

type Section = "home" | "quran" | "adhkar" | "prayer" | "discover" | "assistant" | "game";
const sections: {id:Section; label:string; icon:typeof Home}[] = [
  {id:"home",label:"الرئيسية",icon:Home},{id:"quran",label:"القرآن",icon:BookOpen},{id:"adhkar",label:"الأذكار",icon:MoonStar},{id:"prayer",label:"الصلاة",icon:Clock3},{id:"discover",label:"اكتشف",icon:Compass},{id:"assistant",label:"المساعد",icon:Sparkles},{id:"game",label:"رحلة النور",icon:Gamepad2}
];

function App() {
  const [section,setSection] = useState<Section>("home");
  const [showAll,setShowAll] = useState(false);
  const [activeWorld,setActiveWorld] = useState("knowledge");
  const [level,setLevel] = useState(0);
  const [question,setQuestion] = useState(0);
  const [choice,setChoice] = useState<number|null>(null);
  const [finished,setFinished] = useState(false);
  const [dark,setDark] = useState(true);
  const [menu,setMenu] = useState(false);
  const [search,setSearch] = useState("");
  const [saved,setSaved] = useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem("sakinah-game-progress")||"[]")}catch{return []}});
  const world = worlds.find(w=>w.id===activeWorld)!;
  const currentQuiz = quiz[question % quiz.length];
  const completedStages = saved.filter(key=>key.startsWith(activeWorld+":")).length;
  const unlockedStages = Math.min(10,completedStages+1);
  const goGame = () => {setSection("game");setFinished(false);setChoice(null)};
  const answer = (i:number) => { if(choice!==null)return; setChoice(i); };
  const next = () => { if(question<quiz.length-1){setQuestion(question+1);setChoice(null)} else {setFinished(true);setSaved(s=>{const key=activeWorld+":"+level;if(s.includes(key))return s;const next=[...s,key];localStorage.setItem("sakinah-game-progress",JSON.stringify(next));return next;})} };

  return <div className={dark?"app dark":"app light"} dir="rtl">
    <header className="topbar">
      <button className="icon-btn mobile-menu" onClick={()=>setMenu(!menu)} aria-label="القائمة"><Menu size={20}/></button>
      <a className="brand" href="#" onClick={e=>{e.preventDefault();setSection("home")}}>
        <div className="brand-mark"><MoonStar size={23}/></div><div><strong>سَكِينَة</strong><small>رفيقك إلى الطمأنينة</small></div>
      </a>
      <nav className="desktop-nav">{sections.map(s=><button key={s.id} className={section===s.id?"nav-link active":"nav-link"} onClick={()=>setSection(s.id)}>{s.label}</button>)}</nav>
      <div className="top-actions">
        <button className="icon-btn" onClick={()=>setDark(!dark)} aria-label="تغيير المظهر">{dark?<Sun size={19}/>:<MoonStar size={19}/>}</button>
        <button className="profile-chip" onClick={()=>setMenu(!menu)}><span className="avatar">س</span><span>زائر</span><ChevronDown size={14}/></button>
      </div>
    </header>
    {menu&&<div className="mobile-drawer">{sections.map(s=><button key={s.id} onClick={()=>{setSection(s.id);setMenu(false)}}>{<s.icon size={18}/>} {s.label}</button>)}</div>}
    <main>
      {section==="home"&&<HomePage onNavigate={setSection} onGame={goGame} saved={saved.length}/>}
      {section==="quran"&&<QuranPage/>}
      {section==="adhkar"&&<AdhkarPage/>}
      {section==="prayer"&&<PrayerPage/>}
      {section==="discover"&&<DiscoverPage/>}
      {section==="assistant"&&<AssistantPage/>}
      {section==="game"&&<section className="game-view">
        {!finished?<><div className="game-head"><button className="back-link" onClick={()=>setSection("home")}><ArrowLeft size={16}/> العودة لسكينة</button><span className="eyebrow">NOOR JOURNEY · {world.number}</span><h1>رحلة النور</h1><p>اكتشف المعرفة خطوة بخطوة، واستمتع بالتحديات التعليمية.</p></div>
          <div className="game-layout"><aside className="world-list"><h3>عوالم الرحلة</h3>{worlds.map(w=><button key={w.id} className={activeWorld===w.id?"world-option selected":"world-option"} onClick={()=>{setActiveWorld(w.id);setLevel(0)}}><span className="world-symbol" style={{color:w.color}}>{w.icon}</span><span><b>{w.title}</b><small>{w.subtitle}</small></span><ChevronLeft size={16}/></button>)}</aside>
          <div className="stage-panel"><div className="world-banner" style={{"--world-color":world.color} as CSSProperties}><div className="banner-orb">{world.icon}</div><Suspense fallback={<div className="noor-scene-placeholder">بوابة العالم</div>}><NoorScene tint={world.color}/></Suspense><div><small>العالم {world.number} · عالم ثلاثي الأبعاد</small><h2>{world.title}</h2><p>{world.subtitle}</p></div><Sparkles className="banner-spark" size={42}/></div>
            <div className="stage-title"><div><h3>مراحل العالم</h3><p>اختر مرحلة لبدء الاستكشاف</p></div><span className="stage-count">{completedStages} / 10 مكتملة</span></div>
            <div className="stage-grid">{world.stages.map((name,i)=><button key={name} disabled={i>=unlockedStages} className={i<unlockedStages?"stage-card unlocked":"stage-card locked"} onClick={()=>{if(i<unlockedStages){setLevel(i);setQuestion(0);setChoice(null);setFinished(false)}}}><span className="stage-num">{i<completedStages?<Check size={17}/>:i===completedStages?<Sparkles size={17}/>:<span>{i+1}</span>}</span><b>{name}</b><small>{i<completedStages?"مكتملة":i===completedStages?"متاحة الآن":"تُفتح بالتقدم"}</small></button>)}</div>
            <div className="notice"><ShieldCheck size={17}/> كل معلومة دينية في النسخة المنشورة يجب أن ترتبط بمصدر موثوق ومراجعة علمية.</div>
          </div></div>
          <div className="play-card"><div><span className="eyebrow">تحدي تجريبي</span><h3>جرّب أول تحدٍ معرفي</h3><p>ثلاثة أسئلة قصيرة مع شرح بعد كل إجابة.</p></div><button className="primary-btn" onClick={()=>{setQuestion(0);setChoice(null);setFinished(false)}}>ابدأ التحدي <ChevronLeft size={17}/></button></div>
        </>:<div className="quiz-card">{finished&&<div className="success-icon"><Sparkles size={30}/></div>}<span className="eyebrow">رحلة النور · التحدي الأول</span><h2>{finished?"أحسنت! انتهى التحدي":"اختبر معلوماتك"}</h2>{finished?<><p>تم حفظ تقدمك على هذا الجهاز. أكمل المرحلة التالية لفتح بقية خريطة العالم. محتوى الأسئلة الحالي تجريبي ويتكرر بين المراحل حتى تُراجع وتُضاف مجموعات أسئلة متخصصة.</p><div className="hero-actions"><button className="primary-btn" disabled={level>=9} onClick={()=>{setLevel(v=>Math.min(9,v+1));setFinished(false);setQuestion(0);setChoice(null)}}>المرحلة التالية <ChevronLeft size={17}/></button><button className="secondary-btn" onClick={()=>{setFinished(false);setQuestion(0);setChoice(null)}}>إعادة التحدي</button></div></>:<><div className="quiz-progress"><span style={{width:((question+1)/quiz.length*100)+"%"}}/></div><small>السؤال {question+1} من {quiz.length}</small><h3>{currentQuiz.question}</h3><div className="answer-list">{currentQuiz.options.map((o,i)=><button key={o} onClick={()=>answer(i)} className={choice===null?"answer-option":i===currentQuiz.answer?"answer-option correct":choice===i?"answer-option wrong":"answer-option"}>{o}{choice!==null&&i===currentQuiz.answer&&<Check size={18}/>}{choice===i&&i!==currentQuiz.answer&&<X size={18}/>}</button>)}</div>{choice!==null&&<div className="explanation"><b>{choice===currentQuiz.answer?"إجابة صحيحة":"حاول مرة أخرى وتعلّم"}</b><p>{currentQuiz.explanation}</p></div>}<button className="primary-btn" disabled={choice===null} onClick={next}>{question===quiz.length-1?"إنهاء التحدي":"السؤال التالي"} <ChevronLeft size={17}/></button></>}</div>}
      </section>}
    </main>
    <footer className="footer"><span>سَكِينَة © 2026</span><span>رفيقك إلى الطمأنينة</span><span>محتوى تعليمي موثوق · تجربة هادئة</span></footer>
    <nav className="bottom-nav">{sections.map(s=><button key={s.id} className={section===s.id?"bottom-link active":"bottom-link"} onClick={()=>setSection(s.id)}><s.icon size={19}/><small>{s.label}</small></button>)}</nav>
  </div>;
}

function HomePage({onNavigate,onGame,saved}:{onNavigate:(s:Section)=>void;onGame:()=>void;saved:number}) {
 return <><section className="hero"><div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> مساحة للسكينة والمعرفة</span><h1>اقترب من المعرفة،<br/><em>واطمئن بقلبك.</em></h1><p>رفيقك اليومي للقرآن والأذكار والتعلّم، في تجربة بسيطة تجمع ما تحتاجه في مكان واحد.</p><div className="hero-actions"><button className="primary-btn" onClick={()=>onNavigate("quran")}>ابدأ رحلتك <ChevronLeft size={17}/></button><button className="secondary-btn" onClick={onGame}><Gamepad2 size={17}/> اكتشف رحلة النور</button></div><div className="hero-note"><ShieldCheck size={15}/> تجربة هادئة، بلا ضغط أو منافسة في العبادة</div></div><div className="hero-art"><div className="glow"></div><div className="moon-shape">☾</div><div className="arch arch-one"></div><div className="arch arch-two"></div><div className="book-art"><BookOpen size={74} strokeWidth={1.1}/></div><div className="floating-star star-one">✦</div><div className="floating-star star-two">✧</div><div className="art-caption">نورٌ يرافق يومك</div></div></section>
 <section className="welcome-row"><div><span className="eyebrow">مرحبًا بك في سكينة</span><h2>مساحتك اليومية للطمأنينة</h2></div><span className="date-chip"><Sun size={16}/> يوم جديد، بداية هادئة</span></section>
 <section className="feature-grid">
  <Feature icon={<BookOpen/>} title="القرآن الكريم" desc="قراءة وتفسير ومتابعة موضعك" action={()=>onNavigate("quran")} tag="اقرأ وتدبّر"/>
  <Feature icon={<MoonStar/>} title="الأذكار والأدعية" desc="أذكار مرتبة ومصادر واضحة" action={()=>onNavigate("adhkar")} tag="اذكر واطمئن"/>
  <Feature icon={<Clock3/>} title="مواقيت الصلاة" desc="مواقيت مدينتك واتجاه القبلة" action={()=>onNavigate("prayer")} tag="مواقيت"/>
  <Feature icon={<Library/>} title="المكتبة الإسلامية" desc="مصادر موثوقة للتعلّم والقراءة" action={()=>onNavigate("discover")} tag="اكتشف"/>
  <Feature icon={<Sparkles/>} title="مساعد سكينة" desc="إرشادات حول التطبيق ومصادره" action={()=>onNavigate("assistant")} tag="نسخة أولية"/>
 </section>
 <section className="noor-promo"><div className="promo-art"><span>✦</span><div className="promo-path"></div><div className="promo-gate">⌂</div></div><div className="promo-copy"><span className="eyebrow">عالم من المعرفة والمغامرة</span><h2>رحلة النور</h2><p>خمسة عوالم تعليمية، وألغاز ممتعة، وتحديات تكشف لك معلومات جديدة في كل خطوة.</p><button className="primary-btn" onClick={onGame}>ادخل الرحلة <ChevronLeft size={17}/></button></div><div className="promo-stat"><strong>05</strong><small>عوالم تعليمية</small><strong>50</strong><small>مرحلة مخططة</small></div></section>
 <section className="daily-card"><div className="daily-icon"><Heart size={21}/></div><div><span className="eyebrow">تذكير لطيف</span><h3>اجعل لك وقتًا هادئًا مع ما ينفعك</h3><p>اختر ما يناسب يومك، وتقدّم على مهل.</p></div><button className="text-btn" onClick={()=>onNavigate("adhkar")}>اذهب للأذكار <ChevronLeft size={16}/></button></section>
 </>;
}
function Feature({icon,title,desc,action,tag}:{icon:ReactNode;title:string;desc:string;action:()=>void;tag:string}) {return <button className="feature-card" onClick={action}><div className="feature-icon">{icon}</div><span className="feature-tag">{tag}</span><h3>{title}</h3><p>{desc}</p><span className="feature-arrow"><ChevronLeft size={17}/></span></button>}
function ContentPage({icon,eyebrow,title,desc,items}:{icon:React.ReactNode;eyebrow:string;title:string;desc:string;items:string[]}) {return <section className="content-page"><div className="content-heading"><div className="feature-icon large">{icon}</div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div><div className="content-list">{items.map((x,i)=><button key={x} className="content-item"><span className="content-index">0{i+1}</span><b>{x}</b><ChevronLeft size={18}/></button>)}</div><div className="notice"><ShieldCheck size={17}/> هذا القسم واجهة تأسيسية؛ ستضاف النصوص والمصادر المعتمدة بعد مراجعتها.</div></section>}
export default App;