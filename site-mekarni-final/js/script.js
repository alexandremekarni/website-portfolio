/* =========================================================
   GRILLE PORTFOLIO + CARROUSEL + LIGHTBOX
   Dépend de js/series.js et js/i18n.js
   ========================================================= */
(function () {
    'use strict';

    var CATEGORIES = {
        snapshots: { fr: 'Snapshots', en: 'Snapshots' },
        recherches: { fr: 'Recherches', en: 'Research' }
    };

    function langue() { return document.documentElement.lang === 'en' ? 'en' : 'fr'; }

    function trad(champ) {
        if (!champ) return '';
        if (typeof champ === 'string') return champ;
        return champ[langue()] || champ.fr || '';
    }

    function toutes() { return window.SERIES || []; }

    function trouver(slug) {
        var liste = toutes();
        for (var i = 0; i < liste.length; i++) {
            if (liste[i].slug === slug) return liste[i];
        }
        return null;
    }

    function fichiers(serie) {
        if (serie.images && serie.images.length) {
            return serie.images.map(function (f) { return serie.dossier + f; });
        }
        var total = serie.nombre || 0;
        var ext = serie.ext || 'jpg';
        var liste = [];
        for (var i = 1; i <= total; i++) { liste.push(serie.dossier + (i < 10 ? '0' + i : i) + '.' + ext); }
        return liste;
    }

    function couverture(serie) { return serie.couverture || fichiers(serie)[0] || ''; }

    var filtre = 'tout';

    function rendreChips() {
        var zone = document.getElementById('chips');
        if (!zone) return;
        zone.textContent = '';
        var cats = [];
        toutes().forEach(function (s) {
            if (s.categorie && cats.indexOf(s.categorie) === -1) cats.push(s.categorie);
        });
        var choix = [{ cle: 'tout', label: { fr: 'Tout', en: 'All' } }];
        cats.forEach(function (c) { choix.push({ cle: c, label: CATEGORIES[c] || { fr: c, en: c } }); });
        if (choix.length < 3) return;
        choix.forEach(function (c) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip';
            b.textContent = trad(c.label);
            b.setAttribute('aria-pressed', String(filtre === c.cle));
            b.addEventListener('click', function () { filtre = c.cle; rendreChips(); rendreGrille(); });
            zone.appendChild(b);
        });
    }

    function rendreGrille() {
        var zone = document.getElementById('grille');
        if (!zone) return;
        var liste = toutes().filter(function (s) { return filtre === 'tout' || s.categorie === filtre; });
        zone.textContent = '';
        if (!liste.length) {
            var vide = document.createElement('p');
            vide.className = 'vide';
            vide.textContent = langue() === 'fr' ? 'Aucune série pour le moment.' : 'No series yet.';
            zone.appendChild(vide);
            return;
        }
        liste.forEach(function (serie) {
            var lien = document.createElement('a');
            lien.className = 'carte';
            lien.href = 'serie.html?serie=' + encodeURIComponent(serie.slug);
            var img = document.createElement('img');
            img.src = couverture(serie);
            img.alt = trad(serie.titre);
            img.loading = 'lazy';
            lien.appendChild(img);
            var corps = document.createElement('div');
            corps.className = 'carte-corps';
            var cat = document.createElement('span');
            cat.className = 'carte-cat';
            cat.textContent = trad(serie.sousTitre) || trad(CATEGORIES[serie.categorie] || { fr: serie.categorie, en: serie.categorie });
            corps.appendChild(cat);
            var titre = document.createElement('span');
            titre.className = 'carte-titre';
            titre.textContent = trad(serie.titre);
            corps.appendChild(titre);
            lien.appendChild(corps);
            zone.appendChild(lien);
        });
    }

    var boite = null;
    var boiteImage = null;
    var boiteIndex = 0;
    var boiteListe = [];
    var boiteRetour = null;

    function creerBoite() {
        boite = document.createElement('div');
        boite.className = 'lightbox';
        boite.hidden = true;
        boite.setAttribute('role', 'dialog');
        boite.setAttribute('aria-modal', 'true');
        boite.setAttribute('aria-label', 'Visionneuse');
        var precedent = document.createElement('button');
        precedent.type = 'button';
        precedent.textContent = '←';
        precedent.setAttribute('aria-label', 'Image précédente');
        precedent.addEventListener('click', function () { deplacerBoite(-1); });
        boiteImage = document.createElement('img');
        boiteImage.alt = '';
        var suivant = document.createElement('button');
        suivant.type = 'button';
        suivant.textContent = '→';
        suivant.setAttribute('aria-label', 'Image suivante');
        suivant.addEventListener('click', function () { deplacerBoite(1); });
        var fermer = document.createElement('button');
        fermer.type = 'button';
        fermer.className = 'lightbox-fermer';
        fermer.textContent = '×';
        fermer.setAttribute('aria-label', 'Fermer');
        fermer.addEventListener('click', function () { fermerBoite(); });
        boite.appendChild(precedent);
        boite.appendChild(boiteImage);
        boite.appendChild(suivant);
        boite.appendChild(fermer);
        boite.addEventListener('click', function (e) { if (e.target === boite) fermerBoite(); });
        document.body.appendChild(boite);
    }

    function ouvrirBoite(liste, index, origine) {
        if (!boite) creerBoite();
        boiteListe = liste;
        boiteIndex = index;
        boiteRetour = origine || null;
        dessinerBoite();
        boite.hidden = false;
        document.body.style.overflow = 'hidden';
        var fermer = boite.querySelector('.lightbox-fermer');
        if (fermer) fermer.focus();
    }

    function dessinerBoite() {
        boiteImage.src = boiteListe[boiteIndex].src;
        boiteImage.alt = boiteListe[boiteIndex].alt || '';
    }

    function deplacerBoite(pas) {
        boiteIndex = (boiteIndex + pas + boiteListe.length) % boiteListe.length;
        dessinerBoite();
    }

    function fermerBoite() {
        if (!boite) return;
        boite.hidden = true;
        document.body.style.overflow = '';
        if (boiteRetour) boiteRetour.focus();
    }

    document.addEventListener('keydown', function (e) {
        if (!boite || boite.hidden) return;
        if (e.key === 'Escape') fermerBoite();
        if (e.key === 'ArrowLeft') deplacerBoite(-1);
        if (e.key === 'ArrowRight') deplacerBoite(1);
    });

    function initSerie() {
        var track = document.getElementById('carousel-track');
        if (!track) return;
        var params = new URLSearchParams(window.location.search);
        var serie = trouver(params.get('serie')) || toutes()[0];
        var titreEl = document.getElementById('serie-titre');
        var sousTitreEl = document.getElementById('serie-soustitre');
        var texteEl = document.getElementById('serie-texte');
        var compteur = document.getElementById('carousel-compteur');
        if (!serie) {
            if (titreEl) titreEl.textContent = 'Portfolio';
            if (compteur) compteur.textContent = '';
            return;
        }
        var liste = fichiers(serie);
        var index = 0;
        function majTextes() {
            if (titreEl) titreEl.textContent = trad(serie.titre);
            if (sousTitreEl) sousTitreEl.textContent = trad(serie.sousTitre);
            if (texteEl) texteEl.textContent = trad(serie.texte);
            document.title = trad(serie.titre) + ' : Alexandre Mekarni';
        }
        majTextes();
        track.textContent = '';
        liste.forEach(function (src, i) {
            var img = document.createElement('img');
            img.src = src;
            img.alt = trad(serie.titre) + ', image ' + (i + 1) + ' sur ' + liste.length;
            img.loading = i === 0 ? 'eager' : 'lazy';
            img.addEventListener('click', function () { ouvrirPourBoite(i, img); });
            track.appendChild(img);
        });
        function ouvrirPourBoite(position, origine) {
            var pourBoite = [];
            for (var k = 0; k < liste.length; k++) {
                pourBoite.push({ src: liste[k], alt: trad(serie.titre) + ', image ' + (k + 1) });
            }
            ouvrirBoite(pourBoite, position, origine);
        }
        function dessiner() {
            track.style.transform = 'translateX(' + (-index * 100) + '%)';
            if (compteur) compteur.textContent = (index + 1) + ' / ' + liste.length;
        }
        function deplacer(pas) {
            if (!liste.length) return;
            index = (index + pas + liste.length) % liste.length;
            dessiner();
        }
        var boutonPrec = document.querySelector('.carousel-btn-prev');
        var boutonSuiv = document.querySelector('.carousel-btn-next');
        if (boutonPrec) boutonPrec.addEventListener('click', function () { deplacer(-1); });
        if (boutonSuiv) boutonSuiv.addEventListener('click', function () { deplacer(1); });
        var zone = document.querySelector('.carousel');
        if (zone) {
            zone.setAttribute('tabindex', '0');
            zone.setAttribute('role', 'group');
            zone.setAttribute('aria-roledescription', 'carrousel');
            zone.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowLeft') { e.preventDefault(); deplacer(-1); }
                if (e.key === 'ArrowRight') { e.preventDefault(); deplacer(1); }
            });
            var depart = null;
            zone.addEventListener('pointerdown', function (e) { depart = e.clientX; });
            zone.addEventListener('pointerup', function (e) {
                if (depart === null) return;
                var ecart = e.clientX - depart;
                depart = null;
                if (Math.abs(ecart) > 40) deplacer(ecart < 0 ? 1 : -1);
            });
            zone.addEventListener('pointercancel', function () { depart = null; });
        }
        dessiner();
        document.addEventListener('langchange', function () {
            majTextes();
            var imgs = track.querySelectorAll('img');
            for (var i = 0; i < imgs.length; i++) {
                imgs[i].alt = trad(serie.titre) + ', image ' + (i + 1) + ' sur ' + liste.length;
            }
        });
    }

    function demarrer() {
        rendreChips();
        rendreGrille();
        initSerie();
        document.addEventListener('langchange', function () { rendreChips(); rendreGrille(); });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', demarrer);
    } else {
        demarrer();
    }
})();
