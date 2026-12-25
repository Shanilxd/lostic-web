import React from 'react';
import { GlowCard } from '@/components/ui/spotlight-card';
import { bindSpotlight } from '@/components/ui/spotlight';
import { renderToStaticMarkup } from 'react-dom/server';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const invite = 'https://discord.gg/HbZGSuHnSk';
const brand = 'https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/projects/f283cd98-1081-4ed5-8c35-e69f4b01f9a3/brand-assets/assets-lostic-minimal.png/lostic-minimal.png';
const logoPath = 'assets/lostic-minimal.png';
const particleSource = 'data:image/png;base64,' + readFileSync(logoPath, 'base64');

function Logo({src}) {
    return <span className="brand"><span className="mark"><img src={src} alt=""/></span>lostic.wft</span>;
}
function Discord({id, variant = 'primary', children}) {
    return <a className={'pill' + (variant === 'secondary' ? ' pill-ghost' : '')} id={id} href={invite}>{children}<span aria-hidden="true">↗</span></a>;
}

const screenshots = [
    {
        name: 'ClickGUI', file: 'combat-menu.jpg',
        url: 'assets/combat-menu.jpg',
        alt: 'lostic.wft Combat menu in-game showing Aim Assist, Auto Crystal, AutoMace, and other modules alongside the armor HUD.',
        caption: 'Organized categories, fast search, inline keybinds, and crisp controls across every module.'
    },
    {
        name: 'Cosmetics', file: 'cosmetics.jpg',
        url: 'assets/cosmetics.jpg',
        alt: 'lostic.wft Cosmetics menu with toggles for Knives, Jump Circles, Cape, 3D Skins, Wings, Halo, Aura, and Trail.',
        caption: 'Customize your look with animated knives, wings, capes, halos, auras, trails, and 3D skins.'
    }
];

const guiCategories = {
    Combat: [
        { name: 'Aim Assist', desc: 'Smooth crosshair guidance', on: true },
        { name: 'Auto Crystal', desc: 'Places and breaks end crystals', on: true },
        { name: 'AutoMace', desc: 'Times mace smashes while falling', on: false },
        { name: 'Auto Totem', desc: 'Keeps a totem in your offhand', on: true },
    ],
    Movement: [
        { name: 'Sprint', desc: 'Automatic sprinting when moving', on: true },
        { name: 'No Slow', desc: 'Full speed while using items', on: false },
        { name: 'Fast Stop', desc: 'Crisp movement halting', on: true },
        { name: 'Safe Walk', desc: 'Prevents slipping off ledges', on: false },
    ],
    Render: [
        { name: 'Freelook', desc: 'Orbit camera freely around you', on: true },
        { name: 'CS Knives', desc: 'Custom animated blade models', on: true },
        { name: 'Jump Circles', desc: 'Glowing rings on every jump', on: false },
        { name: 'Cape', desc: 'Animated custom player cape', on: true },
    ],
    Player: [
        { name: 'Auto Armor', desc: 'Equips strongest armor fast', on: true },
        { name: 'Auto Config', desc: 'Syncs cloud-only profiles', on: true },
        { name: 'Fast Place', desc: 'Snappier block placement', on: false },
        { name: 'Chest Stealer', desc: 'Quick container looting', on: false },
    ],
};

function HeroGui() {
    const categories = Object.keys(guiCategories);
    return <div className="gui-shell" data-gui-theme="dark" aria-label="Interactive lostic.wft ClickGUI preview">
        <aside className="gui-side">
            <div className="gui-brand">
                <span className="gui-wordmark">lostic</span>
                <span className="gui-ver">v4</span>
            </div>
            <div className="gui-search">
                <span className="gui-search-ic" aria-hidden="true">⌕</span>
                <input type="text" placeholder="Search..." aria-label="Search preview modules" />
            </div>
            <div className="gui-nav" role="tablist" aria-label="Preview categories">
                {categories.map((cat, idx) =>
                    <button key={cat} type="button" role="tab" data-gui-cat={cat} aria-selected={idx === 0} className={idx === 0 ? 'active' : ''}>
                        <span>{cat}</span><span className="gui-chev" aria-hidden="true">›</span>
                    </button>
                )}
            </div>
            <div className="gui-misc">
                <span>MISC</span>
                <button type="button" className="gui-theme-toggle" data-gui-theme-btn aria-label="Toggle preview dark or light theme" aria-pressed="false">
                    <span className="gui-tt-knob" aria-hidden="true"></span>
                    <span className="gui-tt-moon" aria-hidden="true">☾</span>
                    <span className="gui-tt-sun" aria-hidden="true">☀</span>
                </button>
            </div>
            <div className="gui-footer-links" aria-hidden="true">
                <span>Editor <span>›</span></span>
                <span>Configs <span>›</span></span>
                <span>Themes <span>›</span></span>
            </div>
        </aside>
        <div className="gui-main">
            <div className="gui-head">
                <span className="gui-cat-title" data-gui-title>Combat</span>
                <span className="gui-cloud-badge">Pro Cloud</span>
            </div>
            <div className="gui-grid">
                {categories.map((cat, idx) =>
                    guiCategories[cat].map((mod) =>
                        <button key={cat + '-' + mod.name} type="button" className={'gui-card' + (mod.on ? ' on' : '')}
                            data-gui-module-cat={cat} data-gui-module-name={mod.name.toLowerCase()}
                            hidden={idx !== 0} aria-pressed={mod.on}>
                            <div className="gui-card-meta">
                                <strong>{mod.name}</strong>
                                <span>{mod.desc}</span>
                            </div>
                            <span className="gui-switch" aria-hidden="true"><span className="gui-switch-thumb"></span></span>
                        </button>
                    )
                )}
            </div>
        </div>
    </div>;
}

const bentoItems = [
    {
        span: 'wide', tag: 'Interface',
        title: 'Matte ClickGUI with live themes',
        body: 'Switch seamlessly between Graphite, Carbon Blue, Carbon Red, Carbon Purple, Carbon White, and Daylight light mode with one-click Dark/Light toggle and wide-pill spring switches.',
        meta: ['6 Built-in Themes', 'Daylight Mode', 'Animated Toggles'],
    },
    {
        span: '', tag: 'Cloud',
        title: 'Cloud-Only Profiles',
        body: 'Assigned Discord accounts sync live settings and saved profiles directly to the cloud without creating local config folders.',
        meta: ['Live Sync', 'Discord Managed'],
    },
    {
        span: '', tag: 'Access',
        title: 'Lostic Pro Codes',
        body: 'Enter an LP-XXXX code directly inside the GUI to unlock community browsing and cloud config saves with no Discord login required.',
        meta: ['Instant Unlock', 'No Login'],
    },
    {
        span: 'wide', tag: 'Architecture',
        title: 'Lightweight, lazy & clean',
        body: 'First-time users get zero local folders until they save a config. Built for Fabric 1.21.11 with fast startup, clean runtime unloading, and reliable Discord bot integration.',
        meta: ['Lazy Storage', 'Clean Unload', 'Fabric 1.21.11'],
    },
    {
        span: 'wide', tag: 'Ecosystem',
        title: 'Community Library',
        body: 'Browse setups by kit category, install in one click, auto-apply settings immediately, and copy config JSON to clipboard.',
        meta: ['One-Click Install', 'Auto Apply', 'Clipboard Export'],
    },
    {
        span: '', tag: 'Visuals',
        title: 'Cosmetics & HUD',
        body: 'Knives, wings, capes, halos, auras, trails, and 3D skins paired with a customizable HUD editor right inside the menu.',
        meta: ['HUD Editor', '3D Cosmetics'],
    },
];

const changelog = [
    { badge: 'UI', title: 'Matte Charcoal Reskin & 6 Themes', desc: 'Flatter modern surfaces, hairline dividers, new brand header pill, sidebar chevrons, and Graphite / Carbon / Daylight themes.' },
    { badge: 'Motion', title: 'Wide-Pill Animated Switches', desc: 'Critically damped spring toggle with subtle horizontal stretch, soft elevation shadow, and adaptive light/dark track contrast.' },
    { badge: 'Cloud', title: 'Cloud-Only Mode & Pro Codes', desc: 'Discord-assigned cloud accounts, admin slash commands, and LP-XXXX pro codes for login-free community browsing and cloud saves.' },
    { badge: 'Fixes', title: 'Community Import, Export & Unload', desc: 'Auto-applies installed community configs, fixes clipboard export, widens response buffers to 640 KB, and fixes clean client unload.' },
];

const faqs = [
    ['Which Minecraft version is required?', 'lostic.wft targets Minecraft Java 1.21.11 with Java 21 or newer, Fabric Loader 0.18.4+, and Fabric API for 1.21.11.'],
    ['How do I open the ClickGUI and switch themes?', 'Press Right Shift in-game to open the menu. Use the Moon/Sun switch in the sidebar to flip between your dark theme and Daylight light mode, or open the Themes tab to pick from all presets.'],
    ['What is a Lostic Pro Code?', 'An admin-generated code (LP-XXXX-XXXX-XXXX) you paste under Configs → Community. It lets you browse and install community configs without signing in with Discord and keeps your configs stored in the cloud.'],
    ['Where do I download the latest build and get support?', 'Join the Discord server via any Join Discord button on this page to download the latest jar from the delivery panel and get help.'],
];

function Showcase({remote}) {
    return <section id="features" className="section" aria-roledescription="carousel" aria-label="Client screenshots">
        <div className="section-head">
            <span className="eyebrow">Showcase</span>
            <h2>Inside lostic.wft</h2>
            <p className="lead">Explore the actual in-game menus and cosmetics built for daily play.</p>
        </div>
        <div className="showcase-grid">
            <div className="stage-wrap">
                <div className="stage-bar" aria-hidden="true">
                    <span className="dots"><i/><i/><i/></span>
                    <span>lostic.wft — 1.21.11 Fabric</span>
                    <span className="stage-status">Live UI</span>
                </div>
                <div className="stage" tabIndex={0} role="group" aria-label="Use left and right arrows to change screenshots">
                    {screenshots.map((shot, index) =>
                        <img key={shot.file} src={remote ? shot.url : 'assets/' + shot.file}
                            alt={shot.alt} draggable={false} data-caption={shot.caption} aria-hidden={index !== 0}/>)}
                </div>
            </div>
            <div className="caption">
                <p aria-live="polite">{screenshots[0].caption}</p>
                <div className="choices">{screenshots.map((shot,index) =>
                    <button key={shot.file} aria-pressed={index === 0}>{shot.name}</button>)}</div>
                <div className="arrows">
                    <button className="previous" aria-label="Previous screenshot">←</button>
                    <button className="next" aria-label="Next screenshot">→</button>
                </div>
            </div>
        </div>
    </section>;
}

function Page({src, remote}) {
    return <div id="top">
        <a id="announcement" href="#updates">
            <span className="ann-pill">New</span>
            <span>Matte ClickGUI reskin, animated switches &amp; cloud-only configs</span>
            <span aria-hidden="true">→</span>
        </a>
        <div className="header-sticky">
            <header className="wrap">
                <a href="#top" id="home"><Logo src={src}/></a>
                <nav aria-label="Primary">
                    <a id="nav-cap" href="#capabilities">Features</a>
                    <a id="show" href="#features">Showcase</a>
                    <a id="guide" href="#install">Install</a>
                    <a id="nav-upd" href="#updates">Updates</a>
                    <a id="nav-faq" href="#faq">FAQ</a>
                </nav>
                <Discord id="join">Join Discord</Discord>
            </header>
        </div>
        <main className="wrap">
            <section className="hero">
                <div className="hero-copy">
                    <span className="status-pill"><span className="pulse-dot" aria-hidden="true"/>Minecraft 1.21.11 · Fabric</span>
                    <h1><span className="hero-title">Precision control,</span><br/><span className="hero-subtitle">built for Fabric.</span></h1>
                    <p className="hero-desc">A clean, responsive Minecraft client with a matte ClickGUI, cloud-only profiles, community configs, and custom cosmetics — ready in seconds.</p>
                    <div className="hero-ctas">
                        <Discord id="download">Get lostic.wft</Discord>
                        <a className="pill pill-ghost" href="#install">Setup guide <span aria-hidden="true">↓</span></a>
                    </div>
                    <dl className="hero-stats">
                        <div><dt>Downloads</dt><dd>68+</dd></div>
                        <div><dt>Themes</dt><dd>6 Presets</dd></div>
                        <div><dt>Sync</dt><dd>Cloud Ready</dd></div>
                        <div><dt>Bind</dt><dd>Right Shift</dd></div>
                    </dl>
                </div>
                <HeroGui/>
            </section>

            <div className="trust-strip" aria-label="Platform highlights">
                <span>Fabric 1.21.11</span>
                <span>Java 21+</span>
                <span>Cloud Config API</span>
                <span>Discord Bot Sync</span>
                <span>Zero-Config First Run</span>
            </div>

            <section id="capabilities" className="section">
                <div className="section-head">
                    <span className="eyebrow">Capabilities</span>
                    <h2>Everything you need, nothing in the way.</h2>
                    <p className="lead">Designed like a modern desktop app so tuning modules, switching themes, and syncing configs feels effortless.</p>
                </div>
                <div className="bento">
                    {bentoItems.map((item) => (
                        <GlowCard key={item.title} customSize glowColor="green" className={'bento-card' + (item.span ? ' ' + item.span : '')}>
                            <article className="bento-inner">
                                <span className="bento-tag">{item.tag}</span>
                                <h3>{item.title}</h3>
                                <p>{item.body}</p>
                                <div className="bento-chips">
                                    {item.meta.map((m) => <span key={m}>{m}</span>)}
                                </div>
                            </article>
                        </GlowCard>
                    ))}
                </div>
            </section>

            <Showcase remote={remote}/>

            <section id="install" className="section">
                <div className="section-head">
                    <span className="eyebrow">Quickstart</span>
                    <h2>Up and running in under a minute.</h2>
                    <p className="lead">Three simple steps to launch lostic.wft on your Fabric profile.</p>
                </div>
                <div className="install-grid">{[
                    ['Set up Minecraft', 'Use Minecraft Java 1.21.11 with Java 21+ and Fabric Loader 0.18.4 or later.', '1.21.11'],
                    ['Add the client', 'Grab lostic.wft from Discord and drop it alongside Fabric API into your mods folder.', 'Fabric API'],
                    ['Open the menu', 'Launch your Fabric profile, join a world, and press Right Shift to configure.', 'Right Shift']
                ].map(([title, body, chip], i) => (
                    <GlowCard key={title} customSize glowColor="green" className="install-card">
                        <article className="step-inner">
                            <div className="step-top">
                                <span className="step-num">0{i+1}</span>
                                <button type="button" className="copy-chip" data-copy={chip} title={'Copy ' + chip}>{chip}</button>
                            </div>
                            <h3>{title}</h3>
                            <p>{body}</p>
                        </article>
                    </GlowCard>
                ))}</div>
            </section>

            <section id="updates" className="section">
                <div className="section-head">
                    <span className="eyebrow">Changelog</span>
                    <h2>Latest release highlights</h2>
                </div>
                <div className="changelog-grid">
                    {changelog.map((item) => (
                        <article key={item.title} className="change-row">
                            <span className="change-badge">{item.badge}</span>
                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section id="faq" className="section">
                <div className="section-head">
                    <span className="eyebrow">FAQ</span>
                    <h2>Common questions</h2>
                </div>
                <div className="faq-list">
                    {faqs.map(([q, a]) => (
                        <details key={q} className="faq-item">
                            <summary>{q}<span aria-hidden="true">+</span></summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section className="closing" id="discord">
                <div className="particle-logo" aria-hidden="true">
                    <img src={particleSource} alt=""/>
                    <canvas hidden/>
                </div>
                <h2>Ready to try lostic.wft?</h2>
                <p className="closing-sub">Join the community on Discord to download the latest release, browse shared configs, and stay up to date.</p>
                <div className="hero-ctas closing-ctas">
                    <Discord id="community">Join Discord</Discord>
                    <a className="pill pill-ghost" href="#capabilities">Explore features</a>
                </div>
            </section>
        </main>
        <footer className="wrap saas-footer">
            <div className="footer-brand">
                <Logo src={src}/>
                <p>Built for Minecraft 1.21.11 Fabric. Developed by rexar.</p>
            </div>
            <div className="footer-cols">
                <div>
                    <h4>Product</h4>
                    <a href="#capabilities">Features</a>
                    <a href="#features">Showcase</a>
                    <a href="#updates">Changelog</a>
                </div>
                <div>
                    <h4>Resources</h4>
                    <a href="#install">Installation</a>
                    <a href="#faq">FAQ</a>
                    <a href="#top">Back to top ↑</a>
                </div>
                <div>
                    <h4>Community</h4>
                    <a href={invite}>Discord Server ↗</a>
                    <a href={invite}>Downloads ↗</a>
                    <a href={invite}>Support ↗</a>
                </div>
            </div>
        </footer>
    </div>;
}

mkdirSync('.superdesign/tmp', { recursive: true });
const css = readFileSync('styles.css','utf8');
const cards = readFileSync('assets/cards.css','utf8');
const rawSiteJs = readFileSync('site.js','utf8');
const cssVer = createHash('sha256').update(css).digest('hex').slice(0, 8);
const cardsVer = createHash('sha256').update(cards).digest('hex').slice(0, 8);
const jsVer = createHash('sha256').update(rawSiteJs).digest('hex').slice(0, 8);
const spotlight = "document.querySelectorAll('[data-glow]').forEach(" + bindSpotlight.toString() + ");";
const script = rawSiteJs + '\n' + spotlight;
for (const remote of [false,true]) {
    const logo = remote ? brand : logoPath;
    const markup = renderToStaticMarkup(<Page src={logo} remote={remote}/>).replace(/^(?:<link[^>]+>)+/,'');
    const head = remote ? '<script src="https://cdn.tailwindcss.com"></script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap"><style>'+css.slice(css.indexOf(':root'))+'</style>' : '<link rel="stylesheet" href="styles.css?v='+cssVer+'">';
    const js = remote ? '<script>'+script+'</script>' : '<script src="site.js?v='+jsVer+'"></script><script>'+spotlight+'</script>';
    const document = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>lostic.wft · Minecraft Fabric Client</title>'+head+'</head><body>'+markup+js+'</body></html>';
    const cardStyles = remote ? '<style>'+cards+'</style>' : '<link rel="stylesheet" href="assets/cards.css?v='+cardsVer+'">';
    const favicon = '<link rel="icon" type="image/png" href="'+logo+'">';
    writeFileSync(remote ? '.superdesign/tmp/lostic-editorial.html' : 'index.html', document.replace('</head>', favicon+cardStyles+'</head>'));
}
