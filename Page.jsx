import React from 'react';
import { GlowCard } from '@/components/ui/spotlight-card';
import { bindSpotlight } from '@/components/ui/spotlight';
import { renderToStaticMarkup } from 'react-dom/server';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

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
        name: 'Gameplay', file: 'gameplay.png',
        url: 'https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/projects/f283cd98-1081-4ed5-8c35-e69f4b01f9a3/content-assets/lostic-gameplay/gameplay.png',
        alt: 'Minecraft character surrounded by pink particles and a glowing circle beside the lostic.wft wordmark.',
        caption: 'A violet hat, a particle trail, and a glowing circle around your character.'
    },
    {
        name: 'HUD menu', file: 'hud.png',
        url: 'https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/projects/f283cd98-1081-4ed5-8c35-e69f4b01f9a3/content-assets/lostic-hud/hud.png',
        alt: 'HUD menu with FPS, inventory, keystrokes, and module list controls.',
        caption: 'Choose which widgets appear in game and bind them to your keys.'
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
function Page({src, remote}) {
    return <div id="top">
        <a id="announcement" href="#install">Minecraft Java 1.21.11 · Fabric installation guide <span>→</span></a>
        <header className="wrap"><a href="#top" id="home"><Logo src={src}/></a>
            <nav><a id="show" href="#features">Features</a><a id="guide" href="#install">Installation</a></nav>
            <Discord id="join">Join Discord</Discord>
        </header>
        <main className="wrap">
            <section className="hero">
                <h1><span className="hero-title">Meet lostic.wft</span><br/><span className="hero-subtitle">Make Minecraft feel like yours.</span></h1>
                <Discord id="download">Join Discord to download</Discord>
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
// Static rendering skips effects. Run the same pointer binding in the exported page.
const spotlight = "document.querySelectorAll('[data-glow]').forEach(" + bindSpotlight.toString() + ");";
const script = readFileSync('site.js','utf8') + '\n' + spotlight;
for (const remote of [false,true]) {
    const logo = remote ? brand : logoPath;
    const markup = renderToStaticMarkup(<Page src={logo} remote={remote}/>).replace(/^(?:<link[^>]+>)+/,'');
    const head = remote ? '<script src="https://cdn.tailwindcss.com"></script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;display=swap"><style>'+css.slice(css.indexOf(':root'))+'</style>' : '<link rel="stylesheet" href="styles.css">';
    const js = remote ? '<script>'+script+'</script>' : '<script src="site.js"></script><script>'+spotlight+'</script>';
    const document = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>lostic.wft · Minecraft Fabric Client</title>'+head+'</head><body>'+markup+js+'</body></html>';
    const cardStyles = remote ? '<style>'+cards+'</style>' : '<link rel="stylesheet" href="assets/cards.css">';
    const favicon = '<link rel="icon" type="image/png" href="'+logo+'">';
    writeFileSync(remote ? '.superdesign/tmp/lostic-editorial.html' : 'index.html', document.replace('</head>', favicon+cardStyles+'</head>'));
}
