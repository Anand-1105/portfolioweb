import { useMemo } from "react";
import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";

interface LogoBandProps {
  title?: string;
  logos: string[];
  speed?: "slow" | "normal" | "fast";
}

const speedToDuration: Record<NonNullable<LogoBandProps["speed"]>, number> = {
  slow: 40,
  normal: 25,
  fast: 15,
};

const LogoBand = ({ title = "Tech Stack", logos, speed = "slow" }: LogoBandProps) => {
  const duration = speedToDuration[speed];
  const items = useMemo(() => [...logos, ...logos, ...logos], [logos]);

  return (
    <ScrollFadeIn delay={0.2}>
      <section className="py-12 px-6">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-meta-label font-meta uppercase text-muted-foreground">{title}</h3>
          </div>
          <div className="relative overflow-hidden">
            <div
              className="flex items-center gap-10 will-change-transform"
              style={{
                animation: `logo-scroll ${duration}s linear infinite`,
              }}
            >
              {items.map((src, i) => (
                <div key={`${src}-${i}`} className="h-10 flex items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt="tech logo"
                    className="h-8 w-auto opacity-80 grayscale hover:grayscale-0 hover:invert transition-all"
                    onError={(e) => {
                      const el = e.currentTarget;
                      el.style.display = "none";
                      const parent = el.parentElement;
                      if (parent) {
                        const label = document.createElement("span");
                        label.className = "text-meta-label font-meta text-muted-foreground px-2 py-1 border border-border rounded";
                        label.textContent = src.split("/").pop()?.replace(".svg", "") || "logo";
                        parent.appendChild(label);
                      }
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>
          {`
            @keyframes logo-scroll {
              from { transform: translateX(0); }
              to { transform: translateX(-33.333%); }
            }
          `}
        </style>
      </section>
    </ScrollFadeIn>
  );
};

export default LogoBand;


