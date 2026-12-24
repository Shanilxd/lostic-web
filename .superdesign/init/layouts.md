# Layout

`index.html` contains the document shell, anchored header navigation, main content, and footer. There are no separate layout files.


```html
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#0c0a10">
    <meta name="description" content="lostic.wft by rexar. Customize your Minecraft Java setup with themes, an editable HUD, and keybinds. Join Discord to download.">
    <title>lostic.wft · Minecraft Fabric Client</title>
    <link rel="icon" href="assets/icon.png" type="image/png">
    <link rel="stylesheet" href="styles.css">
    <script src="site.js" defer></script>
</head>
<body id="top">
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
        <div class="wrap header-inner">
            <a class="wordmark" href="#top"><img src="assets/icon.png" width="34" height="34" alt="">lostic<span>.wft</span></a>
            <nav aria-label="Main navigation">
                <a href="#features">Features</a>
                <a href="#installation">Installation</a>
                <a class="nav-download" href="https://discord.gg/HbZGSuHnSk">Join Discord <span aria-hidden="true">↗</span></a>
            </nav>
        </div>
    </header>

    <main id="main" class="wrap">
        <section class="hero" aria-labelledby="hero-title">
            <div class="hero-copy">
                <p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> lostic.wft / Fabric client</p>
                <h1 id="hero-title">Minecraft on<br>your <span>terms.</span></h1>
                <p class="intro">Set up your HUD, theme, and controls the way you play. Built for Minecraft Java 1.21.11 by rexar.</p>
                <div class="hero-actions">
                    <a class="button primary" href="https://discord.gg/HbZGSuHnSk">Join Discord to download <span aria-hidden="true">↗</span></a>
                    <a class="button secondary" href="#features">Explore features <span aria-hidden="true">↓</span></a>
                </div>
                <p class="hero-meta">v1.0.0 <span aria-hidden="true">/</span> Java 21+ <span aria-hidden="true">/</span> Fabric Loader 0.18.4+</p>
            </div>

            <figure class="hero-art" aria-label="The chrome lostic.wft emblem">
                <span class="art-corner top-left" aria-hidden="true"></span>
                <span class="art-corner top-right" aria-hidden="true"></span>
                <span class="art-corner bottom-left" aria-hidden="true"></span>
                <span class="art-corner bottom-right" aria-hidden="true"></span>
                <img src="assets/lostic-mark.png" width="1254" height="1254" alt="" fetchpriority="high">
            </figure>
        </section>

        <section id="features" class="section" aria-labelledby="features-title">
            <div class="showcase">
                <div class="showcase-copy">
                    <h2 id="features-title">Build your setup.</h2>
                    <div class="feature-picker" role="group" aria-label="Feature previews">
                        <button type="button" data-preview="themes" aria-controls="preview-themes" aria-pressed="true"><strong>Themes</strong><span>Change the look of the client menu.</span></button>
                        <button type="button" data-preview="hud" aria-controls="preview-hud" aria-pressed="false"><strong>HUD editor</strong><span>Arrange widgets around your screen.</span></button>
                        <button type="button" data-preview="keys" aria-controls="preview-keys" aria-pressed="false"><strong>Keybinds</strong><span>Set shortcuts for the menu and modules.</span></button>
                    </div>
                </div>
                <div class="showcase-visual">
                    <div class="demo-window" aria-label="Illustrated client preview">
                        <div class="demo-bar"><img src="assets/icon.png" alt="" width="24" height="24"><strong>lostic.wft</strong><span>Interface preview</span></div>
                        <div class="demo-body">
                            <div class="demo-panel" id="preview-themes">
                                <h3>Choose a theme</h3>
                                <div class="swatches" role="group" aria-label="Preview colors">
                                    <button type="button" data-tone="violet" aria-pressed="true"><i></i>Violet</button>
                                    <button type="button" data-tone="ice" aria-pressed="false"><i></i>Ice</button>
                                    <button type="button" data-tone="ember" aria-pressed="false"><i></i>Ember</button>
                                </div>
                                <div class="demo-theme"><span>Menu accent</span><i></i><i></i><i></i></div>
                            </div>
                            <div class="demo-panel" id="preview-hud" hidden>
                                <h3>HUD layout</h3>
                                <div class="demo-hud"><span>FPS</span><span>Keybinds</span><span>Armor</span></div>
                            </div>
                            <div class="demo-panel" id="preview-keys" hidden>
                                <h3>Keybinds</h3>
                                <div class="demo-keys"><span>Open client menu</span><kbd>Right Shift</kbd></div>
                                <div class="demo-keys"><span>Module shortcuts</span><span>Customizable</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="installation" class="section install" aria-labelledby="install-title">
            <div class="section-heading"><h2 id="install-title">Install on Fabric.</h2><p>Minecraft Java 1.21.11 · Java 21 or newer</p></div>
            <ol class="install-list">
                <li><h3>Set up your Fabric profile</h3><p>Use Fabric Loader 0.18.4 or newer for Minecraft 1.21.11.</p></li>
                <li><h3>Add the mod files</h3><p>Get lostic.wft from the Discord download channel. Add it and the Fabric API for 1.21.11 to your profile’s <code>mods</code> folder.</p></li>
                <li><h3>Launch Minecraft</h3><p>Select the Fabric profile and press <kbd>Right Shift</kbd> in-game to open the lostic menu.</p></li>
            </ol>
        </section>

        <section id="discord" class="section release" aria-labelledby="release-title">
            <div class="release-body">
                <h2 id="release-title">Get lostic.wft on Discord.</h2>
                <p>Join the server and open the download channel for the Fabric release.</p>
                <a class="button primary" href="https://discord.gg/HbZGSuHnSk">Join Discord <span aria-hidden="true">↗</span></a>
            </div>
        </section>
    </main>

    <footer class="wrap footer">
        <a class="wordmark" href="#top"><img src="assets/icon.png" width="30" height="30" alt="">lostic<span>.wft</span></a>
        <p>Developed by rexar</p>
        <a class="back-to-top" href="#top">Back to top ↑</a>
    </footer>
</body>
</html>

```

