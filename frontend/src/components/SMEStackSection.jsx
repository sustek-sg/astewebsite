import { SME_STACK } from "../data/mock";

export const SMEStackSection = () => {
  return (
    <section id="stack" className="py-24 lg:py-32 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold text-[#308795] uppercase tracking-widest mb-3 block">
            Technology Architecture
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#2C2A2B] leading-tight mb-4">
            The Intelligent SME Stack
          </h2>
          <p className="text-[#6B6567] text-lg leading-relaxed">
            A structured, layered architecture — not a patchwork of tools.
            Engineered for scale.
          </p>
        </div>

        {/* Stack Visual */}
        <div className="max-w-3xl mx-auto space-y-4">
          {SME_STACK.layers.map((layer, i) => {
            const Icon = layer.icon;
            return (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border transition-all duration-400 hover:shadow-lg hover:-translate-y-0.5"
                style={{
                  backgroundColor: layer.color + "08",
                  borderColor: layer.color + "25",
                }}
              >
                <div className="flex items-center gap-6 p-6 lg:p-8">
                  {/* Layer indicator */}
                  <div className="flex flex-col items-center shrink-0">
                    <span
                      className="text-xs font-bold uppercase tracking-widest mb-2"
                      style={{ color: layer.color }}
                    >
                      Layer {layer.level}
                    </span>
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: layer.color + "18" }}
                    >
                      <Icon className="w-7 h-7" style={{ color: layer.color }} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#2C2A2B] mb-3">
                      {layer.label}
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {layer.items.map((item, j) => (
                        <span
                          key={j}
                          className="inline-flex items-center text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300"
                          style={{
                            backgroundColor: layer.color + "12",
                            color: layer.color,
                            border: `1px solid ${layer.color}25`,
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Accent line */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1"
                  style={{ backgroundColor: layer.color + "50" }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom label */}
        <p className="text-center text-sm text-[#8A8385] mt-8">
          Every layer is integrated. Every component is AI-ready.
        </p>
      </div>
    </section>
  );
};
