import type { LegalDocuments } from '../../types';

export const legal: LegalDocuments = {
  terms: {
    title: 'Conditions générales d’utilisation',
    updated: 'Dernière mise à jour : 5 décembre 2026',
    sections: [
      {
        heading: '1. Objet',
        paragraphs: [
          'Mon Dressing est une application gratuite qui permet de numériser son dressing, de composer des tenues et de recevoir des suggestions d’une styliste basée sur l’intelligence artificielle.',
          'Les présentes conditions encadrent l’utilisation de l’application. En créant un compte ou en l’utilisant, vous les acceptez.',
        ],
      },
      {
        heading: '2. Compte',
        paragraphs: [
          'Pour utiliser l’application, vous créez un compte avec une adresse email et un mot de passe, ou via Google. Vous garantissez que les informations fournies sont exactes et vous êtes responsable de la confidentialité de vos identifiants.',
          'L’application est destinée aux personnes de 15 ans et plus. Les mineurs de moins de 15 ans doivent disposer de l’accord de leur représentant légal.',
        ],
      },
      {
        heading: '3. Vos contenus',
        paragraphs: [
          'Les photos, descriptions et tenues que vous ajoutez restent les vôtres. Vous nous autorisez uniquement à les stocker et à les traiter pour faire fonctionner l’application : affichage, analyse du vêtement, suggestions de tenues.',
          'Vous vous engagez à n’ajouter que des contenus dont vous détenez les droits et qui ne portent pas atteinte aux droits d’autrui (pas de photos de personnes sans leur accord, pas de contenu illicite).',
        ],
      },
      {
        heading: '4. Suggestions de l’IA',
        paragraphs: [
          'Les tenues, descriptions et conseils sont générés automatiquement à partir de votre dressing. Ils sont fournis à titre indicatif : ils peuvent être imparfaits et ne remplacent pas votre jugement.',
          'L’analyse d’une photo peut se tromper sur la catégorie, la couleur ou la matière : vous pouvez toujours corriger les informations.',
        ],
      },
      {
        heading: '5. Utilisation acceptable',
        paragraphs: [
          'Il est interdit de perturber le service, de tenter d’accéder aux données d’autres utilisateurs, de contourner les mesures de sécurité ou d’utiliser l’application à des fins illicites.',
        ],
      },
      {
        heading: '6. Disponibilité',
        paragraphs: [
          'L’application est fournie « en l’état », gratuitement et sans garantie de disponibilité continue. Elle peut être modifiée, interrompue ou supprimée à tout moment, notamment pour maintenance ou évolution.',
        ],
      },
      {
        heading: '7. Responsabilité',
        paragraphs: [
          'Dans les limites permises par la loi, l’éditrice ne peut être tenue responsable des dommages indirects liés à l’utilisation de l’application, ni de la perte de données due à un événement hors de son contrôle. Nous vous conseillons de conserver vos propres copies de vos photos.',
        ],
      },
      {
        heading: '8. Suppression du compte',
        paragraphs: [
          'Vous pouvez supprimer votre compte à tout moment depuis Profil, puis « Supprimer mon compte ». La suppression efface définitivement votre compte, vos vêtements, vos tenues et vos photos.',
          'Nous pouvons suspendre ou supprimer un compte en cas de non-respect des présentes conditions.',
        ],
      },
      {
        heading: '9. Évolution des conditions',
        paragraphs: [
          'Ces conditions peuvent évoluer. En cas de changement important, vous en serez informée dans l’application. La poursuite de l’utilisation vaut acceptation de la nouvelle version.',
        ],
      },
      {
        heading: '10. Droit applicable',
        paragraphs: [
          'Les présentes conditions sont soumises au droit français. En cas de litige, une solution amiable sera recherchée avant toute action devant les tribunaux compétents. Les consommateurs peuvent recourir gratuitement à un médiateur de la consommation.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Confidentialité et RGPD',
    updated: 'Dernière mise à jour : 5 décembre 2026',
    sections: [
      {
        heading: '1. Qui est responsable de vos données ?',
        paragraphs: [
          'L’éditrice de l’application Mon Dressing est responsable du traitement de vos données personnelles, au sens du Règlement général sur la protection des données (RGPD).',
        ],
      },
      {
        heading: '2. Données collectées',
        paragraphs: [
          'Compte : adresse email, mot de passe (stocké de manière chiffrée, jamais lisible), prénom et nom si vous les renseignez, identifiant Google si vous vous connectez avec Google.',
          'Dressing : photos de vos vêtements, noms, marques, tailles, catégories, couleurs, saisons et styles que vous saisissez ou qui sont déduits de la photo.',
          'Tenues : tenues enregistrées, favoris, et tenues que vous refusez (pour que l’IA apprenne vos goûts).',
          'Préférences sur votre appareil : thème et langue, conservés localement sur votre appareil.',
        ],
      },
      {
        heading: '3. Pourquoi et sur quelle base légale',
        paragraphs: [
          'Fournir le service (compte, dressing, tenues, suggestions) : exécution du contrat que constituent les conditions d’utilisation.',
          'Sécuriser l’application et prévenir les abus : intérêt légitime.',
          'Nous ne faisons ni publicité ciblée, ni revente de vos données, ni profilage à des fins commerciales.',
        ],
      },
      {
        heading: '4. Destinataires et sous-traitants',
        paragraphs: [
          'Vos données sont traitées par des prestataires techniques strictement nécessaires : Supabase (authentification, base de données, stockage des photos), Vercel (hébergement de l’application) et, lorsque l’analyse ou les suggestions par IA sont activées, Google (modèle Gemini) qui reçoit la photo ou la liste de pièces nécessaire à la demande.',
          'Ces prestataires peuvent être situés hors de l’Union européenne. Dans ce cas, les transferts sont encadrés par des garanties appropriées (clauses contractuelles types ou décision d’adéquation).',
        ],
      },
      {
        heading: '5. Durée de conservation',
        paragraphs: [
          'Vos données sont conservées tant que votre compte existe. Lorsque vous supprimez votre compte, vos données (compte, vêtements, tenues, photos) sont supprimées. Des copies techniques de sauvegarde peuvent subsister pour une durée limitée avant effacement définitif.',
        ],
      },
      {
        heading: '6. Vos droits',
        paragraphs: [
          'Vous disposez des droits d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données, ainsi que du droit de retirer votre consentement à tout moment.',
          'Dans l’application, vous pouvez modifier vos informations (Profil), consulter l’ensemble de vos données (dressing et tenues) et supprimer définitivement votre compte (Profil, « Supprimer mon compte »).',
          'Pour toute autre demande, contactez l’éditrice de l’application. Vous pouvez aussi introduire une réclamation auprès de la CNIL (www.cnil.fr).',
        ],
      },
      {
        heading: '7. Cookies et stockage local',
        paragraphs: [
          'L’application n’utilise aucun cookie publicitaire ni outil de mesure d’audience. Elle utilise uniquement le stockage de votre navigateur pour des besoins techniques : maintenir votre session de connexion, mémoriser votre thème et votre langue, et conserver temporairement la dernière tenue générée.',
        ],
      },
      {
        heading: '8. Sécurité',
        paragraphs: [
          'Les échanges sont chiffrés (HTTPS). Vos photos sont stockées dans un espace privé, accessible uniquement depuis votre compte grâce à des règles d’accès strictes. Aucune sécurité n’est absolue : choisissez un mot de passe unique et robuste.',
        ],
      },
      {
        heading: '9. Mineurs',
        paragraphs: [
          'L’application n’est pas destinée aux enfants de moins de 15 ans. Si vous pensez qu’un mineur de moins de 15 ans a créé un compte sans autorisation, contactez-nous pour le faire supprimer.',
        ],
      },
      {
        heading: '10. Évolution de cette politique',
        paragraphs: [
          'Cette politique peut être mise à jour ; la date de dernière mise à jour figure en haut de cette page.',
        ],
      },
    ],
  },
};
