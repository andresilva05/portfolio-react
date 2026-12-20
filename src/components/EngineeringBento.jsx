import { useRef, useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  Database,
  ShieldCheck,
  Server,
  TestTube2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { engineeringPillars, realWorldImpact } from "../data/portfolioData";
import {
  SectionWrapper,
  SectionInner,
  ChapterRow,
  ChapterNum,
  ChapterLabel,
  MobileSwipeHint,
  CarouselDots,
  DotBtn,
} from "./SectionLayout";

const accentColors = {
  cyan: {
    text: "#38bdf8",
    bg: "rgba(56, 189, 248, 0.1)",
    border: "rgba(56, 189, 248, 0.35)",
  },
  emerald: {
    text: "#10b981",
    bg: "rgba(16, 185, 129, 0.1)",
    border: "rgba(16, 185, 129, 0.35)",
  },
  violet: {
    text: "#a78bfa",
    bg: "rgba(167, 139, 250, 0.1)",
    border: "rgba(167, 139, 250, 0.35)",
  },
  amber: {
    text: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.1)",
    border: "rgba(245, 158, 11, 0.35)",
  },
};

const iconMap = {
  architecture: Database,
  security: ShieldCheck,
  infra: Server,
  quality: TestTube2,
};

const Header = styled.div`
  margin-bottom: 2rem;

  @media (max-width: 820px) {
    margin-bottom: 1.15rem;
  }
`;

const Title = styled.h2`
  font-size: clamp(1.55rem, 3vw, 2.25rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin-bottom: 0.45rem;
`;

const Subtitle = styled.p`
  color: var(--text-secondary);
  max-width: 65ch;
  font-size: 0.96rem;

  @media (max-width: 820px) {
    font-size: 0.88rem;
  }
`;

// No PC mantém o Bento Grid de 12 colunas; no mobile vira carrossel horizontal com scroll-snap
const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.25rem;

  @media (max-width: 820px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 0.85rem;
    padding-bottom: 0.35rem;
    margin: 0 -1.15rem;
    padding-left: 1.15rem;
    padding-right: 1.15rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const BentoCard = styled(motion.article)`
  grid-column: span ${({ $wide }) => ($wide ? 7 : 5)};
  background: var(--surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.6rem;
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.2rem;
  transition: border-color 0.25s ease, transform 0.25s ease, background 0.25s ease;

  &:hover {
    border-color: ${({ $accent }) => accentColors[$accent].border};
    background: var(--surface-hover);
    transform: translateY(-2px);
  }

  @media (max-width: 960px) and (min-width: 821px) {
    grid-column: span 6;
  }

  @media (max-width: 820px) {
    flex: 0 0 86%;
    scroll-snap-align: center;
    padding: 1.25rem;
    border-radius: var(--radius-md);
    gap: 1rem;
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
`;

const IconWrap = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ $accent }) => accentColors[$accent].text};
  background: ${({ $accent }) => accentColors[$accent].bg};
  border: 1px solid ${({ $accent }) => accentColors[$accent].border};
`;

const Tag = styled.span`
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.05em;
  color: ${({ $accent }) => accentColors[$accent].text};
  text-align: right;
`;

const CardTitle = styled.h3`
  font-size: 1.16rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  line-height: 1.3;

  @media (max-width: 820px) {
    font-size: 1.03rem;
  }
`;

const CardDesc = styled.p`
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.6;

  @media (max-width: 820px) {
    font-size: 0.85rem;
    line-height: 1.52;
  }
`;

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const Pill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
`;

const ImpactBlock = styled.div`
  margin-top: 3.5rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--border-subtle);

  @media (max-width: 820px) {
    margin-top: 2.25rem;
    padding-top: 1.75rem;
  }
`;

const ImpactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;

  @media (max-width: 1000px) and (min-width: 821px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 820px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 0.75rem;
    margin: 0 -1.15rem;
    padding: 0 1.15rem 0.3rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const ImpactCard = styled.div`
  background: rgba(24, 24, 27, 0.52);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.2rem;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: rgba(56, 189, 248, 0.25);
  }

  h4 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.94rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 0.4rem;
  }

  p {
    font-size: 0.85rem;
    color: var(--text-secondary);
    line-height: 1.52;
  }

  @media (max-width: 820px) {
    flex: 0 0 78%;
    scroll-snap-align: start;
    padding: 1rem;
  }
`;

export default function EngineeringBento() {
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  // Atualiza a bolinha ativa conforme o usuário desliza o carrossel no celular
  const handleScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 1;
    const idx = Math.round(el.scrollLeft / (cardWidth + 13));
    setActiveSlide(Math.min(Math.max(idx, 0), engineeringPillars.length - 1));
  };

  const scrollToSlide = (idx) => {
    const el = carouselRef.current;
    if (!el || !el.children[idx]) return;
    el.children[idx].scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveSlide(idx);
  };

  return (
    <SectionWrapper id="engenharia" $accentColor="rgba(16, 185, 129, 0.35)">
      <SectionInner>
        <Header>
          <ChapterRow>
            <ChapterNum $bg="var(--accent-emerald)">02</ChapterNum>
            <ChapterLabel $color="var(--accent-emerald)">
              PRÁTICAS DE ENGENHARIA
            </ChapterLabel>
          </ChapterRow>
          <Title>Como eu projeto, protejo e entrego</Title>
          <Subtitle>
            Integridade transacional, defesa em profundidade no banco e esteiras
            automatizadas de qualidade e deploy.
          </Subtitle>
        </Header>

        <MobileSwipeHint>
          <span>
            {activeSlide + 1} / {engineeringPillars.length} pilares
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            Deslize <ArrowRight size={13} />
          </span>
        </MobileSwipeHint>

        <BentoGrid ref={carouselRef} onScroll={handleScroll}>
          {engineeringPillars.map((pillar, index) => {
            const Icon = iconMap[pillar.id] || Database;
            return (
              <BentoCard
                key={pillar.id}
                $wide={pillar.span === "wide"}
                $accent={pillar.accent}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: index * 0.05 }}
              >
                <div>
                  <CardTop>
                    <IconWrap $accent={pillar.accent}>
                      <Icon size={19} />
                    </IconWrap>
                    <Tag $accent={pillar.accent}>{pillar.tag}</Tag>
                  </CardTop>
                  <CardTitle>{pillar.title}</CardTitle>
                  <CardDesc>{pillar.description}</CardDesc>
                </div>

                <Pills>
                  {pillar.highlights.map((item) => (
                    <Pill key={item}>{item}</Pill>
                  ))}
                </Pills>
              </BentoCard>
            );
          })}
        </BentoGrid>

        <CarouselDots aria-label="Navegação dos pilares">
          {engineeringPillars.map((p, idx) => (
            <DotBtn
              key={p.id}
              type="button"
              aria-label={`Ir para pilar ${idx + 1}`}
              $active={activeSlide === idx}
              onClick={() => scrollToSlide(idx)}
            />
          ))}
        </CarouselDots>

        <ImpactBlock id="impacto">
          <Header style={{ marginBottom: "1rem" }}>
            <ChapterLabel $color="var(--accent-emerald)">
              {"// PROBLEMAS REAIS RESOLVIDOS"}
            </ChapterLabel>
          </Header>

          <ImpactGrid>
            {realWorldImpact.map((item) => (
              <ImpactCard key={item.title}>
                <h4>
                  <CheckCircle2
                    size={16}
                    color="#10b981"
                    style={{ flexShrink: 0 }}
                  />
                  {item.title}
                </h4>
                <p>{item.text}</p>
              </ImpactCard>
            ))}
          </ImpactGrid>
        </ImpactBlock>
      </SectionInner>
    </SectionWrapper>
  );
}
