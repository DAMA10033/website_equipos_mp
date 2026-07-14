import { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft, ChevronRight, X, ShoppingCart, Phone,
  MessageCircle, Instagram, MapPin, Minus, Plus,
  ArrowDown, CheckCircle, Menu, Wrench, HardHat,
  Zap, Shield, Package, Sparkles,
} from "lucide-react";

import img1 from "../imports/imagen1carrusel.jpeg";
import img2 from "../imports/imagen2carrusel.jpeg";
import img3 from "../imports/imagen3carrusel.jpeg";
import img4 from "../imports/imagen4carrusel.jpeg";
import img5 from "../imports/imagen5carrusel.jpeg";
import img6 from "../imports/imagen6carrusel.jpeg";

import imgEscuelanaval from "../imports/edificiohescuelanaval.jpeg";
import imgAstorga from "../imports/edificioAstorga.jpeg";
import imgAlcatraz from "../imports/edificioalcatrazuniversidadtecnologicadebolivar.jpeg";
import imgSantaAna from "../imports/urbanizacionsantana.jpeg";
import imgEstadioSantaRosa from "../imports/estadiodefutbolsantarosa.jpeg";
import imgChambacu from "../imports/nuevochambacu.jpeg";
import imgBicentenario from "../imports/parquebicentenario.jpeg";
import imgFlanagan from "../imports/parqueflanagan.jpeg";
import imgCentenario from "../imports/parquecentenairo.jpeg";
import imgSyngenta from "../imports/plantaSyngenta.jpeg";
import imgAcueducto from "../imports/acuaductosoplaviento.jpeg";
import imgAlameda from "../imports/alamedalavictoria.jpeg";
import imgD1 from "../imports/d1bayunca.jpeg";
import imgInem from "../imports/coelgioinem.jpeg";
import imgCasaCorrea from "../imports/casacorreamendoza.jpeg";
import imgClubCampestre from "../imports/casafincaclubcampestee.jpeg";
import imgMcdonalds from "../imports/mcdonalslosejecutivos.jpeg";
import imgArgos from "../imports/plantaargos.jpeg";
import imgVillaKatia from "../imports/PiscinasVillaKatia.jpeg";
import imgVillaKelly from "../imports/PiscinasVillaKelly.jpg";
import imgJuzgado from "../imports/JuzgadodeTurbaco.jpeg";

interface CartItem { id: number; name: string; quantity: number; addedAt: number; }
interface Product { id: number; name: string; category: string; description: string; specs: string[]; }
interface Particle { id: number; x: number; y: number; }

const WA = "573022316061";
const WA_MSG = encodeURIComponent("Hola, estoy interesado en los equipos de Equipos MP y quisiera recibir más información sobre alquiler.");

const slides = [
  { src: img1, title: "Equipos para Construcción", sub: "Soluciones de alquiler de alta calidad para obras civiles en Colombia" },
  { src: img2, title: "Calidad y Cumplimiento", sub: "Más de 13 años prestando servicios de alquiler con excelencia" },
  { src: img3, title: "Gatos, Andamios y más", sub: "Todo el equipo que tu obra necesita en un solo lugar" },
  { src: img4, title: "Formaletas y Cerchas", sub: "Sistemas de encofrado metálico para estructuras de concreto" },
  { src: img5, title: "Equipo Profesional", sub: "Personal comprometido con la seguridad y calidad en cada proyecto" },
  { src: img6, title: "Cobertura en Colombia", sub: "Presencia en los proyectos más importantes de la región Caribe" },
];

const products: Product[] = [
  { id: 1, name: "Gato Enano 1 mt", category: "Gatos", description: "Gato enano de 1 metro para encofrado en espacios reducidos con alta resistencia.", specs: ["Longitud: 1.00 mt", "Alta resistencia", "Acero galvanizado", "Fácil manejo"] },
  { id: 2, name: "Gato Corto 2.80 mts", category: "Gatos", description: "Gato corto de 2.80 metros ideal para losas y columnas de altura media.", specs: ["Longitud: 2.80 mts", "Carga admisible alta", "Rosca ajustable", "Uso en losas y columnas"] },
  { id: 3, name: "Gato Largo 3.80 mts", category: "Gatos", description: "Gato largo de 3.80 metros para estructuras de mayor altura en obras civiles.", specs: ["Longitud: 3.80 mts", "Estructura robusta", "Rosca de ajuste fino", "Ideal para entrepisos"] },
  { id: 4, name: "Gato Súper 4.50 mts", category: "Gatos", description: "Gato súper de 4.50 metros para alturas considerables en proyectos exigentes.", specs: ["Longitud: 4.50 mts", "Máxima resistencia", "Ajuste regulable", "Obras de gran envergadura"] },
  { id: 5, name: "Gato Extra Largo 5.50 mts", category: "Gatos", description: "Gato extra largo de 5.50 metros para alturas excepcionales en estructuras especiales.", specs: ["Longitud: 5.50 mts", "Alta capacidad de carga", "Reforzado", "Estructuras especiales"] },
  { id: 6, name: "Paneles 0.70 x 1.40 m", category: "Formaletas y Paneles", description: "Paneles metálicos de 0.70 x 1.40 metros para encofrado de columnas y muros.", specs: ["Medidas: 0.70 x 1.40 m", "Acero estructural", "Alta durabilidad", "Reutilizables"] },
  { id: 7, name: "Cerchas 3 mts", category: "Formaletas y Paneles", description: "Cerchas metálicas de 3 metros para soporte de losas y entrepisos.", specs: ["Longitud: 3.00 mts", "Alta resistencia a flexión", "Compatible con gatos", "Acero estructural"] },
  { id: 8, name: "Formaletas Metálicas", category: "Formaletas y Paneles", description: "Sistema completo de formaletas metálicas para vaciado de muros y columnas.", specs: ["Acero estructural", "Revestimiento anticorrosivo", "Modulares", "Múltiples usos"] },
  { id: 9, name: "Andamio Convencional", category: "Andamios", description: "Andamio tubular convencional para trabajos en altura en fachadas y estructuras.", specs: ["Tubería galvanizada", "Módulos de 1.5m x 1.5m", "Con crucetas y tablones", "Alta resistencia"] },
  { id: 10, name: "Andamios Certificados", category: "Andamios", description: "Andamios certificados que cumplen con todas las normas de seguridad vigentes.", specs: ["Certificación RETIE", "Normas NSR-10", "Con base y cabezal", "Seguridad garantizada"] },
  { id: 11, name: "Andamio Colgante Convencional", category: "Andamios", description: "Andamio colgante para trabajos en fachadas y estructuras en altura.", specs: ["Sistema colgante", "Para fachadas", "Seguro y estable", "Fácil instalación"] },
  { id: 12, name: "Andamio Colgante Canastilla", category: "Andamios", description: "Canastilla colgante para trabajos de mantenimiento y construcción en altura.", specs: ["Tipo canastilla", "Alta seguridad", "Capacidad para 2 personas", "Anticaídas incluido"] },
  { id: 13, name: "Tablones", category: "Accesorios", description: "Tablones de madera tratada para plataformas de andamio y encofrado.", specs: ["Madera tratada", "Alta resistencia", "Múltiples medidas", "Uso en andamios"] },
  { id: 14, name: "Plataformas", category: "Accesorios", description: "Plataformas metálicas antideslizantes para andamios y trabajos en altura.", specs: ["Acero antideslizante", "Seguridad aumentada", "Fácil ensamble", "Alta durabilidad"] },
  { id: 15, name: "Tijeras Largas", category: "Accesorios", description: "Tijeras largas para soporte y nivelación en sistemas de encofrado.", specs: ["Longitud extra", "Ajuste variable", "Acero estructural", "Fácil instalación"] },
  { id: 16, name: "Tijeras Cortas", category: "Accesorios", description: "Tijeras cortas para soporte y apuntalamiento en obras de menor altura.", specs: ["Compactas", "Ajuste variable", "Acero estructural", "Versátiles"] },
  { id: 17, name: "Mezcladora de Concreto", category: "Equipos Motorizados", description: "Mezcladora de concreto para preparación de mezclas en obra con motor a gasolina.", specs: ["Motor a gasolina", "Capacidad 1 saco", "Tambor giratorio", "Alta eficiencia"] },
  { id: 18, name: "Motobomba", category: "Equipos Motorizados", description: "Motobomba para bombeo de agua en obras de construcción y desagüe.", specs: ["Motor a gasolina", "Alto caudal", "Mangueras incluidas", "Uso en obra"] },
  { id: 19, name: "Vibrador Eléctrico", category: "Equipos Motorizados", description: "Vibrador eléctrico para compactación de concreto y eliminación de burbujas.", specs: ["Motor eléctrico", "Múltiples cabezales", "Vibración uniforme", "Concreto de calidad"] },
  { id: 20, name: "Taladro Percutor", category: "Equipos Motorizados", description: "Taladro percutor profesional para perforación en concreto y mampostería.", specs: ["Percusión variable", "Alta potencia", "Brocas incluidas", "Uso profesional"] },
  { id: 21, name: "Demoledor 11 kg", category: "Demoledores", description: "Demoledor eléctrico de 11 kg para demolición de concreto y mampostería liviana.", specs: ["Peso: 11 kg", "Alto impacto", "Cincel incluido", "Uso en obra"] },
  { id: 22, name: "Demoledor 16 kg", category: "Demoledores", description: "Demoledor de 16 kg para trabajos de demolición de mayor exigencia.", specs: ["Peso: 16 kg", "Máximo impacto", "Accesorios incluidos", "Alta potencia"] },
  { id: 23, name: "Demoledor 27 kg", category: "Demoledores", description: "Demoledor pesado de 27 kg para demoliciones estructurales de gran escala.", specs: ["Peso: 27 kg", "Potencia máxima", "Uso industrial", "Demolición estructural"] },
  { id: 24, name: "Rana Compactadora", category: "Compactación", description: "Rana vibroapisonadora para compactación de suelos, rellenos y terrenos en obra.", specs: ["Motor a gasolina", "Plato de impacto", "Alta compactación", "Fácil manejo"] },
  { id: 25, name: "Canguro Vibroapisonador", category: "Compactación", description: "Canguro para compactación en zanjas, rellenos y espacios reducidos.", specs: ["Motor a gasolina", "Compacta zanjas", "Alta eficiencia", "Espacios reducidos"] },
];

const categories = ["Todos", "Gatos", "Formaletas y Paneles", "Andamios", "Accesorios", "Equipos Motorizados", "Demoledores", "Compactación"];

const statsData = [
  { value: 13, suffix: "+", label: "Años de Experiencia" },
  { value: 300, suffix: "+", label: "Proyectos Ejecutados" },
  { value: 150, suffix: "+", label: "Clientes Satisfechos" },
  { value: 25, suffix: "+", label: "Tipos de Equipos" },
];

const timeline = [
  { year: "2011", title: "Fundación", desc: "Equipos MP es fundada el 25 de abril de 2011 en la Costa Caribe colombiana, con la misión de ofrecer alquiler de equipos de calidad para la construcción." },
  { year: "2013", title: "Ampliación de Flota", desc: "Incorporamos gatos, paneles, cerchas y formaletas metálicas de alta calidad, consolidando nuestro catálogo de equipos para encofrado." },
  { year: "2015", title: "Nuevos Servicios", desc: "Añadimos andamios certificados, motobombas, mezcladoras y equipos de compactación para ofrecer una solución integral a nuestros clientes." },
  { year: "2018", title: "Crecimiento Regional", desc: "Expandimos nuestra cobertura a toda la región Caribe, atendiendo proyectos de vivienda, infraestructura y obras civiles de gran escala." },
  { year: "2021", title: "Modernización", desc: "Renovamos y ampliamos nuestra flota de equipos con demoledores, andamios colgantes y equipos especializados de mayor capacidad." },
  { year: "2024", title: "Liderazgo en el Sector", desc: "Posicionados como referentes en alquiler de equipos para construcción, con más de 25 tipos de equipos disponibles y 150+ clientes satisfechos." },
];

const testimonials = [
  { name: "Jorge Paternina", company: "Constructora Paternina & Asociados", comment: "Les alquilé gatos y cerchas para una losa de 180 m². Todo llegó completo y en buen estado. Tuve un problema con un gato que no cerraba bien y lo cambiaron el mismo día sin drama. Volvería a llamarlos.", rating: 5 },
  { name: "Luz Marina Oviedo", company: "Obras Civiles del Caribe", comment: "Los andamios certificados me sacaron de un apuro en una obra en El Bosque. El precio estuvo justo y no me cobraron cosas raras al devolver. Hay que llamar con tiempo porque a veces el equipo está ocupado.", rating: 4.5 },
  { name: "Ricardo Herrera", company: "Contratista independiente", comment: "Trabajo con ellos hace como dos años. La mezcladora y el vibrador siempre funcionan bien. Una vez la motobomba llegó tarde pero avisaron. En general cumplen y eso vale mucho en este negocio.", rating: 4.5 },
  { name: "Sandra Pertuz", company: "Ingeniería y Diseño SP", comment: "Muy buena atención desde el primer contacto. Las formaletas metálicas estaban en excelente estado y el rendimiento fue el esperado. Le recomiendo coordinar bien la logística de entrega con anticipación.", rating: 5 },
  { name: "Manuel Escobar", company: "Constructora Escobar Ltda.", comment: "Alquilamos demoledor de 16 kilos y tablones para una intervención en Turbaco. Todo salió bien. El equipo es serio y los precios son razonables para lo que ofrecen.", rating: 5 },
  { name: "Yenifer Castillo", company: "Proyectos y Estructuras YC", comment: "Buena empresa. Los gatos largos que usamos para el entrepiso cumplieron sin problema. Mi única observación es que a veces demoran en confirmar disponibilidad, pero al final siempre resuelven.", rating: 4.5 },
];

const projects = [
  { name: "Edificio H Escuela Naval", img: imgEscuelanaval },
  { name: "Edificio Astorga Manga", img: imgAstorga },
  { name: "Edificio Alcatraz — Universidad Tecnológica de Bolívar", img: imgAlcatraz },
  { name: "Urbanización Santa Ana — Turbaco", img: imgSantaAna },
  { name: "Estadio de Fútbol Santa Rosa", img: imgEstadioSantaRosa },
  { name: "Nuevo Chambacu", img: imgChambacu },
  { name: "Parque Bicentenario", img: imgBicentenario },
  { name: "Parque Flanagan", img: imgFlanagan },
  { name: "Parque Centenario", img: imgCentenario },
  { name: "Proyecto Planta Syngenta", img: imgSyngenta },
  { name: "Acueducto Soplaviento Bolívar", img: imgAcueducto },
  { name: "Restauración Colegio INEM", img: imgInem },
  { name: "Estadio de Fútbol Alameda La Victoria", img: imgAlameda },
  { name: "D1 Bayunca", img: imgD1 },
  { name: "Casa Correa Mendoza — Manzanillo", img: imgCasaCorrea },
  { name: "Proyectos Casa Finca Club Campestre", img: imgClubCampestre },
  { name: "McDonald's Los Ejecutivos", img: imgMcdonalds },
  { name: "Planta de Argos", img: imgArgos },
  { name: "Piscinas Casa Finca Villa Kelly", img: imgVillaKelly },
  { name: "Piscinas Casa Finca Villa Katia", img: imgVillaKatia },
  { name: "Juzgado de Turbaco", img: imgJuzgado },
];

const navLinks = ["inicio", "nosotros", "historia", "equipos", "contacto"];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.floor(rating);
        const half = !filled && star - 0.5 === rating;
        return (
          <svg key={star} viewBox="0 0 20 20" className="w-4 h-4" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id={`half-${star}-${rating}`} x1="0" x2="1" y1="0" y2="0">
                <stop offset="50%" stopColor="#22C55E" />
                <stop offset="50%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <path
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
              fill={filled ? "#22C55E" : half ? `url(#half-${star}-${rating})` : "transparent"}
              stroke="#22C55E"
              strokeWidth="1"
            />
          </svg>
        );
      })}
      <span className="text-white/30 text-xs ml-1">{rating}</span>
    </div>
  );
}

function TestimonialCard({ t }: { t: { name: string; company: string; comment: string; rating: number } }) {
  return (
    <div className="flex-shrink-0 w-80 mx-3 bg-[#0D150D] border border-green-500/12 rounded-2xl p-6 hover:border-green-500/35 transition-colors duration-300 cursor-default select-none">
      <div className="text-green-500/20 font-black text-6xl leading-none mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>"</div>
      <StarRating rating={t.rating} />
      <p className="text-white/65 text-sm leading-relaxed mt-4 mb-6">{t.comment}</p>
      <div className="flex items-center gap-3 pt-4 border-t border-white/6">
        <div className="w-10 h-10 rounded-full bg-green-500/15 border border-green-500/25 flex items-center justify-center flex-shrink-0">
          <span className="text-green-400 font-black text-base" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{t.name.charAt(0)}</span>
        </div>
        <div>
          <div className="text-white font-bold text-sm leading-tight">{t.name}</div>
          <div className="text-green-400/50 text-xs mt-0.5">{t.company}</div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [slide, setSlide] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCat, setActiveCat] = useState("Todos");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [counts, setCounts] = useState(statsData.map(() => 0));
  const [countersStarted, setCountersStarted] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", city: "", message: "" });
  const [testSlide, setTestSlide] = useState(0);
  const testIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [projSlide, setProjSlide] = useState(0);
  const projIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Cart animation state
  const [cartBounceKey, setCartBounceKey] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [removingIds, setRemovingIds] = useState<Set<number>>(new Set());
  const particleIdRef = useRef(0);

  const startTestInterval = () => {
    if (testIntervalRef.current) clearInterval(testIntervalRef.current);
    testIntervalRef.current = setInterval(() => setTestSlide((p) => (p + 1) % testimonials.length), 4500);
  };
  useEffect(() => { startTestInterval(); return () => { if (testIntervalRef.current) clearInterval(testIntervalRef.current); }; }, []);

  const startProjInterval = () => {
    if (projIntervalRef.current) clearInterval(projIntervalRef.current);
    projIntervalRef.current = setInterval(() => setProjSlide((p) => (p + 1) % projects.length), 3500);
  };
  useEffect(() => { startProjInterval(); return () => { if (projIntervalRef.current) clearInterval(projIntervalRef.current); }; }, []);
  const goProjSlide = (n: number) => { setProjSlide((p) => (p + n + projects.length) % projects.length); startProjInterval(); };

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => setSlide((p) => (p + 1) % slides.length), 5000);
  };
  useEffect(() => { startInterval(); return () => { if (intervalRef.current) clearInterval(intervalRef.current); }; }, []);
  const goSlide = (n: number) => { setSlide((p) => (p + n + slides.length) % slides.length); startInterval(); };

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting && !countersStarted) setCountersStarted(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, [countersStarted]);

  useEffect(() => {
    if (!countersStarted) return;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / 60, 3);
      setCounts(statsData.map((s) => Math.round(s.value * eased)));
      if (step >= 60) clearInterval(timer);
    }, 2000 / 60);
    return () => clearInterval(timer);
  }, [countersStarted]);

  const spawnParticles = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const newParticles: Particle[] = Array.from({ length: 6 }, () => ({
      id: particleIdRef.current++,
      x: cx,
      y: cy,
    }));
    setParticles((prev) => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 900);
  }, []);

  const addToCart = (p: Product, e: React.MouseEvent) => {
    spawnParticles(e);
    setCartBounceKey((k) => k + 1);
    setCart((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      return ex
        ? prev.map((i) => i.id === p.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { id: p.id, name: p.name, quantity: 1, addedAt: Date.now() }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setRemovingIds((s) => new Set(s).add(id));
    setTimeout(() => {
      setCart((p) => p.filter((i) => i.id !== id));
      setRemovingIds((s) => { const n = new Set(s); n.delete(id); return n; });
    }, 350);
  };

  const updateQty = (id: number, d: number) => setCart((p) => p.map((i) => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + d) } : i));
  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const filtered = activeCat === "Todos" ? products : products.filter((p) => p.category === activeCat);

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  const buildWAMsg = () => {
    const items = cart.length > 0 ? cart.map((i) => `• ${i.name} (Cantidad: ${i.quantity})`).join("%0A") : "Sin equipos seleccionados";
    return `https://wa.me/${WA}?text=📋 Nueva solicitud de alquiler%0A%0ANombre: ${encodeURIComponent(form.name)}%0AEmpresa: ${encodeURIComponent(form.company)}%0ACorreo: ${encodeURIComponent(form.email)}%0ATeléfono: ${encodeURIComponent(form.phone)}%0ACiudad: ${encodeURIComponent(form.city)}%0A%0AEquipos de interés:%0A${items}%0A%0AMensaje:%0A${encodeURIComponent(form.message || "Sin mensaje adicional")}%0A%0AMuchas gracias.`;
  };
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); window.open(buildWAMsg(), "_blank"); };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F0F5F0] overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── GLOBAL ANIMATIONS ── */}
      <style>{`
        @keyframes marquee-left  { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes marquee-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .marquee-left  { animation: marquee-left  28s linear infinite; }
        .marquee-right { animation: marquee-right 32s linear infinite; }
        .marquee-left:hover, .marquee-right:hover { animation-play-state: paused; }

        @keyframes cart-bounce {
          0%   { transform: scale(1); }
          20%  { transform: scale(1.35) rotate(-8deg); }
          40%  { transform: scale(0.88) rotate(5deg); }
          60%  { transform: scale(1.18) rotate(-3deg); }
          80%  { transform: scale(0.96); }
          100% { transform: scale(1); }
        }
        .cart-bounce { animation: cart-bounce 0.55s cubic-bezier(.36,.07,.19,.97); }

        @keyframes badge-pop {
          0%   { transform: scale(0) rotate(-15deg); opacity: 0; }
          60%  { transform: scale(1.25) rotate(5deg); opacity: 1; }
          100% { transform: scale(1) rotate(0); opacity: 1; }
        }
        .badge-pop { animation: badge-pop 0.4s cubic-bezier(.36,.07,.19,.97); }

        @keyframes drawer-slide-in {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        .drawer-slide-in { animation: drawer-slide-in 0.38s cubic-bezier(0.32, 0.72, 0, 1); }

        @keyframes item-enter {
          from { transform: translateX(24px); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }

        @keyframes item-exit {
          from { transform: translateX(0);    opacity: 1; max-height: 120px; margin-bottom: 12px; }
          to   { transform: translateX(-24px); opacity: 0; max-height: 0;    margin-bottom: 0; }
        }
        .item-exit { animation: item-exit 0.35s ease forwards; }

        @keyframes particle-fly {
          0%   { transform: translate(0, 0) scale(1);         opacity: 1; }
          80%  { transform: translate(var(--tx), var(--ty)) scale(0.5); opacity: 0.8; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0);   opacity: 0; }
        }

        @keyframes form-item-in {
          from { transform: translateX(-16px) scale(0.96); opacity: 0; }
          to   { transform: translateX(0)     scale(1);    opacity: 1; }
        }

        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); }
          50%       { box-shadow: 0 0 20px 4px rgba(34,197,94,0.35); }
        }
        .glow-pulse { animation: glow-pulse 2s ease-in-out infinite; }

        @keyframes shimmer {
          from { background-position: -200% center; }
          to   { background-position:  200% center; }
        }
        .shimmer-text {
          background: linear-gradient(90deg, #22C55E 0%, #86efac 45%, #22C55E 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 2.5s linear infinite;
        }

        @keyframes float-cart {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-4px); }
        }
        .float-cart { animation: float-cart 3s ease-in-out infinite; }
      `}</style>

      {/* ── FLY PARTICLES ── */}
      {particles.map((p, idx) => {
        const angle = (idx / 6) * Math.PI * 2;
        const dist = 60 + Math.random() * 40;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist - 30;
        return (
          <div
            key={p.id}
            style={{
              position: "fixed",
              left: p.x,
              top: p.y,
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#22C55E",
              zIndex: 9999,
              pointerEvents: "none",
              ["--tx" as string]: `${tx}px`,
              ["--ty" as string]: `${ty}px`,
              animation: "particle-fly 0.8s ease-out forwards",
            }}
          />
        );
      })}

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-[#080808]/97 backdrop-blur-md shadow-xl shadow-black/60 border-b border-green-500/10" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
          <button onClick={() => scrollTo("inicio")} className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 flex-shrink-0">
              <svg viewBox="0 0 44 44" className="w-11 h-11 absolute inset-0">
                <polygon points="22,2 40,12 40,32 22,42 4,32 4,12" fill="#16A34A" />
                <polygon points="22,6 37,14.5 37,31.5 22,40 7,31.5 7,14.5" fill="#080808" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-black text-green-400 text-sm leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>MP</span>
              </div>
            </div>
            <div>
              <div className="text-white font-black text-lg leading-none tracking-wider" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>EQUIPOS MP</div>
              <div className="text-green-500/60 text-[10px] tracking-[0.2em] uppercase">Alquiler de Equipos</div>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <button key={l} onClick={() => scrollTo(l)} className="text-white/55 hover:text-green-400 text-xs uppercase tracking-[0.12em] transition-colors duration-200 capitalize font-medium">
                {l === "equipos" ? "Equipos" : l}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button onClick={() => scrollTo("contacto")}
              className="px-5 py-2 text-xs font-bold border border-green-500 text-green-400 hover:bg-green-500 hover:text-black transition-all duration-200 rounded tracking-wider uppercase">
              Solicitar Alquiler
            </button>
            <a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"
              className="px-5 py-2 text-xs font-bold bg-green-600 hover:bg-green-500 text-white transition-all duration-200 rounded tracking-wider uppercase flex items-center gap-1.5">
              <MessageCircle size={14} />WhatsApp
            </a>
            <button
              key={`cart-nav-${cartBounceKey}`}
              onClick={() => setCartOpen(true)}
              className={`relative p-2 text-white/70 hover:text-green-400 transition-colors ${totalItems > 0 ? "cart-bounce" : ""}`}
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span key={`badge-${cartBounceKey}`} className="badge-pop absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-black text-xs rounded-full flex items-center justify-center font-black">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-3">
            <button
              key={`cart-mob-${cartBounceKey}`}
              onClick={() => setCartOpen(true)}
              className={`relative p-2 text-white/70 ${totalItems > 0 ? "cart-bounce" : ""}`}
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span key={`mbadge-${cartBounceKey}`} className="badge-pop absolute -top-1 -right-1 w-4 h-4 bg-green-500 text-black text-xs rounded-full flex items-center justify-center font-black">{totalItems}</span>
              )}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-white">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[#080808]/99 border-t border-green-500/10 px-4 py-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <button key={l} onClick={() => scrollTo(l)} className="text-white/65 hover:text-green-400 text-left uppercase tracking-wider text-sm capitalize py-2 border-b border-white/5 transition-colors">
                {l}
              </button>
            ))}
            <button onClick={() => { scrollTo("contacto"); setMenuOpen(false); }} className="mt-2 w-full py-3 border border-green-500 text-green-400 rounded uppercase tracking-wide text-sm font-bold">
              Solicitar Alquiler
            </button>
            <a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"
              className="w-full py-3 bg-green-600 text-white rounded uppercase tracking-wide text-sm font-bold flex items-center justify-center gap-2">
              <MessageCircle size={16} />WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO CAROUSEL ── */}
      <section id="inicio" className="relative h-screen w-full overflow-hidden">
        {slides.map((s, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}>
            <img src={s.src} alt={s.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/90" />
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-60" />
          </div>
        ))}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-green-500/40 bg-green-500/8 rounded-full mb-8 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-300 text-xs uppercase tracking-[0.2em] font-medium">Alquiler de Equipos para Construcción — Colombia</span>
            </div>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white mb-5 leading-none tracking-tight uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              {slides[slide].title}
            </h1>
            <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">{slides[slide].sub}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => scrollTo("equipos")} className="px-9 py-4 bg-green-500 hover:bg-green-400 text-black font-black uppercase tracking-wider rounded text-sm transition-all duration-200 hover:shadow-xl hover:shadow-green-500/30 hover:-translate-y-0.5">
                Ver Equipos
              </button>
              <button onClick={() => scrollTo("contacto")} className="px-9 py-4 border-2 border-white/50 hover:border-green-400 text-white hover:text-green-300 hover:bg-white/5 font-black uppercase tracking-wider rounded text-sm backdrop-blur-sm transition-all duration-200">
                Solicitar Alquiler
              </button>
            </div>
          </div>
        </div>
        <button onClick={() => goSlide(-1)} className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/50 hover:bg-green-600/80 border border-white/15 flex items-center justify-center text-white transition-all duration-200">
          <ChevronLeft size={20} />
        </button>
        <button onClick={() => goSlide(1)} className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/50 hover:bg-green-600/80 border border-white/15 flex items-center justify-center text-white transition-all duration-200">
          <ChevronRight size={20} />
        </button>
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => { setSlide(i); startInterval(); }}
              className={`transition-all duration-300 rounded-full ${i === slide ? "w-8 h-2 bg-green-400" : "w-2 h-2 bg-white/30 hover:bg-white/55"}`} />
          ))}
        </div>
        <button onClick={() => scrollTo("nosotros")} className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/45 hover:text-green-400 transition-colors">
          <span className="text-[10px] uppercase tracking-[0.2em]">Descubrir</span>
          <ArrowDown size={16} className="animate-bounce" />
        </button>
      </section>

      {/* ── QUIÉNES SOMOS ── */}
      <section id="nosotros" className="py-24 lg:py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-[2px] bg-green-500" />
                <span className="text-green-400 text-xs uppercase tracking-[0.2em] font-medium">Quiénes Somos</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-[1.05] uppercase tracking-tight" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                Construyendo Colombia<br /><span className="text-green-400">con los Mejores Equipos</span>
              </h2>
              <p className="text-white/65 leading-relaxed mb-5 text-lg">
                Equipos MP es una empresa prestadora de servicios de alquiler de equipos para construcción, fundada el <strong className="text-white">25 de abril de 2011</strong> en la Costa Caribe colombiana.
              </p>
              <p className="text-white/50 leading-relaxed mb-8 text-base">
                Nuestros equipos están diseñados para prestar el servicio de alquiler para obras civiles, con calidad y cumplimiento. Ponemos a disposición de nuestros clientes gatos, paneles, cerchas, formaletas metálicas, andamios, motobombas, mezcladoras, demoledores y mucho más.
              </p>
              <div className="mb-6">
                <h4 className="text-green-400 text-xs font-bold uppercase tracking-widest mb-4">Nuestros Valores</h4>
                <div className="grid grid-cols-2 gap-3">
                  {["Honestidad", "Compromiso", "Flexibilidad", "Trabajo en equipo"].map((v) => (
                    <div key={v} className="flex items-center gap-2 text-white/60 text-sm">
                      <CheckCircle size={14} className="text-green-400 flex-shrink-0" />{v}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: "Misión", text: "Brindar equipos, servicios y soluciones de calidad como valor agregado a nuestros clientes, generando confianza y respeto." },
                  { title: "Visión", text: "Lograr un crecimiento continuo, ofreciendo soluciones que satisfagan a nuestros clientes actuales y potenciales." },
                ].map((item) => (
                  <div key={item.title} className="bg-green-500/5 border border-green-500/15 rounded-xl p-5 hover:border-green-500/30 transition-colors duration-300">
                    <h4 className="text-green-400 font-bold mb-2 uppercase tracking-widest text-xs">{item.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-3">
                <img src={img6} alt="Equipo en obra" className="rounded-2xl w-full h-52 object-cover bg-neutral-900" />
                <img src={img2} alt="Equipos de construcción" className="rounded-2xl w-full h-52 object-cover mt-8 bg-neutral-900" />
                <img src={img4} alt="Estructura" className="rounded-2xl w-full h-52 object-cover -mt-8 bg-neutral-900" />
                <img src={img5} alt="Operadores" className="rounded-2xl w-full h-52 object-cover bg-neutral-900" />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-green-500 rounded-xl p-5 shadow-2xl shadow-green-500/20">
                <div className="text-4xl font-black text-black leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>2011</div>
                <div className="text-black/65 text-xs font-bold uppercase tracking-wide mt-1">Fundación<br />25 de Abril</div>
              </div>
            </div>
          </div>
          <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <HardHat size={26} className="text-green-400" />, title: "Calidad Garantizada", desc: "Equipos en perfecto estado con mantenimiento preventivo riguroso." },
              { icon: <Zap size={26} className="text-green-400" />, title: "Entrega Rápida", desc: "Disponibilidad inmediata para obras urgentes en toda la región." },
              { icon: <Shield size={26} className="text-green-400" />, title: "Seguridad Total", desc: "Equipos certificados que cumplen todas las normas de seguridad vigentes." },
              { icon: <Wrench size={26} className="text-green-400" />, title: "Soporte Técnico", desc: "Asesoría especializada desde la selección hasta la devolución del equipo." },
            ].map((v) => (
              <div key={v.title} className="bg-white/3 border border-white/6 rounded-xl p-6 hover:bg-green-500/5 hover:border-green-500/20 transition-all duration-300 group">
                <div className="mb-4">{v.icon}</div>
                <h3 className="text-white font-bold mb-2 group-hover:text-green-400 transition-colors text-base">{v.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section ref={statsRef} className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {statsData.map((s, i) => (
              <div key={s.label}>
                <div className="text-5xl lg:text-7xl font-black text-black mb-1 leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  {counts[i]}{s.suffix}
                </div>
                <div className="text-black/65 font-bold uppercase tracking-wide text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section id="historia" className="py-24 lg:py-32 bg-[#0A0F0A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-green-500" />
              <span className="text-green-400 text-xs uppercase tracking-[0.2em] font-medium">Nuestra Historia</span>
              <div className="w-10 h-[2px] bg-green-500" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tight" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Trayectoria y <span className="text-green-400">Logros</span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-green-500/20 hidden lg:block" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={item.year} className={`relative flex flex-col lg:flex-row gap-6 lg:gap-0 items-start lg:items-center ${i % 2 === 0 ? "" : "lg:flex-row-reverse"}`}>
                  <div className={`lg:w-[calc(50%-2rem)] ${i % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12"}`}>
                    <div className="bg-white/3 border border-white/7 rounded-xl p-6 hover:border-green-500/25 transition-all duration-300">
                      <div className="text-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">{item.year}</div>
                      <h3 className="text-white font-bold text-xl mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{item.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-green-500 border-4 border-[#0A0F0A] items-center justify-center shadow-lg shadow-green-500/20 z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-black" />
                  </div>
                  <div className="lg:w-[calc(50%-2rem)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EQUIPMENT CATALOG ── */}
      <section id="equipos" className="py-24 lg:py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-green-500" />
              <span className="text-green-400 text-xs uppercase tracking-[0.2em] font-medium">Catálogo Completo</span>
              <div className="w-10 h-[2px] bg-green-500" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tight mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Nuestros <span className="text-green-400">Equipos</span>
            </h2>
            <p className="text-white/45 max-w-2xl mx-auto text-sm">Todo el equipo que tu obra necesita — gatos, formaletas, andamios, demoledores, compactación y más</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 border ${activeCat === cat ? "bg-green-500 text-black border-green-500" : "border-white/12 text-white/50 hover:border-green-500/35 hover:text-white"}`}>
                {cat}
              </button>
            ))}
          </div>

          <p className="text-center text-white/30 text-xs mb-8 uppercase tracking-widest">{filtered.length} equipo(s) disponible(s)</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((p) => {
              const inCart = cart.find((c) => c.id === p.id);
              return (
                <div key={p.id} className="bg-[#0E130E] border border-white/6 rounded-2xl overflow-hidden hover:border-green-500/35 transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl hover:shadow-green-500/8 flex flex-col">
                  <div className="h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <span className="px-2 py-0.5 bg-green-500/12 text-green-400 text-[10px] font-black rounded uppercase tracking-wider border border-green-500/20">{p.category}</span>
                      {inCart && (
                        <span className="px-2 py-0.5 bg-green-500 text-black text-[10px] font-black rounded uppercase tracking-wider">
                          x{inCart.quantity}
                        </span>
                      )}
                    </div>
                    <h3 className="text-white font-bold text-base mb-2 group-hover:text-green-400 transition-colors leading-snug" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{p.name}</h3>
                    <p className="text-white/45 text-xs mb-4 leading-relaxed flex-1">{p.description}</p>
                    <ul className="space-y-1.5 mb-5">
                      {p.specs.map((s) => (
                        <li key={s} className="flex items-center gap-1.5 text-xs text-white/40">
                          <div className="w-1 h-1 rounded-full bg-green-500 flex-shrink-0" />{s}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-2 mt-auto">
                      <button onClick={() => scrollTo("contacto")} className="flex-1 py-2 border border-green-500/35 text-green-400 rounded-lg text-xs font-bold hover:bg-green-500/10 transition-colors uppercase tracking-wide">
                        Info
                      </button>
                      <button
                        onClick={(e) => addToCart(p, e)}
                        className={`flex-1 py-2 rounded-lg text-xs font-black transition-all uppercase tracking-wide relative overflow-hidden ${inCart ? "bg-green-400 text-black" : "bg-green-500 hover:bg-green-400 text-black"}`}
                      >
                        <span className="relative z-10 flex items-center justify-center gap-1">
                          {inCart ? <><CheckCircle size={11} /> En carrito</> : <>+ Cotizar</>}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PROYECTOS CAROUSEL ── */}
      <section className="py-24 bg-[#0A0F0A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-green-500" />
              <span className="text-green-400 text-xs uppercase tracking-[0.2em] font-medium">Portafolio</span>
              <div className="w-10 h-[2px] bg-green-500" />
            </div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tight" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Nuestros <span className="text-green-400">Proyectos</span>
            </h2>
            <p className="text-white/40 text-sm mt-3">Más de 20 proyectos ejecutados en la región</p>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl" style={{ height: "480px" }}>
              <div className="flex h-full transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${projSlide * 100}%)` }}>
                {projects.map((p, i) => (
                  <div key={i} className="w-full h-full flex-shrink-0 relative bg-[#0E170E]">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
                    <div className="absolute top-5 right-5 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full border border-white/10">
                      <span className="text-white/70 text-xs font-medium">{i + 1} / {projects.length}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-6 h-[2px] bg-green-400" />
                        <span className="text-green-400 text-xs uppercase tracking-widest font-bold">Proyecto ejecutado</span>
                      </div>
                      <h3 className="text-white font-black text-3xl sm:text-5xl uppercase leading-tight tracking-tight" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{p.name}</h3>
                      <div className="mt-3 flex items-center gap-2 text-white/50 text-sm">
                        <MapPin size={13} className="text-green-400/70" />
                        <span>Cartagena de Indias, Bolívar</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => goProjSlide(-1)} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/50 hover:bg-green-600/80 border border-white/15 flex items-center justify-center text-white transition-all duration-200">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => goProjSlide(1)} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/50 hover:bg-green-600/80 border border-white/15 flex items-center justify-center text-white transition-all duration-200">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="flex justify-center gap-1.5 mt-6 flex-wrap">
            {projects.map((_, i) => (
              <button key={i} onClick={() => { setProjSlide(i); startProjInterval(); }}
                className={`transition-all duration-300 rounded-full ${i === projSlide ? "w-6 h-2 bg-green-400" : "w-2 h-2 bg-white/15 hover:bg-white/35"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-[#080808] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-green-500" />
              <span className="text-green-400 text-xs uppercase tracking-[0.2em] font-medium">Clientes</span>
              <div className="w-10 h-[2px] bg-green-500" />
            </div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tight" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Lo que dicen <span className="text-green-400">nuestros clientes</span>
            </h2>
            <p className="text-white/35 text-sm mt-3">Opiniones reales de contratistas y constructores</p>
          </div>
        </div>
        <div className="relative mb-4">
          <div className="flex marquee-left" style={{ width: "max-content" }}>
            {[...testimonials, ...testimonials].map((t, i) => <TestimonialCard key={i} t={t} />)}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#080808] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#080808] to-transparent z-10" />
        </div>
        <div className="relative">
          <div className="flex marquee-right" style={{ width: "max-content" }}>
            {[...testimonials.slice().reverse(), ...testimonials.slice().reverse()].map((t, i) => <TestimonialCard key={i} t={t} />)}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#080808] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#080808] to-transparent z-10" />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-28 overflow-hidden">
        <img src={img6} alt="Equipos en obra" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/20 via-transparent to-green-900/20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-6xl font-black text-white uppercase mb-4 tracking-tight leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
            ¿Necesitas equipos de <span className="text-green-400">calidad</span><br />para tu obra?
          </h2>
          <p className="text-white/60 text-xl mb-10 max-w-2xl mx-auto">Solicita asesoría personalizada. Contamos con todos los equipos que tu proyecto necesita.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollTo("contacto")} className="px-10 py-4 bg-green-500 hover:bg-green-400 text-black font-black uppercase tracking-wider rounded transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-green-500/30 text-sm">
              Solicitar Alquiler
            </button>
            <a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"
              className="px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-black font-black uppercase tracking-wider rounded transition-all flex items-center justify-center gap-2 text-sm">
              <MessageCircle size={18} />Contactar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      <section id="contacto" className="py-24 lg:py-32 bg-[#0A0F0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-green-500" />
              <span className="text-green-400 text-xs uppercase tracking-[0.2em] font-medium">Contacto</span>
              <div className="w-10 h-[2px] bg-green-500" />
            </div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tight" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Solicita tu <span className="text-green-400">Cotización</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            <form onSubmit={handleSubmit} className="lg:col-span-3 bg-white/3 border border-white/7 rounded-2xl p-8 space-y-5">

              {/* ── ANIMATED CART LIST IN FORM ── */}
              {cart.length > 0 && (
                <div className="rounded-2xl overflow-hidden border border-green-500/25"
                  style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.06) 0%, rgba(34,197,94,0.03) 100%)" }}>
                  {/* Header */}
                  <div className="flex items-center justify-between px-5 py-4 border-b border-green-500/15">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-green-500/15 border border-green-500/25 flex items-center justify-center">
                        <Package size={13} className="text-green-400" />
                      </div>
                      <div>
                        <p className="text-green-300 text-xs font-black uppercase tracking-widest">Equipos seleccionados</p>
                        <p className="text-green-500/50 text-[10px] mt-0.5">{cart.reduce((s, i) => s + i.quantity, 0)} unidad(es) en tu solicitud</p>
                      </div>
                    </div>
                    <button type="button" onClick={() => scrollTo("equipos")}
                      className="text-[10px] text-green-400/60 hover:text-green-400 uppercase tracking-wider transition-colors flex items-center gap-1">
                      <Plus size={10} />Agregar
                    </button>
                  </div>

                  {/* Items list */}
                  <div className="p-3 space-y-2">
                    {cart.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all duration-300 group/item ${
                          removingIds.has(item.id)
                            ? "item-exit border-red-500/20 bg-red-500/5"
                            : "border-green-500/12 bg-green-500/5 hover:border-green-500/25 hover:bg-green-500/8"
                        }`}
                        style={{
                          animation: removingIds.has(item.id) ? undefined : `form-item-in 0.35s cubic-bezier(0.32,0.72,0,1) ${idx * 40}ms both`,
                        }}
                      >
                        {/* Number */}
                        <div className="w-6 h-6 rounded-lg bg-green-500/15 flex items-center justify-center flex-shrink-0">
                          <span className="text-green-400 text-[10px] font-black">{String(idx + 1).padStart(2, "0")}</span>
                        </div>
                        {/* Name */}
                        <p className="flex-1 text-white/80 text-xs font-semibold leading-snug min-w-0 truncate">{item.name}</p>
                        {/* Qty controls */}
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <button type="button" onClick={() => updateQty(item.id, -1)}
                            className="w-5 h-5 rounded-md bg-white/7 flex items-center justify-center text-white/50 hover:bg-green-500/20 hover:text-green-400 transition-all">
                            <Minus size={8} />
                          </button>
                          <span className="text-green-300 font-black text-xs w-5 text-center">{item.quantity}</span>
                          <button type="button" onClick={() => updateQty(item.id, 1)}
                            className="w-5 h-5 rounded-md bg-white/7 flex items-center justify-center text-white/50 hover:bg-green-500/20 hover:text-green-400 transition-all">
                            <Plus size={8} />
                          </button>
                        </div>
                        {/* Remove */}
                        <button type="button" onClick={() => removeFromCart(item.id)}
                          className="w-5 h-5 rounded-md bg-red-500/12 flex items-center justify-center text-red-400/60 hover:bg-red-500/25 hover:text-red-400 transition-all opacity-0 group-hover/item:opacity-100 flex-shrink-0">
                          <X size={8} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between px-5 py-3 border-t border-green-500/10">
                    <div className="flex items-center gap-1.5">
                      <Sparkles size={11} className="text-green-400/60" />
                      <span className="text-green-500/50 text-[10px]">Se incluirán en tu mensaje de WhatsApp</span>
                    </div>
                    <button type="button" onClick={() => setCart([])}
                      className="text-[10px] text-white/25 hover:text-red-400 uppercase tracking-wider transition-colors">
                      Limpiar
                    </button>
                  </div>
                </div>
              )}

              {/* Empty cart hint */}
              {cart.length === 0 && (
                <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-dashed border-white/10 bg-white/2">
                  <ShoppingCart size={15} className="text-white/20 flex-shrink-0" />
                  <p className="text-white/25 text-xs">Agrega equipos desde el catálogo para incluirlos en tu solicitud</p>
                  <button type="button" onClick={() => scrollTo("equipos")}
                    className="ml-auto text-[10px] text-green-400/50 hover:text-green-400 uppercase tracking-wider transition-colors whitespace-nowrap flex-shrink-0">
                    Ver equipos
                  </button>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/40 text-xs mb-1.5 block uppercase tracking-widest">Nombre completo *</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/4 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-500 transition-colors text-sm"
                    placeholder="Escribe tu nombre completo" />
                </div>
                <div>
                  <label className="text-white/40 text-xs mb-1.5 block uppercase tracking-widest">Empresa</label>
                  <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full bg-white/4 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-500 transition-colors text-sm"
                    placeholder="Nombre de tu empresa" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/40 text-xs mb-1.5 block uppercase tracking-widest">Correo electrónico *</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/4 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-500 transition-colors text-sm"
                    placeholder="Tu correo electrónico" />
                </div>
                <div>
                  <label className="text-white/40 text-xs mb-1.5 block uppercase tracking-widest">Teléfono *</label>
                  <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-white/4 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-500 transition-colors text-sm"
                    placeholder="Tu número de teléfono" />
                </div>
              </div>
              <div>
                <label className="text-white/40 text-xs mb-1.5 block uppercase tracking-widest">Ciudad</label>
                <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full bg-white/4 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-500 transition-colors text-sm"
                  placeholder="Tu ciudad" />
              </div>
              <div>
                <label className="text-white/40 text-xs mb-1.5 block uppercase tracking-widest">Mensaje / Detalles del proyecto</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4}
                  className="w-full bg-white/4 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-green-500 transition-colors resize-none text-sm"
                  placeholder="Describe tu proyecto, fechas y cantidades requeridas" />
              </div>
              <button type="submit"
                className="w-full py-4 bg-green-500 hover:bg-green-400 text-black font-black uppercase tracking-wider rounded-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-green-500/22 flex items-center justify-center gap-2 text-sm">
                <MessageCircle size={18} />
                Enviar Solicitud por WhatsApp
              </button>
              <p className="text-white/22 text-xs text-center">Al enviar, se abrirá WhatsApp con tu solicitud de alquiler completa y organizada.</p>
            </form>

            <div className="lg:col-span-2 space-y-5">
              <div>
                <h3 className="text-white font-black text-3xl uppercase tracking-tight mb-1" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  Información de <span className="text-green-400">Contacto</span>
                </h3>
                <p className="text-white/35 text-sm">Estamos disponibles para atenderte</p>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-green-500/8 border border-green-500/20 rounded-2xl hover:bg-green-500/14 hover:border-green-500/40 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200 shadow-lg shadow-green-500/30">
                    <MessageCircle size={22} className="text-black" fill="black" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-green-400 text-[10px] uppercase tracking-widest font-bold mb-0.5">WhatsApp / Teléfono</div>
                    <div className="text-white font-bold text-lg">302 231 6061</div>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-green-500/25 flex items-center justify-center text-green-400/50 group-hover:text-green-400 transition-colors">
                    <ChevronRight size={14} />
                  </div>
                </a>
                <a href="https://www.instagram.com/equiposmp?igsh=ajJmNDI4cm93dTN3" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white/3 border border-white/8 rounded-2xl hover:bg-white/6 hover:border-green-500/25 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200 shadow-lg shadow-pink-500/20">
                    <Instagram size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-0.5">Instagram</div>
                    <div className="text-white font-bold">@equiposmp</div>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:text-white/60 transition-colors">
                    <ChevronRight size={14} />
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 bg-white/3 border border-white/8 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-green-500/12 border border-green-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-green-400" />
                  </div>
                  <div>
                    <div className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-0.5">Dirección</div>
                    <div className="text-white font-bold text-sm">Olaya, Calle 31B No. 52-106</div>
                    <div className="text-white/40 text-xs">Cartagena de Indias, Bolívar</div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-green-500/15 relative" style={{ height: "220px" }}>
                <div className="absolute top-3 left-3 z-10 px-3 py-1.5 bg-black/80 backdrop-blur-sm rounded-lg border border-green-500/20 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-300 text-xs font-semibold">Equipos MP</span>
                </div>
                <iframe
                  title="Ubicación Equipos MP"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(140deg) saturate(0.7) brightness(0.85)" }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Olaya+Calle+31B+52-106+Cartagena+Bolivar+Colombia&output=embed"
                />
              </div>
              <div className="bg-white/3 border border-white/7 rounded-2xl p-5">
                <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">¿Por qué elegirnos?</h4>
                <ul className="space-y-2.5">
                  {[
                    "Más de 25 tipos de equipos disponibles",
                    "Respuesta rápida y entrega puntual",
                    "Equipos certificados y en perfecto estado",
                    "Precios competitivos sin costos ocultos",
                    "Asesoría técnica personalizada",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-white/50">
                      <CheckCircle size={13} className="text-green-400 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#040804] border-t border-green-500/10">
        {/* Top accent line */}
        <div className="h-px bg-gradient-to-r from-transparent via-green-500/40 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">

            {/* Col 1 — Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="relative w-9 h-9 flex-shrink-0">
                  <svg viewBox="0 0 44 44" className="w-9 h-9 absolute inset-0">
                    <polygon points="22,2 40,12 40,32 22,42 4,32 4,12" fill="#16A34A" />
                    <polygon points="22,6 37,14.5 37,31.5 22,40 7,31.5 7,14.5" fill="#040804" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-black text-green-400 text-xs leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>MP</span>
                  </div>
                </div>
                <div>
                  <div className="text-white font-black text-lg leading-none tracking-wide" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>EQUIPOS MP</div>
                  <div className="text-green-500/50 text-[9px] tracking-[0.2em] uppercase mt-0.5">Alquiler · Colombia</div>
                </div>
              </div>
              <p className="text-white/35 text-xs leading-relaxed mb-5">
                Alquiler de equipos para construcción desde 2011 en Cartagena de Indias, Bolívar.
              </p>
              <div className="flex gap-2">
                <a href="https://www.instagram.com/equiposmp?igsh=ajJmNDI4cm93dTN3" target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 hover:border-pink-500/35 hover:bg-pink-500/10 flex items-center justify-center text-white/30 hover:text-pink-400 transition-all">
                  <Instagram size={13} />
                </a>
                <a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 hover:border-green-500/40 hover:bg-green-500/10 flex items-center justify-center text-white/30 hover:text-green-400 transition-all">
                  <MessageCircle size={13} />
                </a>
              </div>
            </div>

            {/* Col 2 — Navegación */}
            <div>
              <h4 className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Navegación</h4>
              <ul className="space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l}>
                    <button onClick={() => scrollTo(l)} className="text-white/30 hover:text-green-400 text-xs transition-colors capitalize">
                      {l.charAt(0).toUpperCase() + l.slice(1)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 — Equipos */}
            <div>
              <h4 className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Equipos</h4>
              <ul className="space-y-2.5">
                {["Gatos", "Formaletas", "Andamios", "Motorizados", "Demoledores", "Compactación"].map((eq) => (
                  <li key={eq}>
                    <button onClick={() => scrollTo("equipos")} className="text-white/30 hover:text-green-400 text-xs transition-colors">
                      {eq}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 — Contacto */}
            <div>
              <h4 className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Contacto</h4>
              <div className="space-y-3">
                <a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 group">
                  <Phone size={11} className="text-green-500/50 flex-shrink-0" />
                  <span className="text-white/40 text-xs group-hover:text-green-400 transition-colors">302 231 6061</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin size={11} className="text-green-500/50 flex-shrink-0 mt-0.5" />
                  <span className="text-white/40 text-xs leading-relaxed">Olaya, Calle 31B No. 52-106<br />Cartagena, Bolívar</span>
                </div>
                <a href="https://www.instagram.com/equiposmp?igsh=ajJmNDI4cm93dTN3" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 group">
                  <Instagram size={11} className="text-green-500/50 flex-shrink-0" />
                  <span className="text-white/40 text-xs group-hover:text-green-400 transition-colors">@equiposmp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/18 text-xs">© {new Date().getFullYear()} Equipos MP. Todos los derechos reservados.</p>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400/40 text-[10px] uppercase tracking-wider">Servicio activo · Colombia</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ── CART DRAWER ── */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setCartOpen(false)}
            style={{ animation: "fadeIn 0.25s ease" }} />
          <div className="drawer-slide-in relative w-full max-w-sm bg-[#080E08] border-l border-green-500/15 h-full overflow-y-auto flex flex-col shadow-2xl shadow-green-500/5">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-green-500/12 border border-green-500/20 glow-pulse flex items-center justify-center">
                  <ShoppingCart size={16} className="text-green-400" />
                </div>
                <div>
                  <h3 className="text-white font-black text-lg leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Carrito de Cotización</h3>
                  <p className="text-green-500/50 text-[11px] mt-0.5">{totalItems} equipo(s) seleccionado(s)</p>
                </div>
              </div>
              <button onClick={() => setCartOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">
                <X size={14} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 px-5 py-4 space-y-3 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/4 border border-white/7 flex items-center justify-center mb-4">
                    <ShoppingCart size={28} className="text-white/15" />
                  </div>
                  <p className="text-white/35 text-sm font-medium">Tu carrito está vacío</p>
                  <p className="text-white/20 text-xs mt-1 max-w-[200px]">Agrega equipos desde el catálogo para solicitar cotización</p>
                  <button onClick={() => { setCartOpen(false); scrollTo("equipos"); }}
                    className="mt-6 px-5 py-2.5 border border-green-500/30 text-green-400 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-green-500/10 transition-colors">
                    Ver catálogo
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-4 transition-all duration-300 ${removingIds.has(item.id) ? "item-exit border-red-500/20 bg-red-500/5" : "border-white/7 bg-white/3 hover:border-green-500/20"}`}
                    style={{
                      animation: removingIds.has(item.id) ? undefined : `item-enter 0.35s cubic-bezier(0.32,0.72,0,1) ${idx * 60}ms both`,
                    }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      {/* Index badge */}
                      <div className="w-7 h-7 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-400 text-[10px] font-black">{String(idx + 1).padStart(2, "0")}</span>
                      </div>
                      <p className="text-white text-sm font-bold leading-snug flex-1">{item.name}</p>
                    </div>
                    <div className="flex items-center justify-between pl-10">
                      <div className="flex items-center gap-1.5 bg-white/5 rounded-xl p-1">
                        <button onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white/7 hover:bg-green-500/20 flex items-center justify-center text-white/60 hover:text-green-400 transition-all">
                          <Minus size={10} />
                        </button>
                        <span className="text-white w-7 text-center text-sm font-black">{item.quantity}</span>
                        <button onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 rounded-lg bg-white/7 hover:bg-green-500/20 flex items-center justify-center text-white/60 hover:text-green-400 transition-all">
                          <Plus size={10} />
                        </button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-1.5 text-[10px] text-red-400/50 hover:text-red-400 uppercase tracking-wider transition-colors px-2 py-1 rounded-lg hover:bg-red-500/10">
                        <X size={9} />Eliminar
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-5 py-5 border-t border-white/5 space-y-3">
                {/* Summary strip */}
                <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-green-500/6 border border-green-500/15">
                  <span className="text-white/50 text-xs uppercase tracking-wider">Total equipos</span>
                  <span className="text-green-300 font-black text-base" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                    {totalItems} ud.
                  </span>
                </div>
                <button
                  onClick={() => { setCartOpen(false); scrollTo("contacto"); }}
                  className="w-full py-4 bg-green-500 hover:bg-green-400 text-black font-black uppercase tracking-wider rounded-xl transition-all text-sm hover:shadow-xl hover:shadow-green-500/25 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                  <MessageCircle size={16} />
                  Completar Solicitud
                </button>
                <button onClick={() => setCart([])}
                  className="w-full py-2.5 border border-white/8 text-white/30 hover:text-red-400 hover:border-red-500/25 rounded-xl transition-all text-xs uppercase tracking-wide">
                  Vaciar carrito
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── FLOATING CART BUTTON (when cart has items) ── */}
      {totalItems > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="float-cart fixed bottom-24 right-6 z-40 w-14 h-14 bg-[#0E1A0E] border border-green-500/35 hover:border-green-500/70 rounded-full flex items-center justify-center shadow-xl shadow-black/50 hover:shadow-green-500/20 transition-all hover:scale-110 group"
        >
          <ShoppingCart size={20} className="text-green-400 group-hover:text-green-300 transition-colors" />
          <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] bg-green-500 text-black text-[10px] rounded-full flex items-center justify-center font-black px-1 shadow-lg shadow-green-500/40">
            {totalItems}
          </span>
        </button>
      )}

      {/* ── FLOATING WHATSAPP ── */}
      <a href={`https://wa.me/${WA}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-xl shadow-green-500/35 hover:shadow-green-500/50 transition-all hover:scale-110"
        title="Contactar por WhatsApp">
        <MessageCircle size={26} className="text-white" fill="white" />
      </a>
    </div>
  );
}
