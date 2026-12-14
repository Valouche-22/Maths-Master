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
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
// ============================================================================
// MathsMaître — exercices généraux et bilan type évaluation
// Exercices repris des documents de cours et d’évaluation du semestre 1,
// adaptés pour l’ardoise, corrections vérifiées. Hors didactique et géométrie plane.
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
    "id": "femmes_maths",
    "name": "Les femmes dans les mathématiques",
    "shortName": "Femmes et maths",
    "category": "variable",
    "summary": "Effet Matilda, huit explications, absence de modèles.",
    "pitfalls": "Ce n'est pas une question de capacité, mais d'accès, de reconnaissance et de modèles.",
    "items": [
      {
        "title": "Effet Matilda",
        "desc": "Travail des femmes attribué à des hommes",
        "words": "invisibilisation",
        "example": "Découvertes passées sous silence."
      },
      {
        "title": "Huit explications",
        "desc": "Appropriation, reconnaissance, stéréotypes, éducation, obstacles, invisibilisation, modèles, socialisation",
        "words": "à réciter",
        "example": "Dans l'ordre du cours."
      }
    ],
    "cours": "Le constat. Les femmes sont très peu présentes dans les listes de mathématiciens célèbres. Le cours cherche ce qui explique cette présence très limitée, et ce n'est pas une question de capacité.\n\nLes huit explications. Appropriation de leur travail par des hommes ; manque de reconnaissance de leurs apports ; barrières sociales, rôles imposés et stéréotypes de genre ; accès refusé ou limité aux connaissances et à l'éducation ; obstacles pour s'engager en mathématiques ; invisibilisation ; absence de modèles pour se projeter ; différences d'éducation et de socialisation.\n\nL'effet Matilda. Le travail et les découvertes des femmes scientifiques sont attribués à des hommes, ou passés sous silence. Sans modèles visibles, les filles se projettent moins, donc moins de vocations, c'est un cercle vicieux. À retenir : accès, reconnaissance, modèles."
  },
  {
    "id": "geometrie",
    "name": "Géométrie : quadrilatères et angles",
    "shortName": "Géométrie",
    "category": "variable",
    "summary": "Parallélogramme, rectangle, losange, carré ; diagonales ; angles ; démonstrations.",
    "pitfalls": "Milieu pour tous, diagonales égales pour le rectangle, perpendiculaires pour le losange, les deux pour le carré.",
    "items": [
      {
        "title": "Parallélogramme",
        "desc": "Côtés opposés parallèles, diagonales se coupant en leur milieu",
        "words": "angles opposés égaux",
        "example": "Angles consécutifs supplémentaires."
      },
      {
        "title": "Angles",
        "desc": "Supplémentaires 180, complémentaires 90, opposés par le sommet égaux",
        "words": "alternes-internes",
        "example": "Égaux si droites parallèles."
      }
    ],
    "cours": "La famille. Parallélogramme : côtés opposés parallèles deux à deux, côtés opposés de même longueur, angles opposés égaux, angles consécutifs supplémentaires, diagonales qui se coupent en leur milieu. Rectangle : parallélogramme avec un angle droit, diagonales de même longueur. Losange : parallélogramme avec deux côtés consécutifs égaux, diagonales perpendiculaires. Carré : rectangle et losange à la fois. Trapèze : deux côtés parallèles.\n\nLes angles. Supplémentaires : somme 180 degrés. Complémentaires : somme 90 degrés. Opposés par le sommet : égaux. Alternes-internes et correspondants : égaux si les droites sont parallèles, réciproque vraie. Somme des angles d'un triangle : 180 degrés. D'un quadrilatère : 360 degrés. Angle au centre : double de l'angle inscrit qui intercepte le même arc.\n\nDémontrer. Sait, propriété, conclut. Diagonales se coupant en leur milieu : parallélogramme. Plus égales : rectangle. Plus perpendiculaires : losange. Les deux : carré."
  },
  {
    "id": "didactique",
    "name": "Didactique des mathématiques",
    "shortName": "Didactique",
    "category": "variable",
    "summary": "Brun, Charnay, programmes et cycles.",
    "pitfalls": "Brun définit le problème, Charnay décrit les fausses représentations. Ne pas inverser.",
    "items": [
      {
        "title": "Jean Brun",
        "desc": "But, solution non immédiate mais constructible",
        "words": "problème",
        "example": "Suite d'actions ou d'opérations."
      },
      {
        "title": "Roland Charnay",
        "desc": "Quatre fausses représentations",
        "words": "numérique, solution, nombres, démarche",
        "example": "Utiliser tous les nombres."
      }
    ],
    "cours": "Les quatre attendus. Associer une activité à l'objectif du programme, extrait fourni. Définir le problème selon Jean Brun. Citer les fausses représentations selon Roland Charnay. Citer les spécificités des programmes par cycle.\n\nJean Brun. Un problème est une situation initiale avec un but à atteindre, qui demande une suite d'actions ou d'opérations, dont la solution n'est pas immédiate mais constructible par la réflexion et l'action.\n\nRoland Charnay. Quatre fausses représentations : un problème est forcément numérique ; il y a toujours une solution connue du maître ; il faut utiliser tous les nombres de l'énoncé ; il n'y a qu'une seule démarche possible.\n\nLes cycles. Cycle 1 : manipuler, découvrir les nombres, explorer formes et grandeurs. Cycle 2 : calculer, nombres entiers, résolution de problèmes. Cycle 3 : abstraire, fractions et décimaux, proportionnalité, géométrie formelle."
  },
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
    "title": "Fractions",
    "subtitle": "Égalité, simplification et opérations",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Méthode fractions",
        "body": "• ÉGALITÉ : multiplier ou diviser haut et bas par le même nombre non nul.\n• ADDITION : même dénominateur, puis numérateurs.\n• MULTIPLICATION : numérateurs entre eux, dénominateurs entre eux.\n• DIVISION : multiplier par l’inverse.\n• Prendre a/b de Q : (Q ÷ b) × a.\n\nInformations données : pour additionner, on met au même dénominateur ; pour multiplier, on multiplie les numérateurs entre eux et les dénominateurs entre eux ; diviser par une fraction, c'est multiplier par son inverse.",
        "tip": "Même dénominateur pour additionner, inverse pour diviser."
      },
      {
        "type": "ardoise",
        "natureId": "fractions",
        "title": "Exercice 1 — Fractions",
        "prompt": "Calculer, en donnant le résultat sous forme de fraction simplifiée :\nA = 3/4 + 5/6\nB = 7/8 − 1/4\nC = 2/3 × 9/10\nD = 5/7 ÷ 10/21",
        "checklist": [
          "A : même dénominateur 12, A = 9/12 + 10/12 = 19/12.",
          "B : 1/4 = 2/8, donc B = 7/8 − 2/8 = 5/8.",
          "C : on multiplie en haut et en bas, C = 18/30, puis on simplifie par 6, C = 3/5.",
          "D : diviser, c'est multiplier par l'inverse, D = 5/7 × 21/10 = 105/70 = 3/2.",
          "Piège : ne jamais additionner les dénominateurs entre eux."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "fractions",
        "title": "Exercice 2 — Fractions",
        "prompt": "Simplifier les fractions suivantes :\n24/36 ; 45/60 ; 17/51 ; 100/250",
        "checklist": [
          "24/36 = 2/3",
          "45/60 = 3/4",
          "17/51 = 1/3",
          "100/250 = 2/5."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "fractions",
        "title": "Exercice 3 — Fractions",
        "prompt": "Écrire sous forme de fractions décimales :\n0,7 ; 1,23 ; 0,98 ; 36 ; 1 ; 0,32\nUn même nombre peut-il avoir plusieurs écritures fractionnaires ? Donner un exemple.",
        "checklist": [
          "0,7 = 7/10",
          "1,23 = 123/100",
          "0,98 = 98/100",
          "36 = 360/10",
          "1 = 1 000/1 000",
          "0,32 = 32/100.",
          "Oui : 0,7 = 7/10 = 70/100 = 700/1 000."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "fractions",
        "title": "Exercice 4 — Fractions",
        "prompt": "Compléter les pointillés pour que les quotients soient égaux :\n4/5 = …/25 ; 9/12 = 3/… ; …/7 = 15/35",
        "checklist": [
          "4/5 = 20/25",
          "9/12 = 3/4",
          "3/7 = 15/35."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      }
    ]
  },
  {
    "id": 2,
    "title": "Équations et inéquations",
    "subtitle": "Premier degré, intervalles et signe négatif",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Méthode équations et inéquations",
        "body": "• Mêmes opérations des deux côtés.\n• Regrouper les x d’un côté, les constantes de l’autre.\n• Inéquation : la réponse est souvent x < a, x ≤ a, x > a ou x ≥ a.\n• Multiplier ou diviser par un négatif inverse le sens.\n• Vérifier par substitution.\n\nInformations données : on isole l'inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif change le sens de l'inégalité.",
        "tip": "Inversion seulement avec un négatif."
      },
      {
        "type": "ardoise",
        "natureId": "equations",
        "title": "Exercice 1 — Équations et inéquations",
        "prompt": "Résoudre les équations suivantes :\na) 3x + 5 = 20\nb) 5x − 7 = 3x + 9\nc) 2(x + 4) = 18",
        "checklist": [
          "a) 3x + 5 = 20, donc 3x = 15, donc x = 5.",
          "b) 5x − 7 = 3x + 9, donc 2x = 16, donc x = 8.",
          "c) 2(x + 4) = 18, donc x + 4 = 9, donc x = 5.",
          "Méthode : on regroupe les x d'un côté, les nombres de l'autre."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "equations",
        "title": "Exercice 2 — Équations et inéquations",
        "prompt": "Résoudre les inéquations suivantes :\na) 2x + 3 < 11\nb) −3x ≥ 12\nc) 5x − 4 > 2x + 8",
        "checklist": [
          "a) 2x + 3 < 11, donc 2x < 8, donc x < 4.",
          "b) −3x ≥ 12, on divise par −3, le sens change, donc x ≤ −4.",
          "c) 5x − 4 > 2x + 8, donc 3x > 12, donc x > 4.",
          "Piège : multiplier ou diviser par un négatif renverse l'inégalité."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "equations",
        "title": "Exercice 3 — Équations et inéquations",
        "prompt": "Mettre le problème suivant en équation, puis le résoudre pour répondre à la question posée.\nUn nombre augmenté de 7 vaut le triple de ce nombre diminué de 5. Quel est ce nombre ?",
        "checklist": [
          "Soit x le nombre : x + 7 = 3x − 5, donc 12 = 2x, x = 6.",
          "Vérification : 6 + 7 = 13 et 3 × 6 − 5 = 13."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "equations",
        "title": "Exercice 4 — Équations et inéquations",
        "prompt": "Résoudre les équations suivantes :\na) 7x = 42\nb) x/3 + 2 = 6\nc) 4x + 9 = 4x − 1",
        "checklist": [
          "a) x = 6.",
          "b) x/3 = 4, donc x = 12.",
          "c) 9 = −1 est faux : aucune solution."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      }
    ]
  },
  {
    "id": 3,
    "title": "Équation produit nul",
    "subtitle": "Factoriser, produit nul et bilan du parcours",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Méthode produit nul",
        "body": "• A × B = 0 équivaut à A = 0 ou B = 0.\n• Tout ramener à zéro, puis factoriser.\n• Ne jamais diviser par x : on perdrait x = 0.\n• Différence de carrés : a² − b² = (a − b)(a + b).\n• Donner toutes les solutions et vérifier.\n\nInformations données : un produit est nul si et seulement si l'un de ses facteurs est nul. A × B = 0 équivaut à A = 0 ou B = 0.",
        "tip": "Produit nul : chaque facteur peut être nul."
      },
      {
        "type": "ardoise",
        "natureId": "produit_nul",
        "title": "Exercice 1 — Équation produit nul",
        "prompt": "Résoudre les équations suivantes :\na) (x − 3)(x + 5) = 0\nb) (2x + 10)(2x − 6) = 0",
        "checklist": [
          "Un produit est nul si l'un de ses facteurs est nul.",
          "a) x − 3 = 0 ou x + 5 = 0, donc x = 3 ou x = −5.",
          "b) 2x + 10 = 0 ou 2x − 6 = 0, donc x = −5 ou x = 3.",
          "Piège : il y a deux solutions, ne pas en oublier une."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "produit_nul",
        "title": "Exercice 2 — Équation produit nul",
        "prompt": "Résoudre les équations suivantes :\na) x(x − 7) = 0\nb) (3x − 9)(x + 2) = 0",
        "checklist": [
          "a) x = 0 ou x = 7.",
          "b) 3x − 9 = 0 ou x + 2 = 0, donc x = 3 ou x = −2."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "produit_nul",
        "title": "Exercice 3 — Équation produit nul",
        "prompt": "Résoudre l'équation suivante, en commençant par factoriser :\nx² − 16 = 0",
        "checklist": [
          "x² − 16 = (x + 4)(x − 4) = 0, donc x = −4 ou x = 4."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "produit_nul",
        "title": "Exercice 4 — Équation produit nul",
        "prompt": "Résoudre l'équation suivante, en commençant par factoriser :\nx² + 6x + 9 = 0",
        "checklist": [
          "x² + 6x + 9 = (x + 3)² = 0, donc x = −3."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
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
        "tag": "Mémo — Étape 4",
        "title": "Équations en évaluation",
        "body": "• Premier degré : isoler x.\n• Inéquation : intervalle, inversion si négatif.\n• Produit nul : tout à zéro, factoriser, chaque facteur nul.\n• Vérifier toutes les solutions.",
        "tip": "Ne perdre aucune solution."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_equations",
        "title": "Exercice 1 — Bilan équations",
        "prompt": "Résoudre les équations suivantes :\na) 3x + 5 = 20\nb) 5x − 7 = 3x + 9\nc) 2(x + 4) = 18",
        "checklist": [
          "a) 3x = 15, donc x = 5.",
          "b) 2x = 16, donc x = 8.",
          "c) x + 4 = 9, donc x = 5."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_equations",
        "title": "Exercice 2 — Bilan équations",
        "prompt": "Résoudre les équations suivantes :\na) (x − 3)(x + 5) = 0\nb) (2x + 10)(2x − 6) = 0",
        "checklist": [
          "Un produit est nul si l'un de ses facteurs est nul.",
          "a) x − 3 = 0 ou x + 5 = 0, donc x = 3 ou x = −5.",
          "b) 2x + 10 = 0 ou 2x − 6 = 0, donc x = −5 ou x = 3."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_equations",
        "title": "Exercice 3 — Bilan équations",
        "prompt": "Résoudre les inéquations suivantes :\na) 2x + 3 < 11\nb) −3x ≥ 12\nc) 5x − 4 > 2x + 8",
        "checklist": [
          "a) 2x < 8, donc x < 4.",
          "b) On divise par −3, le sens change : x ≤ −4.",
          "c) 3x > 12, donc x > 4."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "bilan_equations",
        "title": "Exercice 4 — Bilan équations",
        "prompt": "Résoudre l'équation suivante, en commençant par factoriser :\nx² − 16 = 0",
        "checklist": [
          "x² − 16 = (x + 4)(x − 4) = 0, donc x = −4 ou x = 4."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      }
    ]
  },
  {
    "id": 5,
    "title": "Les femmes dans les mathématiques",
    "subtitle": "Place des mathématiciennes, effet Matilda",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Les femmes dans les mathématiques : le constat",
        "body": "L'essentiel : les femmes sont très peu présentes dans les listes de mathématiciens célèbres.\n• Le cours part d'une liste de mathématiciens célèbres et demande quelle est la place des femmes.\n• Constat : leur présence y est très limitée.\n• La question n'est pas leur capacité, mais ce qui explique cette absence.\n• Huit explications sont proposées dans le cours, à connaître.\nÀ retenir : constat d'abord, explications ensuite.",
        "tip": "Constat, puis explications."
      },
      {
        "type": "qcm",
        "natureId": "femmes_maths",
        "sentence": "Constat",
        "prompt": "Quel est le constat de départ du cours ?",
        "options": [
          "Les femmes sont majoritaires en mathématiques",
          "Les femmes sont très peu présentes parmi les mathématiciens célèbres",
          "Les listes sont interdites aux femmes",
          "Il n'existe aucune mathématicienne"
        ],
        "answer": 1,
        "explanation": "Présence très limitée dans les listes de mathématiciens célèbres."
      },
      {
        "type": "qcm",
        "natureId": "femmes_maths",
        "sentence": "Capacité",
        "prompt": "Selon le cours, l'absence des femmes s'explique par…",
        "options": [
          "Un manque de capacité",
          "Des causes sociales et historiques",
          "Le hasard",
          "Un choix des femmes de ne pas faire de maths"
        ],
        "answer": 1,
        "explanation": "Causes sociales : éducation, stéréotypes, reconnaissance, modèles."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Les huit explications",
        "body": "L'essentiel : les huit explications du cours, à savoir réciter.\n• 1) Appropriation de leur travail par des hommes.\n• 2) Manque de reconnaissance, ignorance de leurs apports.\n• 3) Barrières sociales, rôles imposés, stéréotypes de genre.\n• 4) Accès refusé ou limité aux connaissances et à l'éducation.\n• 5) Obstacles pour s'engager en mathématiques.\n• 6) Invisibilisation.\n• 7) Absence de modèles pour se projeter.\n• 8) Différences d'éducation et de socialisation.\nÀ retenir : appropriation, reconnaissance, stéréotypes, éducation, obstacles, invisibilisation, modèles, socialisation.",
        "tip": "Huit explications, dans l'ordre."
      },
      {
        "type": "ardoise",
        "natureId": "femmes_maths",
        "title": "Exercice 1 — Réciter",
        "prompt": "Réciter de mémoire, sur ardoise, les huit explications du cours, dans l'ordre.",
        "checklist": [
          "1 Appropriation du travail par des hommes.",
          "2 Manque de reconnaissance des apports.",
          "3 Barrières sociales, rôles imposés, stéréotypes de genre.",
          "4 Accès refusé ou limité à l'éducation.",
          "5 Obstacles pour s'engager en mathématiques.",
          "6 Invisibilisation.",
          "7 Absence de modèles pour se projeter.",
          "8 Différences d'éducation et de socialisation."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "qcm",
        "natureId": "femmes_maths",
        "sentence": "Appropriation",
        "prompt": "L'appropriation du travail des femmes, c'est…",
        "options": [
          "Des hommes qui s'attribuent leurs découvertes",
          "Des femmes qui copient les hommes",
          "Un partage égal du travail",
          "Une méthode d'enseignement"
        ],
        "answer": 0,
        "explanation": "Leurs découvertes sont attribuées à des hommes."
      },
      {
        "type": "qcm",
        "natureId": "femmes_maths",
        "sentence": "Éducation",
        "prompt": "L'accès limité à l'éducation explique…",
        "options": [
          "Que les femmes ne pouvaient pas apprendre les mathématiques",
          "Que les programmes étaient trop durs",
          "Que les écoles étaient fermées",
          "Que les maths n'existaient pas"
        ],
        "answer": 0,
        "explanation": "Sans accès aux connaissances, impossible de devenir mathématicienne reconnue."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "L'effet Matilda",
        "body": "L'essentiel : la notion centrale du chapitre.\n• L'effet Matilda : le travail et les découvertes des femmes scientifiques sont attribués à des hommes, ou passés sous silence.\n• Résultat : les femmes deviennent invisibles dans l'histoire des sciences.\n• C'est une forme d'appropriation et d'invisibilisation à la fois.\n• La vidéo du cours, chaîne Mathador, porte exactement ce titre : les femmes dans l'histoire des sciences, l'effet Matilda.\nÀ retenir : Matilda = travail des femmes attribué à des hommes.",
        "tip": "Matilda : attribué à des hommes."
      },
      {
        "type": "qcm",
        "natureId": "femmes_maths",
        "sentence": "Effet Matilda",
        "prompt": "L'effet Matilda désigne…",
        "options": [
          "L'attribution du travail des femmes à des hommes",
          "Une découverte mathématique",
          "Un programme scolaire",
          "Une méthode de calcul"
        ],
        "answer": 0,
        "explanation": "Attribution à des hommes ou silence sur leurs apports."
      },
      {
        "type": "qcm",
        "natureId": "femmes_maths",
        "sentence": "Matilda et invisibilisation",
        "prompt": "L'effet Matilda produit surtout…",
        "options": [
          "De la reconnaissance",
          "De l'invisibilisation des femmes",
          "Des vocations",
          "Des réformes"
        ],
        "answer": 1,
        "explanation": "Leurs apports disparaissent de l'histoire des sciences."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Modèles et cercle vicieux",
        "body": "L'essentiel : pourquoi ça se perpétue.\n• Sans modèles féminins visibles, les filles se projettent moins dans les mathématiques.\n• Moins de projection, moins de désir de s'y lancer.\n• Moins de femmes en maths, encore moins de modèles visibles.\n• C'est un cercle vicieux, entretenu par les stéréotypes et la socialisation.\n• Rompre le cercle : rendre les mathématiciennes visibles, lutter contre les stéréotypes dès l'école.\nÀ retenir : pas de modèles, pas de projection, pas de vocations.",
        "tip": "Modèles, projection, vocations."
      },
      {
        "type": "ardoise",
        "natureId": "femmes_maths",
        "title": "Exercice 2 — Argumenter",
        "prompt": "Expliquer en trois phrases, sur ardoise, le cercle vicieux de l'absence de modèles, et comment le rompre.",
        "checklist": [
          "Sans modèles visibles, les filles se projettent moins dans les mathématiques.",
          "Moins de vocations, donc encore moins de femmes visibles ensuite.",
          "Rompre le cercle : rendre les mathématiciennes visibles et lutter contre les stéréotypes dès l'école."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "qcm",
        "natureId": "femmes_maths",
        "sentence": "Stéréotypes",
        "prompt": "Les stéréotypes de genre en mathématiques, c'est par exemple…",
        "options": [
          "Penser que les maths sont une affaire de garçons",
          "Penser que les maths sont difficiles pour tout le monde",
          "Aimer la géométrie",
          "Préférer le calcul mental"
        ],
        "answer": 0,
        "explanation": "Associer les maths au masculin décourage les filles."
      },
      {
        "type": "qcm",
        "natureId": "femmes_maths",
        "sentence": "Socialisation",
        "prompt": "Les différences de socialisation signifient…",
        "options": [
          "Filles et garçons ne sont pas éduqués de la même façon face aux maths",
          "Les programmes sont différents",
          "Les examens sont différents",
          "Les enseignants sont différents"
        ],
        "answer": 0,
        "explanation": "Éducation et attentes différentes selon le genre."
      },
      {
        "type": "ardoise",
        "natureId": "femmes_maths",
        "title": "Exercice 3 — Bilan dur",
        "prompt": "Question type évaluation : « Expliquer pourquoi les femmes sont si peu présentes dans l'histoire des mathématiques. » Rédiger une réponse structurée sur ardoise : constat, trois causes développées, effet Matilda, conclusion.",
        "checklist": [
          "Constat : très peu de femmes dans les listes de mathématiciens célèbres.",
          "Cause 1 : accès limité à l'éducation et aux connaissances.",
          "Cause 2 : stéréotypes, rôles imposés, socialisation différente.",
          "Cause 3 : appropriation du travail et invisibilisation, c'est l'effet Matilda.",
          "Conclusion : ce n'est pas une question de capacité, mais d'accès, de reconnaissance et de modèles."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      }
    ]
  },
  {
    "id": 6,
    "title": "Rappel développement et factorisation",
    "subtitle": "Vu avant la première évaluation, au cas où",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Rappel : développer et factoriser",
        "body": "L'essentiel : ce rappel couvre développement et factorisation, vus avant la première évaluation.\n• Développer : (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².\n• Factoriser : chercher un facteur commun, ou une différence de deux carrés a² − b² = (a + b)(a − b).\n• Piège : le moins devant une parenthèse change tous les signes.\nÀ retenir : développer transforme un produit en somme, factoriser fait l'inverse.",
        "tip": "Développer = produit vers somme. Factoriser = somme vers produit."
      },
      {
        "type": "ardoise",
        "natureId": "developpement",
        "title": "Exercice 1 — Rappel",
        "prompt": "Développer puis réduire : A = (2x − 1)(3x + 5) ; B = (3x + 4)².",
        "checklist": [
          "A = 6x² + 10x − 3x − 5 = 6x² + 7x − 5.",
          "B = 9x² + 24x + 16, le double produit vaut 2 × 3x × 4 = 24x."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "developpement",
        "title": "Exercice 2 — Rappel",
        "prompt": "Factoriser : A = 4(x + 5) + (x + 5)(3x − 2) ; B = (x − 3)² − 36.",
        "checklist": [
          "A : facteur commun (x + 5), A = (x + 5)(4 + 3x − 2) = (x + 5)(3x + 2).",
          "B : 36 = 6², différence de deux carrés, B = (x + 3)(x − 9)."
        ],
        "tip": "Cherche sur ton ardoise, puis affiche la correction."
      }
    ]
  },
  {
    "id": 7,
    "title": "Géométrie express : quadrilatères et angles",
    "subtitle": "Quadrilatères, angles, démonstrations, méthode marteau",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Quadrilatères : la famille complète",
        "body": "L'essentiel : un quadrilatère a 4 côtés, 4 sommets, 2 diagonales, somme des angles 360°.\n• PARALLÉLOGRAMME : côtés opposés parallèles deux à deux.\n• RECTANGLE : parallélogramme avec un angle droit.\n• LOSANGE : parallélogramme avec deux côtés consécutifs égaux.\n• CARRÉ : rectangle et losange à la fois.\n• TRAPÈZE : deux côtés parallèles, les bases ; trapèze isocèle : côtés non parallèles égaux.\nÀ retenir : le parallélogramme est le père, rectangle et losange ses enfants, le carré leur enfant commun.",
        "tip": "Parallélogramme, rectangle, losange, carré."
      },
      {
        "type": "qcm",
        "natureId": "geometrie",
        "sentence": "Famille",
        "prompt": "Un carré est…",
        "options": [
          "Un rectangle seulement",
          "Un losange seulement",
          "Un rectangle et un losange",
          "Ni l'un ni l'autre"
        ],
        "answer": 2,
        "explanation": "Carré = rectangle + losange."
      },
      {
        "type": "qcm",
        "natureId": "geometrie",
        "sentence": "Trapèze",
        "prompt": "Un trapèze a…",
        "options": [
          "Deux côtés parallèles",
          "Quatre côtés égaux",
          "Quatre angles droits",
          "Des diagonales perpendiculaires"
        ],
        "answer": 0,
        "explanation": "Deux côtés parallèles : les bases."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Propriétés du parallélogramme",
        "body": "L'essentiel : quatre propriétés à connaître par cœur.\n• Côtés opposés parallèles deux à deux, par définition.\n• Côtés opposés de même longueur.\n• Angles opposés égaux, angles consécutifs supplémentaires.\n• Diagonales qui se coupent en leur milieu.\n• Centre de symétrie : le point d'intersection des diagonales.\nÀ retenir : côtés, angles, diagonales, centre. Quatre propriétés.",
        "tip": "Côtés, angles, diagonales, centre."
      },
      {
        "type": "ardoise",
        "natureId": "geometrie",
        "title": "Exercice 1 — Parallélogramme",
        "prompt": "ABCD est un parallélogramme, AB = 7 cm, BC = 4 cm, angle A = 110°. Donner CD, DA et les angles B, C, D, en justifiant.",
        "checklist": [
          "CD = AB = 7 cm, côtés opposés de même longueur.",
          "DA = BC = 4 cm, même propriété.",
          "C opposé à A, donc C = 110°.",
          "B consécutif à A, B = 180 − 110 = 70°. D opposé à B, D = 70°."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Rectangle, losange, carré : les diagonales",
        "body": "L'essentiel : les diagonales distinguent la famille.\n• PARALLÉLOGRAMME : diagonales qui se coupent en leur milieu.\n• RECTANGLE : en plus, diagonales de même longueur.\n• LOSANGE : en plus, diagonales perpendiculaires, et bissectrices des angles.\n• CARRÉ : diagonales égales, perpendiculaires, se coupant en leur milieu.\nÀ retenir : milieu pour tous, égales pour le rectangle, perpendiculaires pour le losange, les deux pour le carré.",
        "tip": "Milieu, égales, perpendiculaires."
      },
      {
        "type": "qcm",
        "natureId": "geometrie",
        "sentence": "Diagonales",
        "prompt": "Les diagonales d'un losange sont…",
        "options": [
          "Égales",
          "Perpendiculaires",
          "Parallèles",
          "Toujours égales et perpendiculaires"
        ],
        "answer": 1,
        "explanation": "Perpendiculaires, et elles se coupent en leur milieu."
      },
      {
        "type": "qcm",
        "natureId": "geometrie",
        "sentence": "Diagonales",
        "prompt": "Un parallélogramme dont les diagonales sont de même longueur est…",
        "options": [
          "Un losange",
          "Un rectangle",
          "Un trapèze",
          "Un carré forcément"
        ],
        "answer": 1,
        "explanation": "Diagonales égales : rectangle. Carré seulement si en plus perpendiculaires."
      },
      {
        "type": "ardoise",
        "natureId": "geometrie",
        "title": "Exercice 2 — Reconnaître",
        "prompt": "Un quadrilatère a ses diagonales perpendiculaires qui se coupent en leur milieu, mais de longueurs différentes. Que peut-on affirmer ? Et si en plus elles étaient égales ?",
        "checklist": [
          "Diagonales qui se coupent en leur milieu : parallélogramme.",
          "Diagonales perpendiculaires : losange.",
          "Longueurs différentes : ce n'est pas un rectangle, donc pas un carré.",
          "Si en plus égales : rectangle et losange, donc CARRÉ."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Angles : tous les réflexes",
        "body": "L'essentiel : cinq situations.\n• SUPPLÉMENTAIRES : somme 180°, sur une droite.\n• COMPLÉMENTAIRES : somme 90°, dans un angle droit.\n• OPPOSÉS PAR LE SOMMET : égaux.\n• ALTERNES-INTERNES : égaux si les droites sont parallèles ; réciproque vraie.\n• CORRESPONDANTS : égaux si les droites sont parallèles.\n• Triangle : somme 180°. Quadrilatère : somme 360°.\nÀ retenir : droite 180, droit 90, triangle 180, quadrilatère 360.",
        "tip": "180, 90, 180, 360."
      },
      {
        "type": "ardoise",
        "natureId": "geometrie",
        "title": "Exercice 3 — Angles",
        "prompt": "Deux droites parallèles sont coupées par une sécante. Un angle vaut 48°. Donner son opposé par le sommet, son alterne-interne, son supplémentaire, en justifiant.",
        "checklist": [
          "Opposé par le sommet : 48°, ils sont égaux.",
          "Alterne-interne : 48°, droites parallèles.",
          "Supplémentaire : 180 − 48 = 132°."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "qcm",
        "natureId": "geometrie",
        "sentence": "Alternes-internes",
        "prompt": "Deux angles alternes-internes égaux permettent de conclure…",
        "options": [
          "Les droites sont perpendiculaires",
          "Les droites sont parallèles",
          "Les angles sont droits",
          "Rien"
        ],
        "answer": 1,
        "explanation": "Réciproque : alternes-internes égaux, droites parallèles."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Angle inscrit, angle au centre",
        "body": "L'essentiel : dans un cercle.\n• Angle au CENTRE : sommet au centre du cercle.\n• Angle INSCRIT : sommet sur le cercle, côtés coupant le cercle.\n• L'angle au centre vaut le DOUBLE de l'angle inscrit qui intercepte le même arc.\n• Deux angles inscrits qui interceptent le même arc sont égaux.\n• Angle inscrit interceptant un diamètre : angle droit, c'est le théorème du cercle circonscrit au triangle rectangle.\nÀ retenir : centre = double de l'inscrit, même arc.",
        "tip": "Centre double de l'inscrit."
      },
      {
        "type": "ardoise",
        "natureId": "geometrie",
        "title": "Exercice 4 — Cercle",
        "prompt": "Dans un cercle de centre O, l'angle inscrit BAC vaut 35° et intercepte le même arc que l'angle au centre BOC. Calculer BOC. Que vaut un angle inscrit interceptant un diamètre ?",
        "checklist": [
          "BOC = 2 × 35 = 70°, angle au centre double de l'inscrit.",
          "Angle inscrit interceptant un diamètre : 90°, angle droit."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 7",
        "title": "Démontrer : la méthode",
        "body": "L'essentiel : toujours le même plan.\n• 1) Ce qu'on SAIT, d'après l'énoncé ou la figure codée.\n• 2) La PROPRIÉTÉ du cours qui s'applique.\n• 3) Ce qu'on en CONCLUT.\n• Propriétés caractéristiques : diagonales se coupant en leur milieu → parallélogramme ; + égales → rectangle ; + perpendiculaires → losange ; les deux → carré.\n• Contre-exemple : pour réfuter, un seul exemple suffit.\nÀ retenir : sait, propriété, conclut. Jamais l'inverse.",
        "tip": "Sait, propriété, conclut."
      },
      {
        "type": "ardoise",
        "natureId": "geometrie",
        "title": "Exercice 5 — Démontrer dur",
        "prompt": "ABCD est un quadrilatère, [AC] et [BD] se coupent en leur milieu, AC = BD et (AC) perpendiculaire à (BD). Démontrer que ABCD est un carré, en trois étapes.",
        "checklist": [
          "Diagonales se coupant en leur milieu : ABCD est un parallélogramme.",
          "Diagonales de même longueur : c'est un rectangle.",
          "Diagonales perpendiculaires : c'est un losange. Rectangle et losange : CARRÉ."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "geometrie",
        "title": "Exercice 6 — Contre-exemple",
        "prompt": "Vrai ou faux, justifier ou donner un contre-exemple : a) Tout rectangle est un carré. b) Tout carré est un rectangle. c) Un quadrilatère avec deux angles droits est un rectangle.",
        "checklist": [
          "a) Faux : un rectangle de 3 cm sur 5 cm n'est pas un carré.",
          "b) Vrai : le carré est un rectangle particulier.",
          "c) Faux : il faut un parallélogramme avec un angle droit, deux angles droits ne suffisent pas."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      }
    ]
  },
  {
    "id": 8,
    "title": "Didactique express : l'essentiel",
    "subtitle": "Brun, Charnay, programmes et cycles, méthode marteau",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Didactique : les quatre attendus",
        "body": "L'essentiel : ce qui tombe à l'évaluation.\n• 1) Associer une activité à l'objectif du programme, extrait fourni, programmes non récités par cœur.\n• 2) Définir le problème selon Jean Brun.\n• 3) Citer les fausses représentations selon Roland Charnay.\n• 4) Citer les spécificités des programmes par cycle, 2 ou 3 caractéristiques par cycle.\nÀ retenir : objectif, Brun, Charnay, cycles. Quatre attendus.",
        "tip": "Objectif, Brun, Charnay, cycles."
      },
      {
        "type": "qcm",
        "natureId": "didactique",
        "sentence": "Attendus",
        "prompt": "À l'évaluation de didactique, on peut demander…",
        "options": [
          "De réciter les programmes par cœur",
          "D'associer une activité à un objectif du programme",
          "De résoudre une équation",
          "De construire un carré"
        ],
        "answer": 1,
        "explanation": "Objectif retrouvé dans l'extrait, pas récité."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Jean Brun : le problème",
        "body": "L'essentiel : définition par cœur, trois idées.\n• Situation initiale avec un BUT à atteindre.\n• Suite d'actions ou d'opérations à mettre en œuvre.\n• Solution qui ne saute pas aux yeux, non connue immédiatement.\n• Mais CONSTRUCTIBLE par la réflexion et l'action.\n• Un exercice d'application, au contraire, mobilise une procédure déjà connue.\nÀ retenir : but, pas immédiat, constructible.",
        "tip": "But, pas immédiat, constructible."
      },
      {
        "type": "ardoise",
        "natureId": "didactique",
        "title": "Exercice 1 — Brun",
        "prompt": "Réciter la définition de Jean Brun sur ardoise, puis dire ce qui distingue un problème d'un exercice d'application.",
        "checklist": [
          "Situation initiale, but à atteindre, suite d'actions ou d'opérations.",
          "Solution non immédiate mais constructible par réflexion et action.",
          "Exercice d'application : procédure déjà connue, solution immédiate. Problème : il faut construire la démarche."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "qcm",
        "natureId": "didactique",
        "sentence": "Brun",
        "prompt": "Dans un problème selon Brun, la solution est…",
        "options": [
          "Connue immédiatement",
          "Impossible",
          "Non immédiate mais constructible",
          "Donnée par le maître"
        ],
        "answer": 2,
        "explanation": "Constructible, pas immédiate."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Charnay : les quatre fausses représentations",
        "body": "L'essentiel : à réciter dans l'ordre.\n• 1) Un problème est forcément NUMÉRIQUE.\n• 2) Il y a toujours une solution, et le maître la connaît.\n• 3) Il faut utiliser TOUS les nombres de l'énoncé, faire des opérations.\n• 4) Il n'y a qu'UNE seule démarche possible.\n• Conséquence : l'élève cherche le calcul attendu au lieu de réfléchir au sens.\nÀ retenir : numérique, toujours une solution, tous les nombres, une seule démarche.",
        "tip": "Numérique, solution, nombres, démarche."
      },
      {
        "type": "ardoise",
        "natureId": "didactique",
        "title": "Exercice 2 — Charnay",
        "prompt": "Réciter les quatre fausses représentations de Charnay sur ardoise, sans regarder le mémo.",
        "checklist": [
          "1 Problème forcément numérique.",
          "2 Toujours une solution, connue du maître.",
          "3 Utiliser tous les nombres de l'énoncé.",
          "4 Une seule démarche possible."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "qcm",
        "natureId": "didactique",
        "sentence": "Charnay",
        "prompt": "Un élève qui additionne tous les nombres de l'énoncé illustre…",
        "options": [
          "La représentation numérique",
          "La représentation tous les nombres",
          "La représentation une seule démarche",
          "Aucune"
        ],
        "answer": 1,
        "explanation": "Utiliser tous les nombres, sans réfléchir au sens."
      },
      {
        "type": "qcm",
        "natureId": "didactique",
        "sentence": "Charnay",
        "prompt": "Un élève qui dit « il n'y a pas de solution, c'est impossible » casse quelle représentation ?",
        "options": [
          "Forcément numérique",
          "Toujours une solution connue du maître",
          "Tous les nombres",
          "Une seule démarche"
        ],
        "answer": 1,
        "explanation": "Il suppose qu'un problème a toujours une solution."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Programmes et cycles : les spécificités",
        "body": "L'essentiel : 2 ou 3 caractéristiques par cycle.\n• CYCLE 1, maternelle : découvrir les nombres, explorer formes, grandeurs et suites organisées, par la manipulation et le jeu.\n• CYCLE 2, CP-CE2 : nombres entiers, calcul posé et mental, résolution de problèmes, grandeurs et mesures, espace et géométrie.\n• CYCLE 3, CM1-6e : fractions et nombres décimaux, proportionnalité, géométrie plus formelle, organisation et gestion de données.\n• Progression : manipuler, puis calculer, puis abstraire.\nÀ retenir : cycle 1 manipuler, cycle 2 calculer, cycle 3 abstraire.",
        "tip": "Manipuler, calculer, abstraire."
      },
      {
        "type": "ardoise",
        "natureId": "didactique",
        "title": "Exercice 3 — Cycles",
        "prompt": "Donner, sur ardoise, deux caractéristiques mathématiques de chaque cycle.",
        "checklist": [
          "Cycle 1 : découvrir les nombres, explorer formes et grandeurs par manipulation.",
          "Cycle 2 : nombres entiers, calcul, résolution de problèmes.",
          "Cycle 3 : fractions et décimaux, proportionnalité, géométrie formelle."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "qcm",
        "natureId": "didactique",
        "sentence": "Cycles",
        "prompt": "Les fractions et les nombres décimaux arrivent surtout…",
        "options": [
          "En cycle 1",
          "En cycle 2",
          "En cycle 3",
          "Au collège seulement"
        ],
        "answer": 2,
        "explanation": "Cycle 3, CM1-6e."
      },
      {
        "type": "qcm",
        "natureId": "didactique",
        "sentence": "Cycles",
        "prompt": "En cycle 1, les mathématiques passent surtout par…",
        "options": [
          "Le calcul posé",
          "La manipulation et le jeu",
          "Les démonstrations",
          "Les fractions"
        ],
        "answer": 1,
        "explanation": "Manipulation, exploration, jeu."
      },
      {
        "type": "memo",
        "tag": "Mémo — Étape 8",
        "title": "Associer activité et objectif",
        "body": "L'essentiel : la méthode pour l'évaluation.\n• Lire l'activité : que font concrètement les élèves ?\n• Identifier le domaine : nombres et calculs, grandeurs et mesures, espace et géométrie, organisation de données.\n• Chercher dans l'extrait du programme l'objectif qui correspond, au bon cycle.\n• Justifier en citant l'objectif, pas en récitant tout le programme.\nÀ retenir : activité, domaine, objectif, justification.",
        "tip": "Activité, domaine, objectif."
      },
      {
        "type": "ardoise",
        "natureId": "didactique",
        "title": "Exercice 4 — Objectif",
        "prompt": "Activité : en CM1, les élèves partagent une bande de papier en quarts pour comparer des fractions. Domaine, cycle, objectif probable ? Justifier.",
        "checklist": [
          "Domaine : nombres et calculs, les fractions.",
          "Cycle 3, CM1.",
          "Objectif : comprendre et comparer des fractions simples, en s'appuyant sur une manipulation."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      },
      {
        "type": "ardoise",
        "natureId": "didactique",
        "title": "Exercice 5 — Bilan dur",
        "prompt": "Question type évaluation : « Définir le problème selon Jean Brun, citer deux fausses représentations de Charnay avec un exemple d'élève pour chacune, et donner deux spécificités du cycle 2. » Rédiger sur ardoise.",
        "checklist": [
          "Brun : but à atteindre, solution non immédiate mais constructible.",
          "Charnay 1 : utiliser tous les nombres, exemple l'élève qui additionne tout.",
          "Charnay 2 : une seule démarche, exemple l'élève qui cherche le calcul attendu.",
          "Cycle 2 : nombres entiers et calcul, résolution de problèmes."
        ],
        "tip": "Écris tout sur ton ardoise, puis affiche la correction."
      }
    ]
  }
];
const EXAM_BANK_L2 = [
  {
    "natureId": "fractions",
    "sentence": "15/12",
    "target": "15/12",
    "prompt": "Simplifier 15/12 en fraction irréductible.",
    "options": [
      "3/4",
      "5/4",
      "15/12",
      "4/5"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "15/12 = (5×3)/(4×3) = 5/4.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "didactique",
    "sentence": "Jean Brun",
    "target": "Jean Brun",
    "prompt": "Selon Jean Brun, un problème est…",
    "options": [
      "un exercice de calcul rapide",
      "une situation avec un but, dont la solution n’est pas immédiate mais constructible",
      "une question dont on connaît déjà la réponse",
      "un énoncé avec des nombres"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Brun : situation initiale avec un but, suite d’actions ou d’opérations, solution non immédiate mais constructible.\n\nRaisonnement : 1) repère de quel auteur ou de quel attendu parle la question ; 2) rappelle la définition du cours ; 3) élimine ce qui la contredit.\n\nÀ retenir : Brun définit le problème, but à atteindre et solution non immédiate mais constructible ; Charnay décrit les fausses représentations ; l’objectif se retrouve dans l’extrait de programme, sans réciter les programmes par cœur."
  },
  {
    "natureId": "produit_nul",
    "sentence": "4x² − 8x = 0",
    "target": "4x² − 8x = 0",
    "prompt": "Résoudre 4x² − 8x = 0.",
    "options": [
      "x = 2 seulement",
      "x = 0 ou x = 2",
      "x = 0 ou x = −2",
      "x = 4 ou x = 8"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "4x(x − 2) = 0, donc x = 0 ou x = 2.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "fractions",
    "sentence": "120/140",
    "target": "120/140",
    "prompt": "Simplifier 120/140 en fraction irréductible.",
    "options": [
      "12/14",
      "6/7",
      "5/6",
      "60/70"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "120/140 = (120÷20)/(140÷20) = 6/7.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "didactique",
    "sentence": "Objectif du programme",
    "target": "Objectif du programme",
    "prompt": "Face à une activité de maths, l’attendu du cours est de savoir…",
    "options": [
      "réciter les programmes par cœur",
      "associer l’activité à l’objectif du programme, extrait fourni",
      "inventer un objectif",
      "éviter les programmes"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "On n’apprend pas les programmes par cœur : on retrouve l’objectif dans l’extrait fourni.\n\nRaisonnement : 1) repère de quel auteur ou de quel attendu parle la question ; 2) rappelle la définition du cours ; 3) élimine ce qui la contredit.\n\nÀ retenir : Brun définit le problème, but à atteindre et solution non immédiate mais constructible ; Charnay décrit les fausses représentations ; l’objectif se retrouve dans l’extrait de programme, sans réciter les programmes par cœur."
  },
  {
    "natureId": "produit_nul",
    "sentence": "(4x − 8)(x + 3) = 0",
    "target": "(4x − 8)(x + 3) = 0",
    "prompt": "Résoudre (4x − 8)(x + 3) = 0.",
    "options": [
      "x = 2 ou x = −3",
      "x = −2 ou x = 3",
      "x = 8 ou x = −3",
      "x = 2 ou x = 3"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "4x − 8 = 0 ou x + 3 = 0, donc x = 2 ou x = −3.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "fractions",
    "sentence": "3/5 − 2/7",
    "target": "3/5 − 2/7",
    "prompt": "Calculer 3/5 − 2/7.",
    "options": [
      "1/2",
      "11/35",
      "1/35",
      "21/35"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "3/5 − 2/7 = 21/35 − 10/35 = 11/35.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "didactique",
    "sentence": "Cycle 3",
    "target": "Cycle 3",
    "prompt": "Au cycle 3, en mathématiques, apparaissent notamment…",
    "options": [
      "les fractions et les décimaux, la proportionnalité",
      "uniquement le comptage",
      "aucun calcul",
      "seulement le jeu libre"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Cycle 3 : fractions et décimaux, proportionnalité, géométrie plus formelle.\n\nRaisonnement : 1) repère de quel auteur ou de quel attendu parle la question ; 2) rappelle la définition du cours ; 3) élimine ce qui la contredit.\n\nÀ retenir : Brun définit le problème, but à atteindre et solution non immédiate mais constructible ; Charnay décrit les fausses représentations ; l’objectif se retrouve dans l’extrait de programme, sans réciter les programmes par cœur."
  },
  {
    "natureId": "geometrie",
    "sentence": "Co-internes",
    "target": "Co-internes",
    "prompt": "Deux droites parallèles sont coupées par une sécante. Les angles co-internes, du même côté, sont…",
    "options": [
      "égaux",
      "complémentaires",
      "supplémentaires",
      "opposés par le sommet"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Les angles co-internes entre parallèles sont supplémentaires : leur somme vaut 180°.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "produit_nul",
    "sentence": "x² − 7x = 0",
    "target": "x² − 7x = 0",
    "prompt": "Résoudre x² − 7x = 0.",
    "options": [
      "x = 7 seulement",
      "x = 0 ou x = −7",
      "x = 0 ou x = 7",
      "x = 1 ou x = 7"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "x(x − 7) = 0, donc x = 0 ou x = 7.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "equations",
    "sentence": "−x + 4 ≥ 2x − 1",
    "target": "−x + 4 ≥ 2x − 1",
    "prompt": "Résoudre −x + 4 ≥ 2x − 1.",
    "options": [
      "x ≥ 5/3",
      "x ≤ 5/3",
      "x ≤ 3/5",
      "x ≥ −5/3"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "−x + 4 ≥ 2x − 1 donne 5 ≥ 3x, donc x ≤ 5/3.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "fractions",
    "sentence": "9 × (−4/5)",
    "target": "9 × (−4/5)",
    "prompt": "Calculer 9 × (−4/5).",
    "options": [
      "36/5",
      "−36/5",
      "−13/5",
      "45/4"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "9 × (−4/5) = −36/5.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "fractions",
    "sentence": "−6/7",
    "target": "−6/7",
    "prompt": "Quel est l’inverse de −6/7 ?",
    "options": [
      "6/7",
      "−7/6",
      "7/6",
      "−6/7"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "L’inverse de −6/7 est −7/6, car leur produit vaut 1.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "fractions",
    "sentence": "−2/7 ÷ 3/4",
    "target": "−2/7 ÷ 3/4",
    "prompt": "Calculer −2/7 ÷ 3/4.",
    "options": [
      "−8/21",
      "−6/28 seulement",
      "8/21",
      "−21/8"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "−2/7 ÷ 3/4 = −2/7 × 4/3 = −8/21.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "equations",
    "sentence": "Forfaits téléphoniques",
    "target": "Forfaits téléphoniques",
    "prompt": "A : 12 € + 0,10 €/min. B : 20 € + 0,05 €/min. À partir de combien de minutes B devient-il moins cher que A ?",
    "options": [
      "Plus de 80 minutes",
      "Plus de 160 minutes",
      "Plus de 200 minutes",
      "Plus de 320 minutes"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "20 + 0,05x < 12 + 0,10x donne 8 < 0,05x, donc x > 160 minutes.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "produit_nul",
    "sentence": "(2x + 10)(2x − 6) = 0",
    "target": "(2x + 10)(2x − 6) = 0",
    "prompt": "Résoudre (2x + 10)(2x − 6) = 0.",
    "options": [
      "x = 5 ou x = 3",
      "x = −5 ou x = 3",
      "x = −10 ou x = 6",
      "x = −5 ou x = −3"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "2x + 10 = 0 ou 2x − 6 = 0, donc x = −5 ou x = 3.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "fractions",
    "sentence": "19/20 − 3/4",
    "target": "19/20 − 3/4",
    "prompt": "Calculer 19/20 − 3/4.",
    "options": [
      "16/16",
      "1/5",
      "4/20 seulement",
      "22/20"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "19/20 − 3/4 = 19/20 − 15/20 = 4/20 = 1/5.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "fractions",
    "sentence": "4/5 × 5/4",
    "target": "4/5 × 5/4",
    "prompt": "Calculer 4/5 × 5/4.",
    "options": [
      "20/20 seulement",
      "1",
      "9/9 seulement",
      "16/25"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "4/5 × 5/4 = 20/20 = 1.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "fractions",
    "sentence": "−2/3 ÷ 14/−5",
    "target": "−2/3 ÷ 14/−5",
    "prompt": "Calculer −2/3 ÷ 14/−5.",
    "options": [
      "−5/21",
      "5/21",
      "28/15",
      "−28/15"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "−2/3 ÷ 14/−5 = −2/3 × −5/14 = 10/42 = 5/21.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "fractions",
    "sentence": "45/49",
    "target": "45/49",
    "prompt": "Simplifier 45/49 en fraction irréductible.",
    "options": [
      "9/10",
      "5/7",
      "45/49, déjà irréductible",
      "15/16"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "45 et 49 n’ont aucun diviseur commun autre que 1 : 45/49 est déjà irréductible.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  }
];
const EXAM_BANK_L2_S2 = [
  {
    "natureId": "equations",
    "sentence": "x + 4 = 8 − x",
    "target": "x + 4 = 8 − x",
    "prompt": "Résoudre x + 4 = 8 − x.",
    "options": [
      "x = 4",
      "x = 2",
      "x = −2",
      "x = 6"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "x + 4 = 8 − x donne 2x = 4, donc x = 2.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "femmes_maths",
    "sentence": "Effet Matilda",
    "target": "Effet Matilda",
    "prompt": "L’effet Matilda, c’est…",
    "options": [
      "la réussite des femmes en maths",
      "le travail des femmes attribué à des hommes ou passé sous silence",
      "une méthode de calcul",
      "un théorème de géométrie"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Effet Matilda : travail et découvertes des femmes attribués à des hommes, ou passés sous silence.\n\nRaisonnement : 1) rappelle le constat du cours ; 2) relie-le aux huit explications ; 3) écarte toute explication par la capacité, que le cours rejette.\n\nÀ retenir : ce n’est pas une question de capacité, mais d’accès, de reconnaissance et de modèles. L’effet Matilda attribue le travail des femmes à des hommes ou le passe sous silence."
  },
  {
    "natureId": "geometrie",
    "sentence": "Diagonales égales et milieu",
    "target": "Diagonales égales et milieu",
    "prompt": "Un quadrilatère dont les diagonales ont même longueur et se coupent en leur milieu est…",
    "options": [
      "un losange",
      "un rectangle",
      "un trapèze quelconque",
      "un parallélogramme quelconque seulement"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Diagonales se coupant en leur milieu : parallélogramme. En plus égales : rectangle.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "equations",
    "sentence": "−x + 4 = 3x − 6",
    "target": "−x + 4 = 3x − 6",
    "prompt": "Résoudre −x + 4 = 3x − 6.",
    "options": [
      "x = 2,5",
      "x = −2,5",
      "x = 5",
      "x = 1"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "−x + 4 = 3x − 6 donne 10 = 4x, donc x = 2,5.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "femmes_maths",
    "sentence": "Huit explications",
    "target": "Huit explications",
    "prompt": "Laquelle fait partie des huit explications du cours ?",
    "options": [
      "Les femmes sont moins douées",
      "L’appropriation de leur travail par des hommes",
      "Les mathématiques sont trop difficiles",
      "Le hasard"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "L’appropriation de leur travail par des hommes est l’une des huit explications. Ce n’est pas une question de capacité.\n\nRaisonnement : 1) rappelle le constat du cours ; 2) relie-le aux huit explications ; 3) écarte toute explication par la capacité, que le cours rejette.\n\nÀ retenir : ce n’est pas une question de capacité, mais d’accès, de reconnaissance et de modèles. L’effet Matilda attribue le travail des femmes à des hommes ou le passe sous silence."
  },
  {
    "natureId": "geometrie",
    "sentence": "Diagonales égales, perpendiculaires, milieu",
    "target": "Diagonales égales, perpendiculaires, milieu",
    "prompt": "Un quadrilatère dont les diagonales sont égales, perpendiculaires et se coupent en leur milieu est…",
    "options": [
      "un rectangle seulement",
      "un losange seulement",
      "un carré",
      "un trapèze isocèle"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Égales : rectangle. Perpendiculaires : losange. Les deux : carré.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "equations",
    "sentence": "Location de vélos",
    "target": "Location de vélos",
    "prompt": "Formule A : 10 € + 3 € par heure. Formule B : 4 € + 5 € par heure. Pour combien d’heures les coûts sont-ils identiques ?",
    "options": [
      "2 heures",
      "3 heures",
      "4 heures",
      "6 heures"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "10 + 3x = 4 + 5x donne 6 = 2x, donc x = 3 heures.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "fractions",
    "sentence": "−5/7 − 2/3",
    "target": "−5/7 − 2/3",
    "prompt": "Calculer −5/7 − 2/3.",
    "options": [
      "−29/21",
      "−3/10",
      "29/21",
      "−1/21"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "−5/7 − 2/3 = −15/21 − 14/21 = −29/21.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "didactique",
    "sentence": "Solution constructible",
    "target": "Solution constructible",
    "prompt": "Dire que la solution d’un problème est « constructible », c’est dire qu’elle…",
    "options": [
      "saute aux yeux",
      "peut être construite par la réflexion et l’action",
      "est donnée par le maître",
      "n’existe pas"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "La solution ne saute pas aux yeux, mais elle peut être construite par la réflexion et l’action.\n\nRaisonnement : 1) repère de quel auteur ou de quel attendu parle la question ; 2) rappelle la définition du cours ; 3) élimine ce qui la contredit.\n\nÀ retenir : Brun définit le problème, but à atteindre et solution non immédiate mais constructible ; Charnay décrit les fausses représentations ; l’objectif se retrouve dans l’extrait de programme, sans réciter les programmes par cœur."
  },
  {
    "natureId": "geometrie",
    "sentence": "Angle inscrit 30°",
    "target": "Angle inscrit 30°",
    "prompt": "Un angle inscrit vaut 30°. L’angle au centre qui intercepte le même arc vaut…",
    "options": [
      "15°",
      "30°",
      "60°",
      "150°"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "L’angle au centre vaut le double de l’angle inscrit : 2 × 30° = 60°.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "produit_nul",
    "sentence": "4x² − 36 = 0",
    "target": "4x² − 36 = 0",
    "prompt": "Résoudre 4x² − 36 = 0.",
    "options": [
      "x = 3 seulement",
      "x = 3 ou x = −3",
      "x = 9 ou x = −9",
      "x = 6 ou x = −6"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "4x² = 36 donne x² = 9, donc x = 3 ou x = −3.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "equations",
    "sentence": "5 ≤ 3x − 7",
    "target": "5 ≤ 3x − 7",
    "prompt": "Résoudre 5 ≤ 3x − 7.",
    "options": [
      "x ≤ 4",
      "x ≥ 4",
      "x ≥ −4",
      "x ≥ 2/3"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "5 ≤ 3x − 7 donne 12 ≤ 3x, donc x ≥ 4.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "equations",
    "sentence": "Léa et les cahiers",
    "target": "Léa et les cahiers",
    "prompt": "Léa a 30 €. Elle achète un stylo à 4 € et des cahiers à 5 €. Combien de cahiers peut-elle acheter au maximum ?",
    "options": [
      "4 cahiers",
      "5 cahiers",
      "6 cahiers",
      "7 cahiers"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "4 + 5x ≤ 30 donne 5x ≤ 26, donc x ≤ 5,2 : au maximum 5 cahiers.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "equations",
    "sentence": "Sortie en bus",
    "target": "Sortie en bus",
    "prompt": "Transport 180 €, entrée 6 € par élève, budget 420 €. Nombre maximal d’élèves ?",
    "options": [
      "30 élèves",
      "40 élèves",
      "60 élèves",
      "70 élèves"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "180 + 6x ≤ 420 donne 6x ≤ 240, donc x ≤ 40 élèves.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "produit_nul",
    "sentence": "(3x + 1)² = 16",
    "target": "(3x + 1)² = 16",
    "prompt": "Résoudre (3x + 1)² = 16.",
    "options": [
      "x = 1 seulement",
      "x = 1 ou x = −5/3",
      "x = 5 ou x = −5",
      "x = 1 ou x = 5/3"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "3x + 1 = 4 ou 3x + 1 = −4, donc x = 1 ou x = −5/3.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "fractions",
    "sentence": "−7/6 − 5/4",
    "target": "−7/6 − 5/4",
    "prompt": "Calculer −7/6 − 5/4.",
    "options": [
      "−29/12",
      "−2/10",
      "29/12",
      "−1/12"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "−7/6 − 5/4 = −14/12 − 15/12 = −29/12.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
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

const PHRASES_STEPS_DATA = [];
const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "produit_nul",
    "sentence": "(x − 4)(−2x + 7) = 0",
    "target": "(x − 4)(−2x + 7) = 0",
    "prompt": "Résoudre (x − 4)(−2x + 7) = 0.",
    "options": [
      "x = 4 ou x = 3,5",
      "x = −4 ou x = −3,5",
      "x = 4 ou x = −3,5",
      "x = 0 ou x = 4"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "x − 4 = 0 ou −2x + 7 = 0, donc x = 4 ou x = 3,5.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "fractions",
    "sentence": "14/−21",
    "target": "14/−21",
    "prompt": "Simplifier 14/−21 en fraction irréductible.",
    "options": [
      "2/3",
      "−3/2",
      "−2/3",
      "7/−10"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "14/−21 = −14/21 = −2/3.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "didactique",
    "sentence": "Roland Charnay",
    "target": "Roland Charnay",
    "prompt": "Laquelle est une fausse représentation selon Roland Charnay ?",
    "options": [
      "Un problème peut avoir plusieurs démarches",
      "Il faut utiliser tous les nombres de l’énoncé",
      "Un problème peut ne pas être numérique",
      "On peut chercher par essais"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Charnay : croire qu’il faut utiliser tous les nombres de l’énoncé est une fausse représentation.\n\nRaisonnement : 1) repère de quel auteur ou de quel attendu parle la question ; 2) rappelle la définition du cours ; 3) élimine ce qui la contredit.\n\nÀ retenir : Brun définit le problème, but à atteindre et solution non immédiate mais constructible ; Charnay décrit les fausses représentations ; l’objectif se retrouve dans l’extrait de programme, sans réciter les programmes par cœur."
  },
  {
    "natureId": "produit_nul",
    "sentence": "9x² − 25 = 0",
    "target": "9x² − 25 = 0",
    "prompt": "Résoudre 9x² − 25 = 0.",
    "options": [
      "x = 5/3 seulement",
      "x = 25/9 ou x = −25/9",
      "x = 5/3 ou x = −5/3",
      "x = 3/5 ou x = −3/5"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "(3x − 5)(3x + 5) = 0, donc x = 5/3 ou x = −5/3.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "fractions",
    "sentence": "1/2 + 2/3",
    "target": "1/2 + 2/3",
    "prompt": "Calculer 1/2 + 2/3.",
    "options": [
      "3/5",
      "7/6",
      "3/6",
      "5/6"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "1/2 + 2/3 = 3/6 + 4/6 = 7/6.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "didactique",
    "sentence": "Cycle 1",
    "target": "Cycle 1",
    "prompt": "Au cycle 1, en mathématiques, on privilégie…",
    "options": [
      "les fractions et les décimaux",
      "manipuler, découvrir les nombres, explorer formes et grandeurs",
      "la géométrie formelle",
      "la proportionnalité"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Cycle 1 : manipuler, découvrir les nombres, explorer formes et grandeurs.\n\nRaisonnement : 1) repère de quel auteur ou de quel attendu parle la question ; 2) rappelle la définition du cours ; 3) élimine ce qui la contredit.\n\nÀ retenir : Brun définit le problème, but à atteindre et solution non immédiate mais constructible ; Charnay décrit les fausses représentations ; l’objectif se retrouve dans l’extrait de programme, sans réciter les programmes par cœur."
  },
  {
    "natureId": "produit_nul",
    "sentence": "(x − 6)(2x + 7) = 0",
    "target": "(x − 6)(2x + 7) = 0",
    "prompt": "Résoudre (x − 6)(2x + 7) = 0.",
    "options": [
      "x = 6 ou x = 3,5",
      "x = −6 ou x = −3,5",
      "x = 6 ou x = −3,5",
      "x = 6 ou x = −7"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "x − 6 = 0 ou 2x + 7 = 0, donc x = 6 ou x = −3,5.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "equations",
    "sentence": "Billets de cinéma",
    "target": "Billets de cinéma",
    "prompt": "Quatre adultes et six enfants paient 74 €. Le billet adulte coûte 5 € de plus que le billet enfant. Quel est le prix de chaque billet ?",
    "options": [
      "Enfant 4 €, adulte 9 €",
      "Enfant 5,40 €, adulte 10,40 €",
      "Enfant 5 €, adulte 10 €",
      "Enfant 10,40 €, adulte 5,40 €"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "6x + 4(x + 5) = 74 donne 10x + 20 = 74, donc x = 5,40 : enfant 5,40 €, adulte 10,40 €.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "fractions",
    "sentence": "2/7 × 4/3",
    "target": "2/7 × 4/3",
    "prompt": "Calculer 2/7 × 4/3.",
    "options": [
      "6/10",
      "8/21",
      "8/10",
      "21/8"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "2/7 × 4/3 = 8/21.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "didactique",
    "sentence": "Fausse représentation",
    "target": "Fausse représentation",
    "prompt": "Laquelle est une fausse représentation selon Charnay ?",
    "options": [
      "Un problème est forcément numérique",
      "Un problème peut se résoudre de plusieurs façons",
      "Un problème peut ne pas avoir de solution",
      "Un problème peut être géométrique"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Charnay : croire qu’un problème est forcément numérique est une fausse représentation.\n\nRaisonnement : 1) repère de quel auteur ou de quel attendu parle la question ; 2) rappelle la définition du cours ; 3) élimine ce qui la contredit.\n\nÀ retenir : Brun définit le problème, but à atteindre et solution non immédiate mais constructible ; Charnay décrit les fausses représentations ; l’objectif se retrouve dans l’extrait de programme, sans réciter les programmes par cœur."
  },
  {
    "natureId": "geometrie",
    "sentence": "Somme des angles d’un quadrilatère",
    "target": "Somme des angles d’un quadrilatère",
    "prompt": "Quelle est la somme des angles d’un quadrilatère ?",
    "options": [
      "180°",
      "270°",
      "360°",
      "540°"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "La somme des angles d’un quadrilatère vaut 360°.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "produit_nul",
    "sentence": "25 − (2x + 1)² = 0",
    "target": "25 − (2x + 1)² = 0",
    "prompt": "Résoudre 25 − (2x + 1)² = 0.",
    "options": [
      "x = 2 ou x = −3",
      "x = 5 ou x = −5",
      "x = 2 ou x = 3",
      "x = −2 ou x = 3"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "(5 − (2x + 1))(5 + (2x + 1)) = (4 − 2x)(6 + 2x) = 0, donc x = 2 ou x = −3.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "produit_nul",
    "sentence": "x² − 8x + 9 = 9",
    "target": "x² − 8x + 9 = 9",
    "prompt": "Résoudre x² − 8x + 9 = 9.",
    "options": [
      "x = 8 seulement",
      "x = 0 ou x = 8",
      "x = 0 ou x = −8",
      "x = 1 ou x = 9"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "x² − 8x = 0 donne x(x − 8) = 0, donc x = 0 ou x = 8.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "produit_nul",
    "sentence": "9x² − 20 = 5",
    "target": "9x² − 20 = 5",
    "prompt": "Résoudre 9x² − 20 = 5.",
    "options": [
      "x = 5/3 ou x = −5/3",
      "x = 25/9 seulement",
      "x = 5/3 seulement",
      "x = 3/5 ou x = −3/5"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "9x² = 25 donne x² = 25/9, donc x = 5/3 ou x = −5/3.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "fractions",
    "sentence": "Pain 3/10, carotte 4/5",
    "target": "Pain 3/10, carotte 4/5",
    "prompt": "Le pain contient 3/10 d’eau et la carotte 4/5. Lequel contient la plus grande proportion d’eau ?",
    "options": [
      "Le pain",
      "La carotte",
      "Autant l’un que l’autre",
      "On ne peut pas comparer"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "4/5 = 8/10, donc la carotte contient plus d’eau que le pain (3/10).\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "equations",
    "sentence": "6x + 9 ≥ 2x − 3",
    "target": "6x + 9 ≥ 2x − 3",
    "prompt": "Résoudre 6x + 9 ≥ 2x − 3.",
    "options": [
      "x ≥ 3",
      "x ≥ −3",
      "x ≤ −3",
      "x ≥ −12"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "6x + 9 ≥ 2x − 3 donne 4x ≥ −12, donc x ≥ −3.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "equations",
    "sentence": "x + 5 ≤ 3x − 7",
    "target": "x + 5 ≤ 3x − 7",
    "prompt": "Résoudre x + 5 ≤ 3x − 7.",
    "options": [
      "x ≤ 6",
      "x ≥ 6",
      "x ≥ −6",
      "x ≥ 1"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "x + 5 ≤ 3x − 7 donne 12 ≤ 2x, donc x ≥ 6.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "equations",
    "sentence": "Nombre pensé",
    "target": "Nombre pensé",
    "prompt": "Je pense à un nombre. Si je lui ajoute 8, j’obtiens un résultat strictement supérieur à 20. Quels nombres ai-je pu choisir ?",
    "options": [
      "x > 12",
      "x < 12",
      "x ≥ 12",
      "x > 28"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "x + 8 > 20 donne x > 12.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "equations",
    "sentence": "3x + 4 = 19",
    "target": "3x + 4 = 19",
    "prompt": "Résoudre 3x + 4 = 19.",
    "options": [
      "x = 5",
      "x = 15",
      "x = 23/3",
      "x = −5"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "3x + 4 = 19 donne 3x = 15, donc x = 5.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "equations",
    "sentence": "5x = 2x + 15",
    "target": "5x = 2x + 15",
    "prompt": "Résoudre 5x = 2x + 15.",
    "options": [
      "x = 3",
      "x = 5",
      "x = 15/7",
      "x = −5"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "5x = 2x + 15 donne 3x = 15, donc x = 5.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  }
];
const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "geometrie",
    "sentence": "Parallélogramme, angle 110°",
    "target": "Parallélogramme, angle 110°",
    "prompt": "Dans un parallélogramme, un angle vaut 110°. Que valent l’angle opposé et les angles adjacents ?",
    "options": [
      "Opposé 70°, adjacents 110°",
      "Opposé 110°, adjacents 70°",
      "Tous 110°",
      "Opposé 110°, adjacents 110°"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Angles opposés égaux : 110°. Angles adjacents supplémentaires : 180 − 110 = 70°.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "equations",
    "sentence": "5 + 4x = 3x − 7",
    "target": "5 + 4x = 3x − 7",
    "prompt": "Résoudre 5 + 4x = 3x − 7.",
    "options": [
      "x = −2",
      "x = 12",
      "x = −12",
      "x = −1"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "5 + 4x = 3x − 7 donne x = −12.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "femmes_maths",
    "sentence": "Absence de modèles",
    "target": "Absence de modèles",
    "prompt": "Pourquoi l’absence de modèles est-elle un problème, selon le cours ?",
    "options": [
      "Les filles se projettent moins, donc moins de vocations",
      "Les modèles sont interdits",
      "Cela ne change rien",
      "Les garçons en profitent"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Sans modèles visibles, les filles se projettent moins : c’est un cercle vicieux.\n\nRaisonnement : 1) rappelle le constat du cours ; 2) relie-le aux huit explications ; 3) écarte toute explication par la capacité, que le cours rejette.\n\nÀ retenir : ce n’est pas une question de capacité, mais d’accès, de reconnaissance et de modèles. L’effet Matilda attribue le travail des femmes à des hommes ou le passe sous silence."
  },
  {
    "natureId": "geometrie",
    "sentence": "Diagonales perpendiculaires et milieu",
    "target": "Diagonales perpendiculaires et milieu",
    "prompt": "Un quadrilatère dont les diagonales sont perpendiculaires et se coupent en leur milieu est…",
    "options": [
      "un rectangle",
      "un losange",
      "un carré forcément",
      "un trapèze"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Diagonales se coupant en leur milieu : parallélogramme. En plus perpendiculaires : losange.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "equations",
    "sentence": "Paul et sa sœur",
    "target": "Paul et sa sœur",
    "prompt": "Paul a 5 ans de plus que sa sœur. Ensemble, ils ont 29 ans. Quel âge a chacun ?",
    "options": [
      "Sœur 12 ans, Paul 17 ans",
      "Sœur 17 ans, Paul 12 ans",
      "Sœur 14 ans, Paul 15 ans",
      "Sœur 10 ans, Paul 19 ans"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Si la sœur a x ans, x + (x + 5) = 29, donc x = 12 et Paul a 17 ans.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "femmes_maths",
    "sentence": "Constat de départ",
    "target": "Constat de départ",
    "prompt": "Le constat de départ du cours est que les femmes sont…",
    "options": [
      "majoritaires dans les listes de mathématiciens célèbres",
      "très peu présentes dans les listes de mathématiciens célèbres",
      "absentes des cours de maths",
      "toutes reconnues à égalité"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Les femmes sont très peu présentes dans les listes de mathématiciens célèbres, et le cours en cherche les explications.\n\nRaisonnement : 1) rappelle le constat du cours ; 2) relie-le aux huit explications ; 3) écarte toute explication par la capacité, que le cours rejette.\n\nÀ retenir : ce n’est pas une question de capacité, mais d’accès, de reconnaissance et de modèles. L’effet Matilda attribue le travail des femmes à des hommes ou le passe sous silence."
  },
  {
    "natureId": "geometrie",
    "sentence": "Alternes-internes",
    "target": "Alternes-internes",
    "prompt": "Deux droites parallèles sont coupées par une sécante. Les angles alternes-internes sont…",
    "options": [
      "supplémentaires",
      "égaux",
      "complémentaires",
      "opposés par le sommet"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Entre parallèles, les angles alternes-internes sont égaux.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "produit_nul",
    "sentence": "3x(x − 4) = 0",
    "target": "3x(x − 4) = 0",
    "prompt": "Résoudre 3x(x − 4) = 0.",
    "options": [
      "x = 4 seulement",
      "x = 0 ou x = 4",
      "x = 3 ou x = 4",
      "x = 0 ou x = −4"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "3x = 0 ou x − 4 = 0, donc x = 0 ou x = 4.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  },
  {
    "natureId": "equations",
    "sentence": "2x + 4 < 7 − x",
    "target": "2x + 4 < 7 − x",
    "prompt": "Résoudre 2x + 4 < 7 − x.",
    "options": [
      "x < 1",
      "x > 1",
      "x < 3",
      "x ≤ 1"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "2x + 4 < 7 − x donne 3x < 3, donc x < 1.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "fractions",
    "sentence": "7/11 × 22",
    "target": "7/11 × 22",
    "prompt": "Calculer 7/11 × 22.",
    "options": [
      "14",
      "7/2",
      "154/11 seulement",
      "11/7"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "7/11 × 22 = 7 × 2 = 14.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "didactique",
    "sentence": "Associer activité et objectif",
    "target": "Associer activité et objectif",
    "prompt": "On te donne une activité et un extrait de programme. Que dois-tu faire ?",
    "options": [
      "Choisir l’objectif qui correspond à l’activité",
      "Réciter tout le programme",
      "Changer l’activité",
      "Ignorer l’extrait"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "L’attendu est d’associer l’activité à l’objectif du programme, à partir de l’extrait fourni.\n\nRaisonnement : 1) repère de quel auteur ou de quel attendu parle la question ; 2) rappelle la définition du cours ; 3) élimine ce qui la contredit.\n\nÀ retenir : Brun définit le problème, but à atteindre et solution non immédiate mais constructible ; Charnay décrit les fausses représentations ; l’objectif se retrouve dans l’extrait de programme, sans réciter les programmes par cœur."
  },
  {
    "natureId": "geometrie",
    "sentence": "Trapèze",
    "target": "Trapèze",
    "prompt": "Un trapèze est un quadrilatère qui a…",
    "options": [
      "quatre côtés égaux",
      "deux côtés parallèles",
      "quatre angles droits",
      "des diagonales perpendiculaires"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Un trapèze a deux côtés parallèles.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "geometrie",
    "sentence": "Diagonales égales",
    "target": "Diagonales égales",
    "prompt": "Un quadrilatère a des diagonales de même longueur. Peut-on conclure que c’est un rectangle ?",
    "options": [
      "Oui, toujours",
      "Non, pas sans autre information",
      "Oui, si c’est un trapèze",
      "Non, c’est forcément un losange"
    ],
    "answer": 1,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "Non : un trapèze isocèle a aussi des diagonales égales. Il faut en plus qu’elles se coupent en leur milieu.\n\nRaisonnement : 1) repère la figure ou la configuration ; 2) cite la propriété du cours ; 3) applique-la aux valeurs données ; 4) conclus.\n\nÀ retenir : parallélogramme, angles opposés égaux et adjacents supplémentaires ; diagonales qui se coupent en leur milieu, plus égales pour le rectangle, plus perpendiculaires pour le losange, les deux pour le carré ; entre parallèles, alternes-internes égaux et co-internes supplémentaires."
  },
  {
    "natureId": "fractions",
    "sentence": "18/20",
    "target": "18/20",
    "prompt": "La laitue contient 18/20 d’eau. Quelle proportion cela représente-t-il ?",
    "options": [
      "18 %",
      "80 %",
      "90 %",
      "20 %"
    ],
    "answer": 2,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "18/20 = 9/10 = 90 %.\n\nÉtapes de calcul : 1) repère l’opération ; 2) applique la règle des fractions ; 3) calcule numérateur et dénominateur ; 4) simplifie le résultat et vérifie le signe.\n\nÀ retenir : pour additionner ou soustraire, on met au même dénominateur ; pour multiplier, on multiplie numérateurs et dénominateurs ; pour diviser, on multiplie par l’inverse ; on simplifie à la fin et on surveille le signe."
  },
  {
    "natureId": "equations",
    "sentence": "x + 5 < 7",
    "target": "x + 5 < 7",
    "prompt": "Résoudre x + 5 < 7.",
    "options": [
      "x < 2",
      "x > 2",
      "x < 12",
      "x ≤ 2"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "x + 5 < 7 donne x < 2.\n\nÉtapes de calcul : 1) regroupe les termes en x d’un côté et les nombres de l’autre ; 2) divise par le coefficient de x ; 3) vérifie le sens de l’inégalité s’il y en a une ; 4) conclus avec la valeur ou l’intervalle.\n\nÀ retenir : on isole l’inconnue en faisant la même opération des deux côtés. Pour une inéquation, multiplier ou diviser par un nombre négatif inverse le sens de l’inégalité. Dans un problème, on nomme l’inconnue, on traduit, on résout, puis on répond avec l’unité."
  },
  {
    "natureId": "produit_nul",
    "sentence": "2x² − 8x + 6 = 10",
    "target": "2x² − 8x + 6 = 10",
    "prompt": "Résoudre 2x² − 8x + 6 = 10, équivalente à (2x − 2)(x − 3) = 0.",
    "options": [
      "x = 1 ou x = 3",
      "x = −1 ou x = −3",
      "x = 2 ou x = 3",
      "x = 1 ou x = −3"
    ],
    "answer": 0,
    "hint": "Refais le calcul sur ton ardoise, étape par étape.",
    "expRight": "2x − 2 = 0 ou x − 3 = 0, donc x = 1 ou x = 3.\n\nÉtapes de calcul : 1) mets l’équation sous forme de produit égal à zéro ; 2) écris chaque facteur égal à zéro ; 3) résous chaque petite équation ; 4) donne toutes les solutions.\n\nÀ retenir : un produit est nul si et seulement si l’un de ses facteurs est nul. On factorise d’abord si nécessaire, puis on résout chaque facteur égal à zéro, sans oublier les deux solutions quand elles existent."
  }
];;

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


let mqttLoaderPromise = null;
function loadMqtt() {
  if (window.mqtt) return Promise.resolve(window.mqtt);
  if (mqttLoaderPromise) return mqttLoaderPromise;
  mqttLoaderPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';
    s.onload = () => window.mqtt ? resolve(window.mqtt) : reject(new Error('mqtt'));
    s.onerror = () => { mqttLoaderPromise = null; reject(new Error('mqtt')); };
    document.head.appendChild(s);
  });
  return mqttLoaderPromise;
}
let sharedMqttClient = null;
async function getMqttClient() {
  const mqtt = await loadMqtt();
  if (sharedMqttClient && sharedMqttClient.connected) return sharedMqttClient;
  const client = mqtt.connect('wss://public.cloud.shiftr.io:443', { username: 'public', password: 'public', clientId: 'gm_' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 8000 });
  sharedMqttClient = client;
  await new Promise((resolve, reject) => { client.once('connect', resolve); client.once('error', reject); setTimeout(() => reject(new Error('mqtt timeout')), 9000); });
  return client;
}
async function subscribeRelay(topic, cryptoKey, onPayload) {
  const client = await getMqttClient();
  const fullTopic = 'gm-key-relay/' + topic;
  client.subscribe(fullTopic);
  const handler = async (tpc, msg) => {
    if (tpc !== fullTopic) return;
    const payload = await decryptRelayMessage(cryptoKey, msg.toString());
    if (payload) onPayload(payload);
  };
  client.on('message', handler);
  return { close: () => { try { client.unsubscribe(fullTopic); client.removeListener('message', handler); } catch {} } };
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const client = await getMqttClient();
  await new Promise((resolve, reject) => client.publish('gm-key-relay/' + topic, body, { qos: 1 }, (e) => e ? reject(e) : resolve()));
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

  const naturesSpec = `ÉVALUATION DE MATHÉMATIQUES, chapitres du partiel uniquement :
- Fractions, équations, inéquations, équation produit nul, géométrie quadrilatères et angles, didactique des mathématiques, femmes dans les mathématiques.
- INTERDIT : ensembles de nombres, numération, racines carrées, développement et factorisation isolés.
- Exercices repris des polycopiés et documents vus en classe, mêmes consignes et mêmes types de valeurs, un peu plus durs mais pas trop. N'invente aucun chapitre.
- Fractions, équations, inéquations et produit nul : exercice complet à faire sur ardoise, natureId "fractions", "equations" ou "produit_nul". QCM uniquement pour géométrie, didactique et femmes dans les mathématiques, natureId "geometrie", "didactique" ou "femmes_maths".
- Correction détaillée obligatoire dans "expRight" : calcul étape par étape, puis étapes numérotées, puis rappel de cours "À retenir".
- Notation Unicode uniquement : ×, ², ≤, ≥. Jamais de LaTeX.
- "target" EXACTEMENT dans "sentence", "prompt" explicite et court, calcul exact vérifié.`;

  const phrasesSpec = `BILAN TYPE ÉVALUATION DE MATHÉMATIQUES, chapitres du partiel uniquement :
- Fractions, équations, inéquations, équation produit nul, géométrie quadrilatères et angles, didactique des mathématiques, femmes dans les mathématiques.
- INTERDIT : ensembles de nombres, numération, racines carrées, développement et factorisation isolés, questions "axes" de classement.
- Exercices repris des polycopiés et documents vus en classe, mêmes consignes et mêmes types de valeurs, un peu plus durs mais pas trop.
- Fractions, équations, inéquations et produit nul en exercice ardoise ; QCM uniquement géométrie, didactique, femmes dans les mathématiques.
- Correction détaillée obligatoire dans "expRight" : calcul étape par étape, étapes numérotées, rappel de cours "À retenir".
- Notation Unicode, jamais de LaTeX.`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 exercices exclusivement sur les chapitres du partiel de maths, ardoise pour les calculs, QCM seulement géométrie, didactique et femmes dans les mathématiques.\n${naturesSpec}`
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
    subtitle: 'Fractions, équations, inéquations, produit nul, géométrie, didactique, femmes dans les mathématiques.',
  },
  {
    id: 'phrases',
    title: 'Bilan type évaluation',
    subtitle: 'Exercices mélangés repris des polycopiés vus en classe, chapitres du partiel uniquement.',
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Toutes les matières mélangées, comme lundi après-midi.'
  }
];

export default function App() {
  const [topic, setTopic] = useState('natures');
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
            
            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      Parcours : Tous les maths
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      Un rappel, puis les exercices de Moodle, à faire sur ardoise.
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



const EXAM_ARDOISE_NATURES = new Set(['fractions', 'equations', 'produit_nul']);
function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (EXAM_ARDOISE_NATURES.has(item.natureId)) return ans === true;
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
  const [showCorrection, setShowCorrection] = useState(false);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
    setShowCorrection(false);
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
      setShowCorrection(false);
      if (correctionMode === 'immediate' && !EXAM_ARDOISE_NATURES.has(q.natureId)) {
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
    setShowCorrection(false);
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
      if (EXAM_ARDOISE_NATURES.has(q.natureId)) return;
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
                  const userLabel = EXAM_ARDOISE_NATURES.has(item.natureId)
                    ? (answers[i] ? "J'avais bon" : "Je m'étais trompé")
                    : isAxes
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
                      <p className="text-xs text-stone-600 whitespace-pre-line">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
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

              {EXAM_ARDOISE_NATURES.has(q.natureId) ? (
                <div className="space-y-4">
                  <p className="text-center text-sm text-stone-500">Fais l'exercice sur ton ardoise, puis affiche la correction et vérifie toi-même si tu avais bon.</p>
                  {!showCorrection ? (
                    <button
                      type="button"
                      onClick={() => setShowCorrection(true)}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Afficher la correction
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5 space-y-2 text-sm">
                        <div className="text-xs font-semibold text-emerald-700">Correction : {q.options[q.answer]}</div>
                        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed whitespace-pre-line">{q.expRight}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => advanceWithAnswer(true, true, "J'avais bon", q.options[q.answer])}
                          className="py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition active:scale-[0.98]"
                        >
                          J'avais bon
                        </button>
                        <button
                          type="button"
                          onClick={() => advanceWithAnswer(false, false, "Je m'étais trompé", q.options[q.answer])}
                          className="py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition active:scale-[0.98]"
                        >
                          Je m'étais trompé
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : q.type === 'axes' ? (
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
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice de maths, si tu veux comprendre une correction ou t\'entraîner sur un point précis. Demande-moi un exercice, je te donne l\'énoncé, tu cherches sur ton ardoise, puis je te donne la réponse détaillée.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice de maths, si tu veux comprendre une correction ou t\'entraîner sur un point précis. Demande-moi un exercice, je te donne l\'énoncé, tu cherches sur ton ardoise, puis je te donne la réponse détaillée.' }]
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
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser les mathématiques pour son partiel, à partir de son cours.

RÉFÉRENTIEL EXACT DU COURS :
- Fractions : égalité, simplification, addition, soustraction, multiplication, division par l'inverse.
- Équations et inéquations du premier degré ; diviser par un négatif renverse l'inégalité.
- Équation produit nul : un produit est nul si l'un de ses facteurs est nul ; équation du second degré ramenée à un produit nul.
- Géométrie : parallélogramme, rectangle, losange, carré, trapèze ; diagonales ; angles supplémentaires, complémentaires, opposés par le sommet, alternes-internes ; angle au centre double de l'angle inscrit.
- Didactique : problème selon Jean Brun ; fausses représentations selon Roland Charnay ; programmes et cycles 1, 2, 3.
- Femmes dans les mathématiques : effet Matilda, invisibilisation, accès à l'éducation, absence de modèles.
- Rappel : développement, factorisation, identités remarquables.
${errorsSummary}

PROTOCOLE D'EXERCICE DE MATHS :
Dès que l'élève te demande un exercice ou de s'entraîner, propose UN énoncé complet et clair, comme à l'évaluation, avec toutes les valeurs et informations nécessaires. L'élève cherche sur son ardoise. Ne donne PAS la réponse tout de suite : attends qu'il te la demande ou te montre son résultat, puis donne la correction détaillée, une ligne par calcul, en expliquant le piège éventuel. Pour la didactique et les femmes dans les mathématiques, un QCM court est adapté. Jamais de QCM pour les calculs.
N'utilise jamais LaTeX : écris les mathématiques en texte simple avec ×, ÷, √, ², ≤, ≥.`;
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
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant maths</span>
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
      subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.type === 'REQUEST_KEY') handleIncomingRequest(payload.reqId, payload.deviceName, null);
      }).then((sub) => { hostEsRef.current = sub; }).catch(() => {});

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
      const sub = await subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.reqId && payload.reqId !== reqId) return;
        if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) finishSuccess(payload.apiKey);
        else if (payload.type === 'REJECTED') finishRejected();
      });
      clientEsRef.current = sub;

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
