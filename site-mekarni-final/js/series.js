/* =========================================================
   LES SÉRIES DU PORTFOLIO
   ---------------------------------------------------------
   C'est LE SEUL FICHIER À MODIFIER pour ajouter une série.

   Champs :
     slug      : identifiant dans l'URL (sans espace ni accent)
     categorie : sert au filtre (garder 'recherches' pour l'instant)
     titre     : { fr: '...', en: '...' }
     sousTitre : { fr: '...', en: '...' }  (année, niveau, affiché sur la carte)
     texte     : { fr: '...', en: '...' }  (FACULTATIF, sobre : on ne décrit pas les images)
     dossier   : dossier des images, terminé par /
     nombre    : nombre d'images numérotées 01.jpg, 02.jpg ...
        OU
     images    : ['01.jpg', '03.jpg'] si la numérotation a des trous
     couverture: image de la vignette (facultatif : la 1re image sert par défaut)
   ========================================================= */

window.SERIES = [

    {
        slug: 'espaces-imaginaires',
        categorie: 'recherches',
        titre: { fr: 'Espaces imaginaires', en: 'Espaces imaginaires' },
        sousTitre: { fr: '2025 · 2e année', en: '2025 · 2nd year' },
        dossier: 'images/portfolio/espaces-imaginaires/',
        nombre: 9
    },

    {
        slug: 'usine-audi',
        categorie: 'recherches',
        titre: { fr: 'Usine Audi', en: 'Audi plant' },
        sousTitre: { fr: '2025-2026 · 3e année', en: '2025-2026 · 3rd year' },
        dossier: 'images/portfolio/usine-audi/',
        nombre: 14
    },

    {
        slug: 'memory-lodz',
        categorie: 'recherches',
        titre: { fr: 'Memory Łódź', en: 'Memory Łódź' },
        sousTitre: { fr: '2026 · 3e année', en: '2026 · 3rd year' },
        texte: {
            fr: "En vue d'un voyage pédagogique avec l'atelier Photographie de l'Académie royale des Beaux-Arts de Bruxelles, je propose une perspective renouvelée de la façon dont on peut questionner la mémoire et sa représentation, notamment au travers de certains mémoriaux de la Shoah dans la ville de Łódź en Pologne, dont le ghetto fut le deuxième plus important de la Seconde Guerre mondiale.",
            en: "In preparation for an educational trip with the Photography Workshop of the Royal Academy of Fine Arts in Brussels, I propose a fresh perspective on how we might examine memory and its representation, specifically through certain Holocaust memorials in the Polish city of Łódź, home to the second-largest ghetto of the Second World War."
        },
        dossier: 'images/portfolio/memory-lodz/',
        images: ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg', '07.jpg', '08.jpg']
    }

    /* Pour ajouter une série : copie un bloc, change les valeurs, et mets les
       images dans le dossier indiqué sous les noms 01.jpg, 02.jpg, etc. */

];
