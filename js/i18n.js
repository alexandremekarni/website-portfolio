/* =========================================================
   BASCULE FR / EN
   Chaque élément traduisible porte data-fr="..." data-en="..."
   Le contenu écrit dans le HTML est le français (fonctionne sans JS).
   ========================================================= */

(function () {
    var CLE = 'mekarni-langue';
    var LANGUES = ['fr', 'en'];
    var langue = 'fr';

    try {
        var memorisee = localStorage.getItem(CLE);
        if (LANGUES.indexOf(memorisee) !== -1) langue = memorisee;
    } catch (e) { /* localStorage bloqué : on reste en français */ }

    function appliquer(nouvelle) {
        langue = LANGUES.indexOf(nouvelle) !== -1 ? nouvelle : 'fr';
        document.documentElement.lang = langue;

        var elements = document.querySelectorAll('[data-fr]');
        for (var i = 0; i < elements.length; i++) {
            var texte = elements[i].getAttribute('data-' + langue);
            if (texte !== null && texte !== '') elements[i].textContent = texte;
        }

        var options = document.querySelectorAll('.lang-toggle [data-lang]');
        for (var j = 0; j < options.length; j++) {
            options[j].classList.toggle('actif', options[j].getAttribute('data-lang') === langue);
        }

        var bouton = document.querySelector('.lang-toggle');
        if (bouton) {
            bouton.setAttribute('aria-label', langue === 'fr' ? 'Switch to English' : 'Passer en français');
            bouton.setAttribute('title', langue === 'fr' ? 'Switch to English' : 'Passer en français');
        }

        try { localStorage.setItem(CLE, langue); } catch (e) {}

        document.dispatchEvent(new CustomEvent('langchange', { detail: { langue: langue } }));
    }

    window.langueCourante = function () { return langue; };
    window.changerLangue = appliquer;

    function demarrer() {
        var bouton = document.querySelector('.lang-toggle');
        if (bouton) {
            bouton.addEventListener('click', function () {
                appliquer(langue === 'fr' ? 'en' : 'fr');
            });
        }
        appliquer(langue);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', demarrer);
    } else {
        demarrer();
    }
})();
