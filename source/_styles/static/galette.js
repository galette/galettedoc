/*
 * The reading layout: theme button, menus that fold on a narrow screen, section
 * being read, language picker, screenshots at full size.
 *
 * Without any of it the page follows the preference of the visitor, menus stay
 * open and a screenshot opens as a file.
 */
(function () {
    'use strict';

    var root = document.documentElement;
    var text = document.getElementById('page-text');

    /* Theme. The name of the button says what a click gives, so it is the whole
       state. Same key as on the other Galette sites. */
    var button = document.getElementById('theme');
    var system = window.matchMedia('(prefers-color-scheme: dark)');

    function dark() {
        return root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    }

    function label() {
        button.title = dark() ? button.dataset.light : button.dataset.dark;
        button.setAttribute('aria-label', button.title);
    }

    label();
    button.hidden = false;
    system.addEventListener('change', label);
    button.addEventListener('click', function () {
        root.dataset.theme = dark() ? 'light' : 'dark';
        try { localStorage.setItem('doc-theme', root.dataset.theme); } catch (e) { /* private browsing */ }
        label();
    });

    /* Beside the text a list is always open, and its title is only a title.
       Same widths as in the stylesheet. */
    function fold(details, query) {
        if (!details) return;
        var narrow = window.matchMedia(query);
        var summary = details.querySelector('summary');
        function fit() {
            details.open = !narrow.matches;
            if (narrow.matches) { summary.removeAttribute('tabindex'); } else { summary.tabIndex = -1; }
        }
        fit();
        narrow.addEventListener('change', fit);
        summary.addEventListener('click', function (event) {
            if (!narrow.matches) event.preventDefault();
        });
    }

    var contents = document.querySelector('.toc details');
    fold(document.querySelector('.menu details'), '(max-width: 820px)');
    fold(contents, '(max-width: 1180px)');

    /* Scrolls a list on its own, never the page */
    function reveal(box, link) {
        var frame = box.getBoundingClientRect();
        var line = link.getBoundingClientRect();
        if (line.top < frame.top || line.bottom > frame.bottom) {
            box.scrollTop += line.top - frame.top - frame.height / 2;
        }
    }

    var page = document.querySelector('.menu [aria-current]');
    if (page) reveal(page.closest('details'), page);

    var entries = [];
    document.querySelectorAll('.toc a[href^="#"]').forEach(function (link) {
        var section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (section && link.offsetParent) entries.push([link, section]);
    });
    if (entries.length) {
        var current = null;
        var spy = function () {
            var next = entries[0];
            entries.forEach(function (entry) {
                if (entry[1].getBoundingClientRect().top < 140) next = entry;
            });
            if (next === current) return;
            if (current) current[0].removeAttribute('aria-current');
            current = next;
            current[0].setAttribute('aria-current', 'true');
            reveal(contents, current[0]);
        };
        window.addEventListener('scroll', spy, { passive: true });
        spy();
    }

    /* What scrolls inside the page has to be reachable with a keyboard */
    function reach() {
        text.querySelectorAll('pre, table.docutils').forEach(function (node) {
            if (node.scrollWidth > node.clientWidth) { node.tabIndex = 0; } else { node.removeAttribute('tabindex'); }
        });
    }
    reach();
    window.addEventListener('resize', reach);
    window.addEventListener('load', reach);

    /*
     * Language picker, like the ones of the website and of the plugins sites.
     *
     * Translations are separate Read the Docs projects, so their list is not known
     * at build time; the Read the Docs addons give it, with the URL of each one for
     * the version being read (master or develop). The picker stays hidden until
     * then, and on a local build, where that data never comes.
     */

    /* Native name of a language, from the browser so that a new translation needs
       nothing here. A browser lacking the data of a language answers in another
       one (Chromium names Breton in the reader's language), so its answer is only
       taken when it resolved that very language; Read the Docs' English name else */
    var unknown = {
        /* Languages Chromium has no data for; a missing one still gets listed */
        'br': 'Brezhoneg',
        'si': 'සිංහල'
    };

    function name(language) {
        var code = language.code;
        if (unknown[code]) return unknown[code];
        try {
            var names = new Intl.DisplayNames([code], { type: 'language' });
            if (names.resolvedOptions().locale.split('-')[0] === code.split('-')[0]) {
                var native = names.of(code);
                return native.charAt(0).toLocaleUpperCase(code) + native.slice(1);
            }
        } catch (e) {
            /* Unknown code or no Intl.DisplayNames, see below */
        }
        return language.name;
    }

    document.addEventListener('readthedocs-addons-data-ready', function (event) {
        var picker = document.querySelector('.langselector');
        var data = event.detail.data();
        var translations = data.projects.translations;
        if (!picker || !translations.length) return;

        /* Every translation is built from the same sources: the page exists there too.
           The API only resolves the page when queried by URL; the addons client queries
           by project and version slugs, so read the meta Read the Docs adds to each page */
        var meta = document.querySelector('meta[name="readthedocs-resolver-filename"]');
        var filename = (data.readthedocs.resolver.filename || (meta && meta.content) || '').replace(/^\//, '');
        var list = picker.querySelector('ul');
        list.textContent = '';
        translations.slice().sort(function (a, b) {
            return a.language.code.localeCompare(b.language.code);
        }).forEach(function (translation) {
            var link = document.createElement('a');
            link.href = translation.urls.documentation + filename;
            link.lang = link.hreflang = translation.language.code;
            link.textContent = name(translation.language);
            var item = document.createElement('li');
            item.appendChild(link);
            list.appendChild(item);
        });
        picker.querySelector('.langpicker-current').textContent = name(data.projects.current.language);
        picker.hidden = false;
    });

    /* A <details> opens and takes the keyboard on its own, this only adds closing
       on Escape or a click elsewhere */
    var languages = document.querySelector('.langpicker');
    document.addEventListener('click', function (event) {
        if (languages.open && !languages.contains(event.target)) languages.open = false;
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && languages.open) {
            languages.open = false;
            languages.querySelector('summary').focus();
        }
    });

    /* Screenshots. Those docutils scales down are links to the file; showModal()
       brings Escape and the focus trap with it. */
    var dialog = document.querySelector('.lightbox');
    var links = Array.prototype.filter.call(text.querySelectorAll('a.image-reference'), function (link) {
        return link.querySelector('img') && /\.(png|jpe?g|gif|svg|webp)$/i.test(link.pathname);
    });
    if (!links.length || !dialog.showModal) return;

    var view = dialog.querySelector('.lightbox-view');
    var caption = dialog.querySelector('.lightbox-caption');
    var shown = 0;

    function show(index) {
        shown = (index + links.length) % links.length;
        view.src = links[shown].href;
        view.alt = links[shown].querySelector('img').alt;
        caption.textContent = view.alt;
        dialog.querySelector('.lightbox-counter').textContent = (shown + 1) + ' / ' + links.length;
    }

    links.forEach(function (link, index) {
        link.addEventListener('click', function (event) {
            /* Opening in another tab is still the reader's choice */
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            show(index);
            dialog.showModal();
        });
    });
    dialog.querySelector('.lightbox-close').addEventListener('click', function () { dialog.close(); });
    var previous = dialog.querySelector('.lightbox-prev');
    var following = dialog.querySelector('.lightbox-next');
    previous.hidden = following.hidden = links.length < 2;
    previous.addEventListener('click', function () { show(shown - 1); });
    following.addEventListener('click', function () { show(shown + 1); });
    dialog.addEventListener('keydown', function (event) {
        var forward = root.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') show(shown + (event.key === forward ? 1 : -1));
    });
    /* A click on the backdrop lands on the dialog itself, never on a child */
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () { links[shown].focus(); });
})();
