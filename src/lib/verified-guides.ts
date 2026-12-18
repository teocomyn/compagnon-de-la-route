import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const verifiedGuidesReviewedAtIso = "2026-08-25";

export type GuideTable = {
  caption: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type VerifiedGuide = {
  slug: string;
  eyebrow: string;
  title: string;
  /** Titre affiché dans les résultats de recherche quand le H1 est trop long ou trop générique. */
  metaTitle?: string;
  description: string;
  /** Les sections sont des questions : elles alimentent aussi le schéma FAQPage. */
  faqFromSections?: boolean;
  /** Dossier long (content/articles/<slug>.mdx) affiché comme corps du guide. */
  dossierSlug?: string;
  /** Date de la dernière modification du contenu, quand elle suit la relecture des sources. */
  updatedAtIso?: string;
  summary: readonly string[];
  sections: readonly {
    title: string;
    paragraphs?: readonly string[];
    bullets?: readonly string[];
    table?: GuideTable;
  }[];
  notice: string;
  sources: readonly {
    label: string;
    url: string;
    detail: string;
  }[];
  reviewedAt: string;
  reviewedAtIso?: string;
  nextReviewAt?: string;
  relatedLinks?: readonly {
    href: string;
    label: string;
    description: string;
  }[];
  faqs?: readonly {
    question: string;
    answer: string;
  }[];
};

export const verifiedGuides = {
  financing: {
    slug: "financement-formation-conducteur-voyageurs",
    eyebrow: "Guide financement",
    title: "Financer une formation de conducteur de voyageurs",
    description:
      "Conducteur de bus ou de car : CPF, France Travail, employeur ou OPCO, les pistes à vérifier et les justificatifs à obtenir avant de commencer.",
    summary: [
      "L’éligibilité et le montant mobilisable se vérifient sur les services officiels, pour une offre de formation précise. Avec le CPF, une participation de 150 € reste à payer, sauf exonération.",
      "Une demande d’AIF est étudiée par France Travail au regard du projet de retour à l’emploi ; elle peut être acceptée ou refusée.",
      "Une prise en charge n’est acquise qu’après confirmation écrite du financeur.",
    ],
    dossierSlug: "financer-formation-conducteur-bus",
    updatedAtIso: "2026-12-18",
    sections: [],
    notice:
      "Compagnon de la Route étudie les possibilités avec le candidat, sans garantir l’acceptation d’un financement ni l’absence de reste à charge.",
    sources: [
      {
        label: "Service Public : Compte personnel de formation",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10705",
        detail: "Règles du CPF, formations accessibles et cas des permis du groupe lourd.",
      },
      {
        label: "France Travail : Aide individuelle à la formation",
        url: "https://www.francetravail.fr/candidat/en-formation/mes-aides-financieres/laide-individuelle-a-la-formatio.html",
        detail: "Bénéficiaires, cohérence avec le projet professionnel et traitement du devis.",
      },
      {
        label: "Mon Compte Formation",
        url: "https://www.moncompteformation.gouv.fr/",
        detail: "Consultation des droits et recherche d’une offre éligible.",
      },
      {
        label: "France Travail : comment financer ma formation",
        url: "https://www.francetravail.fr/candidat/en-formation/mes-aides-financieres/jai-repere-des-formations-intere.html",
        detail: "Financeurs et familles de dispositifs.",
      },
      {
        label: "Mon Compte Formation : projet de loi de finances 2027",
        url: "https://www.moncompteformation.gouv.fr/espace-public/evolution-des-regles-dutilisation-du-cpf-compter-du-2-octobre-2026",
        detail: "Évolution envisagée de la participation au 2 octobre 2026.",
      },
      {
        label: "Ministère du Travail : Qualiopi",
        url: "https://travail-emploi.gouv.fr/qualiopi-marque-de-certification-qualite-des-prestataires-de-formation",
        detail: "Portée de la certification qualité et accès aux fonds publics ou mutualisés.",
      },
      {
        label: "Mon Compte Formation : participation financière et exonérations",
        url: "https://www.moncompteformation.gouv.fr/espace-public/je-pense-ne-pas-etre-concerne-par-la-participation-financiere-obligatoire",
        detail: "Montant de 150 € depuis le 1er avril 2026 et cas de dispense.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  career: {
    slug: "metier-conducteur-de-car-debouches",
    eyebrow: "Guide métier",
    title: "Conducteur de bus ou d’autocar : métier et débouchés",
    description:
      "Missions, environnements de travail, contraintes horaires et évolutions possibles dans le transport de voyageurs.",
    summary: [
      "Le métier ne se limite pas à la conduite : contrôles de sécurité, accueil, information et gestion des incidents en font partie.",
      "Les postes existent sur des lignes urbaines, interurbaines, scolaires, des navettes, du transport à la demande ou du tourisme.",
      "Les besoins réels, horaires et contrats varient selon le territoire et l’employeur ; une formation ne garantit pas une embauche.",
    ],
    dossierSlug: "metier-avenir-recrute",
    updatedAtIso: "2026-12-18",
    sections: [],
    notice:
      "Les débouchés présentés décrivent le métier au niveau national. Ils ne constituent ni une offre d’emploi ni une garantie de recrutement à l’issue d’un parcours.",
    sources: [
      {
        label: "France Compétences : RNCP37878",
        url: "https://www.francecompetences.fr/recherche/rncp/37878/",
        detail: "Activités, compétences, conditions d’exercice et types d’emplois accessibles.",
      },
      {
        label: "Onisep : Conducteur de bus ou d’autocar",
        url: "https://www.onisep.fr/ressources/univers-metier/metiers/conducteur-conductrice-de-bus-ou-d-autocar",
        detail: "Présentation du métier, compétences attendues et conditions de travail.",
      },
      {
        label: "France Travail : Besoins en main-d’œuvre",
        url: "https://statistiques.francetravail.org/bmo",
        detail: "Exploration des projets de recrutement par métier et par territoire.",
      },
      {
        label: "France Travail : fiche ROME N4103",
        url: "https://www.francetravail.fr/files/live/sites/grand-est/files/20190318_N4103.pdf",
        detail: "Appellations et accès au métier.",
      },
      {
        label: "Ministère chargé des Transports : formation des conducteurs",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/formation-conducteurs-du-transport-routier",
        detail: "Qualification initiale et formation continue.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  license: {
    slug: "permis-d-conducteur-professionnel",
    eyebrow: "Guide permis D",
    title: "Permis bus (permis D) : âge, visite médicale et épreuves",
    description:
      "Permis bus ou car (catégorie D) : véhicules autorisés, âge, visite médicale, épreuves et qualifications à ajouter avant de conduire des voyageurs.",
    updatedAtIso: "2026-12-18",
    summary: [
      "Le permis D, souvent appelé « permis bus » ou « permis car », autorise la conduite d’un véhicule de transport de personnes comportant plus de neuf places assises, conducteur compris.",
      "L’âge minimal est en principe de 24 ans, avec des exceptions dans le cadre de certaines formations professionnelles de conducteur.",
      "Le permis D seul ne résume pas toutes les conditions d’exercice professionnel : qualification initiale, FCO et aptitude médicale doivent aussi être vérifiées.",
    ],
    sections: [
      {
        title: "Ce que permet le permis bus (catégorie D)",
        paragraphs: [
          "Service Public indique que le permis D concerne les véhicules affectés au transport de personnes comportant plus de neuf places assises, conducteur compris. Il permet également de tracter une remorque dont le poids total autorisé en charge ne dépasse pas 750 kg. Au-delà, la catégorie DE peut être nécessaire.",
          "Cette catégorie de permis est une autorisation de conduite. Elle ne constitue pas, à elle seule, une qualification professionnelle complète pour exercer comme conducteur de voyageurs.",
        ],
      },
      {
        title: "Âge, permis préalable et aptitude médicale",
        paragraphs: [
          "Pour passer le permis D, il faut notamment détenir le permis B. L’âge minimal est en principe de 24 ans, sauf dans le cadre de certaines formations professionnelles de conducteur, notamment un CAP, un baccalauréat professionnel ou un titre professionnel prévu par la réglementation.",
          "Un contrôle médical auprès d’un médecin agréé est obligatoire avant les épreuves. Le médecin ne doit pas être le médecin traitant. Les autres conditions administratives dépendent notamment de la résidence et de la situation du candidat.",
        ],
      },
      {
        title: "Comment se déroule l’examen",
        paragraphs: [
          "L’examen pratique comprend une épreuve hors circulation et une épreuve en circulation. La première vérifie notamment les connaissances de réglementation, de sécurité, de mécanique et la maniabilité. La seconde évalue l’installation, la sécurité à bord, la prise d’information, l’adaptation de l’allure, l’application des règles et le partage de la chaussée.",
          "Les modalités exactes d’inscription, le besoin de repasser l’épreuve théorique et les pièces justificatives doivent être contrôlés sur Service Public ou auprès du centre au moment du dossier.",
        ],
      },
      {
        title: "Validité et renouvellement médical",
        paragraphs: [
          "La validité de la catégorie D dépend de l’âge. Service Public indique une durée de cinq ans avant 55 ans, puis une durée adaptée à l’approche de 60 ans et un renouvellement annuel à partir de 60 ans. Le renouvellement exige un contrôle médical et une démarche en ligne avant l’expiration.",
          "Si la date du contrôle est dépassée, le permis n’est pas automatiquement annulé, mais il perd sa validité. Il ne faut donc pas conduire professionnellement avec une catégorie expirée.",
        ],
      },
      {
        title: "Permis, qualification initiale et FCO : trois vérifications distinctes",
        bullets: [
          "Permis D ou DE en cours de validité selon le véhicule conduit.",
          "Qualification initiale obtenue par une voie reconnue : FIMO ou formation longue équivalente selon la situation.",
          "Formation continue obligatoire à jour pour maintenir la qualification professionnelle.",
          "Aptitude médicale et carte de qualification de conducteur valides.",
          "Éventuels prérequis supplémentaires fixés par l’employeur ou le type de service.",
        ],
      },
    ],
    notice:
      "Le parcours exact proposé par Compagnon de la Route, les catégories de permis préparées et la qualification visée sont précisés dans la fiche programme contractuelle avant inscription.",
    sources: [
      {
        label: "Service Public : Permis D",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2844",
        detail: "Véhicules autorisés, conditions, examen et durée de validité.",
      },
      {
        label: "Service Public : Contrôle médical professionnel",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1255",
        detail: "Périodicité du contrôle médical selon l’âge et la catégorie.",
      },
      {
        label: "Ministère chargé des Transports : Formation des conducteurs",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/formation-conducteurs-du-transport-routier",
        detail: "Articulation entre permis, qualification initiale, FIMO et FCO.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  fimo: {
    slug: "fimo-passage-a-la-route",
    eyebrow: "Guide FIMO voyageurs",
    title: "FIMO voyageur : durée, programme, FCO et passerelle",
    description:
      "FIMO voyageur : rôle, durée de 140 heures, programme, renouvellement FCO et points à contrôler avant une prise de poste.",
    updatedAtIso: "2026-12-18",
    summary: [
      "La FIMO est une voie de qualification initiale accélérée distincte du permis de conduire.",
      "La FIMO voyageurs dure 140 heures et comprend conduite, réglementations, sécurité, santé et qualité de service.",
      "La FCO dure 35 heures et doit ensuite être renouvelée tous les cinq ans pour maintenir la qualification.",
    ],
    sections: [
      {
        title: "À quoi sert la FIMO voyageurs ?",
        paragraphs: [
          "La formation initiale minimale obligatoire est une qualification initiale permettant la pratique professionnelle de la conduite de véhicules lourds. Pour le transport de voyageurs, elle s’ajoute à la détention de la catégorie de permis correspondant au véhicule.",
          "Elle n’est pas l’unique voie de qualification initiale : certaines formations longues, certains titres ou diplômes peuvent produire une équivalence prévue par les textes. Il faut vérifier la situation précise du candidat et la référence du diplôme, plutôt que supposer qu’une dispense s’applique.",
        ],
      },
      {
        title: "Une durée réglementaire de 140 heures",
        paragraphs: [
          "L’annexe II de l’arrêté du 3 janvier 2008 fixe la durée totale de la FIMO voyageurs à 140 heures. Le programme associe pratique de la conduite, réglementation sociale et du transport, santé et sécurité routière, prévention des risques, prise en compte des voyageurs handicapés et qualité de service.",
          "La formation se termine par une évaluation des compétences acquises. Une simple présence administrative ne suffit donc pas à résumer le parcours.",
        ],
      },
      {
        title: "Les quatre blocs du programme réglementaire",
        bullets: [
          "Conduite rationnelle et sûre, avec pratique individuelle et prise en compte de l’environnement.",
          "Réglementations applicables au transport de voyageurs et aux temps de conduite et de repos.",
          "Santé, sécurité routière, prévention des risques, secours et gestion des situations difficiles.",
          "Service, accessibilité, relation voyageurs et environnement économique du transport.",
        ],
      },
      {
        title: "FCO : maintenir la qualification dans le temps",
        paragraphs: [
          "Le Code des transports impose une formation continue obligatoire tous les cinq ans, la première intervenant dans les cinq années suivant l’obtention de la qualification initiale. La FCO dure 35 heures.",
          "Le permis et la qualification ont donc des échéances distinctes. Le conducteur et l’employeur doivent contrôler à la fois la validité de la catégorie de permis, le suivi médical et la date de la qualification professionnelle.",
        ],
      },
      {
        title: "Passerelle et changement de secteur",
        paragraphs: [
          "Un conducteur déjà qualifié dans le transport de marchandises peut, sous réserve de détenir le permis requis, accéder au secteur voyageurs par une formation spécifique dite passerelle. Le ministère chargé des Transports indique une durée de 35 heures. Le dossier doit être vérifié par le centre agréé avant l’entrée en formation.",
        ],
      },
      {
        title: "Permis D, FIMO, FCO et passerelle en un coup d’œil",
        paragraphs: [
          "Ce tableau reprend les repères décrits ci-dessus : chaque élément répond à un besoin différent et suit son propre calendrier.",
        ],
        table: {
          caption: "Rôle et durée du permis D, de la FIMO, de la FCO et de la passerelle voyageurs",
          headers: ["Élément", "Ce que c’est", "Durée ou échéance"],
          rows: [
            [
              "Permis D",
              "Catégorie du permis de conduire, qui autorise la conduite du véhicule correspondant",
              "Cinq ans avant 55 ans, puis durée adaptée et renouvellement annuel à partir de 60 ans",
            ],
            [
              "FIMO voyageurs",
              "Qualification initiale professionnelle, voie accélérée",
              "140 heures",
            ],
            [
              "FCO voyageurs",
              "Formation continue obligatoire, qui maintient la qualification",
              "35 heures, à renouveler tous les cinq ans",
            ],
            [
              "Passerelle",
              "Formation spécifique pour un conducteur déjà qualifié en marchandises qui passe aux voyageurs",
              "35 heures, selon le ministère chargé des Transports",
            ],
          ],
        },
      },
      {
        title: "Les documents à contrôler avant de prendre la route",
        bullets: [
          "Catégorie de permis adaptée et en cours de validité.",
          "Avis médical et échéance de renouvellement à jour.",
          "Attestation de qualification initiale ou équivalence réellement applicable.",
          "Carte de qualification de conducteur et date de FCO.",
          "Agrément du centre pour la formation réglementaire concernée.",
        ],
      },
    ],
    notice:
      "Cette page explique le cadre national. Elle ne confirme pas que la FIMO constitue le parcours adapté à votre situation ni qu’elle est incluse dans une offre Compagnon de la Route.",
    sources: [
      {
        label: "Ministère chargé des Transports : FIMO, FCO et passerelles",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/formation-conducteurs-du-transport-routier",
        detail: "Présentation du dispositif de qualification initiale et continue.",
      },
      {
        label: "Légifrance : Programme FIMO voyageurs",
        url: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000051763804",
        detail: "Annexe réglementaire détaillant le programme et les 140 heures.",
      },
      {
        label: "Légifrance : Formation continue obligatoire",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000023086525/LEGISCTA000033450447/",
        detail: "Règles de renouvellement de la qualification professionnelle.",
      },
      {
        label: "Service Public : Plan de développement des compétences",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11267",
        detail: "FIMO et FCO comme formations obligatoires pour les conducteurs routiers.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  faq: {
    slug: "faq-conducteur-de-voyageurs",
    faqFromSections: true,
    eyebrow: "Questions fréquentes",
    title: "FAQ du futur conducteur de voyageurs",
    description:
      "Réponses vérifiées aux questions essentielles sur le permis D, la FIMO, le titre professionnel, le financement et l’accès à l’emploi.",
    updatedAtIso: "2026-12-18",
    summary: [
      "Le permis, la qualification professionnelle et l’aptitude médicale sont des éléments distincts à maintenir à jour.",
      "Le contenu contractuel du parcours doit préciser la certification, les dates, la durée, le prix et les prérequis.",
      "Aucun organisme sérieux ne peut garantir à l’avance un financement, une certification ou une embauche.",
    ],
    sections: [
      {
        title: "Le permis D suffit-il pour travailler ?",
        paragraphs: [
          "Pas dans toutes les situations. Le permis D autorise la conduite du véhicule correspondant, mais l’exercice professionnel suppose aussi une qualification initiale reconnue, puis une formation continue à jour. L’aptitude médicale et les documents professionnels doivent également être valides.",
        ],
      },
      {
        title: "Quel âge faut-il avoir pour passer le permis D ?",
        paragraphs: [
          "L’âge minimal est en principe de 24 ans. Service Public prévoit toutefois des exceptions lorsque le candidat suit certaines formations professionnelles de conducteur, comme un CAP, un baccalauréat professionnel ou un titre professionnel prévu par la réglementation.",
        ],
      },
      {
        title: "Quelle différence entre permis D, FIMO et titre professionnel ?",
        paragraphs: [
          "Le permis D est une catégorie du permis de conduire. La FIMO est une voie accélérée de qualification initiale professionnelle de 140 heures. Un titre professionnel est une certification enregistrée au RNCP, avec des compétences et des évaluations définies. Selon sa référence et les textes applicables, une formation longue certifiante peut valoir qualification initiale : le code exact doit être vérifié.",
        ],
      },
      {
        title: "Qu’est-ce que la FCO ?",
        paragraphs: [
          "La formation continue obligatoire actualise la qualification du conducteur. Elle dure 35 heures et doit être renouvelée tous les cinq ans. Sa date d’échéance ne se confond pas nécessairement avec celle du permis ou du contrôle médical.",
        ],
      },
      {
        title: "Une visite médicale est-elle obligatoire ?",
        paragraphs: [
          "Oui. Un contrôle auprès d’un médecin agréé est nécessaire avant les épreuves du permis D puis pour son renouvellement. La périodicité dépend de l’âge. Le médecin agréé ne doit pas être le médecin traitant du candidat.",
        ],
      },
      {
        title: "La formation peut-elle être financée par le CPF ou France Travail ?",
        paragraphs: [
          "C’est possible selon l’offre, le statut et le projet, mais jamais automatique. L’éligibilité et les droits se vérifient sur Mon Compte Formation. Depuis le 1er avril 2026, une participation de 150 € reste à la charge du titulaire du CPF, sauf cas d’exonération. Une demande d’AIF est étudiée par France Travail au regard du projet de retour à l’emploi et peut être acceptée ou refusée.",
        ],
      },
      {
        title: "Le titre professionnel actuellement enregistré est-il RNCP37878 ?",
        paragraphs: [
          "Au 25 août 2026, France Compétences présente RNCP37878 comme la fiche active du titre professionnel Conducteur de transport en commun sur route, avec une échéance d’enregistrement au 7 juin 2028. Cette donnée doit être recontrôlée au moment de l’inscription et comparée au code écrit sur la fiche programme.",
        ],
      },
      {
        title: "Une formation garantit-elle un emploi ?",
        paragraphs: [
          "Non. Elle peut préparer aux compétences attendues et faciliter la rencontre avec des employeurs, mais le recrutement dépend des besoins locaux, des critères de l’entreprise, des qualifications obtenues et du candidat. Le contrat de travail reste une décision distincte.",
        ],
      },
      {
        title: "Que faut-il recevoir avant de s’inscrire ?",
        bullets: [
          "Une fiche programme à jour avec objectifs, durée, dates, lieu et prérequis.",
          "L’intitulé et le code de la certification éventuellement visée.",
          "Un devis et les conditions contractuelles, notamment d’annulation.",
          "Une décision écrite du financeur lorsqu’une prise en charge est demandée.",
          "Les modalités d’évaluation, d’examen et d’accompagnement en cas d’échec.",
        ],
      },
    ],
    notice:
      "Ces réponses présentent le cadre général vérifié au 25 août 2026. La fiche programme et le contrat transmis au candidat restent les références pour une session précise.",
    sources: [
      {
        label: "Service Public : Permis D",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2844",
        detail: "Conditions, examen, contrôle médical et validité.",
      },
      {
        label: "Ministère chargé des Transports : FIMO et FCO",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/formation-conducteurs-du-transport-routier",
        detail: "Qualification initiale et renouvellement professionnel.",
      },
      {
        label: "France Compétences : RNCP37878",
        url: "https://www.francecompetences.fr/recherche/rncp/37878/",
        detail: "Certification Conducteur de transport en commun sur route.",
      },
      {
        label: "France Travail : Aide individuelle à la formation",
        url: "https://www.francetravail.fr/candidat/en-formation/mes-aides-financieres/laide-individuelle-a-la-formatio.html",
        detail: "Conditions d’étude d’une demande AIF.",
      },
      {
        label: "Mon Compte Formation : participation financière et exonérations",
        url: "https://www.moncompteformation.gouv.fr/espace-public/je-pense-ne-pas-etre-concerne-par-la-participation-financiere-obligatoire",
        detail: "Montant de 150 € depuis le 1er avril 2026 et cas de dispense.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  tourism: {
    slug: "formation-conducteur-autocar-tourisme",
    eyebrow: "Guide autocar et tourisme",
    title: "Conduire un autocar de tourisme : missions et conditions",
    description:
      "Services occasionnels, excursions, relation avec les groupes et contraintes de déplacement : comprendre les spécificités du tourisme en autocar.",
    summary: [
      "La conduite de tourisme associe sécurité, préparation d’itinéraire, accueil du groupe et gestion des documents du transport.",
      "Les horaires peuvent inclure week-ends, jours fériés et nuits hors domicile selon les prestations.",
      "Le permis et la qualification professionnelle sont indispensables, mais l’employeur peut demander des compétences complémentaires.",
    ],
    sections: [
      {
        title: "Une activité différente d’une ligne régulière",
        paragraphs: [
          "France Compétences distingue les lignes régulières des services occasionnels, excursions et prestations de tourisme. Le conducteur suit une commande et un itinéraire définis pour transporter un groupe, parfois pendant plusieurs jours, en France ou à l’étranger selon l’activité de l’entreprise.",
          "La mission ne se limite pas au temps passé au volant. Elle comprend la préparation du déplacement, la vérification du véhicule et des documents, l’information des passagers et la coordination avec l’exploitation ou le responsable du groupe.",
        ],
      },
      {
        title: "Les tâches propres aux excursions et voyages",
        bullets: [
          "Présenter le véhicule, le parcours et le déroulement de la prestation au groupe.",
          "Préparer ou contrôler l’itinéraire et utiliser les outils de navigation.",
          "Participer au chargement et au déchargement des bagages selon le service.",
          "Renseigner les documents administratifs liés au transport occasionnel.",
          "Informer les voyageurs en cas de modification, de retard ou d’incident.",
        ],
      },
      {
        title: "Des contraintes à évaluer avant de candidater",
        paragraphs: [
          "La fiche RNCP indique que l’emploi peut s’exercer de jour comme de nuit, le week-end ou les jours fériés. Des nuits hors domicile peuvent être nécessaires. Dans le tourisme, les périodes d’activité et les amplitudes dépendent fortement du programme des voyages et de la saison.",
          "L’autonomie, la présentation, la courtoisie et la capacité à garder son calme sont particulièrement visibles auprès d’un groupe. Une langue étrangère peut être utile ou exigée selon les destinations et la clientèle.",
        ],
      },
      {
        title: "Qualifications et compétences à vérifier",
        bullets: [
          "Permis D ou DE valide selon le véhicule et la remorque.",
          "Qualification initiale et FCO à jour, ainsi que l’aptitude médicale.",
          "Maîtrise des temps de conduite, de pause et de repos applicables.",
          "Utilisation du chronotachygraphe lorsqu’il est requis.",
          "Connaissance des procédures de sécurité, des documents et de la relation clientèle.",
        ],
      },
      {
        title: "Les questions à poser à un employeur",
        bullets: [
          "Quel pourcentage de l’activité concerne le tourisme ou le grand tourisme ?",
          "Combien de nuits hors domicile et quels territoires sont habituellement couverts ?",
          "Comment sont organisés les relais, les temps de repos et les frais de déplacement ?",
          "Une langue étrangère ou une expérience particulière est-elle demandée ?",
          "Quel type d’autocar, de clientèle et de documentation faut-il maîtriser ?",
        ],
      },
    ],
    notice:
      "Cette page décrit un type d’emploi. Elle ne signifie pas qu’une spécialisation tourisme ou une session correspondante est proposée par Compagnon de la Route.",
    sources: [
      {
        label: "France Compétences : RNCP37878",
        url: "https://www.francecompetences.fr/recherche/rncp/37878/",
        detail: "Missions, évaluations et évolutions vers le tourisme ou le grand tourisme.",
      },
      {
        label: "Onisep : Conducteur de bus ou d’autocar",
        url: "https://www.onisep.fr/ressources/univers-metier/metiers/conducteur-conductrice-de-bus-ou-d-autocar",
        detail: "Conditions d’exercice et compétences attendues dans le transport de voyageurs.",
      },
      {
        label: "Ministère chargé des Transports : Transport routier de personnes",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/organisation-transports-routiers-nationaux-personnes",
        detail: "Cadre général des services réguliers et occasionnels de transport de personnes.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  school: {
    slug: "formation-transport-scolaire-conducteur",
    eyebrow: "Guide transport scolaire",
    title: "Conduire en transport scolaire : sécurité et organisation",
    description:
      "Responsabilités, prise en charge des élèves, horaires et équipements : les réalités d’un service scolaire en autocar.",
    summary: [
      "La sécurité se joue en circulation, mais aussi à l’arrêt pendant la montée et la descente des élèves.",
      "Les circuits suivent des itinéraires et points d’arrêt imposés, souvent au début et à la fin de la journée scolaire.",
      "La qualification de conducteur reste réglementée ; l’affectation à un service scolaire dépend ensuite de l’employeur.",
    ],
    sections: [
      {
        title: "Une mission centrée sur des passagers jeunes",
        paragraphs: [
          "Le guide interministériel sur la sécurité des transports scolaires rappelle que le conducteur est responsable des personnes transportées et doit tenir compte des spécificités liées aux enfants. Il suit un itinéraire imposé avec des points de prise en charge et de dépose définis.",
          "La vigilance porte sur la circulation, les conditions météorologiques, le comportement des autres usagers et les mouvements des élèves autour du véhicule.",
        ],
      },
      {
        title: "La montée et la descente sont des moments critiques",
        bullets: [
          "Approcher l’arrêt à une allure adaptée et immobiliser correctement le véhicule.",
          "Observer l’environnement immédiat avant l’ouverture et la fermeture des portes.",
          "Veiller à la sécurité des passagers lorsque le véhicule est à l’arrêt.",
          "Appliquer les procédures de l’entreprise en cas d’incident ou de comportement dangereux.",
          "Signaler les anomalies du point d’arrêt ou du circuit aux interlocuteurs compétents.",
        ],
      },
      {
        title: "Ceinture et équipements de sécurité",
        paragraphs: [
          "La Sécurité routière rappelle que les enfants passagers d’autocars de transport scolaire doivent attacher leur ceinture. Le ministère chargé des Transports indique également que les autocars sont équipés d’un éthylotest anti-démarrage, soumis à un contrôle périodique.",
          "Le conducteur applique les consignes et contrôle les équipements relevant de sa mission, mais l’entretien réglementaire du véhicule et l’organisation globale du service relèvent aussi de l’exploitant et de l’autorité organisatrice.",
        ],
      },
      {
        title: "Une organisation horaire particulière",
        paragraphs: [
          "Le transport scolaire se concentre souvent autour des horaires d’entrée et de sortie des établissements. Selon le contrat et le réseau, la journée peut comporter une coupure importante entre deux services ou être complétée par d’autres lignes.",
          "Avant d’accepter un poste, il faut demander le volume horaire garanti, l’amplitude, les périodes non travaillées, le lieu de prise de service et les tâches éventuellement réalisées entre les circuits.",
        ],
      },
      {
        title: "Préparer une affectation scolaire",
        bullets: [
          "Vérifier permis, aptitude médicale, qualification initiale et FCO.",
          "Connaître le circuit, les arrêts, les horaires et les procédures de signalement.",
          "Maîtriser les contrôles avant départ et les consignes propres au véhicule.",
          "Clarifier la gestion des incidents, retards et élèves non attendus à un arrêt.",
          "Identifier les contacts de l’exploitation et de l’autorité organisatrice.",
        ],
      },
    ],
    notice:
      "Cette page décrit le cadre général du transport scolaire. Elle ne confirme ni une spécialisation, ni une affectation, ni un contrat de travail proposé par Compagnon de la Route.",
    sources: [
      {
        label: "Ministère chargé des Transports : Sécurité des transports scolaires",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/organisation-transports-routiers-nationaux-personnes",
        detail: "Guide interministériel et organisation générale du transport scolaire.",
      },
      {
        label: "Sécurité routière : Ceinture de sécurité",
        url: "https://www.securite-routiere.gouv.fr/sites/default/files/2023-01/03-09-20_guide_ts_version_finale_validee.pdf",
        detail: "Règles et recommandations de sécurité pour les passagers d’autocars scolaires.",
      },
      {
        label: "Ministère chargé des Transports : Équipements de sécurité",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/securite-transport-routier-ethylotests-pesage-arrimage-controle-technique",
        detail: "Éthylotest anti-démarrage et sécurité du transport routier de personnes.",
      },
      {
        label: "France Compétences : RNCP37878",
        url: "https://www.francecompetences.fr/recherche/rncp/37878/",
        detail: "Emploi de conducteur en période scolaire et compétences professionnelles.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  hiring: {
    slug: "reussir-embauche-conducteur-car",
    eyebrow: "Guide candidature",
    title: "Recrutement de conducteur de car ou de bus : réussir l’entretien",
    metaTitle: "Recrutement conducteur de bus : réussir son entretien",
    description:
      "Documents, compétences, entretien et questions sur le poste : une méthode concrète pour candidater sans promesse d’embauche.",
    summary: [
      "Une candidature solide relie chaque qualification et chaque expérience aux activités précises de l’offre.",
      "Sécurité, ponctualité, calme et relation voyageurs doivent être illustrés par des exemples concrets.",
      "Le candidat doit aussi vérifier les horaires, le contrat, le dépôt et le type de service avant d’accepter.",
    ],
    dossierSlug: "reussir-entretien",
    updatedAtIso: "2026-12-18",
    sections: [],
    notice:
      "Compagnon de la Route peut préparer et accompagner une candidature, mais ne décide pas du recrutement et ne garantit aucun contrat de travail.",
    sources: [
      {
        label: "France Compétences : RNCP37878",
        url: "https://www.francecompetences.fr/recherche/rncp/37878/",
        detail: "Compétences, activités et types d’emplois du conducteur de voyageurs.",
      },
      {
        label: "France Travail : Transports et mobilités",
        url: "https://transports-mobilites.francetravail.fr/je-postule",
        detail: "Offres et événements de recrutement du secteur des transports.",
      },
      {
        label: "France Travail : Valoriser ses compétences",
        url: "https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/accompagne-dans-sa-recherche/positionnez-vous-comme-un-offreu.html",
        detail: "Identifier et présenter savoir-faire, savoirs et savoir-être.",
      },
      {
        label: "France Travail : Préparer ses questions d’entretien",
        url: "https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/entretien/entretien-embauche-pose-question.html",
        detail: "Préparation de l’entretien et clarification des conditions du poste.",
      },
      {
        label: "France Travail : préparer un entretien de recrutement",
        url: "https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/entretien/entretien-de-recrutement--rendez.html",
        detail: "Préparation et réponses factuelles.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  certification: {
    slug: "certification-formation-conducteur-voyageurs",
    eyebrow: "Guide certification",
    title: "Choisir sa formation de conducteur de voyageurs : 10 vérifications",
    metaTitle: "Choisir sa formation de conducteur : 10 vérifications",
    description:
      "Certification RNCP, Qualiopi, programme, financement et contrat : les pièces à contrôler avant de s’inscrire à une formation de conducteur.",
    summary: [
      "Le code RNCP, son statut et sa date d’échéance doivent être contrôlés sur France Compétences.",
      "Qualiopi atteste la qualité des processus de l’organisme dans le périmètre certifié ; elle ne délivre pas le titre professionnel.",
      "Un numéro de déclaration d’activité identifie un organisme déclaré, mais ne constitue pas un agrément de l’organisme ou de ses formations.",
    ],
    dossierSlug: "choisir-formation-conducteur-voyageurs",
    updatedAtIso: "2026-12-18",
    sections: [],
    notice:
      "La certification effectivement visée par un parcours Compagnon de la Route est confirmée dans la fiche programme et les documents contractuels à jour, avant inscription.",
    sources: [
      {
        label: "France Compétences : RNCP37878",
        url: "https://www.francecompetences.fr/recherche/rncp/37878/",
        detail: "Fiche officielle du titre professionnel et période d’enregistrement.",
      },
      {
        label: "Ministère du Travail : Référentiel Qualiopi",
        url: "https://travail-emploi.gouv.fr/referentiel-national-qualite-guide-de-lecture-qualiopi",
        detail: "Périmètre de la certification qualité et financeurs concernés.",
      },
      {
        label: "Service Public Entreprendre : Déclaration d’activité",
        url: "https://entreprendre.service-public.gouv.fr/vosdroits/F19087",
        detail: "Portée du numéro de déclaration d’activité d’un organisme de formation.",
      },
      {
        label: "Service Public : Permis D",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2844",
        detail: "Conditions et contrôle médical.",
      },
      {
        label: "Ministère du Travail : formalités des organismes de formation",
        url: "https://travail-emploi.gouv.fr/les-organismes-de-formation-formalites-administratives",
        detail: "Déclaration d’activité et contenu des conventions.",
      },
    ],
    reviewedAt: "25 août 2026",
  },
  salary: {
    slug: "salaire-conducteur-de-bus",
    eyebrow: "Guide salaire",
    title: "Salaire d’un conducteur de bus ou de car : grille et primes",
    metaTitle: "Salaire conducteur de bus : grille, débutant et primes",
    description:
      "Salaire d’un conducteur de bus ou de car débutant : Smic, grille 2026 du transport routier de voyageurs, ancienneté et primes, sources à l’appui.",
    summary: [
      "Pour un débutant, l’Onisep indique entre 1 897 et 2 300 € bruts par mois, hors primes.",
      "Dans le transport routier de voyageurs, la grille 2026 prévoit à l’embauche de 1 936,02 € bruts (coefficient 137 V) à 2 200,60 € (155 V), pour 151,67 heures par mois.",
      "À temps plein, le salaire ne peut pas être inférieur au Smic : 1 897,35 € bruts par mois depuis le 1er décembre 2026.",
    ],
    sections: [
      {
        title: "Combien gagne un conducteur de bus ou de car débutant ?",
        paragraphs: [
          "L’Onisep situe le salaire débutant entre 1 897 et 2 300 € bruts par mois, hors primes, avec des écarts selon le lieu d’exercice et le statut.",
          "Le bas de cette fourchette correspond au Smic. Depuis le 1er décembre 2026, Service Public l’établit à 12,51 € bruts de l’heure, soit 1 897,35 € bruts par mois à 35 heures par semaine (1 501,94 € nets, à titre indicatif). C’est un minimum légal, pas un salaire moyen du métier.",
        ],
      },
      {
        title: "La grille du transport routier de voyageurs en 2026",
        paragraphs: [
          "Dans le transport routier de voyageurs (convention collective des transports routiers, IDCC 16), les minimums des ouvriers, dont les conducteurs, sont fixés par l’avenant n° 120 du 27 novembre 2025. Un arrêté du 7 avril 2026 l’a étendu à toutes les entreprises de ce secteur. Les montants ci-dessous sont bruts, par mois pour 151,67 heures, hors primes, applicables à compter du 1er janvier 2026.",
        ],
        table: {
          caption: "Minimums bruts mensuels pour 151,67 heures, avenant n° 120, par coefficient et ancienneté",
          headers: ["Coefficient", "À l’embauche", "Après 5 ans", "Après 10 ans"],
          rows: [
            ["137 V", "1 936,02 €", "2 052,18 €", "2 090,90 €"],
            ["140 V", "2 004,41 €", "2 124,67 €", "2 164,76 €"],
            ["145 V", "2 045,88 €", "2 168,63 €", "2 209,55 €"],
            ["150 V", "2 095,58 €", "2 221,31 €", "2 263,23 €"],
            ["155 V", "2 200,60 €", "2 332,64 €", "2 376,65 €"],
          ],
        },
      },
      {
        title: "Quel coefficient figurera sur votre contrat ?",
        paragraphs: [
          "Le coefficient figure sur le contrat de travail et le bulletin de paie : c’est lui qui détermine votre minimum conventionnel. Les premiers échelons de la grille (110 V à 128 V, 1 884,80 € à l’embauche) sont passés sous le Smic du 1er décembre 2026 ; c’est alors le Smic qui s’applique.",
          "Pour le conducteur en périodes scolaires, l’accord de branche du 1er décembre 2020 prévoit au minimum le coefficient 137 V. Il passe à 140 V lorsque le conducteur exerce aussi, pendant les périodes scolaires, une activité relevant de ce coefficient.",
        ],
      },
      {
        title: "Conducteur scolaire : regarder le volume d’heures",
        paragraphs: [
          "Le contrat de conducteur en périodes scolaires est à temps partiel. L’accord fixe une durée minimale de 600 heures par période de 12 mois (550 heures sur des véhicules de moins de 10 places), sauf demande écrite du salarié.",
          "À titre d’illustration, 600 heures au taux 137 V de 12,7647 € représentent environ 7 659 € bruts sur l’année, hors congés payés, primes et heures complémentaires. Il s’agit d’un calcul à partir de la grille, pas d’une rémunération annoncée par un employeur.",
        ],
      },
      {
        title: "Les primes et compléments à vérifier",
        bullets: [
          "Dimanche travaillé : indemnité de 48,85 €, quel que soit le nombre d’heures.",
          "Jour férié travaillé, hors 1er mai : indemnité de 48,85 €, quel que soit le nombre d’heures.",
          "Qualification de mécanicien ou d’encaisseur : la grille est majorée de 3 %.",
          "Ancienneté : la grille la prend en compte à 1, 5, 10, 15, 20, 25 et 30 ans.",
          "Repas, découchers, amplitude et primes d’entreprise : demandez leur détail écrit, ils dépendent des accords et du poste.",
        ],
      },
      {
        title: "Réseaux urbains : une autre convention",
        paragraphs: [
          "Les réseaux de transport public urbain relèvent d’une convention collective distincte (IDCC 1424). La grille présentée ici ne s’y applique pas : relevez la convention indiquée sur l’offre ou le contrat, puis demandez la grille en vigueur à l’employeur.",
        ],
      },
    ],
    notice:
      "Ces montants sont des minimums et des repères bruts, pas une promesse d’embauche ni de rémunération. La grille et le Smic évoluent : vérifiez le texte en vigueur à la date de votre contrat.",
    sources: [
      {
        label: "Onisep : conducteur de bus ou d’autocar",
        url: "https://www.onisep.fr/ressources/univers-metier/metiers/conducteur-conductrice-de-bus-ou-d-autocar",
        detail: "Fourchette indicative du salaire débutant.",
      },
      {
        label: "Service Public : Smic",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2300",
        detail: "Montants en vigueur depuis le 1er décembre 2026 (décret n° 2026-1082).",
      },
      {
        label: "Avenant n° 120 du 27 novembre 2025 (texte signé)",
        url: "https://fntv.fr/uploads/media/695cd23682634_avenant-n-120-ccna-1-du-27-11-2025-nao-trv-annexe-signe.pdf",
        detail: "Grille des rémunérations conventionnelles des ouvriers du transport de voyageurs.",
      },
      {
        label: "Légifrance : arrêté d’extension du 7 avril 2026",
        url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053788378",
        detail: "Extension de l’avenant n° 120 au secteur.",
      },
      {
        label: "Accord du 1er décembre 2020 sur les conducteurs en périodes scolaires",
        url: "https://www.cftc-transports.com/wp-content/uploads/2022/09/Accord-CPS-TRV.pdf",
        detail: "Coefficient et durée annuelle minimale.",
      },
    ],
    faqs: [
      {
        question: "Quel est le salaire d’un conducteur de bus débutant ?",
        answer: "L’Onisep indique entre 1 897 et 2 300 € bruts par mois, hors primes. Dans le transport routier de voyageurs, la grille 2026 prévoit par exemple 1 936,02 € à l’embauche au coefficient 137 V, pour 151,67 heures par mois.",
      },
      {
        question: "Combien gagne un conducteur de car scolaire ?",
        answer: "Il travaille à temps partiel : le contrat garantit au moins 600 heures par an au coefficient 137 V minimum, soit environ 7 659 € bruts pour ce seul plancher, hors congés payés, primes et heures complémentaires.",
      },
      {
        question: "Le travail du dimanche est-il payé en plus ?",
        answer: "Dans le transport routier de voyageurs, chaque dimanche travaillé ouvre droit à une indemnité de 48,85 €, quel que soit le nombre d’heures, depuis le 1er janvier 2026.",
      },
    ],
    relatedLinks: [
      {
        href: "/metier-conducteur-de-car-debouches",
        label: "Métier et débouchés",
        description: "Missions, contraintes et environnements avant de choisir un poste.",
      },
      {
        href: "/devenir-conducteur-de-voyageurs",
        label: "Devenir conducteur",
        description: "Permis D, qualification, financement et candidature.",
      },
      {
        href: "/reussir-embauche-conducteur-car",
        label: "Préparer son recrutement",
        description: "Lire une offre et préparer l’entretien.",
      },
    ],
    reviewedAt: "18 décembre 2026",
    reviewedAtIso: "2026-12-18",
    nextReviewAt: "28 février 2027",
  },
} as const satisfies Record<string, VerifiedGuide>;

export const verifiedGuideList: readonly VerifiedGuide[] = Object.values(verifiedGuides);

export function verifiedGuideMetadata(guide: VerifiedGuide): Metadata {
  const reviewedAtIso = guide.reviewedAtIso ?? verifiedGuidesReviewedAtIso;

  return buildMetadata({
    title: guide.metaTitle ?? guide.title,
    description: guide.description,
    path: `/${guide.slug}`,
    article: {
      publishedTime: reviewedAtIso,
      modifiedTime: reviewedAtIso,
      section: guide.eyebrow,
    },
  });
}
