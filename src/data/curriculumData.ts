import {
  AnatomyStructure,
  AssessmentItem,
  ClinicalCase,
  CompetencyCardData,
  PathwayLesion,
} from '../types/lesson';

export const ANATOMY_STRUCTURES: AnatomyStructure[] = [
  {
    id: 'sclerotica',
    name: 'Sclerotica',
    tunicGroup: 'Tunica externă (fibroasă)',
    standardSummary:
      'Porțiunea posterioară, opacă și alb-sidefie a tunicii fibroase (aproximativ 5/6 din globul ocular). Are rol protector, menține forma globului ocular și oferă inserție mușchilor extrinseci.',
    cesSummary:
      'Învelișul alb, tare și protector din spatele ochiului. Pe el se prind mușchii care mișcă ochiul.',
    keyFacts: [
      'Structură fibroasă rezistentă, inextensibilă.',
      'Posterior este perforată de fibrele nervului optic (lama ciuruită).',
      'Anterior se continuă fără limită netă cu corneea transparentă.',
    ],
    competencyRef: 'Competența 1.1',
  },
  {
    id: 'cornee',
    name: 'Corneea transparentă',
    tunicGroup: 'Tunica externă (fibroasă)',
    diopters: '~40 D',
    standardSummary:
      'Porțiunea anterioară a tunicii externe (1/6 din glob), bombată și complet transparentă. Este avasculară, dar foarte bogat inervată prin terminații nervoase libere (sensibilitate dureroasă și tactilă).',
    cesSummary:
      'Fereastra transparentă din fața ochiului. Nu are vase de sânge, dar simte imediat atingerea și direcționează lumina.',
    keyFacts: [
      'Asigură aproximativ două treimi (~40 dioptrii) din puterea totală de refracție a ochiului.',
      'Hrănirea ei se realizează prin difuziune din umoarea apoasă și lacrimi.',
      'Declanșează reflexul cornean de clipire la atingere.',
    ],
    competencyRef: 'Competența 1.1',
  },
  {
    id: 'coroida',
    name: 'Coroida',
    tunicGroup: 'Tunica medie (vasculară)',
    standardSummary:
      'Membrană bogat vascularizată și pigmentată (conține melanină) situată între sclerotică și retină. Asigură nutriția retinei externe și formează o cameră obscură care absoarbe lumina difuză.',
    cesSummary:
      'Stratul mijlociu plin de vase de sânge și pigment închis la culoare. Hrănește retina și oprește reflexiile nedorite.',
    keyFacts: [
      'Previne reflexiile interne ale razelor luminoase în globul ocular.',
      'Posterior prezintă un orificiu prin care iese nervul optic.',
      'Anterior se continuă cu corpul ciliar.',
    ],
    competencyRef: 'Competența 1.1',
  },
  {
    id: 'corp_ciliar',
    name: 'Corpul ciliar',
    tunicGroup: 'Tunica medie (vasculară)',
    standardSummary:
      'Situat imediat înapoia orei serrata; este alcătuit din procesele ciliare (ghemuri capilare ce secretă umoarea apoasă) și mușchiul ciliar (fibre netede circulare și radiare cu rol esențial în acomodare).',
    cesSummary:
      'Conține mușchiul care modifică forma cristalinului pentru a vedea clar aproape și departe, plus vase care produc lichidul din fața ochiului.',
    keyFacts: [
      'Mușchiul ciliar are inervație vegetativă parasimpatică (nervul oculomotor III) și simpatică.',
      'Contracția fibrelor circulare relaxează ligamentul suspensor și bombează cristalinul.',
      'Procesele ciliare mențin presiunea intraoculară constantă prin secreția umorii apoase.',
    ],
    competencyRef: 'Competența 1.2',
  },
  {
    id: 'iris',
    name: 'Irisul și pupila',
    tunicGroup: 'Tunica medie (vasculară)',
    standardSummary:
      'Diafragmă musculară și pigmentată situată anterior cristalinului, prevăzută cu un orificiu central numit pupilă. Reglează cantitatea de lumină care pătrunde spre retină.',
    cesSummary:
      'Partea colorată a ochiului. În mijloc are pupila, care se micșorează la lumină puternică și se mărește la întuneric.',
    keyFacts: [
      'Conține mușchi netezi circulari (sfincterul pupilar — inervație parasimpatică, produce mioză).',
      'Conține mușchi netezi radiari (dilatatorul pupilar — inervație simpatică, produce midriază).',
      'Culoarea irisului depinde de cantitatea și distribuția pigmentului melanic.',
    ],
    competencyRef: 'Competența 2.1',
  },
  {
    id: 'retina',
    name: 'Retina (tunica nervoasă)',
    tunicGroup: 'Tunica internă (nervoasă)',
    standardSummary:
      'Membrana internă fotosensibilă a globului ocular, alcătuită din 10 straturi celulare. Conține celulele fotoreceptoare (conuri și bastonașe), neuronii bipolari (protoneuronul) și neuronii multipolari/ganglionari (deutoneuronul).',
    cesSummary:
      'Ecranul sensibil din fundul ochiului. Aici lumina este transformată în impulsuri nervoase care pleacă spre creier.',
    keyFacts: [
      'Cuprinde aproximativ 125 milioane celule cu bastonaș și 6–7 milioane celule cu con.',
      'Axonii celulelor multipolare converg pentru a forma nervul optic.',
      'Lumina străbate straturile interne ale retinei înainte de a ajunge la fotoreceptori (așezare inversată).',
    ],
    competencyRef: 'Competența 1.1',
  },
  {
    id: 'pata_galbena',
    name: 'Pata galbenă (Macula lutea) și Fovea centralis',
    tunicGroup: 'Tunica internă (nervoasă)',
    standardSummary:
      'Zonă ovalară situată în dreptul axului vizual, bogată în pigment luteal. În centrul ei se află o depresiune numită fovea centralis, unde se găsesc exclusiv celule cu con și unde acuitatea vizuală este maximă.',
    cesSummary:
      'Punctul de pe retină unde vedem cel mai clar detaliile și culorile. Conține numai celule cu con.',
    keyFacts: [
      'În fovea centralis fiecare celulă cu con face sinapsă 1:1 cu o celulă bipolară și una multipolară.',
      'Straturile interne ale retinei sunt împinse lateral, lăsând lumina să ajungă direct la conuri.',
      'Asigură vederea precisă la citit și recunoașterea detaliilor fine.',
    ],
    competencyRef: 'Competența 1.2',
  },
  {
    id: 'pata_oarba',
    name: 'Pata oarbă (Papila optică)',
    tunicGroup: 'Tunica internă (nervoasă)',
    standardSummary:
      'Situată medial și inferior față de pata galbenă; reprezintă locul pe unde fibrele nervului optic și vasele retiniene părăsesc globul ocular. Este complet lipsită de celule fotoreceptoare.',
    cesSummary:
      'Locul unde nervul optic iese din ochi. Aici nu există celule sensibile la lumină, deci nu se formează imagine.',
    keyFacts: [
      'Poate fi pusă în evidență experimental prin testul Mariotte.',
      'Deși există o zonă oarbă în fiecare ochi, creierul completează informația în vederea binoculară.',
      'Este vizibilă oftalmoscopic sub forma discului optic.',
    ],
    competencyRef: 'Competența 3.1',
  },
  {
    id: 'umoare_apoasa',
    name: 'Umoarea apoasă',
    tunicGroup: 'Medii refringente',
    diopters: 'Indice ~1,336',
    standardSummary:
      'Lichid incolor, transparent, secretat activ de procesele ciliare în camera posterioară; trece prin pupilă în camera anterioară și se drenează în canalul Schlemm, menținând presiunea intraoculară.',
    cesSummary:
      'Lichid limpede aflat între cornee și cristalin. Hrănește structurile fără vase de sânge și ține ochiul ferm.',
    keyFacts: [
      'Asigură nutriția corneei și a cristalinului (structuri avasculare).',
      'Drenajul insuficient al umorii apoase crește presiunea intraoculară (glaucom).',
      'Face parte din sistemul dioptric ocular.',
    ],
    competencyRef: 'Competența 1.1',
  },
  {
    id: 'cristalin',
    name: 'Cristalinul',
    tunicGroup: 'Medii refringente',
    diopters: '~20 D (variabilă)',
    standardSummary:
      'Lentilă biconvexă transparentă și elastică, lipsită de vase de sânge și nervi, învelită într-o capsulă elastică (cristaloidă) și fixată de corpul ciliar prin ligamentul suspensor (zonula Zinn).',
    cesSummary:
      'Lentila naturală a ochiului, flexibilă și limpede. Se bombează când privim aproape și se aplatizează când privim departe.',
    keyFacts: [
      'Este singura componentă a aparatului dioptric care își poate modifica raza de curbură (acomodare).',
      'Pierderea transparenței cristalinului determină cataracta.',
      'Scăderea elasticității odată cu înaintarea în vârstă determină prezbiopia.',
    ],
    competencyRef: 'Competența 2.1',
  },
  {
    id: 'corp_vitros',
    name: 'Corpul vitros (umoarea sticloasă)',
    tunicGroup: 'Medii refringente',
    diopters: 'Indice ~1,336',
    standardSummary:
      'Substanță gelatinoasă transparentă care ocupă camera vitroasă (înapoia cristalinului), menținând retina aplicată pe coroidă și forma sferică a globului ocular.',
    cesSummary:
      'Un gel complet transparent care umple partea din spate a ochiului și ține retina lipită la locul ei.',
    keyFacts: [
      'Reprezintă aproximativ 4/5 din volumul globului ocular.',
      'Conține 99% apă, fibre de colagen și acid hialuronic.',
      'Nu se regenerează odată pierdut în urma traumatismelor.',
    ],
    competencyRef: 'Competența 1.1',
  },
  {
    id: 'nerv_optic',
    name: 'Nervul optic (Perechea II craniană)',
    tunicGroup: 'Tunica internă (nervoasă)',
    standardSummary:
      'Format din axonii mielinizați ai celulelor multipolare (ganglionare) din retină; părăsește globul ocular prin pata oarbă și conduce impulsurile vizuale spre chiasma optică.',
    cesSummary:
      'Cablul nervos care duce semnalele electrice de la retină până la creier.',
    keyFacts: [
      'Conține aproximativ 1 milion de fibre nervoase aferente.',
      'Este învelit de prelungiri ale meningelor cerebrale.',
      'Secționarea sa completă produce orbirea totală a ochiului respectiv.',
    ],
    competencyRef: 'Competența 2.2',
  },
];

export const PATHWAY_LESIONS: PathwayLesion[] = [
  {
    id: 'intact',
    label: 'Cale vizuală integră',
    anatomicalSite: 'Fără leziuni pe traseul retină — cortex occipital',
    clinicalCondition: 'Vedere binoculară normală',
    leftEyeDeficit: 'none',
    rightEyeDeficit: 'none',
    mechanism:
      'Razele din câmpul vizual temporal stimulează hemiretina nazală (ale cărei fibre se încrucișează în chiasmă), iar razele din câmpul nazal stimulează hemiretina temporală (fibre neîncrucișate). Astfel, fiecare emisferă cerebrală primește informația din jumătatea opusă a câmpului vizual.',
    cesMechanism:
      'Ambele jumătăți ale câmpului vizual sunt percepute complet la ambii ochi. Creierul îmbină cele două imagini într-una clară.',
  },
  {
    id: 'nerv_drept',
    label: '1. Nerv optic drept',
    anatomicalSite: 'Anterior de chiasma optică (nerv optic drept)',
    clinicalCondition: 'Cecitate (orbire) monoculară dreaptă',
    leftEyeDeficit: 'none',
    rightEyeDeficit: 'all',
    mechanism:
      'Secționarea nervului optic drept întrerupe atât fibrele nazale, cât și pe cele temporale provenite de la retina ochiului drept. Ochiul stâng rămâne complet funcțional.',
    cesMechanism:
      'Se pierde vederea complet la ochiul drept. Ochiul stâng vede normal.',
  },
  {
    id: 'chiasma',
    label: '2. Chiasmă optică (median)',
    anatomicalSite: 'Decusația fibrelor nazale în chiasma optică (de ex. adenom hipofizar)',
    clinicalCondition: 'Hemianopsie heteronimă bitemporală',
    leftEyeDeficit: 'temporal',
    rightEyeDeficit: 'temporal',
    mechanism:
      'O leziune sagitală a chiasmei secționează exclusiv fibrele provenite din hemiretinele nazale ale ambilor ochi. Deoarece hemiretinele nazale recepționează razele din câmpurile vizuale temporale (laterale), pacientul pierde vederea periferică temporală la ambii ochi („vedere în tunel”).',
    cesMechanism:
      'Sunt afectate fibrele care se încrucișează în centru. Pacientul nu mai vede în lateral (stânga și dreapta), ci doar drept înainte.',
  },
  {
    id: 'tract_drept',
    label: '3. Tract optic drept',
    anatomicalSite: 'Posterior de chiasmă (tract optic drept)',
    clinicalCondition: 'Hemianopsie homonimă stângă',
    leftEyeDeficit: 'temporal',
    rightEyeDeficit: 'nasal',
    mechanism:
      'Tractul optic drept conține fibre din hemiretina temporală dreaptă (ce vede câmpul nazal drept -> stânga) și fibre încrucișate din hemiretina nazală stângă (ce vede câmpul temporal stâng -> stânga). Leziunea determină pierderea jumătății stângi a câmpului vizual la ambii ochi.',
    cesMechanism:
      'Pacientul pierde jumătatea stângă a imaginii la ambii ochi, deoarece tractul optic drept duce informația din stânga.',
  },
  {
    id: 'cortex_stang',
    label: '4. Cortex occipital stâng',
    anatomicalSite: 'Aria vizuală primară stângă (scizura calcarină)',
    clinicalCondition: 'Hemianopsie homonimă dreaptă',
    leftEyeDeficit: 'nasal',
    rightEyeDeficit: 'temporal',
    mechanism:
      'Emisfera stângă integrează fibrele din hemiretina temporală stângă și hemiretina nazală dreaptă (ambele corespunzătoare câmpului vizual drept). Leziunea corticală stângă produce pierderea jumătății drepte a câmpului vizual la ambii ochi.',
    cesMechanism:
      'Partea stângă a creierului procesează ce vedem în dreapta. O leziune aici face invizibilă jumătatea dreaptă la ambii ochi.',
  },
];

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'caz_hemeralopie',
    title: 'Cazul clinic 1: Dezorientare severă în amurg',
    patientProfile: 'Pacient, 29 ani, regim alimentar restrictiv prelungit și sindrom de malabsorbție lipidică.',
    symptoms:
      'Acuză imposibilitatea de a distinge obiectele la trecerea într-o încăpere slab luminată sau la amurg, în timp ce pe timp de zi, la lumină puternică, distinge normal culorile și detaliile. Examenul oftalmologic arată o retină integră structural.',
    cesSymptoms:
      'Pacientul vede bine ziua și distinge culorile, dar nu mai vede aproape deloc seara sau într-o cameră întunecată.',
    requiredConceptGroups: [
      {
        label: 'Diagnostic (hemeralopie / orbire de noapte)',
        keywords: ['hemeralop', 'orbire de noapte', 'nictalop'],
      },
      {
        label: 'Fotoreceptori afectați (celule cu bastonaș / rodopsină)',
        keywords: ['bastonas', 'rodopsina'],
      },
      {
        label: 'Cauza biochimică (carență de vitamina A / retinen)',
        keywords: ['vitamina a', 'retinen', 'retinol'],
      },
    ],
    socraticHint:
      'Gândește-te care celule fotoreceptoare asigură vederea crepusculară (scotopică) și din ce vitamină liposolubilă derivă componenta lor fotosensibilă.',
    modelExplanation:
      'Diagnosticul este hemeralopie (orbirea de noapte), cauzată de deficitul de vitamină A (retinol). Vitamina A este precursorul retinenului necesar resintezei rodopsinei din celulele cu bastonaș, responsabile de vederea nocturnă și crepusculară.',
    competencyRef: 'Competența 5.1',
  },
  {
    id: 'caz_miopie_daltonism',
    title: 'Cazul clinic 2: Dificultate la tablă și confuzie roșu-verde',
    patientProfile: 'Elev, 16 ani, clasa a X-a, bunic matern cu tulburare cromatică similară.',
    symptoms:
      'Nu poate citi scrisul de pe tablă din ultima bancă, dar citește fără efort textul mărunt de pe caiet la 20 cm. În plus, la testarea planșelor pseudoizocromatice Ishihara, confundă cifrele trasate cu roșu pe fond verde.',
    cesSymptoms:
      'Elevul nu vede clar la distanță (la tablă), dar vede bine de aproape. În plus, încurcă roșul cu verdele.',
    requiredConceptGroups: [
      {
        label: 'Viciu de refracție (miopie)',
        keywords: ['miop'],
      },
      {
        label: 'Corecție optică (lentile divergente / biconcave)',
        keywords: ['divergent', 'biconcav', 'minus'],
      },
      {
        label: 'Tulburare cromatică (daltonism / conuri / iodopsină)',
        keywords: ['dalton', 'discromatops', 'conuri', 'iodopsina'],
      },
    ],
    socraticHint:
      'Asociază două fenomene distincte: unde se formează focarul razelor de la infinit în cazul vederii neclare la distanță și ce defect genetic afectează celulele cu con?',
    modelExplanation:
      'Elevul prezintă miopie (imaginea se formează înaintea retinei, necesitând corecție cu lentile divergente/biconcave) asociată cu daltonism (defect ereditar recesiv X-linkat al celulelor cu con ce conțin iodopsină pentru roșu sau verde).',
    competencyRef: 'Competența 4.2',
  },
  {
    id: 'caz_chiasma',
    title: 'Cazul clinic 3: Îngustarea bilaterală a câmpului temporal',
    patientProfile: 'Pacientă, 44 ani, cu cefalee persistentă și modificări endocrine hipofizare.',
    symptoms:
      'A observat că lovește frecvent tocurile ușilor lateral, atât pe partea stângă, cât și pe partea dreaptă. Perimetria computerizată confirmă absența vederii în jumătatea temporală a câmpului vizual la ambii ochi, vederea centrală fiind păstrată.',
    cesSymptoms:
      'Pacienta nu mai vede obiectele aflate în lateral (nici în stânga, nici în dreapta), dar vede clar în față.',
    requiredConceptGroups: [
      {
        label: 'Sediul leziunii (chiasma optică)',
        keywords: ['chiasma', 'decusatie'],
      },
      {
        label: 'Fibrele afectate (hemiretinele nazale)',
        keywords: ['nazal', 'incrucisat'],
      },
      {
        label: 'Deficitul clinic (hemianopsie bitemporală)',
        keywords: ['bitemporal', 'hemianops'],
      },
    ],
    socraticHint:
      'Hipofiza este situată imediat inferior de locul unde se încrucișează o parte din fibrele nervilor optici. Ce fibre se încrucișează acolo și ce câmp vizual recepționează ele?',
    modelExplanation:
      'Compresia chiasmei optice afectează fibrele provenite din hemiretinele nazale ale ambilor ochi (singurele care se încrucișează). Deoarece aceste hemiretine captează lumina din câmpurile temporale, apare hemianopsia bitemporală.',
    competencyRef: 'Competența 3.2',
  },
];

export const COMPETENCY_CARDS: CompetencyCardData[] = [
  {
    code: '1.1',
    title: 'Identificarea structurilor anatomice ale analizatorului vizual',
    moduleMapping: 'Modul 1 · Harta interactivă a globului ocular',
    observableEvidence:
      'Elevul localizează corect cele trei tunici concentrice și cele patru medii refringente, asociind rolul structural cu proprietățile histologice.',
    pedagogicalStrategy:
      'Învățare prin descoperire dirijată pe secțiunea sagitală interactivă; trecere de la macroscopie la straturile retinei.',
    theoristNote:
      'Hattie și Timperley: clarificarea țintei de învățare („Unde merg?”) prin criterii anatomice explicite.',
    differentiationTip:
      'CES: activarea modului text simplificat și a citirii vocale pentru fixarea termenilor cheie.',
  },
  {
    code: '1.2',
    title: 'Corelarea structurii retinei cu rolul funcțional al fotoreceptorilor',
    moduleMapping: 'Modul 1 și Modul 2 · Fovea centralis și comparatorul bastonașe–conuri',
    observableEvidence:
      'Diferențiază distribuția conurilor (maculă/fovee) de a bastonașelor (periferie) și explică sinapsa 1:1 pentru acuitatea vizuală maximă.',
    pedagogicalStrategy:
      'Comparație structurată și analiză cantitativă (125 mil. bastonașe față de 6–7 mil. conuri).',
    theoristNote:
      'Sadler: dezvoltarea judecății evaluative prin compararea directă a două modele celulare.',
    differentiationTip:
      'DOK 1: recunoaștere; DOK 3: deducerea consecinței lipsei sinapsei 1:1 la periferie.',
  },
  {
    code: '2.1',
    title: 'Explicarea mecanismului optic al acomodării și vederii clare',
    moduleMapping: 'Modul 1 · Simulatorul optic de acomodare',
    observableEvidence:
      'Demonstrează relația inversă dintre tensiunea ligamentului suspensor și bombarea cristalinului între punctum remotum și punctum proximum.',
    pedagogicalStrategy:
      'Experimentare virtuală cu cursorul de distanță (0,15 m – 6 m) și observarea în timp real a razelor refractate.',
    theoristNote:
      'Black și Wiliam: utilizarea întrebărilor diagnostice în timpul manipulării simulatorului.',
    differentiationTip:
      'Consolidare: repetarea secvenței mușchi ciliar → ligament → cristalin.',
  },
  {
    code: '2.2',
    title: 'Descrierea segmentului intermediar și central al analizatorului vizual',
    moduleMapping: 'Modul 2 · Simulatorul căii optice și al leziunilor',
    observableEvidence:
      'Trasează succesiunea exactă a celor trei neuroni (bipolar, multipolar, metatalamic) până la scizura calcarină din lobul occipital.',
    pedagogicalStrategy:
      'Cartografiere pas cu pas a decusației parțiale la nivelul chiasmei optice.',
    theoristNote:
      'Norman Webb (DOK): tranziția de la enumerarea neuronilor (DOK 1) la predicția traseului (DOK 2).',
    differentiationTip:
      'Excelență: explicarea cruțării maculare în leziunile occipitale.',
  },
  {
    code: '3.1',
    title: 'Realizarea și interpretarea investigațiilor experimentale de laborator',
    moduleMapping: 'Modul 3 · Protocolul de disecție și testul Mariotte',
    observableEvidence:
      'Execută virtual pașii disecției ochiului de mamifer, demonstrează efectul de lupă al cristalinului și localizează pata oarbă.',
    pedagogicalStrategy:
      'Protocol practic secvențial cu bifare verificabilă și test Mariotte integrat în pagină.',
    theoristNote:
      'Ron Berger: feedback specific și binevoitor asupra execuției riguroase a protocolului.',
    differentiationTip:
      'Pentru lucru în echipă: cronometru de clasă setat la 15 minute pe secvența practică.',
  },
  {
    code: '3.2',
    title: 'Analiza reflexelor pupilare și a efectelor farmacologice',
    moduleMapping: 'Modul 3 · Experimentul pe ochi de broască și reflexul fotomotor',
    observableEvidence:
      'Distinge efectul acetilcolinei (mioză parasimpatică) de al atropinei (midriază prin blocaj colinergic) și explică arcul reflex mezencefalic.',
    pedagogicalStrategy:
      'Simulare farmacologică interactivă cu măsurarea în milimetri a diametrului pupilar.',
    theoristNote:
      'Hattie și Timperley: feedback la nivel de proces („Cum funcționează legătura?”).',
    differentiationTip:
      'DOK 3: anticiparea reacției pupilare în absența inervației simpatice.',
  },
  {
    code: '4.1',
    title: 'Calculul și interpretarea puterii dioptrice a aparatului optic',
    moduleMapping: 'Modul 1 · Itemi de calcul DOK 3 și simulator optic',
    observableEvidence:
      'Calculează aportul corneei (~40 D) și al cristalinului (~20 D, până la +32 D în acomodare) și alege dioptria corectoare potrivită.',
    pedagogicalStrategy:
      'Problematizare cantitativă aplicată pe cazuri reale de viciu de refracție.',
    theoristNote:
      'Webb DOK 3: gândire strategică bazată pe transfer matematic în context biologic.',
    differentiationTip:
      'Se oferă formulă de sprijin în modul CES și provocări deschise în modul Performanță.',
  },
  {
    code: '4.2',
    title: 'Asocierea defectelor de refracție și cromatice cu corecțiile specifice',
    moduleMapping: 'Modul 1 și Modul 3 · Cazul clinic 2',
    observableEvidence:
      'Corelează poziția focarului față de retină cu tipul de lentilă (divergentă, convergentă, cilindrică) și explică transmiterea X-linkată a daltonismului.',
    pedagogicalStrategy:
      'Diagnostic diferențial pe simulator cu verificare instantanee a convergenței razelor.',
    theoristNote:
      'Carol Dweck: formularea erorilor de selecție ca indicii de calibrare a raționamentului.',
    differentiationTip:
      'Afișare duală (formă geometrică + etichetă textuală) pentru elevii cu discromatopsie.',
  },
  {
    code: '5.1',
    title: 'Explicarea bazei biochimice a fotorecepției și a adaptării la lumină/întuneric',
    moduleMapping: 'Modul 2 · Simulatorul fotochimic și Cazul clinic 1',
    observableEvidence:
      'Descrie descompunerea și resinteza rodopsinei (retinen + opsină) și justifică diferența de durată dintre adaptarea la lumină (~5 min) și cea la întuneric (~30 min).',
    pedagogicalStrategy:
      'Reglaj continuu al iluminării (lucși) cu vizualizarea dinamică a concentrației de rodopsină.',
    theoristNote:
      'Hattie și Timperley: închiderea buclei de feedback prin corelarea cu nutriția (vitamina A).',
    differentiationTip:
      'CES: prezentarea schemei în 3 pași simpli cu suport audio.',
  },
  {
    code: '5.2',
    title: 'Formularea argumentată a diagnosticelor în studii de caz clinic',
    moduleMapping: 'Modul 3 · Atelierul de studii de caz clinic',
    observableEvidence:
      'Redactează răspunsuri structurate ce includ obligatoriu mecanismul fiziopatologic, structura lezată și conduita corectoare.',
    pedagogicalStrategy:
      'Validare deterministă a conceptelor-cheie cu indicii socratice progresive fără penalizare.',
    theoristNote:
      'Black și Wiliam: comentariile formative fără notă imediată sporesc calitatea revizuirii.',
    differentiationTip:
      'Profesorul poate activa „Mod demo profesor” pentru discutarea baremului la tablă.',
  },
  {
    code: '5.3',
    title: 'Autoevaluarea progresului și reglarea metacognitivă a învățării',
    moduleMapping: 'Tab Raport · Feedback „Puncte tari și pași de progres”',
    observableEvidence:
      'Analizează profilul DOK 1–3 din raportul imprimabil și formulează un plan concret de remediere sau aprofundare pe baza întrebării de reflecție.',
    pedagogicalStrategy:
      'Raport vizual curat, optimizat pentru captură de ecran și portofoliu personal.',
    theoristNote:
      'Sadler și Dweck: elevul devine agent autonom capabil să își monitorizeze propriul progres.',
    differentiationTip:
      'Activare simplă prin tipărire sau captură de ecran fără conturi sau trimitere prin e-mail.',
  },
];

export const ASSESSMENT_ITEMS: AssessmentItem[] = [
  // ================= MODUL 1 (9 itemi: 3 DOK 1, 3 DOK 2, 3 DOK 3) =================
  {
    id: 'm1_dok1_1',
    moduleId: 'modul1',
    dok: 1,
    competencyCode: '1.1',
    type: 'mcq',
    prompt: 'Care dintre următoarele structuri aparține tunicii medii (vasculare) a globului ocular?',
    cesPrompt: 'Alege structura care face parte din stratul mijlociu (vascular) al ochiului:',
    options: [
      'Corpul ciliar',
      'Corneea transparentă',
      'Sclerotica',
      'Pata galbenă (macula lutea)',
    ],
    correctIndex: 0,
    socraticHint: 'Tunica medie este alcătuită din trei componente situate între sclerotică și retină: coroida, corpul ciliar și irisul.',
    explanation: 'Tunica medie (vasculară) cuprinde coroida, corpul ciliar și irisul. Corneea și sclerotica formează tunica externă, iar pata galbenă aparține retinei (tunica internă).',
  },
  {
    id: 'm1_dok1_2',
    moduleId: 'modul1',
    dok: 1,
    competencyCode: '1.2',
    type: 'mcq',
    prompt: 'Ce tip de celule fotoreceptoare se găsesc în mod exclusiv în fovea centralis?',
    cesPrompt: 'Ce fel de celule sensibile la lumină există în fovea centralis (centrul petei galbene)?',
    options: [
      'Celulele cu con',
      'Celulele cu bastonaș',
      'Celulele bipolare pigmentare',
      'Neuronii multipolari ganglionari',
    ],
    correctIndex: 0,
    socraticHint: 'Fovea centralis este regiunea cu acuitate vizuală maximă pentru lumina diurnă și culori.',
    explanation: 'În fovea centralis există exclusiv celule cu con (vederea diurnă, cromatică și de mare finețe), fiecare făcând sinapsă 1:1 cu o celulă bipolară.',
  },
  {
    id: 'm1_dok1_3',
    moduleId: 'modul1',
    dok: 1,
    competencyCode: '1.1',
    type: 'mcq',
    prompt: 'Care este singurul mediu refringent al ochiului care își poate modifica raza de curbură?',
    cesPrompt: 'Care parte transparentă a ochiului își poate schimba forma pentru a focaliza imaginea?',
    options: [
      'Cristalinul',
      'Corneea transparentă',
      'Umoarea apoasă',
      'Corpul vitros',
    ],
    correctIndex: 0,
    socraticHint: 'Gândește-te la lentila biconvexă elastică suspendată de mușchiul ciliar.',
    explanation: 'Cristalinul este o lentilă biconvexă elastică; prin acțiunea mușchiului ciliar asupra ligamentului suspensor, el își modifică curbura în timpul acomodării.',
  },
  {
    id: 'm1_dok2_1',
    moduleId: 'modul1',
    dok: 2,
    competencyCode: '2.1',
    type: 'mcq',
    prompt: 'Când privim un obiect apropiat la 30 cm, ce modificare mecanică are loc în aparatul de acomodare?',
    cesPrompt: 'Când citim o carte de aproape (30 cm), ce face mușchiul ciliar și cum devine cristalinul?',
    options: [
      'Mușchiul ciliar se contractă, ligamentul suspensor se relaxează, iar cristalinul se bombează',
      'Mușchiul ciliar se relaxează, ligamentul suspensor se tensionează, iar cristalinul se aplatizează',
      'Mușchiul ciliar se contractă, ligamentul suspensor se tensionează, iar cristalinul se aplatizează',
      'Corneea își mărește curbura prin contracția sfincterului pupilar',
    ],
    correctIndex: 0,
    socraticHint: 'Pentru a aduce pe retină razele divergente de la un obiect apropiat, ochiul are nevoie de o putere de convergență mai mare (cristalin mai bombat).',
    explanation: 'La privirea de aproape, mușchiul ciliar (inervat parasimpatic) se contractă și apropie inserțiile ligamentului suspensor; acesta se relaxează, permițând cristalinului elastic să se bombeze.',
  },
  {
    id: 'm1_dok2_2',
    moduleId: 'modul1',
    dok: 2,
    competencyCode: '4.2',
    type: 'mcq',
    prompt: 'În cazul unui ochi hipermetrop fără corecție, unde se formează focarul razelor paralele și ce lentilă corectează defectul?',
    cesPrompt: 'La ochiul hipermetrop, unde cade imaginea fără ochelari și ce fel de lentilă o repară?',
    options: [
      'Înapoia retinei; se corectează cu lentile convergente (biconvexe)',
      'Înaintea retinei; se corectează cu lentile divergente (biconcave)',
      'Înapoia retinei; se corectează cu lentile divergente (biconcave)',
      'În mai multe focare distincte; se corectează cu lentile cilindrice',
    ],
    correctIndex: 0,
    socraticHint: 'Hipermetropia apare când axul anteroposterior al ochiului este prea scurt sau convergența este insuficientă.',
    explanation: 'În hipermetropie, axul ocular este mai scurt decât normal, astfel focarul se formează înapoia retinei. O lentilă convergentă (+) mărește convergența și aduce focarul pe retină.',
  },
  {
    id: 'm1_dok2_3',
    moduleId: 'modul1',
    dok: 2,
    competencyCode: '1.1',
    type: 'mcq',
    prompt: 'De ce traumatismele corneei sunt extrem de dureroase, deși aceasta nu conține vase de sânge?',
    cesPrompt: 'De ce simțim o durere foarte puternică dacă ne intră un fir de praf pe cornee, chiar dacă corneea nu sângerează?',
    options: [
      'Corneea este avasculară, dar are o rețea foarte bogată de terminații nervoase libere',
      'Corneea conține fibre musculare striate care intră în spasm la atingere',
      'Umoarea apoasă transmite vibrațiile direct la nervul optic',
      'Sclerotica presează corneea în momentul lezării capilarelor corneene',
    ],
    correctIndex: 0,
    socraticHint: 'Lipsa vaselor asigură transparența corneei, dar prezența terminațiilor nervoase are rol de protecție reflexă.',
    explanation: 'Corneea este complet avasculară (pentru a rămâne transparentă, hrănindu-se prin difuziune), însă posedă numeroase terminații nervoase senzitive libere.',
  },
  {
    id: 'm1_dok3_1',
    moduleId: 'modul1',
    dok: 3,
    competencyCode: '4.1',
    type: 'mcq',
    prompt: 'Puterea dioptrică totală a ochiului emetrop în repaus este de ~60 dioptrii (~40 D corneea și ~20 D cristalinul). Dacă în acomodarea maximă la punctum proximum puterea cristalinului crește cu +12 D, care devine distanța focală echivalentă a sistemului?',
    cesPrompt: 'Ochiul are 60 de dioptrii în repaus. Când privește foarte aproape, cristalinul mai adaugă +12 dioptrii. Care este puterea totală și distanța focală (f = 1 / D)?',
    options: [
      '72 dioptrii, ceea ce corespunde unei distanțe focale de ~1,39 cm (0,0139 m)',
      '48 dioptrii, ceea ce corespunde unei distanțe focale de ~2,08 cm',
      '72 dioptrii, ceea ce corespunde unei distanțe focale de ~7,2 cm',
      '32 dioptrii, ceea ce corespunde unei distanțe focale de ~3,12 cm',
    ],
    correctIndex: 0,
    socraticHint: 'Însumează puterile dioptrice (60 + 12) și aplică formula dioptriei: f (în metri) = 1 / P.',
    explanation: 'Puterea totală devine 60 + 12 = 72 dioptrii. Distanța focală este f = 1 / 72 ≈ 0,0139 m = 1,39 cm, permițând focalizarea razelor divergente de la ~15–25 cm pe retină.',
  },
  {
    id: 'm1_dok3_2',
    moduleId: 'modul1',
    dok: 3,
    competencyCode: '2.1',
    type: 'open',
    prompt:
      'Explică în 2–3 propoziții de ce o persoană de 55 de ani cu prezbiopie trebuie să îndepărteze ziarul de ochi pentru a citi clar, indicând structura afectată și tipul de lentilă recomandat.',
    cesPrompt:
      'De ce o persoană în vârstă îndepărtează cartea pentru a vedea clar? Scrie ce parte a ochiului devine mai rigidă și ce lentilă ajută (convergentă sau divergentă).',
    acceptedGroups: [
      { label: 'cristalin / elasticitate', keywords: ['cristalin', 'elastic'] },
      { label: 'acomodare / punctum proximum', keywords: ['acomodar', 'bomb', 'proximum', 'convergent'] },
      { label: 'lentilă convergentă (+)', keywords: ['convergent', 'biconvex', 'plus'] },
    ],
    socraticHint:
      'Menționează pierderea elasticității cristalinului, reducerea capacității de bombare și lentila care suplimentează puterea de convergență.',
    explanation:
      'Odată cu vârsta, cristalinul își pierde elasticitatea și nu se mai poate bomba suficient în timpul acomodării, îndepărtând punctul proxim. Defectul (prezbiopia) se corectează pentru citit cu lentile convergente (biconvexe, +).',
  },
  {
    id: 'm1_dok3_3',
    moduleId: 'modul1',
    dok: 3,
    competencyCode: '4.2',
    type: 'mcq',
    prompt: 'Un pacient acuză oboseală oculară și cefalee după citit, deși vede relativ clar departe. De ce un hipermetrop tânăr poate compensa parțial defectul fără ochelari?',
    cesPrompt: 'De ce un tânăr cu hipermetropie poate vedea totuși literele, dar face dureri de cap după citit?',
    options: [
      'Contractă continuu mușchiul ciliar pentru a bomba cristalinul suplimentar, ceea ce duce la oboseala acomodării',
      'Își micșorează voluntar corneea pentru a scurta axul anteroposterior al globului ocular',
      'Stimulează celulele cu bastonaș din fovee pentru a mări acuitatea vizuală',
      'Secretă umoare apoasă în exces pentru a împinge cristalinul spre retină',
    ],
    correctIndex: 0,
    socraticHint: 'Gândește-te la rolul acomodării permanente atunci când focarul natural cade înapoia retinei.',
    explanation: 'Hipermetropul tânăr folosește permanent mușchiul ciliar pentru a crește convergența cristalinului atât la distanță, cât și mai intens aproape, provocând astenopie acomodativă (cefalee).',
  },

  // ================= MODUL 2 (9 itemi: 3 DOK 1, 3 DOK 2, 3 DOK 3) =================
  {
    id: 'm2_dok1_1',
    moduleId: 'modul2',
    dok: 1,
    competencyCode: '1.2',
    type: 'mcq',
    prompt: 'Cum se numește pigmentul fotosensibil prezent în celulele cu bastonaș ale retinei?',
    cesPrompt: 'Care este numele substanței sensibile la lumină din celulele cu bastonaș?',
    options: [
      'Rodopsină (purpurul retinian)',
      'Iodopsină',
      'Melanină coroidiană',
      'Acetilcolină',
    ],
    correctIndex: 0,
    socraticHint: 'Conurile conțin iodopsină, iar bastonașele conțin pigmentul sensibil la lumină slabă.',
    explanation: 'Celulele cu bastonaș conțin rodopsină (formată din opsină și retinen), responsabilă de vederea scotopică (nocturnă/crepusculară).',
  },
  {
    id: 'm2_dok1_2',
    moduleId: 'modul2',
    dok: 1,
    competencyCode: '2.2',
    type: 'mcq',
    prompt: 'Unde este localizat cel de-al treilea neuron al căii optice?',
    cesPrompt: 'În ce structură din creier ajunge impulsul vizual pentru a face sinapsă cu al treilea neuron?',
    options: [
      'În corpul geniculat lateral din metatalamus',
      'În stratul celulelor bipolare din retină',
      'În chiasma optică',
      'În coliculii cvadrigemeni inferiori',
    ],
    correctIndex: 0,
    socraticHint: 'Protoneuronul este celula bipolară, deutoneuronul este celula multipolară, iar al treilea neuron se află în diencefal (metatalamus).',
    explanation: 'Axonii celulelor multipolare (deutoneuronul) formează nervul și tractul optic, făcând sinapsă cu cel de-al treilea neuron în corpul geniculat lateral (extern) din metatalamus.',
  },
  {
    id: 'm2_dok1_3',
    moduleId: 'modul2',
    dok: 1,
    competencyCode: '2.2',
    type: 'mcq',
    prompt: 'În ce lob cerebral se află aria vizuală primară (în jurul scizurii calcarine)?',
    cesPrompt: 'În ce parte (lob) a creierului se formează senzația de văz?',
    options: [
      'Lobul occipital',
      'Lobul parietal',
      'Lobul temporal',
      'Lobul frontal',
    ],
    correctIndex: 0,
    socraticHint: 'Aria vizuală primară este situată în polul posterior al emisferelor cerebrale.',
    explanation: 'Radiațiile optice proiectează impulsurile vizuale în aria vizuală primară situată în lobul occipital, pe marginile scizurii calcarine.',
  },
  {
    id: 'm2_dok2_1',
    moduleId: 'modul2',
    dok: 2,
    competencyCode: '5.1',
    type: 'mcq',
    prompt: 'De ce adaptarea vederii la trecerea de la lumină intensă la întuneric durează aproximativ 30 de minute, mult mai mult decât adaptarea la lumină (~5 minute)?',
    cesPrompt: 'De ce ochiul are nevoie de ~30 de minute pentru a începe să vadă bine într-o cameră întunecată?',
    options: [
      'Deoarece resinteza enzimatică a rodopsinei din retinen și opsină este un proces lent, dependent de vitamina A',
      'Deoarece dilatarea pupilei prin mușchii radiari durează 25 de minute',
      'Deoarece celulele cu con migrează din fovee către periferia retinei',
      'Deoarece cristalinul își schimbă transparența în lipsa luminii solare',
    ],
    correctIndex: 0,
    socraticHint: 'La lumină intensă aproape toată rodopsina este descompusă; refacerea stocului necesită reacții biochimice lente.',
    explanation: 'Adaptarea la întuneric presupune refacerea completă a rezervelor de rodopsină din bastonașe (proces biochimic lent), spre deosebire de descompunerea rapidă la lumină.',
  },
  {
    id: 'm2_dok2_2',
    moduleId: 'modul2',
    dok: 2,
    competencyCode: '2.2',
    type: 'mcq',
    prompt: 'Ce fibre nervoase se încrucișează la nivelul chiasmei optice?',
    cesPrompt: 'Care fibre ale nervului optic trec pe partea opusă în chiasma optică?',
    options: [
      'Fibrele provenite din hemiretinele nazale ale ambilor ochi',
      'Fibrele provenite din hemiretinele temporale ale ambilor ochi',
      'Toate fibrele provenite de la ochiul drept și niciuna de la ochiul stâng',
      'Doar fibrele neuronilor bipolari din fovea centralis',
    ],
    correctIndex: 0,
    socraticHint: 'La om, decusația optică este parțială (aproximativ 50% din fibre se încrucișează).',
    explanation: 'În chiasma optică se încrucișează exclusiv axonii celulelor multipolare din hemiretinele nazale (mediale); fibrele din hemiretinele temporale rămân de aceeași parte.',
  },
  {
    id: 'm2_dok2_3',
    moduleId: 'modul2',
    dok: 2,
    competencyCode: '4.2',
    type: 'mcq',
    prompt: 'Conform teoriei tricromatice a vederii colorate, ce senzație cromatică rezultă atunci când sunt stimulate simultan, în proporție egală, toate cele trei tipuri de celule cu con (roșu, verde, albastru)?',
    cesPrompt: 'Ce culoare vedem dacă toate cele trei tipuri de conuri (roșu, verde, albastru) sunt stimulate egal în același timp?',
    options: [
      'Senzația de lumină albă',
      'Senzația de negru intens',
      'Senzația de galben pur',
      'Senzația de violet închis',
    ],
    correctIndex: 0,
    socraticHint: 'Gândește-te la sinteza aditivă a luminii solare compuse.',
    explanation: 'Stimularea egală a celor trei populații de conuri (sensibile la roșu, verde și albastru) produce în cortexul occipital senzația de alb, iar lipsa stimulării produce senzația de negru.',
  },
  {
    id: 'm2_dok3_1',
    moduleId: 'modul2',
    dok: 3,
    competencyCode: '2.2',
    type: 'mcq',
    prompt: 'Un accident vascular afectează complet tractul optic drept. Ce deficit de câmp vizual va prezenta pacientul la examinarea perimetrică?',
    cesPrompt: 'Dacă tractul optic drept este întrerupt, ce parte a câmpului vizual nu o mai vede pacientul?',
    options: [
      'Hemianopsie homonimă stângă (pierderea jumătății stângi a câmpului vizual la ambii ochi)',
      'Cecitate completă numai la ochiul drept',
      'Hemianopsie bitemporală (pierderea câmpurilor laterale)',
      'Hemianopsie homonimă dreaptă (pierderea jumătății drepte la ambii ochi)',
    ],
    correctIndex: 0,
    socraticHint: 'Tractul optic drept transportă fibre din hemiretina temporală dreaptă și hemiretina nazală stângă. Ce câmp vizual proiectează pe aceste două hemiretine?',
    explanation: 'Hemiretina temporală dreaptă primește raze din câmpul nazal drept (partea stângă), iar hemiretina nazală stângă din câmpul temporal stâng (tot partea stângă). Rezultă hemianopsie homonimă stângă.',
  },
  {
    id: 'm2_dok3_2',
    moduleId: 'modul2',
    dok: 3,
    competencyCode: '5.1',
    type: 'open',
    prompt:
      'Explică de ce pe timp de noapte nu putem distinge culorile obiectelor, dar le observăm mai ușor cu vederea periferică decât dacă le privim direct în centrul câmpului vizual.',
    cesPrompt:
      'De ce noaptea nu vedem culorile, dar vedem mai bine un obiect slab luminat dacă ne uităm puțin pe lângă el? Menționează conurile, bastonașele și fovea centralis.',
    acceptedGroups: [
      { label: 'conuri / prag ridicat / culori', keywords: ['con', 'culor', 'iodops'] },
      { label: 'bastonașe / periferie / lumină slabă', keywords: ['bastonas', 'perifer', 'rodops'] },
      { label: 'absența bastonașelor în fovee', keywords: ['fove', 'pata galben', 'lipsesc'] },
    ],
    socraticHint:
      'Compară pragul de excitabilitate al conurilor cu cel al bastonașelor și amintește-ți ce celule lipsesc complet în fovea centralis.',
    explanation:
      'Conurile necesită lumină intensă pentru a fi stimulate, motiv pentru care noaptea nu percepem culorile. În fovea centralis există exclusiv conuri, iar bastonașele (foarte sensibile la lumină slabă) sunt concentrate la periferia retinei.',
  },
  {
    id: 'm2_dok3_3',
    moduleId: 'modul2',
    dok: 3,
    competencyCode: '1.2',
    type: 'mcq',
    prompt: 'Care este avantajul funcțional al faptului că mai multe celule cu bastonaș converg pe o singură celulă bipolară (convergență retiniană ridicată)?',
    cesPrompt: 'De ce mai multe bastonașe trimit semnalul către o singură celulă nervoasă bipolară?',
    options: [
      'Crește sensibilitatea la lumină slabă prin sumație spațială, cu prețul scăderii acuității vizuale',
      'Crește rezoluția spațială și precizia culorilor la nivel de detaliu fin',
      'Previne descompunerea vitaminei A în timpul zilei',
      'Blochează transmiterea impulsurilor spre corpul geniculat lateral',
    ],
    correctIndex: 0,
    socraticHint: 'Compară convergența multor bastonașe pe un neuron cu sinapsa 1:1 din foveea cu conuri.',
    explanation: 'Prin convergență, stimulii subliminari de la mai multe bastonașe se sumează spațial pe celula bipolară, declanșând potențialul de acțiune în condiții de întuneric, dar reducând finețea detaliilor.',
  },

  // ================= MODUL 3 (9 itemi: 3 DOK 1, 3 DOK 2, 3 DOK 3) =================
  {
    id: 'm3_dok1_1',
    moduleId: 'modul3',
    dok: 1,
    competencyCode: '3.1',
    type: 'mcq',
    prompt: 'Ce structură anatomică este responsabilă de reflexul luminos strălucitor („ochi care strălucesc noaptea”) observat în timpul disecției ochiului de bovină?',
    cesPrompt: 'Ce strat reflectorizant observăm pe coroida ochiului de bovină (vacă) la disecție?',
    options: [
      'Tapetum lucidum din coroidă',
      'Cristaloida anterioară',
      'Umoarea apoasă',
      'Lama ciuruită a scleroticii',
    ],
    correctIndex: 0,
    socraticHint: 'Este o zonă irizată situată în tunica vasculară a multor mamifere nocturne și ierbivore, absentă la om.',
    explanation: 'La bovine și multe alte mamifere, coroida conține tapetum lucidum, un strat reflectorizant care întoarce fotonii neabsorbiți spre fotoreceptori.',
  },
  {
    id: 'm3_dok1_2',
    moduleId: 'modul3',
    dok: 1,
    competencyCode: '3.2',
    type: 'mcq',
    prompt: 'Cum se numește micșorarea diametrului pupilar produsă la iluminarea bruscă a ochiului?',
    cesPrompt: 'Cum numim micșorarea pupilei atunci când aprindem o lanternă spre ochi?',
    options: [
      'Mioză',
      'Midriază',
      'Prezbiopie',
      'Hemeralopie',
    ],
    correctIndex: 0,
    socraticHint: 'Termenul opus este midriaza (dilatarea pupilei).',
    explanation: 'Mioza este constricția pupilei prin contracția mușchilor circulari ai irisului (sfincterul pupilar), mediată parasimpatic.',
  },
  {
    id: 'm3_dok1_3',
    moduleId: 'modul3',
    dok: 1,
    competencyCode: '3.1',
    type: 'mcq',
    prompt: 'Ce fenomen optical este demonstrat prin așezarea cristalinului extras la disecție peste un text tipărit?',
    cesPrompt: 'Ce observăm când punem cristalinul extras din ochi peste literele unei cărți?',
    options: [
      'Efectul de lupă (mărirea literelor), confirmând că este o lentilă convergentă biconvexă',
      'Micșorarea literelor, confirmând că este o lentilă divergentă',
      'Dispariția completă a culorilor datorită pigmentului galben',
      'Dublarea imaginii prin astigmatism fiziologic',
    ],
    correctIndex: 0,
    socraticHint: 'Cristalinul are ambele fețe convexe.',
    explanation: 'Plasat aproape de un text, cristalinul biconvex acționează ca o lupă (lentilă convergentă), mărind literele tipărite.',
  },
  {
    id: 'm3_dok2_1',
    moduleId: 'modul3',
    dok: 2,
    competencyCode: '3.2',
    type: 'mcq',
    prompt: 'În experimentul farmacologic pe ochi enucleat de broască, ce efect produce instilarea unei picături de atropină?',
    cesPrompt: 'Ce face atropina aplicată pe pupila ochiului de broască în laborator?',
    options: [
      'Midriază puternică și persistentă, prin blocarea receptorilor colinergici ai sfincterului pupilar',
      'Mioză maximă prin stimularea fibrelor circulare ale irisului',
      'Contracția mușchiului ciliar și opacifierea corneei',
      'Anularea completă a reflexului cornean prin paralizia pleoapei',
    ],
    correctIndex: 0,
    socraticHint: 'Atropina este o substanță parasimpaticolitică (blochează acțiunea acetilcolinei).',
    explanation: 'Atropina blochează receptorii muscarinici pentru acetilcolină de pe mușchiul circular al irisului; rămâne activ tonusul dilatatorului radiar, rezultând midriază accentuată.',
  },
  {
    id: 'm3_dok2_2',
    moduleId: 'modul3',
    dok: 2,
    competencyCode: '3.2',
    type: 'mcq',
    prompt: 'Care este traseul corect al arcului reflex pupilar fotomotor?',
    cesPrompt: 'Care este ordinea corectă a structurilor în reflexul de micșorare a pupilei la lumină?',
    options: [
      'Retină → nerv optic → mezencefal (coliculii cvadrigemeni superiori / nucleul accesor oculomotor) → nerv oculomotor (III) → mușchii circulari ai irisului',
      'Cornee → nerv trigemen (V) → bulb rahidian → nerv facial (VII) → mușchiul orbicular al pleoapelor',
      'Retină → tract optic → cortex occipital → nerv trohlear (IV) → mușchii radiari ai irisului',
      'Cristalin → nerv optic → cerebel → fibre simpatice → ligament suspensor',
    ],
    correctIndex: 0,
    socraticHint: 'Centrul reflexului pupilar fotomotor este situat în trunchiul cerebral (mezencefal), iar calea eferentă aparține nervului cranian III.',
    explanation: 'Reflexul pupilar fotomotor are calea aferentă prin nervul optic (II), centrul în mezencefal și calea eferentă parasimpatică prin fibrele vegetative ale nervului oculomotor (III) spre sfincterul pupilar.',
  },
  {
    id: 'm3_dok2_3',
    moduleId: 'modul3',
    dok: 2,
    competencyCode: '3.1',
    type: 'mcq',
    prompt: 'În experimentul Mariotte, de ce cercul negru dispare din câmpul vizual la o anumită distanță față de ochi?',
    cesPrompt: 'De ce dispare punctul negru în testul Mariotte când privim fix crucea cu un singur ochi?',
    options: [
      'Imaginea cercului se proiectează exact pe pata oarbă (papila optică), lipsită de fotoreceptori',
      'Imaginea cercului cade în fovea centralis unde conurile sunt saturate',
      'Ligamentul suspensor blochează razele laterale în timpul acomodării',
      'Coroida absoarbe lumina înainte ca aceasta să atingă corneea',
    ],
    correctIndex: 0,
    socraticHint: 'Locul pe unde iese nervul optic nu conține conuri și nici bastonașe.',
    explanation: 'La o distanță specifică, razele de la cercul țintă cad pe pata oarbă (papila nervului optic), zonă complet lipsită de celule cu con și bastonaș.',
  },
  {
    id: 'm3_dok3_1',
    moduleId: 'modul3',
    dok: 3,
    competencyCode: '3.2',
    type: 'mcq',
    prompt: 'La iluminarea exclusivă a ochiului stâng, pupila stângă se micșorează normal, dar pupila dreaptă rămâne dilatată. În schimb, iluminarea ochiului drept nu produce mioză la niciunul dintre ochi, deși vederea la ochiul stâng este normală. Unde este localizată cel mai probabil leziunea?',
    cesPrompt: 'Dacă luminăm ochiul stâng, se micșorează doar pupila stângă (nu și dreapta). Dacă luminăm ochiul drept, nu se micșorează niciuna. Ce nervi pot explica asta?',
    options: [
      'Nervul optic drept (cale aferentă dreaptă) împreună cu eferența parasimpatică a nervului oculomotor (III) drept — sau leziune combinată dreaptă aferentă și eferentă',
      'Nervul optic stâng, deoarece ochiul stâng nu transmite semnal spre mezencefal',
      'Cortexul occipital stâng, deoarece acolo se închide arcul reflex consensual',
      'Mușchii radiari ai irisului stâng, care blochează reflexul consensual',
    ],
    correctIndex: 0,
    socraticHint: 'Reflexul consensual normal face ca iluminarea unui ochi să producă mioză la ambii ochi prin conexiuni mezencefalice bilaterale.',
    explanation: 'Faptul că iluminarea ochiului stâng produce mioză stângă arată că nervul optic stâng și oculomotorul stâng sunt integre; lipsa răspunsului la ochiul drept în ambele condiții indică blocarea atât a aferenței drepte (II), cât și a eferenței drepte (III).',
  },
  {
    id: 'm3_dok3_2',
    moduleId: 'modul3',
    dok: 3,
    competencyCode: '5.2',
    type: 'open',
    prompt:
      'Explică modul în care poți demonstra experimental diferența dintre reflexul cornean de clipire și reflexul pupilar fotomotor, indicând receptorii, centrii nervoși și efectorii pentru fiecare.',
    cesPrompt:
      'Compară reflexul de clipire (la atingerea corneei) cu reflexul pupilar (la lumină). Scrie ce stimul pornește fiecare reflex și ce mușchi răspund.',
    acceptedGroups: [
      { label: 'reflex cornean (atingere / trigemen / pleoape)', keywords: ['corne', 'atinger', 'trigemen', 'clipir', 'pleoap', 'orbicular'] },
      { label: 'reflex pupilar (lumină / optic / oculomotor / iris)', keywords: ['pupilar', 'lumin', 'iris', 'mioz', 'oculomotor'] },
      { label: 'centrii trunchiului cerebral (punte / mezencefal)', keywords: ['mezencefal', 'punte', 'trunchi'] },
    ],
    socraticHint:
      'Include stimulul (mecanic față de luminos), nervii implicați (trigemen V/facial VII față de optic II/oculomotor III) și mușchii efectori (striat orbicular față de neted sfincter pupilar).',
    explanation:
      'Reflexul cornean este declanșat de atingerea corneei (terminații libere → nerv trigemen V → punte → nerv facial VII → mușchiul striat orbicular al pleoapelor). Reflexul pupilar este declanșat de lumină (retină → nerv optic II → mezencefal → nerv oculomotor III → mușchii netezi circulari ai irisului → mioză).',
  },
  {
    id: 'm3_dok3_3',
    moduleId: 'modul3',
    dok: 3,
    competencyCode: '3.1',
    type: 'mcq',
    prompt: 'În timpul disecției unui ochi de mamifer, un elev observă că retina se desprinde ușor de pe coroidă imediat după evacuarea corpului vitros, rămânând fixată doar în două zone. Care sunt acele două puncte de ancorare?',
    cesPrompt: 'După ce scoatem gelul din interiorul ochiului (corpul vitros) la disecție, în ce două locuri rămâne totuși prinsă retina?',
    options: [
      'Ora serrata (anterior) și pata oarbă / papila optică (posterior)',
      'Corneea transparentă și irisul',
      'Fovea centralis și procesele ciliare',
      'Ligamentul suspensor și sclerotica',
    ],
    correctIndex: 0,
    socraticHint: 'Corpul vitros ține retina aplicată prin presiune mecanică; anatomic, retina este continuă doar la limita anterioară și la ieșirea nervului optic.',
    explanation: 'Retina este menținută pe coroidă în principal de presiunea corpului vitros, fiind ancorată anatomic doar anterior la ora serrata și posterior la nivelul discului optic (pata oarbă).',
  },
];
