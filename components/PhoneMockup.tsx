import { CheckCircle2, HeartHandshake, Play, ShieldCheck, Smartphone } from "lucide-react";

type PhoneMockupProps = {
  variant?: "dashboard" | "ceremony";
};

export function PhoneMockup({ variant = "dashboard" }: PhoneMockupProps) {
  const isCeremony = variant === "ceremony";

  return (
    <div className="relative mx-auto w-[280px] rounded-[2.4rem] border border-white/20 bg-slate-950 p-3 shadow-premium sm:w-[320px]">
      <div className="absolute left-1/2 top-2 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-slate-950" />
      <div className="phone-screen min-h-[610px] overflow-hidden rounded-[1.9rem] p-5">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Memoria Eterna</p>
            <h3 className="mt-1 text-xl font-black text-midnight">{isCeremony ? "Ceremonia privada" : "Hola, Maria"}</h3>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-midnight text-white">
            <Smartphone size={18} />
          </div>
        </div>

        {isCeremony ? (
          <>
            <div className="mb-5 rounded-[1.6rem] bg-midnight p-4 text-white shadow-premium">
              <div className="mb-16 flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black text-gold">EN VIVO</span>
                <span className="text-xs text-white/60">18:00</span>
              </div>
              <div className="mx-auto mb-14 flex h-16 w-16 items-center justify-center rounded-full bg-white text-midnight">
                <Play fill="#0F172A" size={24} />
              </div>
              <h4 className="text-lg font-black">Homenaje familiar</h4>
              <p className="mt-1 text-sm text-white/60">Transmision privada con enlace seguro</p>
            </div>
            {["Compartir enlace", "Recordatorio", "Archivo memorial"].map((item) => (
              <div key={item} className="mb-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                <div className="h-9 w-9 rounded-xl bg-[#EEF3FF]" />
                <span className="text-sm font-extrabold text-midnight">{item}</span>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="mb-5 rounded-[1.6rem] bg-midnight p-5 text-white shadow-premium">
              <div className="mb-8 flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black text-gold">Cobertura activa</span>
                <ShieldCheck className="text-white" size={26} />
              </div>
              <h4 className="text-2xl font-black">Plan Familiar</h4>
              <p className="mt-2 text-sm leading-5 text-white/65">Pagos, ceremonias y soporte humano desde un solo lugar.</p>
            </div>
            <div className="mb-4 rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold text-white">
                  <HeartHandshake size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-midnight">Asistencia inmediata</p>
                  <p className="text-xs text-slate-500">Respuesta humana prioritaria</p>
                </div>
              </div>
            </div>
            {["Pago programado", "Ceremonia agendada", "Beneficiarios verificados"].map((item) => (
              <div key={item} className="mb-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                <CheckCircle2 className="text-gold" size={20} />
                <span className="text-sm font-extrabold text-midnight">{item}</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
