// Dutch Legal Requirements for each document type
// Based on Dutch civil law (Burgerlijk Wetboek) and relevant regulations

export const dutchLegalRequirements = {
  // Category I - Essential Legal Documents
  will: {
    en: {
      title: 'Last Will & Testament - Dutch Legal Requirements',
      sources: [
        { name: 'Burgerlijk Wetboek Boek 4 (Inheritance Law)', url: 'https://wetten.overheid.nl/BWBR0002761' },
        { name: 'Centraal Testamentenregister (CTR)', url: 'https://www.notaris.nl/centraal-testamentenregister' },
        { name: 'Rijksoverheid - Testament', url: 'https://www.rijksoverheid.nl/onderwerpen/testament-en-erfenis' },
      ],
      requirements: [
        {
          title: 'Notarial Deed Required',
          description: 'Under Dutch law (Article 4:94 BW), a valid will must be executed as a notarial deed (notariële akte) before a civil-law notary (notaris).',
          lawReference: 'Art. 4:94 BW',
          mandatory: true,
        },
        {
          title: 'Central Testamentary Register',
          description: 'The will must be registered in the Central Testamentary Register (Centraal Testamentenregister - CTR) maintained by the Royal Dutch Notarial Association.',
          lawReference: 'Wet op het notarisambt',
          mandatory: true,
        },
        {
          title: 'Testamentary Capacity',
          description: 'The testator must be at least 16 years old and of sound mind at the time of making the will (Article 4:55 BW).',
          lawReference: 'Art. 4:55 BW',
          mandatory: true,
        },
        {
          title: 'Legitime Portie (Forced Heirship)',
          description: 'Dutch law provides for a statutory portion (legitieme portie) for children. They are entitled to half of what they would have received under intestate succession.',
          lawReference: 'Art. 4:63-4:80 BW',
          mandatory: true,
        },
        {
          title: 'Witnesses',
          description: 'No witnesses are required when the will is executed before a notary, but the notary may require witnesses in certain circumstances.',
          lawReference: 'Art. 4:109 BW',
          mandatory: false,
        },
      ],
      tips: [
        'Consult with a Dutch notary (notaris) to ensure your will complies with Dutch law',
        'Update your will after major life events (marriage, divorce, children)',
        'Consider the tax implications (erfbelasting) for your heirs',
        'If you have assets in multiple countries, consider making wills for each jurisdiction',
      ],
    },
    nl: {
      title: 'Testament - Nederlandse Wettelijke Vereisten',
      sources: [
        { name: 'Burgerlijk Wetboek Boek 4 (Erfrecht)', url: 'https://wetten.overheid.nl/BWBR0002761' },
        { name: 'Centraal Testamentenregister (CTR)', url: 'https://www.notaris.nl/centraal-testamentenregister' },
        { name: 'Rijksoverheid - Testament', url: 'https://www.rijksoverheid.nl/onderwerpen/testament-en-erfenis' },
      ],
      requirements: [
        {
          title: 'Notariële Akte Vereist',
          description: 'Volgens Nederlands recht (Artikel 4:94 BW) moet een geldig testament worden opgesteld als een notariële akte ten overstaan van een notaris.',
          lawReference: 'Art. 4:94 BW',
          mandatory: true,
        },
        {
          title: 'Centraal Testamentenregister',
          description: 'Het testament moet worden geregistreerd in het Centraal Testamentenregister (CTR), beheerd door de Koninklijke Notariële Beroepsorganisatie.',
          lawReference: 'Wet op het notarisambt',
          mandatory: true,
        },
        {
          title: 'Testeerbevoegdheid',
          description: 'De testateur moet minimaal 16 jaar oud zijn en wilsbekwaam op het moment van het opstellen van het testament (Artikel 4:55 BW).',
          lawReference: 'Art. 4:55 BW',
          mandatory: true,
        },
        {
          title: 'Legitieme Portie',
          description: 'Nederlands recht voorziet in een legitieme portie voor kinderen. Zij hebben recht op de helft van wat zij zouden hebben ontvangen bij wettelijke erfopvolging.',
          lawReference: 'Art. 4:63-4:80 BW',
          mandatory: true,
        },
        {
          title: 'Getuigen',
          description: 'Geen getuigen zijn vereist wanneer het testament wordt opgesteld ten overstaan van een notaris, maar de notaris kan in bepaalde omstandigheden getuigen eisen.',
          lawReference: 'Art. 4:109 BW',
          mandatory: false,
        },
      ],
      tips: [
        'Raadpleeg een Nederlandse notaris om te zorgen dat uw testament voldoet aan de Nederlandse wet',
        'Werk uw testament bij na belangrijke levensgebeurtenissen (huwelijk, scheiding, kinderen)',
        'Overweeg de fiscale gevolgen (erfbelasting) voor uw erfgenamen',
        'Als u bezittingen heeft in meerdere landen, overweeg dan testamenten voor elke jurisdictie',
      ],
    },
  },

  dutchId: {
    en: {
      title: 'Dutch ID Card - Requirements & eIDAS Compliance',
      sources: [
        { name: 'Paspoortwet (Passport Act)', url: 'https://wetten.overheid.nl/BWBR0005212' },
        { name: 'RvIG - Identity Documents', url: 'https://www.rvig.nl/identiteitsdocumenten' },
        { name: 'EU eIDAS Regulation 2024/1183', url: 'https://eur-lex.europa.eu/eli/reg/2024/1183' },
        { name: 'European Digital Identity Wallet', url: 'https://commission.europa.eu/strategy-and-policy/priorities-2019-2024/europe-fit-digital-age/european-digital-identity_en' },
      ],
      requirements: [
        {
          title: 'Valid for EU Travel',
          description: 'The Dutch ID card (Nederlandse identiteitskaart) is valid for travel within EU/EEA countries and certain other countries. Valid for 10 years for adults, 5 years for those under 18.',
          lawReference: 'Art. 2 Paspoortwet',
          mandatory: true,
        },
        {
          title: 'BSN Number',
          description: 'Your Dutch ID card contains your BSN (Burgerservicenummer), your unique citizen service number used for all government and official interactions.',
          lawReference: 'Wet algemene bepalingen BSN',
          mandatory: true,
        },
        {
          title: 'eIDAS Compliance',
          description: 'Under EU Regulation 2024/1183 (eIDAS 2.0), the Dutch ID can be linked to the European Digital Identity Wallet for cross-border identification and signing.',
          lawReference: 'EU Reg. 2024/1183',
          mandatory: false,
        },
        {
          title: 'Biometric Data',
          description: 'Dutch ID cards contain a chip with biometric data (facial image and fingerprints) for identity verification.',
          lawReference: 'Art. 3 Paspoortwet',
          mandatory: true,
        },
        {
          title: 'Mandatory Identification',
          description: 'In the Netherlands, you must be able to show a valid ID from age 14 when asked by authorities (identificatieplicht).',
          lawReference: 'Wet op de identificatieplicht',
          mandatory: true,
        },
      ],
      tips: [
        'Apply for renewal at least 6 weeks before expiry at your municipality (gemeente)',
        'Report loss or theft immediately to the police and your municipality',
        'Link your ID to the EU Digital Identity Wallet for convenient digital verification',
        'Keep a secure digital copy in your vault for emergencies',
        'Check DigiD login options enabled for your ID card',
      ],
    },
    nl: {
      title: 'Nederlandse Identiteitskaart - Vereisten & eIDAS Conformiteit',
      sources: [
        { name: 'Paspoortwet', url: 'https://wetten.overheid.nl/BWBR0005212' },
        { name: 'RvIG - Identiteitsdocumenten', url: 'https://www.rvig.nl/identiteitsdocumenten' },
        { name: 'EU eIDAS Verordening 2024/1183', url: 'https://eur-lex.europa.eu/eli/reg/2024/1183' },
        { name: 'Europese Digitale Identiteitsportemonnee', url: 'https://commission.europa.eu/strategy-and-policy/priorities-2019-2024/europe-fit-digital-age/european-digital-identity_nl' },
      ],
      requirements: [
        {
          title: 'Geldig voor EU Reizen',
          description: 'De Nederlandse identiteitskaart is geldig voor reizen binnen EU/EER-landen en bepaalde andere landen. Geldig voor 10 jaar voor volwassenen, 5 jaar voor personen onder 18.',
          lawReference: 'Art. 2 Paspoortwet',
          mandatory: true,
        },
        {
          title: 'BSN Nummer',
          description: 'Uw Nederlandse ID-kaart bevat uw BSN (Burgerservicenummer), uw unieke burgerservicenummer dat wordt gebruikt voor alle overheids- en officiële interacties.',
          lawReference: 'Wet algemene bepalingen BSN',
          mandatory: true,
        },
        {
          title: 'eIDAS Conformiteit',
          description: 'Onder EU-verordening 2024/1183 (eIDAS 2.0) kan de Nederlandse ID worden gekoppeld aan de Europese Digitale Identiteitsportemonnee voor grensoverschrijdende identificatie en ondertekening.',
          lawReference: 'EU Verord. 2024/1183',
          mandatory: false,
        },
        {
          title: 'Biometrische Gegevens',
          description: 'Nederlandse ID-kaarten bevatten een chip met biometrische gegevens (gezichtsafbeelding en vingerafdrukken) voor identiteitsverificatie.',
          lawReference: 'Art. 3 Paspoortwet',
          mandatory: true,
        },
        {
          title: 'Identificatieplicht',
          description: 'In Nederland moet u vanaf 14 jaar een geldig identiteitsbewijs kunnen tonen wanneer de autoriteiten daarom vragen.',
          lawReference: 'Wet op de identificatieplicht',
          mandatory: true,
        },
      ],
      tips: [
        'Vraag verlenging aan ten minste 6 weken voor vervaldatum bij uw gemeente',
        'Meld verlies of diefstal onmiddellijk bij de politie en uw gemeente',
        'Koppel uw ID aan de EU Digitale Identiteitsportemonnee voor handige digitale verificatie',
        'Bewaar een veilige digitale kopie in uw kluis voor noodgevallen',
        'Controleer DigiD inlogopties die zijn ingeschakeld voor uw ID-kaart',
      ],
    },
  },

  bsnVerification: {
    en: {
      title: 'BSN Verification - Dutch Legal Requirements',
      sources: [
        { name: 'Wet algemene bepalingen burgerservicenummer', url: 'https://wetten.overheid.nl/BWBR0022428' },
        { name: 'RvIG - BSN', url: 'https://www.rvig.nl/bsn' },
        { name: 'DigiD', url: 'https://www.digid.nl/' },
      ],
      requirements: [
        {
          title: 'Unique Identifier',
          description: 'The BSN (Burgerservicenummer) is a unique 9-digit number assigned to everyone registered in the Netherlands personal records database (BRP).',
          lawReference: 'Art. 1 Wet BSN',
          mandatory: true,
        },
        {
          title: 'Authorized Use Only',
          description: 'Only authorized organizations (government, healthcare, employers) may request your BSN. Others may not ask for or use your BSN.',
          lawReference: 'Art. 10 Wet BSN',
          mandatory: true,
        },
        {
          title: 'DigiD Verification',
          description: 'Your BSN can be verified through DigiD, which provides High assurance level identification under eIDAS regulation.',
          lawReference: 'eIDAS Art. 8',
          mandatory: false,
        },
      ],
      tips: [
        'Never share your BSN with unauthorized parties',
        'Verify that organizations requesting your BSN are legally entitled to do so',
        'Use DigiD for secure BSN verification with government services',
        'Import your BSN verification to the EU Digital Identity Wallet for cross-border use',
      ],
    },
    nl: {
      title: 'BSN Verificatie - Nederlandse Wettelijke Vereisten',
      sources: [
        { name: 'Wet algemene bepalingen burgerservicenummer', url: 'https://wetten.overheid.nl/BWBR0022428' },
        { name: 'RvIG - BSN', url: 'https://www.rvig.nl/bsn' },
        { name: 'DigiD', url: 'https://www.digid.nl/' },
      ],
      requirements: [
        {
          title: 'Uniek Identificatienummer',
          description: 'Het BSN (Burgerservicenummer) is een uniek 9-cijferig nummer toegewezen aan iedereen die is ingeschreven in de Basisregistratie Personen (BRP).',
          lawReference: 'Art. 1 Wet BSN',
          mandatory: true,
        },
        {
          title: 'Alleen Geautoriseerd Gebruik',
          description: 'Alleen geautoriseerde organisaties (overheid, gezondheidszorg, werkgevers) mogen uw BSN opvragen. Anderen mogen uw BSN niet vragen of gebruiken.',
          lawReference: 'Art. 10 Wet BSN',
          mandatory: true,
        },
        {
          title: 'DigiD Verificatie',
          description: 'Uw BSN kan worden geverifieerd via DigiD, dat identificatie met hoog betrouwbaarheidsniveau biedt onder de eIDAS-verordening.',
          lawReference: 'eIDAS Art. 8',
          mandatory: false,
        },
      ],
      tips: [
        'Deel uw BSN nooit met ongeautoriseerde partijen',
        'Controleer of organisaties die uw BSN opvragen daar wettelijk recht op hebben',
        'Gebruik DigiD voor veilige BSN-verificatie bij overheidsdiensten',
        'Importeer uw BSN-verificatie naar de EU Digitale Identiteitsportemonnee voor grensoverschrijdend gebruik',
      ],
    },
  },

  powerOfAttorney: {
    en: {
      title: 'Power of Attorney - Dutch Legal Requirements',
      sources: [
        { name: 'Burgerlijk Wetboek Boek 3 (Volmacht)', url: 'https://wetten.overheid.nl/BWBR0005291' },
        { name: 'Centraal Levenstestamentenregister', url: 'https://www.cltr.nl/' },
        { name: 'Rijksoverheid - Volmacht', url: 'https://www.rijksoverheid.nl/onderwerpen/levenstestament-en-volmacht' },
      ],
      requirements: [
        {
          title: 'Written Form',
          description: 'A power of attorney (volmacht) must be in writing for most legal acts. For certain acts (real estate transactions), a notarial deed is required.',
          lawReference: 'Art. 3:60 BW',
          mandatory: true,
        },
        {
          title: 'Specific vs General Power',
          description: 'Dutch law distinguishes between specific (bijzondere volmacht) and general powers of attorney (algemene volmacht). Certain acts require specific authorization.',
          lawReference: 'Art. 3:62 BW',
          mandatory: true,
        },
        {
          title: 'Signature Requirements',
          description: 'The principal (volmachtgever) must sign the power of attorney. For notarial powers, identification is required.',
          lawReference: 'Art. 3:61 BW',
          mandatory: true,
        },
        {
          title: 'Revocability',
          description: 'Powers of attorney are generally revocable unless made irrevocable (onherroepelijk) for a specific purpose and limited time.',
          lawReference: 'Art. 3:72 BW',
          mandatory: false,
        },
      ],
      tips: [
        'Consider creating a lasting power of attorney (levenstestament) for incapacity situations',
        'Specify exactly which powers you are granting',
        'Register important powers of attorney with the Central Lasting Powers of Attorney Register',
        'Review and update powers of attorney periodically',
      ],
    },
    nl: {
      title: 'Volmacht - Nederlandse Wettelijke Vereisten',
      sources: [
        { name: 'Burgerlijk Wetboek Boek 3 (Volmacht)', url: 'https://wetten.overheid.nl/BWBR0005291' },
        { name: 'Centraal Levenstestamentenregister', url: 'https://www.cltr.nl/' },
        { name: 'Rijksoverheid - Volmacht', url: 'https://www.rijksoverheid.nl/onderwerpen/levenstestament-en-volmacht' },
      ],
      requirements: [
        {
          title: 'Schriftelijke Vorm',
          description: 'Een volmacht moet schriftelijk zijn voor de meeste rechtshandelingen. Voor bepaalde handelingen (vastgoedtransacties) is een notariële akte vereist.',
          lawReference: 'Art. 3:60 BW',
          mandatory: true,
        },
        {
          title: 'Bijzondere vs Algemene Volmacht',
          description: 'Nederlands recht onderscheidt bijzondere volmachten en algemene volmachten. Bepaalde handelingen vereisen specifieke autorisatie.',
          lawReference: 'Art. 3:62 BW',
          mandatory: true,
        },
        {
          title: 'Handtekeningvereisten',
          description: 'De volmachtgever moet de volmacht ondertekenen. Voor notariële volmachten is identificatie vereist.',
          lawReference: 'Art. 3:61 BW',
          mandatory: true,
        },
        {
          title: 'Herroepbaarheid',
          description: 'Volmachten zijn over het algemeen herroepbaar, tenzij onherroepelijk gemaakt voor een specifiek doel en beperkte tijd.',
          lawReference: 'Art. 3:72 BW',
          mandatory: false,
        },
      ],
      tips: [
        'Overweeg het opstellen van een levenstestament voor situaties van wilsonbekwaamheid',
        'Specificeer precies welke bevoegdheden u verleent',
        'Registreer belangrijke volmachten in het Centraal Levenstestamentenregister',
        'Controleer en actualiseer volmachten periodiek',
      ],
    },
  },

  healthcarePOA: {
    en: {
      title: 'Healthcare Power of Attorney - Dutch Legal Requirements',
      sources: [
        { name: 'WGBO (Medical Treatment Contracts Act)', url: 'https://wetten.overheid.nl/BWBR0005290' },
        { name: 'Centraal Levenstestamentenregister', url: 'https://www.cltr.nl/' },
        { name: 'Rijksoverheid - Levenstestament', url: 'https://www.rijksoverheid.nl/onderwerpen/levenstestament-en-volmacht' },
        { name: 'KNMG - Artsenrichtlijnen', url: 'https://www.knmg.nl/' },
      ],
      requirements: [
        {
          title: 'Levenstestament (Living Will)',
          description: 'Healthcare powers are typically included in a levenstestament, which should be registered in the Central Lasting Powers of Attorney Register.',
          lawReference: 'WGBO Art. 7:465',
          mandatory: true,
        },
        {
          title: 'Capacity at Time of Creation',
          description: 'The principal must be mentally competent at the time of creating the healthcare power of attorney.',
          lawReference: 'WGBO Art. 7:450',
          mandatory: true,
        },
        {
          title: 'WGBO Compliance',
          description: 'Must comply with the Medical Treatment Contracts Act (WGBO - Wet op de geneeskundige behandelingsovereenkomst).',
          lawReference: 'WGBO',
          mandatory: true,
        },
        {
          title: 'Notarial Form Recommended',
          description: 'While not strictly required, notarial execution provides greater legal certainty and easier acceptance by healthcare providers.',
          lawReference: 'Best Practice',
          mandatory: false,
        },
      ],
      tips: [
        'Discuss your healthcare wishes with your designated representative',
        'Provide copies to your GP and any specialists',
        'Include specific instructions about treatments you do or do not want',
        'Register in the Central Lasting Powers of Attorney Register (CLPR)',
      ],
    },
    nl: {
      title: 'Medische Volmacht - Nederlandse Wettelijke Vereisten',
      sources: [
        { name: 'WGBO (Wet op de geneeskundige behandelingsovereenkomst)', url: 'https://wetten.overheid.nl/BWBR0005290' },
        { name: 'Centraal Levenstestamentenregister', url: 'https://www.cltr.nl/' },
        { name: 'Rijksoverheid - Levenstestament', url: 'https://www.rijksoverheid.nl/onderwerpen/levenstestament-en-volmacht' },
        { name: 'KNMG - Artsenrichtlijnen', url: 'https://www.knmg.nl/' },
      ],
      requirements: [
        {
          title: 'Levenstestament',
          description: 'Medische volmachten worden meestal opgenomen in een levenstestament, dat moet worden geregistreerd in het Centraal Levenstestamentenregister.',
          lawReference: 'WGBO Art. 7:465',
          mandatory: true,
        },
        {
          title: 'Wilsbekwaamheid bij Opstellen',
          description: 'De volmachtgever moet wilsbekwaam zijn op het moment van het opstellen van de medische volmacht.',
          lawReference: 'WGBO Art. 7:450',
          mandatory: true,
        },
        {
          title: 'WGBO Naleving',
          description: 'Moet voldoen aan de Wet op de geneeskundige behandelingsovereenkomst (WGBO).',
          lawReference: 'WGBO',
          mandatory: true,
        },
        {
          title: 'Notariële Vorm Aanbevolen',
          description: 'Hoewel niet strikt vereist, biedt notariële uitvoering meer rechtszekerheid en gemakkelijkere acceptatie door zorgverleners.',
          lawReference: 'Best Practice',
          mandatory: false,
        },
      ],
      tips: [
        'Bespreek uw zorgwensen met uw aangewezen vertegenwoordiger',
        'Verstrek kopieën aan uw huisarts en specialisten',
        'Neem specifieke instructies op over behandelingen die u wel of niet wilt',
        'Registreer in het Centraal Levenstestamentenregister (CLTR)',
      ],
    },
  },

  advanceDirective: {
    en: {
      title: 'Advance Healthcare Directive - Dutch Legal Requirements',
      sources: [
        { name: 'WGBO (Medical Treatment Contracts Act)', url: 'https://wetten.overheid.nl/BWBR0005290' },
        { name: 'Euthanasiewet (WTL)', url: 'https://wetten.overheid.nl/BWBR0012410' },
        { name: 'NVVE - Nederlandse Vereniging voor Vrijwillig Levenseinde', url: 'https://www.nvve.nl/' },
        { name: 'Rijksoverheid - Euthanasie', url: 'https://www.rijksoverheid.nl/onderwerpen/levenseinde-en-euthanasie' },
      ],
      requirements: [
        {
          title: 'Written Declaration',
          description: 'The directive must be in writing. The WGBO recognizes written statements about medical treatment refusal.',
          lawReference: 'WGBO Art. 7:450',
          mandatory: true,
        },
        {
          title: 'Clear and Specific',
          description: 'Instructions must be clear and specific enough that healthcare providers can understand and follow them.',
          lawReference: 'WGBO Art. 7:450',
          mandatory: true,
        },
        {
          title: 'Dated and Signed',
          description: 'The directive must be dated and signed by the person making it.',
          lawReference: 'WGBO Art. 7:450',
          mandatory: true,
        },
        {
          title: 'Euthanasia Provisions',
          description: 'For euthanasia requests (under the Euthanasia Act - WTL), specific additional requirements apply including written request and due care criteria.',
          lawReference: 'WTL Art. 2',
          mandatory: true,
        },
      ],
      tips: [
        'Be specific about which treatments you accept or refuse',
        'Consider including provisions for dementia situations',
        'Update your directive every few years or after health changes',
        'Inform your family and healthcare providers about your directive',
      ],
    },
    nl: {
      title: 'Wilsverklaring - Nederlandse Wettelijke Vereisten',
      sources: [
        { name: 'WGBO (Wet op de geneeskundige behandelingsovereenkomst)', url: 'https://wetten.overheid.nl/BWBR0005290' },
        { name: 'Euthanasiewet (WTL)', url: 'https://wetten.overheid.nl/BWBR0012410' },
        { name: 'NVVE - Nederlandse Vereniging voor Vrijwillig Levenseinde', url: 'https://www.nvve.nl/' },
        { name: 'Rijksoverheid - Euthanasie', url: 'https://www.rijksoverheid.nl/onderwerpen/levenseinde-en-euthanasie' },
      ],
      requirements: [
        {
          title: 'Schriftelijke Verklaring',
          description: 'De verklaring moet schriftelijk zijn. De WGBO erkent schriftelijke verklaringen over weigering van medische behandeling.',
          lawReference: 'WGBO Art. 7:450',
          mandatory: true,
        },
        {
          title: 'Duidelijk en Specifiek',
          description: 'Instructies moeten duidelijk en specifiek genoeg zijn zodat zorgverleners ze kunnen begrijpen en opvolgen.',
          mandatory: true,
        },
        {
          title: 'Gedateerd en Ondertekend',
          description: 'De verklaring moet gedateerd en ondertekend zijn door de persoon die deze opstelt.',
          mandatory: true,
        },
        {
          title: 'Euthanasie Bepalingen',
          description: 'Voor euthanasieverzoeken (onder de Wet toetsing levensbeëindiging - WTL) gelden specifieke aanvullende eisen, waaronder een schriftelijk verzoek en zorgvuldigheidscriteria.',
          mandatory: true,
        },
      ],
      tips: [
        'Wees specifiek over welke behandelingen u accepteert of weigert',
        'Overweeg bepalingen voor dementiesituaties op te nemen',
        'Werk uw verklaring elke paar jaar of na gezondheidsveranderingen bij',
        'Informeer uw familie en zorgverleners over uw verklaring',
      ],
    },
  },

  birthCertificate: {
    en: {
      title: 'Birth Certificate - Dutch Legal Requirements',
      requirements: [
        {
          title: 'Official Registration',
          description: 'Births must be registered with the municipality within 3 days. The birth certificate (geboorteakte) is an official document.',
          mandatory: true,
        },
        {
          title: 'Certified Copies',
          description: 'Only certified copies (afschrift or uittreksel) issued by the municipality are legally valid.',
          mandatory: true,
        },
        {
          title: 'Apostille for International Use',
          description: 'For use abroad, Dutch birth certificates may need an apostille from the court.',
          mandatory: false,
        },
      ],
      tips: [
        'Keep the original in a safe place and use certified copies',
        'Request new certified copies from your municipality if needed',
        'International format extracts are available for use abroad',
      ],
    },
    nl: {
      title: 'Geboorteakte - Nederlandse Wettelijke Vereisten',
      requirements: [
        {
          title: 'Officiële Registratie',
          description: 'Geboorten moeten binnen 3 dagen bij de gemeente worden geregistreerd. De geboorteakte is een officieel document.',
          mandatory: true,
        },
        {
          title: 'Gewaarmerkte Kopieën',
          description: 'Alleen gewaarmerkte kopieën (afschrift of uittreksel) uitgegeven door de gemeente zijn rechtsgeldig.',
          mandatory: true,
        },
        {
          title: 'Apostille voor Internationaal Gebruik',
          description: 'Voor gebruik in het buitenland kan een apostille van de rechtbank nodig zijn.',
          mandatory: false,
        },
      ],
      tips: [
        'Bewaar het origineel op een veilige plek en gebruik gewaarmerkte kopieën',
        'Vraag indien nodig nieuwe gewaarmerkte kopieën aan bij uw gemeente',
        'Internationaal format uittreksels zijn beschikbaar voor gebruik in het buitenland',
      ],
    },
  },

  marriageCertificate: {
    en: {
      title: 'Marriage Certificate - Dutch Legal Requirements',
      requirements: [
        {
          title: 'Civil Marriage Required',
          description: 'Only civil marriages performed by a registrar are legally recognized in the Netherlands.',
          mandatory: true,
        },
        {
          title: 'Registration in Civil Registry',
          description: 'The marriage is recorded in the Civil Registry (burgerlijke stand) of the municipality.',
          mandatory: true,
        },
        {
          title: 'Marriage Contract (Optional)',
          description: 'A marriage contract (huwelijkse voorwaarden) must be executed before a notary to deviate from the default matrimonial property regime.',
          mandatory: false,
        },
      ],
      tips: [
        'Keep your marriage certificate safe; you need it for many legal matters',
        'If married abroad, register your marriage in the Netherlands',
        'Consider a marriage contract to protect your assets',
      ],
    },
    nl: {
      title: 'Huwelijksakte - Nederlandse Wettelijke Vereisten',
      requirements: [
        {
          title: 'Burgerlijk Huwelijk Vereist',
          description: 'Alleen burgerlijke huwelijken voltrokken door een ambtenaar van de burgerlijke stand worden in Nederland wettelijk erkend.',
          mandatory: true,
        },
        {
          title: 'Registratie in Burgerlijke Stand',
          description: 'Het huwelijk wordt geregistreerd in de burgerlijke stand van de gemeente.',
          mandatory: true,
        },
        {
          title: 'Huwelijkse Voorwaarden (Optioneel)',
          description: 'Huwelijkse voorwaarden moeten bij notariële akte worden opgesteld om af te wijken van het wettelijke huwelijksvermogensrecht.',
          mandatory: false,
        },
      ],
      tips: [
        'Bewaar uw huwelijksakte goed; u heeft deze nodig voor veel juridische zaken',
        'Als u in het buitenland bent getrouwd, registreer uw huwelijk in Nederland',
        'Overweeg huwelijkse voorwaarden om uw vermogen te beschermen',
      ],
    },
  },

  lifeInsurance: {
    en: {
      title: 'Life Insurance - Dutch Legal Requirements',
      requirements: [
        {
          title: 'Insurance Contract (Verzekeringsovereenkomst)',
          description: 'Life insurance contracts are governed by Book 7.17 of the Dutch Civil Code.',
          mandatory: true,
        },
        {
          title: 'Beneficiary Designation',
          description: 'Beneficiaries should be clearly designated in the policy or by separate declaration.',
          mandatory: true,
        },
        {
          title: 'AFM Supervision',
          description: 'Insurance companies must be licensed and supervised by the Netherlands Authority for the Financial Markets (AFM) and De Nederlandsche Bank (DNB).',
          mandatory: true,
        },
        {
          title: 'Tax Implications',
          description: 'Life insurance payouts may be subject to inheritance tax (erfbelasting) depending on the beneficiary designation.',
          mandatory: false,
        },
      ],
      tips: [
        'Review your beneficiary designations regularly',
        'Consider the tax implications for your beneficiaries',
        'Keep policy documents and contact information accessible',
        'Inform your beneficiaries about the existence of the policy',
      ],
    },
    nl: {
      title: 'Levensverzekering - Nederlandse Wettelijke Vereisten',
      requirements: [
        {
          title: 'Verzekeringsovereenkomst',
          description: 'Levensverzekeringen worden geregeld in Boek 7.17 van het Burgerlijk Wetboek.',
          mandatory: true,
        },
        {
          title: 'Begunstigde Aanwijzing',
          description: 'Begunstigden moeten duidelijk worden aangewezen in de polis of bij aparte verklaring.',
          mandatory: true,
        },
        {
          title: 'AFM Toezicht',
          description: 'Verzekeringsmaatschappijen moeten een vergunning hebben en staan onder toezicht van de AFM en De Nederlandsche Bank (DNB).',
          mandatory: true,
        },
        {
          title: 'Fiscale Gevolgen',
          description: 'Uitkeringen uit levensverzekeringen kunnen onderhevig zijn aan erfbelasting, afhankelijk van de begunstigingsclausule.',
          mandatory: false,
        },
      ],
      tips: [
        'Controleer uw begunstigingsclausules regelmatig',
        'Overweeg de fiscale gevolgen voor uw begunstigden',
        'Houd polisdocumenten en contactgegevens toegankelijk',
        'Informeer uw begunstigden over het bestaan van de polis',
      ],
    },
  },

  propertyDeeds: {
    en: {
      title: 'Property Deeds - Dutch Legal Requirements',
      requirements: [
        {
          title: 'Notarial Deed Required',
          description: 'Transfer of real property (onroerend goed) in the Netherlands requires a notarial deed (notariële akte).',
          mandatory: true,
        },
        {
          title: 'Land Registry Registration',
          description: 'The deed must be registered in the Land Registry (Kadaster) for the transfer to be valid against third parties.',
          mandatory: true,
        },
        {
          title: 'Transfer Tax',
          description: 'Transfer tax (overdrachtsbelasting) of 2% applies to residential property, 10.4% for other property (with exemptions for first-time buyers under 35).',
          mandatory: true,
        },
        {
          title: 'Title Search',
          description: 'The notary must perform a title search to verify ownership and check for encumbrances.',
          mandatory: true,
        },
      ],
      tips: [
        'Keep your property deed in a safe place',
        'Register any mortgages or other encumbrances',
        'Check your Kadaster registration regularly',
        'Consider a VvE (owners association) check for apartments',
      ],
    },
    nl: {
      title: 'Eigendomsakte - Nederlandse Wettelijke Vereisten',
      requirements: [
        {
          title: 'Notariële Akte Vereist',
          description: 'Overdracht van onroerend goed in Nederland vereist een notariële akte.',
          mandatory: true,
        },
        {
          title: 'Kadasterregistratie',
          description: 'De akte moet worden geregistreerd bij het Kadaster om de overdracht rechtsgeldig te maken tegenover derden.',
          mandatory: true,
        },
        {
          title: 'Overdrachtsbelasting',
          description: 'Overdrachtsbelasting van 2% geldt voor woningen, 10,4% voor ander vastgoed (met vrijstellingen voor starters onder 35).',
          mandatory: true,
        },
        {
          title: 'Titelonderzoek',
          description: 'De notaris moet een titelonderzoek uitvoeren om eigendom te verifiëren en te controleren op bezwaringen.',
          mandatory: true,
        },
      ],
      tips: [
        'Bewaar uw eigendomsakte op een veilige plek',
        'Registreer hypotheken of andere bezwaringen',
        'Controleer uw Kadasterregistratie regelmatig',
        'Overweeg een VvE-check voor appartementen',
      ],
    },
  },

  // Default template for documents without specific requirements
  default: {
    en: {
      title: 'Document - Dutch Legal Requirements',
      requirements: [
        {
          title: 'Written Form',
          description: 'Many legal documents in the Netherlands require written form to be valid.',
          mandatory: false,
        },
        {
          title: 'Identification',
          description: 'For official documents, proper identification is typically required.',
          mandatory: false,
        },
        {
          title: 'Date and Signature',
          description: 'Documents should be dated and signed to ensure validity.',
          mandatory: false,
        },
      ],
      tips: [
        'Consult a legal professional for specific requirements',
        'Keep copies of important documents in a secure location',
        'Update documents when circumstances change',
      ],
    },
    nl: {
      title: 'Document - Nederlandse Wettelijke Vereisten',
      requirements: [
        {
          title: 'Schriftelijke Vorm',
          description: 'Veel juridische documenten in Nederland vereisen schriftelijke vorm om geldig te zijn.',
          mandatory: false,
        },
        {
          title: 'Identificatie',
          description: 'Voor officiële documenten is doorgaans een geldig identiteitsbewijs vereist.',
          mandatory: false,
        },
        {
          title: 'Datum en Handtekening',
          description: 'Documenten moeten gedateerd en ondertekend zijn om geldigheid te waarborgen.',
          mandatory: false,
        },
      ],
      tips: [
        'Raadpleeg een juridisch professional voor specifieke vereisten',
        'Bewaar kopieën van belangrijke documenten op een veilige locatie',
        'Werk documenten bij wanneer omstandigheden veranderen',
      ],
    },
  },
};

// Get legal requirements for a specific document type
export const getLegalRequirements = (docKey, language = 'nl') => {
  const requirements = dutchLegalRequirements[docKey] || dutchLegalRequirements.default;
  return requirements[language] || requirements.en;
};
