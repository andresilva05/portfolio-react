import { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Sparkles,
  CheckCircle2,
  FolderGit2,
  Lock,
} from "lucide-react";
import { projects } from "../data/portfolioData";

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
  max-width: 65ch;
  font-size: 0.98rem;
`;

const FeaturedCard = styled(motion.article)`
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(14, 165, 233, 0.1) 0%,
    rgba(24, 24, 27, 0.85) 55%,
    rgba(16, 185, 129, 0.06) 100%
  );
  border: 1px solid rgba(56, 189, 248, 0.3);
  border-radius: var(--radius-lg);
  padding: 2rem;
  margin-bottom: 2.5rem;
  backdrop-filter: blur(14px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);

  @media (max-width: 680px) {
    padding: 1.4rem;
  }
`;

const FeaturedBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent-cyan);
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.35);
  border-radius: 999px;
  padding: 0.28rem 0.75rem;
  margin-bottom: 1rem;
`;

const FeaturedGrid = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 2rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const FeaturedTitle = styled.h3`
  font-size: clamp(1.4rem, 2.5vw, 1.8rem);
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 0.3rem;
`;

const FeaturedSubtitle = styled.p`
  font-size: 0.96rem;
  color: var(--accent-cyan);
  font-weight: 500;
  margin-bottom: 0.95rem;
`;

const Desc = styled.p`
  font-size: 0.93rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 1.25rem;
`;

const ArchBox = styled.div`
  background: rgba(9, 9, 11, 0.65);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.25rem;

  h4 {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    letter-spacing: 0.06em;
    color: var(--text-muted);
    margin-bottom: 0.85rem;
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }

  li {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    font-size: 0.86rem;
    color: var(--text-secondary);
    line-height: 1.5;
  }
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const FilterBtn = styled.button`
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 500;
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(56, 189, 248, 0.5)" : "var(--border-subtle)"};
  background: ${({ $active }) =>
    $active ? "rgba(56, 189, 248, 0.14)" : "rgba(255, 255, 255, 0.03)"};
  color: ${({ $active }) =>
    $active ? "var(--accent-cyan)" : "var(--text-secondary)"};
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-primary);
    border-color: rgba(56, 189, 248, 0.35);
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled(motion.article)`
  background: var(--surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(12px);
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: var(--border-hover);
    transform: translateY(-3px);
  }
`;

const CardImageWrap = styled.div`
  height: 176px;
  background: rgba(9, 9, 11, 0.7);
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.35s ease;
  }

  ${ProjectCard}:hover & img {
    transform: scale(1.04);
  }
`;

const CardBody = styled.div`
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.75rem;
`;

const CategoryTag = styled.span`
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--accent-cyan);
  letter-spacing: 0.04em;
`;

const CardTitle = styled.h3`
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--text-primary);
`;

const CardDesc = styled.p`
  font-size: 0.87rem;
  color: var(--text-secondary);
  line-height: 1.58;
  flex: 1;
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const TechPill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.24rem 0.55rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
`;

const LinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  font-size: 0.82rem;
  font-weight: 500;
  padding: 0.42rem 0.8rem;
  border-radius: var(--radius-sm);
  color: ${({ $primary }) => ($primary ? "#09090b" : "var(--text-primary)")};
  background: ${({ $primary }) =>
    $primary ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.06)"};
  border: 1px solid
    ${({ $primary }) =>
      $primary ? "transparent" : "var(--border-subtle)"};
  transition: all 0.2s ease;

  &:hover {
    background: ${({ $primary }) =>
      $primary ? "#7dd3fc" : "rgba(56, 189, 248, 0.14)"};
    border-color: ${({ $primary }) =>
      $primary ? "transparent" : "var(--border-hover)"};
  }
`;

const PrivateBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  padding: 0.45rem 0.85rem;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
`;

const categories = [
  "Todos",
  "Full-Stack & SaaS",
  "Java & Backend",
  "Frontend & C",
];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  // Separa o projeto principal em destaque dos demais filtráveis por categoria
  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);
  const filteredProjects =
    selectedCategory === "Todos"
      ? otherProjects
      : otherProjects.filter((p) => p.category === selectedCategory);

  return (
    <Section id="projetos">
      <Header>
        <Eyebrow>{"// PROJETOS SELECIONADOS"}</Eyebrow>
        <Title>Sistemas reais e evolução técnica</Title>
        <Subtitle>
          Destaque para arquiteturas completas com foco em banco de dados,
          automação, integrações e boas práticas de engenharia.
        </Subtitle>
      </Header>

      {featuredProject && (
        <FeaturedCard
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <FeaturedBadge>
            <Sparkles size={13} />
            PROJETO EM DESTAQUE · EM PRODUÇÃO
          </FeaturedBadge>
          <FeaturedGrid>
            <div>
              <FeaturedTitle>{featuredProject.title}</FeaturedTitle>
              <FeaturedSubtitle>{featuredProject.subtitle}</FeaturedSubtitle>
              <Desc>{featuredProject.description}</Desc>
              <TechRow style={{ marginBottom: "1.25rem" }}>
                {featuredProject.techs.map((t) => (
                  <TechPill key={t}>{t}</TechPill>
                ))}
              </TechRow>
              <LinksRow style={{ borderTop: "none", paddingTop: 0 }}>
                {featuredProject.isPrivateRepo && (
                  <PrivateBadge>
                    <Lock size={14} />
                    Repositório Privado · Uso Pessoal em Produção
                  </PrivateBadge>
                )}
                {featuredProject.repoUrls.map((repo) => (
                  <ActionLink
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    $primary
                  >
                    <Github size={15} />
                    Ver {repo.label}
                  </ActionLink>
                ))}
              </LinksRow>
            </div>

            <ArchBox>
              <h4>{"// DESTAQUES DE ARQUITETURA"}</h4>
              <ul>
                {featuredProject.architecturePoints.map((point) => (
                  <li key={point}>
                    <CheckCircle2
                      size={16}
                      color="#10b981"
                      style={{ flexShrink: 0, marginTop: "2px" }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </ArchBox>
          </FeaturedGrid>
        </FeaturedCard>
      )}

      <FilterBar role="tablist" aria-label="Filtrar projetos por categoria">
        {categories.map((cat) => (
          <FilterBtn
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            $active={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </FilterBtn>
        ))}
      </FilterBar>

      <ProjectsGrid>
        {filteredProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
          >
            <CardImageWrap>
              {project.image ? (
                <img src={project.image} alt={`Preview de ${project.title}`} />
              ) : (
                <FolderGit2 size={36} color="#38bdf8" />
              )}
            </CardImageWrap>

            <CardBody>
              <div>
                <CategoryTag>{project.category}</CategoryTag>
                <CardTitle>{project.title}</CardTitle>
              </div>
              <CardDesc>{project.description}</CardDesc>
              <TechRow>
                {project.techs.map((t) => (
                  <TechPill key={t}>{t}</TechPill>
                ))}
              </TechRow>
              <LinksRow>
                {project.isPrivateRepo && (
                  <PrivateBadge>
                    <Lock size={13} />
                    Repositório Privado
                  </PrivateBadge>
                )}
                {project.liveUrl && (
                  <ActionLink
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    $primary
                  >
                    <ExternalLink size={14} />
                    Demo
                  </ActionLink>
                )}
                {project.repoUrls.map((repo) => (
                  <ActionLink
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={14} />
                    {repo.label}
                  </ActionLink>
                ))}
              </LinksRow>
            </CardBody>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </Section>
  );
}
