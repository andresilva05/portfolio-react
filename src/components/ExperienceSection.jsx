import { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Calendar,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { experiences } from "../data/portfolioData";
import {
  SectionWrapper,
  SectionInner,
  ChapterRow,
  ChapterNum,
  ChapterLabel,
} from "./SectionLayout";

const Header = styled.div`
  margin-bottom: 2.1rem;

  @media (max-width: 820px) {
    margin-bottom: 1.5rem;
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
  max-width: 66ch;
  font-size: 0.96rem;

  @media (max-width: 820px) {
    font-size: 0.88rem;
  }
`;

const Timeline = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;

  &::before {
    content: "";
    position: absolute;
    top: 12px;
    bottom: 12px;
    left: 19px;
    width: 2px;
    background: linear-gradient(
      180deg,
      var(--accent-cyan) 0%,
      rgba(255, 255, 255, 0.08) 100%
    );

    @media (max-width: 640px) {
      display: none;
    }
  }

  @media (max-width: 820px) {
    gap: 0.85rem;
  }
`;

const ItemWrap = styled(motion.article)`
  position: relative;
  padding-left: 3.4rem;

  @media (max-width: 640px) {
    padding-left: 0;
  }
`;

const NodeDot = styled.div`
  position: absolute;
  left: 8px;
  top: 22px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${({ $current }) =>
    $current ? "rgba(16, 185, 129, 0.18)" : "var(--bg-secondary)"};
  border: 2px solid
    ${({ $current }) =>
      $current ? "var(--accent-emerald)" : "rgba(56, 189, 248, 0.45)"};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ $current }) =>
    $current ? "var(--accent-emerald)" : "var(--accent-cyan)"};

  @media (max-width: 640px) {
    display: none;
  }
`;

const Card = styled.div`
  background: var(--surface);
  border: 1px solid
    ${({ $current }) =>
      $current ? "rgba(56, 189, 248, 0.28)" : "var(--border-subtle)"};
  border-radius: var(--radius-lg);
  padding: 1.6rem;
  backdrop-filter: blur(12px);
  transition: border-color 0.25s ease;

  &:hover {
    border-color: var(--border-hover);
  }

  @media (max-width: 820px) {
    padding: 1.15rem;
    border-radius: var(--radius-md);
  }
`;

const TopRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.65rem;
`;

const RoleTitle = styled.h3`
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.2rem;

  @media (max-width: 820px) {
    font-size: 1rem;
  }
`;

const CompanyLine = styled.div`
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--accent-cyan);

  @media (max-width: 820px) {
    font-size: 0.85rem;
  }
`;

const MetaCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;

  @media (max-width: 640px) {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }
`;

const PeriodPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.73rem;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  color: ${({ $current }) =>
    $current ? "var(--accent-emerald)" : "var(--text-secondary)"};
  background: ${({ $current }) =>
    $current ? "rgba(16, 185, 129, 0.1)" : "rgba(255, 255, 255, 0.04)"};
  border: 1px solid
    ${({ $current }) =>
      $current ? "rgba(16, 185, 129, 0.3)" : "var(--border-subtle)"};
`;

const LocationText = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.77rem;
  color: var(--text-muted);
`;

// No desktop sempre exibe os detalhes; no mobile colapsa cargos anteriores por padrão
const DetailsBody = styled.div`
  margin-top: 0.85rem;

  @media (max-width: 820px) {
    display: ${({ $expanded }) => ($expanded ? "block" : "none")};
  }
`;

const MobileExpandBtn = styled.button`
  display: none;

  @media (max-width: 820px) {
    margin-top: 0.75rem;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--accent-cyan);
    padding: 0.28rem 0.6rem;
    border-radius: 6px;
    background: rgba(56, 189, 248, 0.08);
    border: 1px solid rgba(56, 189, 248, 0.22);

    svg {
      transform: ${({ $expanded }) =>
        $expanded ? "rotate(180deg)" : "rotate(0deg)"};
      transition: transform 0.2s ease;
    }
  }
`;

const Summary = styled.p`
  font-size: 0.91rem;
  color: var(--text-secondary);
  margin-bottom: 0.85rem;
  line-height: 1.58;

  @media (max-width: 820px) {
    font-size: 0.85rem;
    margin-bottom: 0.7rem;
  }
`;

const BulletList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin-bottom: 1rem;

  li {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    font-size: 0.88rem;
    color: var(--text-secondary);
    line-height: 1.52;

    @media (max-width: 820px) {
      font-size: 0.83rem;
    }
  }
`;

const StackRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const StackPill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.22rem 0.55rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
`;

export default function ExperienceSection() {
  // No mobile, apenas o cargo atual inicia aberto para evitar excesso de texto empilhado
  const [expandedMap, setExpandedMap] = useState({ 0: true });

  const toggleItem = (idx) => {
    setExpandedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <SectionWrapper id="experiencia" $alt>
      <SectionInner>
        <Header>
          <ChapterRow>
            <ChapterNum>01</ChapterNum>
            <ChapterLabel>TRAJETÓRIA PROFISSIONAL</ChapterLabel>
          </ChapterRow>
          <Title>Experiência real em produção</Title>
          <Subtitle>
            Da infraestrutura de redes ao desenvolvimento de módulos críticos em
            plataformas SaaS multi-tenant.
          </Subtitle>
        </Header>

        <Timeline>
          {experiences.map((exp, idx) => {
            const isExpanded = !!expandedMap[idx];
            return (
              <ItemWrap
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <NodeDot $current={exp.current}>
                  <Briefcase size={12} />
                </NodeDot>

                <Card $current={exp.current}>
                  <TopRow>
                    <div>
                      <RoleTitle>{exp.role}</RoleTitle>
                      <CompanyLine>{exp.company}</CompanyLine>
                    </div>
                    <MetaCol>
                      <PeriodPill $current={exp.current}>
                        <Calendar size={12} />
                        {exp.period}
                      </PeriodPill>
                      <LocationText>
                        <MapPin size={12} />
                        {exp.location}
                      </LocationText>
                    </MetaCol>
                  </TopRow>

                  <DetailsBody $expanded={isExpanded}>
                    {exp.summary && <Summary>{exp.summary}</Summary>}

                    {exp.bullets && exp.bullets.length > 0 && (
                      <BulletList>
                        {exp.bullets.map((b) => (
                          <li key={b}>
                            <CheckCircle2
                              size={15}
                              color={exp.current ? "#10b981" : "#38bdf8"}
                              style={{ flexShrink: 0, marginTop: "3px" }}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </BulletList>
                    )}

                    {exp.stack && exp.stack.length > 0 && (
                      <StackRow>
                        {exp.stack.map((tech) => (
                          <StackPill key={tech}>{tech}</StackPill>
                        ))}
                      </StackRow>
                    )}
                  </DetailsBody>

                  <MobileExpandBtn
                    type="button"
                    $expanded={isExpanded}
                    onClick={() => toggleItem(idx)}
                  >
                    {isExpanded ? "Ocultar detalhes" : "Ver detalhes"}
                    <ChevronDown size={14} />
                  </MobileExpandBtn>
                </Card>
              </ItemWrap>
            );
          })}
        </Timeline>
      </SectionInner>
    </SectionWrapper>
  );
}
