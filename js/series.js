/* =========================================================
   LES SÉRIES DU PORTFOLIO
   ---------------------------------------------------------
   C'est LE SEUL FICHIER À MODIFIER pour ajouter une série.

   Champs :
     slug      : identifiant dans l'URL (sans espace ni accent)
     categorie : 'snapshots' ou 'recherches'
     titre     : { fr: '...', en: '...' }
     texte     : { fr: '...', en: '...' }  (facultatif, 1 à 3 phrases)
     dossier   : dossier des images, terminé par /
     nombre    : nombre d'images numérotées 01.jpg, 02.jpg ...
        OU
     images    : ['01.jpg', '03.jpg'] si la numérotation a des trous
     couverture: image de la vignette (facultatif : la 1re image sert par défaut)
   ========================================================= */

window.SERIES = [

    {
        slug: 'snapshots',
        categorie: 'snapshots',
        titre: { fr: 'Snapshots', en: 'Snapshots' },
        sousTitre: {
            fr: 'Street photography, sans ordre établi',
            en: 'Street photography, no particular order'
        },
        texte: {
            fr: "Photographies de rue, sans tri.",
            en: "Street photographs, unordered."
        },
        dossier: 'images/portfolio/snapshots/',
        nombre: 4
    },

    {
        slug: 'memory-lodz',
        categorie: 'recherches',
        titre: { fr: 'Memory — Łódź', en: 'Memory — Łódź' },
        sousTitre: {
            fr: 'Recherche, 3e année de bachelier',
            en: 'Research, 3rd year Bachelor'
        },
        texte: {
            fr: "En vue d'un voyage pédagogique avec l'atelier Photographie de l'Académie royale des Beaux-Arts de Bruxelles, je propose une perspective renouvelée de la façon dont on peut questionner la mémoire et sa représentation, notamment au travers de certains mémoriaux de la Shoah dans la ville de Łódź en Pologne, dont le ghetto fut le deuxième plus important de la Seconde Guerre mondiale.",
            en: "In preparation for an educational trip with the Photography Workshop of the Royal Academy of Fine Arts in Brussels, I propose a fresh perspective on how we might examine memory and its representation, specifically through certain Holocaust memorials in the Polish city of Łódź, home to the second-largest ghetto of the Second World War."
        },
        dossier: 'images/portfolio/recherches/memory-lodz/',
        images: ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg'],
        couverture: 'images/portfolio/recherches/memory-lodz/01.jpg'
    }

    /* Pour ajouter une série, copie un bloc ci-dessus et change les valeurs.
       Exemple :

    , {
        slug: 'ma-nouvelle-serie',
        categorie: 'recherches',
        titre: { fr: 'Ma nouvelle série', en: 'My new series' },
        texte: { fr: 'Une phrase de présentation.', en: 'One sentence.' },
        dossier: 'images/portfolio/recherches/ma-nouvelle-serie/',
        nombre: 8
    }

    */

];
