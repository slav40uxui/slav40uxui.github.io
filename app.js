(() => {
  'use strict';

  const app = document.getElementById('app');
  const segments = location.pathname.split('/').filter(Boolean);
  if (!segments.length) {
    location.replace(`/ru/${location.search}${location.hash}`);
    return;
  }
  const language = segments[0] === 'en' ? 'en' : 'ru';
  const home = `/${language}/`;
  const strings = {
    ru: {
      work: 'Проекты', approach: 'Подход', experience: 'Опыт', contact: 'Контакты',
      write: 'Написать', menu: 'Открыть меню', menuClose: 'Закрыть меню', skip: 'К содержанию',
      heroLabel: 'Продуктовый дизайнер · с 2021 года', viewWork: 'Смотреть проекты', about: 'Обо мне',
      heroNote: 'От первого сценария до проверки работающего продукта.',
      workLabel: '01 / Актуальные проекты', workTitle: 'Ответственность. Решения. Выпуск.',
      workNote: 'Собственный продукт и развитие платформы для бизнеса.',
      viewCase: 'Открыть кейс', moreWork: 'Другие задачи в продукте',
      archiveLabel: '02 / Предыдущий опыт', archiveTitle: 'Архив проектов',
      archiveNote: 'Работы прошлых лет: коммерческие проекты, тестовые задания и учебные концепции.',
      archiveBadge: 'Архив', languageLabel: 'Английский', languageAction: 'Переключить на английский язык',
      disclosure: 'В ecomoney (личных финансах) — экраны моего продукта. В кейсах deal drive (платформы для автодилеров) — вымышленные иллюстрации сценариев, без экранов и данных продукта.',
      approachLabel: '03 / Как я работаю', approachTitle: 'От продуктового решения\nдо работающей реализации.',
      approachIntro: 'В команде обсуждаю направление и защищаю решения. В собственном продукте управляю реализацией с помощью искусственного интеллекта: задаю поведение, проверяю результат и довожу изменения до выпуска.',
      approachProof: 'Рабочий процесс на примере ecomoney (личных финансов)',
      experienceLabel: '04 / Опыт', experienceTitle: 'Опыт и\nответственность.',
      experienceIntro: 'С 2021 года работаю над сайтами, приложениями и продуктовыми сценариями. В командах участвую в выборе решений и отвечаю за дизайн. Собственный продукт веду от идеи до выпуска.',
      skills: 'С чем работаю', contactLabel: 'Давайте познакомимся', contactTitle: 'Обсудим ваш\nпродукт?',
      telegram: 'telegram (мессенджер)', copy: 'Скопировать почту', copied: 'Почта скопирована',
      copyError: 'Не удалось скопировать. Адрес можно выделить и скопировать вручную.', backTop: 'Наверх',
      backWork: 'Все проекты', role: 'Моя роль', status: 'Статус', problem: 'Задача',
      decisionsLabel: 'Логика решения', decisions: 'Три ключевых решения', outcome: 'Что получилось',
      ai: 'Работа с искусственным интеллектом', detailLabel: 'Дополнительные материалы', details: 'Подробности и ограничения',
      ownership: 'За что я отвечал', stages: 'Развитие продукта', contents: 'В этом кейсе', story: 'Контекст и ответственность',
      related: 'Связанные кейсы', evidence: 'Границы результата',
      zoom: 'Увеличить изображение', close: 'Закрыть изображение', next: 'Следующий проект',
      notFound: 'Такой страницы нет', notFoundText: 'Все проекты собраны на главной странице.',
      error: 'Не удалось загрузить портфолио', errorText: 'Обновите страницу или напишите мне на почту.',
      retry: 'Обновить страницу', image: 'Изображение проекта',
    },
    en: {
      work: 'Work', approach: 'Approach', experience: 'Experience', contact: 'Contact',
      write: 'Get in touch', menu: 'Open menu', menuClose: 'Close menu', skip: 'Skip to content',
      heroLabel: 'Product designer · since 2021', viewWork: 'Explore my work', about: 'About me',
      heroNote: 'From the first user flow to a working product.',
      workLabel: '01 / Selected work', workTitle: 'Ownership. Decisions. Delivery.',
      workNote: 'An independent product and a platform built for business.',
      viewCase: 'View case study', moreWork: 'More work within the product',
      archiveLabel: '02 / Earlier work', archiveTitle: 'Project archive',
      archiveNote: 'Earlier commercial projects, design exercises and student work.',
      archiveBadge: 'Archive', languageLabel: 'Russian', languageAction: 'Switch to Russian',
      disclosure: 'ecomoney shows screens from my independent product. The deal drive cases use fictional scenario illustrations, with no product screens or data.',
      approachLabel: '03 / How I work', approachTitle: 'From product decisions\nto working software.',
      approachIntro: 'In a team, I help shape direction and make the case for design decisions. In my own product, I direct implementation with artificial intelligence: define behaviour, review the result and take changes through to release.',
      approachProof: 'See the workflow in ecomoney',
      experienceLabel: '04 / Experience', experienceTitle: 'Experience and\nresponsibility.',
      experienceIntro: 'Designing websites, applications and product workflows since 2021. In teams, I help shape decisions and take ownership of design. In my own product, I lead the work from idea to release.',
      skills: 'What I work with', contactLabel: 'Let’s connect', contactTitle: 'Let’s talk about\nyour product.',
      telegram: 'telegram', copy: 'Copy email', copied: 'Email copied',
      copyError: 'Could not copy. You can select and copy the email address.', backTop: 'Back to top',
      backWork: 'All work', role: 'My role', status: 'Status', problem: 'The challenge',
      decisionsLabel: 'Design reasoning', decisions: 'Three key decisions', outcome: 'The outcome',
      ai: 'Working with artificial intelligence', detailLabel: 'Supporting material', details: 'Details and limitations',
      ownership: 'My responsibilities', stages: 'How the product evolved', contents: 'In this case study', story: 'Context and ownership',
      related: 'Related case studies', evidence: 'What the evidence supports',
      zoom: 'Enlarge image', close: 'Close image', next: 'Next project',
      notFound: 'This page isn’t here', notFoundText: 'You can find all my projects on the homepage.',
      error: 'The portfolio could not load', errorText: 'Please reload the page, or get in touch by email.',
      retry: 'Reload page', image: 'Project image',
    },
  };
  const t = strings[language];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
  const inline = value => escape(value).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const paragraphs = value => String(value ?? '').split(/\n\s*\n/).filter(Boolean)
    .map(part => `<p>${inline(part).replace(/\n/g, '<br>')}</p>`).join('');
  const lines = value => escape(value).replace(/\n/g, '<br>');
  const arrow = (direction = 'diagonal') => `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="${direction === 'right' ? 'M4 12h15m-6-6 6 6-6 6' : direction === 'left' ? 'M20 12H5m6-6-6 6 6 6' : direction === 'down' ? 'M12 4v15m-6-6 6 6 6-6' : 'M5 19 19 5M5 5h14v14'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const caseUrl = project => `${home}work/${encodeURIComponent(project.slug)}/`;
  const imageSrc = image => typeof image?.src === 'string' && /^\/assets\/[a-zA-Z0-9._/-]+$/.test(image.src) ? image.src : '';
  const imageMarkup = (image, project, options = {}) => {
    const src = imageSrc(image);
    if (!src) return '';
    return `<img src="${escape(src)}" alt="${escape(image.alt || project.title)}" class="${escape(options.className || 'project-image')}" width="${Number(image.width) || 1600}" height="${Number(image.height) || (project.slug === 'ecomoney' ? 1000 : 960)}" loading="${options.eager ? 'eager' : 'lazy'}" decoding="async"${options.eager ? ' fetchpriority="high"' : ''}>`;
  };
  const mailUrl = data => `mailto:${encodeURIComponent(data.email || '').replace(/%40/g, '@')}`;
  const telegramUrl = data => /^https:\/\/t\.me\/[a-zA-Z0-9_]+\/?$/.test(data.telegram || '') ? data.telegram : '#contact';

  function languageSwitcher(data) {
    const alternate = language === 'ru' ? 'en' : 'ru';
    const project = segments.length === 3 && segments[1] === 'work'
      ? data.cases?.find(item => item.slug === segments[2]) : null;
    const path = project ? `/${alternate}/work/${encodeURIComponent(project.slug)}/` : `/${alternate}/`;
    const flag = alternate === 'ru' ? 'ru' : 'gb';
    return `<a class="language-switch" href="${path}${escape(location.hash)}" data-language-path="${path}" hreflang="${alternate}" aria-label="${t.languageAction}" title="${t.languageAction}"><img class="language-flag" src="/assets/flag-${flag}.svg" width="24" height="16" alt="" aria-hidden="true"><span>${t.languageLabel}</span></a>`;
  }

  function header(data) {
    const links = [['work', t.work], ['approach', t.approach], ['experience', t.experience], ['contact', t.contact]];
    const nav = links.map(([id, label]) => `<a href="${home}#${id}">${label}</a>`).join('');
    return `<header class="site-header" id="top">
      <div class="header-inner">
        <a class="brand" href="${home}" aria-label="${escape(data.name)} — ${escape(data.role)}"><img class="brand-mark" src="/assets/brand-mark.svg" width="40" height="40" alt=""><span class="brand-name">${escape(data.name)}</span></a>
        <nav class="desktop-nav" aria-label="${language === 'ru' ? 'Основная навигация' : 'Main navigation'}">${nav}</nav>
        ${languageSwitcher(data)}
        <a class="header-contact" href="${mailUrl(data)}">${t.write}${arrow()}</a>
        <button class="menu-toggle" type="button" aria-label="${t.menu}" aria-expanded="false" aria-controls="mobile-navigation"><span class="menu-lines" aria-hidden="true"><span></span><span></span></span></button>
      </div>
      <nav class="mobile-nav" id="mobile-navigation" aria-label="${language === 'ru' ? 'Мобильная навигация' : 'Mobile navigation'}" hidden>${nav}<a href="${mailUrl(data)}">${t.write}${arrow()}</a></nav>
    </header>`;
  }

  function footer(data, compact = false) {
    return `<footer class="contact-section${compact ? ' case-footer' : ''}" id="contact">
      <div class="container">
        <div class="contact-top"><p class="section-kicker">${t.contactLabel}</p><h2>${lines(t.contactTitle)}</h2></div>
        <div class="contact-links">
          <a class="contact-email" href="${mailUrl(data)}">${escape(data.email)}${arrow()}</a>
          <a class="contact-telegram" href="${escape(telegramUrl(data))}" target="_blank" rel="noopener noreferrer">${t.telegram}${arrow()}</a>
          <button class="copy-email" type="button" data-email="${escape(data.email)}" aria-label="${t.copy}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" stroke="currentColor" stroke-width="1.5"/></svg><span>${t.copy}</span></button>
        </div>
        <p class="copy-feedback" role="status" aria-live="polite"></p>
        <div class="footer-bottom"><span class="footer-name">${escape(data.name)}</span><span class="footer-role">${escape(data.role)}</span>${languageSwitcher(data)}<a class="back-top" href="#top">${t.backTop}${arrow()}</a></div>
      </div>
    </footer>`;
  }

  function projectCard(project, featured = false) {
    return `<article class="${featured ? 'project-featured' : 'project-card'}" data-color="${escape(project.color || 'blue')}">
      <a class="project-image-link" href="${caseUrl(project)}" aria-label="${t.viewCase}: ${escape(project.title)}">${imageMarkup(project.images?.[0], project, { eager: featured })}<span class="image-link-cue" aria-hidden="true">${arrow()}</span></a>
      <div class="project-caption">
        <div class="project-heading"><span class="project-number">${escape(project.number)}</span><div><p class="project-tag">${escape(project.tag)}</p><h3 class="project-title"><a href="${caseUrl(project)}">${escape(project.title)}</a></h3></div><a class="arrow-link" href="${caseUrl(project)}" aria-label="${t.viewCase}: ${escape(project.title)}">${arrow()}</a></div>
        <div class="project-description">${project.cardRole ? `<p class="project-ownership">${escape(project.cardRole)}</p>` : ''}<p>${escape(project.cardSummary || project.summary)}</p><p class="project-status">${escape(project.cardStatus || project.status)}</p></div>
      </div>
    </article>`;
  }

  function compactProject(project) {
    return `<a class="compact-project-row" href="${caseUrl(project)}">
      <span class="compact-number">${escape(project.number)}</span>
      <div class="compact-copy"><p class="project-tag">${escape(project.tag)}</p><h3 class="project-title">${escape(project.title)}</h3><p>${escape(project.cardSummary || project.summary)}</p></div>
      ${imageMarkup(project.images?.[0], project, { className: 'compact-image' })}
      <span class="compact-arrow" aria-hidden="true">${arrow()}</span>
    </a>`;
  }

  function renderHome(data) {
    const projects = Array.isArray(data.cases) ? data.cases : [];
    const current = projects.filter(project => project.group !== 'earlier');
    const main = current[0];
    const cards = current.slice(1);
    const earlier = projects.filter(project => project.group === 'earlier');
    const title = (Array.isArray(data.heroTitle) ? data.heroTitle : [data.heroTitle]).filter(Boolean);
    return `${header(data)}<main id="main" tabindex="-1">
      <section class="home-hero container" aria-labelledby="hero-title">
        <p class="hero-eyebrow"><span class="status-dot" aria-hidden="true"></span>${t.heroLabel}</p>
        <div class="hero-grid"><h1 class="hero-title" id="hero-title">${title.map((line, index) => `<span class="hero-line${index === title.length - 1 ? ' accent-line' : ''}">${escape(line)}</span>`).join('')}</h1>
          <div class="hero-aside"><p class="hero-description">${escape(data.heroDescription)}</p><div class="hero-links"><a class="text-link" href="#work">${t.viewWork}${arrow('down')}</a><a class="text-link secondary" href="#experience">${t.about}</a></div></div>
        </div>
        ${(data.focus || []).length ? `<div class="hero-focus">${data.focus.map(item => `<div><span>${escape(item.title)}</span><p>${escape(item.body)}</p></div>`).join('')}</div>` : ''}
      </section>
      <section class="container work-section" id="work" aria-labelledby="work-title">
        <div class="section-heading"><div><p class="section-kicker">${t.workLabel}</p><h2 id="work-title">${t.workTitle}</h2></div><p class="section-note">${t.workNote}</p></div>
        ${main ? projectCard(main, true) : ''}
        ${cards.length ? `<div class="project-pair">${cards.map(project => projectCard(project)).join('')}</div>` : ''}
        <p class="work-disclosure">${t.disclosure}</p>
      </section>
      ${earlier.length ? `<section class="archive-section container" id="more-work" aria-labelledby="archive-title"><div class="section-heading"><div><p class="section-kicker">${t.archiveLabel}</p><h2 id="archive-title">${t.archiveTitle}</h2></div><p class="section-note">${t.archiveNote}</p></div><div class="compact-projects archive-list" aria-label="${t.archiveTitle}">${earlier.map(compactProject).join('')}</div></section>` : ''}
      <section class="approach-section" id="approach" aria-labelledby="approach-title"><div class="container">
        <div class="approach-top"><p class="section-kicker">${t.approachLabel}</p><h2 id="approach-title">${lines(t.approachTitle)}</h2><p class="approach-intro">${t.approachIntro}</p></div>
        <div class="approach-grid">${(data.aiSteps || []).map((step, index) => `<article class="approach-step"><span class="step-number">0${index + 1}</span><h3>${escape(step.title)}</h3><p>${escape(step.body)}</p></article>`).join('')}</div>
        ${projects.some(project => project.slug === 'ecomoney') ? `<a class="approach-proof" href="${home}work/ecomoney/#ai-workflow">${t.approachProof}${arrow('right')}</a>` : ''}
      </div></section>
      <section class="container experience-section" id="experience" aria-labelledby="experience-title">
        <div class="experience-grid"><div class="experience-intro"><p class="section-kicker">${t.experienceLabel}</p><h2 id="experience-title">${lines(t.experienceTitle)}</h2><p>${t.experienceIntro}</p></div>
          <div class="experience-list">${(data.experience || []).map(job => `<article class="experience-row"><p class="experience-period">${escape(job.period)}</p><h3 class="experience-company">${escape(job.company)}</h3><p class="experience-role">${escape(job.role)}</p><p>${escape(job.description)}</p>${job.bullets?.length ? `<ul class="experience-points">${job.bullets.map(item => `<li>${inline(item)}</li>`).join('')}</ul>` : ''}${job.caseId && projects.some(p => p.slug === job.caseId) ? `<a class="experience-case" href="${home}work/${encodeURIComponent(job.caseId)}/">${t.viewCase}${arrow('right')}</a>` : ''}</article>`).join('')}</div>
        </div>
        <ul class="skills-list" aria-label="${t.skills}">${(data.skills || []).map(skill => `<li>${escape(skill)}</li>`).join('')}</ul>
      </section>
    </main>${footer(data)}`;
  }

  function zoomImage(image, project, primary = false, showCaption = true) {
    if (!imageSrc(image)) return '';
    return `<figure class="${primary ? 'case-cover container' : 'gallery-figure'}">
      <button class="image-open" type="button" data-image-src="${escape(imageSrc(image))}" data-image-width="${Number(image.width) || 1600}" data-image-alt="${escape(image.alt || project.title)}" data-image-caption="${escape(image.caption || '')}" aria-label="${t.zoom}: ${escape(image.alt || project.title)}">${imageMarkup(image, project, { eager: primary })}<span class="zoom-cue" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>
      ${showCaption && image.caption ? `<figcaption class="image-caption">${escape(image.caption)}</figcaption>` : ''}
    </figure>`;
  }

  function listMarkup(items, className = 'story-points') {
    if (!Array.isArray(items) || !items.length) return '';
    return `<ul class="${className}">${items.map(item => typeof item === 'string'
      ? `<li>${inline(item)}</li>`
      : `<li><strong>${escape(item.title || item.label)}</strong>${item.body ? `<span>${inline(item.body)}</span>` : ''}</li>`).join('')}</ul>`;
  }

  function chapterImage(section, images) {
    if (section.image && typeof section.image === 'object') return section.image;
    if (typeof section.image === 'string') return images.find(image => image.src === section.image || image.src.endsWith('/' + section.image));
    return null;
  }

  function storyChapter(section, project, images, index) {
    const image = chapterImage(section, images);
    const copy = section.paragraphs || (section.body ? [section.body] : []);
    return `<section class="story-chapter${image ? ' has-visual' : ''}" id="${escape(section.id || `chapter-${index + 1}`)}">
      <p class="chapter-label"><span>${String(index + 1).padStart(2, '0')}</span>${escape(section.eyebrow || '')}</p>
      <h2>${escape(section.title)}</h2>
      ${section.intro ? `<p class="chapter-intro">${inline(section.intro)}</p>` : ''}
      <div class="chapter-copy">${copy.map(paragraphs).join('')}${listMarkup(section.bullets)}</div>
      ${section.flow?.length ? `<ol class="logic-flow">${section.flow.map((step, i) => `<li><span class="flow-index">${String(i + 1).padStart(2, '0')}</span><h3>${escape(step.title)}</h3><p>${inline(step.body)}</p></li>`).join('')}</ol>` : ''}
      ${section.table?.headers && section.table?.rows ? `<div class="story-table-wrap"><table class="story-table"><thead><tr>${section.table.headers.map(value => `<th scope="col">${escape(value)}</th>`).join('')}</tr></thead><tbody>${section.table.rows.map(row => `<tr>${row.map((value, i) => i === 0 ? `<th scope="row">${inline(value)}</th>` : `<td>${inline(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${section.callout ? `<div class="story-callout">${paragraphs(section.callout)}</div>` : ''}
      ${image ? `<div class="chapter-visual">${zoomImage({...image, caption: section.caption || image.caption}, project)}</div>` : ''}
    </section>`;
  }

  function renderCase(data, project) {
    const all = data.cases || [];
    const next = all[(all.findIndex(item => item.slug === project.slug) + 1) % all.length];
    const images = Array.isArray(project.images) ? project.images : [];
    const sections = Array.isArray(project.sections) ? project.sections : [];
    const usedImages = new Set([images[0]?.src, ...sections.map(section => chapterImage(section, images)?.src)].filter(Boolean));
    const remainingImages = images.filter(image => !usedImages.has(image.src));
    const outcome = typeof project.outcome === 'object' ? project.outcome : {title: t.outcome, body: project.outcome};
    const related = (project.relatedIds || []).map(id => all.find(item => item.slug === id)).filter(Boolean);
    const contents = [
      {id: 'overview', title: t.story},
      ...(project.stages?.length ? [{id: 'product-stages', title: t.stages}] : []),
      ...sections.map((section, index) => ({id: section.id || `chapter-${index + 1}`, title: section.navTitle || section.title})),
      {id: 'outcome', title: t.outcome},
    ];
    return `${header(data)}<main id="main" tabindex="-1">
      <section class="case-header container" aria-labelledby="case-title">
        <a class="back-link" href="${home}#${project.group === 'earlier' ? 'more-work' : 'work'}">${arrow('left')}${t.backWork}</a>
        <p class="case-eyebrow"><span>${escape(project.number)}</span>${project.group === 'earlier' ? `<span class="archive-badge">${t.archiveBadge}</span>` : ''}${escape(project.tag)}</p>
        <h1 class="case-title" id="case-title">${escape(project.title)}</h1><p class="case-lead">${escape(project.summary)}</p>
        <div class="case-topline"><div><h2>${t.role}</h2>${paragraphs(project.role)}</div><div><h2>${t.status}</h2>${paragraphs(project.status)}</div></div>
      </section>
      ${images[0] ? zoomImage(images[0], project, true) : ''}
      <div class="case-reading container">
        <aside class="case-contents"><nav aria-label="${t.contents}"><p>${t.contents}</p><ol>${contents.map(item => `<li><a href="#${escape(item.id)}">${escape(item.title)}</a></li>`).join('')}</ol></nav></aside>
        <div class="case-narrative">
          <section class="story-overview" id="overview"><p class="section-kicker">${t.story}</p><h2>${escape(project.challengeTitle || t.problem)}</h2><div class="chapter-copy">${paragraphs(project.challenge || project.problem)}</div>
            ${project.ownership?.length ? `<div class="ownership-block"><h3>${t.ownership}</h3>${listMarkup(project.ownership, 'ownership-list')}</div>` : ''}
          </section>
          ${project.stages?.length ? `<section class="product-stages" id="product-stages"><h2>${t.stages}</h2><div class="stages-grid">${project.stages.map(stage => `<article><span class="stage-label">${escape(stage.label)}</span><h3>${escape(stage.title)}</h3><p>${inline(stage.body)}</p>${stage.status ? `<span class="stage-status">${escape(stage.status)}</span>` : ''}</article>`).join('')}</div></section>` : ''}
          ${sections.map((section, index) => storyChapter(section, project, images, index)).join('')}
          ${remainingImages.length ? `<section class="story-gallery" aria-label="${t.image}">${remainingImages.map(image => zoomImage(image, project)).join('')}</section>` : ''}
          <section class="story-outcome" id="outcome"><p class="section-kicker">${t.outcome}</p><h2>${escape(outcome.title || t.outcome)}</h2><div class="chapter-copy">${paragraphs(outcome.body)}${listMarkup(outcome.items)}</div>${outcome.note ? `<p class="outcome-note">${escape(outcome.note)}</p>` : ''}</section>
          ${project.details?.length ? `<section class="story-details" aria-labelledby="details-title"><p class="section-kicker">${t.detailLabel}</p><h2 id="details-title">${t.details}</h2>${project.details.map(detail => `<details class="detail-item"><summary><span>${escape(detail.title)}</span></summary><div class="detail-body">${paragraphs(detail.body)}</div></details>`).join('')}</section>` : ''}
          ${related.length ? `<section class="related-cases"><h2>${t.related}</h2>${related.map(item => `<a href="${caseUrl(item)}"><span>${escape(item.title)}</span>${arrow('right')}</a>`).join('')}</section>` : ''}
        </div>
      </div>
      ${next && next !== project ? `<section class="case-next container"><a class="next-case-link" href="${caseUrl(next)}"><span class="next-label">${t.next}</span><h2>${escape(next.title)}</h2><span class="next-arrow" aria-hidden="true">${arrow()}</span></a><a class="back-link" href="${home}#${project.group === 'earlier' ? 'more-work' : 'work'}">${arrow('left')}${t.backWork}</a></section>` : ''}
    </main>${footer(data, true)}
    <dialog class="image-dialog" aria-label="${t.image}"><div class="dialog-toolbar"><p class="dialog-caption"></p><button class="dialog-close" type="button" aria-label="${t.close}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div><img class="dialog-image" alt=""></dialog>`;
  }

  function setupMenu() {
    const button = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.mobile-nav');
    if (!button || !menu) return;
    const close = restoreFocus => {
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', t.menu);
      menu.hidden = true;
      if (restoreFocus) button.focus();
    };
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? t.menuClose : t.menu);
      menu.hidden = !open;
    });
    menu.addEventListener('click', event => { if (event.target.closest('a')) close(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) close(true);
    });
    document.addEventListener('click', event => {
      if (!menu.hidden && !event.target.closest('.site-header')) close(false);
    });
    const desktop = window.matchMedia('(min-width: 1101px)');
    desktop.addEventListener('change', event => { if (event.matches) close(false); });
  }

  function setupImages() {
    const dialog = document.querySelector('.image-dialog');
    if (!dialog) return;
    const image = dialog.querySelector('.dialog-image');
    const caption = dialog.querySelector('.dialog-caption');
    const closeButton = dialog.querySelector('.dialog-close');
    let trigger = null;
    const close = () => dialog.close();
    document.querySelectorAll('.image-open').forEach(button => button.addEventListener('click', () => {
      trigger = button;
      image.src = button.dataset.imageSrc;
      image.style.maxWidth = `${Number(button.dataset.imageWidth) || 1600}px`;
      image.alt = button.dataset.imageAlt || '';
      caption.textContent = button.dataset.imageCaption || '';
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
      closeButton.focus();
    }));
    closeButton.addEventListener('click', close);
    dialog.addEventListener('click', event => {
      if (event.target === dialog) close();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.style.overflow = '';
      image.removeAttribute('src');
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    });
  }

  function setupCopyEmail() {
    document.querySelectorAll('.copy-email').forEach(button => button.addEventListener('click', async () => {
      const feedback = button.closest('.container').querySelector('.copy-feedback');
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(button.dataset.email);
          copied = true;
        }
      } catch (_) { /* The selection fallback also works without clipboard permission. */ }
      if (!copied) {
        const field = document.createElement('textarea');
        field.value = button.dataset.email;
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.append(field);
        field.select();
        try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
        field.remove();
        button.focus({ preventScroll: true });
      }
      feedback.textContent = copied ? t.copied : t.copyError;
      button.classList.toggle('is-copied', copied);
    }));
  }

  function setupLanguageLinks() {
    const update = () => document.querySelectorAll('[data-language-path]').forEach(link => {
      link.href = link.dataset.languagePath + location.hash;
    });
    window.addEventListener('hashchange', update);
    update();
  }

  async function start() {
    document.documentElement.lang = language;
    document.querySelector('.skip-link').textContent = t.skip;
    try {
      const response = await fetch('/data.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error('Portfolio data unavailable');
      const payload = await response.json();
      const data = payload.locales?.[language];
      if (!data) throw new Error('Portfolio language unavailable');
      const isHome = segments.length === 1 && ['ru', 'en'].includes(segments[0]);
      const project = segments.length === 3 && segments[1] === 'work'
        ? (data.cases || []).find(item => item.slug === segments[2]) : null;
      document.body.dataset.theme = project?.color || 'blue';
      document.title = project ? `${project.title} — ${data.name}` : `${data.name} — ${data.role.toLowerCase()}`;
      document.querySelector('meta[name="description"]').content = project?.summary || data.heroDescription || '';
      if (isHome) app.innerHTML = renderHome(data);
      else if (project) app.innerHTML = renderCase(data, project);
      else app.innerHTML = `${header(data)}<main id="main" class="not-found container" tabindex="-1"><p class="section-kicker">404</p><h1>${t.notFound}</h1><p>${t.notFoundText}</p><a class="text-link" href="${home}">${t.backWork}${arrow('right')}</a></main>${footer(data, true)}`;
      setupMenu();
      setupImages();
      setupCopyEmail();
      setupLanguageLinks();
      if (location.hash) {
        requestAnimationFrame(() => {
          const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
          target?.scrollIntoView({ behavior: 'instant' });
        });
      }
    } catch (error) {
      console.error('Portfolio could not load:', error);
      app.innerHTML = `<main id="main" class="not-found container"><h1>${t.error}</h1><p>${t.errorText}</p><p><a class="text-link" href="mailto:slavconik@gmail.com">slavconik@gmail.com</a></p><button class="text-link reload-page" type="button">${t.retry}${arrow('right')}</button></main>`;
      document.querySelector('.reload-page').addEventListener('click', () => location.reload());
    }
  }
  start();
})();
