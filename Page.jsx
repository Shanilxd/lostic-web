import React from 'react';
import { GlowCard } from '@/components/ui/spotlight-card';
import { bindSpotlight } from '@/components/ui/spotlight';
import { renderToStaticMarkup } from 'react-dom/server';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const invite = 'https://discord.gg/HbZGSuHnSk';
const brand = 'https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/projects/f283cd98-1081-4ed5-8c35-e69f4b01f9a3/brand-assets/assets-lostic-minimal.png/lostic-minimal.png';
const logoPath = 'assets/lostic-minimal.png';
// Local file previews and remote embeds both need a readable canvas.
const particleSource = 'data:image/png;base64,' + readFileSync(logoPath, 'base64');

function Logo({src}) {
    return <span className="brand"><span className="mark"><img src={src} alt=""/></span>lostic.wft</span>;
}
function Discord({id, children}) {
    return <a className="pill" id={id} href={invite}>{children}<span aria-hidden="true">↗</span></a>;
}
const screenshots = [
    {
        name: 'ClickGUI', file: 'combat-menu.jpg',
        url: 'assets/combat-menu.jpg',
        alt: 'lostic.wft Combat menu in-game showing Aim Assist, Auto Crystal, AutoMace, and other modules alongside the armor HUD.',
        caption: 'Clean dark ClickGUI with Combat, Movement, Player, Exploit, Render, and HUD categories.'
    },
    {
        name: 'Cosmetics', file: 'cosmetics.jpg',
        url: 'assets/cosmetics.jpg',
        alt: 'lostic.wft Cosmetics menu with toggles for Knives, Jump Circles, Cape, 3D Skins, Wings, Halo, Aura, and Trail.',
        caption: 'Customize your look with knives, wings, capes, halos, auras, trails, and 3D skins.'
    }
];
function Showcase({remote}) {
    return <section id="features" aria-roledescription="carousel" aria-label="Client screenshots">
        <div className="stage" tabIndex={0} role="group" aria-label="Use left and right arrows to change screenshots">
            {screenshots.map((shot, index) =>
                <img key={shot.file} src={remote ? shot.url : 'assets/' + shot.file}
                    alt={shot.alt} draggable={false} data-caption={shot.caption} aria-hidden={index !== 0}/>)}
        </div>
        <div className="caption">
            <h2>Inside lostic.wft</h2>
            <p aria-live="polite">{screenshots[0].caption}</p>
            <div className="choices">{screenshots.map((shot,index) =>
                <button key={shot.file} aria-pressed={index === 0}>{shot.name}</button>)}</div>
            <div className="arrows">
                <button className="previous" aria-label="Previous screenshot">←</button>
                <button className="next" aria-label="Next screenshot">→</button>
            </div>
        </div>
    </section>;
}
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
function Page({src, remote}) {
    return <div id="top">
        <a id="announcement" href="#install">Minecraft Java 1.21.11 · Fabric installation guide <span>→</span></a>
        <header className="wrap"><a href="#top" id="home"><Logo src={src}/></a>
            <nav><a id="show" href="#features">Features</a><a id="guide" href="#install">Installation</a></nav>
            <Discord id="join">Join Discord</Discord>
        </header>
        <main className="wrap">
            <section className="hero">
                <div className="hero-copy">
                    <h1><span className="hero-title">Meet lostic.wft</span><br/><span className="hero-subtitle">Make Minecraft feel like yours.</span></h1>
                    <Discord id="download">Join Discord to download</Discord>
                </div>
                <HeroGui/>
            </section>
            <Showcase remote={remote}/>
            <section id="install">
                <h2>Install on Fabric</h2>
                <div>{[
                    ['Set up Minecraft', 'Use Minecraft Java 1.21.11 with Java 21 or newer and Fabric Loader 0.18.4 or later.'],
                    ['Add the client', 'Get lostic.wft from the download channel on Discord. Put it and Fabric API for 1.21.11 in your profile’s mods folder.'],
                    ['Open the menu', 'Launch your Fabric profile, enter a world and press Right Shift.']
                ].map(([title,body],i)=>(
                    <GlowCard key={title} customSize glowColor="purple" className="install-card">
                        <article><span>0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></article>
                    </GlowCard>
                ))}</div>
            </section>
            <section className="closing" id="discord">
                <div className="particle-logo" aria-hidden="true">
                    <img src={particleSource} alt=""/>
                    <canvas hidden/>
                </div>
                <h2>Get lostic.wft on Discord.</h2>
                <Discord id="community">Join Discord</Discord>
            </section>
        </main>
        <footer className="wrap"><Logo src={src}/><span>Developed by rexar</span><a id="back" href="#top">Back to top ↑</a></footer>
    </div>;
}
mkdirSync('.superdesign/tmp', { recursive: true });
const css = readFileSync('styles.css','utf8');
const cards = readFileSync('assets/cards.css','utf8');
const rawSiteJs = readFileSync('site.js','utf8');
const cssVer = createHash('sha256').update(css).digest('hex').slice(0, 8);
const cardsVer = createHash('sha256').update(cards).digest('hex').slice(0, 8);
const jsVer = createHash('sha256').update(rawSiteJs).digest('hex').slice(0, 8);
// Static rendering skips effects. Run the same pointer binding in the exported page.
const spotlight = "document.querySelectorAll('[data-glow]').forEach(" + bindSpotlight.toString() + ");";
const script = rawSiteJs + '\n' + spotlight;
for (const remote of [false,true]) {
    const logo = remote ? brand : logoPath;
    const markup = renderToStaticMarkup(<Page src={logo} remote={remote}/>).replace(/^(?:<link[^>]+>)+/,'');
    const head = remote ? '<script src="https://cdn.tailwindcss.com"></script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;display=swap"><style>'+css.slice(css.indexOf(':root'))+'</style>' : '<link rel="stylesheet" href="styles.css?v='+cssVer+'">';
    const js = remote ? '<script>'+script+'</script>' : '<script src="site.js?v='+jsVer+'"></script><script>'+spotlight+'</script>';
    const document = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>lostic.wft · Minecraft Fabric Client</title>'+head+'</head><body>'+markup+js+'</body></html>';
    const cardStyles = remote ? '<style>'+cards+'</style>' : '<link rel="stylesheet" href="assets/cards.css?v='+cardsVer+'">';
    const favicon = '<link rel="icon" type="image/png" href="'+logo+'">';
    writeFileSync(remote ? '.superdesign/tmp/lostic-editorial.html' : 'index.html', document.replace('</head>', favicon+cardStyles+'</head>'));
}
