<div align="center">

# SynoTheo

**Synopsis Theologica**: uma plataforma para criar, organizar e compartilhar esboços de sermões bíblicos.

[![CI](https://github.com/UlissesNunes/synotheo/actions/workflows/ci.yml/badge.svg)](https://github.com/UlissesNunes/synotheo/actions/workflows/ci.yml)

</div>

## Sobre

A página inicial é uma estante em 3D com os 66 livros da Bíblia. Cada volume traz o nome, a
transliteração e o título no idioma original (hebraico ou grego), o número de capítulos, a divisão
e o testamento. Dá para navegar com mouse, rolagem, arrasto, teclado ou pelas abas das divisões
(Lei, Históricos, Poéticos, Profetas, Evangelhos...). Ao abrir um volume, a folha do livro se
desdobra a partir da capa, e cada livro tem a própria página, com endereço que pode ser compartilhado.

O objetivo final é o editor de esboços: texto-base, introdução, desenvolvimento em árvore livre,
aplicação, conclusão, ilustrações e marcações de versículos, com um modo de apresentação que voa
pela estrutura do esboço.

## Status

**Pronto**
- Estante 3D com navegação por mouse, arrasto, rolagem, teclado e abas de divisão
- Folha do livro animada a partir da capa, com histórico do navegador (Voltar fecha a folha)
- 66 páginas de livro geradas estaticamente, com metadados e Open Graph
- Página 404 no estilo da estante
- Testes unitários e de ponta a ponta no CI

**Próximos passos**
- Banco de dados (PostgreSQL + Prisma) e login (Better Auth)
- Editor de esboços em árvore, com destaques e marcações de versículos
- Texto bíblico da Bíblia Livre (BLIVRE, CC BY 4.0), com testes de integridade
- Mapa 3D do esboço e modo de apresentação
- Compartilhamento (privado, por link, público) e exportação em PDF

## Stack

| Camada     | Tecnologia                                                            |
| ---------- | --------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack), React 19                          |
| Linguagem  | TypeScript em modo estrito máximo                                     |
| Estilo     | Tailwind CSS v4                                                       |
| Animação   | Transformações 3D em CSS + Web Animations API, sem biblioteca 3D      |
| Qualidade  | ESLint (typescript-eslint strict), Prettier, Vitest, Playwright       |
| CI         | GitHub Actions                                                        |

## Decisões técnicas

**O motor da estante não é React.** A estante redesenha dezenas de volumes a 60 quadros por
segundo. Em vez de passar isso pelo estado do React (uma renderização por quadro), o `ShelfEngine`
é uma classe TypeScript que escreve direto no DOM. O React monta a estrutura e faz a ponte por um
hook (`useShelfEngine`); o motor cuida do movimento.

**A matemática é pura e testada.** Geometria, navegação circular, revelação da tinta, movimento da
folha e quebra dos títulos ficam em funções puras, sem DOM e sem React, cobertas por testes
unitários. O motor só junta as peças.

**O servidor decide o livro inicial.** Ao voltar de `/livros/jo` para a estante, o endereço
`/?livro=jo` é lido pelo servidor (`searchParams`), e a estante já nasce em Jó, sem pulo na tela.
Ler `window.location` durante a renderização falhava em navegações por `<Link>`, porque o Next só
atualiza a barra de endereço depois de desenhar a página. Um teste de ponta a ponta encontrou esse
bug.

**Tipos que impedem erros.** `BookSlug` é uma união literal gerada a partir dos dados dos 66 livros,
então um slug inexistente não compila. `exactOptionalPropertyTypes` e `noUncheckedIndexedAccess`
estão ligados. Rotas inválidas caem no 404 por `dynamicParams = false`.

**Acessibilidade.** Leitura do livro ativo para leitores de tela (`aria-live`), folha como `<dialog>`
nativo com foco gerenciado, navegação completa por teclado e respeito a
`prefers-reduced-motion`.

## Estrutura

```
apps/web/src/
├── app/                  # Rotas do Next (apenas pontes finas para as features)
│   ├── page.tsx          # Estante
│   ├── livros/[slug]/    # Página de cada livro (66 páginas estáticas)
│   └── not-found.tsx
├── features/
│   └── hero/             # Estante, folha e página do livro
│       ├── engine/       # Motor e funções puras (geometria, navegação, animação)
│       ├── hooks/        # Ponte entre React e motor
│       ├── components/
│       ├── data/
│       └── states/
└── shared/
    ├── bible/            # Os 66 livros, tipos e consultas
    ├── components/
    ├── fonts/
    └── hooks/
```

Regras de fronteira são verificadas pelo ESLint: uma feature só é importada pelo seu `index.ts`,
e `shared` não pode importar `features` nem `app`.

## Rodando localmente

Requisitos: Node.js 22+ e npm.

```bash
git clone https://github.com/UlissesNunes/synotheo.git
cd synotheo
npm install
npm run dev:web
```

Abra <http://localhost:3000>.

## Scripts

| Comando           | O que faz                                                    |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev:web` | Servidor de desenvolvimento                                  |
| `npm run check`   | Tipos, lint, formatação e testes unitários                   |
| `npm run fix`     | Corrige lint e formatação automaticamente                    |
| `npm run e2e`     | Testes de ponta a ponta (desktop e celular) no build real    |

Para o primeiro `npm run e2e`, instale o navegador uma vez, rodando
`npx playwright install chromium` dentro de `apps/web`.

## Autor

**Ulisses Nunes**: desenvolvedor fullstack · [GitHub](https://github.com/UlissesNunes)
