import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

// ============================================================================
// MathsMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// MathsMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// MathsMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// MathsMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// MathsMaître — données : phonèmes et phonologie / système orthographique
// ============================================================================
// MathsMaître — données : le conte, genre et structure / auteurs et classe
// Renforcement court pour le partiel de français, savoir de référence disciplinaire.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================

const NATURES_SHEETS = [
  {
    "id": "numeration",
    "name": "Numération historique et décimale",
    "shortName": "Numération",
    "category": "variable",
    "summary": "Position, groupements par 10, zéro, et lecture des systèmes romain, égyptien, chinois et maya.",
    "pitfalls": "Ne confonds pas chiffre et nombre : dans 305,8, le chiffre des dixièmes est 8, le nombre de dixièmes est 3 058.",
    "items": [
      {
        "title": "Position",
        "desc": "La valeur d’un chiffre dépend de son rang",
        "words": "250 : 2 vaut 200",
        "example": "Dans 2,5, 2 vaut 2 unités."
      },
      {
        "title": "Échange par 10",
        "desc": "10 unités d’un rang valent 1 unité du rang supérieur",
        "words": "10 dixièmes = 1 unité",
        "example": "Le principe continue sous l’unité."
      },
      {
        "title": "Zéro",
        "desc": "Il marque un rang vide",
        "words": "25, 205 et 250 sont différents",
        "example": "Sans zéro, les rangs se confondent."
      },
      {
        "title": "Romain",
        "desc": "Symboles additionnés ou soustraits selon leur place",
        "words": "XLVII = 47",
        "example": "IV = 4, mais VI = 6."
      }
    ],
    "cours": "Principe décimal. Notre numération est positionnelle et fondée sur des groupements par dix. Dix chiffres seulement suffisent, parce que la valeur d’un chiffre dépend de sa place : dans 250, le 2 vaut deux centaines ; dans 25, deux dizaines ; dans 2,5, deux unités. Le principe d’échange dit que dix objets d’un rang s’échangent contre un objet du rang supérieur. Il se prolonge sous l’unité : dix dixièmes font une unité, dix centièmes font un dixième. Le zéro marque un rang vide et permet de distinguer 25, 205 et 250.\n\nLire un nombre. Il faut distinguer le chiffre d’un rang et le nombre d’unités de ce rang. Dans 305,8, le chiffre des dixièmes est 8, mais le nombre de dixièmes est 3 058. La décomposition rend les rangs visibles : 3 708,42 = 3 000 + 700 + 8 + 4/10 + 2/100. Une fraction décimale a pour dénominateur 10, 100, 1 000, et possède une écriture décimale finie, contrairement à 1/3.\n\nAutres systèmes. Le système égyptien est surtout additif : on répète les symboles et on additionne. Le système romain combine addition et soustraction : XLVII vaut 40 + 7, tandis que XCIX vaut 90 + 9. Le système chinois associe chiffres et puissances de dix. Le système maya est positionnel en base 20, avec un tun de 360 jours dans le calendrier. À retenir : avant de calculer, identifie si le système est additif ou positionnel, puis décompose le nombre par rangs."
  },
  {
    "id": "ensembles",
    "name": "Les ensembles de nombres",
    "shortName": "Ensembles",
    "category": "variable",
    "summary": "ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ : reconnaître le plus petit ensemble d’un nombre.",
    "pitfalls": "√81 = 9 appartient à ℕ, et √4 = 2 n’est pas irrationnel : simplifie avant de classer.",
    "items": [
      {
        "title": "ℕ",
        "desc": "Entiers naturels",
        "words": "0, 1, 2, 3…",
        "example": "−3 ∉ ℕ."
      },
      {
        "title": "ℤ",
        "desc": "Entiers relatifs",
        "words": "−7, 0, 5",
        "example": "Les négatifs entiers y entrent."
      },
      {
        "title": "𝔻",
        "desc": "Décimaux, écriture finie après la virgule",
        "words": "3/4 = 0,75",
        "example": "1/3 ∉ 𝔻."
      },
      {
        "title": "ℚ et ℝ",
        "desc": "Rationnels, puis tous les réels",
        "words": "1/3 ∈ ℚ, √7 ∈ ℝ",
        "example": "√7 est irrationnel."
      }
    ],
    "cours": "Les cinq ensembles. ℕ contient les entiers naturels, à partir de 0. ℤ ajoute les entiers négatifs : −7 y appartient, mais pas à ℕ. 𝔻 contient les nombres décimaux, ceux dont l’écriture après la virgule est finie, ou qui s’écrivent comme un entier divisé par une puissance de dix. Ainsi 3/4 = 0,75 appartient à 𝔻. ℚ contient les rationnels, tous les nombres qui peuvent s’écrire comme quotient de deux entiers, le dénominateur étant non nul. ℝ contient tous les nombres réels, y compris ceux qui ne sont pas rationnels, comme √7 ou π.\n\nInclusions. Chaque ensemble est inclus dans le suivant : ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ. Dire qu’un nombre appartient à un grand ensemble est souvent vrai, mais la question attend généralement le plus petit ensemble possible. Pour −7, le plus petit est ℤ. Pour 0,75, c’est 𝔻. Pour 1/3, dont l’écriture décimale ne se termine pas, c’est ℚ. Pour √7, c’est ℝ.\n\nMéthode. Simplifie d’abord le nombre : √81 = 9, donc il appartient à ℕ ; √4 = 2, donc il n’est pas irrationnel. Teste ensuite, dans l’ordre, s’il est entier naturel, entier relatif, décimal, rationnel, puis réel. À retenir : un rationnel peut avoir une écriture décimale infinie périodique, comme 1/3 = 0,333…, mais un décimal a toujours une écriture finie."
  },
  {
    "id": "fractions",
    "name": "Fractions et opérations",
    "shortName": "Fractions",
    "category": "variable",
    "summary": "Égalité, simplification, comparaison et quatre opérations sur les fractions.",
    "pitfalls": "On n’additionne jamais les dénominateurs : 1/2 + 1/3 ne vaut pas 2/5.",
    "items": [
      {
        "title": "Égalité",
        "desc": "Multiplier numérateur et dénominateur par le même nombre non nul",
        "words": "2/4 = 1/2",
        "example": "La quantité ne change pas."
      },
      {
        "title": "Simplifier",
        "desc": "Diviser par un diviseur commun",
        "words": "18/24 = 3/4",
        "example": "Cherche le plus grand diviseur commun."
      },
      {
        "title": "Addition",
        "desc": "Réduire au même dénominateur",
        "words": "2/3 + 1/6 = 5/6",
        "example": "Puis additionner les numérateurs."
      },
      {
        "title": "Produit et quotient",
        "desc": "Multiplier en ligne ; diviser, c’est multiplier par l’inverse",
        "words": "3/4 ÷ 2 = 3/8",
        "example": "L’inverse de 2 est 1/2."
      }
    ],
    "cours": "Sens d’une fraction. Une fraction a/b, avec b non nul, représente le nombre qui, multiplié par b, donne a. Elle peut exprimer un partage, un quotient, une mesure ou un opérateur : prendre 3/4 de 60 litres revient à calculer 60 ÷ 4 × 3 = 45 litres. Un même nombre a plusieurs écritures : multiplier ou diviser le numérateur et le dénominateur par le même nombre non nul ne change pas sa valeur. Ainsi 2/4 = 1/2 et 18/24 = 3/4 après simplification par 6.\n\nOpérations. Pour additionner ou soustraire, on réduit au même dénominateur, puis on opère sur les numérateurs : 2/3 + 1/6 = 4/6 + 1/6 = 5/6. Pour multiplier, on multiplie les numérateurs entre eux et les dénominateurs entre eux, en simplifiant si possible avant de calculer : 3/4 × 8/9 = 24/36 = 2/3. Pour diviser, on multiplie par l’inverse du diviseur : 3/4 ÷ 2 = 3/4 × 1/2 = 3/8.\n\nComparer et conclure. Pour comparer, on peut passer au même dénominateur, à l’écriture décimale ou placer les nombres sur une droite graduée. Les fractions décimales relient les deux écritures : 0,7 = 7/10 et 1,23 = 123/100. À retenir : même dénominateur pour additionner, produit en ligne pour multiplier, inverse pour diviser, et toujours simplifier le résultat."
  },
  {
    "id": "racines",
    "name": "Racines carrées",
    "shortName": "Racines",
    "category": "variable",
    "summary": "Définition, carrés parfaits, simplification, produits et encadrements.",
    "pitfalls": "√(9 + 16) = 5, alors que √9 + √16 = 7 : la racine ne se distribue pas sur une addition.",
    "items": [
      {
        "title": "Définition",
        "desc": "Pour a ≥ 0, √a est le nombre positif dont le carré vaut a",
        "words": "√25 = 5",
        "example": "√49 = 7, pas ±7."
      },
      {
        "title": "Carré d’une racine",
        "desc": "(√a)² = a pour a ≥ 0",
        "words": "(√5)² = 5",
        "example": "(−3√5)² = 45."
      },
      {
        "title": "Produit",
        "desc": "√(a × b) = √a × √b pour a, b ≥ 0",
        "words": "√12 = 2√3",
        "example": "Extraire le carré parfait."
      },
      {
        "title": "Encadrement",
        "desc": "Comparer aux carrés parfaits voisins",
        "words": "6 < √37 < 7",
        "example": "Car 36 < 37 < 49."
      }
    ],
    "cours": "Définition. Pour un nombre a positif ou nul, √a est le nombre positif dont le carré vaut a. C’est la longueur du côté d’un carré d’aire a. Ainsi √25 = 5, √81 = 9 et √0 = 0. Une racine carrée n’est jamais négative : √49 = 7, même si (−7)² vaut aussi 49. Dans les réels, √(−4) n’existe pas, car un carré est toujours positif ou nul. Pour a ≥ 0, (√a)² = a ; par exemple (√5)² = 5 et (−3√5)² = 9 × 5 = 45.\n\nCalculer et simplifier. On peut additionner seulement des racines de même nombre : √5 + 7√5 = 8√5, mais √5 + √3 reste ainsi. Pour un produit, √(a × b) = √a × √b lorsque a et b sont positifs. Pour simplifier, on fait apparaître un carré parfait : √12 = √(4 × 3) = 2√3 et √45 = √(9 × 5) = 3√5. En revanche, √(9 + 16) = √25 = 5, alors que √9 + √16 = 3 + 4 = 7.\n\nEncadrer. On compare le nombre aux carrés parfaits voisins : 36 < 37 < 49, donc 6 < √37 < 7. Une valeur approchée n’est pas une égalité : √2 ≈ 1,41, mais 1,41² = 1,9881. À retenir : simplifier avant de calculer, ne jamais distribuer la racine sur une somme, et garder le résultat exact quand il est demandé."
  },
  {
    "id": "developpement",
    "name": "Développement et distributivité",
    "shortName": "Développement",
    "category": "invariable",
    "summary": "Simple et double distributivité, identités remarquables, réduction.",
    "pitfalls": "Dans (x + 4)², ne pas oublier le double produit : x² + 8x + 16.",
    "items": [
      {
        "title": "Simple distributivité",
        "desc": "k(a + b) = ka + kb",
        "words": "3(x + 5) = 3x + 15",
        "example": "Attention au signe de k."
      },
      {
        "title": "Double distributivité",
        "desc": "(a + b)(c + d) = ac + ad + bc + bd",
        "words": "(x + 2)(x + 3) = x² + 5x + 6",
        "example": "Quatre produits."
      },
      {
        "title": "Carré d’une somme",
        "desc": "(a + b)² = a² + 2ab + b²",
        "words": "(x + 4)² = x² + 8x + 16",
        "example": "Double produit indispensable."
      },
      {
        "title": "Produit conjugué",
        "desc": "(a + b)(a − b) = a² − b²",
        "words": "(x + 6)(x − 6) = x² − 36",
        "example": "Les termes en x disparaissent."
      }
    ],
    "cours": "Développer. Développer, c’est transformer un produit en somme. La simple distributivité donne k(a + b) = ka + kb. Par exemple 3(x + 5) + 2x = 3x + 15 + 2x = 5x + 15. Si le facteur est négatif, il multiplie chaque terme avec son signe : −3(x + 4) + 5x − 2 = −3x − 12 + 5x − 2 = 2x − 14. Après le développement, on réduit en regroupant les termes de même nature : les x² ensemble, les x ensemble, les constantes ensemble.\n\nDouble distributivité. Chaque terme de la première parenthèse multiplie chaque terme de la seconde : (a + b)(c + d) = ac + ad + bc + bd. Ainsi (2x − 1)(3x + 5) = 6x² + 10x − 3x − 5 = 6x² + 7x − 5. Quand un produit est soustrait, on développe d’abord dans une parenthèse, puis on change tous les signes en la supprimant.\n\nIdentités remarquables. (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b². Par exemple (3x + 4)² = 9x² + 24x + 16 et (x + 6)(x − 6) = x² − 36. À retenir : identifier a et b, écrire le double produit, traiter les signes lentement, puis réduire. Un contrôle rapide consiste à remplacer x par une valeur simple des deux côtés."
  },
  {
    "id": "factorisation",
    "name": "Factorisation",
    "shortName": "Factorisation",
    "category": "invariable",
    "summary": "Facteur commun, parenthèse commune et différence de deux carrés.",
    "pitfalls": "Factoriser, c’est transformer une somme en produit : le résultat final doit contenir un produit.",
    "items": [
      {
        "title": "Facteur commun",
        "desc": "ka + kb = k(a + b)",
        "words": "2x² − 6x = 2x(x − 3)",
        "example": "Prendre le plus grand facteur possible."
      },
      {
        "title": "Parenthèse commune",
        "desc": "La traiter comme un bloc",
        "words": "(x + 3)(x − 6) + 4x(x + 3)",
        "example": "Facteur : (x + 3)."
      },
      {
        "title": "Différence de carrés",
        "desc": "a² − b² = (a − b)(a + b)",
        "words": "25x² − 49 = (5x − 7)(5x + 7)",
        "example": "Reconnaître les deux carrés."
      },
      {
        "title": "Réduire",
        "desc": "Simplifier dans la seconde parenthèse",
        "words": "(x + 3)(5x − 6)",
        "example": "Vérifier en redéveloppant."
      }
    ],
    "cours": "Principe. Factoriser, c’est transformer une somme en produit, donc faire le chemin inverse du développement. La première question est : quel facteur est commun à tous les termes ? Dans 2x² − 6x, les deux termes contiennent 2x, donc 2x² − 6x = 2x(x − 3). Dans 4x² − 20x, le plus grand facteur commun est 4x, ce qui donne 4x(x − 5). Il faut ensuite vérifier que chaque terme a bien été divisé par le facteur choisi.\n\nParenthèse commune. Une parenthèse entière peut jouer le rôle du facteur commun. Dans (x + 3)(x − 6) + 4x(x + 3), on met (x + 3) en facteur : (x + 3)[(x − 6) + 4x] = (x + 3)(5x − 6). Attention au signe quand le second terme est soustrait : (3x − 2)² − (3x − 2)(x + 5) = (3x − 2)[(3x − 2) − (x + 5)] = (3x − 2)(2x − 7).\n\nIdentité remarquable. Une différence de deux carrés se factorise par a² − b² = (a − b)(a + b). Ainsi 25x² − 49 = (5x)² − 7² = (5x − 7)(5x + 7). De même, (x − 3)² − 36 = [(x − 3) − 6][(x − 3) + 6] = (x − 9)(x + 3). À retenir : chercher d’abord un facteur commun, puis une différence de carrés, réduire dans la parenthèse, et contrôler en redéveloppant mentalement."
  },
  {
    "id": "equations",
    "name": "Équations et inéquations du premier degré",
    "shortName": "Équations",
    "category": "invariable",
    "summary": "Isoler l’inconnue, conserver l’égalité, inverser le sens si l’on divise par un négatif.",
    "pitfalls": "Diviser une inéquation par un nombre négatif inverse le sens de l’inégalité.",
    "items": [
      {
        "title": "Équation",
        "desc": "Égalité contenant une inconnue",
        "words": "3x + 4 = 19",
        "example": "Solution : x = 5."
      },
      {
        "title": "Isoler",
        "desc": "Faire la même opération des deux côtés",
        "words": "2x + 3 = 5x − 6",
        "example": "On obtient x = 3."
      },
      {
        "title": "Inéquation",
        "desc": "Les solutions forment souvent un intervalle",
        "words": "x + 5 < 7",
        "example": "Solutions : x < 2."
      },
      {
        "title": "Signe négatif",
        "desc": "Multiplier ou diviser par un négatif inverse le sens",
        "words": "−x + 4 ≥ 2x − 1",
        "example": "Solutions : x ≤ 5/3."
      }
    ],
    "cours": "Équation du premier degré. Une équation est une égalité contenant une inconnue ; résoudre, c’est trouver toutes les valeurs qui la rendent vraie. On peut ajouter, soustraire, multiplier ou diviser les deux membres par un même nombre non nul sans changer les solutions. La méthode consiste à rassembler les termes en x d’un côté et les constantes de l’autre. Par exemple 2x + 3 = 5x − 6 donne −3x = −9, donc x = 3. On vérifie en remplaçant : 2 × 3 + 3 = 9 et 5 × 3 − 6 = 9.\n\nInéquation. Les mêmes déplacements sont possibles, mais l’ensemble des solutions est généralement un intervalle. x + 5 < 7 donne x < 2. Pour 2x + 4 < 7 − x, on obtient 3x < 3, donc x < 1. Le point délicat est la multiplication ou la division par un nombre négatif : elle inverse le sens de l’inégalité. Ainsi −x + 4 ≥ 2x − 1 donne −3x ≥ −5, puis x ≤ 5/3.\n\nMise en équation. On choisit l’inconnue, on traduit chaque information, on résout, puis on répond avec l’unité et on vérifie que la réponse est plausible. À retenir : mêmes opérations des deux côtés, attention au signe moins devant une parenthèse, inversion du sens uniquement quand on multiplie ou divise par un négatif, et contrôle final par substitution."
  },
  {
    "id": "produit_nul",
    "name": "Équation produit nul et second degré",
    "shortName": "Produit nul",
    "category": "invariable",
    "summary": "Un produit est nul si et seulement si l’un de ses facteurs est nul.",
    "pitfalls": "Ne divise pas par x dans x² − 7x = 0 : tu perdrais la solution x = 0.",
    "items": [
      {
        "title": "Propriété",
        "desc": "A × B = 0 équivaut à A = 0 ou B = 0",
        "words": "(x − 4)(−2x + 7) = 0",
        "example": "Solutions : 4 et 7/2."
      },
      {
        "title": "Factoriser d’abord",
        "desc": "Ramener à un produit égal à zéro",
        "words": "4x² − 8x = 4x(x − 2)",
        "example": "Solutions : 0 et 2."
      },
      {
        "title": "Différence de carrés",
        "desc": "9x² − 25 = (3x − 5)(3x + 5)",
        "words": "Solutions : 5/3 et −5/3",
        "example": "Penser aux deux signes."
      },
      {
        "title": "Équation en carré",
        "desc": "x² = 16 donne x = 4 ou x = −4",
        "words": "(3x + 1)² = 16",
        "example": "Deux possibilités."
      }
    ],
    "cours": "Propriété du produit nul. Un produit de facteurs est nul si et seulement si au moins l’un des facteurs est nul. Pour résoudre (x − 4)(−2x + 7) = 0, on résout donc x − 4 = 0 ou −2x + 7 = 0, ce qui donne x = 4 ou x = 7/2. Chaque facteur fournit une équation du premier degré. Il ne faut pas développer : la forme factorisée est précisément celle qui rend la résolution immédiate.\n\nRamener à zéro. Si l’équation n’est pas déjà un produit égal à zéro, on déplace tout dans un membre, puis on factorise. 4x² − 8x = 0 devient 4x(x − 2) = 0, donc x = 0 ou x = 2. Diviser par x serait une erreur, car on perdrait la solution 0. De même, x² − 7x = x(x − 7), donc les solutions sont 0 et 7. Une différence de carrés donne 9x² − 25 = (3x − 5)(3x + 5), donc x = 5/3 ou x = −5/3.\n\nCas des carrés. L’équation (3x + 1)² = 16 signifie 3x + 1 = 4 ou 3x + 1 = −4, donc x = 1 ou x = −5/3. On peut aussi écrire (3x + 1)² − 16 = 0 et factoriser. À retenir : tout ramener à zéro, factoriser, appliquer le produit nul, donner toutes les solutions, puis vérifier rapidement dans l’équation de départ."
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    "word": "chiffre / nombre de",
    "caseA": "Chiffre des dixièmes de 305,8 : 8",
    "caseB": "Nombre de dixièmes de 305,8 : 3 058"
  },
  {
    "word": "ℚ / 𝔻",
    "caseA": "1/3 ∈ ℚ, écriture décimale infinie",
    "caseB": "3/4 = 0,75 ∈ 𝔻, écriture finie"
  },
  {
    "word": "addition de fractions",
    "caseA": "2/3 + 1/6 = 5/6, même dénominateur",
    "caseB": "Jamais 2/3 + 1/6 = 3/9"
  },
  {
    "word": "racine d’une somme",
    "caseA": "√(9 + 16) = √25 = 5",
    "caseB": "√9 + √16 = 3 + 4 = 7"
  },
  {
    "word": "carré d’une somme",
    "caseA": "(x + 4)² = x² + 8x + 16",
    "caseB": "Pas x² + 16 : double produit oublié"
  },
  {
    "word": "factoriser",
    "caseA": "2x² − 6x = 2x(x − 3), un produit",
    "caseB": "Pas une somme réduite seulement"
  },
  {
    "word": "inéquation",
    "caseA": "−3x ≥ −5 donne x ≤ 5/3",
    "caseB": "Le sens s’inverse en divisant par −3"
  },
  {
    "word": "produit nul",
    "caseA": "x(x − 7) = 0 donne x = 0 ou x = 7",
    "caseB": "Diviser par x ferait perdre x = 0"
  }
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Numération",
    "subtitle": "Romain, décimal, rangs et décompositions",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Numération : romain et décimal",
        "body": "L’essentiel : en romain, on découpe par rangs ; en décimal, c’est la position qui donne la valeur.\n• Romain — découper : milliers, centaines, dizaines, unités.\n• Romain — les soustractions à connaître : IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.\n• Exemple : 47 = 40 + 7, donc 47 s’écrit XLVII.\n• Décimal — la position donne la valeur : dans 250, le 2 vaut 200 ; dans 2,5, il vaut 2.\n• Décimal — échange par 10 : 10 unités d’un rang = 1 unité du rang supérieur (10 dixièmes = 1 unité).\n• Chiffre d’un rang : un seul chiffre, entre 0 et 9. Exemple : dans 305,8, le chiffre des dixièmes est 8.\n• Nombre d’unités d’un rang : il peut être grand. Exemple : dans 305,8, le nombre de dixièmes est 3 058.\n• Décomposer pour voir les rangs : 3 708,42 = 3 000 + 700 + 8 + 4/10 + 2/100.\nÀ retenir : découper par rangs d’abord, calculer ensuite ; ne pas confondre chiffre et nombre de.",
        "tip": "Décompose d’abord, calcule ensuite."
      },
      {
        "type": "qcm",
        "natureId": "numeration",
        "prompt": "Écris 47 en chiffres romains.",
        "options": [
          "XLVII",
          "XXXXVII",
          "ILVII"
        ],
        "answer": 0,
        "hint": "47 = 40 + 7.",
        "explanationRight": "Exact : XL = 40 et VII = 7, donc XLVII.",
        "explanationWrong": "40 s’écrit XL, pas XXXX. 47 = XLVII.",
        "testTip": "40 + 7 = XL + VII."
      },
      {
        "type": "qcm",
        "natureId": "numeration",
        "prompt": "Que vaut CDXLIV ?",
        "options": [
          "444",
          "644",
          "464"
        ],
        "answer": 0,
        "hint": "CD = 400, XL = 40, IV = 4.",
        "explanationRight": "Exact : 400 + 40 + 4 = 444.",
        "explanationWrong": "CD = 400, XL = 40, IV = 4 : total 444.",
        "testTip": "Découper par rangs."
      },
      {
        "type": "clickword",
        "natureId": "numeration",
        "prompt": "Clique sur l’écriture romaine de 2 024 :",
        "tokens": [
          "MMXXIV",
          "MMXIV",
          "MCMXXIV",
          "MMXXVI"
        ],
        "correctIndex": 0,
        "hint": "2 024 = 2 000 + 20 + 4.",
        "explanationRight": "Bien vu : MM = 2 000, XX = 20, IV = 4.",
        "explanationWrong": "MMXXIV = 2 000 + 20 + 4 = 2 024.",
        "testTip": "Milliers, dizaines, unités."
      },
      {
        "type": "duel",
        "natureId": "numeration",
        "word": "49",
        "sentenceA": "XVII + XXIII",
        "sentenceB": "XL + IX",
        "prompt": "Quelle phrase donne 49 ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Calcule chaque somme.",
        "explanationRight": "Exact : XL + IX = 40 + 9 = 49. Phrase A donne 40.",
        "explanationWrong": "Phrase A vaut 17 + 23 = 40. Phrase B vaut 49.",
        "testTip": "XL = 40, IX = 9."
      },
      {
        "type": "qcm",
        "natureId": "numeration",
        "prompt": "Dans 305,8, quel est le nombre de dixièmes ?",
        "options": [
          "8",
          "305",
          "3 058"
        ],
        "answer": 2,
        "hint": "305 unités valent 3 050 dixièmes.",
        "explanationRight": "Exact : 3 050 + 8 = 3 058 dixièmes.",
        "explanationWrong": "8 est le chiffre des dixièmes. Le nombre de dixièmes est 3 058.",
        "testTip": "Chiffre ≠ nombre de."
      },
      {
        "type": "axes",
        "natureId": "numeration",
        "sentence": "3 708,42",
        "prompt": "Donne le chiffre de chaque rang.",
        "axes": [
          {
            "label": "Centaines",
            "options": [
              "7",
              "0",
              "8"
            ],
            "answer": 0
          },
          {
            "label": "Centièmes",
            "options": [
              "4",
              "2",
              "8"
            ],
            "answer": 1
          },
          {
            "label": "Dizaines",
            "options": [
              "7",
              "0",
              "3"
            ],
            "answer": 1
          }
        ],
        "hint": "Lis les rangs de gauche à droite.",
        "explanationRight": "Parfait : centaines 7, centièmes 2, dizaines 0.",
        "explanationWrong": "3 708,42 : 3 milliers, 7 centaines, 0 dizaine, 8 unités, 4 dixièmes, 2 centièmes.",
        "testTip": "Le zéro garde le rang des dizaines."
      },
      {
        "type": "ardoise",
        "natureId": "numeration",
        "title": "Exercices ardoise — Numération",
        "prompt": "Sur ton ardoise, fais les 5 demandes dans l’ordre. 1) Écris en chiffres romains : 19 ; 99 ; 2 024. 2) Écris en chiffres décimaux : XIV ; LIX ; MCMXCIX. 3) Calcule et donne le résultat en chiffres romains : XVII + XXIII ; XL + IX ; L − XIV. 4) Décompose 3 708,42 en somme par rangs (milliers, centaines, unités, dixièmes, centièmes). 5) a. Décompose 604,08 sous la forme … × 100 + … × 1 + … × 1/100. b. Dans 47 005,008, donne le chiffre des dixièmes.",
        "checklist": [
          "1) 19 = XIX ; 99 = XCIX ; 2 024 = MMXXIV.",
          "2) XIV = 14 ; LIX = 59 ; MCMXCIX = 1 999.",
          "3) XVII + XXIII = XL ; XL + IX = XLIX ; L − XIV = XXXVI.",
          "4) 3 708,42 = 3 000 + 700 + 8 + 4/10 + 2/100.",
          "5) a. 604,08 = 6 × 100 + 4 × 1 + 8 × 1/100 ; b. dans 47 005,008, le chiffre des dixièmes est 0."
        ],
        "tip": "Un rang à la fois : milliers, centaines, dizaines, unités. Vérifie ensuite ligne par ligne."
      }
    ]
  },
  {
    "id": 2,
    "title": "Ensembles de nombres",
    "subtitle": "ℕ, ℤ, 𝔻, ℚ, ℝ et plus petit ensemble",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Classer un nombre dans le plus petit ensemble",
        "body": "L’essentiel : on cherche le plus petit ensemble du nombre, en testant dans l’ordre ℕ, ℤ, 𝔻, ℚ, ℝ.\n• ℕ : les entiers naturels (0, 1, 2, 3…).\n• ℤ : les entiers relatifs, avec les négatifs (−7 ∈ ℤ, mais −7 ∉ ℕ).\n• 𝔻 : les décimaux, écriture finie après la virgule (3/4 = 0,75 ∈ 𝔻).\n• ℚ : les quotients d’entiers (1/3 ∈ ℚ, mais 1/3 ∉ 𝔻 car 0,333… ne se termine pas).\n• ℝ : tous les réels, y compris les irrationnels (√7 ∈ ℝ, mais √7 ∉ ℚ).\n• Les inclusions : ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ.\n• Étape 1 — simplifier d’abord : √81 = 9 et √4 = 2, ce sont des entiers.\n• Étape 2 — tester dans l’ordre et s’arrêter au premier ensemble qui convient.\nÀ retenir : simplifier, puis tester ℕ, ℤ, 𝔻, ℚ, ℝ dans cet ordre.",
        "tip": "Tester dans l’ordre ℕ, ℤ, 𝔻, ℚ, ℝ."
      },
      {
        "type": "qcm",
        "natureId": "ensembles",
        "prompt": "Quel est le plus petit ensemble de −7 ?",
        "options": [
          "ℕ",
          "ℤ",
          "𝔻"
        ],
        "answer": 1,
        "hint": "Entier négatif.",
        "explanationRight": "Exact : −7 est un entier relatif, donc ℤ.",
        "explanationWrong": "−7 n’est pas naturel. Le plus petit ensemble est ℤ.",
        "testTip": "Négatif entier : ℤ."
      },
      {
        "type": "qcm",
        "natureId": "ensembles",
        "prompt": "Quel est le plus petit ensemble de 3/4 ?",
        "options": [
          "ℤ",
          "𝔻",
          "ℚ"
        ],
        "answer": 1,
        "hint": "3/4 = 0,75.",
        "explanationRight": "Exact : écriture décimale finie, donc 𝔻.",
        "explanationWrong": "3/4 = 0,75, donc décimal : 𝔻, plus petit que ℚ.",
        "testTip": "Fini après la virgule : 𝔻."
      },
      {
        "type": "clickword",
        "natureId": "ensembles",
        "prompt": "Clique sur le nombre qui appartient à ℕ après simplification :",
        "tokens": [
          "√7",
          "1/3",
          "√81",
          "−7"
        ],
        "correctIndex": 2,
        "hint": "√81 est un carré parfait.",
        "explanationRight": "Bien vu : √81 = 9 ∈ ℕ.",
        "explanationWrong": "√81 = 9, entier naturel. Les autres n’y sont pas.",
        "testTip": "Simplifier avant de classer."
      },
      {
        "type": "duel",
        "natureId": "ensembles",
        "word": "√4",
        "sentenceA": "√4 est irrationnel.",
        "sentenceB": "√4 = 2, donc √4 ∈ ℕ.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Calcule √4.",
        "explanationRight": "Exact : √4 = 2, entier naturel. Phrase B.",
        "explanationWrong": "√4 = 2, donc il est rationnel et même naturel. Phrase B.",
        "testTip": "Racine d’un carré parfait."
      },
      {
        "type": "qcm",
        "natureId": "ensembles",
        "prompt": "Quelle inclusion est vraie ?",
        "options": [
          "ℚ ⊂ 𝔻",
          "𝔻 ⊂ ℚ",
          "ℝ ⊂ ℚ"
        ],
        "answer": 1,
        "hint": "Tout décimal est un quotient.",
        "explanationRight": "Exact : 𝔻 ⊂ ℚ, car un décimal s’écrit en fraction décimale.",
        "explanationWrong": "1/3 est rationnel mais non décimal, donc ℚ n’est pas inclus dans 𝔻.",
        "testTip": "ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ."
      },
      {
        "type": "axes",
        "natureId": "ensembles",
        "sentence": "0,25 ; −56 ; 0,222… ; √2",
        "prompt": "Chaque nombre appartient-il à ℚ ?",
        "axes": [
          {
            "label": "0,25",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "−56",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "0,222…",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 0
          },
          {
            "label": "√2",
            "options": [
              "Oui",
              "Non"
            ],
            "answer": 1
          }
        ],
        "hint": "Rationnel = quotient de deux entiers.",
        "explanationRight": "Parfait : seul √2 n’est pas rationnel.",
        "explanationWrong": "0,25 = 1/4, −56 = −56/1, 0,222… = 2/9 ; √2 est irrationnel.",
        "testTip": "Périodique = rationnel."
      },
      {
        "type": "ardoise",
        "natureId": "ensembles",
        "title": "Exercices ardoise — Ensembles",
        "prompt": "Donne le plus petit ensemble de chaque nombre, avec une courte justification. 1) −7. 2) 3/4. 3) 1/3. 4) √81, puis √7. 5) Vrai ou faux, en justifiant : a. √4 est irrationnel ; b. −3 ∈ ℕ ; c. ℚ ⊂ 𝔻 ; d. ℤ ⊂ ℝ.",
        "checklist": [
          "1) −7 ∈ ℤ : entier négatif.",
          "2) 3/4 = 0,75 ∈ 𝔻 : écriture décimale finie.",
          "3) 1/3 ∈ ℚ : quotient d’entiers, mais écriture décimale infinie, donc pas dans 𝔻.",
          "4) √81 = 9 ∈ ℕ ; √7 ∈ ℝ, irrationnel.",
          "5) a. √4 irrationnel : faux, car √4 = 2 ; b. −3 ∈ ℕ : faux ; c. ℚ ⊂ 𝔻 : faux ; d. ℤ ⊂ ℝ : vrai."
        ],
        "tip": "Simplifie d’abord (√81, √4), puis teste ℕ, ℤ, 𝔻, ℚ, ℝ dans cet ordre."
      }
    ]
  },
  {
    "id": 3,
    "title": "Fractions",
    "subtitle": "Égalité, simplification et opérations",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Fractions : les quatre opérations",
        "body": "L’essentiel : même dénominateur pour additionner, produit en ligne pour multiplier, inverse pour diviser.\n• Égalité : multiplier ou diviser le numérateur et le dénominateur par le même nombre non nul ne change pas la fraction. Exemple : 18/24 = 3/4 (on divise par 6).\n• Addition et soustraction : d’abord le même dénominateur, ensuite on additionne les numérateurs.\n• Exemple pas à pas : 2/3 + 1/6 = 4/6 + 1/6 = 5/6.\n• Multiplication : numérateurs entre eux, dénominateurs entre eux. Exemple : 3/4 × 8/9 = 24/36 = 2/3.\n• Division : multiplier par l’inverse du diviseur. Exemple : 3/4 ÷ 2 = 3/4 × 1/2 = 3/8.\n• Prendre a/b d’une quantité Q : (Q ÷ b) × a. Exemple : 3/4 de 60 = (60 ÷ 4) × 3 = 45.\n• À la fin : toujours simplifier le résultat.\nÀ retenir : on n’additionne jamais les dénominateurs.",
        "tip": "Même dénominateur pour additionner, inverse pour diviser."
      },
      {
        "type": "qcm",
        "natureId": "fractions",
        "prompt": "Simplifie 18/24.",
        "options": [
          "3/4",
          "6/8",
          "9/12"
        ],
        "answer": 0,
        "hint": "Divise par le plus grand diviseur commun, 6.",
        "explanationRight": "Exact : 18/24 = 3/4, fraction irréductible.",
        "explanationWrong": "Diviser par 6 donne directement 3/4.",
        "testTip": "Chercher le PGCD."
      },
      {
        "type": "qcm",
        "natureId": "fractions",
        "prompt": "Calcule 2/3 + 1/6.",
        "options": [
          "3/9",
          "5/6",
          "1/2"
        ],
        "answer": 1,
        "hint": "2/3 = 4/6.",
        "explanationRight": "Exact : 4/6 + 1/6 = 5/6.",
        "explanationWrong": "On n’additionne pas les dénominateurs : 2/3 = 4/6, total 5/6.",
        "testTip": "Même dénominateur d’abord."
      },
      {
        "type": "clickword",
        "natureId": "fractions",
        "prompt": "Clique sur la fraction égale à 0,7 :",
        "tokens": [
          "7/100",
          "70/10",
          "7/10",
          "1/7"
        ],
        "correctIndex": 2,
        "hint": "7 dixièmes.",
        "explanationRight": "Bien vu : 0,7 = 7/10.",
        "explanationWrong": "0,7 se lit 7 dixièmes, donc 7/10.",
        "testTip": "Dixième : dénominateur 10."
      },
      {
        "type": "duel",
        "natureId": "fractions",
        "word": "3/4 de 60",
        "sentenceA": "3/4 de 60 vaut 45.",
        "sentenceB": "3/4 de 60 vaut 80.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "60 ÷ 4 × 3.",
        "explanationRight": "Exact : 60 ÷ 4 = 15, puis 15 × 3 = 45. Phrase A.",
        "explanationWrong": "Prendre 3/4 de 60 donne 45, pas 80. Phrase A.",
        "testTip": "Diviser par le dénominateur, multiplier par le numérateur."
      },
      {
        "type": "qcm",
        "natureId": "fractions",
        "prompt": "Calcule 3/4 × 8/9.",
        "options": [
          "11/13",
          "2/3",
          "24/13"
        ],
        "answer": 1,
        "hint": "Simplifie 3 avec 9 et 8 avec 4.",
        "explanationRight": "Exact : 24/36 = 2/3.",
        "explanationWrong": "Produit en ligne : 3 × 8 / (4 × 9) = 24/36 = 2/3.",
        "testTip": "Simplifier avant de multiplier."
      },
      {
        "type": "axes",
        "natureId": "fractions",
        "sentence": "1/3 + 5/12 + 1/6",
        "prompt": "Classe chaque fraction en douzièmes.",
        "axes": [
          {
            "label": "1/3",
            "options": [
              "4/12",
              "3/12"
            ],
            "answer": 0
          },
          {
            "label": "1/6",
            "options": [
              "1/12",
              "2/12"
            ],
            "answer": 1
          },
          {
            "label": "Somme",
            "options": [
              "7/12",
              "11/12"
            ],
            "answer": 1
          }
        ],
        "hint": "Dénominateur commun 12.",
        "explanationRight": "Parfait : 4/12 + 5/12 + 2/12 = 11/12.",
        "explanationWrong": "1/3 = 4/12 et 1/6 = 2/12, donc somme 11/12.",
        "testTip": "Tout en douzièmes."
      },
      {
        "type": "ardoise",
        "natureId": "fractions",
        "title": "Exercices ardoise — Fractions",
        "prompt": "Calcule, puis simplifie chaque résultat. 1) Écris en fraction : 0,7 ; 1,23 ; 0,98. 2) Calcule : 2/3 + 1/6 ; 5/6 − 1/3. 3) Calcule : 3/4 × 8/9 ; 7 × 4/11. 4) Calcule 3/4 ÷ 2, puis écris 5/2 en écriture décimale. 5) a. Calcule 3/4 de 60. b. Calcule 1/3 + 5/12 + 1/6, puis dis ce qu’il manque pour faire 1.",
        "checklist": [
          "1) 0,7 = 7/10 ; 1,23 = 123/100 ; 0,98 = 98/100 = 49/50.",
          "2) 2/3 + 1/6 = 4/6 + 1/6 = 5/6 ; 5/6 − 1/3 = 5/6 − 2/6 = 1/2.",
          "3) 3/4 × 8/9 = 24/36 = 2/3 ; 7 × 4/11 = 28/11.",
          "4) 3/4 ÷ 2 = 3/4 × 1/2 = 3/8 ; 5/2 = 2,5.",
          "5) a. 3/4 de 60 = 45 ; b. 1/3 + 5/12 + 1/6 = 11/12, il manque 1/12 pour faire 1."
        ],
        "tip": "Même dénominateur pour additionner ou soustraire ; inverse pour diviser ; simplifie à la fin."
      }
    ]
  },
  {
    "id": 4,
    "title": "Racines carrées",
    "subtitle": "Définition, simplification, produits, encadrements",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Racines carrées : calculer et simplifier",
        "body": "L’essentiel : √a est le nombre positif dont le carré vaut a ; on simplifie avant de calculer.\n• Définition : pour a ≥ 0, √a ≥ 0 et (√a)² = a. Exemple : √49 = 7 (pas −7).\n• Carré d’un produit : (−3√5)² = 9 × 5 = 45.\n• Sommes : on additionne seulement les racines du même nombre. Exemple : √5 + 7√5 = 8√5 ; √5 + √3 reste ainsi.\n• Produits : √a × √b = √(a × b). Exemple : √3 × √12 = √36 = 6.\n• Simplifier : faire apparaître un carré parfait. Exemple pas à pas : √12 = √(4 × 3) = √4 × √3 = 2√3.\n• Encadrer : comparer aux carrés parfaits voisins. Exemple : 36 < 37 < 49, donc 6 < √37 < 7.\n• Piège : la racine ne se distribue pas sur une somme : √(9 + 16) = 5, mais √9 + √16 = 7.\nÀ retenir : extraire le carré parfait, garder le résultat exact, ne jamais distribuer √ sur une addition.",
        "tip": "Extraire le carré parfait."
      },
      {
        "type": "qcm",
        "natureId": "racines",
        "prompt": "Calcule (−3√5)².",
        "options": [
          "−45",
          "45",
          "15"
        ],
        "answer": 1,
        "hint": "(−3)² × (√5)².",
        "explanationRight": "Exact : 9 × 5 = 45.",
        "explanationWrong": "Le carré supprime le signe : (−3)² × 5 = 45.",
        "testTip": "Coefficient aussi au carré."
      },
      {
        "type": "qcm",
        "natureId": "racines",
        "prompt": "Simplifie √45.",
        "options": [
          "3√5",
          "5√3",
          "√15"
        ],
        "answer": 0,
        "hint": "45 = 9 × 5.",
        "explanationRight": "Exact : √45 = √(9 × 5) = 3√5.",
        "explanationWrong": "Le carré parfait dans 45 est 9, donc 3√5.",
        "testTip": "Chercher 4, 9, 16, 25…"
      },
      {
        "type": "clickword",
        "natureId": "racines",
        "prompt": "Clique sur le calcul qui vaut 5 :",
        "tokens": [
          "√9 + √16",
          "√(9 + 16)",
          "√25 + √25",
          "√5 + √5"
        ],
        "correctIndex": 1,
        "hint": "Additionne d’abord sous la racine.",
        "explanationRight": "Bien vu : √(9 + 16) = √25 = 5.",
        "explanationWrong": "√9 + √16 = 7. C’est √(9 + 16) qui vaut 5.",
        "testTip": "Racine d’une somme ≠ somme des racines."
      },
      {
        "type": "duel",
        "natureId": "racines",
        "word": "√49",
        "sentenceA": "√49 = ±7.",
        "sentenceB": "√49 = 7.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Une racine carrée est positive ou nulle.",
        "explanationRight": "Exact : √49 = 7. Phrase B.",
        "explanationWrong": "(−7)² = 49 aussi, mais √49 désigne le nombre positif 7. Phrase B.",
        "testTip": "√a ≥ 0."
      },
      {
        "type": "qcm",
        "natureId": "racines",
        "prompt": "Calcule √3 × √12.",
        "options": [
          "√15",
          "6",
          "3√4"
        ],
        "answer": 1,
        "hint": "Regroupe sous une racine.",
        "explanationRight": "Exact : √(3 × 12) = √36 = 6.",
        "explanationWrong": "Produit des racines : √36 = 6.",
        "testTip": "√a × √b = √(a × b)."
      },
      {
        "type": "axes",
        "natureId": "racines",
        "sentence": "√37 et √14",
        "prompt": "Encadre chaque racine entre deux entiers consécutifs.",
        "axes": [
          {
            "label": "√37",
            "options": [
              "6 et 7",
              "5 et 6"
            ],
            "answer": 0
          },
          {
            "label": "√14",
            "options": [
              "2 et 3",
              "3 et 4"
            ],
            "answer": 1
          },
          {
            "label": "√2 ≈ 1,41",
            "options": [
              "Valeur exacte",
              "Valeur approchée"
            ],
            "answer": 1
          }
        ],
        "hint": "Compare aux carrés parfaits.",
        "explanationRight": "Parfait : 36 < 37 < 49 et 9 < 14 < 16.",
        "explanationWrong": "6 < √37 < 7 ; 3 < √14 < 4 ; 1,41 est approché.",
        "testTip": "Carrés parfaits voisins."
      },
      {
        "type": "ardoise",
        "natureId": "racines",
        "title": "Exercices ardoise — Racines carrées",
        "prompt": "Calcule sous forme exacte la plus simple. 1) (√5)² ; (3√2)² ; (−2√3)² ; −2(√11)². 2) √5 + 7√5 ; puis √7 − 7√5 + 5√7 − 7√5. 3) √5 × √3 ; √12 × √3 ; 2√5 × 4√3. 4) Simplifie : √12 ; √45 ; √27 ; 5√75. 5) a. Compare √(16 + 9) et √16 + √9. b. Encadre √37 entre deux entiers consécutifs, en justifiant avec les carrés.",
        "checklist": [
          "1) (√5)² = 5 ; (3√2)² = 18 ; (−2√3)² = 12 ; −2(√11)² = −22.",
          "2) √5 + 7√5 = 8√5 ; √7 − 7√5 + 5√7 − 7√5 = 6√7 − 14√5.",
          "3) √5 × √3 = √15 ; √12 × √3 = √36 = 6 ; 2√5 × 4√3 = 8√15.",
          "4) √12 = 2√3 ; √45 = 3√5 ; √27 = 3√3 ; 5√75 = 25√3.",
          "5) a. √(16 + 9) = 5 mais √16 + √9 = 7 ; b. 6 < √37 < 7 car 36 < 37 < 49."
        ],
        "tip": "Regroupe les mêmes racines, extrais les carrés parfaits, et garde le résultat exact."
      }
    ]
  },
  {
    "id": 5,
    "title": "Développement",
    "subtitle": "Distributivité et identités remarquables",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Développer : distributivité et identités remarquables",
        "body": "L’essentiel : développer, c’est transformer un produit en somme, puis réduire.\n• Distributivité simple : k(a + b) = ka + kb. Exemple : 3(x + 5) = 3x + 15.\n• Double distributivité : (a + b)(c + d) = ac + ad + bc + bd (chaque terme fois chaque terme).\n• Exemple pas à pas : (x + 2)(3x − 1) = 3x² − x + 6x − 2 = 3x² + 5x − 2.\n• Carré d’une somme : (a + b)² = a² + 2ab + b². Le terme 2ab est le double produit.\n• Exemple : (x + 3)² = x² + 6x + 9 (double produit : 2 × x × 3 = 6x).\n• Carré d’une différence : (a − b)² = a² − 2ab + b².\n• Produit conjugué : (a + b)(a − b) = a² − b².\n• Après le développement : réduire par degrés (les x², puis les x, puis les constantes) et surveiller les signes.\nÀ retenir : dans un carré, ne pas oublier le double produit ; (x + 3)² ne vaut pas x² + 9.",
        "tip": "Double produit dans un carré."
      },
      {
        "type": "qcm",
        "natureId": "developpement",
        "prompt": "Développe et réduis 3(x + 5) + 2x.",
        "options": [
          "5x + 15",
          "5x + 5",
          "3x + 15"
        ],
        "answer": 0,
        "hint": "3x + 15 + 2x.",
        "explanationRight": "Exact : 3x + 15 + 2x = 5x + 15.",
        "explanationWrong": "Distribuer 3, puis regrouper 3x et 2x : 5x + 15.",
        "testTip": "Distribuer puis réduire."
      },
      {
        "type": "qcm",
        "natureId": "developpement",
        "prompt": "Développe et réduis −3(x + 4) + 5x − 2.",
        "options": [
          "2x − 14",
          "8x − 14",
          "2x + 10"
        ],
        "answer": 0,
        "hint": "−3 multiplie x et 4.",
        "explanationRight": "Exact : −3x − 12 + 5x − 2 = 2x − 14.",
        "explanationWrong": "−3(x + 4) = −3x − 12, donc total 2x − 14.",
        "testTip": "Facteur négatif : tous les signes."
      },
      {
        "type": "clickword",
        "natureId": "developpement",
        "prompt": "Clique sur le développement de (x + 4)² :",
        "tokens": [
          "x² + 16",
          "x² + 8x + 16",
          "x² + 4x + 16",
          "2x + 8"
        ],
        "correctIndex": 1,
        "hint": "Double produit 2 × x × 4.",
        "explanationRight": "Bien vu : x² + 8x + 16.",
        "explanationWrong": "Il faut le double produit 8x : x² + 8x + 16.",
        "testTip": "(a + b)² = a² + 2ab + b²."
      },
      {
        "type": "duel",
        "natureId": "developpement",
        "word": "(x + 6)(x − 6)",
        "sentenceA": "(x + 6)(x − 6) = x² − 36.",
        "sentenceB": "(x + 6)(x − 6) = x² − 12x − 36.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Produit conjugué.",
        "explanationRight": "Exact : a² − b² = x² − 36. Phrase A.",
        "explanationWrong": "Les termes en x se compensent : x² − 36. Phrase A.",
        "testTip": "(a + b)(a − b) = a² − b²."
      },
      {
        "type": "qcm",
        "natureId": "developpement",
        "prompt": "Développe et réduis (2x − 1)(3x + 5).",
        "options": [
          "6x² + 7x − 5",
          "6x² − 5",
          "6x² + 13x − 5"
        ],
        "answer": 0,
        "hint": "Quatre produits : 6x², 10x, −3x, −5.",
        "explanationRight": "Exact : 6x² + 7x − 5.",
        "explanationWrong": "6x² + 10x − 3x − 5 = 6x² + 7x − 5.",
        "testTip": "Double distributivité complète."
      },
      {
        "type": "axes",
        "natureId": "developpement",
        "sentence": "(3x + 4)² et (x − 5)²",
        "prompt": "Identifie chaque identité et son double produit.",
        "axes": [
          {
            "label": "(3x + 4)² : double produit",
            "options": [
              "24x",
              "12x"
            ],
            "answer": 0
          },
          {
            "label": "(x − 5)² : double produit",
            "options": [
              "10x",
              "−10x"
            ],
            "answer": 1
          },
          {
            "label": "(3x + 4)² développé",
            "options": [
              "9x² + 16",
              "9x² + 24x + 16"
            ],
            "answer": 1
          }
        ],
        "hint": "2ab, avec le signe de b.",
        "explanationRight": "Parfait : 2 × 3x × 4 = 24x et 2 × x × (−5) = −10x.",
        "explanationWrong": "Double produits : 24x pour le premier, −10x pour le second.",
        "testTip": "Identifier a et b."
      },
      {
        "type": "ardoise",
        "natureId": "developpement",
        "title": "Exercices ardoise — Développement",
        "prompt": "Développe et réduis chaque expression. 1) 3(x + 5) + 2x ; 4(2x + 3) − x. 2) 5(x − 2) + 3x + 4 ; 2(3x + 7) − 4x + 1. 3) 4(2x − 5) − 3(x + 2) ; −2(3x − 4) + 5(x − 1). 4) (x + 4)² ; (x − 5)² ; (x + 6)(x − 6). 5) (2x − 1)(3x + 5) ; (3x + 4)².",
        "checklist": [
          "1) 3(x + 5) + 2x = 5x + 15 ; 4(2x + 3) − x = 7x + 12.",
          "2) 5(x − 2) + 3x + 4 = 8x − 6 ; 2(3x + 7) − 4x + 1 = 2x + 15.",
          "3) 4(2x − 5) − 3(x + 2) = 5x − 26 ; −2(3x − 4) + 5(x − 1) = −x + 3.",
          "4) (x + 4)² = x² + 8x + 16 ; (x − 5)² = x² − 10x + 25 ; (x + 6)(x − 6) = x² − 36.",
          "5) (2x − 1)(3x + 5) = 6x² + 7x − 5 ; (3x + 4)² = 9x² + 24x + 16."
        ],
        "tip": "Écris les produits intermédiaires, réduis par degrés, et n’oublie pas le double produit dans les carrés."
      }
    ]
  },
  {
    "id": 6,
    "title": "Factorisation",
    "subtitle": "Facteur commun, parenthèse commune, différence de carrés",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Factoriser : retrouver un produit",
        "body": "L’essentiel : factoriser, c’est l’inverse de développer : on transforme une somme en produit.\n• Étape 1 — chercher ce qui est commun à tous les termes : un nombre, un x, ou une parenthèse entière.\n• Étape 2 — mettre ce facteur commun devant : ka + kb = k(a + b).\n• Exemple pas à pas : dans 4x² − 8x, le facteur commun est 4x, donc 4x² − 8x = 4x(x − 2).\n• Parenthèse commune : la traiter comme un bloc. Exemple : (x + 2)(x − 5) + 3x(x + 2) = (x + 2)[(x − 5) + 3x] = (x + 2)(4x − 5).\n• Différence de deux carrés : a² − b² = (a − b)(a + b). Exemple : x² − 49 = (x − 7)(x + 7).\n• Étape 3 — réduire dans la seconde parenthèse.\n• Étape 4 — vérifier en redéveloppant : on doit retrouver l’expression de départ.\nÀ retenir : le résultat final est un produit, pas une somme.",
        "tip": "Le résultat final est un produit."
      },
      {
        "type": "qcm",
        "natureId": "factorisation",
        "prompt": "Factorise 2x² − 6x.",
        "options": [
          "2x(x − 3)",
          "2(x² − 3x)",
          "x(2x − 6)"
        ],
        "answer": 0,
        "hint": "Plus grand facteur commun : 2x.",
        "explanationRight": "Exact : 2x² − 6x = 2x(x − 3).",
        "explanationWrong": "Le plus grand facteur commun est 2x, donc 2x(x − 3).",
        "testTip": "Prendre le plus grand facteur."
      },
      {
        "type": "qcm",
        "natureId": "factorisation",
        "prompt": "Factorise 4x² − 20x.",
        "options": [
          "4x(x − 5)",
          "4(x² − 5x)",
          "x(4x − 20)"
        ],
        "answer": 0,
        "hint": "Facteur commun 4x.",
        "explanationRight": "Exact : 4x(x − 5).",
        "explanationWrong": "4x² et 20x partagent 4x : 4x(x − 5).",
        "testTip": "Diviser chaque terme par le facteur."
      },
      {
        "type": "clickword",
        "natureId": "factorisation",
        "prompt": "Clique sur le facteur commun de (x + 3)(x − 6) + 4x(x + 3) :",
        "tokens": [
          "x − 6",
          "4x",
          "x + 3",
          "x"
        ],
        "correctIndex": 2,
        "hint": "Parenthèse présente dans les deux termes.",
        "explanationRight": "Bien vu : le facteur commun est (x + 3).",
        "explanationWrong": "La parenthèse (x + 3) apparaît dans les deux termes.",
        "testTip": "Parenthèse commune = bloc."
      },
      {
        "type": "duel",
        "natureId": "factorisation",
        "word": "25x² − 49",
        "sentenceA": "25x² − 49 = (5x − 7)(5x + 7).",
        "sentenceB": "25x² − 49 = (5x − 7)².",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Différence de deux carrés.",
        "explanationRight": "Exact : (5x)² − 7² = (5x − 7)(5x + 7). Phrase A.",
        "explanationWrong": "a² − b² = (a − b)(a + b), pas un carré. Phrase A.",
        "testTip": "Reconnaître a² − b²."
      },
      {
        "type": "qcm",
        "natureId": "factorisation",
        "prompt": "Factorise (x + 3)(x − 6) + 4x(x + 3).",
        "options": [
          "(x + 3)(5x − 6)",
          "(x + 3)(4x − 6)",
          "(x − 6)(5x + 3)"
        ],
        "answer": 0,
        "hint": "(x + 3)[(x − 6) + 4x].",
        "explanationRight": "Exact : (x + 3)(5x − 6).",
        "explanationWrong": "Mettre (x + 3) en facteur, puis réduire : (x + 3)(5x − 6).",
        "testTip": "Facteur, puis réduction."
      },
      {
        "type": "axes",
        "natureId": "factorisation",
        "sentence": "3x² + 6x ; (3x − 2)² − (3x − 2)(x + 5)",
        "prompt": "Choisis le bon facteur et le bon résultat.",
        "axes": [
          {
            "label": "3x² + 6x : facteur",
            "options": [
              "3x",
              "x"
            ],
            "answer": 0
          },
          {
            "label": "Seconde expression : facteur",
            "options": [
              "3x − 2",
              "x + 5"
            ],
            "answer": 0
          },
          {
            "label": "Seconde expression factorisée",
            "options": [
              "(3x − 2)(2x − 7)",
              "(3x − 2)(4x + 3)"
            ],
            "answer": 0
          }
        ],
        "hint": "Attention au signe moins entre les termes.",
        "explanationRight": "Parfait : 3x(x + 2) et (3x − 2)(2x − 7).",
        "explanationWrong": "Facteurs 3x et (3x − 2) ; seconde parenthèse : (3x − 2) − (x + 5) = 2x − 7.",
        "testTip": "Soustraction : changer les signes."
      },
      {
        "type": "ardoise",
        "natureId": "factorisation",
        "title": "Exercices ardoise — Factorisation",
        "prompt": "Factorise et réduis chaque expression ; le résultat doit être un produit. 1) 2x² − 6x ; 3x² + 6x ; 5x² + 15x. 2) (x + 3)(x − 6) + 4x(x + 3). 3) (x − 1)² + (x − 1)(3x + 7). 4) (3x − 2)² − (3x − 2)(x + 5). 5) 25x² − 49 ; (x − 3)² − 36.",
        "checklist": [
          "1) 2x² − 6x = 2x(x − 3) ; 3x² + 6x = 3x(x + 2) ; 5x² + 15x = 5x(x + 3).",
          "2) (x + 3)(x − 6) + 4x(x + 3) = (x + 3)(5x − 6).",
          "3) (x − 1)² + (x − 1)(3x + 7) = (x − 1)(4x + 6).",
          "4) (3x − 2)² − (3x − 2)(x + 5) = (3x − 2)(2x − 7).",
          "5) 25x² − 49 = (5x − 7)(5x + 7) ; (x − 3)² − 36 = (x − 9)(x + 3)."
        ],
        "tip": "Cherche d’abord le facteur commun ou la différence de deux carrés, puis réduis la seconde parenthèse."
      }
    ]
  },
  {
    "id": 7,
    "title": "Équations et inéquations",
    "subtitle": "Premier degré, intervalles et signe négatif",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Équations et inéquations du premier degré",
        "body": "L’essentiel : isoler x en faisant la même opération des deux côtés.\n• Étape 1 — regrouper les x d’un côté, les constantes de l’autre.\n• Étape 2 — réduire chaque côté.\n• Étape 3 — diviser par le coefficient de x.\n• Exemple pas à pas : 2x + 6 = 14, donc 2x = 8, donc x = 4.\n• Inéquation : même méthode, mais la réponse est un ensemble : x < a, x ≤ a, x > a ou x ≥ a.\n• Piège : multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité.\n• Exemple : −2x < 6 donne x > −3 (on divise par −2, le < devient >).\n• Étape 4 — vérifier en remplaçant x par la valeur trouvée (substitution).\nÀ retenir : même opération des deux côtés ; inversion du sens seulement avec un négatif.",
        "tip": "Inversion seulement avec un négatif."
      },
      {
        "type": "qcm",
        "natureId": "equations",
        "prompt": "Résous 3x + 4 = 19.",
        "options": [
          "x = 5",
          "x = 15",
          "x = 23/3"
        ],
        "answer": 0,
        "hint": "3x = 15.",
        "explanationRight": "Exact : 3x = 15, donc x = 5.",
        "explanationWrong": "Soustraire 4 : 3x = 15, donc x = 5.",
        "testTip": "Isoler x pas à pas."
      },
      {
        "type": "qcm",
        "natureId": "equations",
        "prompt": "Résous 2x + 3 = 5x − 6.",
        "options": [
          "x = −3",
          "x = 3",
          "x = 1"
        ],
        "answer": 1,
        "hint": "Regroupe les x à gauche.",
        "explanationRight": "Exact : −3x = −9, donc x = 3.",
        "explanationWrong": "2x − 5x = −6 − 3, soit −3x = −9, donc x = 3.",
        "testTip": "Mêmes opérations des deux côtés."
      },
      {
        "type": "clickword",
        "natureId": "equations",
        "prompt": "Clique sur la solution de x + 4 = 8 − x :",
        "tokens": [
          "x = 2",
          "x = 4",
          "x = 6",
          "x = 12"
        ],
        "correctIndex": 0,
        "hint": "2x = 4.",
        "explanationRight": "Bien vu : 2x = 4, donc x = 2.",
        "explanationWrong": "x + x = 8 − 4, soit 2x = 4, donc x = 2.",
        "testTip": "Regrouper les x."
      },
      {
        "type": "duel",
        "natureId": "equations",
        "word": "x + 5 < 7",
        "sentenceA": "Les solutions sont x < 2.",
        "sentenceB": "Les solutions sont x > 2.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Soustraire 5 des deux côtés.",
        "explanationRight": "Exact : x < 2. Phrase A.",
        "explanationWrong": "x + 5 < 7 donne x < 2, sans inversion. Phrase A.",
        "testTip": "Pas d’inversion sans négatif."
      },
      {
        "type": "qcm",
        "natureId": "equations",
        "prompt": "Résous −x + 4 ≥ 2x − 1.",
        "options": [
          "x ≥ 5/3",
          "x ≤ 5/3",
          "x ≤ −5/3"
        ],
        "answer": 1,
        "hint": "−3x ≥ −5, puis diviser par −3.",
        "explanationRight": "Exact : x ≤ 5/3, sens inversé.",
        "explanationWrong": "−3x ≥ −5, division par −3 : x ≤ 5/3.",
        "testTip": "Diviser par un négatif inverse."
      },
      {
        "type": "axes",
        "natureId": "equations",
        "sentence": "2x + 4 < 7 − x ; 5 ≤ 3x − 7",
        "prompt": "Donne l’ensemble des solutions.",
        "axes": [
          {
            "label": "2x + 4 < 7 − x",
            "options": [
              "x < 1",
              "x > 1"
            ],
            "answer": 0
          },
          {
            "label": "5 ≤ 3x − 7",
            "options": [
              "x ≤ 4",
              "x ≥ 4"
            ],
            "answer": 1
          },
          {
            "label": "Test x = 0 dans la première",
            "options": [
              "Faux",
              "Vrai"
            ],
            "answer": 1
          }
        ],
        "hint": "Isole x dans chaque cas.",
        "explanationRight": "Parfait : x < 1, x ≥ 4, et 0 vérifie la première.",
        "explanationWrong": "Première : 3x < 3 donc x < 1. Seconde : 12 ≤ 3x donc x ≥ 4.",
        "testTip": "Vérifier avec une valeur simple."
      },
      {
        "type": "ardoise",
        "natureId": "equations",
        "title": "Exercices ardoise — Équations et inéquations",
        "prompt": "Résous chaque équation ou inéquation. 1) x + 4 = 8 − x. 2) 5 + 4x = 3x − 7 ; −x + 4 = 3x − 6. 3) 2x + 3 = 5x − 6. 4) x + 5 < 7 ; 2x + 4 < 7 − x. 5) −x + 4 ≥ 2x − 1 ; 5 ≤ 3x − 7.",
        "checklist": [
          "1) x + 4 = 8 − x donne 2x = 4, donc x = 2.",
          "2) 5 + 4x = 3x − 7 donne x = −12 ; −x + 4 = 3x − 6 donne x = 5/2.",
          "3) 2x + 3 = 5x − 6 donne −3x = −9, donc x = 3.",
          "4) x + 5 < 7 donne x < 2 ; 2x + 4 < 7 − x donne x < 1.",
          "5) −x + 4 ≥ 2x − 1 donne −3x ≥ −5, donc x ≤ 5/3 ; 5 ≤ 3x − 7 donne x ≥ 4."
        ],
        "tip": "Regroupe les x d’un côté ; si tu divises par un négatif, inverse le sens de l’inégalité."
      }
    ]
  },
  {
    "id": 8,
    "title": "Équation produit nul",
    "subtitle": "Factoriser, produit nul et bilan du parcours",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Équation produit nul : toutes les solutions",
        "body": "L’essentiel : un produit est nul exactement quand l’un de ses facteurs est nul.\n• La règle : A × B = 0 équivaut à A = 0 ou B = 0.\n• Étape 1 — tout ramener à zéro (un membre égal à 0).\n• Étape 2 — factoriser : facteur commun ou différence de carrés, a² − b² = (a − b)(a + b).\n• Étape 3 — écrire une équation par facteur et résoudre chacune.\n• Exemple pas à pas : (x − 2)(x + 5) = 0 donne x − 2 = 0 ou x + 5 = 0, donc x = 2 ou x = −5.\n• Cas d’un carré : (x + 1)² = 9 donne x + 1 = 3 ou x + 1 = −3, donc x = 2 ou x = −4.\n• Piège : ne jamais diviser par x, on perdrait la solution x = 0.\n• Étape 4 — donner toutes les solutions et vérifier par substitution.\nÀ retenir : zéro d’un côté, un produit de l’autre, puis chaque facteur égal à zéro.",
        "tip": "Produit nul : chaque facteur peut être nul."
      },
      {
        "type": "qcm",
        "natureId": "produit_nul",
        "prompt": "Résous (x − 4)(−2x + 7) = 0.",
        "options": [
          "x = 4 ou x = 7/2",
          "x = −4 ou x = −7/2",
          "x = 4 seulement"
        ],
        "answer": 0,
        "hint": "Chaque facteur égal à zéro.",
        "explanationRight": "Exact : x = 4 ou −2x = −7, donc x = 7/2.",
        "explanationWrong": "x − 4 = 0 donne 4 ; −2x + 7 = 0 donne 7/2.",
        "testTip": "Deux facteurs, deux cas."
      },
      {
        "type": "qcm",
        "natureId": "produit_nul",
        "prompt": "Résous 4x² − 8x = 0.",
        "options": [
          "x = 2 seulement",
          "x = 0 ou x = 2",
          "x = 0 ou x = −2"
        ],
        "answer": 1,
        "hint": "Factorise par 4x.",
        "explanationRight": "Exact : 4x(x − 2) = 0, donc x = 0 ou x = 2.",
        "explanationWrong": "Factoriser : 4x(x − 2) = 0, solutions 0 et 2.",
        "testTip": "Ne pas diviser par x."
      },
      {
        "type": "clickword",
        "natureId": "produit_nul",
        "prompt": "Clique sur les solutions de 3x(x − 4) = 0 :",
        "tokens": [
          "x = 3 ou x = 4",
          "x = 0 ou x = 4",
          "x = 0 ou x = −4",
          "x = 4 seulement"
        ],
        "correctIndex": 1,
        "hint": "3x = 0 ou x − 4 = 0.",
        "explanationRight": "Bien vu : x = 0 ou x = 4.",
        "explanationWrong": "Chaque facteur nul : 3x = 0 donne 0, x − 4 = 0 donne 4.",
        "testTip": "Produit nul, deux cas."
      },
      {
        "type": "duel",
        "natureId": "produit_nul",
        "word": "x² − 7x = 0",
        "sentenceA": "x² − 7x = 0 donne x = 7 seulement.",
        "sentenceB": "x² − 7x = 0 donne x = 0 ou x = 7.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Factorise par x.",
        "explanationRight": "Exact : x(x − 7) = 0, donc 0 ou 7. Phrase B.",
        "explanationWrong": "Diviser par x perdrait 0. Solutions : 0 et 7. Phrase B.",
        "testTip": "Factoriser, pas diviser."
      },
      {
        "type": "qcm",
        "natureId": "produit_nul",
        "prompt": "Résous 9x² − 25 = 0.",
        "options": [
          "x = 5/3 seulement",
          "x = 5/3 ou x = −5/3",
          "x = 25/9 ou x = −25/9"
        ],
        "answer": 1,
        "hint": "Différence de deux carrés.",
        "explanationRight": "Exact : (3x − 5)(3x + 5) = 0, donc x = 5/3 ou −5/3.",
        "explanationWrong": "(3x)² − 5² = 0 donne deux solutions opposées, 5/3 et −5/3.",
        "testTip": "Penser aux deux signes."
      },
      {
        "type": "axes",
        "natureId": "produit_nul",
        "sentence": "(4x − 8)(x + 3) = 0 ; (3x + 1)² = 16",
        "prompt": "Donne les solutions.",
        "axes": [
          {
            "label": "Premier facteur nul",
            "options": [
              "x = 2",
              "x = −2"
            ],
            "answer": 0
          },
          {
            "label": "Second facteur nul",
            "options": [
              "x = 3",
              "x = −3"
            ],
            "answer": 1
          },
          {
            "label": "(3x + 1)² = 16",
            "options": [
              "x = 1 seulement",
              "x = 1 ou x = −5/3"
            ],
            "answer": 1
          }
        ],
        "hint": "Chaque facteur, puis les deux cas du carré.",
        "explanationRight": "Parfait : 2 et −3 pour la première ; 1 et −5/3 pour la seconde.",
        "explanationWrong": "4x − 8 = 0 donne 2 ; x + 3 = 0 donne −3 ; 3x + 1 = ±4 donne 1 ou −5/3.",
        "testTip": "Toutes les solutions."
      },
      {
        "type": "ardoise",
        "natureId": "produit_nul",
        "title": "Exercices ardoise — Produit nul et bilan",
        "prompt": "Résous chaque équation et donne toutes les solutions. 1) (4x − 8)(x + 3) = 0. 2) (x − 6)(2x + 7) = 0 ; 3x(x − 4) = 0. 3) x² − 7x = 0 ; 4x² − 36 = 0. 4) 9x² − 25 = 0. 5) (3x + 1)² = 16.",
        "checklist": [
          "1) (4x − 8)(x + 3) = 0 donne x = 2 ou x = −3.",
          "2) (x − 6)(2x + 7) = 0 donne x = 6 ou x = −7/2 ; 3x(x − 4) = 0 donne x = 0 ou x = 4.",
          "3) x² − 7x = x(x − 7) = 0 donne x = 0 ou x = 7 ; 4x² − 36 = 0 donne x = 3 ou x = −3.",
          "4) 9x² − 25 = (3x − 5)(3x + 5) = 0 donne x = 5/3 ou x = −5/3.",
          "5) (3x + 1)² = 16 donne 3x + 1 = 4 ou −4, donc x = 1 ou x = −5/3."
        ],
        "tip": "Tout à zéro, factorise, puis chaque facteur égal à zéro. Ne divise jamais par x."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "numeration",
    "sentence": "47 en chiffres romains",
    "target": "47",
    "prompt": "Écris 47 en chiffres romains.",
    "options": [
      "XLVIIII",
      "XLVII",
      "XXXXVII",
      "ILVII"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "47 = 40 + 7 = XLVII.",
    "expWrong": "Reprends la méthode : 47 = 40 + 7 = XLVII.",
    "testTip": "40 + 7."
  },
  {
    "natureId": "numeration",
    "sentence": "CDXLIV",
    "target": "CDXLIV",
    "prompt": "Que vaut CDXLIV ?",
    "options": [
      "424",
      "444",
      "644",
      "464"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "400 + 40 + 4 = 444.",
    "expWrong": "Reprends la méthode : 400 + 40 + 4 = 444.",
    "testTip": "Découper par rangs."
  },
  {
    "natureId": "numeration",
    "sentence": "305,8",
    "target": "305,8",
    "prompt": "Dans 305,8, quel est le nombre de dixièmes ?",
    "options": [
      "8",
      "305",
      "30",
      "3 058"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "305 unités = 3 050 dixièmes, plus 8 : 3 058.",
    "expWrong": "Reprends la méthode : 305 unités = 3 050 dixièmes, plus 8 : 3 058.",
    "testTip": "Chiffre ≠ nombre de."
  },
  {
    "natureId": "numeration",
    "sentence": "3 708,42",
    "target": "3 708,42",
    "prompt": "Quel est le chiffre des centaines de 3 708,42 ?",
    "options": [
      "8",
      "7",
      "3",
      "0"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "3 milliers, 7 centaines, 0 dizaine, 8 unités.",
    "expWrong": "Reprends la méthode : 3 milliers, 7 centaines, 0 dizaine, 8 unités.",
    "testTip": "Lire les rangs."
  },
  {
    "natureId": "numeration",
    "sentence": "MMXXIV",
    "target": "MMXXIV",
    "prompt": "Que vaut MMXXIV ?",
    "options": [
      "2 204",
      "2 024",
      "2 124",
      "1 024"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "2 000 + 20 + 4 = 2 024.",
    "expWrong": "Reprends la méthode : 2 000 + 20 + 4 = 2 024.",
    "testTip": "Milliers, dizaines, unités."
  },
  {
    "natureId": "ensembles",
    "sentence": "−7",
    "target": "−7",
    "prompt": "Quel est le plus petit ensemble de −7 ?",
    "options": [
      "ℕ",
      "𝔻",
      "ℚ",
      "ℤ"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Entier négatif : ℤ.",
    "expWrong": "Reprends la méthode : Entier négatif : ℤ.",
    "testTip": "Négatif entier."
  },
  {
    "natureId": "ensembles",
    "sentence": "3/4",
    "target": "3/4",
    "prompt": "Quel est le plus petit ensemble de 3/4 ?",
    "options": [
      "ℝ",
      "𝔻",
      "ℤ",
      "ℚ"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "3/4 = 0,75, décimal.",
    "expWrong": "Reprends la méthode : 3/4 = 0,75, décimal.",
    "testTip": "Écriture finie."
  },
  {
    "natureId": "ensembles",
    "sentence": "1/3",
    "target": "1/3",
    "prompt": "Quel est le plus petit ensemble de 1/3 ?",
    "options": [
      "ℕ",
      "ℚ",
      "𝔻",
      "ℤ"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Quotient d’entiers, écriture infinie : ℚ.",
    "expWrong": "Reprends la méthode : Quotient d’entiers, écriture infinie : ℚ.",
    "testTip": "Périodique = rationnel."
  },
  {
    "natureId": "ensembles",
    "sentence": "√81",
    "target": "√81",
    "prompt": "Quel est le plus petit ensemble de √81 ?",
    "options": [
      "ℤ",
      "ℕ",
      "ℚ",
      "ℝ"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√81 = 9 ∈ ℕ.",
    "expWrong": "Reprends la méthode : √81 = 9 ∈ ℕ.",
    "testTip": "Simplifier d’abord."
  },
  {
    "natureId": "ensembles",
    "sentence": "√7",
    "target": "√7",
    "prompt": "Quel est le plus petit ensemble de √7 ?",
    "options": [
      "ℚ",
      "𝔻",
      "ℤ",
      "ℝ"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√7 est irrationnel : ℝ.",
    "expWrong": "Reprends la méthode : √7 est irrationnel : ℝ.",
    "testTip": "Non rationnel."
  },
  {
    "natureId": "fractions",
    "sentence": "18/24",
    "target": "18/24",
    "prompt": "Simplifie 18/24.",
    "options": [
      "6/8",
      "9/12",
      "2/3",
      "3/4"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Diviser par 6 : 3/4.",
    "expWrong": "Reprends la méthode : Diviser par 6 : 3/4.",
    "testTip": "PGCD."
  },
  {
    "natureId": "fractions",
    "sentence": "2/3 + 1/6",
    "target": "2/3 + 1/6",
    "prompt": "Calcule 2/3 + 1/6.",
    "options": [
      "7/6",
      "5/6",
      "3/9",
      "1/2"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "4/6 + 1/6 = 5/6.",
    "expWrong": "Reprends la méthode : 4/6 + 1/6 = 5/6.",
    "testTip": "Même dénominateur."
  },
  {
    "natureId": "fractions",
    "sentence": "3/4 × 8/9",
    "target": "3/4 × 8/9",
    "prompt": "Calcule 3/4 × 8/9.",
    "options": [
      "1/2",
      "2/3",
      "24/13",
      "11/13"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "24/36 = 2/3.",
    "expWrong": "Reprends la méthode : 24/36 = 2/3.",
    "testTip": "Produit en ligne."
  },
  {
    "natureId": "fractions",
    "sentence": "3/4 ÷ 2",
    "target": "3/4 ÷ 2",
    "prompt": "Calcule 3/4 ÷ 2.",
    "options": [
      "1/2",
      "3/8",
      "3/2",
      "8/3"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "3/4 × 1/2 = 3/8.",
    "expWrong": "Reprends la méthode : 3/4 × 1/2 = 3/8.",
    "testTip": "Inverse du diviseur."
  },
  {
    "natureId": "fractions",
    "sentence": "0,7",
    "target": "0,7",
    "prompt": "Écris 0,7 en fraction décimale.",
    "options": [
      "70/10",
      "1/7",
      "7/10",
      "7/100"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "7 dixièmes : 7/10.",
    "expWrong": "Reprends la méthode : 7 dixièmes : 7/10.",
    "testTip": "Dixième."
  },
  {
    "natureId": "racines",
    "sentence": "√45",
    "target": "√45",
    "prompt": "Simplifie √45.",
    "options": [
      "5√3",
      "√15",
      "9√5",
      "3√5"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√(9 × 5) = 3√5.",
    "expWrong": "Reprends la méthode : √(9 × 5) = 3√5.",
    "testTip": "Carré parfait 9."
  },
  {
    "natureId": "racines",
    "sentence": "(−3√5)²",
    "target": "(−3√5)²",
    "prompt": "Calcule (−3√5)².",
    "options": [
      "30",
      "45",
      "−45",
      "15"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "9 × 5 = 45.",
    "expWrong": "Reprends la méthode : 9 × 5 = 45.",
    "testTip": "Coefficient au carré."
  },
  {
    "natureId": "racines",
    "sentence": "√3 × √12",
    "target": "√3 × √12",
    "prompt": "Calcule √3 × √12.",
    "options": [
      "√15",
      "3√4",
      "36",
      "6"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√36 = 6.",
    "expWrong": "Reprends la méthode : √36 = 6.",
    "testTip": "Regrouper sous la racine."
  },
  {
    "natureId": "racines",
    "sentence": "√37",
    "target": "√37",
    "prompt": "Encadre √37 entre deux entiers consécutifs.",
    "options": [
      "7 < √37 < 8",
      "6 < √37 < 8",
      "6 < √37 < 7",
      "5 < √37 < 6"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "36 < 37 < 49.",
    "expWrong": "Reprends la méthode : 36 < 37 < 49.",
    "testTip": "Carrés parfaits voisins."
  },
  {
    "natureId": "racines",
    "sentence": "√(9 + 16)",
    "target": "√(9 + 16)",
    "prompt": "Calcule √(9 + 16).",
    "options": [
      "√7",
      "5",
      "7",
      "25"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√25 = 5.",
    "expWrong": "Reprends la méthode : √25 = 5.",
    "testTip": "Somme sous la racine d’abord."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "developpement",
    "sentence": "3(x + 5) + 2x",
    "target": "3(x + 5) + 2x",
    "prompt": "Développe et réduis.",
    "options": [
      "5x + 5",
      "3x + 15",
      "6x + 15",
      "5x + 15"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "3x + 15 + 2x = 5x + 15.",
    "expWrong": "Reprends la méthode : 3x + 15 + 2x = 5x + 15.",
    "testTip": "Distribuer puis réduire."
  },
  {
    "natureId": "developpement",
    "sentence": "(x + 4)²",
    "target": "(x + 4)²",
    "prompt": "Développe (x + 4)².",
    "options": [
      "2x + 8",
      "x² + 8x + 16",
      "x² + 16",
      "x² + 4x + 16"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "x² + 2 × x × 4 + 16.",
    "expWrong": "Reprends la méthode : x² + 2 × x × 4 + 16.",
    "testTip": "Double produit."
  },
  {
    "natureId": "developpement",
    "sentence": "(2x − 1)(3x + 5)",
    "target": "(2x − 1)(3x + 5)",
    "prompt": "Développe et réduis.",
    "options": [
      "6x² + 7x − 5",
      "6x² − 5",
      "6x² + 13x − 5",
      "5x² + 7x − 5"
    ],
    "answer": 0,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "6x² + 10x − 3x − 5 = 6x² + 7x − 5.",
    "expWrong": "Reprends la méthode : 6x² + 10x − 3x − 5 = 6x² + 7x − 5.",
    "testTip": "Quatre produits."
  },
  {
    "natureId": "developpement",
    "sentence": "−3(x + 4) + 5x − 2",
    "target": "−3(x + 4) + 5x − 2",
    "prompt": "Développe et réduis.",
    "options": [
      "2x + 10",
      "−8x − 14",
      "2x − 14",
      "8x − 14"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "−3x − 12 + 5x − 2 = 2x − 14.",
    "expWrong": "Reprends la méthode : −3x − 12 + 5x − 2 = 2x − 14.",
    "testTip": "Facteur négatif."
  },
  {
    "natureId": "developpement",
    "sentence": "(x + 6)(x − 6)",
    "target": "(x + 6)(x − 6)",
    "prompt": "Développe (x + 6)(x − 6).",
    "options": [
      "2x − 36",
      "x² − 36",
      "x² − 12x − 36",
      "x² + 36"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "a² − b² = x² − 36.",
    "expWrong": "Reprends la méthode : a² − b² = x² − 36.",
    "testTip": "Produit conjugué."
  },
  {
    "natureId": "factorisation",
    "sentence": "2x² − 6x",
    "target": "2x² − 6x",
    "prompt": "Factorise 2x² − 6x.",
    "options": [
      "2x(x − 6)",
      "2x(x − 3)",
      "2(x² − 3x)",
      "x(2x − 6)"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Facteur commun 2x.",
    "expWrong": "Reprends la méthode : Facteur commun 2x.",
    "testTip": "Plus grand facteur."
  },
  {
    "natureId": "factorisation",
    "sentence": "(x + 3)(x − 6) + 4x(x + 3)",
    "target": "(x + 3)(x − 6) + 4x(x + 3)",
    "prompt": "Factorise et réduis.",
    "options": [
      "(x − 6)(5x + 3)",
      "(x + 3)(5x + 6)",
      "(x + 3)(5x − 6)",
      "(x + 3)(4x − 6)"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "(x + 3)[(x − 6) + 4x] = (x + 3)(5x − 6).",
    "expWrong": "Reprends la méthode : (x + 3)[(x − 6) + 4x] = (x + 3)(5x − 6).",
    "testTip": "Parenthèse commune."
  },
  {
    "natureId": "factorisation",
    "sentence": "25x² − 49",
    "target": "25x² − 49",
    "prompt": "Factorise 25x² − 49.",
    "options": [
      "(5x − 7)²",
      "(25x − 7)(x + 7)",
      "(5x − 49)(5x + 1)",
      "(5x − 7)(5x + 7)"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "(5x)² − 7² = (5x − 7)(5x + 7).",
    "expWrong": "Reprends la méthode : (5x)² − 7² = (5x − 7)(5x + 7).",
    "testTip": "Différence de carrés."
  },
  {
    "natureId": "factorisation",
    "sentence": "3x² + 6x",
    "target": "3x² + 6x",
    "prompt": "Factorise 3x² + 6x.",
    "options": [
      "3x(x + 6)",
      "3x(x + 2)",
      "3(x² + 2x)",
      "x(3x + 6)"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Facteur commun 3x.",
    "expWrong": "Reprends la méthode : Facteur commun 3x.",
    "testTip": "Plus grand facteur."
  },
  {
    "natureId": "equations",
    "sentence": "3x + 4 = 19",
    "target": "3x + 4 = 19",
    "prompt": "Résous l’équation.",
    "options": [
      "x = 15",
      "x = 23/3",
      "x = 3",
      "x = 5"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "3x = 15, donc x = 5.",
    "expWrong": "Reprends la méthode : 3x = 15, donc x = 5.",
    "testTip": "Isoler x."
  },
  {
    "natureId": "equations",
    "sentence": "2x + 3 = 5x − 6",
    "target": "2x + 3 = 5x − 6",
    "prompt": "Résous l’équation.",
    "options": [
      "x = −3",
      "x = 1",
      "x = 9",
      "x = 3"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "−3x = −9, donc x = 3.",
    "expWrong": "Reprends la méthode : −3x = −9, donc x = 3.",
    "testTip": "Regrouper les x."
  },
  {
    "natureId": "equations",
    "sentence": "x + 5 < 7",
    "target": "x + 5 < 7",
    "prompt": "Résous l’inéquation.",
    "options": [
      "x > 2",
      "x < 12",
      "x ≤ 2",
      "x < 2"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Soustraire 5 : x < 2.",
    "expWrong": "Reprends la méthode : Soustraire 5 : x < 2.",
    "testTip": "Pas d’inversion."
  },
  {
    "natureId": "equations",
    "sentence": "−x + 4 ≥ 2x − 1",
    "target": "−x + 4 ≥ 2x − 1",
    "prompt": "Résous l’inéquation.",
    "options": [
      "x ≥ −5/3",
      "x ≤ 5/3",
      "x ≥ 5/3",
      "x ≤ −5/3"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "−3x ≥ −5, division par −3 : x ≤ 5/3.",
    "expWrong": "Reprends la méthode : −3x ≥ −5, division par −3 : x ≤ 5/3.",
    "testTip": "Inversion avec négatif."
  },
  {
    "natureId": "produit_nul",
    "sentence": "(x − 4)(−2x + 7) = 0",
    "target": "(x − 4)(−2x + 7) = 0",
    "prompt": "Résous l’équation.",
    "options": [
      "x = 4 seulement",
      "x = 7/2 seulement",
      "x = 4 ou x = 7/2",
      "x = −4 ou x = −7/2"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Chaque facteur nul : 4 ou 7/2.",
    "expWrong": "Reprends la méthode : Chaque facteur nul : 4 ou 7/2.",
    "testTip": "Produit nul."
  },
  {
    "natureId": "produit_nul",
    "sentence": "4x² − 8x = 0",
    "target": "4x² − 8x = 0",
    "prompt": "Résous l’équation.",
    "options": [
      "x = 0 ou x = −2",
      "x = 4 ou x = 2",
      "x = 0 ou x = 2",
      "x = 2 seulement"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "4x(x − 2) = 0 : 0 ou 2.",
    "expWrong": "Reprends la méthode : 4x(x − 2) = 0 : 0 ou 2.",
    "testTip": "Ne pas diviser par x."
  },
  {
    "natureId": "produit_nul",
    "sentence": "9x² − 25 = 0",
    "target": "9x² − 25 = 0",
    "prompt": "Résous l’équation.",
    "options": [
      "x = 25/9 ou x = −25/9",
      "x = 3/5 ou x = −3/5",
      "x = 5/3 ou x = −5/3",
      "x = 5/3 seulement"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "(3x − 5)(3x + 5) = 0 : ±5/3.",
    "expWrong": "Reprends la méthode : (3x − 5)(3x + 5) = 0 : ±5/3.",
    "testTip": "Deux signes."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "bilan_litteral",
    "name": "Bilan : calcul littéral",
    "shortName": "Littéral bilan",
    "category": "type",
    "summary": "Développer, factoriser et reconnaître la forme utile.",
    "pitfalls": "Un développement transforme un produit en somme ; une factorisation fait l’inverse.",
    "items": [
      {
        "title": "Développer",
        "desc": "Double distributivité et identités",
        "words": "(2x − 1)(3x + 5)",
        "example": "= 6x² + 7x − 5."
      },
      {
        "title": "Factoriser",
        "desc": "Facteur commun ou différence de carrés",
        "words": "(x − 3)² − 36",
        "example": "= (x − 9)(x + 3)."
      },
      {
        "title": "Réduire",
        "desc": "Regrouper les termes de même nature",
        "words": "x² avec x², x avec x",
        "example": "Ne pas mélanger les degrés."
      },
      {
        "title": "Contrôler",
        "desc": "Remplacer x par une valeur simple",
        "words": "x = 0 ou x = 1",
        "example": "Comparer les deux formes."
      }
    ],
    "cours": "Choisir la forme. En bilan, la première compétence est de reconnaître ce que demande l’énoncé. Développer transforme un produit en somme : on distribue, puis on réduit. Factoriser transforme une somme en produit : on cherche un facteur commun ou une différence de deux carrés. Les deux gestes sont inverses, et chacun peut servir à contrôler l’autre. Par exemple (2x − 1)(3x + 5) = 6x² + 10x − 3x − 5 = 6x² + 7x − 5.\n\nMéthode sûre. Pour développer, écris les produits intermédiaires avant de réduire, surtout lorsqu’un signe moins précède une parenthèse. Pour factoriser, souligne le facteur commun, mets-le devant, puis écris ce qui reste de chaque terme dans la seconde parenthèse. Avec une parenthèse commune, traite-la comme un bloc. Avec une différence de carrés, identifie clairement a et b : (x − 3)² − 6² = [(x − 3) − 6][(x − 3) + 6] = (x − 9)(x + 3).\n\nErreurs fréquentes. Oublier le double produit dans un carré, changer un seul signe après un moins, additionner x² et x, ou laisser une factorisation inachevée. Un contrôle rapide consiste à remplacer x par 0 ou 1 dans l’expression de départ et dans le résultat : les valeurs doivent coïncider. À retenir : forme demandée, calcul intermédiaire visible, réduction par degrés, contrôle final."
  },
  {
    "id": "bilan_nombres",
    "name": "Bilan : ensembles et fractions",
    "shortName": "Nombres bilan",
    "category": "type",
    "summary": "Classer un nombre et calculer exactement avec des fractions.",
    "pitfalls": "Simplifie √81 en 9 avant de décider de son ensemble.",
    "items": [
      {
        "title": "Plus petit ensemble",
        "desc": "Tester ℕ, ℤ, 𝔻, ℚ, ℝ dans l’ordre",
        "words": "−7 ∈ ℤ",
        "example": "3/4 ∈ 𝔻."
      },
      {
        "title": "Fraction décimale",
        "desc": "Dénominateur puissance de 10",
        "words": "1,23 = 123/100",
        "example": "Écriture finie."
      },
      {
        "title": "Opérations",
        "desc": "Même dénominateur ou inverse selon le cas",
        "words": "2/3 + 1/6 = 5/6",
        "example": "3/4 ÷ 2 = 3/8."
      },
      {
        "title": "Résultat exact",
        "desc": "Simplifier la fraction finale",
        "words": "18/24 = 3/4",
        "example": "Éviter les décimaux approchés."
      }
    ],
    "cours": "Classer. Pour placer un nombre dans le plus petit ensemble, commence par le simplifier. √81 vaut 9, donc il appartient à ℕ. −7 est un entier relatif, donc ℤ. 3/4 vaut 0,75, écriture décimale finie, donc 𝔻. 1/3 est rationnel mais non décimal, donc ℚ. √7 ne peut pas s’écrire comme quotient d’entiers, donc ℝ. L’ordre de test suit les inclusions ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ et évite de répondre un ensemble trop grand.\n\nCalculer. Les fractions demandent de choisir la bonne règle selon l’opération. Addition et soustraction exigent un dénominateur commun. Multiplication et division se font avec les numérateurs et dénominateurs, la division devenant une multiplication par l’inverse. Simplifier tôt, quand c’est possible, rend les nombres plus petits et limite les erreurs. Le résultat doit être donné sous forme exacte et simplifiée, sauf si une valeur approchée est explicitement demandée.\n\nRelier les écritures. Un décimal peut s’écrire en fraction décimale : 0,7 = 7/10, 1,23 = 123/100. Inversement, certaines fractions ont une écriture décimale finie, comme 3/4, et d’autres non, comme 1/3. À retenir : simplifier, tester les ensembles dans l’ordre, appliquer la règle propre à l’opération, puis présenter un résultat exact, sans arrondi inutile."
  },
  {
    "id": "bilan_racines",
    "name": "Bilan : racines carrées",
    "shortName": "Racines bilan",
    "category": "type",
    "summary": "Calcul exact, simplification et encadrement par carrés parfaits.",
    "pitfalls": "√49 = 7 : une racine carrée est toujours positive ou nulle.",
    "items": [
      {
        "title": "Définition",
        "desc": "Nombre positif dont le carré vaut a",
        "words": "√81 = 9",
        "example": "Pas ±9."
      },
      {
        "title": "Simplifier",
        "desc": "Extraire un carré parfait",
        "words": "√45 = 3√5",
        "example": "45 = 9 × 5."
      },
      {
        "title": "Produit",
        "desc": "√a × √b = √(a × b)",
        "words": "√3 × √12 = 6",
        "example": "√36 = 6."
      },
      {
        "title": "Encadrer",
        "desc": "Carrés parfaits voisins",
        "words": "6 < √37 < 7",
        "example": "36 < 37 < 49."
      }
    ],
    "cours": "Réflexes. Une racine carrée est positive ou nulle, et son carré redonne le nombre de départ. Ainsi √49 = 7 et (√5)² = 5. Quand un coefficient est présent, il est lui aussi élevé au carré : (−3√2)² = 9 × 2 = 18. Pour additionner, les racines doivent porter sur le même nombre : 2√3 − 5√3 = −3√3. Pour multiplier, on peut regrouper sous une seule racine : √3 × √12 = √36 = 6.\n\nSimplification. Cherche dans le nombre sous la racine un facteur qui soit un carré parfait. √45 = √(9 × 5) = 3√5 ; √12 = √(4 × 3) = 2√3. Le résultat est exact et plus simple. En revanche, la racine ne se distribue pas sur une addition : √(16 + 9) = √25 = 5, alors que √16 + √9 = 7. Cette distinction est un piège classique d’évaluation.\n\nEncadrement et approximation. Pour encadrer √37, compare 37 aux carrés parfaits voisins : 36 < 37 < 49, donc 6 < √37 < 7. Une valeur approchée doit être annoncée avec ≈, jamais avec =. À retenir : définition positive, extraction des carrés parfaits, opérations seulement entre racines semblables pour les sommes, et résultat exact sauf demande contraire."
  },
  {
    "id": "bilan_numeration",
    "name": "Bilan : numération",
    "shortName": "Numération bilan",
    "category": "forme",
    "summary": "Systèmes additifs, positionnels et décompositions décimales.",
    "pitfalls": "Dans 47 005,008, le chiffre des dixièmes est 0 : le zéro garde le rang.",
    "items": [
      {
        "title": "Position",
        "desc": "La place donne la valeur",
        "words": "3 708,42",
        "example": "7 vaut 700."
      },
      {
        "title": "Chiffre ou nombre",
        "desc": "Ne pas confondre les deux questions",
        "words": "305,8",
        "example": "Nombre de dixièmes : 3 058."
      },
      {
        "title": "Romain",
        "desc": "Addition et soustraction de symboles",
        "words": "XCIX = 99",
        "example": "90 + 9."
      },
      {
        "title": "Base 20",
        "desc": "Système maya positionnel",
        "words": "1 tun = 360 jours",
        "example": "18 winals dans un tun."
      }
    ],
    "cours": "Identifier le système. Avant tout calcul, demande-toi comment le système fonctionne. Dans un système additif, on additionne la valeur des symboles, comme dans la numération égyptienne. Dans le système romain, la place peut aussi indiquer une soustraction : IV vaut 4, XC vaut 90, et XCIX vaut 99. Dans un système positionnel, la valeur d’un symbole dépend de son rang : c’est le cas de notre numération décimale et, en base vingt, de la numération maya.\n\nDécomposer. Une décomposition additive montre la valeur de chaque chiffre. 3 708,42 = 3 000 + 700 + 8 + 4/10 + 2/100. Il faut distinguer le chiffre d’un rang, toujours entre 0 et 9, et le nombre d’unités de ce rang, qui peut être grand. Dans 305,8, le chiffre des dizaines est 0, le nombre de dizaines est 30, et le nombre de dixièmes est 3 058. Le zéro n’est pas « rien » : il conserve les rangs.\n\nStratégie d’évaluation. Traduis d’abord les symboles inconnus à l’aide des exemples, repère les valeurs des rangs, puis reconstruis le nombre par paquets. Pour les romains, découpe en milliers, centaines, dizaines et unités : MMXXIV = 2 000 + 20 + 4. À retenir : système, rangs, décomposition, puis vérification en recomposant le nombre."
  },
  {
    "id": "bilan_equations",
    "name": "Bilan : équations",
    "shortName": "Équations bilan",
    "category": "forme",
    "summary": "Premier degré, inéquations et produit nul.",
    "pitfalls": "Tout ramener à zéro avant de factoriser une équation du second degré.",
    "items": [
      {
        "title": "Premier degré",
        "desc": "Isoler x des deux côtés",
        "words": "3x + 4 = 19",
        "example": "x = 5."
      },
      {
        "title": "Inéquation",
        "desc": "Inverser si division par un négatif",
        "words": "−3x ≥ −5",
        "example": "x ≤ 5/3."
      },
      {
        "title": "Produit nul",
        "desc": "Chaque facteur peut être nul",
        "words": "(x − 4)(−2x + 7) = 0",
        "example": "x = 4 ou 7/2."
      },
      {
        "title": "Vérifier",
        "desc": "Remplacer dans l’équation de départ",
        "words": "Toutes les solutions",
        "example": "Ne pas en perdre une."
      }
    ],
    "cours": "Trois familles. Une équation du premier degré se résout en isolant l’inconnue : on regroupe les x d’un côté, les constantes de l’autre, puis on divise par le coefficient de x. Une inéquation suit la même logique, mais sa réponse est un ensemble de valeurs, souvent décrit par x < a ou x ≥ a. Une équation produit nul se résout facteur par facteur, après avoir ramené tous les termes à zéro et factorisé si nécessaire.\n\nPoints de vigilance. Le signe moins devant une parenthèse change tous les signes à l’intérieur. Dans une inéquation, multiplier ou diviser par un nombre négatif inverse le sens. Dans x² − 7x = 0, il ne faut pas diviser par x : la factorisation x(x − 7) = 0 donne deux solutions, 0 et 7. Dans une équation en carré, penser aux deux possibilités : (3x + 1)² = 16 donne 3x + 1 = 4 ou 3x + 1 = −4.\n\nPrésentation. Écris les étapes essentielles, annonce l’ensemble des solutions, puis vérifie par substitution. Pour un problème concret, traduis la situation, résous, et réponds dans le contexte avec l’unité. À retenir : isoler, surveiller les signes, ne perdre aucune solution, vérifier chaque solution obtenue."
  },
  {
    "id": "bilan_methode",
    "name": "Bilan : méthode d’évaluation",
    "shortName": "Méthode bilan",
    "category": "forme",
    "summary": "Lire, calculer proprement, vérifier et présenter un résultat exact.",
    "pitfalls": "Un contrôle par une valeur simple repère beaucoup d’erreurs de signe.",
    "items": [
      {
        "title": "Lire",
        "desc": "Repérer la forme demandée",
        "words": "Développer ou factoriser ?",
        "example": "Ne pas faire l’inverse."
      },
      {
        "title": "Calculer",
        "desc": "Écrire les étapes intermédiaires",
        "words": "Produits puis réduction",
        "example": "Signes lentement."
      },
      {
        "title": "Vérifier",
        "desc": "Substitution ou ordre de grandeur",
        "words": "x = 0, x = 1",
        "example": "Comparer les formes."
      },
      {
        "title": "Présenter",
        "desc": "Résultat exact et simplifié",
        "words": "Fraction irréductible",
        "example": "Unité si problème."
      }
    ],
    "cours": "Lire avant de calculer. Souligne mentalement le verbe de la consigne : développer, factoriser, résoudre, encadrer, classer, simplifier. Chaque verbe impose une forme finale différente. Repère aussi si le résultat doit être exact ou approché, et si une justification est demandée. Dans un exercice mélangé, traite une question à la fois et garde les résultats intermédiaires visibles : ils servent souvent à la question suivante.\n\nCalculer proprement. Écris les étapes qui portent les signes et les changements de forme. En calcul littéral, développe dans une parenthèse avant de supprimer un signe moins. Avec des fractions, annonce le dénominateur commun ou l’inverse utilisé. Avec des racines, extrais les carrés parfaits. Avec des équations, garde l’égalité ou l’inégalité alignée. Cette écriture n’est pas du temps perdu : elle rend l’erreur repérable et peut rapporter des points de méthode.\n\nVérifier et présenter. Remplace x par 0 ou 1 pour comparer deux expressions, substitue la solution dans l’équation, contrôle qu’une fraction simplifiée a bien la même valeur, ou qu’un encadrement est cohérent. Termine par une réponse claire, exacte et simplifiée, avec l’unité dans un problème. À retenir : consigne, étapes visibles, signes surveillés, contrôle, réponse finale nette, complète et immédiatement lisible pour le correcteur."
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    "word": "développer / factoriser",
    "caseA": "Développer : produit vers somme",
    "caseB": "Factoriser : somme vers produit"
  },
  {
    "word": "√81",
    "caseA": "√81 = 9, donc dans ℕ",
    "caseB": "Ne pas classer avant de simplifier"
  },
  {
    "word": "√49",
    "caseA": "√49 = 7",
    "caseB": "Pas ±7 pour la racine carrée"
  },
  {
    "word": "romain",
    "caseA": "XCIX = 90 + 9 = 99",
    "caseB": "La place peut indiquer une soustraction"
  },
  {
    "word": "équation en carré",
    "caseA": "(3x + 1)² = 16 : deux cas",
    "caseB": "3x + 1 = 4 ou 3x + 1 = −4"
  },
  {
    "word": "fraction exacte",
    "caseA": "18/24 = 3/4",
    "caseB": "Éviter 0,75 si l’exact fractionnaire est demandé"
  },
  {
    "word": "signe moins",
    "caseA": "−(3x² + x − 2) = −3x² − x + 2",
    "caseB": "Tous les signes changent"
  },
  {
    "word": "contrôle",
    "caseA": "Remplacer x par 0 ou 1",
    "caseB": "Les deux formes doivent donner la même valeur"
  }
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Bilan calcul littéral",
    "subtitle": "Développer et factoriser comme en évaluation",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Bilan 1",
        "title": "Calcul littéral en évaluation : développer ou factoriser",
        "body": "L’essentiel : le verbe de la consigne dit la forme attendue ; on ne mélange pas les deux.\n• Lire le verbe d’abord : développer donne une somme réduite, factoriser donne un produit.\n• Traduire une situation : 3 adultes à a euros et 4 enfants à e euros coûtent 3a + 4e euros.\n• Développer : écrire les produits intermédiaires, puis réduire par degrés.\n• Identités à reconnaître : (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b².\n• Factoriser : chercher un facteur commun, une parenthèse commune, ou une différence de deux carrés.\n• Exemple : x² − 25 = x² − 5² = (x − 5)(x + 5).\n• Contrôler : remplacer x par 0 ou par 1 dans l’expression de départ et dans le résultat ; on doit trouver pareil.\nÀ retenir : forme demandée d’abord, calcul ensuite, contrôle à la fin.",
        "tip": "Forme demandée d’abord."
      },
      {
        "type": "qcm",
        "natureId": "bilan_litteral",
        "prompt": "Une famille de 2 adultes et 5 enfants va au cinéma. Prix adulte a, prix enfant e. Prix total ?",
        "options": [
          "2a + 5e",
          "7ae",
          "5a + 2e"
        ],
        "answer": 0,
        "hint": "2 places adultes et 5 places enfants.",
        "explanationRight": "Exact : 2a + 5e.",
        "explanationWrong": "2 adultes coûtent 2a, 5 enfants coûtent 5e : total 2a + 5e.",
        "testTip": "Traduire chaque quantité."
      },
      {
        "type": "qcm",
        "natureId": "bilan_litteral",
        "prompt": "Développe et réduis (x − 5)² − (x + 1)(3x − 2).",
        "options": [
          "−2x² − 11x + 27",
          "−2x² − 9x + 23",
          "4x² − 11x + 27"
        ],
        "answer": 0,
        "hint": "Développe chaque partie séparément.",
        "explanationRight": "Exact : x² − 10x + 25 − (3x² + x − 2) = −2x² − 11x + 27.",
        "explanationWrong": "(x − 5)² = x² − 10x + 25 ; (x + 1)(3x − 2) = 3x² + x − 2 ; différence −2x² − 11x + 27.",
        "testTip": "Parenthèse avant le moins."
      },
      {
        "type": "clickword",
        "natureId": "bilan_litteral",
        "prompt": "Clique sur la factorisation de 4(x + 5) + (x + 5)(3x − 2) :",
        "tokens": [
          "(x + 5)(3x + 2)",
          "(x + 5)(3x − 2)",
          "4(3x + 2)",
          "(x + 5)(7x − 2)"
        ],
        "correctIndex": 0,
        "hint": "Facteur commun (x + 5).",
        "explanationRight": "Bien vu : (x + 5)[4 + 3x − 2] = (x + 5)(3x + 2).",
        "explanationWrong": "Facteur (x + 5), reste 4 + 3x − 2 = 3x + 2.",
        "testTip": "Parenthèse commune."
      },
      {
        "type": "duel",
        "natureId": "bilan_litteral",
        "word": "(3x + 4)²",
        "sentenceA": "(3x + 4)² = 9x² + 16.",
        "sentenceB": "(3x + 4)² = 9x² + 24x + 16.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Double produit 2 × 3x × 4.",
        "explanationRight": "Exact : 9x² + 24x + 16. Phrase B.",
        "explanationWrong": "Ne pas oublier le double produit 24x. Phrase B.",
        "testTip": "Carré d’une somme."
      },
      {
        "type": "qcm",
        "natureId": "bilan_litteral",
        "prompt": "Factorise (x − 3)² − 36.",
        "options": [
          "(x − 9)(x + 3)",
          "(x − 3)(x + 3)",
          "(x − 39)(x + 33)"
        ],
        "answer": 0,
        "hint": "36 = 6², différence de carrés.",
        "explanationRight": "Exact : [(x − 3) − 6][(x − 3) + 6] = (x − 9)(x + 3).",
        "explanationWrong": "Différence de carrés avec a = x − 3 et b = 6 : (x − 9)(x + 3).",
        "testTip": "Identifier a et b."
      },
      {
        "type": "axes",
        "natureId": "bilan_litteral",
        "sentence": "(2x − 1)(3x + 5) ; (x + 5)(3x + 2)",
        "prompt": "Choisis le bon développement ou la bonne lecture.",
        "axes": [
          {
            "label": "Développement du premier",
            "options": [
              "6x² + 7x − 5",
              "6x² − 5"
            ],
            "answer": 0
          },
          {
            "label": "Valeur du second pour x = 0",
            "options": [
              "10",
              "5"
            ],
            "answer": 0
          },
          {
            "label": "Nature du second",
            "options": [
              "Produit",
              "Somme"
            ],
            "answer": 0
          }
        ],
        "hint": "Contrôle avec x = 0 pour la valeur.",
        "explanationRight": "Parfait : 6x² + 7x − 5 ; pour x = 0, 5 × 2 = 10 ; c’est un produit.",
        "explanationWrong": "Premier : 6x² + 7x − 5. Second en 0 : 10, et c’est un produit de deux facteurs.",
        "testTip": "Contrôle par substitution."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_litteral",
        "title": "Exercices ardoise — Bilan littéral",
        "prompt": "Fais les 5 demandes comme en évaluation. 1) Une famille de 2 adultes et 5 enfants va au cinéma ; le prix adulte est a euros, le prix enfant est e euros : écris le prix total. 2) Développe et réduis (2x − 1)(3x + 5), en écrivant les produits intermédiaires. 3) Développe et réduis (3x + 4)². 4) Développe et réduis (x − 5)² − (x + 1)(3x − 2). 5) Factorise et réduis : a. 4(x + 5) + (x + 5)(3x − 2) ; b. (x − 3)² − 36.",
        "checklist": [
          "1) Prix de 2 adultes et 5 enfants : 2a + 5e.",
          "2) (2x − 1)(3x + 5) = 6x² + 10x − 3x − 5 = 6x² + 7x − 5.",
          "3) (3x + 4)² = 9x² + 24x + 16.",
          "4) (x − 5)² − (x + 1)(3x − 2) = −2x² − 11x + 27.",
          "5) a. 4(x + 5) + (x + 5)(3x − 2) = (x + 5)(3x + 2) ; b. (x − 3)² − 36 = (x − 9)(x + 3)."
        ],
        "tip": "Lis le verbe : développer donne une somme, factoriser donne un produit. Contrôle avec x = 0 si tu as un doute."
      }
    ]
  },
  {
    "id": 2,
    "title": "Bilan nombres et racines",
    "subtitle": "Ensembles, fractions et calcul exact",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Bilan 2",
        "title": "Nombres et racines en évaluation",
        "body": "L’essentiel : simplifier avant de classer, et garder le résultat exact.\n• Plus petit ensemble : tester dans l’ordre ℕ, ℤ, 𝔻, ℚ, ℝ.\n• Simplifier d’abord : √81 = 9 ∈ ℕ, √49 = 7 ; 3/4 = 0,75 ∈ 𝔻 ; 1/3 ∈ ℚ ; √7 ∈ ℝ.\n• Racines — sommes : seulement le même nombre sous la racine, par exemple √5 + 2√5 = 3√5.\n• Racines — produits et carrés : √a × √b = √(a × b) et (k√a)² = k² × a. Exemple : (2√3)² = 4 × 3 = 12.\n• Racines — simplifier : extraire le carré parfait, par exemple √12 = √(4 × 3) = 2√3.\n• Encadrer : carrés parfaits voisins, par exemple 16 < 20 < 25, donc 4 < √20 < 5.\n• Fractions : même dénominateur pour additionner, produit en ligne pour multiplier, simplifier à la fin.\n• Piège : √(16 + 9) = 5, alors que √16 + √9 = 7.\nÀ retenir : exact d’abord, valeur approchée seulement si elle est demandée.",
        "tip": "Exact d’abord, approché seulement si demandé."
      },
      {
        "type": "qcm",
        "natureId": "bilan_nombres",
        "prompt": "Quel est le plus petit ensemble de √81 ?",
        "options": [
          "ℕ",
          "ℚ",
          "ℝ"
        ],
        "answer": 0,
        "hint": "√81 = 9.",
        "explanationRight": "Exact : √81 = 9 ∈ ℕ.",
        "explanationWrong": "Simplifier d’abord : √81 = 9, entier naturel.",
        "testTip": "Carré parfait."
      },
      {
        "type": "qcm",
        "natureId": "bilan_racines",
        "prompt": "Calcule (−3√2)².",
        "options": [
          "−18",
          "18",
          "6"
        ],
        "answer": 1,
        "hint": "(−3)² × (√2)².",
        "explanationRight": "Exact : 9 × 2 = 18.",
        "explanationWrong": "Coefficient au carré : 9 × 2 = 18.",
        "testTip": "Signe supprimé par le carré."
      },
      {
        "type": "clickword",
        "natureId": "bilan_nombres",
        "prompt": "Clique sur le nombre dont le plus petit ensemble est ℚ :",
        "tokens": [
          "3/4",
          "1/3",
          "−7",
          "√81"
        ],
        "correctIndex": 1,
        "hint": "Écriture décimale infinie périodique.",
        "explanationRight": "Bien vu : 1/3 ∈ ℚ mais ∉ 𝔻.",
        "explanationWrong": "3/4 ∈ 𝔻, −7 ∈ ℤ, √81 = 9 ∈ ℕ, 1/3 ∈ ℚ.",
        "testTip": "Tester dans l’ordre."
      },
      {
        "type": "duel",
        "natureId": "bilan_racines",
        "word": "√(16 + 9)",
        "sentenceA": "√(16 + 9) = √16 + √9 = 7.",
        "sentenceB": "√(16 + 9) = √25 = 5.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Additionne d’abord sous la racine.",
        "explanationRight": "Exact : √25 = 5. Phrase B.",
        "explanationWrong": "La racine ne se distribue pas sur l’addition : résultat 5. Phrase B.",
        "testTip": "Somme sous la racine d’abord."
      },
      {
        "type": "qcm",
        "natureId": "bilan_racines",
        "prompt": "Encadre √37 entre deux entiers consécutifs.",
        "options": [
          "5 < √37 < 6",
          "6 < √37 < 7",
          "7 < √37 < 8"
        ],
        "answer": 1,
        "hint": "36 < 37 < 49.",
        "explanationRight": "Exact : 6 < √37 < 7.",
        "explanationWrong": "36 < 37 < 49, donc 6 < √37 < 7.",
        "testTip": "Carrés parfaits voisins."
      },
      {
        "type": "axes",
        "natureId": "bilan_nombres",
        "sentence": "−7 ; 3/4 ; √7",
        "prompt": "Donne le plus petit ensemble de chaque nombre.",
        "axes": [
          {
            "label": "−7",
            "options": [
              "ℤ",
              "ℕ"
            ],
            "answer": 0
          },
          {
            "label": "3/4",
            "options": [
              "𝔻",
              "ℤ"
            ],
            "answer": 0
          },
          {
            "label": "√7",
            "options": [
              "ℚ",
              "ℝ"
            ],
            "answer": 1
          }
        ],
        "hint": "Simplifie et teste dans l’ordre.",
        "explanationRight": "Parfait : ℤ, 𝔻, ℝ.",
        "explanationWrong": "−7 ∈ ℤ, 3/4 = 0,75 ∈ 𝔻, √7 ∈ ℝ irrationnel.",
        "testTip": "Plus petit ensemble."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_racines",
        "title": "Exercices ardoise — Nombres et racines",
        "prompt": "Classe et calcule sous forme exacte. 1) Donne le plus petit ensemble de : −7 ; 3/4 ; 1/3 ; √81 ; √7. 2) Calcule : (−3√2)² ; √3 × √12 ; 2√3 − 5√3. 3) Encadre √37 entre deux entiers consécutifs, en justifiant avec les carrés. 4) a. Compare √(16 + 9) et √16 + √9. b. Donne √49. 5) Calcule et simplifie : 2/3 + 1/6 ; 3/4 × 8/9 ; 18/24.",
        "checklist": [
          "1) −7 ∈ ℤ ; 3/4 = 0,75 ∈ 𝔻 ; 1/3 ∈ ℚ ; √81 = 9 ∈ ℕ ; √7 ∈ ℝ.",
          "2) (−3√2)² = 18 ; √3 × √12 = √36 = 6 ; 2√3 − 5√3 = −3√3.",
          "3) 36 < 37 < 49, donc 6 < √37 < 7.",
          "4) a. √(16 + 9) = 5, alors que √16 + √9 = 7 ; b. √49 = 7.",
          "5) 2/3 + 1/6 = 5/6 ; 3/4 × 8/9 = 2/3 ; 18/24 = 3/4."
        ],
        "tip": "Simplifie avant de classer ; résultat exact, pas de valeur approchée."
      }
    ]
  },
  {
    "id": 3,
    "title": "Bilan numération",
    "subtitle": "Systèmes anciens et principe décimal",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Bilan 3",
        "title": "Numération en évaluation : identifier le système",
        "body": "L’essentiel : d’abord identifier le système, ensuite seulement convertir ou décomposer.\n• Égyptien : système additif, on répète les symboles et on additionne.\n• Romain : système mixte, addition et soustraction ; découper par rangs (milliers, centaines, dizaines, unités).\n• Romain — soustractions : IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.\n• Décimal : système positionnel, la position donne la valeur, échange par 10, le zéro garde un rang vide.\n• Chiffre ≠ nombre de : dans 305,8, le chiffre des dixièmes est 8, le nombre de dixièmes est 3 058.\n• Décomposer : 3 708,42 = 3 000 + 700 + 8 + 4/10 + 2/100.\n• Maya : système positionnel en base 20 ; 1 tun = 360 jours, 1 winal = 20 jours, 1 kin = 1 jour.\n• Vérifier en recomposant : la décomposition doit redonner le nombre de départ.\nÀ retenir : système, rangs, décomposition, recomposition pour contrôler.",
        "tip": "Système, rangs, décomposition."
      },
      {
        "type": "qcm",
        "natureId": "bilan_numeration",
        "prompt": "Écris 99 en chiffres romains.",
        "options": [
          "XCIX",
          "IC",
          "LXXXXIX"
        ],
        "answer": 0,
        "hint": "99 = 90 + 9.",
        "explanationRight": "Exact : XC = 90, IX = 9, donc XCIX.",
        "explanationWrong": "99 = 90 + 9 = XCIX. IC n’est pas une écriture romaine correcte.",
        "testTip": "Découper 90 + 9."
      },
      {
        "type": "qcm",
        "natureId": "bilan_numeration",
        "prompt": "Que vaut MMXXIII ?",
        "options": [
          "2 023",
          "2 123",
          "1 023"
        ],
        "answer": 0,
        "hint": "MM = 2 000, XX = 20, III = 3.",
        "explanationRight": "Exact : 2 023.",
        "explanationWrong": "2 000 + 20 + 3 = 2 023.",
        "testTip": "Milliers, dizaines, unités."
      },
      {
        "type": "clickword",
        "natureId": "bilan_numeration",
        "prompt": "Clique sur la décomposition de 3 708,42 :",
        "tokens": [
          "3 000 + 700 + 8 + 4/10 + 2/100",
          "3 000 + 70 + 8 + 42/10",
          "37 + 8 + 42/100",
          "3 708 + 42"
        ],
        "correctIndex": 0,
        "hint": "Chaque chiffre selon son rang.",
        "explanationRight": "Bien vu : 3 milliers, 7 centaines, 8 unités, 4 dixièmes, 2 centièmes.",
        "explanationWrong": "La bonne décomposition respecte chaque rang : 3 000 + 700 + 8 + 4/10 + 2/100.",
        "testTip": "Valeur selon la position."
      },
      {
        "type": "duel",
        "natureId": "bilan_numeration",
        "word": "305,8",
        "sentenceA": "Dans 305,8, le nombre de dixièmes est 8.",
        "sentenceB": "Dans 305,8, le nombre de dixièmes est 3 058.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "305 unités = 3 050 dixièmes.",
        "explanationRight": "Exact : 3 058 dixièmes. Phrase B.",
        "explanationWrong": "8 est le chiffre des dixièmes ; le nombre de dixièmes est 3 058. Phrase B.",
        "testTip": "Chiffre ≠ nombre de."
      },
      {
        "type": "qcm",
        "natureId": "bilan_numeration",
        "prompt": "Dans 47 005,008, quel est le chiffre des dixièmes ?",
        "options": [
          "0",
          "5",
          "8"
        ],
        "answer": 0,
        "hint": "Premier chiffre après la virgule.",
        "explanationRight": "Exact : 47 005,008 a 0 dixième, 0 centième, 8 millièmes.",
        "explanationWrong": "Après la virgule : 0 dixième, 0 centième, 8 millièmes.",
        "testTip": "Lire les rangs après la virgule."
      },
      {
        "type": "axes",
        "natureId": "bilan_numeration",
        "sentence": "Égyptien, romain, décimal, maya",
        "prompt": "Caractérise chaque système.",
        "axes": [
          {
            "label": "Égyptien",
            "options": [
              "Surtout additif",
              "Positionnel base 10"
            ],
            "answer": 0
          },
          {
            "label": "Décimal",
            "options": [
              "Positionnel base 10",
              "Additif"
            ],
            "answer": 0
          },
          {
            "label": "Maya",
            "options": [
              "Positionnel base 20",
              "Romain mixte"
            ],
            "answer": 0
          }
        ],
        "hint": "Comment la valeur est-elle codée ?",
        "explanationRight": "Parfait : égyptien additif, décimal positionnel base 10, maya positionnel base 20.",
        "explanationWrong": "Égyptien surtout additif ; décimal positionnel base 10 ; maya positionnel base 20.",
        "testTip": "Identifier le principe."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_numeration",
        "title": "Exercices ardoise — Numération",
        "prompt": "Convertis et décompose. 1) Écris en chiffres romains : 4 ; 19 ; 47 ; 99 ; 3 999. 2) Écris en chiffres décimaux : XIV ; CDXLIV ; MMXXIII ; MCMXCIX. 3) Dans 305,8, donne : a. le chiffre des dizaines ; b. le nombre de dizaines ; c. le nombre de dixièmes. 4) Décompose 3 708,42 en somme par rangs. 5) a. Décompose 604,08 sous la forme … × 100 + … × 1 + … × 1/100. b. En numération maya, convertis en jours : 2 tuns + 5 winals + 10 kins (1 tun = 360 jours, 1 winal = 20 jours, 1 kin = 1 jour).",
        "checklist": [
          "1) 4 = IV ; 19 = XIX ; 47 = XLVII ; 99 = XCIX ; 3 999 = MMMCMXCIX.",
          "2) XIV = 14 ; CDXLIV = 444 ; MMXXIII = 2 023 ; MCMXCIX = 1 999.",
          "3) Dans 305,8 : a. chiffre des dizaines 0 ; b. nombre de dizaines 30 ; c. nombre de dixièmes 3 058.",
          "4) 3 708,42 = 3 000 + 700 + 8 + 4/10 + 2/100.",
          "5) a. 604,08 = 6 × 100 + 4 × 1 + 8 × 1/100 ; b. 2 tuns + 5 winals + 10 kins = 720 + 100 + 10 = 830 jours."
        ],
        "tip": "Découpe par rangs, puis recompose pour vérifier ta conversion."
      }
    ]
  },
  {
    "id": 4,
    "title": "Bilan équations",
    "subtitle": "Premier degré, inéquations, produit nul",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Bilan 4",
        "title": "Équations en évaluation : ne perdre aucune solution",
        "body": "L’essentiel : trois situations, trois réflexes — isoler, encadrer, factoriser.\n• Premier degré : regrouper les x, puis isoler x (même opération des deux côtés).\n• Inéquation : même méthode, réponse en x < a, x ≤ a, x > a ou x ≥ a ; diviser par un négatif inverse le sens.\n• Produit nul : tout ramener à zéro, factoriser, puis chaque facteur égal à zéro.\n• Différence de carrés : a² − b² = (a − b)(a + b), utile pour factoriser après avoir tout ramené à zéro.\n• Carré égal à un nombre : deux cas, par exemple (x + 1)² = 9 donne x + 1 = 3 ou x + 1 = −3.\n• Ne jamais diviser par x : on perdrait la solution x = 0.\n• Vérifier toutes les solutions par substitution.\nÀ retenir : une équation produit nul a souvent deux solutions ; les donner toutes.",
        "tip": "Ne perdre aucune solution."
      },
      {
        "type": "qcm",
        "natureId": "bilan_equations",
        "prompt": "Résous 5 + 4x = 3x − 7.",
        "options": [
          "x = −12",
          "x = 12",
          "x = −2"
        ],
        "answer": 0,
        "hint": "4x − 3x = −7 − 5.",
        "explanationRight": "Exact : x = −12.",
        "explanationWrong": "Regrouper : x = −12.",
        "testTip": "Mêmes opérations des deux côtés."
      },
      {
        "type": "qcm",
        "natureId": "bilan_equations",
        "prompt": "Résous (x − 6)(2x + 7) = 0.",
        "options": [
          "x = 6 ou x = −7/2",
          "x = −6 ou x = 7/2",
          "x = 6 seulement"
        ],
        "answer": 0,
        "hint": "Chaque facteur nul.",
        "explanationRight": "Exact : x = 6 ou x = −7/2.",
        "explanationWrong": "x − 6 = 0 donne 6 ; 2x + 7 = 0 donne −7/2.",
        "testTip": "Produit nul, deux cas."
      },
      {
        "type": "clickword",
        "natureId": "bilan_equations",
        "prompt": "Clique sur les solutions de 4x² − 36 = 0 :",
        "tokens": [
          "x = 3 ou x = −3",
          "x = 9 ou x = −9",
          "x = 3 seulement",
          "x = 6 ou x = −6"
        ],
        "correctIndex": 0,
        "hint": "x² = 9.",
        "explanationRight": "Bien vu : x = 3 ou x = −3.",
        "explanationWrong": "4x² = 36, donc x² = 9, solutions 3 et −3.",
        "testTip": "Deux signes pour un carré."
      },
      {
        "type": "duel",
        "natureId": "bilan_equations",
        "word": "−3x ≥ −5",
        "sentenceA": "−3x ≥ −5 donne x ≥ 5/3.",
        "sentenceB": "−3x ≥ −5 donne x ≤ 5/3.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Division par un négatif.",
        "explanationRight": "Exact : sens inversé, x ≤ 5/3. Phrase B.",
        "explanationWrong": "Diviser par −3 inverse le sens : x ≤ 5/3. Phrase B.",
        "testTip": "Inversion avec un négatif."
      },
      {
        "type": "qcm",
        "natureId": "bilan_equations",
        "prompt": "Résous x² − 8x + 9 = 9.",
        "options": [
          "x = 0 ou x = 8",
          "x = 8 seulement",
          "x = 0 ou x = −8"
        ],
        "answer": 0,
        "hint": "Tout ramener à zéro, factoriser par x.",
        "explanationRight": "Exact : x² − 8x = x(x − 8) = 0, donc 0 ou 8.",
        "explanationWrong": "Soustraire 9 : x(x − 8) = 0, solutions 0 et 8.",
        "testTip": "Ramener à zéro d’abord."
      },
      {
        "type": "axes",
        "natureId": "bilan_equations",
        "sentence": "2x + 4 < 7 − x ; 9x² − 20 = 5",
        "prompt": "Donne les solutions.",
        "axes": [
          {
            "label": "Inéquation",
            "options": [
              "x < 1",
              "x > 1"
            ],
            "answer": 0
          },
          {
            "label": "9x² − 20 = 5 devient",
            "options": [
              "9x² = 25",
              "9x² = 15"
            ],
            "answer": 0
          },
          {
            "label": "Solutions de la seconde",
            "options": [
              "5/3 ou −5/3",
              "5/3 seulement"
            ],
            "answer": 0
          }
        ],
        "hint": "Isole, puis pense aux deux signes.",
        "explanationRight": "Parfait : x < 1 ; 9x² = 25, donc x = 5/3 ou −5/3.",
        "explanationWrong": "Inéquation : 3x < 3. Équation : 9x² = 25, deux solutions opposées.",
        "testTip": "Toutes les solutions."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_equations",
        "title": "Exercices ardoise — Équations bilan",
        "prompt": "Résous chaque équation ou inéquation, toutes les solutions. 1) x + 4 = 8 − x ; 5 + 4x = 3x − 7. 2) 2x + 4 < 7 − x ; −x + 4 ≥ 2x − 1. 3) (x − 6)(2x + 7) = 0. 4) 4x² − 36 = 0 ; x² − 8x + 9 = 9. 5) 9x² − 20 = 5 ; (3x + 1)² = 16.",
        "checklist": [
          "1) x + 4 = 8 − x donne x = 2 ; 5 + 4x = 3x − 7 donne x = −12.",
          "2) 2x + 4 < 7 − x donne x < 1 ; −x + 4 ≥ 2x − 1 donne x ≤ 5/3.",
          "3) (x − 6)(2x + 7) = 0 donne x = 6 ou x = −7/2.",
          "4) 4x² − 36 = 0 donne x = 3 ou x = −3 ; x² − 8x + 9 = 9 donne x = 0 ou x = 8.",
          "5) 9x² − 20 = 5 donne 9x² = 25, donc x = 5/3 ou x = −5/3 ; (3x + 1)² = 16 donne x = 1 ou x = −5/3."
        ],
        "tip": "Premier degré : isole x. Produit nul : tout à zéro, factorise, chaque facteur nul."
      }
    ]
  },
  {
    "id": 5,
    "title": "Bilan complet",
    "subtitle": "Mélange type évaluation, méthode et contrôle",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Bilan 5",
        "title": "Méthode d’évaluation : consigne, calcul, contrôle",
        "body": "L’essentiel : lire la consigne, calculer par étapes visibles, contrôler avant de conclure.\n• Étape 1 — lire le verbe et la forme attendue : développer (somme), factoriser (produit), résoudre (solutions), simplifier (forme exacte).\n• Étape 2 — écrire les étapes intermédiaires, une ligne par transformation.\n• Étape 3 — traiter les signes lentement, surtout devant une parenthèse et dans un double produit.\n• Étape 4 — donner un résultat exact et simplifié (fraction simplifiée, racine simplifiée).\n• Étape 5 — contrôler : substitution (x = 0 ou x = 1), recomposition, ou ordre de grandeur.\n• Exemple de contrôle : (x + 2)(x + 3) = x² + 5x + 6 ; pour x = 0, les deux formes donnent 6.\nÀ retenir : consigne, calcul, contrôle, réponse — dans cet ordre.",
        "tip": "Consigne, calcul, contrôle, réponse."
      },
      {
        "type": "qcm",
        "natureId": "bilan_methode",
        "prompt": "Développe et réduis (3x − 4)(x + 2) + 2(2x − 5).",
        "options": [
          "3x² + 6x − 18",
          "3x² + 2x − 18",
          "3x² + 6x − 8"
        ],
        "answer": 0,
        "hint": "Développe les deux parties.",
        "explanationRight": "Exact : 3x² + 2x − 8 + 4x − 10 = 3x² + 6x − 18.",
        "explanationWrong": "(3x − 4)(x + 2) = 3x² + 2x − 8 ; 2(2x − 5) = 4x − 10 ; total 3x² + 6x − 18.",
        "testTip": "Parties séparées, puis réduction."
      },
      {
        "type": "qcm",
        "natureId": "bilan_methode",
        "prompt": "Simplifie √27 puis calcule √27 ÷ √3.",
        "options": [
          "3",
          "√24",
          "9"
        ],
        "answer": 0,
        "hint": "√27 = 3√3.",
        "explanationRight": "Exact : 3√3 ÷ √3 = 3.",
        "explanationWrong": "√27 = 3√3, divisé par √3 donne 3.",
        "testTip": "Simplifier d’abord."
      },
      {
        "type": "clickword",
        "natureId": "bilan_methode",
        "prompt": "Clique sur le contrôle correct de (x + 5)(3x + 2) pour x = 0 :",
        "tokens": [
          "10",
          "5",
          "2",
          "15"
        ],
        "correctIndex": 0,
        "hint": "Remplace x par 0.",
        "explanationRight": "Bien vu : 5 × 2 = 10.",
        "explanationWrong": "Pour x = 0 : (0 + 5)(0 + 2) = 10.",
        "testTip": "Substitution simple."
      },
      {
        "type": "duel",
        "natureId": "bilan_methode",
        "word": "1/3 + 5/12 + 1/6",
        "sentenceA": "1/3 + 5/12 + 1/6 = 11/12.",
        "sentenceB": "1/3 + 5/12 + 1/6 = 7/12.",
        "prompt": "Quelle phrase est vraie ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Tout en douzièmes.",
        "explanationRight": "Exact : 4/12 + 5/12 + 2/12 = 11/12. Phrase A.",
        "explanationWrong": "En douzièmes : 4 + 5 + 2 = 11, donc 11/12. Phrase A.",
        "testTip": "Dénominateur commun."
      },
      {
        "type": "qcm",
        "natureId": "bilan_methode",
        "prompt": "Résous (2x + 10)(2x − 6) = 0.",
        "options": [
          "x = −5 ou x = 3",
          "x = 5 ou x = −3",
          "x = −5 seulement"
        ],
        "answer": 0,
        "hint": "Chaque facteur nul.",
        "explanationRight": "Exact : 2x = −10 ou 2x = 6, donc x = −5 ou x = 3.",
        "explanationWrong": "2x + 10 = 0 donne −5 ; 2x − 6 = 0 donne 3.",
        "testTip": "Produit nul."
      },
      {
        "type": "axes",
        "natureId": "bilan_methode",
        "sentence": "√81 ; 1/3 ; (x + 4)²",
        "prompt": "Choisis la bonne réponse pour chaque cas.",
        "axes": [
          {
            "label": "√81, plus petit ensemble",
            "options": [
              "ℕ",
              "ℝ seulement"
            ],
            "answer": 0
          },
          {
            "label": "1/3, plus petit ensemble",
            "options": [
              "𝔻",
              "ℚ"
            ],
            "answer": 1
          },
          {
            "label": "(x + 4)² développé",
            "options": [
              "x² + 16",
              "x² + 8x + 16"
            ],
            "answer": 1
          }
        ],
        "hint": "Simplifier, classer, double produit.",
        "explanationRight": "Parfait : ℕ, ℚ, x² + 8x + 16.",
        "explanationWrong": "√81 = 9 ∈ ℕ ; 1/3 ∈ ℚ ; (x + 4)² = x² + 8x + 16.",
        "testTip": "Réflexes d’évaluation."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_methode",
        "title": "Exercices ardoise — Bilan complet",
        "prompt": "Enchaîne les 5 demandes sans regarder la correction. 1) Développe et réduis (3x − 4)(x + 2) + 2(2x − 5). 2) Factorise et réduis (x + 3)(x − 6) + 4x(x + 3). 3) a. Simplifie √45. b. Calcule √3 × √12. c. Encadre √37 entre deux entiers consécutifs. 4) a. Calcule et simplifie 1/3 + 5/12 + 1/6. b. Calcule 3/4 de 60. 5) Résous (2x + 10)(2x − 6) = 0, puis contrôle la solution x = 3 par substitution.",
        "checklist": [
          "1) (3x − 4)(x + 2) + 2(2x − 5) = 3x² + 6x − 18.",
          "2) (x + 3)(x − 6) + 4x(x + 3) = (x + 3)(5x − 6).",
          "3) a. √45 = 3√5 ; b. √3 × √12 = 6 ; c. 6 < √37 < 7.",
          "4) a. 1/3 + 5/12 + 1/6 = 11/12 ; b. 3/4 de 60 = 45.",
          "5) (2x + 10)(2x − 6) = 0 donne x = −5 ou x = 3 ; contrôle pour x = 3 : 16 × 0 = 0."
        ],
        "tip": "Une demande à la fois, étapes visibles, contrôle à la fin."
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "bilan_litteral",
    "sentence": "2 adultes et 5 enfants, prix a et e",
    "target": "2 adultes",
    "prompt": "Prix total pour 2 adultes et 5 enfants ?",
    "options": [
      "2a × 5e",
      "2a + 5e",
      "7ae",
      "5a + 2e"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "2a + 5e.",
    "expWrong": "Reprends la méthode : 2a + 5e.",
    "testTip": "Traduire."
  },
  {
    "natureId": "bilan_litteral",
    "sentence": "(3x + 4)²",
    "target": "(3x + 4)²",
    "prompt": "Développe (3x + 4)².",
    "options": [
      "9x² + 16",
      "9x² + 12x + 16",
      "6x² + 24x + 16",
      "9x² + 24x + 16"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "9x² + 24x + 16.",
    "expWrong": "Reprends la méthode : 9x² + 24x + 16.",
    "testTip": "Double produit."
  },
  {
    "natureId": "bilan_litteral",
    "sentence": "(x − 5)² − (x + 1)(3x − 2)",
    "target": "(x − 5)² − (x + 1)(3x − 2)",
    "prompt": "Développe et réduis.",
    "options": [
      "4x² − 11x + 27",
      "−2x² − 11x + 23",
      "−2x² − 11x + 27",
      "−2x² − 9x + 23"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "x² − 10x + 25 − (3x² + x − 2) = −2x² − 11x + 27.",
    "expWrong": "Reprends la méthode : x² − 10x + 25 − (3x² + x − 2) = −2x² − 11x + 27.",
    "testTip": "Parenthèse avant le moins."
  },
  {
    "natureId": "bilan_litteral",
    "sentence": "4(x + 5) + (x + 5)(3x − 2)",
    "target": "4(x + 5) + (x + 5)(3x − 2)",
    "prompt": "Factorise et réduis.",
    "options": [
      "4(3x + 2)",
      "(x + 5)(7x − 2)",
      "(x + 5)(3x + 2)",
      "(x + 5)(3x − 2)"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "(x + 5)(4 + 3x − 2) = (x + 5)(3x + 2).",
    "expWrong": "Reprends la méthode : (x + 5)(4 + 3x − 2) = (x + 5)(3x + 2).",
    "testTip": "Facteur commun."
  },
  {
    "natureId": "bilan_litteral",
    "sentence": "(x − 3)² − 36",
    "target": "(x − 3)² − 36",
    "prompt": "Factorise.",
    "options": [
      "(x − 9)²",
      "(x − 9)(x + 3)",
      "(x − 3)(x + 3)",
      "(x − 39)(x + 33)"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "[(x − 3) − 6][(x − 3) + 6] = (x − 9)(x + 3).",
    "expWrong": "Reprends la méthode : [(x − 3) − 6][(x − 3) + 6] = (x − 9)(x + 3).",
    "testTip": "Différence de carrés."
  },
  {
    "natureId": "bilan_nombres",
    "sentence": "√81",
    "target": "√81",
    "prompt": "Plus petit ensemble de √81 ?",
    "options": [
      "ℤ",
      "ℕ",
      "ℚ",
      "ℝ"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√81 = 9 ∈ ℕ.",
    "expWrong": "Reprends la méthode : √81 = 9 ∈ ℕ.",
    "testTip": "Simplifier."
  },
  {
    "natureId": "bilan_nombres",
    "sentence": "1/3",
    "target": "1/3",
    "prompt": "Plus petit ensemble de 1/3 ?",
    "options": [
      "ℕ",
      "ℚ",
      "𝔻",
      "ℤ"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Rationnel non décimal : ℚ.",
    "expWrong": "Reprends la méthode : Rationnel non décimal : ℚ.",
    "testTip": "Écriture infinie."
  },
  {
    "natureId": "bilan_nombres",
    "sentence": "−56",
    "target": "−56",
    "prompt": "−56 appartient-il à ℚ ?",
    "options": [
      "Non, pas une fraction",
      "Oui, car décimal seulement",
      "Oui, −56 = −56/1",
      "Non, entier négatif"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Tout entier relatif est rationnel.",
    "expWrong": "Reprends la méthode : Tout entier relatif est rationnel.",
    "testTip": "Quotient par 1."
  },
  {
    "natureId": "bilan_nombres",
    "sentence": "0,222…",
    "target": "0,222…",
    "prompt": "0,222… est-il rationnel ?",
    "options": [
      "Non, irrationnel",
      "Oui, 2/9",
      "Non, infini",
      "Oui, décimal"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Écriture périodique : 2/9.",
    "expWrong": "Reprends la méthode : Écriture périodique : 2/9.",
    "testTip": "Périodique = rationnel."
  },
  {
    "natureId": "bilan_racines",
    "sentence": "(−3√2)²",
    "target": "(−3√2)²",
    "prompt": "Calcule (−3√2)².",
    "options": [
      "12",
      "18",
      "−18",
      "6"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "9 × 2 = 18.",
    "expWrong": "Reprends la méthode : 9 × 2 = 18.",
    "testTip": "Coefficient au carré."
  },
  {
    "natureId": "bilan_racines",
    "sentence": "√3 × √12",
    "target": "√3 × √12",
    "prompt": "Calcule √3 × √12.",
    "options": [
      "√15",
      "36",
      "3√4",
      "6"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√36 = 6.",
    "expWrong": "Reprends la méthode : √36 = 6.",
    "testTip": "Regrouper."
  },
  {
    "natureId": "bilan_racines",
    "sentence": "2√3 − 5√3",
    "target": "2√3 − 5√3",
    "prompt": "Calcule 2√3 − 5√3.",
    "options": [
      "7√3",
      "−3√3",
      "3√3",
      "−3"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "(2 − 5)√3 = −3√3.",
    "expWrong": "Reprends la méthode : (2 − 5)√3 = −3√3.",
    "testTip": "Même racine."
  },
  {
    "natureId": "bilan_racines",
    "sentence": "√37",
    "target": "√37",
    "prompt": "Encadre √37.",
    "options": [
      "6 < √37 < 8",
      "6 < √37 < 7",
      "5 < √37 < 6",
      "7 < √37 < 8"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "36 < 37 < 49.",
    "expWrong": "Reprends la méthode : 36 < 37 < 49.",
    "testTip": "Carrés voisins."
  },
  {
    "natureId": "bilan_racines",
    "sentence": "√49",
    "target": "√49",
    "prompt": "Que vaut √49 ?",
    "options": [
      "±7",
      "−7",
      "24,5",
      "7"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Racine positive : 7.",
    "expWrong": "Reprends la méthode : Racine positive : 7.",
    "testTip": "√a ≥ 0."
  },
  {
    "natureId": "bilan_numeration",
    "sentence": "99 en romain",
    "target": "99",
    "prompt": "Écris 99 en chiffres romains.",
    "options": [
      "IC",
      "LXXXXIX",
      "XCXI",
      "XCIX"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "90 + 9 = XCIX.",
    "expWrong": "Reprends la méthode : 90 + 9 = XCIX.",
    "testTip": "Découper."
  },
  {
    "natureId": "bilan_numeration",
    "sentence": "MMXXIII",
    "target": "MMXXIII",
    "prompt": "Que vaut MMXXIII ?",
    "options": [
      "2 123",
      "1 023",
      "2 203",
      "2 023"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "2 000 + 20 + 3 = 2 023.",
    "expWrong": "Reprends la méthode : 2 000 + 20 + 3 = 2 023.",
    "testTip": "Par rangs."
  },
  {
    "natureId": "bilan_numeration",
    "sentence": "47 005,008",
    "target": "47 005,008",
    "prompt": "Chiffre des dixièmes de 47 005,008 ?",
    "options": [
      "8",
      "7",
      "0",
      "5"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Après la virgule : 0, 0, 8.",
    "expWrong": "Reprends la méthode : Après la virgule : 0, 0, 8.",
    "testTip": "Rangs décimaux."
  },
  {
    "natureId": "bilan_numeration",
    "sentence": "305,8",
    "target": "305,8",
    "prompt": "Nombre de dixièmes de 305,8 ?",
    "options": [
      "305",
      "30",
      "3 058",
      "8"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "3 050 + 8 = 3 058.",
    "expWrong": "Reprends la méthode : 3 050 + 8 = 3 058.",
    "testTip": "Chiffre ≠ nombre."
  },
  {
    "natureId": "bilan_numeration",
    "sentence": "3 708,42",
    "target": "3 708,42",
    "prompt": "Décomposition correcte de 3 708,42 ?",
    "options": [
      "3 000 + 700 + 8 + 4/10 + 2/100",
      "3 000 + 70 + 8 + 42/10",
      "37 + 8 + 42/100",
      "3 708 + 42"
    ],
    "answer": 0,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Chaque chiffre selon son rang.",
    "expWrong": "Reprends la méthode : Chaque chiffre selon son rang.",
    "testTip": "Position."
  },
  {
    "natureId": "bilan_equations",
    "sentence": "5 + 4x = 3x − 7",
    "target": "5 + 4x = 3x − 7",
    "prompt": "Résous l’équation.",
    "options": [
      "x = 12",
      "x = −2",
      "x = 2",
      "x = −12"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "x = −12.",
    "expWrong": "Reprends la méthode : x = −12.",
    "testTip": "Regrouper."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "bilan_equations",
    "sentence": "(x − 6)(2x + 7) = 0",
    "target": "(x − 6)(2x + 7) = 0",
    "prompt": "Résous l’équation.",
    "options": [
      "x = −6 ou x = 7/2",
      "x = 6 seulement",
      "x = −7/2 seulement",
      "x = 6 ou x = −7/2"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Chaque facteur nul.",
    "expWrong": "Reprends la méthode : Chaque facteur nul.",
    "testTip": "Produit nul."
  },
  {
    "natureId": "bilan_equations",
    "sentence": "4x² − 36 = 0",
    "target": "4x² − 36 = 0",
    "prompt": "Résous l’équation.",
    "options": [
      "x = 3 seulement",
      "x = 6 ou x = −6",
      "x = 3 ou x = −3",
      "x = 9 ou x = −9"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "x² = 9 : ±3.",
    "expWrong": "Reprends la méthode : x² = 9 : ±3.",
    "testTip": "Deux signes."
  },
  {
    "natureId": "bilan_equations",
    "sentence": "−3x ≥ −5",
    "target": "−3x ≥ −5",
    "prompt": "Résous l’inéquation.",
    "options": [
      "x ≤ 5/3",
      "x ≥ 5/3",
      "x ≤ −5/3",
      "x ≥ −5/3"
    ],
    "answer": 0,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Division par −3 : sens inversé.",
    "expWrong": "Reprends la méthode : Division par −3 : sens inversé.",
    "testTip": "Inversion."
  },
  {
    "natureId": "bilan_equations",
    "sentence": "x² − 8x + 9 = 9",
    "target": "x² − 8x + 9 = 9",
    "prompt": "Résous l’équation.",
    "options": [
      "x = 8 seulement",
      "x = 0 ou x = −8",
      "x = 1 ou x = 9",
      "x = 0 ou x = 8"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "x(x − 8) = 0 : 0 ou 8.",
    "expWrong": "Reprends la méthode : x(x − 8) = 0 : 0 ou 8.",
    "testTip": "Ramener à zéro."
  },
  {
    "natureId": "bilan_methode",
    "sentence": "(3x − 4)(x + 2) + 2(2x − 5)",
    "target": "(3x − 4)(x + 2) + 2(2x − 5)",
    "prompt": "Développe et réduis.",
    "options": [
      "5x² + 6x − 18",
      "3x² + 6x − 18",
      "3x² + 2x − 18",
      "3x² + 6x − 8"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "3x² + 2x − 8 + 4x − 10 = 3x² + 6x − 18.",
    "expWrong": "Reprends la méthode : 3x² + 2x − 8 + 4x − 10 = 3x² + 6x − 18.",
    "testTip": "Parties séparées."
  },
  {
    "natureId": "bilan_methode",
    "sentence": "√27 ÷ √3",
    "target": "√27 ÷ √3",
    "prompt": "Calcule √27 ÷ √3.",
    "options": [
      "√24",
      "9",
      "√9/3",
      "3"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√27 = 3√3, divisé par √3 : 3.",
    "expWrong": "Reprends la méthode : √27 = 3√3, divisé par √3 : 3.",
    "testTip": "Simplifier d’abord."
  },
  {
    "natureId": "bilan_methode",
    "sentence": "1/3 + 5/12 + 1/6",
    "target": "1/3 + 5/12 + 1/6",
    "prompt": "Calcule la somme.",
    "options": [
      "7/12",
      "1",
      "5/6",
      "11/12"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "4/12 + 5/12 + 2/12 = 11/12.",
    "expWrong": "Reprends la méthode : 4/12 + 5/12 + 2/12 = 11/12.",
    "testTip": "Douzièmes."
  },
  {
    "natureId": "bilan_methode",
    "sentence": "(2x + 10)(2x − 6) = 0",
    "target": "(2x + 10)(2x − 6) = 0",
    "prompt": "Résous l’équation.",
    "options": [
      "x = 3 seulement",
      "x = −5 ou x = 3",
      "x = 5 ou x = −3",
      "x = −5 seulement"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "2x = −10 ou 2x = 6.",
    "expWrong": "Reprends la méthode : 2x = −10 ou 2x = 6.",
    "testTip": "Produit nul."
  },
  {
    "natureId": "bilan_methode",
    "sentence": "3/4 de 60",
    "target": "3/4 de 60",
    "prompt": "Calcule 3/4 de 60.",
    "options": [
      "40",
      "45",
      "80",
      "15"
    ],
    "answer": 1,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "60 ÷ 4 × 3 = 45.",
    "expWrong": "Reprends la méthode : 60 ÷ 4 × 3 = 45.",
    "testTip": "Opérateur fraction."
  },
  {
    "natureId": "bilan_litteral",
    "sentence": "(x + 2)(x + 3)",
    "target": "(x + 2)(x + 3)",
    "prompt": "Développe et réduis.",
    "options": [
      "x² + 5x + 5",
      "2x + 5",
      "x² + 5x + 6",
      "x² + 6"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "x² + 3x + 2x + 6 = x² + 5x + 6.",
    "expWrong": "Reprends la méthode : x² + 3x + 2x + 6 = x² + 5x + 6.",
    "testTip": "Double distributivité."
  },
  {
    "natureId": "bilan_nombres",
    "sentence": "18/24",
    "target": "18/24",
    "prompt": "Fraction irréductible égale à 18/24 ?",
    "options": [
      "9/12",
      "2/3",
      "3/4",
      "6/8"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "Diviser par 6 : 3/4.",
    "expWrong": "Reprends la méthode : Diviser par 6 : 3/4.",
    "testTip": "PGCD."
  },
  {
    "natureId": "bilan_racines",
    "sentence": "√12",
    "target": "√12",
    "prompt": "Simplifie √12.",
    "options": [
      "3√2",
      "√6",
      "4√3",
      "2√3"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "√(4 × 3) = 2√3.",
    "expWrong": "Reprends la méthode : √(4 × 3) = 2√3.",
    "testTip": "Carré parfait 4."
  },
  {
    "natureId": "bilan_numeration",
    "sentence": "XLVII",
    "target": "XLVII",
    "prompt": "Que vaut XLVII ?",
    "options": [
      "67",
      "57",
      "42",
      "47"
    ],
    "answer": 3,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "40 + 7 = 47.",
    "expWrong": "Reprends la méthode : 40 + 7 = 47.",
    "testTip": "XL = 40."
  },
  {
    "natureId": "bilan_equations",
    "sentence": "2x + 4 < 7 − x",
    "target": "2x + 4 < 7 − x",
    "prompt": "Résous l’inéquation.",
    "options": [
      "x < 3",
      "x ≤ 1",
      "x < 1",
      "x > 1"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "3x < 3, donc x < 1.",
    "expWrong": "Reprends la méthode : 3x < 3, donc x < 1.",
    "testTip": "Isoler x."
  },
  {
    "natureId": "bilan_methode",
    "sentence": "(x + 5)(3x + 2) pour x = 0",
    "target": "x = 0",
    "prompt": "Valeur de (x + 5)(3x + 2) pour x = 0 ?",
    "options": [
      "10",
      "5",
      "2",
      "15"
    ],
    "answer": 0,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "5 × 2 = 10.",
    "expWrong": "Reprends la méthode : 5 × 2 = 10.",
    "testTip": "Substitution."
  },
  {
    "natureId": "bilan_litteral",
    "sentence": "(5x + 1)(2x − 3) + (5x + 1)(4 − x)",
    "target": "(5x + 1)(2x − 3) + (5x + 1)(4 − x)",
    "prompt": "Factorise et réduis.",
    "options": [
      "(5x + 1)(x − 1)",
      "(2x − 3)(4 − x)",
      "(5x + 1)(x + 1)",
      "(5x + 1)(3x − 7)"
    ],
    "answer": 2,
    "hint": "Applique la méthode de la fiche, étape par étape.",
    "expRight": "(5x + 1)[(2x − 3) + (4 − x)] = (5x + 1)(x + 1).",
    "expWrong": "Reprends la méthode : (5x + 1)[(2x − 3) + (4 − x)] = (5x + 1)(x + 1).",
    "testTip": "Facteur commun."
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS];
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  if (n.includes('numération') || n.includes('numeration')) return 'numeration';
  if (n.includes('ensemble')) return 'ensembles';
  if (n.includes('fraction')) return 'fractions';
  if (n.includes('racine')) return 'racines';
  if (n.includes('développ') || n.includes('developp')) return 'developpement';
  if (n.includes('factoris')) return 'factorisation';
  if (n.includes('produit nul')) return 'produit_nul';
  if (n.includes('équation') || n.includes('equation') || n.includes('inéquation')) return 'equations';
  return topic === 'phrases' ? 'bilan_litteral' : 'numeration';
}



const LEGACY_STORAGE_KEY = 'mathsmaitre_zen_v3';
const STORAGE_KEY = 'mathsmaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'mathsmaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const res = await fetch(`https://ntfy.sh/${topic}`, {
    method: 'POST',
    body
  });
  if (!res.ok) throw new Error(`Relay HTTP ${res.status}`);
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' ? 'phrases' : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  if (mode === 'natures') {
    if (attemptIndex === 0) return shuffle(EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 20);
  }
  if (mode === 'phrases') {
    if (attemptIndex === 0) return shuffle(PHRASES_EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 20);
  }
  // mode === 'general' : 10 questions Natures + 10 questions Types & Formes mélangées
  if (attemptIndex === 0) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2).slice(0, 10)
    ]);
  }
  if (attemptIndex === 1) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2_S2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 10)
    ]);
  }
  return shuffle([
    ...shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 10),
    ...shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 10)
  ]);
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : { ...naturesStats, ...phrasesStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `EXERCICES GÉNÉRAUX DE MATHÉMATIQUES, semestre 1 :
- Numération, ensembles de nombres, fractions, racines carrées, développement, factorisation, équations, inéquations, équation produit nul.
- Notation Unicode uniquement : ×, √, ², ≤, ≥, ∈, ℕ, ℤ, ℚ, ℝ. Jamais de LaTeX.
- "target" EXACTEMENT dans "sentence", "prompt" explicite et court, calcul exact vérifié.`;

  const phrasesSpec = `BILAN TYPE ÉVALUATION DE MATHÉMATIQUES :
- Exercices mélangés de calcul littéral, ensembles, racines, numération, équations, niveau évaluation de L1.
- QCM et 3 à 4 questions "axes" de classement.
- Format EXACT "axes" : {"label":"Nombre","options":["ℕ","ℚ"],"answer":0}
- Pour "axes", "target": "" et énoncé dans "sentence". Notation Unicode, jamais de LaTeX.`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LES EXERCICES GÉNÉRAUX DE MATHS.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LE BILAN TYPE ÉVALUATION DE MATHS (dont 4 questions de type "axes" d'analyse de mot et 16 QCM).\n${phrasesSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — EXACTEMENT 10 questions sur les phonèmes et la phonologie + EXACTEMENT 10 questions sur le système orthographique (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}`;

  const systemInstruction = `Tu es un enseignant expert de mathématiques. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français, notation Unicode, calculs exacts.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence (pour morphologie lexicale) ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question d'orthographe ou de pluriel, propose 4 graphies différentes et demande laquelle est correcte, plutôt que des phrases « oui car… / non on devrait écrire… ». Évite les cas où deux graphies sont admises (rectifications de 1990, pluriels de composés discutés comme abat-jour/abat-jours) : choisis un exemple sans ambiguïté.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (uniquement sur le système orthographique), chaque objet contient :
   - "type": "axes"
   - "natureId": "decomposition"
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse du mot)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: 'grapheme',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse ce mot sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Repère les graphèmes du mot un par un.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Lettre, phonème et graphème : trois choses différentes.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' ? 'phrases' : mode === 'natures' ? 'natures' : (item.target ? 'natures' : 'phrases');
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || (isPhraseQuestion ? 'Analyse ce mot :' : 'Quel est le procédé de formation (ou la notion précise) ?')
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Repère les graphèmes du mot un par un.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien le mot, graphème par graphème, pour éviter ce piège.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Exercices généraux',
    subtitle: 'Numération, ensembles, fractions, racines, calcul littéral, équations.',
  },
  {
    id: 'phrases',
    title: 'Bilan type évaluation',
    subtitle: 'Exercices mélangés repris de l\'évaluation 1 et de son corrigé.',
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Toutes les matières mélangées, comme lundi après-midi.'
  }
];

export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Exercices généraux' : 'Bilan type évaluation';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          allSteps={activeSteps}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                MathsMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Exercices généraux</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Bilan évaluation</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Exercices généraux' : 'Parcours : Bilan type évaluation'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Quatre à cinq exercices par matière, à faire sur ardoise, correction en dessous.'
                        : 'Exercices mélangés type évaluation, repris du sujet et du corrigé.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Exercices généraux' : 'Bilan évaluation'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' ? 'phrases' : examConfig?.mode === 'natures' ? 'natures' : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Notion du cours',
    invariable: 'Procédé de formation',
    type: 'Système orthographique',
    forme: 'Familles et analyse'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================


// File d'une étape + réactivation : 2 questions des étapes précédentes
// reviennent dans l'étape en cours pour ancrer les notions avant l'oubli.
function buildStepQueue(step, allSteps) {
  const base = step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false }));
  if (!allSteps || step.id <= 1) return base;
  const pool = [];
  allSteps
    .filter((s) => s.id < step.id)
    .forEach((s) => {
      s.cards.forEach((c, i) => {
        if (['qcm', 'duel', 'clickword', 'axes'].includes(c.type)) {
          pool.push({ ...shuffleCard(c), _uid: `rev_${s.id}_${i}`, _isRetry: false, _isReview: true, _reviewFrom: s.id, _reviewTitle: s.title });
        }
      });
    });
  if (pool.length === 0) return base;
  // Choix déterministe qui tourne selon l'étape : les rappels changent d'une étape à l'autre
  const picks = [];
  const startIdx = (step.id * 3) % pool.length;
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k * Math.max(1, Math.floor(pool.length / 2))) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid) && !picks.some((x) => x.natureId === cand.natureId)) picks.push(cand);
  }
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid)) picks.push(cand);
  }
  const queue = [...base];
  // Un rappel au tiers du parcours, un autre avant la dernière carte (souvent l'ardoise finale)
  const pos1 = Math.min(3, queue.length - 1);
  queue.splice(pos1, 0, picks[0]);
  if (picks[1]) queue.splice(Math.max(pos1 + 2, queue.length - 1), 0, picks[1]);
  return queue;
}

function StepPlayer({ step, totalSteps, allSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => buildStepQueue(step, allSteps));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(buildStepQueue(step, allSteps));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => buildStepQueue(step, allSteps).filter((c) => c.type !== 'memo').length, [step, allSteps]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: null });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================

const PHRASES_COUPLES_OVERVIEW = [
  { id: '1', left: 'Phonogramme', right: 'transcrit un son' },
  { id: '2', left: 'Morphogramme', right: 'marque genre, nombre, famille' },
  { id: '3', left: 'Logogramme', right: 'distingue les homophones' }
];

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : PHRASES_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : PHRASES_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.cours && (
                    <div className="space-y-3 pb-2">
                      {sheet.cours.split('\n\n').map((para, pi) => (
                        <p key={pi} className="text-sm sm:text-base text-stone-700 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  )}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            Exercices repris de tes cours de maths du semestre 1 ({topic === 'natures' ? 'Exercices généraux' : 'Bilan type évaluation'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Nombres et calculs', 'text-indigo-600', 'variable')}
          {renderGroup('Calcul littéral et équations', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          {renderGroup('Bilan nombres et numération', 'text-indigo-600', 'variable')}
          {renderGroup('Bilan littéral et équations', 'text-emerald-600', 'invariable')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Exercices)'
            : 'Mémo des pièges classiques (Bilan)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables sur les phonèmes' : 'Les pièges incontournables sur le système orthographique'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'lettre ou phonème, syllabe graphique ou phonique, sourde ou sonore...'
                  : 'phonogramme ou morphogramme, valeur auxiliaire ou zéro, homophones...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Bilan évaluation' : 'Exercices généraux'}
                  </span>
                </div>
              )}
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'orthographe (phonèmes, syllabes, graphèmes), si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'orthographe (phonèmes, syllabes, graphèmes), si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur de mathématiques calme et précis,, précis, concis et bienveillant intégré dans la plateforme "MathsMaître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser l'orthographe pour son partiel, à partir de son cours.

RÉFÉRENTIEL EXACT DU COURS :
- Phonème = plus petit son qui distingue le sens (sac/lac) ; 36 phonèmes ; lettre ≠ phonème.
- API : 16 phonèmes vocaliques (12 oraux, 4 nasaux), consonnes sourdes/sonores, occlusives/constrictives, semi-consonnes [j], [w], [ɥ].
- Syllabe = attaque + noyau + coda ; ouverte/fermée ; syllabes graphiques ≠ phoniques ; e caduc.
- Graphème = unité graphique minimale ; digramme, trigramme, signe diacritique.
- Plurisystème de Catach : phonogrammes, morphogrammes grammaticaux et lexicaux, logogrammes grammaticaux et lexicaux.
- Valeurs des lettres : de base, de position, auxiliaire, zéro. Erreurs d'élèves selon Catach.
- Chapitre actif : ${topic === 'natures' ? 'Exercices généraux' : 'Bilan type évaluation'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Dès que l'élève te demande un exercice, un QCM, de s'entraîner, ou que tu estimes utile de tester un point précis sur ses lacunes (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Phonème, Graphème, Morphogramme...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant orthographe</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur la morphologie lexicale (mes lacunes ou un piège classique).'
                  : 'Crée-moi un QCM sur mesure sur le système orthographique (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose une question ou demande un exercice..."
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      hostEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.type === 'REQUEST_KEY') {
            handleIncomingRequest(payload.reqId, payload.deviceName, null);
          }
        } catch {
          // ignore
        }
      });

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      clientEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.reqId && payload.reqId !== reqId) return;
          if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) {
            finishSuccess(payload.apiKey);
          } else if (payload.type === 'REJECTED') {
            finishRejected();
          }
        } catch {
          // ignore
        }
      });

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API Google Gemini</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
