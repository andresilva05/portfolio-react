import styled from "styled-components";
import { motion } from "framer-motion";
import {
  Database,
  ShieldCheck,
  Server,
  TestTube2,
  CheckCircle2,
} from "lucide-react";
import { engineeringPillars, realWorldImpact } from "../data/portfolioData";

const accentColors = {
  cyan: { text: "#38bdf8", bg: "rgba(56, 189, 248, 0.1)", border: "rgba(56, 189, 248, 0.35)" },
  emerald: { text: "#10b981", bg: "rgba(16, 185, 129, 0.1)", border: "rgba(16, 185, 129, 0.35)" },
  violet: { text: "#a78bfa", bg: "rgba(167, 139, 250, 0.1)", border: "rgba(167, 139, 250, 0.35)" },
  amber: { text: "#f59e0b", bg: "rgba(245, 158, 11, 0.1)", border: "rgba(245, 158, 11, 0.35)" },
};

const iconMap = {
  architecture: Database,
  security: ShieldCheck,
  infra: Server,
  quality: TestTube2,
};

const Section = styled.section`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 4.5rem 1.5rem;

  @media (max-width: 820px) {
    padding: 3.5rem 1.25rem;
  }
`;

const Header = styled.div`
  margin-bottom: 2.25rem;
`;

const Eyebrow = styled.span`
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--accent-cyan);
  margin-bottom: 0.5rem;
`;

const Title = styled.h2`
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: var(--text-secondary);
  max-width: 65ch;
  font-size: 0.98rem;
`;

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.25rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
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
  gap: 1.25rem;
  transition: border-color 0.25s ease, transform 0.25s ease, background 0.25s ease;

  &:hover {
    border-color: ${({ $accent }) => accentColors[$accent].border};
    background: var(--surface-hover);
    transform: translateY(-2px);
  }

  @media (max-width: 900px) {
    grid-column: span 1;
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
`;

const IconWrap = styled.div`
  width: 40px;
  height: 40px;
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
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  color: ${({ $accent }) => accentColors[$accent].text};
`;

const CardTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.55rem;
  line-height: 1.3;
`;

const CardDesc = styled.p`
  font-size: 0.93rem;
  color: var(--text-secondary);
  line-height: 1.62;
`;

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const Pill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.74rem;
  padding: 0.28rem 0.6rem;
  border-radius: 6px;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
`;

const ImpactBlock = styled.div`
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 1px solid var(--border-subtle);
`;

const ImpactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
  }
`;

const ImpactCard = styled.div`
  background: rgba(24, 24, 27, 0.52);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: rgba(56, 189, 248, 0.25);
  }

  h4 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.96rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 0.45rem;
  }

  p {
    font-size: 0.87rem;
    color: var(--text-secondary);
    line-height: 1.55;
  }
`;

export default function EngineeringBento() {
  return (
    <Section id="engenharia">
      <Header>
        <Eyebrow>{"// PRÁTICAS DE ENGENHARIA"}</Eyebrow>
        <Title>Como eu projeto, protejo e entrego software</Title>
        <Subtitle>
          Arquitetura modular, foco em integridade transacional, defesa em
          profundidade no banco e esteiras automatizadas de qualidade e deploy.
        </Subtitle>
      </Header>

      <BentoGrid>
        {engineeringPillars.map((pillar, index) => {
          const Icon = iconMap[pillar.id] || Database;
          return (
            <BentoCard
              key={pillar.id}
              $wide={pillar.span === "wide"}
              $accent={pillar.accent}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <div>
                <CardTop>
                  <IconWrap $accent={pillar.accent}>
                    <Icon size={20} />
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

      <ImpactBlock id="impacto">
        <Header>
          <Eyebrow>{"// IMPACTO NO DIA A DIA"}</Eyebrow>
          <Title>Problemas reais que eu resolvo</Title>
        </Header>

        <ImpactGrid>
          {realWorldImpact.map((item) => (
            <ImpactCard key={item.title}>
              <h4>
                <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0 }} />
                {item.title}
              </h4>
              <p>{item.text}</p>
            </ImpactCard>
          ))}
        </ImpactGrid>
      </ImpactBlock>
    </Section>
  );
}
