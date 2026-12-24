# Components

The site uses vanilla HTML and CSS. The CTA link variants and preview controls are inline. Their HTML is in `index.html`; their complete style definitions are in `theme.md`. The complete preview behavior follows.


```javascript
'use strict';

const previewButtons = document.querySelectorAll('[data-preview]');
const previewPanels = document.querySelectorAll('.demo-panel');
const themeButtons = document.querySelectorAll('button[data-tone]');
const demoWindow = document.querySelector('.demo-window');

function markSelected(buttons, selected) {
    for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button === selected));
    }
}

for (const button of previewButtons) {
    button.addEventListener('click', () => {
        markSelected(previewButtons, button);
        const panelId = button.getAttribute('aria-controls');
        for (const panel of previewPanels) {
            panel.hidden = panel.id !== panelId;
        }
    });
}

for (const button of themeButtons) {
    button.addEventListener('click', () => {
        markSelected(themeButtons, button);
        demoWindow.dataset.tone = button.dataset.tone;
    });
}

```

