import type { LegalDocuments } from '../../types';

export const legal: LegalDocuments = {
  terms: {
    title: 'Terms of use',
    updated: 'Last updated: 5 December 2026',
    sections: [
      {
        heading: '1. Purpose',
        paragraphs: [
          'My Wardrobe is a free app that lets you digitize your wardrobe, put outfits together and receive suggestions from an AI-based stylist.',
          'These terms govern your use of the app. By creating an account or using it, you accept them.',
        ],
      },
      {
        heading: '2. Account',
        paragraphs: [
          'To use the app you create an account with an email address and a password, or through Google. You confirm that the information you provide is accurate and you are responsible for keeping your credentials confidential.',
          'The app is intended for people aged 15 and over. Anyone under 15 needs the consent of a legal guardian.',
        ],
      },
      {
        heading: '3. Your content',
        paragraphs: [
          'The photos, descriptions and outfits you add remain yours. You only authorize us to store and process them to run the app: display, garment analysis and outfit suggestions.',
          'You agree to add only content you have the rights to and that does not infringe the rights of others (no photos of people without their consent, no unlawful content).',
        ],
      },
      {
        heading: '4. AI suggestions',
        paragraphs: [
          'Outfits, descriptions and advice are generated automatically from your wardrobe. They are provided for guidance only: they may be imperfect and do not replace your own judgment.',
          'Photo analysis can get the category, color or material wrong. You can always correct the details.',
        ],
      },
      {
        heading: '5. Acceptable use',
        paragraphs: [
          'You must not disrupt the service, attempt to access other users’ data, bypass security measures or use the app for unlawful purposes.',
        ],
      },
      {
        heading: '6. Availability',
        paragraphs: [
          'The app is provided “as is”, free of charge and without any guarantee of continuous availability. It may be changed, interrupted or discontinued at any time, in particular for maintenance or updates.',
        ],
      },
      {
        heading: '7. Liability',
        paragraphs: [
          'To the extent permitted by law, the publisher is not liable for indirect damages arising from the use of the app, nor for data loss caused by events beyond its control. We recommend keeping your own copies of your photos.',
        ],
      },
      {
        heading: '8. Deleting your account',
        paragraphs: [
          'You can delete your account at any time from Profile, then “Delete my account”. Deletion permanently erases your account, garments, outfits and photos.',
          'We may suspend or delete an account that does not comply with these terms.',
        ],
      },
      {
        heading: '9. Changes to these terms',
        paragraphs: [
          'These terms may change. If a change is significant, you will be told in the app. Continuing to use the app means you accept the new version.',
        ],
      },
      {
        heading: '10. Governing law',
        paragraphs: [
          'These terms are governed by French law. In case of a dispute, we will first look for an amicable solution before any action before the competent courts. Consumers may use a consumer mediator free of charge.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy and GDPR',
    updated: 'Last updated: 5 December 2026',
    sections: [
      {
        heading: '1. Who is responsible for your data?',
        paragraphs: [
          'The publisher of the My Wardrobe app is the controller of your personal data within the meaning of the General Data Protection Regulation (GDPR).',
        ],
      },
      {
        heading: '2. Data we collect',
        paragraphs: [
          'Account: email address, password (stored encrypted and never readable), first and last name if you provide them, Google identifier if you sign in with Google.',
          'Wardrobe: photos of your garments, names, brands, sizes, categories, colors, seasons and styles that you enter or that are inferred from the photo.',
          'Outfits: saved outfits, favorites, and outfits you reject (so the AI learns your taste).',
          'Preferences on your device: theme and language, stored locally on your device.',
        ],
      },
      {
        heading: '3. Why we process it and the legal basis',
        paragraphs: [
          'Providing the service (account, wardrobe, outfits, suggestions): performance of the contract formed by the terms of use.',
          'Securing the app and preventing abuse: legitimate interest.',
          'We do not run targeted advertising, sell your data or profile you for commercial purposes.',
        ],
      },
      {
        heading: '4. Recipients and processors',
        paragraphs: [
          'Your data is processed by technical providers strictly necessary to run the app: Supabase (authentication, database, photo storage), Vercel (app hosting) and, when AI analysis or suggestions are enabled, Google (Gemini model), which receives the photo or the list of pieces needed for the request.',
          'These providers may be located outside the European Union. In that case transfers are protected by appropriate safeguards (standard contractual clauses or an adequacy decision).',
        ],
      },
      {
        heading: '5. Retention',
        paragraphs: [
          'Your data is kept as long as your account exists. When you delete your account, your data (account, garments, outfits, photos) is deleted. Technical backup copies may remain for a limited period before being permanently erased.',
        ],
      },
      {
        heading: '6. Your rights',
        paragraphs: [
          'You have the rights of access, rectification, erasure, restriction, objection and portability, and the right to withdraw your consent at any time.',
          'In the app you can edit your information (Profile), view all your data (wardrobe and outfits) and permanently delete your account (Profile, “Delete my account”).',
          'For any other request, contact the publisher of the app. You may also lodge a complaint with your data protection authority (in France, the CNIL: www.cnil.fr).',
        ],
      },
      {
        heading: '7. Cookies and local storage',
        paragraphs: [
          'The app uses no advertising cookies or analytics tools. It only uses your browser’s storage for technical needs: keeping you signed in, remembering your theme and language, and temporarily keeping the last generated outfit.',
        ],
      },
      {
        heading: '8. Security',
        paragraphs: [
          'Traffic is encrypted (HTTPS). Your photos are stored in a private space reachable only from your account through strict access rules. No security is absolute: choose a unique, strong password.',
        ],
      },
      {
        heading: '9. Minors',
        paragraphs: [
          'The app is not intended for children under 15. If you believe a child under 15 has created an account without permission, contact us so we can delete it.',
        ],
      },
      {
        heading: '10. Changes to this policy',
        paragraphs: [
          'This policy may be updated; the date of the last update appears at the top of this page.',
        ],
      },
    ],
  },
};
