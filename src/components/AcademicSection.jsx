import { useRef, useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Award,
  Shield,
  ArrowRight,
} from "lucide-react";
import { academicJourney } from "../data/portfolioData";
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

const Header = styled.div`
  margin-bottom: 1.85rem;

  @media (max-width: 820px) {
    margin-bottom: 1.25rem;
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

const DegreeBanner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 1.3rem 1.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(
    135deg,
    rgba(167, 139, 250, 0.1) 0%,
    rgba(24, 24, 27, 0.78) 65%
  );
  border: 1px solid rgba(167, 139, 250, 0.28);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(12px);

  @media (max-width: 820px) {
    padding: 1.05rem 1.15rem;
    border-radius: var(--radius-md);
    margin-bottom: 1.1rem;
  }
`;

const DegreeInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.9rem;

  strong {
    display: block;
    font-size: 1.05rem;
    color: var(--text-primary);

    @media (max-width: 820px) {
      font-size: 0.95rem;
    }
  }

  span {
    display: block;
    font-size: 0.88rem;
    color: var(--text-secondary);

    @media (max-width: 820px) {
      font-size: 0.82rem;
    }
  }
`;

const IconBox = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: rgba(167, 139, 250, 0.14);
  border: 1px solid rgba(167, 139, 250, 0.34);
  color: var(--accent-violet);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const StatusPill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--accent-emerald);
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 999px;
  padding: 0.28rem 0.8rem;
  white-space: nowrap;
`;

// No PC mantém grade 2x2; no celular desliza horizontalmente entre os 4 semestres
const SemestersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;

  @media (max-width: 820px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 0.85rem;
    margin: 0 -1.15rem;
    padding: 0 1.15rem 0.35rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const SemesterCard = styled(motion.article)`
  background: var(--surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.05rem;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(167, 139, 250, 0.35);
    transform: translateY(-2px);
  }

  @media (max-width: 820px) {
    flex: 0 0 85%;
    scroll-snap-align: center;
    padding: 1.2rem;
    border-radius: var(--radius-md);
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.6rem;
`;

const PeriodBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.73rem;
  color: var(--accent-violet);
  background: rgba(167, 139, 250, 0.12);
  border: 1px solid rgba(167, 139, 250, 0.3);
  border-radius: 6px;
  padding: 0.22rem 0.58rem;
`;

const CardTitle = styled.h3`
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.4rem;

  @media (max-width: 820px) {
    font-size: 1rem;
  }
`;

const CardDesc = styled.p`
  font-size: 0.89rem;
  color: var(--text-secondary);
  line-height: 1.58;

  @media (max-width: 820px) {
    font-size: 0.84rem;
    line-height: 1.5;
  }
`;

const TopicsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const TopicPill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.24rem 0.56rem;
  border-radius: 6px;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
`;

const ComplementaryBox = styled.div`
  margin-top: 1.5rem;
  background: rgba(24, 24, 27, 0.52);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.35rem 1.45rem;

  h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.96rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 0.95rem;
  }

  @media (max-width: 820px) {
    padding: 1.1rem;
    border-radius: var(--radius-md);
  }
`;

const CompGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;

  @media (max-width: 900px) and (min-width: 821px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 820px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 0.75rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const CompItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.85rem 0.95rem;
  background: rgba(9, 9, 11, 0.55);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);

  strong {
    display: block;
    font-size: 0.85rem;
    color: var(--text-primary);
    line-height: 1.38;
    margin-bottom: 0.2rem;
  }

  span {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.71rem;
    color: var(--text-muted);
  }

  @media (max-width: 820px) {
    flex: 0 0 84%;
    scroll-snap-align: start;
  }
`;

export default function AcademicSection() {
  const [activeSem, setActiveSem] = useState(0);
  const semRef = useRef(null);

  const handleSemScroll = () => {
    const el = semRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 1;
    const idx = Math.round(el.scrollLeft / (cardWidth + 13));
    setActiveSem(
      Math.min(Math.max(idx, 0), academicJourney.semesters.length - 1),
    );
  };

  const scrollToSem = (idx) => {
    const el = semRef.current;
    if (!el || !el.children[idx]) return;
    el.children[idx].scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveSem(idx);
  };

  return (
    <SectionWrapper id="formacao" $alt $accentColor="rgba(167, 139, 250, 0.35)">
      <SectionInner>
        <Header>
          <ChapterRow>
            <ChapterNum $bg="var(--accent-violet)">03</ChapterNum>
            <ChapterLabel $color="var(--accent-violet)">
              FORMAÇÃO & BASE ACADÊMICA
            </ChapterLabel>
          </ChapterRow>
          <Title>Da teoria na faculdade à produção</Title>
          <Subtitle>{academicJourney.summary}</Subtitle>
        </Header>

        <DegreeBanner>
          <DegreeInfo>
            <IconBox>
              <GraduationCap size={21} />
            </IconBox>
            <div>
              <strong>{academicJourney.course}</strong>
              <span>{academicJourney.institution}</span>
            </div>
          </DegreeInfo>
          <StatusPill>{academicJourney.status}</StatusPill>
        </DegreeBanner>

        <MobileSwipeHint>
          <span>
            {academicJourney.semesters[activeSem]?.period} (
            {activeSem + 1}/{academicJourney.semesters.length})
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            Deslize <ArrowRight size={13} />
          </span>
        </MobileSwipeHint>

        <SemestersGrid ref={semRef} onScroll={handleSemScroll}>
          {academicJourney.semesters.map((sem, idx) => (
            <SemesterCard
              key={sem.period}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
            >
              <div>
                <CardTop>
                  <PeriodBadge>{sem.period}</PeriodBadge>
                  <BookOpen size={16} color="#71717a" />
                </CardTop>
                <CardTitle>{sem.title}</CardTitle>
                <CardDesc>{sem.description}</CardDesc>
              </div>
              <TopicsRow>
                {sem.topics.map((topic) => (
                  <TopicPill key={topic}>{topic}</TopicPill>
                ))}
              </TopicsRow>
            </SemesterCard>
          ))}
        </SemestersGrid>

        <CarouselDots aria-label="Navegação entre semestres">
          {academicJourney.semesters.map((sem, idx) => (
            <DotBtn
              key={sem.period}
              type="button"
              aria-label={`Ir para ${sem.period}`}
              $active={activeSem === idx}
              onClick={() => scrollToSem(idx)}
            />
          ))}
        </CarouselDots>

        <ComplementaryBox>
          <h3>
            <Award size={17} color="#10b981" />
            Certificações & Cursos Complementares
          </h3>
          <CompGrid>
            {academicJourney.complementary.map((item) => (
              <CompItem key={item.title}>
                <Shield
                  size={16}
                  color="#a78bfa"
                  style={{ flexShrink: 0, marginTop: "3px" }}
                />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.provider}</span>
                </div>
              </CompItem>
            ))}
          </CompGrid>
        </ComplementaryBox>
      </SectionInner>
    </SectionWrapper>
  );
}
