import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  CreditCard,
  HeartHandshake,
  LockKeyhole,
  MessageCircleHeart,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UsersRound,
  Video
} from "lucide-react";
import { MotionA, MotionDiv, MotionSection } from "../components/Motion";
import { PhoneMockup } from "../components/PhoneMockup";

const features = [
  {
    icon: CreditCard,
    title: "Pagos digitales",
    description: "Mensualidades, historial y metodos de pago simulados en una experiencia tipo fintech."
  },
  {
    icon: Video,
    title: "Ceremonias virtuales",
    description: "Homenajes privados con enlaces seguros, recordatorios y archivo memorial."
  },
  {
    icon: HeartHandshake,
    title: "Soporte emocional",
    description: "Canales de ayuda, videollamada, psicologia y asistencia humana inmediata."
  },
  {
    icon: ShieldCheck,
    title: "Planes funerarios",
    description: "Planes Esencial, Familiar y Premium con beneficios claros y contratacion guiada."
  },
  {
    icon: UsersRound,
    title: "Gestion de perfil",
    description: "Beneficiarios, preferencias, seguridad y datos personales desde el celular."
  },
  {
    icon: CalendarDays,
    title: "Seguimiento del caso",
    description: "Checklist visual para entender el avance del servicio y los proximos pasos."
  }
];

const stats = [
  { value: "92%", label: "usuarios valoran el soporte humano" },
  { value: "3x", label: "mas claridad en el flujo de atencion" },
  { value: "24/7", label: "asistencia digital simulada" },
  { value: "2.0", label: "version mejorada tras validacion" }
];

const technologies = ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Expo", "React Native", "EAS Build", "TypeScript"];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: "easeOut" }
} as const;

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">
      <section className="noise relative min-h-screen text-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-midnight shadow-glow">
              <Sparkles size={20} />
            </div>
            <span className="text-lg font-black">Memoria Eterna</span>
          </div>
          <div className="hidden items-center gap-8 text-sm font-bold text-white/70 md:flex">
            <a href="#solucion" className="hover:text-white">Solucion</a>
            <a href="#app" className="hover:text-white">App</a>
            <a href="#validacion" className="hover:text-white">Validacion</a>
            <a href="#contacto" className="hover:text-white">Contacto</a>
          </div>
          <a href="#contacto" className="rounded-full bg-gold px-5 py-3 text-sm font-black text-midnight shadow-glow">
            Solicitar demo
          </a>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pb-28 lg:pt-16">
          <MotionDiv
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white/80 backdrop-blur">
              <BadgeCheck size={16} className="text-gold" />
              Startup funeraria digital con enfoque humano
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-normal sm:text-6xl lg:text-7xl">
              Tecnologia premium para acompanar los momentos mas sensibles.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">
              Memoria Eterna centraliza planes funerarios, pagos digitales, ceremonias virtuales y soporte emocional en una experiencia movil moderna, segura y profundamente humana.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <MotionA
                href="#app"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-black text-midnight shadow-glow"
              >
                Ver mockups <ArrowRight size={18} />
              </MotionA>
              <a href="#proyecto" className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-4 font-black text-white backdrop-blur hover:bg-white/10">
                Conocer proyecto
              </a>
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, x: 50, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.12 }}
            className="relative"
          >
            <div className="absolute inset-0 -z-0 rounded-full bg-gold/20 blur-3xl" />
            <PhoneMockup />
          </MotionDiv>
        </div>
      </section>

      <MotionSection {...fadeUp} id="problema" className="grid-mask bg-[#F8FAFC] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-gold">Problema</p>
            <h2 className="mt-4 text-4xl font-black text-midnight sm:text-5xl">El sector funerario sigue siendo fragmentado, presencial y emocionalmente pesado.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Las familias deben resolver pagos, documentos, comunicacion, ceremonias y acompanamiento en un momento de alta carga emocional. La experiencia necesita claridad, confianza y una capa digital realmente humana.
            </p>
          </div>
        </div>
      </MotionSection>

      <MotionSection {...fadeUp} id="solucion" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-gold">Solucion</p>
            <h2 className="mt-4 text-4xl font-black text-midnight sm:text-5xl">Una plataforma movil para gestionar todo el proceso con serenidad.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Memoria Eterna combina automatizacion, diseno claro y acompanamiento humano para que el usuario pueda pagar, contratar, coordinar ceremonias, recibir apoyo y consultar el avance del caso desde una sola app.
            </p>
          </div>
          <div className="rounded-[2rem] bg-midnight p-8 text-white shadow-premium">
            {["Confianza corporativa", "Flujos guiados", "Privacidad familiar", "Soporte humano"].map((item) => (
              <div key={item} className="mb-5 flex items-center gap-4 last:mb-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-gold">
                  <ShieldCheck size={22} />
                </div>
                <span className="text-lg font-black">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <section id="funcionalidades" className="bg-[#F8FAFC] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <MotionDiv {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-gold">Funcionalidades</p>
            <h2 className="mt-4 text-4xl font-black text-midnight sm:text-5xl">Todo lo que una funeraria digital moderna necesita.</h2>
          </MotionDiv>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <MotionDiv
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className="rounded-[1.6rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-premium"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-midnight p-3 text-gold">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-black text-midnight">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      <MotionSection {...fadeUp} id="app" className="bg-midnight py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-black uppercase tracking-[0.3em] text-gold">Mockups de la app</p>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">Una experiencia movil que se siente lista para mercado.</h2>
            </div>
            <p className="max-w-md leading-7 text-white/62">Dashboard, ceremonias, soporte, pagos y seguimiento conviven en una interfaz premium, clara y responsive.</p>
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <PhoneMockup />
            <PhoneMockup variant="ceremony" />
          </div>
        </div>
      </MotionSection>

      <MotionSection {...fadeUp} id="validacion" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-[2rem] bg-[#F8FAFC] p-8 shadow-premium lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.3em] text-gold">Validacion</p>
                <h2 className="mt-4 text-4xl font-black text-midnight">La version 2.0 nace de la retroalimentacion.</h2>
                <p className="mt-5 leading-7 text-slate-600">
                  Se reforzaron soporte emocional, visibilidad de pagos, seguimiento del caso y contratacion guiada para crear una demo mas convincente.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[1.4rem] bg-white p-6 shadow-sm">
                    <p className="text-4xl font-black text-midnight">{stat.value}</p>
                    <p className="mt-2 font-bold text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection {...fadeUp} id="tecnologias" className="bg-[#F8FAFC] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-gold">Tecnologias utilizadas</p>
            <h2 className="mt-4 text-4xl font-black text-midnight">Stack moderno para prototipos de alto impacto.</h2>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {technologies.map((tech) => (
              <span key={tech} className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-black text-midnight shadow-sm">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection {...fadeUp} id="proyecto" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-gold">Sobre el proyecto</p>
            <h2 className="mt-4 text-4xl font-black text-midnight sm:text-5xl">Un prototipo que demuestra el futuro de los servicios funerarios digitales.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Memoria Eterna es una propuesta de emprendimiento digital que transforma procesos sensibles en una experiencia organizada, segura y acompanada. La landing y la app movil funcionan como demo para presentar vision, funcionalidad y escalabilidad.
            </p>
          </div>
          <div className="rounded-[2rem] bg-midnight p-8 text-white shadow-premium">
            <Building2 className="mb-8 text-gold" size={34} />
            <p className="text-2xl font-black">Posicionamiento</p>
            <p className="mt-4 leading-7 text-white/65">Funeraria digital integral para familias, aseguradoras, funerarias y servicios de asistencia.</p>
          </div>
        </div>
      </MotionSection>

      <MotionSection {...fadeUp} id="contacto" className="bg-midnight px-6 py-24 text-white lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/10 p-8 text-center shadow-premium backdrop-blur lg:p-14">
          <LockKeyhole className="mx-auto text-gold" size={34} />
          <h2 className="mt-5 text-4xl font-black sm:text-5xl">Construyamos una experiencia mas humana.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/68">
            Solicita una demostracion del prototipo, revisa los flujos y valida como Memoria Eterna puede evolucionar hacia una plataforma real.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="mailto:contacto@memoriaeterna.app" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 font-black text-midnight shadow-glow">
              Contactar proyecto <ArrowRight size={18} />
            </a>
            <a href="#funcionalidades" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 font-black text-white hover:bg-white/10">
              Ver funcionalidades <PlayCircle size={18} />
            </a>
          </div>
        </div>
      </MotionSection>

      <footer className="bg-[#08111F] px-6 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-black">Memoria Eterna</p>
            <p className="mt-2 text-sm text-white/50">Tecnologia y acompanamiento humano.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-bold text-white/55">
            <span>Landing premium</span>
            <span>App movil demo</span>
            <span>Startup health-tech</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold text-white/55">
            <MessageCircleHeart size={17} className="text-gold" />
            Proyecto academico 2026
          </div>
        </div>
      </footer>
    </main>
  );
}
