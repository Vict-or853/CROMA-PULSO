@import "tailwindcss";

@font-face {
  font-family: "Space Grotesk";
  src: url("/fonts/space-grotesk-latin-variable.woff2") format("woff2");
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
}

@font-face {
  font-family: "Manrope";
  src: url("/fonts/manrope-latin-variable.woff2") format("woff2");
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
}

:root {
  --graphite: #12141a;
  --graphite-soft: #20232c;
  --ivory: #f4f1e9;
  --white: #ffffff;
  --gray: #8a8e98;
  --line: rgba(18, 20, 26, 0.18);
  --line-light: rgba(244, 241, 233, 0.22);
  --blue: #315eff;
  --coral: #ff624a;
  --space: clamp(5rem, 9vw, 10rem);
  --shell: min(1380px, calc(100vw - 64px));
  --font-display: "Space Grotesk", "Aptos Display", "Segoe UI", sans-serif;
  --font-body: "Manrope", "Aptos", "Segoe UI", sans-serif;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
  scrollbar-gutter: stable;
}

body {
  margin: 0;
  background: var(--ivory);
  color: var(--graphite);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  text-rendering: optimizeLegibility;
  overflow-x: hidden;
}

body.modal-open,
body.menu-open {
  overflow: hidden;
}

::selection {
  background: var(--blue);
  color: var(--white);
}

img,
svg {
  display: block;
  max-width: 100%;
}

button,
input,
select,
textarea {
  color: inherit;
  font: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  cursor: pointer;
}

:focus-visible {
  outline: 3px solid var(--coral);
  outline-offset: 4px;
}

.skip-link {
  position: fixed;
  left: 20px;
  top: -100px;
  z-index: 999;
  padding: 12px 18px;
  background: var(--white);
  color: var(--graphite);
}

.skip-link:focus {
  top: 18px;
}

.section-shell {
  width: var(--shell);
  margin: 0 auto;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 2rem;
  color: var(--gray);
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  line-height: 1.2;
  text-transform: uppercase;
}

.eyebrow::before {
  width: 30px;
  height: 2px;
  background: currentColor;
  content: "";
}

.section-intro {
  display: grid;
  grid-template-columns: 0.5fr 1.5fr 0.75fr;
  gap: clamp(2rem, 5vw, 6rem);
  align-items: start;
  margin-bottom: clamp(4rem, 7vw, 7rem);
}

.section-intro .eyebrow {
  margin: 0;
}

.section-intro h2 {
  margin: -0.15em 0 0;
  max-width: 850px;
  font-family: var(--font-display);
  font-size: clamp(3rem, 6vw, 6.8rem);
  font-weight: 500;
  letter-spacing: -0.065em;
  line-height: 0.92;
}

.section-copy {
  margin: 0;
  max-width: 36rem;
  color: #555b65;
  font-size: 0.98rem;
}

.section-intro--light h2 {
  color: var(--ivory);
}

.section-intro--light .eyebrow,
.section-intro--light .section-copy {
  color: #aeb2bd;
}

.reveal {
  opacity: 1;
  transform: none;
}

.js .reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 700ms ease, transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

.js .reveal.is-visible {
  opacity: 1;
  transform: none;
}

.button {
  display: inline-flex;
  min-height: 52px;
  align-items: center;
  justify-content: center;
  gap: 22px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 2px;
  font-size: 0.83rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1;
  transition: background 180ms ease, color 180ms ease, transform 180ms ease;
}

.button:hover {
  transform: translateY(-2px);
}

.button svg,
.text-link svg,
.header-cta svg,
.mobile-nav svg,
.project-open svg,
.price-row > a svg {
  width: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.7;
  transition: transform 180ms ease;
}

.button:hover svg,
.text-link:hover svg,
.header-cta:hover svg,
.project-card button:hover .project-open svg,
.price-row > a:hover svg {
  transform: translateX(4px);
}

.button--blue {
  background: var(--blue);
  color: var(--white);
}

.button--blue:hover {
  background: #224be8;
}

.button--coral {
  background: var(--coral);
  color: var(--graphite);
}

.button--dark {
  background: var(--graphite);
  color: var(--ivory);
}

.button--outline-dark {
  border-color: var(--graphite);
}

.button--full {
  width: 100%;
}

.button.is-disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  border-bottom: 1px solid currentColor;
  padding: 5px 0;
  font-size: 0.84rem;
  font-weight: 700;
}

/* Header */
.site-header {
  position: fixed;
  z-index: 100;
  top: 0;
  left: 0;
  width: 100%;
  border-bottom: 1px solid rgba(244, 241, 233, 0.16);
  color: var(--ivory);
  transition: background 250ms ease, color 250ms ease, box-shadow 250ms ease;
}

.site-header.is-compact {
  background: rgba(244, 241, 233, 0.96);
  box-shadow: 0 10px 30px rgba(18, 20, 26, 0.06);
  color: var(--graphite);
  backdrop-filter: blur(14px);
}

.header-inner {
  display: grid;
  width: min(1500px, calc(100vw - 48px));
  height: 84px;
  grid-template-columns: 230px 1fr auto;
  gap: 2rem;
  align-items: center;
  margin: 0 auto;
  transition: height 250ms ease;
}

.site-header.is-compact .header-inner {
  height: 68px;
}

.brand-logo img {
  width: 172px;
  height: auto;
}

.site-header:not(.is-compact) .brand-logo img {
  filter: brightness(0) invert(1);
}

.desktop-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(1rem, 2vw, 2rem);
}

.desktop-nav a {
  position: relative;
  font-size: 0.75rem;
  font-weight: 600;
}

.desktop-nav a::after {
  position: absolute;
  right: 0;
  bottom: -8px;
  left: 0;
  height: 1px;
  background: currentColor;
  content: "";
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 180ms ease;
}

.desktop-nav a:hover::after {
  transform: scaleX(1);
}

.header-cta {
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  gap: 14px;
  padding: 0 16px;
  background: var(--coral);
  color: var(--graphite);
  font-size: 0.74rem;
  font-weight: 700;
}

.menu-toggle,
.mobile-nav {
  display: none;
}

/* Hero */
.hero {
  position: relative;
  min-height: 900px;
  padding: 148px max(32px, calc((100vw - 1500px) / 2)) 28px;
  background: var(--graphite);
  color: var(--ivory);
  overflow: hidden;
}

.hero::before {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(244, 241, 233, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(244, 241, 233, 0.045) 1px, transparent 1px);
  background-size: 80px 80px;
  content: "";
  mask-image: linear-gradient(to bottom, black, transparent 82%);
  pointer-events: none;
}

.hero-grid {
  position: relative;
  display: grid;
  max-width: 1500px;
  min-height: 680px;
  grid-template-columns: 1.02fr 0.98fr;
  gap: clamp(2rem, 5vw, 7rem);
  align-items: center;
  margin: 0 auto;
}

.hero-copy {
  position: relative;
  z-index: 2;
}

.hero-label {
  margin: 0 0 2rem;
  color: #a8abb5;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero h1 {
  margin: 0;
  max-width: 900px;
  font-family: var(--font-display);
  font-size: clamp(4.5rem, 7.3vw, 8.4rem);
  font-weight: 500;
  letter-spacing: -0.075em;
  line-height: 0.86;
}

.hero h1 span {
  color: var(--coral);
}

.hero h1 em {
  color: var(--blue);
  font-style: normal;
}

.hero-lead {
  max-width: 670px;
  margin: 2.5rem 0 0;
  color: #bbbfc8;
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-top: 2.5rem;
}

.hero-composition {
  position: relative;
  min-height: 620px;
  perspective: 1000px;
}

.hero-monogram {
  position: absolute;
  z-index: 3;
  top: 30px;
  left: 21%;
  display: flex;
  width: 280px;
  height: 330px;
  align-items: center;
  justify-content: center;
  background: var(--blue);
  transform: rotate(-4deg);
}

.hero-monogram::after {
  position: absolute;
  right: -18px;
  bottom: -18px;
  width: 100%;
  height: 100%;
  border: 1px solid var(--blue);
  content: "";
}

.hero-monogram img {
  width: 170px;
}

.hero-monogram small {
  position: absolute;
  bottom: 22px;
  left: 24px;
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}

.hero-type-sample {
  position: absolute;
  z-index: 4;
  top: 60px;
  right: 0;
  display: flex;
  width: 215px;
  height: 180px;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px;
  background: var(--ivory);
  color: var(--graphite);
  transform: rotate(3deg);
}

.hero-type-sample span {
  color: var(--coral);
  font-family: var(--font-display);
  font-size: 4.4rem;
  font-weight: 600;
  letter-spacing: -0.08em;
  line-height: 0.8;
}

.hero-type-sample b {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  line-height: 1.2;
}

.hero-swatches {
  position: absolute;
  z-index: 5;
  top: 255px;
  right: 16px;
  display: grid;
  width: 124px;
  grid-template-columns: repeat(4, 1fr);
  border: 4px solid var(--graphite);
  box-shadow: 0 0 0 1px rgba(244, 241, 233, 0.2);
}

.hero-swatches i {
  height: 72px;
}

.hero-swatches i:nth-child(1) { background: var(--ivory); }
.hero-swatches i:nth-child(2) { background: var(--blue); }
.hero-swatches i:nth-child(3) { background: var(--coral); }
.hero-swatches i:nth-child(4) { background: #8a8e98; }

.hero-site-fragment {
  position: absolute;
  z-index: 2;
  right: 0;
  bottom: 85px;
  width: 360px;
  height: 250px;
  padding: 24px;
  background: #d9d4c8;
  color: #252925;
  transform: rotate(2deg);
  overflow: hidden;
}

.hero-site-fragment small {
  font-size: 0.55rem;
  letter-spacing: 0.15em;
}

.hero-site-fragment b {
  position: absolute;
  z-index: 1;
  bottom: 25px;
  left: 24px;
  font-family: var(--font-display);
  font-size: 2.2rem;
  letter-spacing: -0.05em;
  line-height: 0.9;
}

.hero-site-fragment i {
  position: absolute;
  top: 40px;
  right: -25px;
  width: 230px;
  height: 185px;
  background:
    linear-gradient(115deg, transparent 46%, rgba(255,255,255,.42) 47% 53%, transparent 54%),
    #8f968c;
  clip-path: polygon(18% 0, 100% 12%, 86% 100%, 0 78%);
}

.hero-pulse {
  position: absolute;
  z-index: 6;
  bottom: 65px;
  left: -15px;
  display: flex;
  height: 130px;
  align-items: center;
  gap: 5px;
  transform: rotate(-5deg);
}

.hero-pulse i,
.wave i,
.mini-wave i,
.portrait-pulse i {
  width: 3px;
  height: calc(12px + (var(--n, 1) * 1px));
  background: var(--coral);
}

.hero-pulse i:nth-child(3n),
.wave i:nth-child(3n),
.mini-wave i:nth-child(3n),
.portrait-pulse i:nth-child(3n) { height: 58px; }
.hero-pulse i:nth-child(5n),
.wave i:nth-child(5n),
.mini-wave i:nth-child(5n),
.portrait-pulse i:nth-child(5n) { height: 86px; }
.hero-pulse i:nth-child(7n),
.wave i:nth-child(7n),
.mini-wave i:nth-child(7n),
.portrait-pulse i:nth-child(7n) { height: 34px; }

.hero-player {
  position: absolute;
  z-index: 7;
  right: 20px;
  bottom: 35px;
  display: grid;
  width: 320px;
  min-height: 72px;
  grid-template-columns: auto 1fr auto;
  gap: 14px;
  align-items: center;
  padding: 14px;
  border: 1px solid rgba(244, 241, 233, 0.3);
  background: var(--graphite);
}

.hero-player > a {
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: var(--coral);
  color: var(--graphite);
  font-size: 0.7rem;
}

.hero-player span {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.hero-player small {
  display: block;
  margin-top: 3px;
  color: var(--gray);
  font-size: 0.52rem;
}

.hero-player > i {
  width: 48px;
  height: 2px;
  background: var(--blue);
  box-shadow: 12px -8px 0 var(--blue), 25px 7px 0 var(--coral);
}

.hero-coordinate {
  position: absolute;
  top: 392px;
  left: 30px;
  color: var(--gray);
  font-size: 0.55rem;
  letter-spacing: 0.16em;
  transform: rotate(-90deg);
  transform-origin: left top;
}

.hero-footer {
  position: relative;
  display: flex;
  max-width: 1500px;
  justify-content: space-between;
  margin: 32px auto 0;
  padding-top: 22px;
  border-top: 1px solid var(--line-light);
  color: var(--gray);
  font-size: 0.61rem;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.hero-footer a {
  color: var(--ivory);
}

/* Studio intro */
.studio-intro {
  padding: var(--space) 0;
}

.intro-grid {
  display: grid;
  grid-template-columns: 0.45fr 1.2fr 0.9fr;
  gap: clamp(2rem, 5vw, 6rem);
  align-items: start;
}

.intro-grid .eyebrow {
  margin: 0;
}

.intro-grid h2 {
  margin: -0.1em 0 0;
  font-family: var(--font-display);
  font-size: clamp(3rem, 5vw, 6rem);
  font-weight: 500;
  letter-spacing: -0.06em;
  line-height: 0.95;
}

.intro-copy {
  padding-top: 0.4rem;
  color: #555a62;
  font-size: 1.05rem;
}

.intro-copy p {
  margin: 0 0 1.4rem;
}

.principles {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1.4fr;
  margin: clamp(5rem, 9vw, 9rem) 0 0;
  padding: 0;
  border-top: 1px solid var(--line);
  list-style: none;
}

.principles li {
  min-height: 230px;
  padding: 26px 28px;
  border-right: 1px solid var(--line);
}

.principles li:last-child {
  border-right: 0;
}

.principles span {
  color: var(--gray);
  font-size: 0.62rem;
}

.principles b {
  display: block;
  margin-top: 3.5rem;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 3vw, 3rem);
  font-weight: 500;
  letter-spacing: -0.05em;
}

.principles p {
  margin: 0;
  color: #6a6f78;
}

/* Services */
.services-section {
  padding: var(--space) 0;
  background: var(--white);
}

.services-editorial {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
}

.service-block {
  position: relative;
  min-height: 590px;
  padding: clamp(2rem, 4vw, 4.5rem);
  background: var(--white);
  overflow: hidden;
}

.service-heading {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 2rem;
  align-items: start;
}

.service-heading > span {
  color: var(--gray);
  font-family: var(--font-display);
  font-size: 0.72rem;
}

.service-heading h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 4vw, 4.8rem);
  font-weight: 500;
  letter-spacing: -0.06em;
  line-height: 0.9;
}

.service-heading img {
  width: 62px;
  height: 62px;
}

.service-block > p {
  max-width: 600px;
  margin: 3rem 0;
  color: #555a62;
  font-size: 1.05rem;
}

.service-block ul {
  display: grid;
  max-width: 700px;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  margin: 0 0 3rem;
  padding: 0;
  list-style: none;
}

.service-block li {
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
  font-size: 0.84rem;
}

.service-marca {
  grid-row: span 2;
  min-height: 1181px;
  background: var(--ivory);
}

.service-marca::after {
  position: absolute;
  right: -150px;
  bottom: -120px;
  width: 560px;
  height: 560px;
  border: 90px solid var(--coral);
  border-right-color: transparent;
  border-radius: 50%;
  content: "";
  opacity: 0.95;
  transform: rotate(26deg);
}

.service-marca .text-link {
  position: relative;
  z-index: 1;
}

.service-web {
  min-height: 580px;
  background: var(--graphite);
  color: var(--ivory);
}

.service-web > p {
  color: #b8bbc4;
}

.service-web li {
  border-color: var(--line-light);
}

.service-web .service-heading img {
  filter: brightness(0) invert(1);
}

.service-contenido {
  min-height: 600px;
  background:
    linear-gradient(90deg, transparent 49.7%, rgba(18,20,26,.08) 50%, transparent 50.3%),
    var(--blue);
  color: var(--white);
}

.service-contenido > p {
  color: rgba(255, 255, 255, 0.76);
}

.service-contenido li {
  border-color: rgba(255,255,255,.25);
}

.service-contenido .service-heading img {
  filter: brightness(0) invert(1);
}

.service-audio {
  grid-column: 1 / -1;
  min-height: 480px;
  background: var(--coral);
}

.service-audio .service-heading {
  grid-template-columns: auto 0.7fr auto;
}

.service-audio > p {
  max-width: 50%;
}

.service-audio ul {
  max-width: 62%;
  grid-template-columns: repeat(2, 1fr);
}

/* Audio */
.audio-section {
  position: relative;
  padding: var(--space) 0;
  background: var(--graphite);
  color: var(--ivory);
  overflow: hidden;
}

.audio-section::after {
  position: absolute;
  top: 33%;
  right: -200px;
  width: 600px;
  height: 600px;
  border: 1px solid rgba(49,94,255,.5);
  border-radius: 50%;
  box-shadow: inset 0 0 0 100px var(--graphite), inset 0 0 0 102px rgba(255,98,74,.45), inset 0 0 0 200px var(--graphite);
  content: "";
  pointer-events: none;
}

.audio-top {
  position: relative;
  z-index: 1;
}

.audio-statement {
  display: grid;
  grid-template-columns: 1fr 0.42fr;
  gap: 5rem;
  margin-left: 25%;
}

.audio-statement > p:first-child {
  margin: 0;
  color: #c9cbd2;
  font-size: clamp(1.15rem, 1.8vw, 1.65rem);
  line-height: 1.6;
}

.legal-note {
  margin: 0;
  padding-left: 22px;
  border-left: 2px solid var(--coral);
  color: #9da1ac;
  font-size: 0.78rem;
}

.visual-player {
  position: relative;
  z-index: 1;
  display: grid;
  min-height: 128px;
  grid-template-columns: auto minmax(190px, .7fr) 1fr auto;
  gap: 2rem;
  align-items: center;
  margin: 6rem 0;
  padding: 26px;
  border-top: 1px solid var(--line-light);
  border-bottom: 1px solid var(--line-light);
}

.player-button {
  width: 62px;
  height: 62px;
  border: 0;
  border-radius: 50%;
  background: var(--coral);
  color: var(--graphite);
  font-weight: 700;
}

.player-meta b,
.player-meta span {
  display: block;
}

.player-meta b {
  font-family: var(--font-display);
  font-size: 1rem;
}

.player-meta span {
  margin-top: 4px;
  color: var(--gray);
  font-size: 0.68rem;
}

.wave,
.mini-wave {
  display: flex;
  height: 70px;
  align-items: center;
  justify-content: center;
  gap: 5px;
  overflow: hidden;
}

.wave i {
  width: 2px;
  max-height: 55px;
  background: var(--blue);
}

.visual-player.is-playing .wave i {
  animation: wave 900ms ease-in-out infinite alternate;
  animation-delay: calc(var(--i, 1) * 20ms);
}

.visual-player time {
  color: var(--gray);
  font-family: var(--font-display);
  font-size: 0.7rem;
}

@keyframes wave {
  to { transform: scaleY(0.25); }
}

.audio-detail {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(4rem, 8vw, 10rem);
}

.style-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.style-cloud span {
  padding: 9px 13px;
  border: 1px solid var(--line-light);
  color: #d6d8de;
  font-size: 0.72rem;
}

.song-brief ol {
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line-light);
  list-style: none;
}

.song-brief li {
  display: grid;
  grid-template-columns: 60px 1fr;
  padding: 15px 0;
  border-bottom: 1px solid var(--line-light);
  font-family: var(--font-display);
  font-size: 1rem;
}

.song-brief li span {
  color: var(--coral);
  font-size: 0.62rem;
}

/* Portfolio */
.portfolio-section {
  padding: var(--space) 0;
  background: var(--ivory);
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 28px;
}

.project-card {
  min-width: 0;
}

.project-card--1 { grid-column: 1 / span 7; }
.project-card--2 { grid-column: 8 / span 5; margin-top: 8rem; }
.project-card--3 { grid-column: 1 / span 5; }
.project-card--4 { grid-column: 6 / span 7; margin-top: 4rem; }
.project-card--5 { grid-column: 3 / span 8; margin-top: 2rem; }

.project-card button {
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
}

.project-art {
  position: relative;
  width: 100%;
  min-height: 480px;
  overflow: hidden;
}

.project-card--2 .project-art,
.project-card--3 .project-art {
  min-height: 600px;
}

.project-card--5 .project-art {
  min-height: 520px;
}

.project-art::after {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(18,20,26,.1);
  content: "";
  pointer-events: none;
}

.project-card button .project-art > * {
  transition: transform 500ms cubic-bezier(.22,1,.36,1);
}

.project-card button:hover .project-art > * {
  transform: translateY(-5px);
}

.project-info {
  position: relative;
  padding: 20px 0 34px;
  border-bottom: 1px solid var(--line);
}

.project-kicker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #777c85;
  font-size: 0.58rem;
  font-style: normal;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.project-kicker span {
  color: var(--blue);
}

.project-kicker em {
  font-style: normal;
}

.project-info h3 {
  margin: 1.2rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.2vw, 3.6rem);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 1;
}

.project-info p {
  margin: .45rem 0 0;
  color: #6b7079;
  font-size: 0.75rem;
}

.project-open {
  position: absolute;
  right: 0;
  bottom: 36px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.7rem;
  font-weight: 700;
}

/* Bruma art */
.art-bruma {
  background: #d7c7b6;
}

.bruma-steam {
  position: absolute;
  top: -70px;
  left: 9%;
  width: 52%;
  height: 90%;
  border: 70px solid rgba(255,255,255,.28);
  border-right-color: transparent;
  border-radius: 50%;
  transform: rotate(-18deg);
}

.bruma-pack {
  position: absolute;
  z-index: 2;
  top: 14%;
  left: 10%;
  display: flex;
  width: 33%;
  height: 62%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #2e241e;
  color: #f5ede1;
  box-shadow: 18px 22px 0 rgba(46,36,30,.14);
  transform: rotate(-4deg);
}

.bruma-pack span {
  writing-mode: vertical-rl;
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 4rem);
  letter-spacing: .08em;
}

.bruma-pack i {
  position: absolute;
  bottom: 18px;
  font-size: .48rem;
  font-style: normal;
}

.bruma-menu {
  position: absolute;
  z-index: 3;
  top: 20%;
  right: 6%;
  display: grid;
  width: 46%;
  grid-template-columns: 1fr auto;
  gap: 14px;
  padding: 25px;
  background: #f5ede1;
  color: #2e241e;
  transform: rotate(3deg);
}

.bruma-menu b {
  grid-column: 1 / -1;
  margin-bottom: 12px;
  color: #b5573a;
  font-size: .55rem;
  letter-spacing: .12em;
}

.bruma-menu span,
.bruma-menu em {
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(46,36,30,.2);
  font-size: .68rem;
  font-style: normal;
}

.bruma-post {
  position: absolute;
  z-index: 4;
  right: 9%;
  bottom: 7%;
  padding: 15px;
  background: #b5573a;
  color: #f5ede1;
  font-family: var(--font-display);
  font-size: clamp(1rem, 2vw, 2rem);
  font-weight: 700;
  line-height: .85;
  transform: rotate(-6deg);
}

/* Norte art */
.art-norte {
  background: #a8ada4;
}

.norte-browser {
  position: absolute;
  top: 10%;
  left: -9%;
  width: 88%;
  height: 66%;
  background: #f6f3ed;
  box-shadow: 24px 28px 0 rgba(44,48,45,.12);
  transform: rotate(-2deg);
}

.browser-bar {
  display: flex;
  gap: 5px;
  height: 23px;
  align-items: center;
  padding: 0 9px;
  border-bottom: 1px solid #d6d2ca;
}

.browser-bar i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #6f746d;
}

.norte-room {
  position: relative;
  height: 72%;
  background:
    linear-gradient(125deg, transparent 51%, rgba(255,255,255,.55) 52% 57%, transparent 58%),
    linear-gradient(10deg, #7b8179 0 49%, #b9b8ae 50%);
  overflow: hidden;
}

.norte-room::after {
  position: absolute;
  top: 17%;
  right: 9%;
  width: 36%;
  height: 53%;
  background: #3e443e;
  box-shadow: inset 0 0 0 12px #82887f;
  content: "";
}

.norte-room span {
  position: absolute;
  z-index: 2;
  bottom: 10%;
  left: 8%;
  color: #f6f3ed;
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 3vw, 3rem);
  font-weight: 500;
  letter-spacing: -.06em;
  line-height: .85;
}

.norte-caption {
  display: flex;
  justify-content: space-between;
  padding: 11px 16px;
  font-size: .55rem;
}

.norte-caption b,
.norte-caption small {
  font-size: inherit;
}

.norte-phone {
  position: absolute;
  z-index: 3;
  right: 5%;
  bottom: 6%;
  width: 37%;
  height: 51%;
  padding: 16px;
  border: 5px solid #2c302d;
  border-radius: 24px;
  background: #d9d4c8;
  color: #2c302d;
  transform: rotate(4deg);
}

.norte-phone > span {
  font-family: var(--font-display);
  font-weight: 700;
}

.norte-phone > div {
  height: 43%;
  margin: 12px 0;
  background: linear-gradient(145deg, #4a514b 0 50%, #9b9e94 51%);
}

.norte-phone b {
  font-family: var(--font-display);
  font-size: clamp(.8rem, 1.8vw, 1.5rem);
  letter-spacing: -.04em;
  line-height: .95;
}

.norte-card {
  position: absolute;
  z-index: 4;
  right: 3%;
  top: 9%;
  width: 42%;
  padding: 13px;
  border-left: 5px solid #8c6d51;
  background: #f6f3ed;
  color: #2c302d;
  font-size: .55rem;
  font-weight: 700;
  letter-spacing: .1em;
  transform: rotate(8deg);
}

.norte-card small {
  display: block;
  margin-top: 20px;
  font-size: .42rem;
}

/* Lumbre art */
.art-lumbre {
  background: #4c1711;
}

.lumbre-sun {
  position: absolute;
  top: -17%;
  right: -25%;
  width: 95%;
  height: 75%;
  border-radius: 50%;
  background: #ef5a32;
}

.lumbre-sun::after {
  position: absolute;
  inset: 22%;
  border: 1px solid #f3c45a;
  border-radius: 50%;
  box-shadow: 0 0 0 28px rgba(243,196,90,.15), 0 0 0 56px rgba(243,196,90,.1);
  content: "";
}

.lumbre-phone {
  position: absolute;
  z-index: 2;
  top: 8%;
  left: 8%;
  display: flex;
  width: 52%;
  height: 79%;
  flex-direction: column;
  padding: 25px 20px;
  border: 6px solid #2b0c09;
  border-radius: 27px;
  background: #fff4df;
  color: #4c1711;
  transform: rotate(-3deg);
}

.lumbre-phone b {
  font-family: var(--font-display);
  font-size: 1.4rem;
  letter-spacing: .08em;
}

.lumbre-phone small {
  color: #ef5a32;
  font-size: .42rem;
  letter-spacing: .15em;
}

.food-illustration {
  position: relative;
  height: 36%;
  margin: 18px -20px;
  background: #f3c45a;
  overflow: hidden;
}

.food-illustration::before {
  position: absolute;
  top: 20%;
  left: 15%;
  width: 65%;
  height: 60%;
  border-radius: 50%;
  background: #fff4df;
  content: "";
}

.food-illustration i {
  position: absolute;
  z-index: 2;
  width: 26%;
  height: 35%;
  border-radius: 50%;
  background: #ef5a32;
}

.food-illustration i:nth-child(1) { top: 30%; left: 24%; }
.food-illustration i:nth-child(2) { top: 43%; left: 48%; background: #5f8a4b; }
.food-illustration i:nth-child(3) { top: 27%; left: 56%; background: #4c1711; }

.lumbre-phone > span,
.lumbre-phone > em {
  padding: 8px 0;
  border-bottom: 1px solid rgba(76,23,17,.2);
  font-size: .58rem;
  font-style: normal;
}

.lumbre-phone > em {
  position: absolute;
  right: 20px;
}

.lumbre-phone > em:last-child { bottom: 25px; }

.lumbre-qr {
  position: absolute;
  z-index: 4;
  right: 7%;
  bottom: 8%;
  display: grid;
  width: 37%;
  grid-template-columns: repeat(6, 1fr);
  padding: 13px 13px 38px;
  background: #fff4df;
  transform: rotate(5deg);
}

.lumbre-qr i {
  aspect-ratio: 1;
  background: #4c1711;
}

.lumbre-qr i:nth-child(3n),
.lumbre-qr i:nth-child(5n) { background: transparent; }

.lumbre-qr span {
  position: absolute;
  right: 10px;
  bottom: 10px;
  left: 10px;
  color: #4c1711;
  font-size: .35rem;
  font-weight: 700;
  letter-spacing: .08em;
}

/* Prisma art */
.art-prisma {
  background: #191a33;
}

.prisma-grid {
  position: absolute;
  top: 8%;
  left: 5%;
  display: grid;
  width: 62%;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  transform: rotate(-2deg);
}

.prisma-grid > * {
  display: flex;
  aspect-ratio: 1;
  align-items: center;
  justify-content: center;
  padding: 10px;
  font-style: normal;
  text-align: center;
}

.prisma-grid b { background: #6f5bff; color: white; font-family: var(--font-display); font-size: clamp(.6rem, 1.6vw, 1.25rem); line-height: .95; }
.prisma-grid span { background: #eee9df; color: #191a33; font-family: var(--font-display); font-size: 2rem; }
.prisma-grid i { background: #ff7455; color: #191a33; font-size: .55rem; font-weight: 700; letter-spacing: .1em; }
.prisma-grid em { background: #eee9df; color: #191a33; font-size: .5rem; }
.prisma-grid strong { background: #191a33; border: 1px solid #6f5bff; color: #eee9df; font-size: .65rem; line-height: 1; }
.prisma-grid small { background: #6f5bff; color: #eee9df; font-size: .55rem; }

.prisma-story {
  position: absolute;
  z-index: 2;
  top: 13%;
  right: 5%;
  display: flex;
  width: 28%;
  height: 66%;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px;
  background:
    radial-gradient(circle at 70% 30%, #ff7455 0 20%, transparent 21%),
    linear-gradient(135deg, #6f5bff 0 55%, #eee9df 56%);
  color: #191a33;
  box-shadow: 14px 16px 0 rgba(111,91,255,.25);
  transform: rotate(4deg);
}

.prisma-story span {
  font-size: .45rem;
  font-weight: 700;
}

.prisma-story b {
  color: #191a33;
  font-family: var(--font-display);
  font-size: clamp(.8rem, 1.8vw, 1.5rem);
  letter-spacing: -.04em;
  line-height: .95;
}

.prisma-story i {
  font-size: .42rem;
  font-style: normal;
}

.prisma-calendar {
  position: absolute;
  z-index: 3;
  right: 10%;
  bottom: 4%;
  display: grid;
  width: 41%;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  padding: 10px;
  background: #eee9df;
  color: #191a33;
  transform: rotate(-5deg);
}

.prisma-calendar b {
  grid-column: 1 / -1;
  font-family: var(--font-display);
  font-size: .65rem;
}

.prisma-calendar span {
  padding: 3px 0;
  font-size: .35rem;
  text-align: center;
}

.prisma-calendar span:nth-child(12),
.prisma-calendar span:nth-child(17) {
  background: #ff7455;
}

/* Carta art */
.art-carta {
  background:
    linear-gradient(90deg, rgba(244,241,233,.05) 1px, transparent 1px),
    linear-gradient(rgba(244,241,233,.05) 1px, transparent 1px),
    #172443;
  background-size: 36px 36px;
}

.carta-cover {
  position: absolute;
  z-index: 2;
  top: 8%;
  left: 9%;
  width: 39%;
  aspect-ratio: 1;
  padding: 24px;
  background:
    radial-gradient(circle at 70% 24%, #ff806a 0 5%, transparent 5.5%),
    radial-gradient(circle at 70% 24%, transparent 0 16%, #315eff 16.5% 19%, transparent 19.5%),
    radial-gradient(circle at 70% 24%, transparent 0 28%, #ff806a 28.5% 30%, transparent 30.5%),
    #f1eadb;
  color: #172443;
  box-shadow: 24px 26px 0 rgba(49,94,255,.35);
  transform: rotate(-4deg);
}

.carta-cover small {
  font-size: .42rem;
  letter-spacing: .1em;
}

.carta-cover b {
  position: absolute;
  bottom: 28%;
  left: 24px;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3.5vw, 3.6rem);
  letter-spacing: -.07em;
  line-height: .78;
}

.carta-cover span {
  position: absolute;
  bottom: 20px;
  left: 24px;
  font-size: .52rem;
}

.carta-player {
  position: absolute;
  z-index: 3;
  right: 6%;
  bottom: 13%;
  display: grid;
  width: 56%;
  grid-template-columns: auto 1fr;
  gap: 15px;
  align-items: center;
  padding: 18px;
  border: 1px solid rgba(241,234,219,.4);
  background: rgba(23,36,67,.94);
  color: #f1eadb;
}

.play-mark {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 50%;
  background: #ff806a;
  color: #172443;
  font-size: .65rem;
}

.carta-player b,
.carta-player small {
  display: block;
}

.carta-player b { font-size: .6rem; }
.carta-player small { color: #9ca7bc; font-size: .45rem; }

.mini-wave {
  grid-column: 1 / -1;
  height: 32px;
  justify-content: stretch;
}

.mini-wave i {
  width: 2px;
  max-height: 28px;
  background: #315eff;
  flex: 1;
}

.carta-orbit {
  position: absolute;
  top: -15%;
  right: -10%;
  width: 54%;
  aspect-ratio: 1;
  border: 1px solid rgba(255,128,106,.45);
  border-radius: 50%;
}

.carta-orbit i {
  position: absolute;
  inset: 18%;
  border: 1px solid rgba(49,94,255,.6);
  border-radius: 50%;
}

.carta-orbit i:last-child {
  inset: 37%;
  background: #ff806a;
  border: 0;
}

.project-art--large {
  min-height: 620px;
}

/* Project modal */
.modal-backdrop {
  position: fixed;
  z-index: 500;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 30px;
  background: rgba(18,20,26,.88);
  backdrop-filter: blur(10px);
  overflow-y: auto;
}

.project-modal {
  position: relative;
  display: grid;
  width: min(1260px, 100%);
  max-height: calc(100vh - 60px);
  grid-template-columns: 1.35fr .85fr;
  background: var(--ivory);
  box-shadow: 0 30px 100px rgba(0,0,0,.35);
  overflow-y: auto;
}

.modal-close {
  position: absolute;
  z-index: 4;
  top: 16px;
  right: 16px;
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: var(--graphite);
  color: var(--ivory);
  font-size: 1.5rem;
}

.modal-visual {
  min-height: 100%;
  background: var(--graphite);
}

.modal-visual .project-art {
  height: 100%;
  min-height: 760px;
}

.modal-copy {
  padding: clamp(2rem, 5vw, 5rem);
}

.modal-copy h2 {
  margin: 2rem 0 .4rem;
  font-family: var(--font-display);
  font-size: clamp(3rem, 5vw, 5.5rem);
  font-weight: 500;
  letter-spacing: -.07em;
  line-height: .9;
}

.modal-category {
  color: #6b7079;
  font-size: .75rem;
}

.modal-copy dl {
  margin: 3rem 0;
}

.modal-copy dl div {
  padding: 16px 0;
  border-top: 1px solid var(--line);
}

.modal-copy dt {
  margin-bottom: 7px;
  color: var(--blue);
  font-size: .6rem;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.modal-copy dd {
  margin: 0;
  color: #565b64;
  font-size: .85rem;
}

.deliverables {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 2rem;
}

.deliverables span {
  padding: 7px 9px;
  border: 1px solid var(--line);
  font-size: .63rem;
}

/* Pricing */
.pricing-section {
  padding: var(--space) 0;
  background: var(--white);
}

.pricing-list {
  border-top: 1px solid var(--graphite);
}

.price-row {
  position: relative;
  display: grid;
  min-height: 230px;
  grid-template-columns: 70px 1fr .8fr 1.4fr 60px;
  gap: 2rem;
  align-items: center;
  padding: 30px 0;
  border-bottom: 1px solid var(--line);
}

.price-row.is-featured::before {
  position: absolute;
  inset: 8px -22px;
  z-index: 0;
  background: var(--ivory);
  content: "";
}

.price-row > * {
  position: relative;
  z-index: 1;
}

.price-index {
  color: var(--gray);
  font-size: .62rem;
}

.price-name small,
.price-value small {
  color: var(--blue);
  font-size: .56rem;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.price-name h3 {
  margin: .5rem 0 0;
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3vw, 3.2rem);
  font-weight: 500;
  letter-spacing: -.055em;
  line-height: 1;
}

.price-value strong,
.price-value span {
  display: block;
}

.price-value strong {
  margin-top: .4rem;
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 2.6vw, 3rem);
  font-weight: 500;
  letter-spacing: -.05em;
  line-height: 1;
}

.price-value span {
  margin-top: .3rem;
  color: var(--gray);
  font-size: .6rem;
}

.price-row ul {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.price-row li {
  position: relative;
  padding-left: 12px;
  color: #5d626b;
  font-size: .67rem;
}

.price-row li::before {
  position: absolute;
  top: .75em;
  left: 0;
  width: 4px;
  height: 4px;
  background: var(--coral);
  content: "";
}

.price-row > a {
  display: grid;
  width: 50px;
  height: 50px;
  place-items: center;
  border: 1px solid var(--graphite);
  border-radius: 50%;
  transition: background 180ms ease, color 180ms ease;
}

.price-row > a:hover {
  background: var(--graphite);
  color: var(--ivory);
}

.pricing-note {
  max-width: 640px;
  margin: 2rem 0 0 auto;
  color: #6d727c;
  font-size: .72rem;
}

/* Quote */
.quote-section {
  padding: var(--space) 0;
  background: var(--graphite);
  color: var(--ivory);
}

.quote-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(320px, .65fr);
  gap: clamp(3rem, 6vw, 8rem);
  align-items: start;
}

.quote-form fieldset {
  margin: 0 0 4.5rem;
  padding: 0;
  border: 0;
}

.quote-form legend {
  display: flex;
  align-items: center;
  gap: 18px;
  width: 100%;
  margin-bottom: 2rem;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line-light);
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 500;
}

.quote-form legend span {
  color: var(--coral);
  font-size: .65rem;
}

.service-selector {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-bottom: 2.5rem;
  border: 1px solid var(--line-light);
}

.service-selector label {
  min-width: 0;
  border-right: 1px solid var(--line-light);
}

.service-selector label:last-child {
  border-right: 0;
}

.service-selector input {
  position: absolute;
  opacity: 0;
}

.service-selector span {
  display: flex;
  min-height: 92px;
  align-items: flex-end;
  padding: 14px;
  color: #b6bac4;
  font-size: .69rem;
  cursor: pointer;
}

.service-selector input:checked + span {
  background: var(--blue);
  color: var(--white);
}

.service-selector input:focus-visible + span,
.check-grid input:focus-visible + span {
  outline: 3px solid var(--coral);
  outline-offset: -3px;
}

.field-label {
  color: var(--gray);
  font-size: .67rem;
}

.check-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 18px;
}

.check-grid label {
  position: relative;
}

.check-grid input {
  position: absolute;
  opacity: 0;
}

.check-grid span {
  display: flex;
  min-height: 48px;
  align-items: center;
  padding: 10px 6px 10px 34px;
  border-bottom: 1px solid var(--line-light);
  color: #c2c5cc;
  cursor: pointer;
  font-size: .76rem;
}

.check-grid span::before {
  position: absolute;
  left: 6px;
  width: 14px;
  height: 14px;
  border: 1px solid #737884;
  content: "";
}

.check-grid input:checked + span::before {
  border-color: var(--coral);
  background: var(--coral);
  box-shadow: inset 0 0 0 3px var(--graphite);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.form-grid--three {
  grid-template-columns: repeat(3, 1fr);
}

.form-grid label {
  min-width: 0;
  color: #aeb2bc;
  font-size: .68rem;
  font-weight: 600;
}

.form-grid input,
.form-grid select,
.form-grid textarea {
  display: block;
  width: 100%;
  margin-top: 8px;
  padding: 13px 12px;
  border: 0;
  border-bottom: 1px solid #646975;
  border-radius: 0;
  background: rgba(255,255,255,.045);
  color: var(--ivory);
  font-size: .82rem;
  outline: 0;
}

.form-grid input:focus,
.form-grid select:focus,
.form-grid textarea:focus {
  border-color: var(--coral);
  background: rgba(255,255,255,.075);
}

.form-grid input[aria-invalid="true"],
.form-grid textarea[aria-invalid="true"] {
  border-color: var(--coral);
}

.form-grid select option {
  background: var(--graphite);
}

.form-grid textarea {
  min-height: 120px;
  resize: vertical;
}

.form-span {
  grid-column: 1 / -1;
}

.field-error {
  display: block;
  margin-top: 7px;
  color: #ff8a78;
  font-weight: 500;
}

.quote-summary {
  position: sticky;
  top: 100px;
  padding: 32px;
  border-top: 5px solid var(--coral);
  background: var(--ivory);
  color: var(--graphite);
}

.quote-summary .eyebrow {
  margin-bottom: 1.5rem;
}

.quote-summary h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.3vw, 3.6rem);
  font-weight: 500;
  letter-spacing: -.06em;
  line-height: .95;
}

.estimate {
  margin: 2rem 0;
  padding: 20px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.estimate span,
.estimate strong,
.estimate small {
  display: block;
}

.estimate span,
.estimate small {
  color: #6e737c;
  font-size: .62rem;
}

.estimate strong {
  margin: .55rem 0;
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 2vw, 2rem);
  letter-spacing: -.04em;
}

.estimate strong i {
  color: var(--coral);
  font-style: normal;
}

.quote-summary dl {
  margin: 0 0 2rem;
}

.quote-summary dl div {
  display: flex;
  justify-content: space-between;
  padding: 9px 0;
  border-bottom: 1px solid var(--line);
  font-size: .66rem;
  text-transform: capitalize;
}

.quote-summary dd {
  margin: 0;
  font-weight: 700;
}

.summary-alert {
  padding: 10px;
  border-left: 3px solid var(--coral);
  background: rgba(255,98,74,.1);
  font-size: .67rem;
}

.summary-feedback {
  min-height: 0;
}

.summary-alert.is-success {
  border-color: #2f7a55;
  background: rgba(47, 122, 85, .1);
}

.summary-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-bottom: 12px;
  border: 1px solid var(--line);
}

.summary-actions button,
.summary-actions a {
  display: grid;
  min-height: 45px;
  place-items: center;
  padding: 6px;
  border: 0;
  border-right: 1px solid var(--line);
  background: transparent;
  font-size: .58rem;
  font-weight: 700;
  text-align: center;
}

.summary-actions > *:last-child {
  border-right: 0;
}

.summary-actions button:hover,
.summary-actions a:hover {
  background: var(--graphite);
  color: var(--ivory);
}

.privacy-note {
  margin: 14px 0 0;
  color: #777c85;
  font-size: .56rem;
  text-align: center;
}

/* Process */
.process-section {
  padding: var(--space) 0;
}

.process-line {
  margin: 0;
  padding: 0;
  list-style: none;
}

.process-line li {
  display: grid;
  grid-template-columns: .45fr 1.55fr;
  gap: 3rem;
  min-height: 190px;
}

.process-marker {
  position: relative;
  display: flex;
  justify-content: flex-end;
  padding-right: 52px;
  color: var(--blue);
  font-size: .68rem;
}

.process-marker::after {
  position: absolute;
  top: 10px;
  right: 14px;
  bottom: -10px;
  width: 1px;
  background: var(--line);
  content: "";
}

.process-line li:last-child .process-marker::after {
  bottom: 60%;
}

.process-marker i {
  position: absolute;
  z-index: 1;
  top: 4px;
  right: 7px;
  width: 15px;
  height: 15px;
  border: 3px solid var(--ivory);
  border-radius: 50%;
  background: var(--coral);
  box-shadow: 0 0 0 1px var(--coral);
}

.process-line li > div:last-child {
  display: grid;
  grid-template-columns: .8fr 1fr;
  gap: 3rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid var(--line);
}

.process-line h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 3vw, 3.2rem);
  font-weight: 500;
  letter-spacing: -.055em;
  line-height: 1;
}

.process-line p {
  max-width: 520px;
  margin: 0;
  color: #666b74;
  font-size: .9rem;
}

/* About */
.about-section {
  padding: var(--space) 0;
  background: var(--blue);
  color: var(--white);
}

.about-layout {
  display: grid;
  grid-template-columns: .95fr 1.05fr;
  gap: clamp(4rem, 8vw, 10rem);
  align-items: center;
}

.about-portrait {
  position: relative;
  min-height: 680px;
  background: var(--graphite);
  overflow: hidden;
}

.portrait-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(244,241,233,.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(244,241,233,.08) 1px, transparent 1px);
  background-size: 54px 54px;
}

.portrait-profile {
  position: absolute;
  top: 15%;
  left: 22%;
  width: 56%;
  height: 62%;
  border: 2px solid var(--ivory);
  border-right-color: transparent;
  border-radius: 50%;
  transform: rotate(-18deg);
}

.portrait-profile::before {
  position: absolute;
  top: 18%;
  right: 4%;
  width: 32%;
  height: 26%;
  border-top: 2px solid var(--coral);
  border-right: 2px solid var(--coral);
  content: "";
  transform: rotate(34deg);
}

.portrait-profile::after {
  position: absolute;
  right: 2%;
  bottom: 23%;
  width: 42%;
  height: 1px;
  background: var(--ivory);
  content: "";
  transform: rotate(-18deg);
}

.portrait-profile i {
  position: absolute;
  top: 35%;
  right: 14%;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--coral);
}

.portrait-profile span {
  position: absolute;
  right: -15%;
  bottom: 8%;
  width: 48%;
  height: 45%;
  border-left: 2px solid var(--blue);
  border-radius: 50%;
}

.portrait-pulse {
  position: absolute;
  right: 7%;
  bottom: 15%;
  display: flex;
  height: 100px;
  align-items: center;
  gap: 5px;
}

.portrait-pulse i {
  max-height: 72px;
  background: var(--coral);
}

.portrait-label {
  position: absolute;
  bottom: 28px;
  left: 28px;
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -.04em;
  line-height: .9;
}

.about-copy .eyebrow {
  color: rgba(255,255,255,.72);
}

.about-copy h2 {
  margin: 0 0 2.5rem;
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 6vw, 7rem);
  font-weight: 500;
  letter-spacing: -.07em;
  line-height: .88;
}

.about-copy > p {
  max-width: 660px;
  color: rgba(255,255,255,.82);
  font-size: 1.05rem;
}

.about-copy ul {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 3rem 0 0;
  padding: 0;
  border-top: 1px solid rgba(255,255,255,.3);
  list-style: none;
}

.about-copy li {
  display: grid;
  min-height: 74px;
  grid-template-columns: 36px 1fr;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,.3);
  font-size: .76rem;
}

.about-copy li:nth-child(odd) {
  border-right: 1px solid rgba(255,255,255,.3);
}

.about-copy li span {
  color: rgba(255,255,255,.55);
  font-size: .55rem;
}

/* FAQ */
.faq-section {
  padding: var(--space) 0;
}

.faq-layout {
  display: grid;
  grid-template-columns: .75fr 1.25fr;
  gap: clamp(4rem, 8vw, 10rem);
  align-items: start;
}

.faq-heading {
  position: sticky;
  top: 110px;
}

.faq-heading h2 {
  margin: 0 0 2rem;
  font-family: var(--font-display);
  font-size: clamp(3rem, 5vw, 5.5rem);
  font-weight: 500;
  letter-spacing: -.065em;
  line-height: .92;
}

.faq-heading > p:not(.eyebrow) {
  max-width: 420px;
  color: #656a73;
}

.faq-heading .text-link {
  margin-top: 2rem;
}

.faq-list {
  border-top: 1px solid var(--graphite);
}

.faq-list details {
  border-bottom: 1px solid var(--line);
}

.faq-list summary {
  display: grid;
  min-height: 82px;
  grid-template-columns: 52px 1fr 24px;
  align-items: center;
  cursor: pointer;
  font-family: var(--font-display);
  font-size: 1.05rem;
  list-style: none;
}

.faq-list summary::-webkit-details-marker {
  display: none;
}

.faq-list summary > span {
  color: var(--gray);
  font-size: .58rem;
}

.faq-list summary i {
  position: relative;
  width: 18px;
  height: 18px;
}

.faq-list summary i::before,
.faq-list summary i::after {
  position: absolute;
  top: 8px;
  left: 2px;
  width: 14px;
  height: 1px;
  background: var(--graphite);
  content: "";
  transition: transform 180ms ease;
}

.faq-list summary i::after {
  transform: rotate(90deg);
}

.faq-list details[open] summary i::after {
  transform: rotate(0);
}

.faq-list details[open] summary {
  color: var(--blue);
}

.faq-list details p {
  margin: 0;
  padding: 0 40px 28px 52px;
  color: #666b74;
  font-size: .86rem;
}

/* Contact */
.contact-section {
  background: var(--coral);
  color: var(--graphite);
  overflow: hidden;
}

.contact-marquee {
  width: max-content;
  padding: 25px 0;
  border-bottom: 1px solid rgba(18,20,26,.22);
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 4.5rem);
  font-weight: 600;
  letter-spacing: -.05em;
  line-height: 1;
  white-space: nowrap;
  transform: translateX(-2%);
}

.contact-layout {
  display: grid;
  grid-template-columns: .85fr 1.15fr;
  gap: clamp(4rem, 8vw, 10rem);
  padding-top: var(--space);
  padding-bottom: var(--space);
}

.contact-copy h2 {
  margin: 0 0 2rem;
  font-family: var(--font-display);
  font-size: clamp(3.6rem, 6vw, 7rem);
  font-weight: 500;
  letter-spacing: -.075em;
  line-height: .87;
}

.contact-copy > p {
  max-width: 520px;
}

.contact-copy .eyebrow {
  color: rgba(18,20,26,.68);
}

.contact-direct {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  margin-top: 3rem;
}

.contact-direct span {
  font-size: .65rem;
}

.contact-direct a {
  border-bottom: 1px solid currentColor;
  font-family: var(--font-display);
  font-size: 1.1rem;
}

.contact-form {
  padding: clamp(2rem, 4vw, 4.5rem);
  background: var(--ivory);
}

.honeypot {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  margin: -1px !important;
  padding: 0 !important;
  border: 0 !important;
  clip: rect(0 0 0 0) !important;
  clip-path: inset(50%) !important;
  overflow: hidden !important;
  white-space: nowrap !important;
}

.contact-form .form-grid label {
  color: #60656e;
}

.contact-form .form-grid input,
.contact-form .form-grid select,
.contact-form .form-grid textarea {
  border-color: #a6a8ab;
  background: transparent;
  color: var(--graphite);
}

.contact-form .form-grid select option {
  background: var(--white);
}

.consent {
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 10px;
  margin: 24px 0;
  color: #61666f;
  font-size: .65rem;
}

.consent input {
  width: 16px;
  height: 16px;
  accent-color: var(--blue);
}

.consent a {
  border-bottom: 1px solid currentColor;
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.form-status {
  padding: 12px;
  border-left: 3px solid var(--blue);
  background: rgba(49,94,255,.08);
  font-size: .7rem;
}

.form-status.is-error {
  border-color: #b2281c;
  background: rgba(178,40,28,.08);
}

.form-status.is-ready {
  border-color: #2f7a55;
  background: rgba(47,122,85,.08);
}

.turnstile-shell {
  width: 100%;
  min-height: 74px;
  margin: 20px 0;
  padding: 12px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}

.turnstile-widget {
  width: 100%;
  min-height: 1px;
}

.turnstile-shell p {
  margin: 6px 0 0;
  color: #61666f;
  font-size: .65rem;
}

.turnstile-shell.is-error {
  border-color: rgba(178,40,28,.45);
}

.contact-form button:disabled {
  cursor: not-allowed;
  opacity: .58;
}

.contact-fallback {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  align-items: center;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  font-size: .68rem;
}

.contact-fallback button,
.contact-fallback a {
  padding: 0;
  border: 0;
  border-bottom: 1px solid currentColor;
  background: transparent;
  font-weight: 700;
}

.contact-fallback span {
  width: 100%;
  color: #61666f;
}

.integration-note {
  display: block;
  margin-top: 15px;
  color: #777c85;
  font-size: .58rem;
}

/* Footer */
.site-footer {
  padding: 70px max(32px, calc((100vw - 1500px) / 2)) 24px;
  background: var(--graphite);
  color: var(--ivory);
}

.footer-top {
  display: grid;
  max-width: 1500px;
  grid-template-columns: 1.6fr repeat(3, .65fr);
  gap: 4rem;
  margin: 0 auto 70px;
}

.footer-top > div {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.footer-top > div:first-child p {
  max-width: 300px;
  color: #9ea2ac;
  font-size: .8rem;
}

.footer-top > div > span {
  margin-bottom: 10px;
  color: #7f848f;
  font-size: .58rem;
  font-weight: 700;
  letter-spacing: .15em;
  text-transform: uppercase;
}

.footer-top a {
  color: #c4c7ce;
  font-size: .72rem;
}

.footer-top a:hover {
  color: var(--coral);
}

.footer-bottom {
  display: grid;
  max-width: 1500px;
  grid-template-columns: 1fr auto 1fr;
  gap: 2rem;
  align-items: center;
  margin: 0 auto;
  padding-top: 22px;
  border-top: 1px solid var(--line-light);
  color: #858a94;
  font-size: .6rem;
}

.footer-bottom p {
  margin: 0;
}

.footer-bottom > div {
  display: flex;
  gap: 20px;
}

.footer-bottom > span {
  text-align: right;
}

.floating-whatsapp {
  position: fixed;
  z-index: 80;
  right: 22px;
  bottom: 22px;
  display: flex;
  min-height: 48px;
  align-items: center;
  gap: 10px;
  padding: 7px 15px 7px 7px;
  border: 1px solid rgba(255,255,255,.35);
  border-radius: 30px;
  background: var(--graphite);
  color: var(--ivory);
  box-shadow: 0 10px 30px rgba(18,20,26,.18);
  font-size: .65rem;
  font-weight: 700;
}

.floating-whatsapp span {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 50%;
  background: var(--coral);
  color: var(--graphite);
  font-size: .55rem;
}

.floating-whatsapp em {
  font-style: normal;
}

/* Legal pages */
.legal-page {
  min-height: 100vh;
  padding-bottom: 100px;
  background: var(--ivory);
}

.legal-header {
  display: flex;
  min-height: 88px;
  align-items: center;
  justify-content: space-between;
  padding: 0 max(28px, calc((100vw - 1180px) / 2));
  background: var(--graphite);
  color: var(--ivory);
  font-size: .72rem;
}

.legal-page article {
  width: min(820px, calc(100vw - 48px));
  margin: 0 auto;
  padding-top: clamp(4rem, 8vw, 8rem);
}

.legal-page h1 {
  margin: 0 0 3rem;
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 7vw, 7rem);
  font-weight: 500;
  letter-spacing: -.075em;
  line-height: .9;
}

.legal-page h2 {
  margin: 3rem 0 .8rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: -.035em;
}

.legal-page p {
  color: #5c616a;
}

.legal-page a:not(.legal-header a) {
  color: var(--blue);
  text-decoration: underline;
}

.legal-warning {
  padding: 18px 20px;
  border-left: 4px solid var(--coral);
  background: var(--white);
  color: var(--graphite) !important;
}

.legal-pending {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  margin: 2rem 0 0;
  background: var(--line);
}

.legal-pending div {
  padding: 14px;
  background: var(--white);
}

.legal-pending dt {
  color: #777c85;
  font-size: .58rem;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.legal-pending dd {
  margin: 5px 0 0;
  font-size: .76rem;
}

/* 404 */
.not-found-page {
  position: relative;
  display: grid;
  min-height: 100vh;
  align-content: space-between;
  padding: 34px max(28px, calc((100vw - 1380px) / 2)) 56px;
  background: var(--graphite);
  color: var(--ivory);
  overflow: hidden;
}

.not-found-logo {
  position: relative;
  z-index: 2;
  width: 188px;
}

.not-found-copy {
  position: relative;
  z-index: 2;
  max-width: 900px;
  padding: 10vh 0;
}

.not-found-copy h1 {
  max-width: 900px;
  margin: 0 0 2rem;
  font-family: var(--font-display);
  font-size: clamp(4rem, 9vw, 9rem);
  font-weight: 500;
  letter-spacing: -.075em;
  line-height: .86;
}

.not-found-copy > p:not(.eyebrow) {
  margin: 0 0 2rem;
  color: #b8bbc4;
}

.not-found-pulse {
  position: absolute;
  right: -4vw;
  bottom: 8vh;
  display: flex;
  height: 180px;
  align-items: center;
  gap: 8px;
  opacity: .25;
}

.not-found-pulse i {
  width: 4px;
  height: calc(12px + (var(--pulse-height, 1) * 8px));
  background: var(--coral);
}

.not-found-pulse i:nth-child(3n) { height: 90px; }
.not-found-pulse i:nth-child(5n) { height: 150px; background: var(--blue); }

/* Responsive */
@media (max-width: 1180px) {
  :root {
    --shell: min(100% - 48px, 1100px);
  }

  .header-inner {
    grid-template-columns: 190px 1fr auto;
  }

  .desktop-nav {
    gap: 1rem;
  }

  .desktop-nav a {
    font-size: .68rem;
  }

  .hero {
    min-height: 820px;
  }

  .hero-grid {
    grid-template-columns: 1.15fr .85fr;
    gap: 2rem;
  }

  .hero h1 {
    font-size: clamp(4rem, 7.5vw, 6.8rem);
  }

  .hero-composition {
    min-height: 580px;
    transform: scale(.92);
    transform-origin: center right;
  }

  .section-intro {
    grid-template-columns: .42fr 1.25fr .65fr;
    gap: 2rem;
  }

  .service-heading {
    grid-template-columns: auto 1fr;
  }

  .service-heading img {
    position: absolute;
    top: 30px;
    right: 30px;
  }

  .service-audio .service-heading {
    grid-template-columns: auto 1fr;
  }

  .quote-layout {
    gap: 3rem;
  }

  .form-grid--three {
    grid-template-columns: 1fr 1fr;
  }

  .price-row {
    grid-template-columns: 50px 1fr .8fr 1.35fr 50px;
    gap: 1.2rem;
  }
}

@media (max-width: 940px) {
  :root {
    --space: 6rem;
  }

  .desktop-nav,
  .header-cta {
    display: none;
  }

  .header-inner {
    grid-template-columns: 1fr auto;
  }

  .menu-toggle {
    display: flex;
    width: 46px;
    height: 46px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;
    border: 1px solid currentColor;
    background: transparent;
    color: inherit;
  }

  .menu-toggle span {
    width: 20px;
    height: 1px;
    background: currentColor;
    transition: transform 180ms ease;
  }

  .menu-toggle.is-open span:first-child {
    transform: translateY(4px) rotate(45deg);
  }

  .menu-toggle.is-open span:last-child {
    transform: translateY(-4px) rotate(-45deg);
  }

  .mobile-nav {
    display: grid;
    max-height: 0;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    background: var(--ivory);
    color: var(--graphite);
    opacity: 0;
    pointer-events: none;
    visibility: hidden;
    overflow: hidden;
    transition: max-height 250ms ease, opacity 180ms ease;
  }

  .mobile-nav.is-open {
    max-height: 320px;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    opacity: 1;
    pointer-events: auto;
    visibility: visible;
  }

  .mobile-nav a {
    min-height: 58px;
    padding: 18px 24px;
    border-right: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    font-size: .73rem;
  }

  .mobile-nav a:last-child {
    display: flex;
    align-items: center;
    gap: 12px;
    background: var(--coral);
  }

  .hero {
    min-height: auto;
    padding-top: 140px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-copy {
    max-width: 760px;
  }

  .hero h1 {
    font-size: clamp(4.4rem, 12vw, 7.5rem);
  }

  .hero-composition {
    width: min(700px, 100%);
    min-height: 560px;
    margin: 2rem auto 0;
    transform: none;
  }

  .section-intro {
    grid-template-columns: 1fr 2fr;
  }

  .section-intro .section-copy {
    grid-column: 2;
  }

  .section-intro h2 {
    font-size: clamp(3.5rem, 9vw, 6rem);
  }

  .intro-grid {
    grid-template-columns: 1fr 2fr;
  }

  .intro-copy {
    grid-column: 2;
  }

  .principles {
    grid-template-columns: 1fr 1fr;
  }

  .principles li:last-child {
    grid-column: 1 / -1;
    border-top: 1px solid var(--line);
  }

  .services-editorial {
    grid-template-columns: 1fr;
  }

  .service-marca {
    grid-row: auto;
    min-height: 650px;
  }

  .service-audio {
    grid-column: auto;
  }

  .service-audio > p,
  .service-audio ul {
    max-width: 100%;
  }

  .audio-statement {
    grid-template-columns: 1fr 1fr;
    margin-left: 0;
  }

  .visual-player {
    grid-template-columns: auto 1fr auto;
  }

  .wave {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .project-card--1,
  .project-card--4,
  .project-card--5 {
    grid-column: 1 / span 7;
  }

  .project-card--2,
  .project-card--3 {
    grid-column: 8 / span 5;
  }

  .project-card--2,
  .project-card--4 {
    margin-top: 5rem;
  }

  .project-card--3,
  .project-card--5 {
    margin-top: 0;
  }

  .project-art,
  .project-card--2 .project-art,
  .project-card--3 .project-art {
    min-height: 480px;
  }

  .price-row {
    grid-template-columns: 40px 1fr 1fr 50px;
  }

  .price-row ul {
    grid-column: 2 / span 2;
  }

  .quote-layout {
    grid-template-columns: 1fr;
  }

  .quote-summary {
    position: static;
  }

  .about-layout,
  .faq-layout,
  .contact-layout {
    grid-template-columns: 1fr;
  }

  .about-portrait {
    min-height: 560px;
  }

  .faq-heading {
    position: static;
  }

  .faq-heading > p:not(.eyebrow) {
    max-width: 620px;
  }

  .project-modal {
    grid-template-columns: 1fr;
  }

  .modal-visual {
    min-height: 540px;
  }

  .modal-visual .project-art {
    min-height: 540px;
  }

  .footer-top {
    grid-template-columns: 1.4fr 1fr 1fr;
  }

  .footer-top > div:last-child {
    grid-column: 2;
  }

  .footer-bottom {
    grid-template-columns: 1fr auto;
  }

  .footer-bottom > span {
    grid-column: 1 / -1;
    text-align: left;
  }
}

@media (max-width: 680px) {
  :root {
    --shell: calc(100% - 32px);
    --space: 5rem;
  }

  html {
    scroll-padding-top: 76px;
  }

  .header-inner {
    width: calc(100vw - 28px);
    height: 72px;
  }

  .brand-logo img {
    width: 148px;
  }

  .mobile-nav {
    grid-template-columns: 1fr 1fr;
  }

  .mobile-nav a {
    padding: 16px;
  }

  .hero {
    min-height: 100svh;
    padding: 118px 16px 22px;
  }

  .hero::before {
    background-size: 48px 48px;
  }

  .hero-label {
    max-width: 290px;
    margin-bottom: 1.4rem;
    font-size: .57rem;
    line-height: 1.5;
  }

  .hero h1 {
    font-size: clamp(3.5rem, 17vw, 5.2rem);
    letter-spacing: -.075em;
    line-height: .88;
  }

  .hero-lead {
    margin-top: 1.8rem;
    font-size: .92rem;
  }

  .hero-actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.2rem;
  }

  .hero-composition {
    min-height: 430px;
    margin-top: 3rem;
  }

  .hero-monogram {
    top: 10px;
    left: 8%;
    width: 190px;
    height: 225px;
  }

  .hero-monogram img {
    width: 120px;
  }

  .hero-monogram small {
    bottom: 14px;
    left: 15px;
    font-size: .42rem;
  }

  .hero-type-sample {
    top: 30px;
    right: -7px;
    width: 135px;
    height: 125px;
    padding: 12px;
  }

  .hero-type-sample span {
    font-size: 2.8rem;
  }

  .hero-type-sample b {
    font-size: .5rem;
  }

  .hero-swatches {
    top: 165px;
    right: 3px;
    width: 92px;
  }

  .hero-swatches i {
    height: 50px;
  }

  .hero-site-fragment {
    right: 0;
    bottom: 45px;
    width: 225px;
    height: 170px;
    padding: 15px;
  }

  .hero-site-fragment b {
    bottom: 18px;
    left: 15px;
    font-size: 1.35rem;
  }

  .hero-site-fragment i {
    width: 145px;
    height: 125px;
  }

  .hero-pulse {
    bottom: 42px;
    left: -5px;
    gap: 3px;
    transform: scale(.6) rotate(-5deg);
    transform-origin: bottom left;
  }

  .hero-player {
    right: 0;
    bottom: 15px;
    width: 235px;
    min-height: 58px;
    padding: 9px;
  }

  .hero-player > a {
    width: 32px;
    height: 32px;
  }

  .hero-coordinate {
    display: none;
  }

  .hero-footer {
    margin-top: 15px;
    font-size: .48rem;
  }

  .hero-footer span {
    max-width: 150px;
  }

  .section-intro {
    display: block;
    margin-bottom: 3.5rem;
  }

  .section-intro .eyebrow {
    margin-bottom: 2rem;
  }

  .section-intro h2 {
    font-size: clamp(3rem, 14vw, 4.5rem);
  }

  .section-intro .section-copy {
    margin-top: 1.5rem;
  }

  .intro-grid {
    display: block;
  }

  .intro-grid .eyebrow {
    margin-bottom: 2rem;
  }

  .intro-grid h2 {
    font-size: clamp(3rem, 14vw, 4.5rem);
  }

  .intro-copy {
    margin-top: 2rem;
    font-size: .93rem;
  }

  .principles {
    display: block;
    margin-top: 4rem;
  }

  .principles li {
    min-height: auto;
    padding: 22px 0 28px;
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .principles li:last-child {
    border-top: 0;
  }

  .principles b {
    margin-top: 1.8rem;
    font-size: 2rem;
  }

  .service-block {
    min-height: auto;
    padding: 32px 22px 50px;
  }

  .service-heading {
    grid-template-columns: 30px 1fr;
    gap: 10px;
  }

  .service-heading h3 {
    font-size: 2.8rem;
  }

  .service-heading img {
    top: 20px;
    right: 18px;
    width: 44px;
    height: 44px;
  }

  .service-block > p {
    margin: 2rem 0;
    font-size: .9rem;
  }

  .service-block ul,
  .service-audio ul {
    grid-template-columns: 1fr;
  }

  .service-marca {
    min-height: 610px;
  }

  .service-marca::after {
    right: -230px;
    bottom: -230px;
  }

  .audio-statement,
  .audio-detail {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .audio-statement > p:first-child {
    font-size: 1rem;
  }

  .visual-player {
    grid-template-columns: auto 1fr;
    gap: 1rem;
    margin: 4rem 0;
    padding: 18px 0;
  }

  .visual-player time {
    display: none;
  }

  .wave {
    grid-column: 1 / -1;
  }

  .portfolio-grid {
    display: block;
  }

  .project-card {
    margin: 0 0 3.5rem;
  }

  .project-art,
  .project-card--2 .project-art,
  .project-card--3 .project-art,
  .project-card--5 .project-art {
    min-height: 430px;
  }

  .project-info h3 {
    font-size: 2.4rem;
  }

  .project-open {
    position: static;
    margin-top: 1rem;
  }

  .bruma-menu {
    right: 4%;
    width: 48%;
    padding: 15px;
  }

  .price-row {
    display: grid;
    grid-template-columns: 32px 1fr;
    gap: 1rem;
    padding: 28px 0;
  }

  .price-row.is-featured::before {
    inset: 8px -10px;
  }

  .price-value,
  .price-row ul,
  .price-row > a {
    grid-column: 2;
  }

  .price-row ul {
    grid-template-columns: 1fr;
  }

  .price-row > a {
    position: absolute;
    right: 0;
    top: 32px;
  }

  .quote-layout {
    gap: 2rem;
  }

  .service-selector {
    grid-template-columns: 1fr 1fr;
  }

  .service-selector label:nth-child(2) {
    border-right: 0;
  }

  .service-selector label:nth-child(-n+2) {
    border-bottom: 1px solid var(--line-light);
  }

  .check-grid,
  .form-grid,
  .form-grid--three {
    grid-template-columns: 1fr;
  }

  .form-span {
    grid-column: auto;
  }

  .quote-form fieldset {
    margin-bottom: 3.5rem;
  }

  .quote-summary {
    padding: 24px 18px;
  }

  .summary-actions {
    grid-template-columns: 1fr;
  }

  .summary-actions > * {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .summary-actions > *:last-child {
    border-bottom: 0;
  }

  .process-line li {
    grid-template-columns: 38px 1fr;
    gap: 1rem;
  }

  .process-marker {
    justify-content: flex-start;
    padding: 0;
  }

  .process-marker span {
    display: none;
  }

  .process-marker::after {
    right: auto;
    left: 7px;
  }

  .process-marker i {
    right: auto;
    left: 0;
  }

  .process-line li > div:last-child {
    display: block;
    padding-bottom: 2.5rem;
  }

  .process-line h3 {
    font-size: 2rem;
  }

  .process-line p {
    margin-top: 1rem;
    font-size: .8rem;
  }

  .about-portrait {
    min-height: 430px;
  }

  .about-copy h2,
  .contact-copy h2 {
    font-size: clamp(3.5rem, 15vw, 5rem);
  }

  .about-copy ul {
    grid-template-columns: 1fr;
  }

  .about-copy li:nth-child(odd) {
    border-right: 0;
  }

  .faq-list summary {
    grid-template-columns: 36px 1fr 22px;
    min-height: 78px;
    font-size: .9rem;
  }

  .faq-list details p {
    padding-left: 36px;
  }

  .contact-form {
    padding: 26px 18px;
  }

  .turnstile-shell {
    padding-right: 0;
    padding-left: 0;
  }

  .contact-actions {
    flex-direction: column;
  }

  .contact-actions .button {
    width: 100%;
  }

  .footer-top {
    grid-template-columns: 1fr 1fr;
    gap: 3rem 2rem;
  }

  .footer-top > div:first-child {
    grid-column: 1 / -1;
  }

  .footer-top > div:last-child {
    grid-column: auto;
  }

  .footer-bottom {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-bottom > div {
    flex-direction: column;
    gap: 8px;
  }

  .floating-whatsapp {
    right: 12px;
    bottom: 12px;
    padding-right: 7px;
  }

  .floating-whatsapp em {
    display: none;
  }

  .modal-backdrop {
    align-items: start;
    padding: 0;
  }

  .project-modal {
    width: 100%;
    max-height: none;
    min-height: 100vh;
  }

  .modal-visual {
    min-height: 440px;
  }

  .modal-visual .project-art {
    min-height: 440px;
  }

  .project-art--large {
    min-height: 440px;
  }

  .modal-copy {
    padding: 35px 20px 60px;
  }

  .legal-header {
    min-height: 76px;
    padding: 0 16px;
  }

  .legal-header img {
    width: 145px;
  }

  .legal-page article {
    width: calc(100vw - 32px);
  }

  .legal-pending {
    grid-template-columns: 1fr;
  }

  .not-found-page {
    padding: 24px 18px 34px;
  }

  .not-found-copy h1 {
    font-size: clamp(3.8rem, 20vw, 6rem);
  }
}

@media (max-width: 374px) {
  .hero h1 {
    font-size: 3.45rem;
  }

  .hero-composition {
    transform: scale(.9);
    transform-origin: top center;
    margin-bottom: -35px;
  }

  .section-intro h2,
  .intro-grid h2 {
    font-size: 2.8rem;
  }

  .service-heading h3 {
    font-size: 2.45rem;
  }

  .project-art,
  .project-card--2 .project-art,
  .project-card--3 .project-art,
  .project-card--5 .project-art {
    min-height: 390px;
  }

  .footer-top {
    grid-template-columns: 1fr;
  }

  .footer-top > div:first-child {
    grid-column: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .js .reveal {
    opacity: 1;
    transform: none;
  }
}

@media print {
  .site-header,
  .floating-whatsapp,
  .quote-form,
  .site-footer,
  .quote-section .section-intro {
    display: none !important;
  }

  .quote-section {
    padding: 0;
    background: white;
    color: black;
  }

  .quote-layout {
    display: block;
  }

  .quote-summary {
    width: 100%;
    border: 1px solid #222;
  }
}
