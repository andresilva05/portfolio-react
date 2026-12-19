import { useState, useEffect } from "react";
import styled from "styled-components";
import { Menu, X, Download } from "lucide-react";
import { profile } from "../data/portfolioData";

const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: all 0.25s ease;
  background: ${({ $scrolled }) =>
    $scrolled ? "rgba(9, 9, 11, 0.82)" : "rgba(9, 9, 11, 0.35)"};
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid
    ${({ $scrolled }) =>
      $scrolled ? "rgba(255, 255, 255, 0.08)" : "transparent"};
`;

const NavInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0.9rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const Brand = styled.a`
  font-family: var(--font-mono);
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;

  span {
    color: var(--accent-cyan);
  }
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.75rem;

  @media (max-width: 820px) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s ease;

  &:hover {
    color: var(--text-primary);
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const CvButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.95rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(56, 189, 248, 0.12);
    border-color: var(--border-hover);
    color: var(--accent-cyan);
  }

  @media (max-width: 820px) {
    display: none;
  }
`;

const MobileToggle = styled.button`
  display: none;
  color: var(--text-primary);
  padding: 0.4rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);

  @media (max-width: 820px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileDrawer = styled.div`
  display: none;

  @media (max-width: 820px) {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.75rem 1.5rem 1.25rem;
    background: rgba(9, 9, 11, 0.96);
    border-bottom: 1px solid var(--border-subtle);
  }
`;

const MobileLink = styled.a`
  padding: 0.7rem 0.5rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  &:hover {
    color: var(--text-primary);
  }
`;

const MobileCv = styled.a`
  margin-top: 0.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: #09090b;
  background: var(--accent-cyan);
  border-radius: var(--radius-sm);
`;

const links = [
  { label: "Experiência", href: "#experiencia" },
  { label: "Engenharia", href: "#engenharia" },
  { label: "Formação", href: "#formacao" },
  { label: "Stack", href: "#stack" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Ativa borda e fundo mais opaco no cabeçalho ao rolar a página
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Header $scrolled={scrolled}>
      <NavInner>
        <Brand href="#top" aria-label="Início - André Silva">
          <span>&lt;</span>andre.silva<span> /&gt;</span>
        </Brand>

        <NavLinks aria-label="Navegação principal">
          {links.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </NavLinks>

        <Actions>
          <CvButton href={profile.cvUrl} download={profile.cvDownloadName}>
            <Download size={15} />
            CV
          </CvButton>
          <MobileToggle
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </MobileToggle>
        </Actions>
      </NavInner>

      {menuOpen && (
        <MobileDrawer>
          {links.map((link) => (
            <MobileLink
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </MobileLink>
          ))}
          <MobileCv
            href={profile.cvUrl}
            download={profile.cvDownloadName}
            onClick={() => setMenuOpen(false)}
          >
            <Download size={16} />
            Download CV
          </MobileCv>
        </MobileDrawer>
      )}
    </Header>
  );
}
