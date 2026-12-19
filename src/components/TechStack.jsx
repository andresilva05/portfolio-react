import styled from "styled-components";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { stackCategories } from "../data/portfolioData";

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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryCard = styled(motion.div)`
  background: var(--surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  backdrop-filter: blur(12px);
  transition: border-color 0.25s ease;

  &:hover {
    border-color: rgba(56, 189, 248, 0.28);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.1rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--border-subtle);

  h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--text-primary);
  }
`;

const TierBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  color: ${({ $primary }) =>
    $primary ? "var(--accent-cyan)" : "var(--text-secondary)"};
  background: ${({ $primary }) =>
    $primary ? "rgba(56, 189, 248, 0.1)" : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid
    ${({ $primary }) =>
      $primary ? "rgba(56, 189, 248, 0.3)" : "var(--border-subtle)"};
  white-space: nowrap;
`;

const TagsWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const Tag = styled.span`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  padding: 0.36rem 0.7rem;
  border-radius: 7px;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: rgba(56, 189, 248, 0.35);
    background: rgba(56, 189, 248, 0.08);
  }
`;

export default function TechStack() {
  return (
    <Section id="stack">
      <Header>
        <Eyebrow>{"// STACK TECNOLÓGICA"}</Eyebrow>
        <Title>Ferramentas que utilizo em produção</Title>
        <Subtitle>
          Tecnologias organizadas por profundidade de atuação diária — separando
          o core de entrega dos serviços satélites e ferramentas de automação.
        </Subtitle>
      </Header>

      <Grid>
        {stackCategories.map((cat, idx) => (
          <CategoryCard
            key={cat.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
          >
            <CardHeader>
              <h3>
                <Layers size={17} color="#38bdf8" />
                {cat.title}
              </h3>
              <TierBadge $primary={cat.tier === "Principal"}>
                {cat.tier}
              </TierBadge>
            </CardHeader>
            <TagsWrap>
              {cat.items.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </TagsWrap>
          </CategoryCard>
        ))}
      </Grid>
    </Section>
  );
}
