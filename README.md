# Pousada Villa Imperial

> *"Uma experiência imperial nas montanhas."*

Site institucional demonstrativo desenvolvido para a **Pousada Villa Imperial**, uma hospedagem boutique fictícia localizada em **Campos do Jordão — SP, Brasil**.

Este projeto integra o portfólio comercial da agência **Atomic Tech**, demonstrando qualidade visual, arquitetura organizada, acessibilidade, SEO e desempenho utilizando exclusivamente tecnologias web nativas (sem frameworks).

🔗 **Demonstração ao vivo:** [https://standeaddev.github.io/villa-imperial/](https://standeaddev.github.io/Villa-imperial/)

---

## Sobre o Projeto

- **Direção Artística:** Imperial Clássico
- **Paleta de Cores:**
  - Verde profundo: `#173B30`
  - Dourado: `#C5A46D`
  - Creme: `#F3EBDD`
  - Branco: `#FFFFFF`
- **Tipografia:** `Cormorant Garamond` (títulos e monograma) + `Montserrat` (corpo e interface)
- **Tecnologias:** HTML5 semântico, CSS3 (Mobile-First e CSS Variables) e JavaScript puro (Vanilla JS)

> **Aviso de Demonstração:** Todos os textos institucionais, história, endereço, telefone, e-mail, horários e links de WhatsApp são fictícios e servem exclusivamente para fins demonstrativos. O site não processa reservas reais e não exibe valores ou disponibilidade real.

---

## Estrutura de Arquivos

```text
villa-imperial/
├── index.html                  # Página 1 — Início
├── pages/
│   ├── pousada.html            # Página 2 — A Pousada
│   ├── acomodacoes.html        # Página 3 — Acomodações
│   ├── experiencias.html       # Página 4 — Experiências
│   └── contato.html            # Página 5 — Contato e Reservas
├── css/
│   └── style.css               # Design System, layout responsivo e animações
├── js/
│   ├── main.js                 # Menu mobile, Lightbox, validação, scroll reveal, back-to-top
│   └── i18n.js                 # Dicionário bilíngue (PT-BR / EN-US)
├── assets/
│   ├── images/                 # Imagens locais (quando substituídas)
│   ├── icons/                  # Ícones SVG
│   └── fonts/                  # Fontes locais (opcional)
├── .nojekyll                   # Desativa o processamento Jekyll no GitHub Pages
├── robots.txt                  # Diretrizes para motores de busca
├── sitemap.xml                 # Mapa de URLs do site
└── README.md                   # Documentação do projeto
```

---

## Funcionalidades Implementadas

1. **Menu mobile responsivo** com `aria-expanded` e fechamento por `Esc`.
2. **Navegação entre 5 páginas** com caminhos relativos compatíveis com GitHub Pages.
3. **Galeria com Lightbox** acessível por mouse e teclado (`Esc` para fechar).
4. **Seletor de idioma PT / EN** com persistência via `localStorage`.
5. **Formulário de contato demonstrativo** com validação em JavaScript (sem envio real).
6. **Botões de WhatsApp** com mensagens pré-preenchidas por acomodação (número placeholder).
7. **Animações discretas ao rolar** com `IntersectionObserver` (respeitando `prefers-reduced-motion`).
8. **Botão voltar ao topo** flutuante.
9. **Acessibilidade** com *skip link*, foco visível, `alt` descritivo e HTML semântico.
10. **SEO técnico** com `<title>` e `<meta description>` individuais, Open Graph, `robots.txt` e `sitemap.xml`.

---

## Como Executar Localmente no Windows

Para testar exatamente como em produção (sem bloqueios de `localStorage` ou rotas), utilize um servidor HTTP local:

### Opção 1 — PowerShell + Python
```powershell
cd .\villa-imperial
python -m http.server 8080
```
Acesse `http://localhost:8080/` no navegador. Para encerrar, pressione `Ctrl + C`.

### Opção 2 — VS Code (Live Server)
Clique com o botão direito em `index.html` e selecione **Open with Live Server**.

### Opção 3 — Node.js
```powershell
cd .\villa-imperial
npx --yes serve . -p 8080
```

## Créditos


Desenvolvimento demonstrativo por Leonardo Silva (StandeadDev)
*Desenvolvimento Web • Sistemas • Identidade Visual • Marketing Digital • Cibersegurança*
