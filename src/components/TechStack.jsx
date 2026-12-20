import { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { stackCategories } from "../data/portfolioData";
import {
  SectionWrapper,
  SectionInner,
  ChapterRow,
  ChapterNum,
  ChapterLabel,
} from "./SectionLayout";

const Header = styled.div`
  margin-bottom: 2rem;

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
  max-width: 65ch;
  font-size: 0.96rem;

  @media (max-width: 820px) {
    font-size: 0.88rem;
  }
`;

// Abas exibidas exclusivamente no mobile para enxugar 4 blocos grandes em 1 painel ativo
const MobileTabs = styled.div`
  display: none;

  @media (max-width: 820px) {
    display: flex;
    overflow-x: auto;
    gap: 0.45rem;
    margin-bottom: 1rem;
    padding-bottom: 0.25rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const TabBtn = styled.button`
  flex-shrink: 0;
  padding: 0.48rem 0.9rem;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 500;
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(245, 158, 11, 0.5)" : "var(--border-subtle)"};
  background: ${({ $active }) =>
    $active ? "rgba(245, 158, 11, 0.14)" : "rgba(255, 255, 255, 0.03)"};
  color: ${({ $active }) =>
    $active ? "var(--accent-amber)" : "var(--text-secondary)"};
  transition: all 0.2s ease;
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
    border-color: rgba(245, 158, 11, 0.3);
  }

  @media (max-width: 820px) {
    display: ${({ $mobileActive }) => ($mobileActive ? "block" : "none")};
    padding: 1.2rem;
    border-radius: var(--radius-md);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.05rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid var(--border-subtle);

  h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.03rem;
    font-weight: 600;
    color: var(--text-primary);

    @media (max-width: 820px) {
      font-size: 0.95rem;
    }
  }
`;

const TierBadge = styled.span`
  font-family: var(--font-mono);
  font-size: 0.69rem;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  color: ${({ $primary }) =>
    $primary ? "var(--accent-amber)" : "var(--text-secondary)"};
  background: ${({ $primary }) =>
    $primary ? "rgba(245, 158, 11, 0.12)" : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid
    ${({ $primary }) =>
      $primary ? "rgba(245, 158, 11, 0.32)" : "var(--border-subtle)"};
  white-space: nowrap;
`;

const TagsWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.48rem;
`;

const Tag = styled.span`
  font-family: var(--font-mono);
  font-size: 0.76rem;
  padding: 0.34rem 0.68rem;
  border-radius: 7px;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: rgba(245, 158, 11, 0.35);
    background: rgba(245, 158, 11, 0.08);
  }
`;

const shortTabNames = ["Frontend", "Backend & Java", "Infra & CI/CD", "Testes & IA"];

export default function TechStack() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SectionWrapper id="stack" $accentColor="rgba(245, 158, 11, 0.35)">
      <SectionInner>
        <Header>
          <ChapterRow>
            <ChapterNum $bg="var(--accent-amber)">04</ChapterNum>
            <ChapterLabel $color="var(--accent-amber)">
              STACK TECNOLÓGICA
            </ChapterLabel>
          </ChapterRow>
          <Title>Ferramentas que utilizo na prática</Title>
          <Subtitle>
            Organizadas por camada de atuação — do frontend e banco relacional à
            operação de CI/CD, Java e testes automatizados.
          </Subtitle>
        </Header>

        <MobileTabs role="tablist" aria-label="Categorias da stack">
          {stackCategories.map((cat, idx) => (
            <TabBtn
              key={cat.title}
              type="button"
              role="tab"
              aria-selected={activeTab === idx}
              $active={activeTab === idx}
              onClick={() => setActiveTab(idx)}
            >
              {shortTabNames[idx] || cat.title}
            </TabBtn>
          ))}
        </MobileTabs>

        <Grid>
          {stackCategories.map((cat, idx) => (
            <CategoryCard
              key={cat.title}
              $mobileActive={activeTab === idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <CardHeader>
                <h3>
                  <Layers size={17} color="#f59e0b" />
                  {cat.title}
                </h3>
                <TierBadge $primary={cat.tier.includes("Principal")}>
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
      </SectionInner>
    </SectionWrapper>
  );
}
