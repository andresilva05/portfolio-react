import styled from "styled-components";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award, Shield } from "lucide-react";
import { academicJourney } from "../data/portfolioData";

const Section = styled.section`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 4.5rem 1.5rem;

  @media (max-width: 820px) {
    padding: 3.5rem 1.25rem;
  }
`;

const Header = styled.div`
  margin-bottom: 2rem;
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
  max-width: 66ch;
  font-size: 0.98rem;
`;

const DegreeBanner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.35rem 1.6rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(
    135deg,
    rgba(56, 189, 248, 0.09) 0%,
    rgba(24, 24, 27, 0.78) 65%
  );
  border: 1px solid rgba(56, 189, 248, 0.25);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(12px);
`;

const DegreeInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.95rem;

  strong {
    display: block;
    font-size: 1.08rem;
    color: var(--text-primary);
  }

  span {
    display: block;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
`;

const IconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 11px;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.32);
  color: var(--accent-cyan);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const StatusPill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--accent-emerald);
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 999px;
  padding: 0.32rem 0.85rem;
  white-space: nowrap;
`;

const SemestersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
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
  gap: 1.1rem;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(56, 189, 248, 0.3);
    transform: translateY(-2px);
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.65rem;
`;

const PeriodBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--accent-cyan);
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.28);
  border-radius: 6px;
  padding: 0.22rem 0.58rem;
`;

const CardTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.45rem;
`;

const CardDesc = styled.p`
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
`;

const TopicsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const TopicPill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.74rem;
  padding: 0.26rem 0.6rem;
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
  padding: 1.4rem 1.5rem;

  h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.98rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 1rem;
  }
`;

const CompGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.9rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const CompItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.85rem 1rem;
  background: rgba(9, 9, 11, 0.55);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);

  strong {
    display: block;
    font-size: 0.86rem;
    color: var(--text-primary);
    line-height: 1.4;
    margin-bottom: 0.2rem;
  }

  span {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
  }
`;

export default function AcademicSection() {
  return (
    <Section id="formacao">
      <Header>
        <Eyebrow>{"// FORMAÇÃO & BASE ACADÊMICA"}</Eyebrow>
        <Title>Da teoria na faculdade às boas práticas em produção</Title>
        <Subtitle>{academicJourney.summary}</Subtitle>
      </Header>

      <DegreeBanner>
        <DegreeInfo>
          <IconBox>
            <GraduationCap size={22} />
          </IconBox>
          <div>
            <strong>{academicJourney.course}</strong>
            <span>{academicJourney.institution}</span>
          </div>
        </DegreeInfo>
        <StatusPill>{academicJourney.status}</StatusPill>
      </DegreeBanner>

      <SemestersGrid>
        {academicJourney.semesters.map((sem, idx) => (
          <SemesterCard
            key={sem.period}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <div>
              <CardTop>
                <PeriodBadge>{sem.period}</PeriodBadge>
                <BookOpen size={17} color="#71717a" />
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

      <ComplementaryBox>
        <h3>
          <Award size={17} color="#10b981" />
          Estudos Complementares & Certificações
        </h3>
        <CompGrid>
          {academicJourney.complementary.map((item) => (
            <CompItem key={item.title}>
              <Shield
                size={16}
                color="#38bdf8"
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
    </Section>
  );
}
