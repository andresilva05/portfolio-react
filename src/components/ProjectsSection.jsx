import { useRef, useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Sparkles,
  CheckCircle2,
  FolderGit2,
  Lock,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { projects } from "../data/portfolioData";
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
  max-width: 65ch;
  font-size: 0.96rem;

  @media (max-width: 820px) {
    font-size: 0.88rem;
  }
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
  margin-bottom: 2.25rem;
  backdrop-filter: blur(14px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);

  @media (max-width: 820px) {
    padding: 1.25rem;
    border-radius: var(--radius-md);
    margin-bottom: 1.75rem;
  }
`;

const FeaturedBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent-cyan);
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.35);
  border-radius: 999px;
  padding: 0.25rem 0.72rem;
  margin-bottom: 0.9rem;
`;

const FeaturedGrid = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 2rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 1.1rem;
  }
`;

const FeaturedTitle = styled.h3`
  font-size: clamp(1.3rem, 2.5vw, 1.8rem);
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
`;

const FeaturedSubtitle = styled.p`
  font-size: 0.94rem;
  color: var(--accent-cyan);
  font-weight: 500;
  margin-bottom: 0.85rem;

  @media (max-width: 820px) {
    font-size: 0.86rem;
  }
`;

const Desc = styled.p`
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.62;
  margin-bottom: 1.15rem;

  @media (max-width: 820px) {
    font-size: 0.85rem;
    line-height: 1.54;
    margin-bottom: 0.95rem;
  }
`;

const ArchToggleBtn = styled.button`
  display: none;

  @media (max-width: 900px) {
    display: inline-flex;
    align-items: center;
    gap: 0.38rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--accent-cyan);
    background: rgba(56, 189, 248, 0.08);
    border: 1px solid rgba(56, 189, 248, 0.25);
    padding: 0.35rem 0.7rem;
    border-radius: 7px;

    svg {
      transform: ${({ $open }) => ($open ? "rotate(180deg)" : "rotate(0deg)")};
      transition: transform 0.2s ease;
    }
  }
`;

const ArchBox = styled.div`
  background: rgba(9, 9, 11, 0.65);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.25rem;

  h4 {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    color: var(--text-muted);
    margin-bottom: 0.8rem;
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  li {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: var(--text-secondary);
    line-height: 1.48;
  }

  @media (max-width: 900px) {
    display: ${({ $mobileOpen }) => ($mobileOpen ? "block" : "none")};
    padding: 1rem;
  }
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.25rem;

  @media (max-width: 820px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 0.25rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const FilterBtn = styled.button`
  flex-shrink: 0;
  padding: 0.44rem 0.92rem;
  border-radius: 999px;
  font-size: 0.82rem;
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

// No PC mantém grade de 3 colunas; no celular vira carrossel horizontal deslizável
const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;

  @media (max-width: 1020px) and (min-width: 821px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 820px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 0.85rem;
    margin: 0 -1.15rem;
    padding: 0 1.15rem 0.4rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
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

  @media (max-width: 820px) {
    flex: 0 0 85%;
    scroll-snap-align: center;
    border-radius: var(--radius-md);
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

  @media (max-width: 820px) {
    height: 150px;
  }
`;

const CardBody = styled.div`
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.7rem;

  @media (max-width: 820px) {
    padding: 1.05rem;
    gap: 0.6rem;
  }
`;

const CategoryTag = styled.span`
  font-family: var(--font-mono);
  font-size: 0.69rem;
  color: var(--accent-cyan);
  letter-spacing: 0.04em;
`;

const CardTitle = styled.h3`
  font-size: 1.06rem;
  font-weight: 700;
  color: var(--text-primary);

  @media (max-width: 820px) {
    font-size: 0.99rem;
  }
`;

// Limita linhas no mobile para manter altura uniforme entre os slides do carrossel
const CardDesc = styled.p`
  font-size: 0.87rem;
  color: var(--text-secondary);
  line-height: 1.56;
  flex: 1;

  @media (max-width: 820px) {
    font-size: 0.83rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.38rem;
`;

const TechPill = styled.span`
  font-family: var(--font-mono);
  font-size: 0.71rem;
  padding: 0.22rem 0.52rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
`;

const LinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0.4rem 0.78rem;
  border-radius: var(--radius-sm);
  color: ${({ $primary }) => ($primary ? "#09090b" : "var(--text-primary)")};
  background: ${({ $primary }) =>
    $primary ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.06)"};
  border: 1px solid
    ${({ $primary }) => ($primary ? "transparent" : "var(--border-subtle)")};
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
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  padding: 0.4rem 0.78rem;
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
  const [archOpen, setArchOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const gridRef = useRef(null);

  // Separa o projeto principal em destaque dos demais filtráveis por categoria
  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);
  const filteredProjects =
    selectedCategory === "Todos"
      ? otherProjects
      : otherProjects.filter((p) => p.category === selectedCategory);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setActiveSlide(0);
    if (gridRef.current) {
      gridRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const el = gridRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 1;
    const idx = Math.round(el.scrollLeft / (cardWidth + 13));
    setActiveSlide(Math.min(Math.max(idx, 0), filteredProjects.length - 1));
  };

  const scrollToProject = (idx) => {
    const el = gridRef.current;
    if (!el || !el.children[idx]) return;
    el.children[idx].scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveSlide(idx);
  };

  return (
    <SectionWrapper id="projetos" $alt $accentColor="rgba(56, 189, 248, 0.4)">
      <SectionInner>
        <Header>
          <ChapterRow>
            <ChapterNum>05</ChapterNum>
            <ChapterLabel>PROJETOS SELECIONADOS</ChapterLabel>
          </ChapterRow>
          <Title>Sistemas reais e evolução técnica</Title>
          <Subtitle>
            Arquiteturas completas com foco em banco de dados, automação,
            integrações e boas práticas de código.
          </Subtitle>
        </Header>

        {featuredProject && (
          <FeaturedCard
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42 }}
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
                <TechRow style={{ marginBottom: "1.1rem" }}>
                  {featuredProject.techs.map((t) => (
                    <TechPill key={t}>{t}</TechPill>
                  ))}
                </TechRow>
                <LinksRow style={{ borderTop: "none", paddingTop: 0 }}>
                  {featuredProject.isPrivateRepo && (
                    <PrivateBadge>
                      <Lock size={13} />
                      Repositório Privado · Em Produção
                    </PrivateBadge>
                  )}
                  <ArchToggleBtn
                    type="button"
                    $open={archOpen}
                    onClick={() => setArchOpen((prev) => !prev)}
                  >
                    {archOpen ? "Ocultar arquitetura" : "Ver arquitetura"}
                    <ChevronDown size={14} />
                  </ArchToggleBtn>
                </LinksRow>
              </div>

              <ArchBox $mobileOpen={archOpen}>
                <h4>{"// DESTAQUES DE ARQUITETURA"}</h4>
                <ul>
                  {featuredProject.architecturePoints.map((point) => (
                    <li key={point}>
                      <CheckCircle2
                        size={15}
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
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </FilterBtn>
          ))}
        </FilterBar>

        <MobileSwipeHint>
          <span>
            Projeto {Math.min(activeSlide + 1, filteredProjects.length)} de{" "}
            {filteredProjects.length}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            Deslize <ArrowRight size={13} />
          </span>
        </MobileSwipeHint>

        <ProjectsGrid ref={gridRef} onScroll={handleScroll}>
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.32, delay: idx * 0.04 }}
            >
              <CardImageWrap>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`Preview de ${project.title}`}
                    loading="lazy"
                  />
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

        <CarouselDots aria-label="Navegação entre projetos">
          {filteredProjects.map((proj, idx) => (
            <DotBtn
              key={proj.id}
              type="button"
              aria-label={`Ir para ${proj.title}`}
              $active={activeSlide === idx}
              onClick={() => scrollToProject(idx)}
            />
          ))}
        </CarouselDots>
      </SectionInner>
    </SectionWrapper>
  );
}
