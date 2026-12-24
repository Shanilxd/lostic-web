# Theme

- Background `#0c0a10`, panel `#15111d`, border `#2b2435`, text `#f6f1ff`, muted `#b5aabd`, violet `#c29cff`, primary `#b58af9`.
- Inter / Segoe UI / system sans, with Consolas / Liberation Mono for metadata. Fluid headline and section heading sizes.
- Content area maxes out at 1160px. Section dividers and 7–14px radii. Responsive breakpoints at 900, 640, and 360px.

## Full stylesheet


```css
:root {
    color-scheme: dark;
    --page: #0c0a10;
    --panel: #15111d;
    --line: #2b2435;
    --text: #f6f1ff;
    --muted: #b5aabd;
    --violet: #c29cff;
    --primary: #b58af9;
    --mono: Consolas, "Liberation Mono", monospace;
    font-family: Inter, "Segoe UI", system-ui, sans-serif;
    background: var(--page);
    color: var(--text);
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; min-width: 280px; }
a { color: inherit; text-decoration: none; }
button { font: inherit; }
[hidden] { display: none !important; }
:focus-visible { outline: 2px solid var(--violet); outline-offset: 4px; }
p, h1, h2, h3, figure { margin: 0; }
img { display: block; max-width: 100%; }
section[id] { scroll-margin-top: 26px; }
.wrap { width: min(1160px, calc(100% - 96px)); margin-inline: auto; }
.skip-link:not(:focus) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.skip-link:focus { position: absolute; z-index: 3; top: 12px; left: 12px; padding: 10px 14px; background: var(--panel); }

.site-header { border-bottom: 1px solid #ffffff12; }
.header-inner { min-height: 74px; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.wordmark { display: inline-flex; align-items: center; font-size: 19px; font-weight: 750; letter-spacing: -.055em; white-space: nowrap; }
.wordmark img { margin-right: 8px; border-radius: 8px; }
.wordmark span { color: var(--violet); }
nav { display: flex; align-items: center; gap: clamp(15px, 3.5vw, 38px); font-size: 14px; font-weight: 600; color: var(--muted); }
nav a:hover, .footer a:hover { color: var(--violet); }
.nav-download { color: var(--text); border: 1px solid var(--line); border-radius: 7px; padding: 9px 12px; white-space: nowrap; }
.nav-download span { color: var(--violet); margin-left: 3px; }

.hero { display: grid; grid-template-columns: 1fr 1.04fr; align-items: center; gap: clamp(32px, 5vw, 70px); padding: 70px 0 64px; }
.eyebrow, .hero-meta { font: 600 12px/1.4 var(--mono); letter-spacing: .11em; text-transform: uppercase; }
.eyebrow { display: flex; align-items: center; gap: 9px; color: var(--violet); }
.status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--violet); box-shadow: 0 0 12px #a466fc88; }
.hero h1 { font-size: clamp(53px, 6.15vw, 95px); line-height: .96; letter-spacing: -.075em; font-weight: 780; margin: 22px 0 19px -4px; }
.hero h1 span { color: var(--violet); }
.intro { max-width: 43ch; color: var(--muted); font-size: clamp(16px, 1.6vw, 18px); line-height: 1.6; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
.button { min-height: 47px; display: inline-flex; align-items: center; justify-content: center; gap: 9px; border: 1px solid transparent; border-radius: 8px; padding: 0 17px; font-size: 14px; font-weight: 750; white-space: nowrap; transition: background .16s, border-color .16s; }
.button span { font-size: 18px; line-height: 1; }
.primary { background: var(--primary); color: #180c28; }
.primary:hover { background: #d4baff; }
.secondary { background: #14101b; border-color: var(--line); }
.secondary:hover, .nav-download:hover { border-color: #7856a5; }
.secondary span { color: var(--violet); }
.hero-meta { margin-top: 19px; color: var(--muted); font-size: 11px; }
.hero-meta span { color: #8163a0; margin: 0 5px; }

.hero-art {
    position: relative;
    display: grid;
    place-items: center;
    isolation: isolate;
    min-width: 0;
    overflow: hidden;
    aspect-ratio: 1.18;
    border: 1px solid #37294b;
    border-radius: 14px;
    background:
        radial-gradient(ellipse at 50% 51%, #361c5780, transparent 67%),
        linear-gradient(#b687ff11 1px, transparent 1px) center / 34px 34px,
        linear-gradient(90deg, #b687ff11 1px, transparent 1px) center / 34px 34px,
        #0e0a17;
}
.hero-art img { position: absolute; width: 94%; height: auto; mix-blend-mode: screen; }
.art-corner { position: absolute; z-index: 1; width: 13px; height: 13px; border-color: #a078d4; border-style: solid; }
.top-left { top: 15px; left: 15px; border-width: 1px 0 0 1px; }
.top-right { top: 15px; right: 15px; border-width: 1px 1px 0 0; }
.bottom-left { bottom: 15px; left: 15px; border-width: 0 0 1px 1px; }
.bottom-right { bottom: 15px; right: 15px; border-width: 0 1px 1px 0; }

.section { border-top: 1px solid var(--line); padding: 38px 0 44px; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 12px 24px; margin-bottom: 23px; }
h2 { font-size: clamp(29px, 4vw, 44px); line-height: 1.02; font-weight: 740; letter-spacing: -.06em; }
.section-heading p, .release-body > p { color: var(--muted); font-size: 15px; line-height: 1.5; }
.showcase { display: grid; grid-template-columns: minmax(250px, .8fr) minmax(0, 1.2fr); gap: clamp(25px, 5vw, 65px); align-items: center; }
.showcase-copy h2 { margin-bottom: 24px; }
.feature-picker { display: grid; gap: 8px; }
.feature-picker button { cursor: pointer; display: grid; gap: 4px; text-align: left; width: 100%; border: 1px solid transparent; border-left: 2px solid var(--line); padding: 11px 14px; border-radius: 0 8px 8px 0; background: transparent; color: var(--text); }
.feature-picker button:hover { background: #171120; }
.feature-picker button[aria-pressed="true"] { background: #1a1325; border-color: #322441; border-left-color: var(--violet); }
.feature-picker strong { font-size: 16px; }
.feature-picker span { color: var(--muted); font-size: 13px; }
.showcase-visual { padding: clamp(15px, 4vw, 49px); border: 1px solid #382b48; border-radius: 14px; background: radial-gradient(ellipse at 53% 86%, #442368 0%, transparent 75%), #110d1c; }
.demo-window { --preview-accent: #b58af9; min-height: 254px; border: 1px solid #483655; border-radius: 11px; overflow: hidden; background: #100d16; box-shadow: 0 16px 36px #05030880; }
.demo-window[data-tone="ice"] { --preview-accent: #9edff4; }
.demo-window[data-tone="ember"] { --preview-accent: #ffae93; }
.demo-bar { display: flex; align-items: center; gap: 8px; padding: 9px 12px; border-bottom: 1px solid #352841; background: #191321; }
.demo-bar img { border-radius: 5px; }
.demo-bar strong { font-size: 13px; }
.demo-bar span { margin-left: auto; color: var(--muted); font: 10px var(--mono); }
.demo-body { padding: clamp(13px, 3vw, 22px); }
.demo-panel h3 { font-size: 16px; margin-bottom: 13px; }
.swatches { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.swatches button { display: grid; gap: 6px; padding: 7px; text-align: left; cursor: pointer; color: var(--text); background: #1c1427; border: 1px solid #443353; border-radius: 6px; font-size: 12px; }
.swatches button[aria-pressed="true"] { border-color: var(--preview-accent); }
.swatches i { display: block; height: 22px; border-radius: 3px; background: linear-gradient(120deg, #61418c, #b58af9); }
.swatches [data-tone="ice"] i { background: linear-gradient(120deg, #386482, #9edff4); }
.swatches [data-tone="ember"] i { background: linear-gradient(120deg, #904556, #ffae93); }
.demo-theme { display: flex; align-items: center; gap: 6px; margin-top: 13px; padding: 8px; border: 1px solid #382c45; border-radius: 5px; color: var(--muted); font-size: 11px; }
.demo-theme span { margin-right: auto; }
.demo-theme i { width: 10px; height: 10px; border-radius: 50%; background: var(--preview-accent); }
.demo-theme i:nth-of-type(2) { opacity: .65; }
.demo-theme i:nth-of-type(3) { opacity: .36; }
.demo-hud { min-height: 122px; padding: 10px; display: grid; align-items: start; grid-template-columns: 1fr 1fr; gap: 12px; border: 1px dashed #654982; border-radius: 6px; background: radial-gradient(ellipse at 50% 90%, #372249, #18131f); }
.demo-hud span { width: fit-content; padding: 4px 7px; border: 1px solid #674d83; border-radius: 4px; background: #21182d; color: #e2caff; font: 11px var(--mono); }
.demo-hud span:nth-child(2) { justify-self: end; }
.demo-hud span:nth-child(3) { align-self: end; grid-column: 1 / -1; justify-self: center; }
.demo-keys { min-height: 45px; display: flex; justify-content: space-between; align-items: center; gap: 8px; border-bottom: 1px solid #352841; font-size: 12px; }
.demo-keys > span:last-child { color: var(--muted); }
kbd { font: 600 12px/1 var(--mono); color: #e2caff; background: #221732; border: 1px solid #674d83; border-bottom-width: 3px; border-radius: 5px; padding: 4px 6px; white-space: nowrap; }
.install-list h3 { font-size: 18px; letter-spacing: -.024em; }
.install-list p { margin-top: 6px; color: var(--muted); font-size: 14px; line-height: 1.54; }

.install-list { margin: 0; padding: 0; list-style: none; counter-reset: step; }
.install-list li { counter-increment: step; padding: 15px 0 15px 56px; border-bottom: 1px solid var(--line); position: relative; }
.install-list li:last-child { border-bottom: none; }
.install-list li::before { content: counter(step, decimal-leading-zero); position: absolute; left: 0; top: 16px; display: grid; place-items: center; width: 35px; height: 33px; border-radius: 6px; border: 1px solid #423258; background: var(--panel); color: var(--violet); font: 600 12px/1 var(--mono); }
code { font-family: var(--mono); color: #ded1f0; }
.release { padding: 0; margin-bottom: 52px; border: 1px solid #3b2b50; border-radius: 14px; overflow: hidden; background: radial-gradient(ellipse at 50% 124%, #4a296e, transparent 70%), #161022; text-align: center; }
.release-body { padding: clamp(35px, 6.5vw, 76px) 22px; }
.release-body > p { margin: 12px 0 22px; }
.footer { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding: 18px 0 24px; border-top: 1px solid var(--line); font-size: 13px; color: var(--muted); }
.footer .wordmark { color: var(--text); }

@media (max-width: 900px) {
    .wrap { width: calc(100% - 48px); }
    .hero { gap: 25px; padding-block: 48px; }
    .hero h1 { font-size: clamp(44px, 6.6vw, 62px); }
}
@media (max-width: 640px) {
    .wrap { width: calc(100% - 32px); }
    .header-inner { min-height: 64px; gap: 10px; }
    nav { gap: 10px; font-size: 12px; }
    .nav-download { padding: 7px; }
    .hero { grid-template-columns: minmax(0, 1fr); gap: 27px; padding-block: 37px 34px; }
    .hero h1 { font-size: clamp(44px, 11.4vw, 69px); margin-left: -2px; margin-bottom: 15px; }
    .hero-art { aspect-ratio: 1.36; }
    .hero-art img { width: 81%; }
    .section { padding-block: 27px 35px; }
    .section-heading { align-items: start; flex-direction: column; }
    .showcase { grid-template-columns: minmax(0, 1fr); }
    .release { padding: 0; }
}
@media (max-width: 360px) {
    .header-inner .wordmark img { display: none; }
    .nav-download span { display: none; }
    .hero-actions .button { padding-inline: 11px; }
}
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }
}

```

