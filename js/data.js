/* ==========================================================================
   DONNÉES DU SITE : c'est le SEUL fichier à modifier pour ajouter du contenu.
   Les pages (accueil, catégorie, projet) se construisent toutes à partir d'ici.
   Chaque texte est bilingue : { fr: '…', en: '…' }
   ========================================================================== */

const SITE = {
  name: 'Wendpanga Triphene WILI',
  /* Titre de profil affiché en haut de l'accueil */
  headline: ['Mechanical Engineer', 'CAE & Numerical Simulation', 'Abaqus & HyperMesh', 'Mechanical R&D'],
  /* Renseigne ces liens : ils n'apparaissent que s'ils ne sont pas vides */
  contact: { email: 'triphenwili@gmail.com', linkedin: 'https://www.linkedin.com/in/wendpanga-triphene-wili-1a381a27b' },
  /* Images : dépose-les dans assets/images/ */
  heroImage: 'assets/images/hero.jpg',      // grand fond de l'accueil
  portrait:  'assets/images/profile.jpg',   // photo à droite de la section À propos
  /* Texte de la section À propos (un bloc = un paragraphe) */
  about: [
    { en: 'Mechanical Engineer specialized in CAD/CAM, currently pursuing a Research Master’s degree in Mechanical Design and Manufacturing Engineering (ICPM).',
      fr: 'Ingénieur mécanique spécialisé en CAO/FAO, actuellement en Master de Recherche en ingénierie de la conception et de la fabrication mécaniques (ICPM).' },
    { en: 'My main expertise lies in Computer-Aided Engineering (CAE) and numerical simulation, with hands-on experience in Abaqus and HyperMesh, including finite element analysis (FEA), preprocessing, nonlinear analysis, large deformations, contact interactions, and structural behavior assessment.',
      fr: 'Mon expertise principale porte sur l’ingénierie assistée par ordinateur (CAE) et la simulation numérique, avec une expérience pratique d’Abaqus et d’HyperMesh : analyse par éléments finis (FEA), pré-traitement, analyse non linéaire, grandes déformations, interactions de contact et évaluation du comportement structurel.' },
    { en: 'I also have a strong background in mechanical design and manufacturing, using SOLIDWORKS (CSWP certified), CATIA V5, and SolidCAM.',
      fr: 'J’ai également de solides bases en conception et fabrication mécaniques, avec SOLIDWORKS (certifié CSWP), CATIA V5 et SolidCAM.' },
    { en: 'My research interests include nonlinear mechanics, fatigue, damage and fracture mechanics, composite materials, and advanced numerical modeling.',
      fr: 'Mes centres d’intérêt en recherche : mécanique non linéaire, fatigue, mécanique de l’endommagement et de la rupture, matériaux composites et modélisation numérique avancée.' },
    { en: 'Currently seeking a research-oriented internship in CAE, numerical simulation, or mechanical R&D.',
      fr: 'Actuellement à la recherche d’un stage orienté recherche en CAE, simulation numérique ou R&D mécanique.' }
  ]
};

/* --------------------------------------------------------------------------
   4 DOMAINES  >  SOUS-DIVISIONS
   Les sous-divisions CAD reprennent ton classement actuel.
   Les autres sont des propositions : renomme, ajoute ou supprime librement.
   -------------------------------------------------------------------------- */
const CATEGORIES = [
  {
    id: 'cad',
    label: 'CAD',
    title: { fr: 'Projets CAD', en: 'CAD projects' },
    desc: { fr: 'Conception mécanique et modélisation 3D : modèles à explorer en 3D.', en: 'Mechanical design and 3D modelling: models to explore in 3D.' },
    subs: [
      { id: 'product-design',        label: { fr: 'Product Design',        en: 'Product Design' } },
      { id: 'mechanical-assemblies', label: { fr: 'Mechanical Assemblies', en: 'Mechanical Assemblies' } },
      { id: 'industrial-design',     label: { fr: 'Industrial Design',     en: 'Industrial Design' } }
    ]
  },
  {
    id: 'cam',
    label: 'CAM',
    title: { fr: 'Projets CAM', en: 'CAM projects' },
    desc: { fr: 'Programmation et usinage CNC : trajectoires, simulation de coupe, fabrication.', en: 'CNC programming and machining: toolpaths, cutting simulation, manufacturing.' },
    subs: [
      { id: 'milling',      label: { fr: 'Fraisage',                    en: 'Milling' } },
      { id: 'turning',      label: { fr: 'Tournage',                    en: 'Turning' } },
      { id: 'programming',  label: { fr: 'Programmation & post-process', en: 'Programming & post-processing' } },
      { id: 'verification', label: { fr: 'Simulation d’usinage',        en: 'Machining simulation' } }
    ]
  },
  {
    id: 'cae',
    label: 'CAE',
    title: { fr: 'Projets CAE', en: 'CAE projects' },
    desc: { fr: 'Simulation numérique par éléments finis et mécanique des fluides.', en: 'Finite element and fluid mechanics numerical simulation.' },
    subs: [
      { id: 'nonlinear', label: { fr: 'Non-linéaire',            en: 'Nonlinear' } },
      { id: 'fatigue',   label: { fr: 'Fatigue',                 en: 'Fatigue' } },
      { id: 'fracture',  label: { fr: 'Rupture & fissuration',   en: 'Fracture & cracks' } },
      { id: 'cfd',       label: { fr: 'CFD',                     en: 'CFD' } },
      { id: 'dynamics',  label: { fr: 'Dynamique & vibrations',  en: 'Dynamics & vibration' } },
      { id: 'thermal',   label: { fr: 'Thermique',               en: 'Thermal' } }
    ]
  },
  {
    id: 'industrial',
    label: 'Industrial Projects',
    title: { fr: 'Industrial Projects', en: 'Industrial Projects' },
    desc: { fr: 'Projets menés de bout en bout : de l’étude à la production, en passant par CAD, CAE, CAM et optimisation.', en: 'Projects run end to end: from study to production, through CAD, CAE, CAM and optimisation.' },
    subs: [
      { id: 'tooling',      label: { fr: 'Moules & outillages',    en: 'Moulds & tooling' } },
      { id: 'production',   label: { fr: 'Unités de production',   en: 'Production units' } },
      { id: 'optimisation', label: { fr: 'Optimisation',           en: 'Optimisation' } }
    ]
  }
];

/* Dossier des modèles Industrial Design et libellés de fiche réutilisables */
const MD = 'assets/models/industrial-design/';
const K = {
  mat:  { fr: 'Matériau',              en: 'Material' },
  qty:  { fr: 'Quantité',              en: 'Quantity' },
  comp: { fr: 'Composition',           en: 'Contents' }
};

/* --------------------------------------------------------------------------
   PROJETS : vide pour l'instant. Modèle à copier-coller ci-dessous.
   -------------------------------------------------------------------------- */
const PROJECTS = [
  /* ---- MODÈLE (décommente, copie, remplis) ------------------------------
  {
    id: 'mon-projet',                 // identifiant unique, sans espaces
    cat: 'cad',                       // cad | cae | cam | industrial
    sub: 'product-design',            // id d'une sous-division du domaine
    title:   { fr: '…', en: '…' },
    tagline: { fr: '…', en: '…' },    // une ligne sous le titre (optionnel)
    cover: 'assets/images/mon-projet.jpg',   // vignette de la carte (optionnel)

    // Colonne de gauche : fiche (matière, procédé, logiciel, …) : libre
    specs: [
      [ { fr: 'Matière', en: 'Material' }, { fr: '…', en: '…' } ],
      [ { fr: 'Logiciel', en: 'Software' }, { fr: '…', en: '…' } ]
    ],
    body:  [ { fr: 'Paragraphe…', en: 'Paragraph…' } ],
    tools: ['SOLIDWORKS', 'Abaqus'],

    // Colonne de droite : ce que tu as (tout est optionnel)
    media: {
      models: [ { file: 'assets/models/x.glb', label: { fr: 'Assemblage', en: 'Assembly' } } ],
      // OPTIONNEL (Mechanical Assemblies, et Industrial Design si c'est un assemblage) :
      // les pièces en .glb. Un bouton « Components » apparaît sous le titre 3D,
      // avec un retour à l'assemblage. Product Design : une seule 3D, sans composants.
      components: [ { file: 'assets/models/x--01-piece.glb', label: { fr: 'Pièce 1', en: 'Part 1' } } ],
      videos: [ { file: 'assets/videos/x.mp4', label: { fr: 'Vidéo', en: 'Video' } } ],
      images: [ { file: 'assets/images/x-01.jpg', label: { fr: 'Rendu', en: 'Render' } } ]
    },

    // OPTIONNEL : parcours de bout en bout (projets industriels). Si "phases"
    // existe, la page défile phase par phase : le texte à gauche change, et le
    // média à droite change avec lui.
    phases: [
      { tag: 'CAD', title: { fr: '…', en: '…' },
        text: { fr: '…', en: '…' },
        bullets: [ { fr: '…', en: '…' } ],
        media: { models: [], videos: [], images: [] } }
    ]
  },
  ------------------------------------------------------------------------- */
  {
    id: 'lunettes-de-sport', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Lunettes de sport', en: 'Sport Glasses' },
    tagline: { fr: 'Monture et verres modélisés en multi-apparences', en: 'Frame and lenses modelled with multiple appearances' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '14.9 × 4.9 × 15.5 cm', en: '14.9 × 4.9 × 15.5 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D de lunettes de sport : monture, verres et détails de finition.', en: '3D model of sport glasses: frame, lenses and finishing details.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/lunettes-de-sport.glb', label: { fr: 'Lunettes de sport', en: 'Sport Glasses' } } ] }
  },
  {
    id: 'passerelle-acces-industrielle', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Passerelle d’accès industrielle', en: 'Industrial Access Walkway' },
    tagline: { fr: 'Structure d’accès de plus de 4 m', en: 'Access structure over 4 m long' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '408.7 × 140.7 × 93.6 cm', en: '408.7 × 140.7 × 93.6 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’une passerelle d’accès industrielle de plus de 4 mètres de long.', en: '3D model of an industrial access walkway over 4 metres long.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/passerelle-acces-industrielle.glb', label: { fr: 'Passerelle d’accès industrielle', en: 'Industrial Access Walkway' } } ] }
  },
  {
    id: 'casque-de-football', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Casque de football', en: 'Football Helmet' },
    tagline: { fr: 'Coque, protections et attaches', en: 'Shell, padding and fasteners' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '31.3 × 24.1 × 23.7 cm', en: '31.3 × 24.1 × 23.7 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’un casque de football composé de plusieurs éléments : coque, protections et attaches.', en: '3D model of a football helmet made of several elements: shell, padding and fasteners.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/casque-de-football.glb', label: { fr: 'Casque de football', en: 'Football Helmet' } } ] }
  },
  {
    id: 'enceinte', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Enceinte', en: 'Speaker' },
    tagline: { fr: 'Boîtier, grille et détails de surface', en: 'Housing, grille and surface details' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '11 × 20.6 × 11.3 cm', en: '11 × 20.6 × 11.3 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’une enceinte audio : boîtier, grille acoustique et éléments de finition.', en: '3D model of an audio speaker: housing, acoustic grille and finishing elements.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/enceinte.glb', label: { fr: 'Enceinte', en: 'Speaker' } } ] }
  },
  {
    id: 'cube-geometrie-complexe', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Cube à géométrie complexe', en: 'Complex-Geometry Cube' },
    tagline: { fr: 'Exercice de modélisation 3D avancée', en: 'Advanced 3D modelling exercise' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '20.3 × 20.3 × 20.3 cm', en: '20.3 × 20.3 × 20.3 cm' } ]
    ],
    body:  [ { fr: 'Pièce inscrite dans un cube de 20 cm de côté, conçue pour travailler les opérations de modélisation avancée.', en: 'Part contained in a 20 cm cube, designed to practise advanced modelling operations.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/cube-geometrie-complexe.glb', label: { fr: 'Cube à géométrie complexe', en: 'Complex-Geometry Cube' } } ] }
  },
  {
    id: 'etude-surfaces-avancees', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Étude de surfaces avancées', en: 'Advanced Surface Study' },
    tagline: { fr: 'Pièce de modélisation surfacique à fort niveau de détail', en: 'Highly detailed surface-modelling part' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '8 × 8 × 8 cm', en: '8 × 8 × 8 cm' } ]
    ],
    body:  [ { fr: 'Pièce de modélisation avancée à maillage très dense, inscrite dans un volume de 8 cm de côté.', en: 'Advanced modelling part with a very dense mesh, contained in an 8 cm cube.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/etude-surfaces-avancees.glb', label: { fr: 'Étude de surfaces avancées', en: 'Advanced Surface Study' } } ] }
  },
  {
    id: 'boitier-souris-ergonomique', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Boîtier de souris ergonomique', en: 'Ergonomic Mouse Housing' },
    tagline: { fr: 'Forme ergonomique et surfaces galbées', en: 'Ergonomic shape with contoured surfaces' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '11 × 10.4 × 14.5 cm', en: '11 × 10.4 × 14.5 cm' } ]
    ],
    body:  [ { fr: 'Modélisation du boîtier d’une souris ergonomique, orientée confort de prise en main.', en: 'Model of an ergonomic mouse housing, focused on grip comfort.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/boitier-souris-ergonomique.glb', label: { fr: 'Boîtier de souris ergonomique', en: 'Ergonomic Mouse Housing' } } ] }
  },
  {
    id: 'masseur-coque', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Coque de masseur d’exercice', en: 'Exercise Massager Shell' },
    tagline: { fr: 'Modélisation surfacique', en: 'Surface modelling' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '15.2 × 13.7 × 6.1 cm', en: '15.2 × 13.7 × 6.1 cm' } ]
    ],
    body:  [ { fr: 'Coque d’un masseur d’exercice, réalisée par modélisation surfacique.', en: 'Shell of an exercise massager, built with surface modelling.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/masseur-coque.glb', label: { fr: 'Coque de masseur d’exercice', en: 'Exercise Massager Shell' } } ] }
  },
  {
    id: 'ecouteur', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Écouteur', en: 'Earphone' },
    tagline: { fr: 'Petite pièce à géométrie fine', en: 'Small part with fine geometry' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '1.9 × 1.9 × 1 cm', en: '1.9 × 1.9 × 1 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’un écouteur : pièce miniature de moins de 2 cm.', en: '3D model of an earphone: a miniature part under 2 cm.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/ecouteur.glb', label: { fr: 'Écouteur', en: 'Earphone' } } ] }
  },
  {
    id: 'chaise-panton', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Chaise Panton', en: 'Panton Chair' },
    tagline: { fr: 'Forme continue en porte-à-faux', en: 'Continuous cantilevered form' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '33.6 × 57.5 × 42.2 cm', en: '33.6 × 57.5 × 42.2 cm' } ]
    ],
    body:  [ { fr: 'Reproduction 3D de la chaise Panton, icône du design à la forme continue.', en: '3D reproduction of the Panton chair, a design icon with a continuous form.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/chaise-panton.glb', label: { fr: 'Chaise Panton', en: 'Panton Chair' } } ] }
  },
  {
    id: 'bouteille-galbee-nervures', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Bouteille galbée à nervures', en: 'Ribbed Contoured Bottle' },
    tagline: { fr: 'Corps galbé et nervures de rigidification', en: 'Contoured body with stiffening ribs' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '8.9 × 21.7 × 9 cm', en: '8.9 × 21.7 × 9 cm' } ]
    ],
    body:  [ { fr: 'Bouteille au corps galbé, avec nervures pour la rigidité et la prise en main.', en: 'Bottle with a contoured body and ribs for rigidity and grip.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/bouteille-galbee-nervures.glb', label: { fr: 'Bouteille galbée à nervures', en: 'Ribbed Contoured Bottle' } } ] }
  },
  {
    id: 'etude-forme-2', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Étude de forme n°2', en: 'Form Study No. 2' },
    tagline: { fr: 'Exercice de modélisation de formes', en: 'Form modelling exercise' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '8 × 6.3 × 8 cm', en: '8 × 6.3 × 8 cm' } ]
    ],
    body:  [ { fr: 'Pièce de modélisation de formes, inscrite dans un volume d’environ 8 cm.', en: 'Form modelling part, contained in a volume of about 8 cm.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/etude-forme-2.glb', label: { fr: 'Étude de forme n°2', en: 'Form Study No. 2' } } ] }
  },
  {
    id: 'support-bossage-tole-emboutie', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Support à bossage en tôle emboutie', en: 'Stamped Sheet-Metal Boss Bracket' },
    tagline: { fr: 'Pièce de tôlerie emboutie', en: 'Stamped sheet-metal part' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '6 × 4.1 × 11.6 cm', en: '6 × 4.1 × 11.6 cm' } ]
    ],
    body:  [ { fr: 'Support en tôle emboutie avec bossage, conçu pour la fabrication par emboutissage.', en: 'Stamped sheet-metal bracket with a boss, designed for stamping manufacture.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/support-bossage-tole-emboutie.glb', label: { fr: 'Support à bossage en tôle emboutie', en: 'Stamped Sheet-Metal Boss Bracket' } } ] }
  },
  {
    id: 'bouteille-design', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Bouteille design', en: 'Designer Bottle' },
    tagline: { fr: 'Étude de forme de bouteille', en: 'Bottle shape study' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '8.7 × 25.7 × 9 cm', en: '8.7 × 25.7 × 9 cm' } ]
    ],
    body:  [ { fr: 'Bouteille à la forme travaillée, pensée comme un objet de design.', en: 'Bottle with a carefully shaped form, conceived as a design object.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/bouteille-design.glb', label: { fr: 'Bouteille design', en: 'Designer Bottle' } } ] }
  },
  {
    id: 'souris-ordinateur', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Souris d’ordinateur', en: 'Computer Mouse' },
    tagline: { fr: 'Souris compacte', en: 'Compact mouse' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '10.1 × 3.8 × 5.9 cm', en: '10.1 × 3.8 × 5.9 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’une souris d’ordinateur compacte.', en: '3D model of a compact computer mouse.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/souris-ordinateur.glb', label: { fr: 'Souris d’ordinateur', en: 'Computer Mouse' } } ] }
  },
  {
    id: 'bouteille-plastique', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Bouteille plastique', en: 'Plastic Bottle' },
    tagline: { fr: 'Bouteille en plastique', en: 'Plastic bottle' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '7.9 × 16 × 8.7 cm', en: '7.9 × 16 × 8.7 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’une bouteille en plastique.', en: '3D model of a plastic bottle.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/bouteille-plastique.glb', label: { fr: 'Bouteille plastique', en: 'Plastic Bottle' } } ] }
  },
  {
    id: 'recipient-plastique', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Récipient plastique', en: 'Plastic Container' },
    tagline: { fr: 'Récipient en plastique', en: 'Plastic container' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '14.6 × 4.4 × 9.1 cm', en: '14.6 × 4.4 × 9.1 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’un récipient en plastique.', en: '3D model of a plastic container.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/recipient-plastique.glb', label: { fr: 'Récipient plastique', en: 'Plastic Container' } } ] }
  },
  {
    id: 'reservoir-eau-400-litres', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Réservoir d’eau 400 litres', en: '400-Litre Water Tank' },
    tagline: { fr: 'Réservoir de stockage', en: 'Storage tank' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '81.4 × 93.1 × 81.3 cm', en: '81.4 × 93.1 × 81.3 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’un réservoir d’eau d’une capacité de 400 litres.', en: '3D model of a 400-litre water tank.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/reservoir-eau-400-litres.glb', label: { fr: 'Réservoir d’eau 400 litres', en: '400-Litre Water Tank' } } ] }
  },
  {
    id: 'jerrican-souffle', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Jerrican soufflé', en: 'Blow-Molded Jerrycan' },
    tagline: { fr: 'Corps et bouchon, pensés pour le soufflage', en: 'Body and lid, designed for blow moulding' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '26 × 15 × 24.8 cm', en: '26 × 15 × 24.8 cm' } ]
    ],
    body:  [ { fr: 'Jerrican conçu pour la fabrication par soufflage : corps et bouchon.', en: 'Jerrycan designed for blow moulding: body and lid.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/jerrican-souffle.glb', label: { fr: 'Jerrican soufflé', en: 'Blow-Molded Jerrycan' } } ] }
  },
  {
    id: 'bidon-lessive', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Bidon de lessive liquide', en: 'Liquid Detergent Jug' },
    tagline: { fr: 'Grand contenant de lessive', en: 'Large detergent container' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '18.8 × 24.1 × 10.5 cm', en: '18.8 × 24.1 × 10.5 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’un bidon de lessive liquide de grand format.', en: '3D model of a large-format liquid detergent jug.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/bidon-lessive.glb', label: { fr: 'Bidon de lessive liquide', en: 'Liquid Detergent Jug' } } ] }
  },
  {
    id: 'flacon-lessive', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Flacon de lessive liquide', en: 'Liquid Detergent Bottle' },
    tagline: { fr: 'Flacon allongé', en: 'Slim bottle' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '10.4 × 26 × 6.3 cm', en: '10.4 × 26 × 6.3 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’un flacon de lessive liquide.', en: '3D model of a liquid detergent bottle.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/flacon-lessive.glb', label: { fr: 'Flacon de lessive liquide', en: 'Liquid Detergent Bottle' } } ] }
  },
  {
    id: 'bouteille-eau-minerale-500ml', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Bouteille d’eau minérale 500 ml', en: '500 ml Mineral Water Bottle' },
    tagline: { fr: 'Bouteille d’eau de 500 ml', en: '500 ml water bottle' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '6.3 × 20.3 × 6.3 cm', en: '6.3 × 20.3 × 6.3 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’une bouteille d’eau minérale de 500 ml.', en: '3D model of a 500 ml mineral water bottle.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/bouteille-eau-minerale-500ml.glb', label: { fr: 'Bouteille d’eau minérale 500 ml', en: '500 ml Mineral Water Bottle' } } ] }
  },
  {
    id: 'flacon-col-filete', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Flacon à col fileté', en: 'Threaded-Neck Bottle' },
    tagline: { fr: 'Col fileté pour bouchon à vis', en: 'Threaded neck for a screw cap' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '7.8 × 11.4 × 5.5 cm', en: '7.8 × 11.4 × 5.5 cm' } ]
    ],
    body:  [ { fr: 'Flacon avec col fileté, prévu pour recevoir un bouchon à vis.', en: 'Bottle with a threaded neck, designed to receive a screw cap.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/flacon-col-filete.glb', label: { fr: 'Flacon à col fileté', en: 'Threaded-Neck Bottle' } } ] }
  },
  {
    id: 'poignee', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Poignée', en: 'Handle' },
    tagline: { fr: 'Poignée de préhension', en: 'Grip handle' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '24 × 8 × 8 cm', en: '24 × 8 × 8 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’une poignée de préhension.', en: '3D model of a grip handle.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/poignee.glb', label: { fr: 'Poignée', en: 'Handle' } } ] }
  },
  {
    id: 'crochet', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Crochet', en: 'Hook' },
    tagline: { fr: 'Crochet de suspension', en: 'Hanging hook' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '18.3 × 38.4 × 6.5 cm', en: '18.3 × 38.4 × 6.5 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’un crochet de suspension.', en: '3D model of a hanging hook.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/crochet.glb', label: { fr: 'Crochet', en: 'Hook' } } ] }
  },
  {
    id: 'cle', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Clé', en: 'Key' },
    tagline: { fr: 'Clé simple', en: 'Simple key' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '2.6 × 7.8 × 4 cm', en: '2.6 × 7.8 × 4 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’une clé.', en: '3D model of a key.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/cle.glb', label: { fr: 'Clé', en: 'Key' } } ] }
  },
  {
    id: 'cuillere', cat: 'cad', sub: 'product-design',
    title:   { fr: 'Cuillère', en: 'Spoon' },
    tagline: { fr: 'Pièce simple à surface galbée', en: 'Simple part with a contoured surface' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '14.7 × 3.6 × 4.1 cm', en: '14.7 × 3.6 × 4.1 cm' } ]
    ],
    body:  [ { fr: 'Modélisation 3D d’une cuillère.', en: '3D model of a spoon.' } ],
    tools: ['SOLIDWORKS'],
    media: { models: [ { file: 'assets/models/product-design/cuillere.glb', label: { fr: 'Cuillère', en: 'Spoon' } } ] }
  },
  {
    id: 'armoire-casiers', cat: 'cad', sub: 'mechanical-assemblies',
    title:   { fr: 'Armoire à casiers coulissants', en: 'Sliding-Drawer Cabinet' },
    tagline: { fr: 'Assemblage complet de plus de 300 composants', en: 'Full assembly of over 300 components' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Composants', en: 'Components' }, { fr: '4 pièces', en: '4 parts' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '90.5 × 74.4 × 114.1 cm', en: '90.5 × 74.4 × 114.1 cm' } ]
    ],
    body:  [ { fr: 'Armoire à casiers coulissants : carcasse, casiers grand et petit format montés sur rails à roulements, éléments de fermeture et clé. Vue casiers rentrés, ou casiers sortis.', en: 'Sliding-drawer cabinet: frame, large and small drawers on ball-bearing rails, closing elements and key. Shown with drawers closed, or pulled out.' } ],
    tools: ['SOLIDWORKS'],
    media: {
      models: [ { file: 'assets/models/assemblies/armoire-casiers.glb', label: { fr: 'Assemblage, casiers rentrés', en: 'Assembly, drawers closed' } }, { file: 'assets/models/assemblies/armoire-casiers--casiers-sortis.glb', label: { fr: 'Casiers sortis', en: 'Drawers pulled out' } } ],
      components: [
        { file: 'assets/models/assemblies/armoire-casiers--01-carcasse.glb', label: { fr: 'Carcasse d’armoire', en: 'Cabinet Frame' } },
        { file: 'assets/models/assemblies/armoire-casiers--02-casier-grand.glb', label: { fr: 'Casier coulissant grand format', en: 'Large Sliding Drawer' } },
        { file: 'assets/models/assemblies/armoire-casiers--03-casier-petit.glb', label: { fr: 'Casier coulissant petit format', en: 'Small Sliding Drawer' } },
        { file: 'assets/models/assemblies/armoire-casiers--04-cle.glb', label: { fr: 'Clé', en: 'Key' } }
      ]
    }
  },
  {
    id: 'telecommande', cat: 'cad', sub: 'mechanical-assemblies',
    title:   { fr: 'Télécommande', en: 'Remote Control' },
    tagline: { fr: 'Boîtiers, clavier, plaque, ressorts et piles', en: 'Housings, keypad, plate, springs and batteries' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Composants', en: 'Components' }, { fr: '7 pièces', en: '7 parts' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '18.7 × 3.9 × 6 cm', en: '18.7 × 3.9 × 6 cm' } ]
    ],
    body:  [ { fr: 'Télécommande assemblée : boîtier supérieur et inférieur, clavier, plaque, ressorts, piles et couvercle. Le montage compte deux piles et deux ressorts ; une vue en coupe montre l’intérieur.', en: 'Assembled remote control: upper and lower housings, keypad, plate, springs, batteries and cover. The assembly has two batteries and two springs; a section view shows the interior.' } ],
    tools: ['SOLIDWORKS'],
    media: {
      models: [ { file: 'assets/models/assemblies/telecommande.glb', label: { fr: 'Assemblage', en: 'Assembly' } }, { file: 'assets/models/assemblies/telecommande--vue-en-coupe.glb', label: { fr: 'Vue en coupe', en: 'Section view' } } ],
      components: [
        { file: 'assets/models/assemblies/telecommande--01-boitier-superieur.glb', label: { fr: 'Boîtier supérieur', en: 'Upper Housing' } },
        { file: 'assets/models/assemblies/telecommande--02-clavier.glb', label: { fr: 'Clavier', en: 'Keypad' } },
        { file: 'assets/models/assemblies/telecommande--03-plaque.glb', label: { fr: 'Plaque', en: 'Plate' } },
        { file: 'assets/models/assemblies/telecommande--04-ressort.glb', label: { fr: 'Ressort', en: 'Spring' } },
        { file: 'assets/models/assemblies/telecommande--05-pile.glb', label: { fr: 'Pile', en: 'Battery' } },
        { file: 'assets/models/assemblies/telecommande--06-boitier-inferieur.glb', label: { fr: 'Boîtier inférieur', en: 'Lower Housing' } },
        { file: 'assets/models/assemblies/telecommande--07-couvercle-inferieur.glb', label: { fr: 'Couvercle inférieur', en: 'Lower Cover' } }
      ]
    }
  },
  {
    id: 'gourde-sport', cat: 'cad', sub: 'mechanical-assemblies',
    title:   { fr: 'Gourde de sport à bouchon à valve', en: 'Sports Bottle with Valve Cap' },
    tagline: { fr: 'Corps de gourde et bouchon assemblés', en: 'Bottle body and cap assembled' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Composants', en: 'Components' }, { fr: '2 pièces', en: '2 parts' } ],
      [ { fr: 'Encombrement (X × Y × Z)', en: 'Overall size (X × Y × Z)' }, { fr: '8.7 × 18.9 × 8.5 cm', en: '8.7 × 18.9 × 8.5 cm' } ]
    ],
    body:  [ { fr: 'Gourde de sport assemblée : corps et bouchon à valve.', en: 'Assembled sports bottle: body and valve cap.' } ],
    tools: ['SOLIDWORKS'],
    media: {
      models: [ { file: 'assets/models/assemblies/gourde-sport.glb', label: { fr: 'Assemblage', en: 'Assembly' } } ],
      components: [
        { file: 'assets/models/assemblies/gourde-sport--01-corps.glb', label: { fr: 'Corps de gourde', en: 'Bottle Body' } },
        { file: 'assets/models/assemblies/gourde-sport--02-bouchon.glb', label: { fr: 'Bouchon à valve', en: 'Valve Cap' } }
      ]
    }
  },
  {
    id: 'jerrican', cat: 'cad', sub: 'mechanical-assemblies',
    title:   { fr: 'Jerrican soufflé avec bouchon', en: 'Blow-Molded Jerrycan with Cap' },
    tagline: { fr: 'Bidon et bouchon assemblés', en: 'Can and lid assembled' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Composants', en: 'Components' }, { fr: '2 pièces', en: '2 parts' } ]
    ],
    body:  [ { fr: 'Jerrican en plastique soufflé assemblé : bidon et bouchon.', en: 'Assembled blow-molded plastic jerrycan: can and lid.' } ],
    tools: ['SOLIDWORKS'],
    media: {
      models: [ { file: 'assets/models/assemblies/jerrican.glb', label: { fr: 'Assemblage', en: 'Assembly' } } ],
      components: [
        { file: 'assets/models/assemblies/jerrican--01-bidon.glb', label: { fr: 'Bidon', en: 'Can' } },
        { file: 'assets/models/assemblies/jerrican--02-bouchon.glb', label: { fr: 'Bouchon', en: 'Lid' } }
      ]
    }
  },
  {
    id: 'moule-1-gourde-700ml', cat: 'cad', sub: 'industrial-design',
    title:   { fr: 'Moule de gourde sportive 700 ml, 5 empreintes', en: 'Sports Bottle Mould, 700 ml, 5 Cavities' },
    tagline: { fr: 'Moule n°1 : empreintes en aluminium, structure en acier', en: 'Mould No. 1: aluminium cavities, steel structure' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Nombre d’empreintes', en: 'Number of cavities' }, { fr: '5', en: '5' } ],
      [ { fr: 'Matériaux', en: 'Materials' }, { fr: 'Empreintes : aluminium · reste du moule : acier', en: 'Cavities: aluminium · rest of the mould: steel' } ],
      [ { fr: 'Pièce à produire', en: 'Part to produce' }, { fr: 'Gourde 700 ml, polypropylène', en: '700 ml bottle, polypropylene' } ],
      [ { fr: 'Encombrement du moule', en: 'Mould overall size' }, { fr: '62 × 45.5 × 26.5 cm', en: '62 × 45.5 × 26.5 cm' } ],
      [ { fr: 'Structure', en: 'Structure' }, { fr: '4 assemblages · 11 sous-assemblages', en: '4 assemblies · 11 sub-assemblies' } ]
    ],
    body: [
      { fr: 'Moule à 5 empreintes pour une gourde sportive de 700 ml. Deux moitiés portent chacune 5 empreintes, qui se referment deux à deux autour de 5 noyaux ; un support de goulots complète l’ensemble.',
        en: 'Five-cavity mould for a 700 ml sports bottle. Two halves each carry 5 cavities, which close in pairs around 5 cores; a neck support completes the assembly.' },
      { fr: 'Les empreintes sont en aluminium, le reste du moule en acier. Le moule se visualise assemblé, en vue éclatée, puis se décompose en 4 assemblages et 11 sous-assemblages.',
        en: 'The cavities are aluminium, the rest of the mould is steel. The mould can be viewed assembled or exploded, then broken down into 4 assemblies and 11 sub-assemblies.' }
    ],
    tools: ['SOLIDWORKS'],
    media: {
      models: [
        { file: MD + 'moule-1.glb',                label: { fr: 'Moule assemblé', en: 'Assembled mould' } },
        { file: MD + 'moule-1--vue-eclatee.glb',   label: { fr: 'Vue éclatée', en: 'Exploded view' } },
        { file: MD + 'moule-1--bouteille-700ml.glb',        label: { fr: 'Gourde à produire', en: 'Bottle to produce' } }
      ]
    },
    flow: {
      name: { fr: 'Moule n°1', en: 'Mould No. 1' },
      blocks: [
        { file: MD + 'moule-1--bloc-1-partie-1.glb',
          title: { fr: 'Bloc 1 : Partie 1, côté plaque droite', en: 'Block 1: Part 1, right-plate side' },
          text:  { fr: 'Première moitié du moule : la plaque droite avec ses 5 empreintes, deux entretoises guidées par colonne et centrées par bague, et les axes porte-noyaux.',
                   en: 'First half of the mould: the right plate with its 5 cavities, two spacers guided by a column and centred by a ring, and the core-holder axes.' },
          specs: [
            [ K.mat,  { fr: 'Empreintes : aluminium · plaque, entretoises, visserie : acier', en: 'Cavities: aluminium · plate, spacers, fasteners: steel' } ],
            [ K.comp, { fr: 'Plaque droite, 5 empreintes 1, 2 entretoises (gauche côté machine, droite côté utilisateur), 2 axes porte-noyaux', en: 'Right plate, 5 cavities 1, 2 spacers (left machine side, right user side), 2 core-holder axes' } ]
          ] },
        { file: MD + 'moule-1--bloc-2-partie-2.glb',
          title: { fr: 'Bloc 2 : Partie 2, côté plaque gauche', en: 'Block 2: Part 2, left-plate side' },
          text:  { fr: 'Seconde moitié du moule : la plaque gauche avec ses 5 empreintes, qui font face à celles de la partie 1, deux entretoises et les axes porte-noyaux.',
                   en: 'Second half of the mould: the left plate with its 5 cavities, facing those of part 1, two spacers and the core-holder axes.' },
          specs: [
            [ K.mat,  { fr: 'Empreintes : aluminium · plaque, entretoises, visserie : acier', en: 'Cavities: aluminium · plate, spacers, fasteners: steel' } ],
            [ K.comp, { fr: 'Plaque gauche, 5 empreintes 2, 2 entretoises (droite côté machine, gauche côté utilisateur), 2 axes porte-noyaux', en: 'Left plate, 5 cavities 2, 2 spacers (right machine side, left user side), 2 core-holder axes' } ]
          ] },
        { file: MD + 'moule-1--bloc-3-noyaux.glb',
          title: { fr: 'Bloc 3 : Noyaux et support-noyaux', en: 'Block 3: Cores and core support' },
          text:  { fr: 'Les 5 noyaux façonnent l’intérieur de la gourde. Ils sont fixés sur un support commun et positionnés par des goupilles de centrage.',
                   en: 'The 5 cores shape the inside of the bottle. They are fixed on a common support and positioned by centring pins.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.comp, { fr: 'Support-noyaux, 5 noyaux, 5 goupilles de centrage, 20 vis à tête cylindrique creuse', en: 'Core support, 5 cores, 5 centring pins, 20 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-1--bloc-4-goulots-complements.glb',
          title: { fr: 'Bloc 4 : Support goulot, goulots et compléments', en: 'Block 4: Neck support, necks and add-ons' },
          text:  { fr: 'La partie supérieure du moule reçoit les 5 goulots. Des composants de support et des écrous à embase complètent le montage.',
                   en: 'The upper part of the mould receives the 5 necks. Support components and flange nuts complete the assembly.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.comp, { fr: 'Partie supérieure, 5 goulots, composants de support 1 à 4 (4 de chaque), 4 écrous à embase hexagonale, 30 vis à tête cylindrique creuse', en: 'Upper part, 5 necks, support components 1 to 4 (4 of each), 4 hex flange nuts, 30 socket head cap screws' } ]
          ] }
      ],
      subs: [
        { file: MD + 'moule-1--sa-01-empreinte-1.glb',
          title: { fr: 'Empreinte 1', en: 'Cavity 1' },
          text:  { fr: 'Insert qui forme la première moitié de la forme extérieure de la gourde. Il est repéré par un plot de centrage mâle et un plot femelle.',
                   en: 'Insert that forms the first half of the bottle’s outer shape. It is located by a male and a female centring stud.' },
          specs: [
            [ K.mat,  { fr: 'Empreinte : aluminium · plots et goupilles : acier', en: 'Cavity: aluminium · studs and pins: steel' } ],
            [ K.qty,  { fr: '5', en: '5' } ],
            [ K.comp, { fr: '1 empreinte, 1 plot mâle, 1 plot femelle, 2 goupilles de centrage pour entretoise', en: '1 cavity, 1 male stud, 1 female stud, 2 centring pins for spacer' } ]
          ] },
        { file: MD + 'moule-1--sa-02-empreinte-1-plaque-droite.glb',
          title: { fr: 'Empreinte 1 et plaque droite', en: 'Cavity 1 and right plate' },
          text:  { fr: 'Les 5 empreintes 1 sont montées sur la plaque droite, qui les porte et les aligne.',
                   en: 'The 5 cavities 1 are mounted on the right plate, which carries and aligns them.' },
          specs: [
            [ K.mat,  { fr: 'Plaque et visserie : acier · empreintes : aluminium', en: 'Plate and fasteners: steel · cavities: aluminium' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Plaque droite, 5 sous-assemblages empreinte 1, 39 vis à tête cylindrique creuse', en: 'Right plate, 5 cavity 1 sub-assemblies, 39 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-1--sa-03-empreinte-2.glb',
          title: { fr: 'Empreinte 2', en: 'Cavity 2' },
          text:  { fr: 'Insert qui forme la seconde moitié de la forme extérieure. Il se referme sur l’empreinte 1 pour délimiter la gourde.',
                   en: 'Insert that forms the second half of the outer shape. It closes onto cavity 1 to define the bottle.' },
          specs: [
            [ K.mat,  { fr: 'Empreinte : aluminium · plots et goupilles : acier', en: 'Cavity: aluminium · studs and pins: steel' } ],
            [ K.qty,  { fr: '5', en: '5' } ],
            [ K.comp, { fr: '1 empreinte, 1 plot mâle, 1 plot femelle, 2 goupilles de centrage pour entretoise', en: '1 cavity, 1 male stud, 1 female stud, 2 centring pins for spacer' } ]
          ] },
        { file: MD + 'moule-1--sa-04-empreinte-2-plaque-gauche.glb',
          title: { fr: 'Empreinte 2 et plaque gauche', en: 'Cavity 2 and left plate' },
          text:  { fr: 'Les 5 empreintes 2 sont montées sur la plaque gauche, symétrique de la plaque droite.',
                   en: 'The 5 cavities 2 are mounted on the left plate, the counterpart of the right plate.' },
          specs: [
            [ K.mat,  { fr: 'Plaque et visserie : acier · empreintes : aluminium', en: 'Plate and fasteners: steel · cavities: aluminium' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Plaque gauche, 5 sous-assemblages empreinte 2, 38 vis à tête cylindrique creuse', en: 'Left plate, 5 cavity 2 sub-assemblies, 38 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-1--sa-05-entretoise-droite-machine.glb',
          title: { fr: 'Entretoise droite, côté machine', en: 'Right spacer, machine side' },
          text:  { fr: 'Pièce d’écartement placée côté machine. Elle porte une colonne de guidage et une bague de centrage.',
                   en: 'Spacer placed on the machine side. It carries a guide column and a centring ring.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: '1 entretoise, 1 colonne de guidage, 1 bague de centrage, 2 goupilles de centrage', en: '1 spacer, 1 guide column, 1 centring ring, 2 centring pins' } ]
          ] },
        { file: MD + 'moule-1--sa-06-entretoise-droite-utilisateur.glb',
          title: { fr: 'Entretoise droite, côté utilisateur', en: 'Right spacer, user side' },
          text:  { fr: 'Pièce d’écartement placée côté utilisateur, avec le même principe de guidage et de centrage.',
                   en: 'Spacer placed on the user side, with the same guiding and centring principle.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: '1 entretoise, 1 colonne de guidage, 1 bague de centrage, 2 goupilles de centrage', en: '1 spacer, 1 guide column, 1 centring ring, 2 centring pins' } ]
          ] },
        { file: MD + 'moule-1--sa-07-entretoise-gauche-machine.glb',
          title: { fr: 'Entretoise gauche, côté machine', en: 'Left spacer, machine side' },
          text:  { fr: 'Pièce d’écartement du côté gauche, côté machine, avec colonne de guidage et bague de centrage.',
                   en: 'Left-hand spacer on the machine side, with guide column and centring ring.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: '1 entretoise, 1 colonne de guidage, 1 bague de centrage, 2 goupilles de centrage', en: '1 spacer, 1 guide column, 1 centring ring, 2 centring pins' } ]
          ] },
        { file: MD + 'moule-1--sa-08-entretoise-gauche-utilisateur.glb',
          title: { fr: 'Entretoise gauche, côté utilisateur', en: 'Left spacer, user side' },
          text:  { fr: 'Pièce d’écartement du côté gauche, côté utilisateur, quatrième et dernière entretoise du moule.',
                   en: 'Left-hand spacer on the user side, fourth and last spacer of the mould.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: '1 entretoise, 1 colonne de guidage, 1 bague de centrage, 2 goupilles de centrage', en: '1 spacer, 1 guide column, 1 centring ring, 2 centring pins' } ]
          ] },
        { file: MD + 'moule-1--bloc-3-noyaux.glb',
          title: { fr: 'Noyaux et support-noyaux', en: 'Cores and core support' },
          text:  { fr: 'Les 5 noyaux façonnent l’intérieur de la gourde. Un support commun les maintient, avec une goupille de centrage par noyau.',
                   en: 'The 5 cores shape the inside of the bottle. A common support holds them, with one centring pin per core.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Support-noyaux, 5 noyaux, 5 goupilles de centrage, 20 vis à tête cylindrique creuse', en: 'Core support, 5 cores, 5 centring pins, 20 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-1--sa-10-support-goulot.glb',
          title: { fr: 'Support goulot et goulots', en: 'Neck support and necks' },
          text:  { fr: 'La partie supérieure du moule reçoit les 5 goulots, qui définissent la zone du col de chaque gourde.',
                   en: 'The upper part of the mould receives the 5 necks, which define the neck area of each bottle.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Partie supérieure du moule, 5 goulots, 30 vis à tête cylindrique creuse', en: 'Upper part of the mould, 5 necks, 30 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-1--bloc-4-goulots-complements.glb',
          title: { fr: 'Support goulot, goulots et compléments', en: 'Neck support, necks and add-ons' },
          text:  { fr: 'Le support de goulots complété par ses composants de support et ses écrous à embase : la version la plus complète du montage.',
                   en: 'The neck support completed by its support components and flange nuts: the most complete version of the assembly.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Support goulot et goulots, composants de support 1 à 4 (4 de chaque), 4 écrous à embase hexagonale', en: 'Neck support and necks, support components 1 to 4 (4 of each), 4 hex flange nuts' } ]
          ] }
      ]
    }
  },
  {
    id: 'moule-2-gourde-galbee', cat: 'cad', sub: 'industrial-design',
    title:   { fr: 'Moule de gourde sportive à nervures, 5 empreintes', en: 'Ribbed Sports Bottle Mould, 5 Cavities' },
    tagline: { fr: 'Moule n°2 : empreintes en aluminium, structure en acier', en: 'Mould No. 2: aluminium cavities, steel structure' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Nombre d’empreintes', en: 'Number of cavities' }, { fr: '5', en: '5' } ],
      [ { fr: 'Matériaux', en: 'Materials' }, { fr: 'Empreintes : aluminium · reste du moule : acier', en: 'Cavities: aluminium · rest of the mould: steel' } ],
      [ { fr: 'Pièce à produire', en: 'Part to produce' }, { fr: 'Gourde galbée à nervures, 8.9 × 21.7 × 9 cm', en: 'Contoured ribbed bottle, 8.9 × 21.7 × 9 cm' } ],
      [ { fr: 'Encombrement du moule', en: 'Mould overall size' }, { fr: '62 × 45.5 × 26.5 cm', en: '62 × 45.5 × 26.5 cm' } ],
      [ { fr: 'Structure', en: 'Structure' }, { fr: '4 assemblages · 11 sous-assemblages', en: '4 assemblies · 11 sub-assemblies' } ]
    ],
    body: [
      { fr: 'Moule à 5 empreintes pour une gourde sportive galbée à nervures. Deux moitiés portent chacune 5 empreintes, qui se referment deux à deux autour de 5 noyaux ; un support de goulots complète l’ensemble.',
        en: 'Five-cavity mould for a contoured, ribbed sports bottle. Two halves each carry 5 cavities, which close in pairs around 5 cores; a neck support completes the assembly.' },
      { fr: 'Les empreintes sont en aluminium, le reste du moule en acier. Le moule se visualise assemblé, en vue éclatée, puis se décompose en 4 assemblages et 11 sous-assemblages.',
        en: 'The cavities are aluminium, the rest of the mould is steel. The mould can be viewed assembled or exploded, then broken down into 4 assemblies and 11 sub-assemblies.' }
    ],
    tools: ['SOLIDWORKS'],
    media: {
      models: [
        { file: MD + 'moule-2.glb',                label: { fr: 'Moule assemblé', en: 'Assembled mould' } },
        { file: MD + 'moule-2--vue-eclatee.glb',   label: { fr: 'Vue éclatée', en: 'Exploded view' } },
        { file: MD + 'moule-2--bouteille-galbee-nervures.glb',        label: { fr: 'Gourde à produire', en: 'Bottle to produce' } }
      ]
    },
    flow: {
      name: { fr: 'Moule n°2', en: 'Mould No. 2' },
      blocks: [
        { file: MD + 'moule-2--bloc-1-partie-1.glb',
          title: { fr: 'Bloc 1 : Partie 1, côté plaque droite', en: 'Block 1: Part 1, right-plate side' },
          text:  { fr: 'Première moitié du moule : la plaque droite avec ses 5 empreintes, deux entretoises guidées par colonne et centrées par bague, et les axes porte-noyaux.',
                   en: 'First half of the mould: the right plate with its 5 cavities, two spacers guided by a column and centred by a ring, and the core-holder axes.' },
          specs: [
            [ K.mat,  { fr: 'Empreintes : aluminium · plaque, entretoises, visserie : acier', en: 'Cavities: aluminium · plate, spacers, fasteners: steel' } ],
            [ K.comp, { fr: 'Plaque droite, 5 empreintes 1, 2 entretoises (gauche côté machine, droite côté utilisateur), 2 axes porte-noyaux', en: 'Right plate, 5 cavities 1, 2 spacers (left machine side, right user side), 2 core-holder axes' } ]
          ] },
        { file: MD + 'moule-2--bloc-2-partie-2.glb',
          title: { fr: 'Bloc 2 : Partie 2, côté plaque gauche', en: 'Block 2: Part 2, left-plate side' },
          text:  { fr: 'Seconde moitié du moule : la plaque gauche avec ses 5 empreintes, qui font face à celles de la partie 1, deux entretoises et les axes porte-noyaux.',
                   en: 'Second half of the mould: the left plate with its 5 cavities, facing those of part 1, two spacers and the core-holder axes.' },
          specs: [
            [ K.mat,  { fr: 'Empreintes : aluminium · plaque, entretoises, visserie : acier', en: 'Cavities: aluminium · plate, spacers, fasteners: steel' } ],
            [ K.comp, { fr: 'Plaque gauche, 5 empreintes 2, 2 entretoises (droite côté machine, gauche côté utilisateur), 2 axes porte-noyaux', en: 'Left plate, 5 cavities 2, 2 spacers (right machine side, left user side), 2 core-holder axes' } ]
          ] },
        { file: MD + 'moule-2--bloc-3-noyaux.glb',
          title: { fr: 'Bloc 3 : Noyaux et support-noyaux', en: 'Block 3: Cores and core support' },
          text:  { fr: 'Les 5 noyaux façonnent l’intérieur de la gourde. Ils sont fixés sur un support commun et positionnés par des goupilles de centrage.',
                   en: 'The 5 cores shape the inside of the bottle. They are fixed on a common support and positioned by centring pins.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.comp, { fr: 'Support-noyaux, 5 noyaux, 5 goupilles de centrage, 20 vis à tête cylindrique creuse', en: 'Core support, 5 cores, 5 centring pins, 20 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-2--bloc-4-goulots-complements.glb',
          title: { fr: 'Bloc 4 : Support goulot, goulots et compléments', en: 'Block 4: Neck support, necks and add-ons' },
          text:  { fr: 'La partie supérieure du moule reçoit les 5 goulots. Des composants de support et des écrous à embase complètent le montage.',
                   en: 'The upper part of the mould receives the 5 necks. Support components and flange nuts complete the assembly.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.comp, { fr: 'Partie supérieure, 5 goulots, composants de support 1 à 4 (4 de chaque), 4 écrous à embase hexagonale, 30 vis à tête cylindrique creuse', en: 'Upper part, 5 necks, support components 1 to 4 (4 of each), 4 hex flange nuts, 30 socket head cap screws' } ]
          ] }
      ],
      subs: [
        { file: MD + 'moule-2--sa-01-empreinte-1.glb',
          title: { fr: 'Empreinte 1', en: 'Cavity 1' },
          text:  { fr: 'Insert qui forme la première moitié de la forme extérieure de la gourde. Il est repéré par un plot de centrage mâle et un plot femelle.',
                   en: 'Insert that forms the first half of the bottle’s outer shape. It is located by a male and a female centring stud.' },
          specs: [
            [ K.mat,  { fr: 'Empreinte : aluminium · plots et goupilles : acier', en: 'Cavity: aluminium · studs and pins: steel' } ],
            [ K.qty,  { fr: '5', en: '5' } ],
            [ K.comp, { fr: '1 empreinte, 1 plot mâle, 1 plot femelle, 2 goupilles de centrage pour entretoise', en: '1 cavity, 1 male stud, 1 female stud, 2 centring pins for spacer' } ]
          ] },
        { file: MD + 'moule-2--sa-02-empreinte-1-plaque-droite.glb',
          title: { fr: 'Empreinte 1 et plaque droite', en: 'Cavity 1 and right plate' },
          text:  { fr: 'Les 5 empreintes 1 sont montées sur la plaque droite, qui les porte et les aligne.',
                   en: 'The 5 cavities 1 are mounted on the right plate, which carries and aligns them.' },
          specs: [
            [ K.mat,  { fr: 'Plaque et visserie : acier · empreintes : aluminium', en: 'Plate and fasteners: steel · cavities: aluminium' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Plaque droite, 5 sous-assemblages empreinte 1, 39 vis à tête cylindrique creuse', en: 'Right plate, 5 cavity 1 sub-assemblies, 39 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-2--sa-03-empreinte-2.glb',
          title: { fr: 'Empreinte 2', en: 'Cavity 2' },
          text:  { fr: 'Insert qui forme la seconde moitié de la forme extérieure. Il se referme sur l’empreinte 1 pour délimiter la gourde.',
                   en: 'Insert that forms the second half of the outer shape. It closes onto cavity 1 to define the bottle.' },
          specs: [
            [ K.mat,  { fr: 'Empreinte : aluminium · plots et goupilles : acier', en: 'Cavity: aluminium · studs and pins: steel' } ],
            [ K.qty,  { fr: '5', en: '5' } ],
            [ K.comp, { fr: '1 empreinte, 1 plot mâle, 1 plot femelle, 2 goupilles de centrage pour entretoise', en: '1 cavity, 1 male stud, 1 female stud, 2 centring pins for spacer' } ]
          ] },
        { file: MD + 'moule-2--sa-04-empreinte-2-plaque-gauche.glb',
          title: { fr: 'Empreinte 2 et plaque gauche', en: 'Cavity 2 and left plate' },
          text:  { fr: 'Les 5 empreintes 2 sont montées sur la plaque gauche, symétrique de la plaque droite.',
                   en: 'The 5 cavities 2 are mounted on the left plate, the counterpart of the right plate.' },
          specs: [
            [ K.mat,  { fr: 'Plaque et visserie : acier · empreintes : aluminium', en: 'Plate and fasteners: steel · cavities: aluminium' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Plaque gauche, 5 sous-assemblages empreinte 2, 38 vis à tête cylindrique creuse', en: 'Left plate, 5 cavity 2 sub-assemblies, 38 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-2--sa-05-entretoise-droite-machine.glb',
          title: { fr: 'Entretoise droite, côté machine', en: 'Right spacer, machine side' },
          text:  { fr: 'Pièce d’écartement placée côté machine. Elle porte une colonne de guidage et une bague de centrage.',
                   en: 'Spacer placed on the machine side. It carries a guide column and a centring ring.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: '1 entretoise, 1 colonne de guidage, 1 bague de centrage, 2 goupilles de centrage', en: '1 spacer, 1 guide column, 1 centring ring, 2 centring pins' } ]
          ] },
        { file: MD + 'moule-2--sa-06-entretoise-droite-utilisateur.glb',
          title: { fr: 'Entretoise droite, côté utilisateur', en: 'Right spacer, user side' },
          text:  { fr: 'Pièce d’écartement placée côté utilisateur, avec le même principe de guidage et de centrage.',
                   en: 'Spacer placed on the user side, with the same guiding and centring principle.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: '1 entretoise, 1 colonne de guidage, 1 bague de centrage, 2 goupilles de centrage', en: '1 spacer, 1 guide column, 1 centring ring, 2 centring pins' } ]
          ] },
        { file: MD + 'moule-2--sa-07-entretoise-gauche-machine.glb',
          title: { fr: 'Entretoise gauche, côté machine', en: 'Left spacer, machine side' },
          text:  { fr: 'Pièce d’écartement du côté gauche, côté machine, avec colonne de guidage et bague de centrage.',
                   en: 'Left-hand spacer on the machine side, with guide column and centring ring.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: '1 entretoise, 1 colonne de guidage, 1 bague de centrage, 2 goupilles de centrage', en: '1 spacer, 1 guide column, 1 centring ring, 2 centring pins' } ]
          ] },
        { file: MD + 'moule-2--sa-08-entretoise-gauche-utilisateur.glb',
          title: { fr: 'Entretoise gauche, côté utilisateur', en: 'Left spacer, user side' },
          text:  { fr: 'Pièce d’écartement du côté gauche, côté utilisateur, quatrième et dernière entretoise du moule.',
                   en: 'Left-hand spacer on the user side, fourth and last spacer of the mould.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: '1 entretoise, 1 colonne de guidage, 1 bague de centrage, 2 goupilles de centrage', en: '1 spacer, 1 guide column, 1 centring ring, 2 centring pins' } ]
          ] },
        { file: MD + 'moule-2--bloc-3-noyaux.glb',
          title: { fr: 'Noyaux et support-noyaux', en: 'Cores and core support' },
          text:  { fr: 'Les 5 noyaux façonnent l’intérieur de la gourde. Un support commun les maintient, avec une goupille de centrage par noyau.',
                   en: 'The 5 cores shape the inside of the bottle. A common support holds them, with one centring pin per core.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Support-noyaux, 5 noyaux, 5 goupilles de centrage, 20 vis à tête cylindrique creuse', en: 'Core support, 5 cores, 5 centring pins, 20 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-2--sa-10-support-goulot.glb',
          title: { fr: 'Support goulot et goulots', en: 'Neck support and necks' },
          text:  { fr: 'La partie supérieure du moule reçoit les 5 goulots, qui définissent la zone du col de chaque gourde.',
                   en: 'The upper part of the mould receives the 5 necks, which define the neck area of each bottle.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Partie supérieure du moule, 5 goulots, 30 vis à tête cylindrique creuse', en: 'Upper part of the mould, 5 necks, 30 socket head cap screws' } ]
          ] },
        { file: MD + 'moule-2--bloc-4-goulots-complements.glb',
          title: { fr: 'Support goulot, goulots et compléments', en: 'Neck support, necks and add-ons' },
          text:  { fr: 'Le support de goulots complété par ses composants de support et ses écrous à embase : la version la plus complète du montage.',
                   en: 'The neck support completed by its support components and flange nuts: the most complete version of the assembly.' },
          specs: [
            [ K.mat,  { fr: 'Acier', en: 'Steel' } ],
            [ K.qty,  { fr: '1', en: '1' } ],
            [ K.comp, { fr: 'Support goulot et goulots, composants de support 1 à 4 (4 de chaque), 4 écrous à embase hexagonale', en: 'Neck support and necks, support components 1 to 4 (4 of each), 4 hex flange nuts' } ]
          ] }
      ]
    }
  },
  {
    id: 'moule-3-bouteille-500ml', cat: 'cad', sub: 'industrial-design',
    title:   { fr: 'Moule de bouteille d’eau minérale 500 ml, 2 empreintes', en: 'Mineral Water Bottle Mould, 500 ml, 2 Cavities' },
    tagline: { fr: 'Moule n°3 : deux demi-moules à explorer en 3D', en: 'Mould No. 3: two mould halves to explore in 3D' },
    specs: [
      [ { fr: 'Logiciel', en: 'Software' }, { fr: 'SOLIDWORKS', en: 'SOLIDWORKS' } ],
      [ { fr: 'Nombre d’empreintes', en: 'Number of cavities' }, { fr: '2', en: '2' } ],
      [ { fr: 'Matériaux', en: 'Materials' }, { fr: 'Empreintes et noyaux : aluminium · plaques, goulots, goupilles : acier', en: 'Cavities and cores: aluminium · plates, necks, pins: steel' } ],
      [ { fr: 'Pièce à produire', en: 'Part to produce' }, { fr: 'Bouteille d’eau minérale 500 ml, 6.3 × 20.3 × 6.3 cm', en: '500 ml mineral water bottle, 6.3 × 20.3 × 6.3 cm' } ],
      [ { fr: 'Encombrement du moule', en: 'Mould overall size' }, { fr: '24.4 × 29.4 × 16 cm', en: '24.4 × 29.4 × 16 cm' } ],
      [ { fr: 'Structure', en: 'Structure' }, { fr: '2 assemblages', en: '2 assemblies' } ]
    ],
    body: [
      { fr: 'Moule à 2 empreintes pour une bouteille d’eau minérale de 500 ml. Il se visualise fermé, en vue éclatée, puis ouvert en deux demi-moules.',
        en: 'Two-cavity mould for a 500 ml mineral water bottle. It can be viewed closed, exploded, then opened into two mould halves.' },
      { fr: 'Il comprend 2 noyaux, des goulots fractionnés, des embouts avec joints d’étanchéité, ainsi qu’une barre et un anneau M10 de levage pour la manutention.',
        en: 'It includes 2 cores, split necks, end fittings with sealing gaskets, and a lifting bar and M10 lifting ring for handling.' }
    ],
    tools: ['SOLIDWORKS'],
    media: {
      models: [
        { file: MD + 'moule-3.glb',                                label: { fr: 'Moule fermé', en: 'Closed mould' } },
        { file: MD + 'moule-3--vue-eclatee.glb',                   label: { fr: 'Vue éclatée', en: 'Exploded view' } },
        { file: MD + 'moule-3--bouteille-eau-minerale-500ml.glb',  label: { fr: 'Bouteille à produire', en: 'Bottle to produce' } }
      ]
    },
    flow: {
      name: { fr: 'Moule n°3', en: 'Mould No. 3' },
      ledeA: { fr: 'Le moule s’ouvre en 2 demi-moules. Chacun se manipule en 3D : pivoter, zoomer, changer de vue.',
               en: 'The mould opens into 2 halves. Each one can be explored in 3D: rotate, zoom, switch views.' },
      blocks: [
        { file: MD + 'moule-3--assemblage-1-demi-moule-plaque.glb',
          title: { fr: 'Assemblage 1 : demi-moule côté plaque', en: 'Assembly 1: plate-side mould half' },
          text:  { fr: 'Première moitié du moule, ouverte : la plaque, le bloc d’empreinte 02, les embouts avec leurs joints d’étanchéité et les goulots fractionnés. Les noyaux sont sur l’autre moitié.',
                   en: 'First mould half, opened: the plate, cavity block 02, the end fittings with their sealing gaskets and the split necks. The cores are on the other half.' },
          specs: [
            [ K.mat,  { fr: 'Empreinte : aluminium · plaque, goulots : acier', en: 'Cavity: aluminium · plate, necks: steel' } ],
            [ K.comp, { fr: 'Plaque, bloc d’empreinte 02, 4 embouts, 4 joints d’étanchéité, goulots fractionnés, barre et anneau M10 de levage', en: 'Plate, cavity block 02, 4 end fittings, 4 sealing gaskets, split necks, lifting bar and M10 lifting ring' } ]
          ] },
        { file: MD + 'moule-3--assemblage-2-demi-moule-noyaux.glb',
          title: { fr: 'Assemblage 2 : demi-moule côté plaque miroir, avec noyaux', en: 'Assembly 2: mirror-plate mould half, with cores' },
          text:  { fr: 'Seconde moitié du moule : la plaque miroir, le bloc d’empreinte 1 et les 2 noyaux qui façonnent l’intérieur de la bouteille, avec leurs embouts, joints et goulots.',
                   en: 'Second mould half: the mirror plate, cavity block 1 and the 2 cores that shape the inside of the bottle, with their end fittings, gaskets and necks.' },
          specs: [
            [ K.mat,  { fr: 'Empreinte et noyaux : aluminium · plaque, goulots : acier', en: 'Cavity and cores: aluminium · plate, necks: steel' } ],
            [ K.comp, { fr: 'Plaque miroir, bloc d’empreinte 1, 2 noyaux, 4 embouts, 4 joints d’étanchéité, goulots fractionnés, barre et anneau M10 de levage', en: 'Mirror plate, cavity block 1, 2 cores, 4 end fittings, 4 sealing gaskets, split necks, lifting bar and M10 lifting ring' } ]
          ] }
      ]
    }
  }
];
