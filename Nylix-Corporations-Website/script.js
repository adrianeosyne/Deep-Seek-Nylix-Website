const LOGO = 'https://cdn.phototourl.com/member/2026-07-27-d16650da-1605-441d-a7f4-72bd332106e5.png';
const FALLBACK_LOGO = 'assets/images/nylix-mark.svg';

const icons = {
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
};

const current = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
const navItems = [
  ['index', 'Home'], ['projects', 'Projects'], ['hosting', 'Nylix Host'],
  ['rules', 'Rules'], ['tos', 'Terms'], ['privacy', 'Privacy']
];

function logoMarkup() {
  return `<img class="brand-logo" src="${LOGO}" alt="Nylix Corporations logo" onerror="this.onerror=null;this.src='${FALLBACK_LOGO}'">`;
}

function buildHeader() {
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `<div class="container nav">
    <a class="brand" href="index.html" aria-label="Nylix Corporations home">${logoMarkup()}<span class="brand-name">Nylix <span>Corporations</span></span></a>
    <nav class="nav-links" id="main-nav" aria-label="Main navigation">
      ${navItems.map(([path, label]) => `<a href="${path === 'index' ? 'index' : path}.html" class="${current === path ? 'active' : ''}">${label}</a>`).join('')}
    </nav>
    <div class="nav-actions">
      <a class="button button-secondary nav-discord" href="https://discord.gg/V5GkvKmjRt" target="_blank" rel="noopener">Join Discord</a>
      <button class="icon-button theme-toggle" aria-label="Switch color theme"></button>
      <button class="icon-button menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">${icons.menu}</button>
    </div>
  </div>`;
  document.body.prepend(header);

  const themeButton = header.querySelector('.theme-toggle');
  const stored = localStorage.getItem('nylix-theme');
  const initial = stored || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  setTheme(initial);
  themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'));

  const toggle = header.querySelector('.menu-toggle');
  const menu = header.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 24), {passive:true});
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('nylix-theme', theme);
  const btn = document.querySelector('.theme-toggle');
  if (btn) {
    btn.innerHTML = theme === 'light' ? icons.moon : icons.sun;
    btn.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
  }
}

const faqByPage = {
  hosting: [
    ['Is Nylix Host actually free?', 'Yes. Nylix Host offers free Discord bot hosting so creators can get online without paying first. Fair-use limits help keep the platform available to everyone.'],
    ['What can I host?', 'The service is purpose-built for Discord bots. Supported runtimes and current limits are shown in the panel when you create a server.'],
    ['How do I get started?', 'Join the Nylix Host Discord, read the current setup guide, then open the panel at host.nylix.pro to deploy your bot.'],
    ['Where can I get help?', 'The Nylix Host Discord is the fastest place to find service updates, documentation, and community support.']
  ],
  projects: [
    ['Which projects are currently active?', 'Nylix Host, Mizaro, Nylixia, Xeon, and Nylix are part of the current Nylix portfolio. Availability may vary while products are being developed or updated.'],
    ['What happened to Lecasio?', 'Lecasio has been discontinued. Its next chapter is Mizaro, which carries its multipurpose foundation forward with all Lecasio features and more.'],
    ['Can I suggest a feature?', 'Absolutely. Join our community Discord to share thoughtful feedback and ideas with the team.'],
    ['Are all bots free to use?', 'Each project has its own access model and limits. Check the relevant project announcement or Discord for the latest details.']
  ],
  rules: [
    ['Where do these rules apply?', 'They apply across Nylix-operated websites, Discord communities, hosting services, bots, and related spaces unless a product publishes additional rules.'],
    ['What happens after a rule violation?', 'Actions depend on severity and context, and may include a warning, content removal, temporary restriction, or permanent loss of access.'],
    ['How do I report a concern?', 'Contact the moderation team through the official Nylix Corporations Discord and provide relevant, unedited context.'],
    ['Can the rules change?', 'Yes. Rules may evolve as the community and services grow. Material updates will be reflected on this page.']
  ],
  tos: [
    ['How old must I be to use Nylix services?', 'You must meet the minimum digital-consent age that applies in your location and Discord’s own eligibility requirements when using Discord-connected services.'],
    ['Can my access be suspended?', 'Yes. Access may be limited or terminated when needed for safety, security, legal compliance, service integrity, or violations of these terms.'],
    ['Are services guaranteed to be online?', 'No online service can promise uninterrupted availability. We work to keep products reliable, but maintenance and unexpected interruptions can happen.'],
    ['Who owns my bot code?', 'You retain rights to code you own. By uploading or processing it, you grant only the permissions reasonably necessary to operate the requested service.']
  ],
  privacy: [
    ['Does Nylix sell personal data?', 'No. We do not sell personal information.'],
    ['What data may Discord bots process?', 'Depending on features used, bots may process Discord IDs, server IDs, command inputs, preferences, and limited message content needed to fulfill a request.'],
    ['How long is data kept?', 'We keep information only for as long as needed for the stated purpose, security, legal requirements, and legitimate service operations.'],
    ['How can I request data support?', 'Contact the team through the official Nylix Corporations Discord with enough information to verify and route your request safely.']
  ],
  index: [
    ['What does Nylix Corporations build?', 'We build useful Discord bots, AI-powered community tools, and accessible hosting products for creators and communities.'],
    ['Is Nylix Host free?', 'Yes. Nylix Host provides free Discord bot hosting. Visit the dedicated Host page for access links and current service details.'],
    ['Is Lecasio still available?', 'Lecasio is discontinued. Mizaro is its successor, bringing forward all of Lecasio’s features and expanding well beyond them.'],
    ['How can I follow development?', 'Join the Nylix Corporations Discord for product announcements, progress notes, support, and community discussion.']
  ]
};

function buildFaq() {
  const target = document.querySelector('[data-faq]');
  if (!target) return;
  const items = faqByPage[current] || faqByPage.index;
  target.innerHTML = items.map(([q,a], i) => `<div class="faq-item ${i === 0 ? 'open' : ''}">
    <button class="faq-question" aria-expanded="${i === 0}"><span>${q}</span><span aria-hidden="true">+</span></button>
    <div class="faq-answer"><div><p>${a}</p></div></div>
  </div>`).join('');
  target.querySelectorAll('.faq-question').forEach(button => button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', isOpen);
  }));
}

function buildFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `<div class="container">
    <div class="footer-grid">
      <div><a class="brand" href="index.html">${logoMarkup()}<span class="brand-name">Nylix <span>Corporations</span></span></a><p class="footer-blurb">Thoughtful bots, accessible hosting, and useful technology built for online communities.</p></div>
      <div class="footer-col"><strong>Explore</strong><a href="projects.html">Projects</a><a href="hosting.html">Nylix Host</a><a href="https://host.nylix.pro" target="_blank" rel="noopener">Host Panel ↗</a></div>
      <div class="footer-col"><strong>Company</strong><a href="rules.html">Rules</a><a href="tos.html">Terms</a><a href="privacy.html">Privacy</a></div>
      <div class="footer-col"><strong>Community</strong><a href="https://discord.gg/V5GkvKmjRt" target="_blank" rel="noopener">Corporations Discord ↗</a><a href="https://discord.gg/nylixhost" target="_blank" rel="noopener">Host Discord ↗</a><a href="https://www.nylix.pro" target="_blank" rel="noopener">nylix.pro ↗</a></div>
    </div>
    <div class="footer-bottom"><span>© <span id="year"></span> Nylix Corporations. Built with care.</span><span>Independent technology for thriving communities.</span></div>
  </div>`;
  document.body.append(footer);
  footer.querySelector('#year').textContent = new Date().getFullYear();
}

function initReveal() {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

buildHeader();
buildFaq();
buildFooter();
initReveal();
