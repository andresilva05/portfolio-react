import styled from "styled-components";

// Faixa externa full-width para marcar claramente a transição entre seções
export const SectionWrapper = styled.section`
  position: relative;
  width: 100%;
  background: ${({ $alt }) =>
    $alt
      ? "linear-gradient(180deg, rgba(255, 255, 255, 0.022) 0%, rgba(14, 165, 233, 0.025) 50%, rgba(255, 255, 255, 0.012) 100%)"
      : "transparent"};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 5%;
    right: 5%;
    height: 1px;
    background: ${({ $accentColor }) =>
      `linear-gradient(90deg, transparent 0%, ${
        $accentColor || "rgba(56, 189, 248, 0.32)"
      } 50%, transparent 100%)`};
  }
`;

export const SectionInner = styled.div`
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 4.5rem 1.5rem;

  @media (max-width: 820px) {
    padding: 3.1rem 1.15rem;
  }
`;

export const ChapterRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 0.65rem;
`;

export const ChapterNum = styled.span`
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: #09090b;
  background: ${({ $bg }) => $bg || "var(--accent-cyan)"};
  padding: 0.14rem 0.48rem;
  border-radius: 5px;
  letter-spacing: 0.04em;
`;

export const ChapterLabel = styled.span`
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  color: ${({ $color }) => $color || "var(--accent-cyan)"};
`;

// Indicador discreto exibido apenas no mobile para sinalizar listas deslizáveis
export const MobileSwipeHint = styled.div`
  display: none;

  @media (max-width: 820px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
    margin-bottom: 0.75rem;
  }
`;

export const CarouselDots = styled.div`
  display: none;

  @media (max-width: 820px) {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    margin-top: 1rem;
  }
`;

export const DotBtn = styled.button`
  height: 7px;
  width: ${({ $active }) => ($active ? "22px" : "7px")};
  border-radius: 999px;
  background: ${({ $active }) =>
    $active ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.18)"};
  transition: all 0.25s ease;
`;
