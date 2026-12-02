<h1 align="center">pva. — Pedro Viana Alves</h1>

<p align="center">
  Portfólio pessoal de um desenvolvedor <b>front-end</b> e estudante de Engenharia de Software na <b>FIAP</b>.<br>
  Feito à mão, sem frameworks: só HTML, CSS e JavaScript.
</p>

<p align="center">
  <a href="https://pva-front.github.io/portifolio/"><img alt="Ver o site" src="https://img.shields.io/badge/ver%20o%20site-pva--front.github.io%2Fportifolio-c6ff3d?style=for-the-badge&labelColor=1c1c1f"></a>
  <img alt="HTML" src="https://img.shields.io/badge/HTML-1c1c1f?style=for-the-badge&logo=html5&logoColor=ff2e93">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-1c1c1f?style=for-the-badge&logo=css3&logoColor=c6ff3d">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-1c1c1f?style=for-the-badge&logo=javascript&logoColor=f6f4f1">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-ff2e93?style=for-the-badge&labelColor=1c1c1f">
</p>

<p align="center">
  <img src="docs/preview-claro.jpg" alt="Topo do portfólio no tema claro" width="49%">
  <img src="docs/preview-escuro.jpg" alt="Topo do portfólio no tema escuro" width="49%">
</p>

## ✦ Sobre

Um portfólio pensado como uma pequena experiência: paleta própria de quatro cores
(rosa choque `#ff2e93`, preto claro `#1c1c1f`, off-white `#f6f4f1` e verde-limão `#c6ff3d`),
vidro líquido inspirado no iOS e animações lentas, que acompanham a rolagem.

**🔗 Site no ar:** https://pva-front.github.io/portifolio/

## ✦ Destaques

- **Tela de carregamento** com linha de scan, contador 00/100 e saída em cortina.
- **Vidro líquido** nos botões e no menu: desfoque, brilho nas bordas, reflexo que segue o mouse e refração real no Chrome/Edge.
- **Tema claro e escuro**, que lembra a sua escolha.
- **Animações lentas e suaves:**
  - entradas em sequência;
  - parallax nas imagens;
  - títulos surgindo por máscara;
  - faixa de habilidades em carrossel;
  - onda e "apertar" ao clicar;
  - cursor em anel.
- **Responsivo de verdade:**
  - testado de 360px a 1920px e com o celular deitado;
  - áreas de toque de 44px;
  - nenhuma rolagem lateral.
- **Leve:** as animações usam `transform` e `opacity`, os efeitos pesados ficam só onde valem a pena, e as imagens são otimizadas.

## ✦ Projetos em destaque

| Projeto | O que é | Site | Código |
|---|---|---|---|
| **KAWS** | Exposição digital inspirada em KAWS, com animações no scroll e player de vídeo | [abrir](https://pva-front.github.io/kaws/) | [GitHub](https://github.com/pva-front/kaws) |
| **FoodSAFE** | Segurança alimentar com calculadora de IMC interativa | [abrir](https://pva-front.github.io/FoodSAFE/) | [GitHub](https://github.com/pva-front/FoodSAFE) |
| **EducaIA** | Plataforma de cursos sobre IA para iniciantes (full stack, Node.js) | em breve | [GitHub](https://github.com/pva-front/EducaIA) |

## ✦ Tecnologias

- **HTML5** semântico
- **CSS3**: variáveis, `@property`, `clip-path`, `backdrop-filter`, grid e flexbox
- **JavaScript** puro, sem bibliotecas: `IntersectionObserver`, `requestAnimationFrame` e `ResizeObserver`
- **SVG** para os ícones e o filtro de refração do vidro

## ✦ Como rodar no seu computador

Não precisa instalar nada além de um navegador. Clone o repositório:

```bash
git clone https://github.com/pva-front/portifolio.git
cd portifolio
```

Depois abra o `index.html` no navegador. Se preferir um servidor local:

```bash
python -m http.server 8000
# e acesse http://localhost:8000
```

## ✦ Estrutura

```
.
├── index.html      # página única
├── style.css       # estilos, temas e animações
├── scrpit.js       # interações: carregador, tema, entradas, parallax...
├── curriculo.pdf   # currículo (botão "Baixar currículo")
├── imagens/        # fotos, banners dos projetos e ícones
├── docs/           # prints usados neste README
└── LICENSE
```

## ✦ Contato

- **E-mail:** [pedropva07@gmail.com](mailto:pedropva07@gmail.com)
- **LinkedIn:** [linkedin.com/in/pva-viana](https://www.linkedin.com/in/pva-viana)
- **GitHub:** [github.com/pva-front](https://github.com/pva-front)

## ✦ Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).

<p align="center"><sub>feito por Pedro Viana Alves · São Paulo, SP</sub></p>
