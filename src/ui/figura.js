import { esc } from '../nucleo/dom.js';

function figura({src, alt, caption, ancho, alto}) {
  return `<figure class="figura-apunte"><a href="${esc(src)}" target="_blank" rel="noopener" aria-label="Ampliar figura. ${esc(alt)}">
    <img src="${esc(src)}" alt="${esc(alt)}" width="${ancho}" height="${alto}" loading="lazy" decoding="async"></a>
    ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
}
export { figura };
