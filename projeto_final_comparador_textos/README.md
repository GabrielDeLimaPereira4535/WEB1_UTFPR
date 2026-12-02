# Comparador de Textos — Projeto Final

## 1. Sobre o projeto

O Comparador de Textos é uma aplicação web desenvolvida como projeto acadêmico da disciplina de Programação Web 1, da Universidade Tecnológica Federal do Paraná (UTFPR).

O objetivo da aplicação é permitir a comparação entre duas versões de um texto, identificando visualmente as palavras adicionadas e removidas.

O projeto final consiste na refatoração do serviço desenvolvido anteriormente em HTML, CSS e JavaScript puro para uma aplicação utilizando React e Vite, mantendo as funcionalidades existentes e melhorando a organização do código.

## 2. Acesso à aplicação

**Projeto publicado no GitHub Pages:**

https://gabrieldelimapereira4535.github.io/WEB1_UTFPR/projeto_final_comparador_textos/dist/

## 3. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- React
- Vite
- Node.js
- npm
- ESLint
- Git e GitHub
- GitHub Pages

## 4. Funcionalidades

- Comparação entre dois textos.
- Identificação de palavras adicionadas e removidas.
- Contagem automática de palavras e caracteres.
- Importação de arquivos TXT de até 1 MB.
- Carregamento de exemplos por meio de arquivos JSON.
- Cópia do resultado para a área de transferência.
- Notificações visuais.
- Histórico das últimas cinco comparações.
- Recuperação e exclusão de comparações.
- Persistência do histórico utilizando localStorage.
- Interface responsiva baseada na estratégia Mobile First.
- Espaço reservado para publicidade.

## 5. Algoritmo de comparação

A aplicação utiliza o algoritmo LCS (Longest Common Subsequence), baseado em programação dinâmica, para identificar as diferenças entre os textos.

As palavras adicionadas são destacadas em verde, enquanto as palavras removidas são destacadas em vermelho.

Para evitar problemas de desempenho, a aplicação limita o produto das quantidades de palavras dos dois textos a 1.000.000.

## 6. Arquitetura da aplicação

O projeto foi organizado seguindo uma arquitetura baseada em componentes, com separação de responsabilidades.

| Diretório | Responsabilidade |
|---|---|
| src/components | Componentes da interface |
| src/hooks | Hooks personalizados e gerenciamento de efeitos |
| src/services | Comunicação com APIs |
| src/utils | Algoritmos e funções auxiliares |
| src/assets | Recursos visuais |
| public | Arquivos públicos e exemplos JSON |
| dist | Versão compilada para produção |

O arquivo App.jsx é responsável pela integração dos componentes e das funcionalidades da aplicação.

## 7. Componentização

A interface foi dividida nos seguintes componentes:

- Header
- Footer
- CampoTexto
- BotoesAcao
- Resultado
- Historico
- Notificacao
- Anuncio
- Instrucoes

O componente CampoTexto é reutilizado para os campos de texto original e modificado.

A comunicação entre os componentes ocorre por meio de props e funções de callback.

## 8. Gerenciamento de estado

O gerenciamento de estado é realizado utilizando o Hook useState do React.

Os estados controlam os textos, resultados, histórico, arquivos importados, carregamento dos exemplos e notificações.

Essa abordagem substitui a manipulação direta do DOM utilizada na versão anterior.

Os contadores de palavras e caracteres são calculados a partir dos estados dos textos.

## 9. Efeitos e ciclo de vida

O Hook useEffect é utilizado para realizar operações relacionadas à persistência de dados e ao controle das notificações.

Foram implementados dois Hooks personalizados:

- useHistorico: gerenciamento e persistência das comparações no localStorage.
- useNotificacao: gerenciamento das notificações e remoção automática após três segundos.

A limpeza dos temporizadores é realizada utilizando clearTimeout.

## 10. Serviços e APIs

As operações assíncronas foram organizadas em serviços independentes:

| Serviço | Responsabilidade |
|---|---|
| exemploService.js | Carregamento de exemplos JSON |
| arquivoService.js | Validação e leitura de arquivos TXT |
| clipboardService.js | Cópia de textos |

A aplicação utiliza as seguintes APIs e recursos:

- Fetch API.
- File API.
- Clipboard API.
- Web Storage API (localStorage).
- Async/await.
- Promise.all.

Também são realizados tratamentos de erros utilizando try/catch.

## 11. Navegação da aplicação

O Comparador de Textos foi desenvolvido como uma aplicação de página única (SPA), utilizando React e Vite.

Todas as funcionalidades estão disponíveis na mesma interface, permitindo que o usuário realize comparações, importe arquivos, consulte o histórico e acesse as instruções sem precisar navegar entre diferentes páginas.

Optou-se por não utilizar o React Router, pois a aplicação não possui múltiplas páginas internas. Essa decisão evita dependências desnecessárias e mantém a arquitetura simples e adequada ao escopo do projeto.

Caso sejam adicionadas novas páginas futuramente, o React Router poderá ser integrado à aplicação.

## 12. Responsividade

A interface foi desenvolvida seguindo a estratégia Mobile First, utilizando CSS, Flexbox e media queries.

A aplicação foi validada nas seguintes larguras:

- Mobile: 375 px.
- Tablet: 768 px.
- Desktop: 1440 px.

## 13. Comparação entre a versão anterior e a versão React

| Característica | JavaScript puro | React |
|---|---|---|
| Interface | HTML estático | Componentes JSX |
| Atualização da interface | Manipulação direta do DOM | Renderização declarativa |
| Estado | Variáveis JavaScript | useState |
| Efeitos | Funções e eventos | useEffect |
| Reutilização | Funções e estruturas HTML | Componentes e props |
| Organização | Arquivos HTML, CSS e JS | Componentes, Hooks, serviços e utilitários |
| Persistência | localStorage | localStorage com Hook personalizado |
| Requisições | Fetch API | Fetch API organizada em serviços |
| Compilação | Não necessária | Vite |
| Manutenção | Mais centralizada | Separação de responsabilidades |

A migração para React proporcionou maior modularidade, reutilização de componentes e organização do código, mantendo as funcionalidades desenvolvidas anteriormente.

## 14. Como executar o projeto

É necessário possuir Node.js e npm instalados.

Clone o repositório:

```bash
git clone https://github.com/GabrielDeLimaPereira4535/WEB1_UTFPR.git
```

Acesse a pasta do projeto:

```bash
cd WEB1_UTFPR/projeto_final_comparador_textos
```

Instale as dependências:

```bash
npm ci
```

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse:

http://localhost:5173/

## 15. Qualidade e compilação

Para executar a análise estática do código:

```bash
npm run lint
```

Para gerar a versão de produção:

```bash
npm run build
```

Para testar a versão compilada:

```bash
npm run preview
```

A versão compilada é disponibilizada na pasta dist.

O projeto utiliza caminhos relativos na configuração do Vite para permitir a publicação em uma subpasta do GitHub Pages.

## 16. Estratégia opcional de monetização

A aplicação possui um espaço reservado para publicidade no formato 300 × 250 pixels.

Como estratégia futura de monetização, poderá ser realizada a integração com plataformas de publicidade digital, como o Google AdSense.

A monetização poderá ocorrer por meio de impressões e cliques em anúncios, dependendo das condições da plataforma utilizada.

A publicidade deverá ser posicionada de maneira não intrusiva, preservando a experiência do usuário e a responsividade da aplicação.

Atualmente, o espaço publicitário é apenas demonstrativo, não possui anúncios reais e não gera receita.

## 17. Validação do projeto

Foram realizados testes manuais das seguintes funcionalidades:

- Comparação de textos.
- Contagem de palavras e caracteres.
- Importação de arquivos.
- Carregamento de exemplos JSON.
- Cópia do resultado.
- Notificações.
- Histórico e persistência de dados.
- Responsividade.
- Análise estática com ESLint.
- Compilação e execução da versão de produção.

## 18. Autor

**Gabriel de Lima Pereira**

Acadêmico de Engenharia de Software.

Universidade Tecnológica Federal do Paraná — UTFPR.

Projeto desenvolvido para a disciplina de Programação Web 1.

2026.