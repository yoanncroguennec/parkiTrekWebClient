export interface FAQQuestionData {
  question: string;
  answer: string;
}

export interface FAQCategoryData {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  image: string;
  questions: FAQQuestionData[];
}

export const faqCategories: FAQCategoryData[] = [
  {
    id: 'projet',
    number: '01',
    label: 'Le projet',
    title: 'Parki Trek',
    description:
      "Une aventure née du mouvement, du dépassement de soi et de l'envie de raconter autrement une histoire personnelle.",
    image: '/assets/imgs/home/faq/project.png',

    questions: [
      {
        question: "Qu'est-ce que Parki Trek ?",
        answer:
          'Parki Trek est une aventure humaine et sportive autour du trek, du dépassement de soi et de la sensibilisation à la maladie de Parkinson.',
      },

      {
        question: 'Pourquoi avoir créé Parki Trek ?',
        answer:
          "Le projet est né d'une histoire personnelle et de l'envie de transformer une expérience de vie en mouvement, en aventure et en message.",
      },

      {
        question:
          "Pourquoi avoir créé Parki Trek sous la forme d'une entreprise plutôt que d'une association ?",
        answer:
          "Parki Trek a été pensé dès le départ comme un projet personnel, autonome et évolutif. Le choix de l'entreprise permet au projet d'être directement piloté par son porteur, de développer progressivement ses activités et de financer sa production, ses déplacements, son matériel et ses contenus. Ce modèle permet également d'envisager différentes formes de collaborations avec des entreprises, des marques et des partenaires, notamment autour du sponsoring, du matériel, des services ou de la communication. Le choix d'une entreprise correspond ainsi au fonctionnement et aux ambitions actuelles de Parki Trek, avec la volonté de construire progressivement une aventure indépendante.",
      },

      {
        question: 'Quels sont les objectifs de Parki Trek ?',
        answer:
          "Le projet repose sur trois axes : la santé, le sport et la sensibilisation. L'objectif est notamment de montrer qu'une maladie ne résume pas une personne ni ses possibilités.",
      },
    ],
  },

  {
    id: 'parkinson',
    number: '02',
    label: 'Parkinson',
    title: 'Sensibiliser autrement',
    description:
      "Utiliser le sport, le trek et l'aventure pour parler autrement de Parkinson.",
    image: '/assets/imgs/home/faq/parkinson.jpg',

    questions: [
      {
        question: 'Pourquoi sensibiliser autour de Parkinson ?',
        answer:
          "Parki Trek souhaite contribuer à faire connaître la réalité vécue par les personnes concernées et montrer une autre image de la maladie à travers l'activité physique, l'aventure et les rencontres.",
      },

      {
        question: 'Parki Trek est-il lié à France Parkinson ?',
        answer:
          "Non. Parki Trek est un projet autonome et indépendant. Il ne s'agit pas d'un projet porté par France Parkinson.",
      },

      {
        question: "À qui s'adresse Parki Trek ?",
        answer:
          "Le projet s'adresse aux personnes concernées par Parkinson, aux proches, aux aidants, aux sportifs, aux partenaires et plus largement à toutes les personnes souhaitant découvrir ou soutenir l'aventure.",
      },
    ],
  },

  {
    id: 'treks',
    number: '03',
    label: 'Les treks',
    title: 'Sur les chemins',
    description:
      'Découvrir comment les itinéraires sont imaginés, préparés et vécus.',
    image: '/assets/imgs/home/faq/trek.jpg',

    questions: [
      {
        question: 'Où auront lieu les treks ?',
        answer:
          "L'ambition est de commencer par différents territoires en France avant d'envisager progressivement des aventures à l'étranger.",
      },

      {
        question: 'Comment les parcours sont-ils préparés ?',
        answer:
          'Chaque itinéraire doit être étudié en fonction du terrain, de la distance, du dénivelé, des conditions météorologiques, de la logistique et des capacités physiques nécessaires.',
      },

      {
        question: 'Peut-on participer à une étape ?',
        answer:
          "Certaines étapes ou certains événements pourront être ouverts à d'autres participants. Les modalités dépendront du parcours, de l'organisation et des conditions de sécurité.",
      },
    ],
  },

  {
    id: 'partenaires',
    number: '04',
    label: 'Partenaires',
    title: 'Construire ensemble',
    description:
      "Entreprises, marques et structures peuvent accompagner l'aventure.",
    image: '/assets/imgs/home/faq/partenaires.jpg',

    questions: [
      {
        question: 'Pourquoi devenir partenaire de Parki Trek ?',
        answer:
          "Un partenariat permet d'associer une entreprise ou une structure à une aventure sportive, humaine et de sensibilisation tout en contribuant concrètement au développement du projet.",
      },

      {
        question: 'Quels types de partenariats sont possibles ?',
        answer:
          'Les partenariats peuvent prendre différentes formes : soutien financier, matériel, équipement, services, communication ou accompagnement technique.',
      },

      {
        question: 'Comment devenir partenaire ?',
        answer:
          "Les entreprises et structures intéressées peuvent prendre contact afin d'échanger sur leurs possibilités d'accompagnement et sur les besoins du projet.",
      },
    ],
  },

  {
    id: 'soutenir',
    number: '05',
    label: 'Soutenir',
    title: "Faire partie de l'aventure",
    description:
      'Plusieurs façons de contribuer au développement de Parki Trek.',
    image: '/assets/imgs/home/faq/soutenir.jpg',

    questions: [
      {
        question: 'Comment soutenir financièrement Parki Trek ?',
        answer:
          'Le projet peut être soutenu financièrement par différents moyens présentés sur la page dédiée au soutien du projet.',
      },

      {
        question: 'Peut-on aider sans faire de don ?',
        answer:
          "Oui. Partager le projet, parler de l'aventure autour de soi, suivre les contenus et participer aux événements sont également des façons de contribuer à sa visibilité.",
      },

      {
        question: "Comment suivre l'aventure ?",
        answer:
          "Les différentes étapes du projet pourront être suivies à travers les réseaux sociaux, les vidéos, les événements et les contenus publiés pendant l'aventure.",
      },
    ],
  },

  {
    id: 'aventure',
    number: '06',
    label: "L'aventure",
    title: 'Suivre le chemin',
    description: 'Les contenus, les rencontres et les coulisses de Parki Trek.',
    image: '/assets/imgs/home/faq/aventure.jpg',

    questions: [
      {
        question: 'Y aura-t-il des vidéos des treks ?',
        answer:
          "Oui. La vidéo constitue un moyen important de raconter les paysages, les rencontres, les difficultés, les réussites et les coulisses de l'aventure.",
      },

      {
        question: 'Où suivre les actualités du projet ?',
        answer:
          'Les actualités pourront être suivies sur les différents réseaux sociaux et sur le site officiel de Parki Trek.',
      },

      {
        question: "Comment rester informé de l'évolution du projet ?",
        answer:
          'Les nouveaux treks, événements, partenariats et contenus pourront être annoncés progressivement sur les différents canaux de communication du projet.',
      },
    ],
  },
];
