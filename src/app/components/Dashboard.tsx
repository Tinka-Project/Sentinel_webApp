import { MapPin, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="bg-[#1a1a1f] px-6 py-5 border-b border-[#3a3a3f] flex items-center justify-between">
        <div>
          <h1 className="text-xl text-white mb-1">¡Bienvenido, Juan!</h1>
          <p className="text-sm text-gray-400">Tu seguridad es nuestra prioridad</p>
        </div>
        <div className="size-12 rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center text-white">
          J
        </div>
      </div>

      {/* Live Status Widget */}
      <div className="px-6 py-5">
        <h2 className="text-lg text-white mb-4 flex items-center gap-2">
          <AlertTriangle size={20} className="text-[#10b981]" />
          Estado en Tiempo Real
        </h2>
        <div className="space-y-3">
          <div className="bg-[#3f1f1f] border border-[#991b1b] rounded-[12px] px-4 py-3 flex items-center justify-between">
            <span className="text-white">Zonas de Alto Riesgo</span>
            <span className="text-2xl text-[#ef4444]">45</span>
          </div>
          <div className="bg-[#3f2f1f] border border-[#c2410c] rounded-[12px] px-4 py-3 flex items-center justify-between">
            <span className="text-white">Zonas de Medio Riesgo</span>
            <span className="text-2xl text-[#f97316]">5</span>
          </div>
          <div className="bg-[#1f3f2f] border border-[#15803d] rounded-[12px] px-4 py-3 flex items-center justify-between">
            <span className="text-white">Zonas de Bajo Riesgo</span>
            <span className="text-2xl text-[#10b981]">5</span>
          </div>
        </div>
      </div>

      {/* Community Risk Map */}
      <div className="px-6 pb-6">
        <h2 className="text-lg text-white mb-4 flex items-center gap-2">
          <MapPin size={20} className="text-[#10b981]" />
          Mapa de Riesgo Comunitario
        </h2>
        <div className="relative bg-[#2a2a2f] rounded-[12px] h-[340px] overflow-hidden border border-[#3a3a3f]">
          {/* Map background with grid */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-8 grid-rows-8 h-full">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="border border-gray-700" />
              ))}
            </div>
          </div>

          {/* Radial heat zones */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* High risk zone - top right */}
            <div className="absolute top-[15%] right-[20%] size-32 rounded-full bg-[#ef4444] blur-2xl opacity-60 animate-pulse" />
            <div className="absolute top-[18%] right-[23%] size-20 rounded-full bg-[#dc2626] blur-xl opacity-80" />

            {/* Medium risk zone - bottom left */}
            <div className="absolute bottom-[25%] left-[15%] size-24 rounded-full bg-[#f97316] blur-2xl opacity-50 animate-pulse" style={{ animationDelay: '0.5s' }} />

            {/* Low risk zones */}
            <div className="absolute top-[40%] left-[40%] size-16 rounded-full bg-[#10b981] blur-xl opacity-40" />
            <div className="absolute bottom-[35%] right-[35%] size-16 rounded-full bg-[#10b981] blur-xl opacity-40" />
          </div>

          {/* City center marker */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <MapPin size={32} className="text-[#10b981] drop-shadow-lg" fill="#10b981" />
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1a1a1f] px-3 py-1 rounded-[8px] text-xs text-white">
                Tu ubicación
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-[#1a1a1f]/90 backdrop-blur-sm rounded-[8px] px-3 py-2 text-xs space-y-1">
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-[#ef4444]" />
              <span className="text-gray-300">Alto Riesgo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-[#f97316]" />
              <span className="text-gray-300">Medio Riesgo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-[#10b981]" />
              <span className="text-gray-300">Bajo Riesgo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
