import { useState } from 'react';
import SuggestionCard from '../components/SuggestionCard';

const FALLBACK_BY_PROFILE = {
  formal: [
    {
      id: 'f-1',
      name: 'Cinturón de Cuero Clásico',
      category: 'formal',
      price: 85.0,
      description: 'Cuero genuino negro con hebilla metálica pulida.',
      image:
        'https://images.unsplash.com/photo-1739473806843-a62db496bc2a?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'f-2',
      name: 'Corbata de Seda Slim',
      category: 'formal',
      price: 60.0,
      description: 'Corte estilizado ideal para camisas de vestir y blazers.',
      image:
        'https://images.unsplash.com/photo-1591729652476-e7f587578d9c?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'f-3',
      name: 'Reloj Minimalista',
      category: 'formal',
      price: 220.0,
      description: 'Esfera limpia con correa de cuero negro.',
      image:
        'https://images.unsplash.com/photo-1582150264904-e0bea5ef0ad1?auto=format&fit=crop&w=900&q=85',
    },
  ],
  sport: [
    {
      id: 'sp-1',
      name: 'Mochila Deportiva Ligera',
      category: 'sport',
      price: 110.0,
      description: 'Compartimento ventilado y tela repelente al agua.',
      image:
        'https://images.unsplash.com/photo-1720911478715-8bef445c2522?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'sp-2',
      name: 'Gorra Running Transpirable',
      category: 'sport',
      price: 45.0,
      description: 'Secado rápido con ajuste ergonómico.',
      image:
        'https://images.unsplash.com/photo-1691256676359-20e5c6d4bc92?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'sp-3',
      name: 'Reloj Deportivo Digital',
      category: 'sport',
      price: 150.0,
      description: 'Cronómetro y resistencia al sudor para entrenamiento.',
      image:
        'https://images.unsplash.com/photo-1599673476987-ca50550c4b9d?auto=format&fit=crop&w=900&q=85',
    },
  ],
  streetwear: [
    {
      id: 's-1',
      name: 'Bolso Crossbody Urbano',
      category: 'streetwear',
      price: 75.0,
      description: 'Nylon impermeable con correa ajustable.',
      image:
        'https://images.unsplash.com/photo-1765114459508-2666016760af?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 's-2',
      name: 'Gorra Estructurada Negra',
      category: 'streetwear',
      price: 45.0,
      description: 'Algodón grueso con cierre metálico trasero.',
      image:
        'https://images.unsplash.com/photo-1737666636073-f15d9762cf83?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 's-3',
      name: 'Cadena de Acero Inoxidable',
      category: 'streetwear',
      price: 55.0,
      description: 'Eslabones plateados resistentes al agua.',
      image:
        'https://images.unsplash.com/photo-1710352461677-685d5c735212?auto=format&fit=crop&w=900&q=85',
    },
  ],
  casual: [
    {
      id: 'c-1',
      name: 'Zapatillas Blancas Versátiles',
      category: 'casual',
      price: 185.0,
      description: 'Diseño minimalista que combina con cualquier look.',
      image:
        'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'c-2',
      name: 'Tote Bag de Lona',
      category: 'casual',
      price: 65.0,
      description: 'Amplia y ligera para tus salidas diarias.',
      image:
        'https://images.unsplash.com/photo-1574365569389-a10d488ca3fb?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'c-3',
      name: 'Lentes de Sol Clásicos',
      category: 'casual',
      price: 89.0,
      description: 'Protección UV400 con marco ligero.',
      image:
        'https://images.unsplash.com/photo-1584036553516-bf83210aa16c?auto=format&fit=crop&w=900&q=85',
    },
  ],
};

const parsePrice = (val) => {
  if (typeof val === 'number') return val;
  if (typeof val === 'string') return parseFloat(val.replace(/[^0-9.]/g, '')) || 0;
  return 0;
};

const Level3_Suggestions = ({
  profile = 'Setup Oficina / Estilo Formal',
  suggestions = [],
  viewedProducts = [],
  onReset,
  onBack,
}) => {
  const [selectedOutfitItems, setSelectedOutfitItems] = useState([]);
  const [statusMessage, setStatusMessage] = useState(null);

  const profileTitle =
    typeof profile === 'object' && profile !== null
      ? profile.profileTitle || profile.title || 'Estilo Personalizado'
      : profile || 'Estilo Personalizado';

  const profileConfidence =
    typeof profile === 'object' && profile !== null && profile.confidence !== undefined
      ? `${String(profile.confidence).replace('%', '')}%`
      : 'Match ✓';

  const profileDescription =
    typeof profile === 'object' && profile !== null && profile.description
      ? profile.description
      : 'Añade complementos seleccionados según tus prendas vistas para completar tu outfit.';

  const styleToMatch =
    typeof profile === 'object' && profile !== null
      ? `${profile.dominantStyle || ''} ${profileTitle}`
      : String(profileTitle);

  const matchedKey =
    Object.keys(FALLBACK_BY_PROFILE).find((key) =>
      styleToMatch.toLowerCase().includes(key.toLowerCase())
    ) || 'formal';

  const itemsToDisplay =
    Array.isArray(suggestions) && suggestions.length > 0
      ? suggestions
      : typeof profile === 'object' && profile !== null && Array.isArray(profile.suggestedItems) && profile.suggestedItems.length > 0
        ? profile.suggestedItems
        : FALLBACK_BY_PROFILE[matchedKey];

  const handleToggleItem = (item) => {
    setStatusMessage(null);
    setSelectedOutfitItems((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      return exists ? prev.filter((i) => i.id !== item.id) : [...prev, item];
    });
  };

  const baseTotal = viewedProducts.reduce(
    (sum, prod) => sum + parsePrice(prod.price ?? prod.precio),
    0
  );
  const suggestionsTotal = selectedOutfitItems.reduce(
    (sum, item) => sum + parsePrice(item.price ?? item.precio),
    0
  );
  const grandTotal = baseTotal + suggestionsTotal;

  const hasItems = viewedProducts.length > 0 || selectedOutfitItems.length > 0;

  return (
    <div className="w-full text-left text-zinc-900">
      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
          NIVEL 3 · CROSS-SELLING INTELIGENTE
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 mt-1">
          Sugerencias de compra
        </h2>
      </div>

      <div className="bg-zinc-900 text-white rounded-2xl p-5 mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
            PERFIL DETECTADO EN NIVEL 2
          </p>
          <h3 className="text-lg font-bold mt-0.5">{profileTitle}</h3>
          <p className="text-xs text-zinc-300 mt-1">{profileDescription}</p>
        </div>
        <span className="bg-zinc-800 border border-zinc-700 text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-xl shrink-0">
          {profileConfidence}
        </span>
      </div>

      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
          COMPLEMENTOS RECOMENDADOS ({itemsToDisplay.length})
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {itemsToDisplay.map((item) => (
            <SuggestionCard
              key={item.id}
              item={item}
              isSelected={selectedOutfitItems.some((s) => s.id === item.id)}
              onToggle={handleToggleItem}
            />
          ))}
        </div>
      </div>

      <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 mb-6">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
          <h3 className="text-base font-bold text-zinc-900">
            Arma tu Outfit Completo
          </h3>
          <span className="text-xs font-medium bg-zinc-200 text-zinc-800 px-2.5 py-0.5 rounded-full">
            {viewedProducts.length + selectedOutfitItems.length} artículos
          </span>
        </div>

        {viewedProducts.length > 0 && (
          <div className="mt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
              Prendas seleccionadas (Nivel 1)
            </p>
            <ul className="space-y-1.5">
              {viewedProducts.map((prod, idx) => (
                <li
                  key={prod.id || idx}
                  className="flex justify-between text-xs text-zinc-700"
                >
                  <span className="truncate pr-2">{prod.name || prod.nombre}</span>
                  <span className="font-medium shrink-0">
                    S/ {parsePrice(prod.price ?? prod.precio).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
            Complementos añadidos ({selectedOutfitItems.length})
          </p>
          {selectedOutfitItems.length === 0 ? (
            <p className="text-xs text-zinc-500 italic">
              Selecciona al menos un accesorio arriba para armar tu outfit.
            </p>
          ) : (
            <ul className="space-y-1.5">
              {selectedOutfitItems.map((acc) => (
                <li
                  key={acc.id}
                  className="flex justify-between items-center text-xs bg-white px-3 py-1.5 rounded-lg border border-zinc-200"
                >
                  <span className="font-medium text-zinc-800 truncate pr-2">
                    + {acc.name || acc.nombre}
                  </span>
                  <span className="font-semibold text-zinc-900 shrink-0">
                    S/ {parsePrice(acc.price ?? acc.precio).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-zinc-200 flex items-baseline justify-between">
          <span className="text-sm font-semibold text-zinc-700">
            Precio Total Estimado:
          </span>
          <span className="text-xl font-bold text-zinc-900">
            S/ {grandTotal.toFixed(2)}
          </span>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => setStatusMessage('purchased')}
            disabled={!hasItems}
            className="flex-1 py-2.5 px-4 rounded-full bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 disabled:bg-zinc-300 transition-colors cursor-pointer"
          >
            Simular Compra del Outfit →
          </button>

          <button
            type="button"
            onClick={() => setStatusMessage('saved')}
            disabled={!hasItems}
            className="py-2.5 px-4 rounded-full bg-white border border-zinc-300 text-zinc-700 text-xs font-semibold hover:bg-zinc-100 disabled:opacity-50 transition-colors cursor-pointer"
          >
            Guardar Outfit
          </button>
        </div>

        {statusMessage === 'purchased' && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium text-center">
            ✓ ¡Compra simulada con éxito! Tu outfit de S/ {grandTotal.toFixed(2)} está listo.
          </div>
        )}

        {statusMessage === 'saved' && (
          <div className="mt-3 p-3 rounded-xl bg-zinc-200/70 text-zinc-800 text-xs font-medium text-center">
            ★ Combinación guardada en tu lista de deseos.
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 rounded-full border border-zinc-300 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            ← Volver al perfil
          </button>
        )}

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2 rounded-full bg-zinc-100 text-xs font-medium text-zinc-800 hover:bg-zinc-200 transition-colors cursor-pointer ml-auto"
          >
            ↺ Reiniciar flujo
          </button>
        )}
      </div>
    </div>
  );
};

export default Level3_Suggestions;
