import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Terminal,
} from "lucide-react";
import { profile } from "../data/portfolioData";
import meImg from "../assets/MeImg.jpg";

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.9); }
`;

const Section = styled.section`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 8.5rem 1.5rem 4.5rem;

  @media (max-width: 820px) {
    padding: 6.5rem 1.25rem 3.5rem;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-emerald);
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.28);
  margin-bottom: 1.5rem;
`;

const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-emerald);
  box-shadow: 0 0 10px var(--accent-emerald);
  animation: ${pulse} 2.2s ease-in-out infinite;
`;

const NameEyebrow = styled.p`
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--accent-cyan);
  margin-bottom: 0.5rem;
`;

const Heading = styled.h1`
  font-size: clamp(2.1rem, 4.4vw, 3.35rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin-bottom: 1.15rem;

  span {
    background: linear-gradient(90deg, #fafafa 0%, #38bdf8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const Lead = styled.p`
  font-size: 1.08rem;
  color: var(--text-secondary);
  max-width: 58ch;
  margin-bottom: 2rem;
`;

const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 2rem;
`;

const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.8rem 1.35rem;
  border-radius: var(--radius-sm);
  background: var(--accent-cyan);
  color: #09090b;
  font-weight: 600;
  font-size: 0.95rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

  &:hover {
    background: #7dd3fc;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(56, 189, 248, 0.25);
  }
`;

const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.8rem 1.35rem;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--border-hover);
    background: rgba(255, 255, 255, 0.09);
  }
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
`;

const SocialIcon = styled.a`
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    color: var(--accent-cyan);
    border-color: var(--border-hover);
    transform: translateY(-2px);
  }
`;

const RightCard = styled(motion.div)`
  background: var(--surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(16px);
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
`;

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1.35rem;
  padding: 1.4rem;
  border-bottom: 1px solid var(--border-subtle);
  background: linear-gradient(
    135deg,
    rgba(56, 189, 248, 0.08) 0%,
    rgba(255, 255, 255, 0.02) 100%
  );

  @media (max-width: 480px) {
    flex-direction: column;
    text-align: center;
  }
`;

const AvatarFrame = styled.div`
  position: relative;
  width: 148px;
  height: 176px;
  border-radius: 16px;
  padding: 3px;
  background: linear-gradient(
    145deg,
    rgba(56, 189, 248, 0.65),
    rgba(16, 185, 129, 0.35),
    rgba(255, 255, 255, 0.08)
  );
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
  flex-shrink: 0;
`;

const Avatar = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 13px;
  object-fit: cover;
  object-position: center 38%;
  display: block;
  filter: contrast(1.04) brightness(0.97);
`;

const ProfileMeta = styled.div`
  strong {
    display: block;
    font-size: 1.22rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.25rem;
  }

  span {
    display: block;
    font-size: 0.88rem;
    color: var(--text-secondary);
    line-height: 1.45;
  }

  small {
    display: inline-block;
    margin-top: 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--accent-cyan);
    background: rgba(56, 189, 248, 0.1);
    border: 1px solid rgba(56, 189, 248, 0.25);
    padding: 0.22rem 0.6rem;
    border-radius: 999px;
  }
`;

const TerminalBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 1.25rem;
  background: rgba(0, 0, 0, 0.35);
  border-bottom: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
`;

const Dots = styled.div`
  display: flex;
  gap: 6px;

  span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }
  span:nth-child(1) {
    background: #ef4444;
  }
  span:nth-child(2) {
    background: #f59e0b;
  }
  span:nth-child(3) {
    background: #10b981;
  }
`;

const MobileCodeToggle = styled.button`
  display: none;

  @media (max-width: 820px) {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-family: var(--font-mono);
    font-size: 0.73rem;
    color: var(--accent-cyan);

    svg {
      transform: ${({ $open }) => ($open ? "rotate(180deg)" : "rotate(0deg)")};
      transition: transform 0.2s ease;
    }
  }
`;

const DesktopFileLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;

  @media (max-width: 820px) {
    display: none;
  }
`;

const CodeBody = styled.pre`
  padding: 1.25rem 1.4rem 1.4rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  line-height: 1.7;
  color: var(--text-secondary);
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-word;

  @media (max-width: 820px) {
    display: ${({ $mobileOpen }) => ($mobileOpen ? "block" : "none")};
    font-size: 0.75rem;
    padding: 1rem 1.15rem 1.15rem;
  }

  .kw {
    color: #c084fc;
  }
  .var {
    color: #38bdf8;
  }
  .key {
    color: #93c5fd;
  }
  .val {
    color: #6ee7b7;
  }
  .pun {
    color: #71717a;
  }
`;

export default function Hero() {
  const [codeOpen, setCodeOpen] = useState(false);

  return (
    <Section id="top">
      <Grid>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatusBadge>
            <Dot />
            {profile.badge}
          </StatusBadge>
          <NameEyebrow>
            {profile.name} · {profile.role}
          </NameEyebrow>
          <Heading>
            Código limpo, <span>boas práticas</span> e sistemas preparados para produção.
          </Heading>
          <Lead>{profile.subheadline}</Lead>

          <CtaRow>
            <PrimaryBtn href="#projetos">
              Explorar Projetos
              <ArrowDownRight size={17} />
            </PrimaryBtn>
            <SecondaryBtn
              href={profile.cvUrl}
              download={profile.cvDownloadName}
            >
              <Download size={16} />
              Download CV
            </SecondaryBtn>
          </CtaRow>

          <SocialRow aria-label="Redes sociais">
            <SocialIcon
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </SocialIcon>
            <SocialIcon
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </SocialIcon>
            <SocialIcon
              href={`mailto:${profile.email}`}
              aria-label="Enviar e-mail"
            >
              <Mail size={18} />
            </SocialIcon>
            <SocialIcon
              href={profile.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </SocialIcon>
          </SocialRow>
        </motion.div>

        <RightCard
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <ProfileHeader>
            <AvatarFrame>
              <Avatar
                src={meImg}
                alt="Foto de perfil de André Silva"
                loading="eager"
                decoding="async"
              />
            </AvatarFrame>
            <ProfileMeta>
              <strong>{profile.name}</strong>
              <span>{profile.role}</span>
              <small>Araraquara, SP · Brasil</small>
            </ProfileMeta>
          </ProfileHeader>
          <TerminalBar>
            <Dots>
              <span />
              <span />
              <span />
            </Dots>
            <DesktopFileLabel>
              <Terminal size={13} />
              profile.ts
            </DesktopFileLabel>
            <MobileCodeToggle
              type="button"
              $open={codeOpen}
              onClick={() => setCodeOpen((prev) => !prev)}
            >
              <Terminal size={13} />
              {codeOpen ? "Ocultar profile.ts" : "Ver profile.ts"}
              <ChevronDown size={14} />
            </MobileCodeToggle>
          </TerminalBar>
          <CodeBody $mobileOpen={codeOpen}>
            <span className="kw">export const </span>
            <span className="var">engineer</span>
            <span className="pun"> = {"{\n"}</span>
            {profile.terminalHighlights.map((item) => (
              <span key={item.key}>
                {"  "}
                <span className="key">{item.key}</span>
                <span className="pun">: </span>
                <span className="val">{item.value}</span>
                <span className="pun">{",\n"}</span>
              </span>
            ))}
            <span className="pun">{"};"}</span>
          </CodeBody>
        </RightCard>
      </Grid>
    </Section>
  );
}
