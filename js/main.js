(() => {
'use strict';


const SITE = {
  name: '35mm Productions',
  logo: 'media/logo-35mm-header.png',      
  logoLarge: 'media/logo-35mm-footer.png', 
  email: '35mmproduction.cc@gmail.com',
  phone: '+65 8925 8443',           
  whatsapp: '6589258443',           
  socials: [                       
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'YouTube',   url: 'https://www.youtube.com/' },
    { label: 'LinkedIn',  url: 'https://www.linkedin.com/company/35mm-production/' },
    { label: 'Facebook',  url: 'https://www.facebook.com/' }
  ]
};


const HERO_SLIDES = [
  { album: 'wedding',  src: 'media/full/wedding-06.webp',  pos: '50% 40%',
    slivers: ['media/thumb/wedding-04.webp', 'media/thumb/wedding-08.webp', 'media/thumb/wedding-02.webp'] },
  { album: 'model',    src: 'media/full/model-09.webp',    pos: '50% 35%',
    slivers: ['media/thumb/model-03.webp', 'media/thumb/model-05.webp', 'media/thumb/model-01.webp'] },
  { album: 'birthday', src: 'media/full/birthday-01.webp', pos: '50% 50%',
    slivers: ['media/thumb/birthday-05.webp', 'media/thumb/birthday-06.webp', 'media/thumb/birthday-04.webp'] },
  { album: 'model',    src: 'media/full/model-01.webp',    pos: '50% 30%',
    slivers: ['media/thumb/model-10.webp', 'media/thumb/model-06.webp', 'media/thumb/model-02.webp'] },
  { album: 'wedding',  src: 'media/full/wedding-06.webp',  pos: '50% 45%',
    slivers: ['media/thumb/wedding-07.webp', 'media/thumb/wedding-09.webp', 'media/thumb/wedding-03.webp'] }
];
const SLIDE_SECONDS = 7;


const ALBUMS = [
  { id: 'sound',    title: 'Brand Shoots',      cover: 'media/brand-shoots-cover.webp',
    blurb: 'Brand films and content for businesses: products, people and spaces in motion.' },
  { id: 'birthday', title: 'Event Coverage',    cover: 'media/thumb/birthday-01.webp',
    // Stories group this album into separate events. Give each item a matching story: '...'.
    stories: [
      { id: 'birthdays', kind: 'Private events',  title: 'Birthday celebrations', note: 'From a second birthday carnival to a seventieth in silver and gold: every age, every guest, every moment.' },
      { id: 'outreach', kind: 'Community event', title: 'Community outreach',      note: 'A talk on family and community, and the full room that came for it.' },
      { id: 'rom', kind: 'Solemnisation', title: 'ROM ceremony', note: 'An intimate registry-of-marriage morning: the details, the embraces and two families with rings to show.' }
    ],
    blurb: 'Birthdays, solemnisations and community events: candid, colourful and full of life.' },
  { id: 'wedding',  title: 'Wedding Portraits', cover: 'media/thumb/wedding-06.webp',
    blurb: 'Vows, rituals and the quiet moments in between, captured with patience and light.' },
  { id: 'model',    title: 'Model Shoots',      blurb: 'Portrait and fashion work built on deliberate light, styling and form.' },
  { id: 'stage',    title: 'Stage Productions', blurb: 'Key art, posters and promo reels made to tell the story before the curtain rises.' }
];


const GALLERY = [
  // Weddings
  { album: 'wedding', type: 'image', title: 'The rings', alt: 'Couple smiling and showing their rings on a sunny lawn', src: 'media/full/wedding-01.webp', thumb: 'media/thumb/wedding-01.webp', ratio: '3/2' },
  { album: 'wedding', type: 'image', title: 'City garden', alt: 'Couple sitting together in a garden with the city skyline behind them', src: 'media/full/wedding-02.webp', thumb: 'media/thumb/wedding-02.webp', ratio: '2/3' },
  { album: 'wedding', type: 'image', title: 'Together', alt: 'Couple embracing outside a glass building', src: 'media/full/wedding-03.webp', thumb: 'media/thumb/wedding-03.webp', ratio: '2/3' },
  { album: 'wedding', type: 'image', title: 'A gentle moment', alt: 'Bride touching the groom’s face as her dupatta flows in the breeze', src: 'media/full/wedding-04.webp', thumb: 'media/thumb/wedding-04.webp', ratio: '2/3' },
  { album: 'wedding', type: 'image', title: 'Under the canopy', alt: 'Couple standing beneath trees in front of a modern building', src: 'media/full/wedding-05.webp', thumb: 'media/thumb/wedding-05.webp', ratio: '2/3' },
  { album: 'wedding', type: 'image', title: 'Stolen glance', alt: 'Couple gazing at each other, framed by soft green leaves', src: 'media/full/wedding-06.webp', thumb: 'media/thumb/wedding-06.webp', ratio: '16/9' },
  { album: 'wedding', type: 'image', title: 'Window light', alt: 'Couple laughing together by tall sunlit windows', src: 'media/full/wedding-07.webp', thumb: 'media/thumb/wedding-07.webp', ratio: '2/3' },
  { album: 'wedding', type: 'image', title: 'The twirl', alt: 'Bride twirling in an ivory and pink lehenga', src: 'media/full/wedding-08.webp', thumb: 'media/thumb/wedding-08.webp', ratio: '2/3' },
  { album: 'wedding', type: 'image', title: 'Portrait in pink', alt: 'Portrait of the bride in an ivory lehenga with a pink dupatta', src: 'media/full/wedding-09.webp', thumb: 'media/thumb/wedding-09.webp', ratio: '2/3' },

  // Celebrations
  { album: 'birthday', story: 'birthdays', type: 'video', title: 'A carnival 2nd birthday', poster: 'media/event-birthday-01.jpg', video: 'media/event-birthday-01.mp4', ratio: '16/9' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'Carnival setup', alt: 'Carnival-themed birthday backdrop with balloons, carousel and Ferris wheel cut-outs and a glowing number 2', src: 'media/full/birthday-01.webp', thumb: 'media/thumb/birthday-01.webp', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'A playful hello', alt: 'Smiling man holding hands with a little girl at the party', src: 'media/full/birthday-02.webp', thumb: 'media/thumb/birthday-02.webp', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'Meeting friends', alt: 'Guests chatting while holding a toddler in a white jacket and a baby in a green cap', src: 'media/full/birthday-03.webp', thumb: 'media/thumb/birthday-03.webp', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'Curious eyes', alt: 'Toddler in a white jacket looking around the room', src: 'media/full/birthday-04.webp', thumb: 'media/thumb/birthday-04.webp', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'Through the window', alt: 'Family smiling through a door window as a little girl eats a cupcake', src: 'media/full/birthday-05.webp', thumb: 'media/thumb/birthday-05.webp', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'First bites', alt: 'Little girl in a pink dress and headband watching a spoonful of food', src: 'media/full/birthday-06.webp', thumb: 'media/thumb/birthday-06.webp', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'The feast', alt: 'Rice and curry in serving trays at the party buffet', src: 'media/full/birthday-07.webp', thumb: 'media/thumb/birthday-07.webp', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'video', title: 'A 70th in silver and gold', poster: 'media/event-birthday-02.jpg', video: 'media/event-birthday-02.mp4', ratio: '16/9', wideRatio: '2.06/1' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'Mic in hand', alt: 'Guest of honour in a black sherwani with silver embroidery smiling with a microphone amid stage haze', src: 'media/full/birthday-08.jpg', thumb: 'media/thumb/birthday-08.jpg', ratio: '2/3' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'Friends and family', alt: 'Smiling family and friends gathered around a round dinner table against damask wallpaper', src: 'media/full/birthday-10.jpg', thumb: 'media/thumb/birthday-10.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'The spread', alt: 'Row of chafing dishes filled with mutton and prawn curries at the buffet', src: 'media/full/birthday-09.jpg', thumb: 'media/thumb/birthday-09.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'birthdays', type: 'image', title: 'Thumbs up', alt: 'Seven friends posing together, thumbs up, in a teal-walled bar', src: 'media/full/birthday-11.jpg', thumb: 'media/thumb/birthday-11.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'outreach', type: 'image', title: 'Speaking on family', alt: 'Speaker in a saree holding a microphone beside a slide reading Types of Family Structures', src: 'media/full/outreach-01.jpg', thumb: 'media/thumb/outreach-01.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'outreach', type: 'image', title: 'A full room', alt: 'Group photo of attendees seated at round tables under colourful tinsel decorations', src: 'media/full/outreach-02.jpg', thumb: 'media/thumb/outreach-02.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'outreach', type: 'image', title: 'Hands at work', alt: 'Close-up over the shoulder of an attendee sketching boxes in pencil on paper at a red-covered table', src: 'media/full/outreach-03.jpg', thumb: 'media/thumb/outreach-03.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'rom', type: 'image', title: 'Lit up for the day', alt: "Lightbox sign spelling out the couple's wedding hashtag beside pink roses", src: 'media/full/rom-01.jpg', thumb: 'media/thumb/rom-01.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'rom', type: 'image', title: 'Gold on velvet', alt: "Close-up of an ornate gold choker and earrings resting on black velvet", src: 'media/full/rom-02.jpg', thumb: 'media/thumb/rom-02.jpg', ratio: '2/3' },
  { album: 'birthday', story: 'rom', type: 'image', title: 'The lagan patrika', alt: "Hands holding an embroidered lagan patrika folder with a gold filigree medallion", src: 'media/full/rom-06.jpg', thumb: 'media/thumb/rom-06.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'rom', type: 'image', title: 'The welcome table', alt: "Illustrated couple's sign with two cookie characters among wrapped gifts and jewellery boxes", src: 'media/full/rom-03.jpg', thumb: 'media/thumb/rom-03.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'rom', type: 'image', title: 'The big hug', alt: "Groom in a floral kurta embracing a laughing friend as relatives cheer behind them", src: 'media/full/rom-04.jpg', thumb: 'media/thumb/rom-04.jpg', ratio: '3/2' },
  { album: 'birthday', story: 'rom', type: 'image', title: 'Rings to show', alt: "Couple and parents smiling and holding up their hands to show the new rings", src: 'media/full/rom-05.jpg', thumb: 'media/thumb/rom-05.jpg', ratio: '3/2' },

  // Stage Productions
  { album: 'stage', type: 'image', title: 'Teaser poster', alt: 'Oh Kadhal Kayalvizhi teaser poster with the lead holding a clapperboard against a painted sky', src: 'media/full/stage-poster-01.webp', thumb: 'media/thumb/stage-poster-01.webp', ratio: '4/5', fit: 'contain' },
  { album: 'stage', type: 'video', title: 'Production reel 01', poster: 'media/posters/stage-reel-01.webp', embed: 'https://www.instagram.com/reel/DeOxmabpEu_/', ratio: '9/16', fit: 'contain' },
  { album: 'stage', type: 'image', title: 'Cast poster', alt: 'Oh Kadhal Kayalvizhi cast poster: the cast looking down into the camera against a blue sky', src: 'media/full/stage-poster-02.webp', thumb: 'media/thumb/stage-poster-02.webp', ratio: '4/5', fit: 'contain' },
  { album: 'stage', type: 'video', title: 'Production reel 02', poster: 'media/posters/stage-reel-02.webp', embed: 'https://www.instagram.com/reel/Dd8rnN1Jq94/', ratio: '9/16', fit: 'contain' },
  { album: 'stage', type: 'image', title: 'Event details', alt: 'Oh Kadhal Kayalvizhi event details poster with a figure reaching into rays of blue light', src: 'media/full/stage-poster-03.webp', thumb: 'media/thumb/stage-poster-03.webp', ratio: '4/5', fit: 'contain' },
  { album: 'stage', type: 'video', title: 'Production reel 03', poster: 'media/posters/stage-reel-03.webp', embed: 'https://www.instagram.com/reel/DaaJJMQJdqB/', ratio: '9/16', fit: 'contain' },

  // Brand Films
  { album: 'sound', type: 'video', title: 'Showroom brand film', poster: 'media/brand-film-01.webp', embed: 'https://youtu.be/a4723K_n7Wc', ratio: '16/9' },
  { album: 'sound', type: 'video', title: 'Client story reel', poster: 'media/brand-reel-01.webp', video: 'media/brand-reel-01.webm', videoMp4: 'media/brand-reel-01.mp4', ratio: '9/16' },

  // Fashion & Portrait
  { album: 'model', type: 'image', title: 'Blue hour', alt: 'Model in a denim jacket looking upward under blue light and geometric shadows', src: 'media/full/model-01.webp', thumb: 'media/thumb/model-01.webp', ratio: '2/3' },
  { album: 'model', type: 'image', title: 'Light rays', alt: 'Model in a hijab and white skirt standing in rays of light under a geometric canopy', src: 'media/full/model-02.webp', thumb: 'media/thumb/model-02.webp', ratio: '9/16' },
  { album: 'model', type: 'image', title: 'Through the veil', alt: 'Model in a hijab seen through a sheer curtain glowing yellow and violet', src: 'media/full/model-03.webp', thumb: 'media/thumb/model-03.webp', ratio: '9/16' },
  { album: 'model', type: 'image', title: 'Soft frame', alt: 'Model in a lilac hijab and purple top framed by soft white light', src: 'media/full/model-04.webp', thumb: 'media/thumb/model-04.webp', ratio: '9/16' },
  { album: 'model', type: 'image', title: 'Ember glow', alt: 'Model in a pink hijab smiling between glowing red and orange light sculptures', src: 'media/full/model-05.webp', thumb: 'media/thumb/model-05.webp', ratio: '9/16' },
  { album: 'model', type: 'image', title: 'Optical waves', alt: 'Model in a lilac hijab against a blue and white wave-patterned light installation', src: 'media/full/model-06.webp', thumb: 'media/thumb/model-06.webp', ratio: '9/16' },
  { album: 'model', type: 'image', title: 'From below', alt: 'Model in a white graphic tee posing beneath rows of stadium seats', src: 'media/full/model-07.webp', thumb: 'media/thumb/model-07.webp', ratio: '3/4' },
  { album: 'model', type: 'image', title: 'On the ledge', alt: 'Model in a white graphic tee and high-top sneakers sitting on a white balustrade', src: 'media/full/model-08.webp', thumb: 'media/thumb/model-08.webp', ratio: '2/3' },
  { album: 'model', type: 'image', title: 'Front & back', alt: 'Two models showing the front and back prints of matching white floral tees', src: 'media/full/model-09.webp', thumb: 'media/thumb/model-09.webp', ratio: '4/3' },
  { album: 'model', type: 'image', title: 'Night shooter', alt: 'Model in a denim jacket holding a camera on a lit bridge at night', src: 'media/full/model-10.webp', thumb: 'media/thumb/model-10.webp', ratio: '9/16' }
];


const WEB_PROJECTS = [
  { name: 'AAPIX Production', url: 'https://aapixproduction.netlify.app/',
    blurb: 'Portfolio website for a film and photography studio: commercials, brand campaigns, short films and portraits.',
    tags: ['Website design', 'UI/UX', 'Frontend'] },
  { name: 'Brown Girl Bakes', url: 'https://browngirlbakes.netlify.app/',
    blurb: 'Website for a Singapore brownie bakery: flavour menu, ingredients and a quotation enquiry form for gifting, events and bulk orders.',
    tags: ['Website design', 'UI/UX', 'Frontend'] },
  { name: 'Roshini K Frames', url: 'https://roshinikframes.netlify.app/',
    blurb: 'Portfolio website for photography, film and editing work: weddings, stage productions, brand films and model portraits.',
    tags: ['Website design', 'UI/UX', 'Frontend'] },
  { name: 'Vanakkam Makkals', url: 'https://vanakkammakkalsfinaldraft.netlify.app/',
    blurb: 'Website for a Singapore Indian and Hindu community initiative: who they are, event highlights and a Get Involved sign-up form.',
    tags: ['Website design', 'UI/UX', 'Frontend'] },
  // DesignMatch blocks being shown inside other sites, so screenshots are shown instead (shot / shotMobile).
  { name: 'DesignMatch', url: 'https://designmatch-gehp.onrender.com/#/',
    shot: 'media/web/designmatch-desktop.jpg', shotMobile: 'media/web/designmatch-mobile.jpg',
    blurb: 'Web platform for Singapore homeowners to browse real renovation projects from verified interior designers, shortlist favourites and contact the designer directly.',
    tags: ['Web app', 'UI/UX', 'Full-stack'] }
];


const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const pad = n => String(n).padStart(2, '0');
const safeUrl = u => { try { const x = new URL(u); return ['https:', 'http:', 'mailto:'].includes(x.protocol) ? x.href : '#'; } catch (e) { return '#'; } };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>';
const MARK = '<svg class="brand__mark" viewBox="0 0 30 22" aria-hidden="true"><rect x=".75" y=".75" width="28.5" height="20.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="7" y="5.5" width="16" height="11" fill="#E4572E"/></svg>';
const WA_PATH = '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.9.99 6.69 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.46 9.46zm8.05-17.52A11.32 11.32 0 0 0 12.04.65C5.77.65.66 5.75.66 12.03c0 2 .52 3.96 1.52 5.69L.57 23.6l6.02-1.58a11.34 11.34 0 0 0 5.44 1.39h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.33-8.05z"/>';

const itemsOf = id => GALLERY.filter(it => it.album === id);
const ALBUM_LIST = ALBUMS.filter(a => itemsOf(a.id).length);
const albumById = id => ALBUM_LIST.find(a => a.id === id);
const coverSrc = a => a.cover || ((itemsOf(a.id).find(it => it.thumb || it.src || it.poster) || {}).thumb) || ((itemsOf(a.id).find(it => it.src || it.poster) || {}).src) || ((itemsOf(a.id).find(it => it.poster) || {}).poster) || '';
const host = u => { try { return new URL(u).hostname.replace(/^(www|m)\./, ''); } catch (e) { return ''; } };
const platform = u => /instagram\.com$/.test(host(u)) ? 'Instagram' : /(facebook\.com|fb\.watch)$/.test(host(u)) ? 'Facebook' : /youtu/.test(host(u)) ? 'YouTube' : /vimeo/.test(host(u)) ? 'Vimeo' : 'Film';
const isSocial = u => ['Instagram', 'Facebook'].includes(platform(u));
// Items in story order (stories first, then anything without a story), so the viewer follows the page.
function orderedItems(id) {
  const a = ALBUMS.find(x => x.id === id), list = itemsOf(id);
  if (!a || !a.stories) return list;
  return a.stories.flatMap(st => list.filter(it => it.story === st.id)).concat(list.filter(it => !a.stories.some(st => st.id === it.story)));
}
function countText(id) {
  const list = itemsOf(id);
  const p = list.filter(i => i.type === 'image').length, v = list.length - p;
  return [p && `${p} ${p === 1 ? 'photo' : 'photos'}`, v && `${v} ${v === 1 ? 'film' : 'films'}`].filter(Boolean).join(' · ');
}
const lock = on => document.documentElement.classList.toggle('is-locked', on);
const setInert = on => ['#header', '#main', '.footer', '#mmenu', '.wa-float'].forEach(s => { const el = $(s); if (el) el.toggleAttribute('inert', on); });


function applySite() {
  
  const logoImg = cls => `<span class="logo-flow" style="--logo:url('${esc(SITE.logo)}')"><img class="${cls}" src="${esc(SITE.logo)}" alt="${esc(SITE.name)}"></span>`;
  $('[data-brand]').innerHTML = SITE.logo ? logoImg('brand__img') : `${MARK}<span>35mm Productions</span>`;
  const fm = $('[data-footer-mark]');
  if (SITE.logo && fm) {
    const big = SITE.logoLarge || SITE.logo;
    fm.outerHTML = `<span class="footer__logo logo-flow"><img src="${esc(big)}" alt="${esc(SITE.name)}" loading="lazy" decoding="async"></span>`;
    // Only fetch the large logo for the animation when the footer is near, so phones don't download it on first load.
    const fl = $('.footer__logo'), arm = () => fl.style.setProperty('--logo', `url('${big}')`);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { arm(); io.disconnect(); } }, { rootMargin: '600px 0px' });
      io.observe(fl);
    } else arm();
  }

  $$('[data-site="email"]').forEach(a => { a.textContent = SITE.email; a.href = 'mailto:' + SITE.email; });
  $$('[data-site="email-btn"]').forEach(a => { a.href = 'mailto:' + SITE.email; });
  const WA_URL = SITE.whatsapp ? 'https://wa.me/' + SITE.whatsapp : '';
  $$('[data-site="phone"]').forEach(a => { if (SITE.phone) { a.textContent = SITE.phone; a.href = WA_URL || 'tel:' + SITE.phone.replace(/\s+/g, ''); } else a.remove(); });
  if (!SITE.phone) { const r = $('[data-phone-row]'); if (r) r.remove(); }
  $$('[data-site="wa"]').forEach(a => { if (WA_URL) a.href = WA_URL; else a.remove(); });
  $$('[data-wa-icon]').forEach(svg => { svg.innerHTML = WA_PATH; });
  $('[data-socials]').innerHTML = SITE.socials.map(s => `<li><a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a></li>`).join('');
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  $('[data-copy]').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(SITE.email); b.textContent = 'Copied'; } catch (err) { b.textContent = SITE.email; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 1800);
  });
}

function initIntro() {
  const intro = $('.intro');
  const done = () => document.body.classList.add('is-loaded');
  if (RM || !intro) { done(); if (intro) intro.remove(); return; }
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fonts, new Promise(r => setTimeout(r, 900))]).then(() => requestAnimationFrame(() => {
    document.body.classList.add('is-intro');
    setTimeout(done, 550);
    setTimeout(() => intro.remove(), 2400);
  }));
}

const SLICES = [
  { t: 18, h: 4,   dx: '-2vw' },
  { t: 47, h: 1.4, dx: '3.5vw', fx: 'c' },
  { t: 66, h: 7,   dx: '-1.4vw' },
  { t: 86, h: 1.6, dx: '2.5vw' }
];
function initHero() {
  const hero = $('.hero'), root = $('#slides'), prog = $('#progress');
  const slides = HERO_SLIDES.filter(s => s.src);
  if (!slides.length) return;
  root.innerHTML = slides.map((s, i) => {
    const pos = esc(s.pos || '50% 50%');
    return `<div class="slide" data-i="${i}" aria-hidden="true">
      <div class="slide__bg" data-bg="${esc(s.src)}" style="background-position:${pos}"></div>
      ${SLICES.map(c => `<div class="slice${c.fx ? ' slice--' + c.fx : ''}" data-bg="${esc(s.src)}" style="--t:${c.t}%;--h:${c.h}%;--dx:${c.dx};background-position:${pos}"></div>`).join('')}
      <div class="slide__shade"></div>
      ${(s.slivers || []).slice(0, 3).map((src, k) => `<div class="shard s${k + 1}"><div class="shard__in"><img data-src="${esc(src)}" alt="" decoding="async"></div></div>`).join('')}
    </div>`;
  }).join('');
  prog.innerHTML = slides.map((s, i) => `<button type="button" data-i="${i}" aria-label="Slide ${i + 1}: ${esc((albumById(s.album) || {}).title || '')}"><span></span></button>`).join('');
  hero.style.setProperty('--dur', SLIDE_SECONDS + 's');
  const els = $$('.slide', root), dots = $$('button', prog);
  let cur = -1, timer = 0, visible = true;

  const load = i => {
    const el = els[(i + els.length) % els.length];
    $$('[data-bg]', el).forEach(d => { if (!d.style.backgroundImage) d.style.backgroundImage = `url("${d.dataset.bg}")`; });
    $$('img[data-src]', el).forEach(im => { if (!im.src) im.src = im.dataset.src; });
  };
  const schedule = () => {
    clearTimeout(timer);
    if (RM || !visible || document.hidden || slides.length < 2) { hero.classList.add('is-paused'); return; }
    hero.classList.remove('is-paused');
    timer = setTimeout(() => go(cur + 1), SLIDE_SECONDS * 1000);
  };
  function go(i) {
    const n = els.length; i = (i + n) % n;
    if (i === cur) return;
    load(i); load(i + 1);
    if (cur >= 0) { els[cur].classList.remove('is-active'); els[cur].setAttribute('aria-hidden', 'true'); }
    els[i].classList.add('is-active'); els[i].removeAttribute('aria-hidden');
    dots.forEach((d, k) => { d.classList.remove('is-active'); d.classList.toggle('is-done', k < i); d.toggleAttribute('aria-current', k === i); });
    void dots[i].offsetWidth; dots[i].classList.add('is-active');
    if (cur >= 0 && !RM) { hero.classList.remove('is-burn'); void hero.offsetWidth; hero.classList.add('is-burn'); }
    $('#counter').innerHTML = `<b>${pad(i + 1)}</b> / ${pad(n)}`;
    cur = i;
    schedule();
  }
  prog.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; schedule(); }, { threshold: .2 }).observe(hero);


  let sx = 0, sy = 0;
  hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener('touchend', e => { const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });


  const optics = $('#optics');
  if (optics && !RM) {
    let px = 0, py = 0, sx = 0, sy = 0;
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * 2 - 1; py = (e.clientY - r.top) / r.height * 2 - 1; });
    hero.addEventListener('pointerleave', () => { px = 0; py = 0; });
    const t0 = performance.now();
    const tick = now => {
      requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = (now - t0) / 1000;
      sx += (px - sx) * 0.03; sy += (py - sy) * 0.03;
      const hx = 70 + 9 * Math.sin(t * 0.11) + 3 * Math.sin(t * 0.27 + 1.1) - sx * 5;
      const hy = 30 + 5 * Math.sin(t * 0.15 + 0.6) + 2 * Math.sin(t * 0.33) - sy * 4;
      optics.style.setProperty('--hx', hx.toFixed(2));
      optics.style.setProperty('--hy', hy.toFixed(2));
    };
    requestAnimationFrame(tick);
  }

  if (FINE && !RM) {
    let raf = 0, mx = 0, my = 0;
    hero.addEventListener('pointermove', e => {
      const r = $('.hero__frame').getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width) * 2 - 1; my = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; hero.style.setProperty('--mx', mx.toFixed(3)); hero.style.setProperty('--my', my.toFixed(3)); });
    });
    hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
  }
  go(0);
}

function initHeader() {
  const header = $('#header');
  const links = $$('[data-nav]');
  const secs = links.map(l => document.getElementById(l.dataset.nav)).filter(Boolean);
  const hero = $('.hero');
  const onScroll = () => {
    const past = scrollY > (hero ? hero.offsetHeight * 0.6 : 10);
    header.classList.toggle('is-scrolled', past);
    document.body.classList.toggle('has-hero', !!hero); document.body.classList.toggle('past-hero', past);
    const probe = innerHeight * 0.4;
    let cur = null;
    secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) cur = s.id; });
    links.forEach(l => l.classList.toggle('is-active', l.dataset.nav === cur));
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  const btn = $('.menu-btn'), menu = $('#mmenu');
  const set = v => { btn.setAttribute('aria-expanded', v); btn.setAttribute('aria-label', v ? 'Close menu' : 'Open menu'); menu.classList.toggle('is-open', v); document.body.classList.toggle('menu-open', v); lock(v); };
  btn.addEventListener('click', () => set(!menu.classList.contains('is-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) set(false); });
  addEventListener('resize', () => { if (innerWidth > 820 && menu.classList.contains('is-open')) set(false); });
}

function initCode() {
  $$('[data-code] code').forEach(code => {
    code.innerHTML = code.innerHTML.split('\n').map((l, i) => `<span class="ln" style="--l:${i}">${l || ' '}</span>`).join('');
  });
}

function initSmoothScroll() {
  if (RM || !FINE) return;                       
  const html = document.documentElement;
  html.style.scrollBehavior = 'auto';
  const EASE = 0.085;
  let target = scrollY, current = scrollY, running = false;
  const max = () => document.documentElement.scrollHeight - innerHeight;
  const loop = () => {
    current += (target - current) * EASE;
    if (Math.abs(target - current) < 0.4) { current = target; running = false; }
    scrollTo(0, current);
    if (running) requestAnimationFrame(loop);
  };
  const run = () => { if (!running) { running = true; current = scrollY; requestAnimationFrame(loop); } };
  const canScrollInside = (el, dy) => {
    for (; el && el !== document.body && el !== html; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) {
        if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) || (dy < 0 && el.scrollTop > 0)) return true;
      }
    }
    return false;
  };
  addEventListener('wheel', e => {
    if (e.ctrlKey || html.classList.contains('is-locked') || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (canScrollInside(e.target, e.deltaY)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    if (!running) target = scrollY;
    target = Math.max(0, Math.min(max(), target + e.deltaY * unit));
    run();
  }, { passive: false });
  addEventListener('scroll', () => { if (!running) { target = current = scrollY; } }, { passive: true });
  // in-page links glide with the same easing
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    const id = a.getAttribute('href');
    if (id.length < 2 || id.startsWith('#album-')) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    const pad = parseFloat(getComputedStyle(html).scrollPaddingTop) || 0;
    target = Math.max(0, Math.min(max(), el.getBoundingClientRect().top + scrollY - (id === '#top' ? 0 : pad)));
    history.replaceState(history.state, '', id);
    run();
  });
}

function initReveal() {
  $$('[data-stagger]').forEach(g => Array.from(g.children).forEach((c, i) => { c.setAttribute('data-reveal', ''); c.style.setProperty('--rd', (i * 0.09).toFixed(2) + 's'); }));
  const els = $$('[data-reveal], [data-code]');
  if (RM || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
}

function initWeb() {
  const list = $('#web-list'), browser = $('#browser'), view = $('#browser-view');
  if (!list || !WEB_PROJECTS.length) return;
  const DESK = { w: 1440, h: 900 }, PHONE = { w: 390, h: 844 };
  let cur = 0, device = 'desktop', started = false, frame = null;
  const NARROW = matchMedia('(max-width: 600px)');

  list.innerHTML = WEB_PROJECTS.map((p, i) => `<button type="button" class="web__item" data-i="${i}" aria-pressed="false">
      <span class="web__no">${pad(i + 1)}</span>
      <span class="web__name">${esc(p.name)}</span>
      <span class="web__meta">${esc(p.blurb)}<span class="web__tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</span></span>
    </button>`).join('');

  const fit = () => {
    if (!frame) return;
    const r = view.getBoundingClientRect();
    if (device === 'desktop') {
      const sc = r.width / DESK.w;
      Object.assign(frame.style, { width: DESK.w + 'px', height: (r.height / sc) + 'px', transform: `scale(${sc})` });
    } else {
      const sc = Math.min((r.height - 56) / PHONE.h, (r.width - 40) / PHONE.w);
      const scr = $('.phone__screen', view);
      if (scr) { scr.style.width = PHONE.w * sc + 'px'; scr.style.height = PHONE.h * sc + 'px'; }
      Object.assign(frame.style, { width: PHONE.w + 'px', height: PHONE.h + 'px', transform: `scale(${sc})` });
    }
  };
  const build = () => {
    $$('.browser__frame, .phone', view).forEach(n => n.remove());
    browser.classList.remove('is-loaded', 'is-active');
    const p = WEB_PROJECTS[cur];
    const shot = device === 'mobile' ? (p.shotMobile || p.shot) : p.shot;
    browser.classList.toggle('is-shot', !!shot);
    if (shot) {
      frame = document.createElement('img');
      frame.className = 'browser__frame browser__frame--shot';
      frame.alt = p.name + ' website, ' + device + ' view';
      frame.decoding = 'async';
    } else {
      frame = document.createElement('iframe');
      frame.className = 'browser__frame';
      frame.title = p.name + ' — live preview';
      frame.loading = 'lazy';
      frame.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
    }
    frame.addEventListener('load', () => browser.classList.add('is-loaded'));
    if (device === 'mobile') {
      const ph = document.createElement('div'); ph.className = 'phone';
      const scr = document.createElement('div'); scr.className = 'phone__screen';
      scr.appendChild(frame); ph.appendChild(scr); view.appendChild(ph);
    } else view.appendChild(frame);
    fit();
    frame.src = shot || safeUrl(p.url);
  };
  const select = i => {
    cur = i;
    const p = WEB_PROJECTS[i];
    $$('.web__item', list).forEach((b, k) => { b.classList.toggle('is-active', k === i); b.setAttribute('aria-pressed', k === i); });
    $('#browser-url').textContent = p.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    $('#web-live').href = safeUrl(p.url);
    if (started) build();
  };
  list.addEventListener('click', e => { const b = e.target.closest('.web__item'); if (b && +b.dataset.i !== cur) select(+b.dataset.i); });
  $$('[data-device]').forEach(b => b.addEventListener('click', () => {
    device = b.dataset.device;
    $$('[data-device]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    browser.classList.toggle('is-mobile', device === 'mobile');
    view.style.aspectRatio = device === 'mobile' ? (NARROW.matches ? '2/3' : '16/12') : '';
    if (started) build();
  }));
  $('#browser-reload').addEventListener('click', () => { if (started) build(); });
  const activate = () => {
    if (browser.classList.contains('is-shot')) window.open(safeUrl(WEB_PROJECTS[cur].url), '_blank', 'noopener');
    else browser.classList.add('is-active');
  };
  $('#browser-shield').addEventListener('click', activate);
  $('#browser-shield').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
  view.addEventListener('mouseleave', () => browser.classList.remove('is-active'));
  addEventListener('resize', fit);
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(view);

  // On phones, start on the Mobile view so the preview is readable.
  if (NARROW.matches) $('[data-device="mobile"]').click();
  select(0);
  const start = () => { if (!started) { started = true; build(); } };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { start(); io.disconnect(); } }, { rootMargin: '400px 0px' });
    io.observe(browser);
  } else start();
}

function initAlbums() {
  $('#albums').innerHTML = ALBUM_LIST.map((a, n) => {
    const src = coverSrc(a);
    // Covers load straight away (low priority) so none of them pops in late; they fade in once ready.
    const cover = src ? `<img src="${esc(src)}" alt="" fetchpriority="low" decoding="async">` : `<span class="blank"><span class="blank__ring">${PLAY}</span></span>`;
    return `<button class="album" type="button" data-album="${esc(a.id)}" data-reveal style="--rd:${(n * 0.09).toFixed(2)}s" aria-label="Open ${esc(a.title)} album, ${esc(countText(a.id))}">
      <span class="album__cover">${cover}<span class="album__open">Open →</span><span class="album__stack">${esc(countText(a.id))}</span></span>
      <span class="album__meta"><span class="album__title">${esc(a.title)}</span><span class="album__no">${pad(n + 1)}</span></span>
      <span class="album__blurb">${esc(a.blurb)}</span>
    </button>`;
  }).join('');
  $$('.album__cover img').forEach(img => {
    const done = () => img.classList.add('is-ready');
    if (img.complete) done(); else { img.addEventListener('load', done); img.addEventListener('error', done); }
  });
  $('#albums').addEventListener('click', e => { const b = e.target.closest('[data-album]'); if (b) openAlbum(b.dataset.album); });
}

const S = { root: null, id: null, opener: null };
function renderAlbum(id) {
  const a = albumById(id); if (!a) return false;
  const list = orderedItems(id), n = ALBUM_LIST.indexOf(a);
  S.id = id;
  $('#sheet-crumb').textContent = a.title;
  $('#sheet-no').textContent = `Project ${pad(n + 1)} / ${pad(ALBUM_LIST.length)}`;
  $('#sheet-title').textContent = a.title;
  $('#sheet-desc').textContent = a.blurb || '';
  $('#sheet-count').textContent = countText(id);
  const next = ALBUM_LIST[(n + 1) % ALBUM_LIST.length];
  $('#sheet-next-title').textContent = next.title + ' →';
  $('#sheet-next').dataset.album = next.id;
  const tile = (it, i, wide, paired) => {
    const ratio = wide ? (paired ? '16/10' : (it.wideRatio || '16/9')) : (it.ratio || (it.type === 'video' ? '9/16' : '3/2'));
    const isVid = it.type === 'video';
    const src = isVid ? it.poster : (it.thumb || it.src);
    const media = src ? `<img src="${esc(src)}" alt="${esc(it.alt || it.title || '')}" loading="lazy" decoding="async">` : `<span class="blank"></span>`;
    return `<button class="tile${it.fit === 'contain' ? ' is-contain' : ''}${wide ? ' tile--wide' : ''}" type="button" data-i="${i}" style="aspect-ratio:${esc(ratio)}" aria-label="${esc((it.title || 'Item') + (isVid ? ', play film' : ', view photo'))}">
      ${media}${isVid ? `<span class="tile__tag">${esc(platform(it.embed || ''))}</span><span class="tile__play"><span>${PLAY}</span></span>` : ''}${wide && it.title ? `<span class="tile__cap">${esc(it.title)}</span>` : ''}
    </button>`;
  };
  const grid = $('#sheet-grid'), nav = $('#sheet-stories');
  const stories = (a.stories || []).filter(st => list.some(it => it.story === st.id));
  if (stories.length > 1) {
    // Event stories: each event gets its own chapter, with its film shown wide and its photos below.
    grid.className = 'stories';
    let k = 0;
    grid.innerHTML = stories.map((st, n) => {
      const its = list.filter(it => it.story === st.id), base = k; k += its.length;
      const films = its.filter(it => it.type === 'video'), photos = its.filter(it => it.type !== 'video');
      const p = photos.length, v = films.length;
      const count = [v && `${v} ${v === 1 ? 'film' : 'films'}`, p && `${p} ${p === 1 ? 'photo' : 'photos'}`].filter(Boolean).join(' · ');
      return `<section class="story" id="story-${esc(st.id)}" aria-labelledby="story-${esc(st.id)}-t">
        <header class="story__head">
          <span class="story__no">${pad(n + 1)}</span>
          <div><span class="label">${esc(st.kind || 'Event')}</span><h3 class="story__title" id="story-${esc(st.id)}-t">${esc(st.title)}</h3>${st.note ? `<p class="story__note">${esc(st.note)}</p>` : ''}</div>
          <span class="story__count">${count}</span>
        </header>
        ${films.length ? `<div class="story__films${films.length > 1 ? ' is-pair' : ''}">${films.map(it => tile(it, base + its.indexOf(it), true, films.length > 1)).join('')}</div>` : ''}
        ${p ? `<div class="masonry story__grid${p < 3 ? ' is-few' : ''}">${photos.map(it => tile(it, base + its.indexOf(it), false)).join('')}</div>` : ''}
      </section>`;
    }).join('');
    nav.innerHTML = `<span class="stories__lead">${stories.length} events</span>` + stories.map(st => `<button type="button" data-story="${esc(st.id)}">${esc(st.title)}</button>`).join('');
    nav.hidden = false;
  } else {
    grid.className = 'masonry';
    grid.innerHTML = list.map((it, i) => tile(it, i, false)).join('');
    nav.hidden = true; nav.innerHTML = '';
  }
  S.root.scrollTop = 0;
  return true;
}
function openAlbum(id, push = true) {
  if (!renderAlbum(id)) return;
  if (!S.root.classList.contains('is-open')) {
    S.opener = document.activeElement;
    S.root.classList.add('is-open'); S.root.setAttribute('aria-hidden', 'false');
    lock(true); setInert(true);
    setTimeout(() => $('#sheet-close').focus({ preventScroll: true }), 60);
  }
  if (push) history.pushState({ album: id }, '', '#album-' + id);
}
function hideAlbum() {
  if (!S.root.classList.contains('is-open')) return;
  S.root.classList.remove('is-open'); S.root.setAttribute('aria-hidden', 'true');
  lock(false); setInert(false);
  if (S.opener && document.contains(S.opener)) S.opener.focus({ preventScroll: true });
}
function closeAlbum() {
  if (history.state && history.state.album) history.back();
  else { hideAlbum(); history.replaceState(null, '', '#work'); }
}
function initSheet() {
  S.root = $('#sheet');
  $('#sheet-close').addEventListener('click', closeAlbum);
  $('[data-sheet-back]').addEventListener('click', closeAlbum);
  $('#sheet-next').addEventListener('click', e => { const id = e.currentTarget.dataset.album; renderAlbum(id); history.replaceState({ album: id }, '', '#album-' + id); });
  $('#sheet-grid').addEventListener('click', e => { const t = e.target.closest('.tile'); if (t) openLB(orderedItems(S.id), +t.dataset.i, t); });
  $('#sheet-stories').addEventListener('click', e => {
    const b = e.target.closest('[data-story]'); if (!b) return;
    const sec = $('#story-' + b.dataset.story); if (!sec) return;
    const top = sec.getBoundingClientRect().top - S.root.getBoundingClientRect().top + S.root.scrollTop - 130;
    S.root.scrollTo({ top, behavior: RM ? 'auto' : 'smooth' });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && S.root.classList.contains('is-open') && !L.open) closeAlbum(); });
  addEventListener('popstate', () => {
    if (L.open) closeLB();
    const id = history.state && history.state.album;
    if (id) openAlbum(id, false); else hideAlbum();
  });
  const m = location.hash.match(/^#album-(.+)$/);
  if (m && albumById(m[1])) { history.replaceState({ album: m[1] }, '', location.hash); openAlbum(m[1], false); }
}

const L = { open: false, list: [], i: 0, opener: null };
function toEmbed(url) {
  try {
    const u = new URL(url), h = u.hostname.replace(/^(www|m)\./, '');
    let id = '';
    if (h === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
    else if (h.endsWith('youtube.com')) id = u.searchParams.get('v') || ((u.pathname.match(/\/(embed|shorts|live)\/([^/?#]+)/) || [])[2] || '');
    if (id) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    if (h.endsWith('instagram.com')) { const m = u.pathname.match(/\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/); if (m) return `https://www.instagram.com/${m[1] === 'p' ? 'p' : 'reel'}/${m[2]}/embed/`; }
    if (h.endsWith('facebook.com') || h === 'fb.watch') return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true&allowfullscreen=true`;
    if (h.endsWith('vimeo.com')) { const m = u.pathname.match(/(\d{6,})/); if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1&dnt=1`; }
  } catch (e) {}
  return url;
}
function showLB(i) {
  const n = L.list.length; L.i = (i + n) % n;
  const it = L.list[L.i], stage = $('#lb-stage');
  stage.innerHTML = '';
  let el;
  if (it.type === 'video' && it.embed) {
    el = document.createElement('iframe');
    el.className = isSocial(it.embed) ? 'lb__frame lb__frame--tall' : 'lb__frame';
    el.src = safeUrl(toEmbed(it.embed)); el.title = it.title || 'Video';
    el.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media'; el.allowFullscreen = true;
  } else if (it.type === 'video' && it.video) {
    el = document.createElement('video');
    Object.assign(el, { controls: true, playsInline: true, autoplay: true, preload: 'auto' });
    if (it.poster) el.poster = it.poster;
    // Each browser plays the first file it supports: .webm first, then .mp4 as a backup (older iPhones).
    [it.video, it.videoMp4].filter(Boolean).forEach(src => {
      const s = document.createElement('source');
      s.src = src;
      if (/\.webm$/i.test(src)) s.type = 'video/webm';
      else if (/\.mp4$/i.test(src)) s.type = 'video/mp4';
      el.appendChild(s);
    });
  } else {
    el = new Image(); el.src = it.src || it.thumb; el.alt = it.alt || it.title || ''; el.decoding = 'async';
  }
  stage.appendChild(el);
  $('#lb-title').textContent = it.title || '';
  $('#lb-count').textContent = `${pad(L.i + 1)} / ${pad(n)}`;
  const a = albumById(it.album);
  const st = a && a.stories && a.stories.find(x => x.id === it.story);
  $('#lb-album').textContent = a ? a.title + (st ? ' · ' + st.title : '') : '';
  [1, -1].forEach(s => { const nb = L.list[(L.i + s + n) % n]; if (nb && nb.src) { const im = new Image(); im.src = nb.src; } });
}
function openLB(list, i, opener) {
  Object.assign(L, { open: true, list, opener });
  const lb = $('#lb');
  lb.classList.toggle('is-single', list.length < 2);
  lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
  S.root.setAttribute('inert', '');
  showLB(i);
  setTimeout(() => $('#lb-close').focus({ preventScroll: true }), 60);
}
function closeLB() {
  if (!L.open) return;
  L.open = false;
  const lb = $('#lb');
  lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
  $('#lb-stage').innerHTML = '';
  S.root.removeAttribute('inert');
  if (L.opener && document.contains(L.opener)) L.opener.focus({ preventScroll: true });
}
function initLB() {
  $('#lb-close').addEventListener('click', closeLB);
  $('#lb-prev').addEventListener('click', () => showLB(L.i - 1));
  $('#lb-next').addEventListener('click', () => showLB(L.i + 1));
  $('#lb-stage').addEventListener('click', e => { if (e.target.id === 'lb-stage') closeLB(); });
  addEventListener('keydown', e => {
    if (!L.open) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLB(); }
    else if (e.key === 'ArrowRight' && L.list.length > 1) showLB(L.i + 1);
    else if (e.key === 'ArrowLeft' && L.list.length > 1) showLB(L.i - 1);
  });
  let sx = 0, sy = 0;
  const st = $('#lb-stage');
  st.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  st.addEventListener('touchend', e => {
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4 && L.list.length > 1) showLB(L.i + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

[applySite, initIntro, initHero, initHeader, initCode, initAlbums, initWeb, initSmoothScroll, initSheet, initLB, initReveal]
  .forEach(fn => { try { fn(); } catch (err) { console.error('[35mm]', fn.name, err); } });
})();
