import { CalendarDays, Droplets, MapPin, PackageCheck, Pill, Shirt, Truck, UtensilsCrossed } from 'lucide-react';

const supplyCards = [
  {
    id: 'water',
    name: 'Agua',
    note: 'Botellas y bidones',
    value: '20',
    icon: Droplets,
    accent: 'text-[#3b82f6]',
    border: 'border-[#3b82f6]',
    bg: 'bg-[#1e3a8a]/20',
    fill: 'bg-[#3b82f6]',
  },
  {
    id: 'food',
    name: 'Alimentos',
    note: 'Paquetes enlatados',
    value: '50',
    icon: UtensilsCrossed,
    accent: 'text-[#f97316]',
    border: 'border-[#f97316]',
    bg: 'bg-[#7c2d12]/20',
    fill: 'bg-[#f97316]',
  },
  {
    id: 'medicine',
    name: 'Medicinas',
    note: 'Kits médicos',
    value: '10',
    icon: Pill,
    accent: 'text-[#ef4444]',
    border: 'border-[#ef4444]',
    bg: 'bg-[#7f1d1d]/20',
    fill: 'bg-[#ef4444]',
  },
  {
    id: 'clothes',
    name: 'Ropa',
    note: 'Prendas de abrigo',
    value: '30',
    icon: Shirt,
    accent: 'text-[#10b981]',
    border: 'border-[#10b981]',
    bg: 'bg-[#064e3b]/20',
    fill: 'bg-[#10b981]',
  },
];

const supplyQueue = [
  {
    title: 'Entrega prioritaria',
    description: 'Agua para Zona Norte',
    status: 'Salida en 12 min',
  },
  {
    title: 'Centro de acopio',
    description: 'Inventario verificado hoy',
    status: 'Actualizado hace 20 min',
  },
  {
    title: 'Ruta segura',
    description: 'Despacho a refugio comunitario',
    status: 'Listo para salir',
  },
];

export default function Supplies() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="border-b border-[#3a3a3f] bg-[#1a1a1f] px-6 py-5">
        <h1 className="text-2xl text-white">Suministros</h1>
        <p className="mt-1 text-sm text-gray-400">Disponibilidad, prioridad y distribución comunitaria</p>
      </div>

      <div className="space-y-6 px-6 py-5">
        <section>
          <h2 className="mb-4 text-lg text-white">Centro de Ayuda - La Paz</h2>
          <div className="rounded-[16px] border border-[#3a3a3f] bg-[#1a1a1f] p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-white">Av. Principal 123, La Paz</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-gray-400">
                  <MapPin size={14} />
                  Centro de distribución activo
                </p>
              </div>
              <span className="rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-3 py-1 text-xs text-[#10b981]">
                Operativo
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[14px] border border-white/8 bg-white/5 p-3">
                <p className="text-xs text-gray-400">Ingresos hoy</p>
                <p className="mt-1 text-2xl text-white">112</p>
              </div>
              <div className="rounded-[14px] border border-white/8 bg-white/5 p-3">
                <p className="text-xs text-gray-400">Familias asistidas</p>
                <p className="mt-1 text-2xl text-white">38</p>
              </div>
              <div className="rounded-[14px] border border-white/8 bg-white/5 p-3">
                <p className="text-xs text-gray-400">Rutas activas</p>
                <p className="mt-1 text-2xl text-white">4</p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button className="flex-1 rounded-[12px] bg-[#10b981] px-4 py-3 text-white transition-all hover:bg-[#059669]">
                Ver ubicación
              </button>
              <button className="flex-1 rounded-[12px] border border-[#3a3a3f] bg-[#252529] px-4 py-3 text-white transition-all hover:bg-[#2f2f35]">
                Coordinar entrega
              </button>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg text-white">Inventario Prioritario</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {supplyCards.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.id} className="rounded-[16px] border border-[#3a3a3f] bg-[#1a1a1f] p-4">
                  <div className="flex items-center gap-4">
                    <div className={`flex size-12 items-center justify-center rounded-[14px] border ${item.border} ${item.bg}`}>
                      <Icon size={24} className={item.accent} />
                    </div>
                    <div className="flex-1">
                      <p className="text-white">{item.name}</p>
                      <p className="text-sm text-gray-400">{item.note}</p>
                    </div>
                    <span className={`text-3xl ${item.accent}`}>{item.value}</span>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/5">
                    <div className={`h-full w-[72%] rounded-full ${item.fill}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg text-white">Prioridad de Despacho</h2>
          <div className="space-y-3">
            {supplyQueue.map((item) => (
              <div key={item.title} className="rounded-[16px] border border-[#3a3a3f] bg-[#1a1a1f] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-gray-400">{item.description}</p>
                  </div>
                  <span className="rounded-full border border-[#3a3a3f] bg-white/5 px-3 py-1 text-xs text-gray-300">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[18px] border border-[#3a3a3f] bg-gradient-to-br from-[#1a1a1f] to-[#151519] p-5">
          <div className="flex items-center gap-3 text-[#10b981]">
            <PackageCheck size={20} />
            <p className="text-sm uppercase tracking-[0.2em]">Acciones rápidas</p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <button className="rounded-[14px] border border-white/8 bg-white/5 px-4 py-3 text-left transition-all hover:bg-white/8">
              <p className="text-white">Registrar ingreso</p>
              <p className="mt-1 text-sm text-gray-400">Actualizar inventario</p>
            </button>
            <button className="rounded-[14px] border border-white/8 bg-white/5 px-4 py-3 text-left transition-all hover:bg-white/8">
              <p className="text-white">Programar ruta</p>
              <p className="mt-1 text-sm text-gray-400">Asignar vehículo y conductor</p>
            </button>
            <button className="rounded-[14px] border border-white/8 bg-white/5 px-4 py-3 text-left transition-all hover:bg-white/8">
              <p className="text-white">Reporte diario</p>
              <p className="mt-1 text-sm text-gray-400">Resumen de distribución</p>
            </button>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
            <Truck size={16} />
            <CalendarDays size={16} />
            <span>Despachos coordinados con la red de ayuda local</span>
          </div>
        </section>
      </div>
    </div>
  );
}