# Portfólio — André Silva

Portfólio pessoal desenvolvido em **React + Vite**, reunindo minha trajetória profissional, base acadêmica em **Sistemas para Internet (IFSP — Araraquara)**, stack tecnológica e projetos práticos.

## Tecnologias utilizadas

- **React 18** + **Vite 6**
- **Styled Components** (estilização modular e tokens CSS globais)
- **Framer Motion** (transições suaves de entrada)
- **Lucide React** (ícones)
- **ESLint** (padronização e qualidade de código)

## Estrutura de pastas

```text
src/
 ├── assets/        # Imagens de perfil e capas dos projetos
 ├── components/    # Seções modulares da página (Hero, Experiência, Formação, Projetos, etc.)
 ├── data/          # Dados centralizados do portfólio (portfolioData.js)
 ├── App.jsx        # Composição principal das seções
 ├── globalStyles.js# Variáveis de tema (CSS custom properties) e reset global
 └── main.jsx       # Ponto de entrada da aplicação
```

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Subir servidor de desenvolvimento
npm run dev

# Validar lint e gerar build de produção
npm run lint
npm run build
```
