import { useState } from "react";
import styled from "styled-components";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { profile } from "../data/portfolioData";

const Section = styled.footer`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 4.5rem 1.5rem 3rem;

  @media (max-width: 820px) {
    padding: 3.5rem 1.25rem 2.5rem;
  }
`;

const CtaCard = styled.div`
  background: linear-gradient(
    180deg,
    rgba(24, 24, 27, 0.85) 0%,
    rgba(14, 165, 233, 0.08) 100%
  );
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 2.75rem 2rem;
  text-align: center;
  backdrop-filter: blur(12px);
  margin-bottom: 2.5rem;

  @media (max-width: 640px) {
    padding: 2rem 1.25rem;
  }
`;

const Eyebrow = styled.span`
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--accent-cyan);
  margin-bottom: 0.6rem;
`;

const Title = styled.h2`
  font-size: clamp(1.65rem, 3vw, 2.3rem);
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 0.7rem;
  letter-spacing: -0.02em;
`;

const Subtitle = styled.p`
  color: var(--text-secondary);
  max-width: 56ch;
  margin: 0 auto 1.75rem;
  font-size: 0.98rem;
`;

const EmailBar = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.55rem 0.6rem 0.55rem 1.1rem;
  background: rgba(9, 9, 11, 0.8);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  margin-bottom: 1.75rem;
  max-width: 100%;

  span {
    font-family: var(--font-mono);
    font-size: 0.88rem;
    color: var(--text-primary);
    overflow-wrap: anywhere;
  }
`;

const CopyBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  background: ${({ $copied }) =>
    $copied ? "rgba(16, 185, 129, 0.18)" : "rgba(56, 189, 248, 0.15)"};
  color: ${({ $copied }) =>
    $copied ? "var(--accent-emerald)" : "var(--accent-cyan)"};
  border: 1px solid
    ${({ $copied }) =>
      $copied ? "rgba(16, 185, 129, 0.4)" : "rgba(56, 189, 248, 0.35)"};
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background: rgba(56, 189, 248, 0.24);
  }
`;

const LinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
`;

const SocialBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 1.1rem;
  border-radius: var(--radius-sm);
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-subtle);
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--border-hover);
    background: rgba(56, 189, 248, 0.12);
    color: var(--accent-cyan);
  }
`;

const BottomBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-subtle);
  font-size: 0.84rem;
  color: var(--text-muted);

  code {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--text-secondary);
  }
`;

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  // Copia o e-mail para a área de transferência e mostra feedback temporário
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section id="contato">
      <CtaCard>
        <Eyebrow>{"// VAMOS CONVERSAR"}</Eyebrow>
        <Title>Pronto para construir algo sólido?</Title>
        <Subtitle>
          Aberto a conversas sobre oportunidades em engenharia de software
          full-stack, arquitetura de dados, segurança e projetos de alto impacto.
        </Subtitle>

        <div>
          <EmailBar>
            <span>{profile.email}</span>
            <CopyBtn
              type="button"
              $copied={copied}
              onClick={handleCopyEmail}
              aria-label="Copiar endereço de e-mail"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copiado!" : "Copiar"}
            </CopyBtn>
          </EmailBar>
        </div>

        <LinksRow>
          <SocialBtn href={`mailto:${profile.email}`}>
            <Mail size={16} />
            E-mail
          </SocialBtn>
          <SocialBtn
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={16} />
            LinkedIn
          </SocialBtn>
          <SocialBtn
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={16} />
            GitHub
          </SocialBtn>
          <SocialBtn
            href={profile.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} />
            WhatsApp
          </SocialBtn>
          <SocialBtn href={profile.cvUrl} download={profile.cvDownloadName}>
            <Download size={16} />
            Download CV
          </SocialBtn>
        </LinksRow>
      </CtaCard>

      <BottomBar>
        <span>
          © {new Date().getFullYear()} {profile.name}. Todos os direitos
          reservados.
        </span>
        <code>React · Vite · Styled Components · Framer Motion</code>
      </BottomBar>
    </Section>
  );
}
