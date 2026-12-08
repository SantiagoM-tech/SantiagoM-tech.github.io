# Santiago Martins | Portfólio

Portfólio pessoal de Santiago Martins, estudante de Técnico de Gestão de Equipamentos Informáticos (TGEI) na Escola Técnica e Profissional do Ribatejo.

**Site:** https://santiagom-tech.github.io/

## Funcionalidades

- Português (PT-PT) e inglês, sem recarregar a página
- Design escuro e responsivo
- Navegação por teclado e respeito pela preferência de movimento reduzido
- SEO básico (meta descrição, Open Graph e dados estruturados)
- HTML, CSS e JavaScript puros, sem dependências nem compilação (tipos de letra IBM Plex carregados do Google Fonts)

## Estrutura

```
├── index.html          Estrutura da página
├── .nojekyll           Publica os ficheiros tal como estão
├── README.md
├── css/
│   └── style.css       Aspeto visual
├── js/
│   ├── config.js       Contactos, competências e projetos
│   ├── i18n.js         Textos em PT e EN
│   └── main.js         Língua, menu, animações
└── assets/
    ├── favicon.svg
    └── projects/       Imagens dos projetos
        ├── portugol.svg
        └── virtual-machines.svg
```

## Executar localmente

Abre o `index.html` no browser. Não é preciso instalar nada.

Para simular um servidor (opcional, requer Python), na pasta do projeto:

```bash
python -m http.server 8000
```

Depois abre `http://localhost:8000`. No Linux ou macOS o comando pode ser `python3`.

## Publicar no GitHub Pages

1. No GitHub, cria um repositório **público** chamado `SantiagoM-tech.github.io`.
2. Na pasta do projeto, executa:

```bash
git init
git add .
git commit -m "Primeira versão do portfólio"
git branch -M main
git remote add origin https://github.com/SantiagoM-tech/SantiagoM-tech.github.io.git
git push -u origin main
```

3. No repositório, vai a **Settings → Pages**.
4. Em **Source**, escolhe **Deploy from a branch**, depois `main` e `/ (root)`, e guarda.
5. Aguarda alguns minutos e abre https://santiagom-tech.github.io/

Se usares outro nome de repositório (por exemplo `portfolio`), o endereço passa a ser `https://santiagom-tech.github.io/portfolio/`. Nesse caso, atualiza os endereços `canonical`, `og:url` e `url` no `index.html`.

Para publicar alterações:

```bash
git add .
git commit -m "Descreve o que mudaste"
git push
```

## Personalizar

| O que mudar | Onde |
|---|---|
| Email e LinkedIn | `CONTACTS` em `js/config.js` (vazio = escondido) |
| Projetos, estado e link do repositório | `PROJECTS` em `js/config.js` |
| Competências técnicas e ferramentas | `SKILLS` em `js/config.js` |
| Competências pessoais | `SOFT_SKILLS` em `js/config.js` |
| Textos da página | `js/i18n.js` **e** o texto correspondente em `index.html` |
| Cores | variáveis no topo de `css/style.css` |

Para usar uma captura de ecrã real, coloca-a em `assets/projects/` (formato 16:9) e atualiza o campo `image`. O GitHub Pages distingue maiúsculas de minúsculas nos nomes dos ficheiros.
