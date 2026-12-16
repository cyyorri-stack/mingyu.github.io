@font-face {
  font-family: "Portfolio Serif";
  src: local("Georgia"), local("Times New Roman");
  font-display: swap;
}

@font-face {
  font-family: "Portfolio Sans";
  src: local("Arial"), local("Helvetica Neue");
  font-display: swap;
}

:root {
  --paper: #f3f1eb;
  --paper-bright: #fbfaf7;
  --ink: #11110f;
  --ink-soft: #585751;
  --line: rgba(17, 17, 15, 0.17);
  --line-dark: rgba(243, 241, 235, 0.2);
  --serif: "Portfolio Serif", Georgia, "Times New Roman", serif;
  --sans: "Portfolio Sans", Arial, sans-serif;
  --header-h: 72px;
  --gutter: clamp(18px, 3.4vw, 58px);
  --page-max: 1760px;
  color-scheme: light;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  background: var(--paper);
}

body {
  min-width: 320px;
  margin: 0;
  overflow-x: hidden;
  color: var(--ink);
  background:
    radial-gradient(circle at 12% 0%, rgba(255, 255, 255, 0.7), transparent 26rem),
    var(--paper);
  font-family: var(--sans);
  -webkit-font-smoothing: antialiased;
}

[hidden] {
  display: none !important;
}

body::after {
  position: fixed;
  z-index: 50;
  inset: 0;
  pointer-events: none;
  opacity: 0.16;
  content: "";
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.95' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.12'/%3E%3C/svg%3E");
  mix-blend-mode: multiply;
}

body.menu-open,
body.lightbox-open {
  overflow: hidden;
}

img,
video,
svg {
  display: block;
  max-width: 100%;
}

img {
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea {
  color: inherit;
  font: inherit;
}

button {
  border: 0;
}

p,
h1,
h2,
h3,
blockquote,
figure {
  margin: 0;
}

::selection {
  color: var(--paper);
  background: var(--ink);
}

:focus-visible {
  outline: 1px solid var(--ink);
  outline-offset: 5px;
}

.sr-only {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important;
  border: 0 !important;
}

.skip-link {
  position: fixed;
  z-index: 200;
  top: 12px;
  left: 12px;
  padding: 11px 16px;
  color: var(--paper);
  background: var(--ink);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transform: translateY(-150%);
  transition: transform 180ms ease;
}

.skip-link:focus {
  transform: translateY(0);
}

.site-header {
  position: fixed;
  z-index: 40;
  top: 0;
  left: 0;
  display: grid;
  width: 100%;
  height: var(--header-h);
  padding: 0 var(--gutter);
  border-bottom: 1px solid var(--line);
  background: rgba(243, 241, 235, 0.94);
  grid-template-columns: 242px 1fr 300px;
  align-items: center;
  backdrop-filter: blur(12px);
  transition:
    background 300ms ease,
    border-color 300ms ease;
}

.header--over-cover {
  background: rgba(243, 241, 235, 0.84);
}

.wordmark {
  display: inline-flex;
  width: max-content;
  align-items: center;
  gap: 12px;
}

.wordmark-mark {
  display: grid;
  width: 30px;
  height: 30px;
  border: 1px solid currentColor;
  place-items: center;
  font-family: var(--serif);
  font-size: 11px;
  letter-spacing: -0.04em;
}

.wordmark-name {
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.desktop-nav {
  display: flex;
  justify-content: center;
  gap: clamp(26px, 3.2vw, 54px);
}

.desktop-nav a {
  position: relative;
  padding: 26px 0 24px;
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.desktop-nav a::after {
  position: absolute;
  right: 0;
  bottom: 20px;
  left: 0;
  height: 1px;
  content: "";
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
}

.desktop-nav a:hover::after,
.desktop-nav a:focus-visible::after,
.desktop-nav a.is-active::after {
  transform: scaleX(1);
  transform-origin: left;
}

.header-meta {
  display: flex;
  justify-content: flex-end;
  gap: 18px;
  color: var(--ink-soft);
  font-size: 9px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.menu-toggle {
  display: none;
  width: 42px;
  height: 42px;
  padding: 0;
  background: transparent;
}

.menu-toggle span {
  display: block;
  width: 24px;
  height: 1px;
  margin: 6px auto;
  background: currentColor;
  transition: transform 220ms ease;
}

.mobile-menu {
  position: fixed;
  z-index: 35;
  inset: 0;
  display: flex;
  padding: calc(var(--header-h) + 34px) var(--gutter) 30px;
  visibility: hidden;
  flex-direction: column;
  color: var(--paper);
  background: var(--ink);
  opacity: 0;
  transform: translateY(-20px);
  transition:
    opacity 350ms ease,
    transform 350ms ease,
    visibility 350ms;
}

.mobile-menu.is-open {
  visibility: visible;
  opacity: 1;
  transform: translateY(0);
}

.mobile-menu-top,
.mobile-menu-foot {
  display: flex;
  justify-content: space-between;
  color: rgba(243, 241, 235, 0.55);
}

.mobile-menu nav {
  display: flex;
  margin: auto 0;
  flex-direction: column;
}

.mobile-menu nav a {
  display: flex;
  padding: 13px 0;
  border-bottom: 1px solid var(--line-dark);
  align-items: baseline;
  gap: 20px;
  font-family: var(--serif);
  font-size: clamp(46px, 14vw, 82px);
  letter-spacing: -0.06em;
  line-height: 1;
}

.mobile-menu nav a span {
  font-family: var(--sans);
  font-size: 9px;
  letter-spacing: 0.1em;
}

.mobile-menu-foot {
  flex-wrap: wrap;
  gap: 10px;
  font-size: 9px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.route-view {
  min-height: 100vh;
}

.route-enter {
  animation: routeEnter 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

main {
  outline: 0;
}

.page-top {
  padding-top: var(--header-h);
}

.eyebrow {
  font-size: 9px;
  letter-spacing: 0.14em;
  line-height: 1.5;
  text-transform: uppercase;
}

.cover {
  position: relative;
  display: grid;
  min-height: max(720px, 100svh);
  padding: calc(var(--header-h) + 22px) var(--gutter) 28px;
  overflow: hidden;
  background:
    linear-gradient(to right, transparent calc(50% - 0.5px), var(--line) 50%, transparent calc(50% + 0.5px)),
    var(--paper);
  isolation: isolate;
}

.cover--artwork {
  display: grid;
  height: 100svh;
  min-height: 560px;
  padding: calc(var(--header-h) + 4px) var(--gutter) 8px;
  background: var(--paper);
  grid-template-rows: minmax(0, 1fr) auto;
  row-gap: 2px;
}

.cover--artwork::before,
.cover--artwork::after {
  display: none;
}

.cover-artwork {
  display: grid;
  min-height: 0;
  overflow: hidden;
  place-items: center;
}

.cover-artwork img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  mix-blend-mode: multiply;
  animation: coverReveal 1.2s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.cover--artwork .scroll-cue {
  position: relative;
  bottom: auto;
  left: auto;
  justify-self: center;
  margin: 0;
  padding: 5px 12px;
  background: var(--paper);
  transform: none;
}

.cover::before,
.cover::after {
  position: absolute;
  top: calc(var(--header-h) + 20px);
  bottom: 26px;
  width: 1px;
  content: "";
  background: var(--line);
}

.cover::before {
  left: var(--gutter);
}

.cover::after {
  right: var(--gutter);
}

.cover-meta-top,
.cover-meta-bottom {
  position: absolute;
  z-index: 3;
  right: var(--gutter);
  left: var(--gutter);
  display: grid;
  padding: 0 17px;
  color: var(--ink-soft);
  grid-template-columns: 1fr 1fr 1fr;
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.cover-meta-top {
  top: calc(var(--header-h) + 22px);
}

.cover-meta-top span:nth-child(2),
.cover-meta-bottom span:nth-child(2) {
  text-align: center;
}

.cover-meta-top span:last-child,
.cover-meta-bottom span:last-child {
  text-align: right;
}

.cover-meta-bottom {
  bottom: 28px;
}

.cover-system {
  position: absolute;
  z-index: 1;
  top: calc(var(--header-h) + 7%);
  right: var(--gutter);
  bottom: 9%;
  left: var(--gutter);
  display: grid;
  place-items: center;
  pointer-events: none;
}

.cover-system svg {
  width: min(95%, 1440px);
  max-height: 100%;
  overflow: visible;
}

.scale-line {
  fill: none;
  stroke: var(--ink);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.15;
  vector-effect: non-scaling-stroke;
}

.scale-dot {
  fill: var(--paper);
  stroke: var(--ink);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

.scale-float {
  transform-origin: 600px 455px;
  animation: scaleFloat 11s ease-in-out infinite;
}

.scale-pan {
  transform-box: fill-box;
  transform-origin: top center;
}

.scale-pan-left {
  animation: panLeft 8.2s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}

.scale-pan-right {
  animation: panRight 8.2s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}

.cover-heading {
  position: absolute;
  z-index: 2;
  top: 50%;
  right: 4.3vw;
  left: 4.3vw;
  text-align: center;
  transform: translateY(-47%);
}

.cover-kicker {
  display: block;
  margin-bottom: 1.7vh;
  font-size: 9px;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  animation: gentleFade 1.3s 200ms ease both;
}

.cover-heading h1 {
  font-family: var(--serif);
  font-size: clamp(76px, 15.8vw, 280px);
  font-weight: 400;
  letter-spacing: -0.085em;
  line-height: 0.72;
  text-indent: -0.055em;
  white-space: nowrap;
  animation: titleEnter 1.2s 80ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.cover-rule {
  position: relative;
  height: 1px;
  margin-top: clamp(24px, 5vh, 60px);
  background: var(--ink);
  overflow: hidden;
  animation: lineEnter 1.2s 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.cover-rule span {
  position: absolute;
  top: -2px;
  left: 50%;
  width: 5px;
  height: 5px;
  border: 1px solid var(--ink);
  background: var(--paper);
  transform: translateX(-50%) rotate(45deg);
}

.scroll-cue {
  position: absolute;
  z-index: 4;
  bottom: 70px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 8px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transform: translateX(-50%);
}

.scroll-cue i {
  position: relative;
  display: block;
  width: 34px;
  height: 1px;
  overflow: hidden;
  background: var(--line);
}

.scroll-cue i::after {
  position: absolute;
  width: 16px;
  height: 1px;
  content: "";
  background: var(--ink);
  animation: scrollLine 2.8s ease-in-out infinite;
}

.works-section {
  max-width: var(--page-max);
  margin: 0 auto;
  padding: clamp(110px, 13vw, 220px) var(--gutter) clamp(90px, 12vw, 190px);
}

.section-header {
  display: grid;
  margin-bottom: clamp(60px, 9vw, 130px);
  padding-top: 20px;
  border-top: 1px solid var(--ink);
  grid-template-columns: 1fr 2fr 1fr;
  align-items: start;
}

.section-header h2 {
  font-family: var(--serif);
  font-size: clamp(54px, 7vw, 118px);
  font-weight: 400;
  letter-spacing: -0.065em;
  line-height: 0.86;
}

.section-header > p {
  max-width: 300px;
  justify-self: end;
  color: var(--ink-soft);
  font-family: var(--serif);
  font-size: clamp(17px, 1.45vw, 23px);
  line-height: 1.35;
}

.works-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  row-gap: clamp(70px, 10vw, 145px);
  column-gap: clamp(18px, 3.2vw, 54px);
  align-items: start;
}

.work-card--1 {
  grid-column: 1 / 8;
}

.work-card--2 {
  margin-top: clamp(70px, 11vw, 190px);
  grid-column: 9 / 13;
}

.work-card--3 {
  grid-column: 2 / 7;
}

.work-card--4 {
  margin-top: clamp(40px, 8vw, 130px);
  grid-column: 8 / 13;
}

.work-card--5 {
  grid-column: 2 / 7;
}

.work-card--6 {
  margin-top: clamp(40px, 8vw, 130px);
  grid-column: 8 / 13;
}

.work-card .work-media {
  aspect-ratio: 16 / 9;
}

.work-card-link {
  display: block;
}

.work-media {
  position: relative;
  overflow: hidden;
  background: #d8d6d0;
}

.work-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.01);
  transition:
    transform 1.1s cubic-bezier(0.22, 1, 0.36, 1),
    filter 600ms ease;
}

.work-media::after {
  position: absolute;
  inset: 0;
  content: "";
  background: var(--ink);
  opacity: 0;
  transition: opacity 500ms ease;
}

.work-view {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 50%;
  display: grid;
  width: 106px;
  height: 106px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  color: #fff;
  background: rgba(17, 17, 15, 0.38);
  font-size: 8px;
  letter-spacing: 0.13em;
  place-items: center;
  text-transform: uppercase;
  opacity: 0;
  transform: translate(-50%, -45%) scale(0.88);
  transition:
    opacity 350ms ease,
    transform 550ms cubic-bezier(0.22, 1, 0.36, 1);
  backdrop-filter: blur(5px);
}

.work-card-link:hover .work-media img,
.work-card-link:focus-visible .work-media img {
  filter: grayscale(1) contrast(1.08);
  transform: scale(1.025);
}

.work-card-link:hover .work-media::after,
.work-card-link:focus-visible .work-media::after {
  opacity: 0.1;
}

.work-card-link:hover .work-view,
.work-card-link:focus-visible .work-view {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.work-caption {
  display: grid;
  padding-top: 16px;
  border-top: 1px solid var(--ink);
  grid-template-columns: 38px 1fr auto;
  gap: 10px;
  align-items: start;
}

.work-index,
.work-year {
  padding-top: 3px;
  color: var(--ink-soft);
  font-size: 9px;
  letter-spacing: 0.08em;
}

.work-caption h3 {
  font-family: var(--serif);
  font-size: clamp(24px, 2.7vw, 45px);
  font-weight: 400;
  letter-spacing: -0.045em;
  line-height: 0.95;
  text-transform: uppercase;
}

.work-caption p {
  max-width: 460px;
  margin-top: 9px;
  color: var(--ink-soft);
  font-size: 9px;
  letter-spacing: 0.06em;
  line-height: 1.5;
  text-transform: uppercase;
}

.work-year {
  justify-self: end;
}

.home-statement {
  max-width: var(--page-max);
  margin: 0 auto;
  padding: clamp(100px, 15vw, 230px) var(--gutter) clamp(100px, 12vw, 200px);
  border-top: 1px solid var(--ink);
  text-align: center;
}

.home-statement blockquote {
  max-width: 1020px;
  margin: clamp(44px, 6vw, 90px) auto 55px;
  font-family: var(--serif);
  font-size: clamp(38px, 5.5vw, 92px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 0.98;
}

.text-link {
  display: inline-flex;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--ink);
  align-items: center;
  gap: 26px;
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.text-link span {
  transition: transform 300ms ease;
}

.text-link:hover span {
  transform: translate(3px, -3px);
}

.interior-intro {
  display: grid;
  max-width: var(--page-max);
  min-height: 68vh;
  margin: 0 auto;
  padding-right: var(--gutter);
  padding-bottom: clamp(70px, 8vw, 120px);
  padding-left: var(--gutter);
  border-bottom: 1px solid var(--ink);
  grid-template-columns: 1fr 3fr 1.3fr;
  align-items: end;
}

.interior-number {
  align-self: start;
  padding-top: 22px;
  color: var(--ink-soft);
  font-size: 9px;
  letter-spacing: 0.1em;
}

.interior-heading .eyebrow {
  display: block;
  margin-bottom: 20px;
}

.interior-heading h1 {
  font-family: var(--serif);
  font-size: clamp(86px, 16vw, 250px);
  font-weight: 400;
  letter-spacing: -0.085em;
  line-height: 0.7;
  text-transform: uppercase;
}

.interior-copy {
  max-width: 340px;
  padding-bottom: 11px;
  color: var(--ink-soft);
  font-family: var(--serif);
  font-size: clamp(18px, 1.55vw, 26px);
  line-height: 1.35;
}

.works-section:not(:first-child) {
  padding-top: clamp(95px, 9vw, 150px);
}

.about-portrait {
  display: grid;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: clamp(45px, 6vw, 90px) var(--gutter);
  grid-template-columns: 2.4fr 1fr;
  gap: clamp(30px, 6vw, 100px);
}

.portrait-placeholder {
  position: relative;
  min-height: min(74vw, 880px);
  overflow: hidden;
  background: linear-gradient(145deg, #dddcd6 0 52%, #c9c7c1 52% 100%);
}

.portrait-placeholder::before {
  position: absolute;
  top: -18%;
  right: 22%;
  width: 62%;
  height: 135%;
  border: 1px solid rgba(17, 17, 15, 0.33);
  content: "";
  transform: rotate(19deg);
}

.portrait-placeholder::after {
  position: absolute;
  inset: 6%;
  border: 1px solid rgba(17, 17, 15, 0.24);
  content: "";
}

.portrait-figure {
  position: absolute;
  z-index: 1;
  bottom: 12%;
  left: 50%;
  width: clamp(120px, 23vw, 330px);
  height: 64%;
  border-radius: 50% 50% 2% 2% / 24% 24% 1% 1%;
  background: var(--ink);
  transform: translateX(-50%);
}

.portrait-figure::before {
  position: absolute;
  top: -31%;
  left: 50%;
  width: 52%;
  aspect-ratio: 0.88;
  border-radius: 46% 46% 48% 48%;
  content: "";
  background: var(--ink);
  transform: translateX(-50%);
}

.portrait-figure span {
  position: absolute;
  top: -1%;
  left: 50%;
  width: 77%;
  height: 46%;
  border: 1px solid rgba(243, 241, 235, 0.3);
  border-radius: 50%;
  transform: translateX(-50%);
}

.portrait-placeholder figcaption {
  position: absolute;
  z-index: 2;
  right: 18px;
  bottom: 16px;
  left: 18px;
  color: rgba(17, 17, 15, 0.65);
  font-size: 8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.portrait-note {
  align-self: end;
  padding-bottom: 20px;
}

.portrait-note p {
  max-width: 360px;
  margin-top: 20px;
  font-family: var(--serif);
  font-size: clamp(24px, 2.4vw, 41px);
  letter-spacing: -0.035em;
  line-height: 1.08;
}

.about-grid {
  display: grid;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: clamp(70px, 8vw, 130px) var(--gutter);
  border-top: 1px solid var(--ink);
  grid-template-columns: 1fr 3fr 1fr;
}

.about-body {
  display: grid;
  grid-column: 2 / 3;
  grid-template-columns: 1fr 1fr;
  gap: clamp(26px, 5vw, 80px);
}

.about-body h2 {
  grid-column: 1 / 3;
  margin-bottom: 25px;
  font-family: var(--serif);
  font-size: clamp(48px, 6vw, 100px);
  font-weight: 400;
  letter-spacing: -0.065em;
  line-height: 0.9;
}

.about-body p {
  max-width: 510px;
  font-family: var(--serif);
  font-size: clamp(18px, 1.65vw, 27px);
  line-height: 1.39;
}

.about-body--large {
  display: block;
}

.about-body--large p {
  max-width: 1020px;
  font-size: clamp(29px, 3.5vw, 58px);
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.interest-list {
  grid-column: 2 / 4;
}

.interest-list div {
  display: flex;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
  align-items: baseline;
  gap: 25px;
  font-family: var(--serif);
  font-size: clamp(27px, 3vw, 50px);
  letter-spacing: -0.035em;
  line-height: 1;
}

.interest-list span {
  color: var(--ink-soft);
  font-family: var(--sans);
  font-size: 8px;
  letter-spacing: 0.1em;
}

.skills-list {
  grid-column: 2 / 4;
}

.skill-row {
  display: grid;
  padding: 24px 0;
  border-bottom: 1px solid var(--line);
  grid-template-columns: 1.1fr 2fr;
  gap: 30px;
}

.skill-row:first-child {
  border-top: 1px solid var(--line);
}

.skill-row h3 {
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.skill-row p {
  max-width: 670px;
  font-family: var(--serif);
  font-size: clamp(17px, 1.5vw, 24px);
  line-height: 1.4;
}

.education-row {
  display: flex;
  padding: 22px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  grid-column: 2 / 4;
  justify-content: space-between;
  align-items: baseline;
}

.education-row h3 {
  margin-bottom: 8px;
  font-family: var(--serif);
  font-size: clamp(26px, 2.8vw, 45px);
  font-weight: 400;
  letter-spacing: -0.035em;
}

.education-row p,
.education-row > span {
  color: var(--ink-soft);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.cv-section {
  display: flex;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: clamp(90px, 12vw, 180px) var(--gutter);
  border-top: 1px solid var(--ink);
  justify-content: space-between;
  align-items: end;
}

.cv-section h2 {
  margin-top: 26px;
  font-family: var(--serif);
  font-size: clamp(42px, 5.4vw, 88px);
  font-weight: 400;
  letter-spacing: -0.06em;
  line-height: 0.95;
}

.button-link {
  display: inline-flex;
  min-width: 190px;
  padding: 15px 0;
  border-bottom: 1px solid currentColor;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.button-link--disabled {
  cursor: not-allowed;
  color: var(--ink-soft);
}

.button-link small {
  font-size: 8px;
  letter-spacing: 0;
  text-transform: none;
}

.contact-page {
  display: grid;
  max-width: var(--page-max);
  min-height: 100svh;
  margin: 0 auto;
  padding-right: var(--gutter);
  padding-bottom: clamp(70px, 9vw, 140px);
  padding-left: var(--gutter);
  grid-template-columns: 1fr 3fr 1fr;
  align-items: center;
}

.contact-index {
  align-self: start;
  padding-top: 22px;
  color: var(--ink-soft);
  font-size: 9px;
}

.contact-heading .eyebrow {
  display: block;
  margin-bottom: clamp(28px, 4vw, 54px);
}

.contact-heading h1 {
  font-family: var(--serif);
  font-size: clamp(66px, 9.4vw, 160px);
  font-weight: 400;
  letter-spacing: -0.075em;
  line-height: 0.78;
  text-transform: uppercase;
}

.contact-body {
  align-self: end;
  padding-bottom: 18px;
}

.contact-body > p {
  max-width: 380px;
  font-family: var(--serif);
  font-size: clamp(18px, 1.55vw, 25px);
  line-height: 1.43;
}

.contact-links {
  margin-top: 45px;
  border-top: 1px solid var(--ink);
}

.contact-links a {
  display: flex;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
  justify-content: space-between;
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.contact-links a span:last-child {
  transition: transform 200ms ease;
}

.contact-links a:hover span:last-child {
  transform: translate(2px, -2px);
}

.contact-empty {
  margin-top: 42px;
  padding: 20px 0;
  border-top: 1px solid var(--ink);
  border-bottom: 1px solid var(--line);
}

.contact-empty p {
  max-width: 380px;
  margin-top: 13px;
  color: var(--ink-soft);
  font-family: var(--serif);
  font-size: 17px;
  line-height: 1.4;
}

.contact-empty code {
  padding: 1px 4px;
  color: var(--paper);
  background: var(--ink);
  font-family: monospace;
  font-size: 12px;
}

.contact-footer-note {
  display: flex;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 18px var(--gutter);
  border-top: 1px solid var(--ink);
  justify-content: space-between;
  color: var(--ink-soft);
  font-size: 8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.project-hero {
  max-width: var(--page-max);
  margin: 0 auto;
  padding-right: var(--gutter);
  padding-bottom: clamp(70px, 10vw, 160px);
  padding-left: var(--gutter);
}

.project-topline {
  display: flex;
  padding: 22px 0;
  border-bottom: 1px solid var(--ink);
  justify-content: space-between;
}

.back-link {
  font-size: 9px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.back-link span {
  display: inline-block;
  margin-right: 9px;
  transition: transform 200ms ease;
}

.back-link:hover span {
  transform: translateX(-3px);
}

.project-title-block {
  display: flex;
  padding: clamp(48px, 7vw, 100px) 0 clamp(40px, 5vw, 70px);
  justify-content: space-between;
  align-items: end;
}

.project-title-block .eyebrow {
  display: block;
  margin-bottom: 24px;
}

.project-title-block h1 {
  font-family: var(--serif);
  font-size: clamp(70px, 12vw, 190px);
  font-weight: 400;
  letter-spacing: -0.08em;
  line-height: 0.72;
  text-transform: uppercase;
}

.project-year {
  padding-bottom: 6px;
  font-size: 10px;
  letter-spacing: 0.1em;
}

.project-cover {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #d8d6d0;
  cursor: zoom-in;
}

.project-cover--portrait {
  width: min(100%, 760px);
  margin-inline: auto;
  aspect-ratio: 3 / 4;
}

.project-cover--wide {
  aspect-ratio: 8 / 5;
}

.project-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}

.project-cover:hover img {
  transform: scale(1.012);
}

.project-cover figcaption {
  position: absolute;
  right: 16px;
  bottom: 13px;
  padding: 7px 10px;
  color: var(--paper);
  background: rgba(17, 17, 15, 0.7);
  font-size: 8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  backdrop-filter: blur(6px);
}

.project-meta-grid {
  display: grid;
  margin-top: clamp(45px, 6vw, 80px);
  padding-top: 20px;
  border-top: 1px solid var(--ink);
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: clamp(24px, 5vw, 80px);
}

.project-meta-grid p {
  margin-top: 18px;
  font-family: var(--serif);
  font-size: clamp(17px, 1.45vw, 23px);
  line-height: 1.4;
}

.project-section {
  display: grid;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: clamp(85px, 10vw, 160px) var(--gutter);
  border-top: 1px solid var(--ink);
  grid-template-columns: 1fr 2fr 1fr;
  gap: clamp(24px, 4vw, 60px);
}

.project-section aside {
  align-self: start;
}

.project-section-copy {
  max-width: 720px;
}

.project-section-copy h2 {
  max-width: 600px;
  margin-bottom: 42px;
  font-family: var(--serif);
  font-size: clamp(40px, 4.8vw, 76px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 0.95;
}

.project-section-copy p {
  max-width: 570px;
  margin-top: 20px;
  color: var(--ink-soft);
  font-family: var(--serif);
  font-size: clamp(17px, 1.55vw, 24px);
  line-height: 1.45;
}

.section-image {
  grid-column: 1 / -1;
  margin-top: clamp(45px, 7vw, 100px);
}

.section-image img {
  width: 100%;
  max-height: 80vh;
  object-fit: cover;
}

.section-image figcaption,
.gallery-item figcaption,
.video-grid figcaption {
  display: flex;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
  justify-content: space-between;
  color: var(--ink-soft);
  font-size: 8px;
  letter-spacing: 0.09em;
  line-height: 1.5;
  text-transform: uppercase;
}

.section-image figcaption {
  justify-content: flex-end;
}

.project-gallery-section {
  max-width: var(--page-max);
  margin: 0 auto;
  padding: clamp(80px, 10vw, 150px) var(--gutter);
  border-top: 1px solid var(--ink);
}

.project-section-title {
  display: flex;
  margin-bottom: clamp(45px, 6vw, 80px);
  align-items: end;
  justify-content: space-between;
}

.project-section-title h2 {
  font-family: var(--serif);
  font-size: clamp(48px, 6vw, 96px);
  font-weight: 400;
  letter-spacing: -0.06em;
  line-height: 0.9;
}

.project-gallery {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: clamp(32px, 4vw, 64px);
  align-items: start;
}

.gallery-item {
  grid-column: span 6;
}

.gallery-item--2 {
  margin-top: clamp(70px, 10vw, 150px);
  grid-column: 8 / 13;
}

.gallery-item--3 {
  grid-column: 2 / 8;
}

.gallery-item--4 {
  grid-column: 8 / 13;
}

.image-open {
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  background: #d8d6d0;
  cursor: zoom-in;
}

.gallery-item img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  filter: grayscale(1);
  transition: transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-item:nth-child(3n) img {
  aspect-ratio: 3 / 4;
}

.gallery-item:hover img {
  transform: scale(1.02);
}

.project-section--video {
  border-top: 1px solid var(--ink);
}

.video-grid {
  grid-column: 2 / 4;
  display: grid;
  gap: 40px;
}

.video-grid video {
  width: 100%;
  background: var(--ink);
}

.project-pagination {
  display: grid;
  max-width: var(--page-max);
  margin: 0 auto;
  padding: clamp(42px, 5vw, 72px) var(--gutter);
  border-top: 1px solid var(--ink);
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

.project-pagination a {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.project-pagination a:last-child {
  text-align: right;
}

.project-pagination strong {
  font-family: var(--serif);
  font-size: clamp(27px, 3.1vw, 50px);
  font-weight: 400;
  letter-spacing: -0.04em;
  text-transform: uppercase;
}

.project-pagination a:hover strong {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 8px;
}

.not-found {
  display: flex;
  min-height: 100svh;
  padding: calc(var(--header-h) + 60px) var(--gutter) 70px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
}

.not-found h1 {
  margin: 35px 0 60px;
  font-family: var(--serif);
  font-size: clamp(75px, 14vw, 230px);
  font-weight: 400;
  letter-spacing: -0.075em;
  line-height: 0.76;
  text-transform: uppercase;
}

.site-footer {
  position: relative;
  z-index: 2;
  display: grid;
  padding: 48px var(--gutter);
  border-top: 1px solid var(--ink);
  grid-template-columns: 1fr auto auto;
  gap: 50px;
  align-items: end;
}

.site-footer p {
  max-width: 420px;
  margin-top: 16px;
  font-family: var(--serif);
  font-size: clamp(17px, 1.5vw, 23px);
}

.footer-links {
  display: flex;
  gap: 22px;
}

.footer-links a,
.footer-year {
  font-size: 8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.page-wipe {
  position: fixed;
  z-index: 100;
  inset: 0;
  visibility: hidden;
  background: var(--ink);
  opacity: 0;
  transform: translateY(100%);
  transition:
    transform 360ms cubic-bezier(0.76, 0, 0.24, 1),
    opacity 150ms ease,
    visibility 360ms;
}

.page-wipe.is-active {
  visibility: visible;
  opacity: 1;
  transform: translateY(0);
}

.lightbox {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: clamp(54px, 7vw, 100px) clamp(50px, 8vw, 140px) 28px;
  border: 0;
  color: var(--paper);
  background: rgba(10, 10, 9, 0.98);
}

.lightbox::backdrop {
  background: rgba(10, 10, 9, 0.98);
}

.lightbox-stage {
  display: grid;
  height: calc(100vh - 185px);
  place-items: center;
}

.lightbox-stage img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.lightbox-close {
  position: absolute;
  top: 24px;
  right: var(--gutter);
  padding: 8px 0;
  border-bottom: 1px solid var(--line-dark);
  color: var(--paper);
  background: transparent;
  font-size: 8px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
}

.lightbox-caption {
  display: flex;
  margin-top: 15px;
  padding-top: 12px;
  border-top: 1px solid var(--line-dark);
  justify-content: space-between;
  color: rgba(243, 241, 235, 0.65);
  font-size: 8px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.lightbox-arrow {
  position: absolute;
  top: 50%;
  width: 42px;
  height: 42px;
  padding: 0;
  color: var(--paper);
  background: transparent;
  font-size: 19px;
  cursor: pointer;
  transform: translateY(-50%);
}

.lightbox-prev {
  left: 18px;
}

.lightbox-next {
  right: 18px;
}

[data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 900ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
}

[data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}

@keyframes scaleFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
}

@keyframes panLeft {
  0%,
  100% {
    transform: translateY(2px) rotate(-0.35deg);
  }
  50% {
    transform: translateY(-5px) rotate(0.25deg);
  }
}

@keyframes panRight {
  0%,
  100% {
    transform: translateY(-4px) rotate(0.3deg);
  }
  50% {
    transform: translateY(3px) rotate(-0.25deg);
  }
}

@keyframes titleEnter {
  from {
    opacity: 0;
    transform: translateY(0.24em);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes coverReveal {
  from {
    opacity: 0;
    transform: scale(0.995);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes gentleFade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes lineEnter {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@keyframes scrollLine {
  0% {
    transform: translateX(-18px);
  }
  50%,
  100% {
    transform: translateX(38px);
  }
}

@keyframes routeEnter {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 1080px) {
  .site-header {
    grid-template-columns: 1fr auto;
  }

  .desktop-nav,
  .header-meta {
    display: none;
  }

  .menu-toggle {
    display: block;
    justify-self: end;
  }

  .cover-heading h1 {
    font-size: clamp(75px, 16vw, 175px);
  }

  .section-header {
    grid-template-columns: 1fr 2fr;
  }

  .section-header > p {
    display: none;
  }

  .interior-intro,
  .contact-page {
    grid-template-columns: 1fr 3fr;
  }

  .interior-copy,
  .contact-body {
    grid-column: 2;
    margin-top: 55px;
  }

  .about-grid {
    grid-template-columns: 1fr 3fr;
  }

  .about-body,
  .interest-list,
  .skills-list,
  .education-row {
    grid-column: 2 / 3;
  }

  .project-section {
    grid-template-columns: 1fr 3fr;
  }

  .section-image {
    grid-column: 2 / 3;
  }
}

@media (max-width: 760px) {
  :root {
    --header-h: 62px;
    --gutter: 17px;
  }

  body::after {
    opacity: 0.1;
  }

  .site-header {
    height: var(--header-h);
  }

  .wordmark-mark {
    width: 27px;
    height: 27px;
  }

  .wordmark-name {
    font-size: 9px;
  }

  .mobile-menu {
    padding-top: calc(var(--header-h) + 25px);
  }

  .mobile-menu nav a {
    padding: 17px 0;
    font-size: clamp(48px, 17vw, 72px);
  }

  .cover {
    min-height: 700px;
    height: 100svh;
    padding-right: 14px;
    padding-left: 14px;
    background:
      linear-gradient(to right, transparent calc(50% - 0.5px), var(--line) 50%, transparent calc(50% + 0.5px)),
      var(--paper);
  }

  .cover--artwork {
    min-height: 560px;
    height: 100svh;
    padding: calc(var(--header-h) + 18px) 10px 12px;
  }

  .cover--artwork::before,
  .cover--artwork::after {
    display: none;
  }

  .cover--artwork .scroll-cue {
    bottom: auto;
    left: auto;
    margin: 0;
    transform: none;
  }

  .cover::before {
    left: 14px;
  }

  .cover::after {
    right: 14px;
  }

  .cover-meta-top,
  .cover-meta-bottom {
    right: 24px;
    left: 24px;
    font-size: 7px;
    letter-spacing: 0.09em;
  }

  .cover-meta-top span:nth-child(2) {
    display: none;
  }

  .cover-meta-top {
    grid-template-columns: 1fr 1fr;
  }

  .cover-meta-bottom {
    grid-template-columns: 1fr 1fr;
  }

  .cover-meta-bottom span:nth-child(2) {
    display: none;
  }

  .cover-system {
    top: calc(var(--header-h) + 12%);
    right: 0;
    bottom: 16%;
    left: 0;
  }

  .cover-system svg {
    width: 128%;
    max-width: none;
  }

  .cover-heading {
    top: 49%;
    right: 10px;
    left: 10px;
  }

  .cover-kicker {
    max-width: 220px;
    margin: 0 auto 18px;
    font-size: 7px;
    line-height: 1.6;
  }

  .cover-heading h1 {
    font-size: clamp(61px, 18.3vw, 104px);
    letter-spacing: -0.085em;
  }

  .cover-rule {
    margin-top: 34px;
  }

  .scroll-cue {
    bottom: 68px;
    font-size: 7px;
  }

  .works-section {
    padding-top: 105px;
    padding-bottom: 95px;
  }

  .section-header {
    display: block;
    margin-bottom: 55px;
  }

  .section-header h2 {
    margin-top: 28px;
    font-size: clamp(57px, 19vw, 86px);
  }

  .works-grid {
    display: block;
  }

  .work-card {
    margin: 0 0 72px !important;
  }

  .work-caption {
    grid-template-columns: 30px 1fr;
  }

  .work-year {
    display: none;
  }

  .work-caption h3 {
    font-size: 29px;
  }

  .work-view {
    display: none;
  }

  .home-statement {
    padding-top: 95px;
    padding-bottom: 100px;
  }

  .home-statement blockquote {
    margin-top: 56px;
    font-size: clamp(39px, 11vw, 58px);
  }

  .interior-intro {
    display: block;
    min-height: 0;
    padding-top: calc(var(--header-h) + 100px);
    padding-bottom: 90px;
  }

  .interior-number {
    display: none;
  }

  .interior-heading h1 {
    font-size: clamp(90px, 29vw, 135px);
  }

  .interior-copy {
    max-width: 480px;
    margin-top: 55px;
    padding: 0;
  }

  .works-section:not(:first-child) {
    padding-top: 90px;
  }

  .about-portrait {
    display: block;
    padding-top: 20px;
  }

  .portrait-placeholder {
    min-height: 120vw;
  }

  .portrait-note {
    padding-top: 30px;
  }

  .about-grid {
    display: block;
    padding-top: 70px;
    padding-bottom: 70px;
  }

  .about-grid aside {
    margin-bottom: 40px;
  }

  .about-body {
    display: block;
  }

  .about-body h2 {
    margin-bottom: 40px;
    font-size: clamp(52px, 16vw, 78px);
  }

  .about-body p + p {
    margin-top: 28px;
  }

  .about-body--large p {
    font-size: clamp(31px, 8.5vw, 44px);
  }

  .interest-list div {
    font-size: clamp(27px, 7vw, 36px);
  }

  .skill-row {
    display: block;
  }

  .skill-row p {
    margin-top: 12px;
  }

  .education-row {
    display: block;
  }

  .education-row > span {
    display: block;
    margin-top: 24px;
  }

  .cv-section {
    display: block;
    padding-top: 90px;
    padding-bottom: 90px;
  }

  .cv-section .button-link {
    margin-top: 50px;
  }

  .contact-page {
    display: block;
    min-height: 100svh;
    padding-top: calc(var(--header-h) + 95px);
  }

  .contact-index {
    display: none;
  }

  .contact-heading h1 {
    font-size: clamp(46px, 15.5vw, 90px);
  }

  .contact-body {
    margin-top: 70px;
  }

  .contact-footer-note {
    display: block;
    line-height: 2;
  }

  .contact-footer-note span {
    display: block;
  }

  .project-topline {
    padding-top: 20px;
  }

  .project-title-block {
    display: block;
    padding-top: 55px;
  }

  .project-title-block h1 {
    font-size: clamp(48px, 16vw, 92px);
  }

  .project-year {
    display: block;
    margin-top: 28px;
  }

  .project-meta-grid {
    display: block;
  }

  .project-meta-grid > div + div {
    margin-top: 38px;
  }

  .project-section {
    display: block;
    padding-top: 80px;
    padding-bottom: 80px;
  }

  .project-section aside {
    margin-bottom: 42px;
  }

  .project-section-copy h2 {
    margin-bottom: 32px;
    font-size: clamp(43px, 13vw, 64px);
  }

  .section-image {
    margin-top: 55px;
  }

  .project-gallery-section {
    padding-top: 80px;
    padding-bottom: 80px;
  }

  .project-section-title {
    display: block;
    margin-bottom: 45px;
  }

  .project-section-title h2 {
    margin-top: 25px;
  }

  .project-gallery {
    display: block;
  }

  .gallery-item {
    margin: 0 0 52px !important;
  }

  .gallery-item img,
  .gallery-item:nth-child(3n) img {
    aspect-ratio: 4 / 3;
  }

  .project-pagination {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .project-pagination a:last-child {
    text-align: left;
  }

  .site-footer {
    display: block;
  }

  .footer-links {
    margin: 36px 0;
    justify-content: space-between;
  }

  .lightbox {
    padding: 60px 16px 25px;
  }

  .lightbox-stage {
    height: calc(100vh - 180px);
  }

  .lightbox-arrow {
    top: auto;
    bottom: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  [data-reveal] {
    opacity: 1;
    transform: none;
  }
}
Filter files
