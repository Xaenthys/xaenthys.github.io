'use strict';

for (const trigger of document.querySelectorAll('.accordion-trigger')) {
    const panel = trigger.nextElementSibling;

    function setExpanded(expanded) {
        trigger.setAttribute('aria-expanded', String(expanded));
        panel.inert = !expanded;
    }

    setExpanded(false);
    trigger.addEventListener('click', () => setExpanded(panel.inert));
}
