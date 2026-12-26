/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AntifungalData {
  id: string;
  name: string;
  abbreviation?: string;
  brandNames?: string;
  group: { hu: string; en: string; de: string };
  halfLife: { hu: string; en: string; de: string };
  effectType: { hu: string; en: string; de: string };
  pae: { hu: string; en: string; de: string };
  spectrum: { hu: string; en: string; de: string };
  specialFeature: { hu: string; en: string; de: string };
  mechanismOfAction: { hu: string; en: string; de: string };
  dosage: {
    adult: { hu: string; en: string; de: string };
    pediatric: { hu: string; en: string; de: string };
    renal: { hu: string; en: string; de: string };
    hepatic: { hu: string; en: string; de: string };
  };
  indications: { hu: string[]; en: string[]; de: string[] };
  sideEffects: { hu: string[]; en: string[]; de: string[] };
  practicalTips: { hu: string[]; en: string[]; de: string[] };
}

export const antifungalsData: AntifungalData[] = [
  {
    id: 'fluconazole',
    name: 'Fluconazol',
    abbreviation: 'FLU',
    brandNames: 'Diflucan, Mycosyst, Flucohexal, Fungolon',
    group: {
      hu: 'Azolok (Első generációs triazol)',
      en: 'Azoles (First-generation triazole)',
      de: 'Azole (Triazol der ersten Generation)'
    },
    halfLife: {
      hu: 'kb. 30 óra (hosszú, napi egyszeri adagolás elegendő)',
      en: 'approx. 30 hours (long, supports once-daily dosing)',
      de: 'ca. 30 Stunden (lang, ermöglicht einmal tägliche Gabe)'
    },
    effectType: {
      hu: 'Fungisztatikus (Candida és Cryptococcus fajok ellen)',
      en: 'Fungistatic (against Candida and Cryptococcus species)',
      de: 'Fungistatisch (gegen Candida- und Kryptokokken-Spezies)'
    },
    pae: {
      hu: 'Kifejezett és tartós (különösen Candida fajok esetén)',
      en: 'Pronounced and prolonged (especially against Candida species)',
      de: 'Ausgeprägt und langanhaltend (insbesondere bei Candida-Spezies)'
    },
    spectrum: {
      hu: 'Candida albicans, Candida parapsilosis, Candida tropicalis, Cryptococcus neoformans, Dermatophyták. (Megjegyzés: C. krusei természetesen rezisztens, C. glabrata dózisfüggően érzékeny/rezisztens).',
      en: 'Candida albicans, Candida parapsilosis, Candida tropicalis, Cryptococcus neoformans, Dermatophytes. (Note: C. krusei is intrinsically resistant, C. glabrata is dose-dependent susceptible/resistant).',
      de: 'Candida albicans, Candida parapsilosis, Candida tropicalis, Cryptococcus neoformans, Dermatophyten. (Hinweis: C. krusei ist intrinsisch resistent, C. glabrata ist dosisabhängig empfindlich/resistent).'
    },
    specialFeature: {
      hu: 'Kiválóan bejut a liquorba (agy-gerincvelői folyadékba) és a vizeletbe; rendkívül magas (>90%) orális biohasznosulás, amit a gyomorsav nem befolyásol.',
      en: 'Excellent penetration into cerebrospinal fluid (CSF) and urine; exceptionally high (>90%) oral bioavailability, unaffected by gastric pH.',
      de: 'Hervorragende Penetration in Liquor (Gehirn-Rückenmarks-Flüssigkeit) und Urin; extrem hohe (>90%) orale Bioverfügbarkeit, die nicht vom Magen-pH beeinflusst wird.'
    },
    mechanismOfAction: {
      hu: 'A lanoszterol 14-alfa-demetiláz (egy gombás CYP450 enzim) gátlása révén megakadályozza az ergoszterol szintézisét, ami a gomba sejtmembránjának károsodásához és permeabilitás-növekedéséhez vezet.',
      en: 'Inhibits lanosterol 14-alpha-demethylase (a fungal CYP450 enzyme), blocking ergosterol synthesis, which impairs fungal cell membrane integrity and increases permeability.',
      de: 'Hemmt die Lanosterol-14-alpha-Demethylase (ein pilzliches CYP450-Enzym) und blockiert so die Ergosterolsynthese, was zu einer Schädigung der Zellmembran und erhöhter Permeabilität führt.'
    },
    dosage: {
      adult: {
        hu: '200-400 mg naponta p.o. vagy i.v. (az első napon 400-800 mg telítő dózis után). Súlyos fertőzésekben akár 800 mg/nap.',
        en: '200-400 mg daily p.o. or i.v. (after a loading dose of 400-800 mg on day 1). Up to 800 mg/day in severe infections.',
        de: '200-400 mg täglich p.o. oder i.v. (nach einer Sättigungsdosis von 400-800 mg am 1. Tag). Bei schweren Infektionen bis zu 800 mg/Tag.'
      },
      pediatric: {
        hu: '3-12 mg/ttkg naponta egyszer (telítő dózis: 12 mg/ttkg az első napon). Újszülötteknél elhúzódó adagolási időközök szükségesek.',
        en: '3-12 mg/kg once daily (loading dose: 12 mg/kg on day 1). Neonates require prolonged dosing intervals.',
        de: '3-12 mg/kg einmal täglich (Sättigungsdosis: 12 mg/kg am 1. Tag). Neugeborene benötigen verlängerte Dosierungsintervalle.'
      },
      renal: {
        hu: 'GFR < 50 ml/perc esetén (hemodialízis nélkül) a fenntartó adagot 50%-kal csökkenteni kell (a normál telítő dózis után). Dialízis után teljes napi adag adandó.',
        en: 'If GFR < 50 mL/min (without hemodialysis), reduce maintenance dose by 50% (after standard loading dose). Administer a full dose after each dialysis session.',
        de: 'Bei einer GFR < 50 ml/min (ohne Hämodialyse) ist die Erhaltungsdosis um 50 % zu reduzieren (nach normaler Sättigungsdosis). Nach der Dialyse ist eine volle Dosis zu geben.'
      },
      hepatic: {
        hu: 'Nem igényel rutinszerű adagmódosítást, de májenzim-emelkedés vagy sárgaság esetén óvatosság és klinikai/laboratóriumi monitorozás szükséges.',
        en: 'No routine dose adjustment required, but use with caution and perform clinical/laboratory monitoring in case of elevated transaminases or jaundice.',
        de: 'Keine routinemäßige Dosisanpassung erforderlich, aber bei erhöhten Leberenzymen oder Ikterus ist Vorsicht und klinische/laborchemische Überwachung ratsam.'
      }
    },
    indications: {
      hu: [
        'Invazív szisztémás candidiasis (nem neutropéniás betegekben)',
        'Cryptococcus meningitis fenntartó/profilaktikus kezelése',
        'Nyálkahártya-candidiasis (oropharyngealis, oesophagealis és vulvovaginalis candidiasis)',
        'Gomba-profilaxis csontvelő-transzplantált vagy immunszupprimált betegeknél'
      ],
      en: [
        'Invasive systemic candidiasis (in non-neutropenic patients)',
        'Maintenance/prophylactic treatment of Cryptococcal meningitis',
        'Mucosal candidiasis (oropharyngeal, esophageal, and vulvovaginal candidiasis)',
        'Fungal prophylaxis in bone marrow transplant or immunocompromised patients'
      ],
      de: [
        'Invasive systemische Candidose (bei nicht-neutropenischen Patienten)',
        'Erhaltungs- und Prophylaxetherapie der Kryptokokken-Meningitis',
        'Mukokutane Candidose (oropharyngeale, ösophageale und vulvovaginale Candidose)',
        'Pilzprophylaxe bei Knochenmarktransplantationen oder immungeschwächten Patienten'
      ]
    },
    sideEffects: {
      hu: [
        'Gastrointestinalis panaszok (hányinger, hasi fájdalom, hasmenés)',
        'Hepatotoxicitás (májenzimek átmeneti vagy súlyos emelkedése, sárgaság)',
        'QT-intervallum megnyúlása (ritmuszavar-veszély, főleg interakciók esetén)',
        'Fejfájás, bőrkiütések, ritkán alopecia (hosszú távú szedésnél)'
      ],
      en: [
        'Gastrointestinal complaints (nausea, abdominal pain, diarrhea)',
        'Hepatotoxicity (transient or severe elevation of liver enzymes, jaundice)',
        'QT interval prolongation (risk of arrhythmia, especially with drug interactions)',
        'Headache, skin rashes, rarely alopecia (during long-term therapy)'
      ],
      de: [
        'Gastrointestinale Beschwerden (Übelkeit, Bauchschmerzen, Durchfall)',
        'Hepatotoxizität (vorübergehender oder schwerer Anstieg der Leberenzyme, Ikterus)',
        'QT-Intervall-Verlängerung (Arrhythmierisiko, insbesondere bei Wechselwirkungen)',
        'Kopfschmerzen, Hautausschläge, selten Alopezie (bei Langzeittherapie)'
      ]
    },
    practicalTips: {
      hu: [
        'A Candida krusei eleve rezisztens rá, a Candida glabrata pedig gyakran csökkent érzékenységű (dózisfüggő). Ilyenkor váltsunk echinokandinra!',
        'Gyenge CYP3A4 gátló, de erős CYP2C9 és CYP2C19 gátló! Fokozza a warfarin, phenytoin, sulfonylureák és egyes statinok szintjét - ellenőrizzük a gyógyszerinterakciókat!',
        'A vizeletben kiemelkedően magas koncentrációt ér el, így Candida cystitis és húgyúti fertőzések esetén ez az elsőként választandó szer.'
      ],
      en: [
        'Candida krusei is intrinsically resistant, and Candida glabrata often has reduced susceptibility (dose-dependent). Switch to echinocandins in these cases!',
        'Weak CYP3A4 inhibitor, but strong inhibitor of CYP2C9 and CYP2C19! Increases levels of warfarin, phenytoin, sulfonylureas, and certain statins - check interactions!',
        'Achieves outstandingly high concentrations in urine, making it the drug of choice for Candida cystitis and urinary tract infections.'
      ],
      de: [
        'Candida krusei ist intrinsisch resistent, und Candida glabrata hat oft eine reduzierte Empfindlichkeit (dosisabhängig). In diesen Fällen auf Echinocandine wechseln!',
        'Schwacher CYP3A4-Inhibitor, aber starker Inhibitor von CYP2C9 und CYP2C19! Erhöht die Spiegel von Warfarin, Phenytoin, Sulfonylharnstoffen und bestimmten Statinen - Wechselwirkungen prüfen!',
        'Erreicht hervorragende Konzentrationen im Urin, weshalb es das Mittel der Wahl bei Candida-Cystitis und Harnwegsinfektionen ist.'
      ]
    }
  },
  {
    id: 'voriconazole',
    name: 'Voriconazol',
    abbreviation: 'VRC',
    brandNames: 'Vfend',
    group: {
      hu: 'Azolok (Második generációs széles spektrumú triazol)',
      en: 'Azoles (Second-generation broad-spectrum triazole)',
      de: 'Azole (Breitspektrum-Triazol der zweiten Generation)'
    },
    halfLife: {
      hu: 'Nem-lineáris farmakokinetika (dózisfüggő), felnőtteknél átlagosan kb. 6 óra.',
      en: 'Non-linear pharmacokinetics (dose-dependent), averages approx. 6 hours in adults.',
      de: 'Nicht-lineare Pharmakokinetik (dosisabhängig), im Durchschnitt ca. 6 Stunden bei Erwachsenen.'
    },
    effectType: {
      hu: 'Fungicid (Aspergillus, Scedosporium és Fusarium ellen); Fungisztatikus (Candida ellen)',
      en: 'Fungicidal (against Aspergillus, Scedosporium, Fusarium); Fungistatic (against Candida)',
      de: 'Fungizid (gegen Aspergillus, Scedosporium, Fusarium); Fungistatisch (gegen Candida)'
    },
    pae: {
      hu: 'Candida esetén rövid, de Aspergillus fajok esetén kifejezett és elhúzódó.',
      en: 'Short for Candida, but highly pronounced and prolonged for Aspergillus species.',
      de: 'Kurz bei Candida, aber sehr ausgeprägt und langanhaltend bei Aspergillus-Spezies.'
    },
    spectrum: {
      hu: 'Aspergillus fajok, Candida fajok (beleértve a Fluconazol-rezisztens C. krusei és C. glabrata törzseket is), Scedosporium, Fusarium, Cryptococcus neoformans. (Mucorales ellen hatástalan!).',
      en: 'Aspergillus species, Candida species (including Fluconazole-resistant C. krusei and C. glabrata), Scedosporium, Fusarium, Cryptococcus neoformans. (No activity against Mucorales!).',
      de: 'Aspergillus-Spezies, Candida-Spezies (einschließlich Fluconazol-resistenter C. krusei und C. glabrata), Scedosporium, Fusarium, Cryptococcus neoformans. (Keine Wirkung gegen Mucorales!).'
    },
    specialFeature: {
      hu: 'Az invazív aspergillosis kezelésének elsővonalbeli "gold standard" szere; átmeneti látászavarokat és hallucinációkat okozhat; kiváló (>95%) oralis felszívódás.',
      en: 'The "gold standard" first-line agent for invasive aspergillosis; can cause transient visual disturbances and hallucinations; excellent (>95%) oral absorption.',
      de: 'Der "Goldstandard" als First-Line-Therapie bei invasiver Aspergillose; kann vorübergehende Sehstörungen und Halluzinationen verursachen; hervorragende (>95%) orale Resorption.'
    },
    mechanismOfAction: {
      hu: 'Szelektíven gátolja a gomba lanoszterol 14-alfa-demetiláz enzimét, blokkolva az ergoszterol szintézisét. Szélesebb spektrumú és erősebb affinitású, mint az első generációs triazolok.',
      en: 'Selectively inhibits fungal lanosterol 14-alpha-demethylase, blocking ergosterol synthesis. It features wider spectrum and stronger affinity than first-generation triazoles.',
      de: 'Hemmt selektiv die pilzliche Lanosterol-14-alpha-Demethylase und blockiert die Ergosterolsynthese. Zeigt ein breiteres Spektrum und eine stärkere Affinität als Triazole der ersten Generation.'
    },
    dosage: {
      adult: {
        hu: 'i.v.: első nap 2x 6 mg/ttkg, majd 2x 4 mg/ttkg/nap fenntartó. p.o.: első nap 2x 400 mg, majd 2x 200 mg/nap fenntartó (étkezéstől függetlenítve).',
        en: 'i.v.: 6 mg/kg q12h on day 1 (loading), then 4 mg/kg q12h maintenance. p.o.: 400 mg q12h on day 1, then 200 mg q12h maintenance (taken on empty stomach).',
        de: 'i.v.: 1. Tag 2x 6 mg/kg (Sättigung), danach 2x 4 mg/kg Erhaltung. p.o.: 1. Tag 2x 400 mg, danach 2x 200 mg Erhaltung (nüchtern einnehmen).'
      },
      pediatric: {
        hu: '2-12 év között és 12-14 év között (<50 kg): i.v. 2x 9 mg/ttkg, p.o. 2x 9 mg/ttkg (maximum 350 mg adagonként). Gyermekekben gyorsabb az elimináció, ezért nagyobb súlyarányos dózisok kellenek.',
        en: 'Ages 2 to 12 & ages 12-14 (<50 kg): i.v. 9 mg/kg q12h, p.o. 9 mg/kg q12h (maximum 350 mg per dose). Children eliminate the drug faster, requiring higher weight-based doses.',
        de: 'Alter 2-12 Jahre & 12-14 Jahre (<50 kg): i.v. 2x 9 mg/kg, p.o. 2x 9 mg/kg (maximal 350 mg pro Dosis). Kinder eliminieren den Wirkstoff schneller, weshalb höhere gewichtsbezogene Dosen nötig sind.'
      },
      renal: {
        hu: 'Orális adagolásnál nincs szükség módosításra. Az i.v. forma hordozóanyaga (SBECD) felhalmozódik veseelégtelenségben: ha GFR < 50 ml/perc, az i.v. adása kerülendő, váltsunk orális terápiára.',
        en: 'Oral dosing: No adjustment required. The IV vehicle (SBECD) accumulates in renal impairment: if GFR < 50 mL/min, avoid IV administration and switch to oral therapy.',
        de: 'Orale Gabe: Keine Anpassung erforderlich. Der Trägerstoff der i.v.-Form (SBECD) akkumuliert bei Niereninsuffizienz: Bei einer GFR < 50 ml/min ist die i.v.-Gabe zu vermeiden; auf orale Gabe umstellen.'
      },
      hepatic: {
        hu: 'Enyhe-középsúlyos májcirrózisban (Child-Pugh A és B) a szokásos telítő dózis adandó, de a fenntartó adagot 50%-kal csökkenteni kell. Súlyos cirrózisban csak előny/kockázat szigorú mérlegelésével.',
        en: 'In mild-to-moderate hepatic cirrhosis (Child-Pugh A & B), administer standard loading doses but reduce maintenance doses by 50%. In severe cirrhosis, use only if benefits outweigh risks.',
        de: 'Bei leichter bis mittelschwerer Leberzirrhose (Child-Pugh A und B) ist die normale Sättigungsdosis zu geben, die Erhaltungsdosis jedoch um 50 % zu reduzieren. Bei schwerer Zirrhose nur nach strenger Nutzen-Risiko-Abwägung.'
      }
    },
    indications: {
      hu: [
        'Invazív aspergillosis szisztémás kezelése (elsővonalbeli választás)',
        'Súlyos invazív Candida fertőzések (főleg Fluconazol-rezisztens esetekben)',
        'Scedosporium és Fusarium fajok okozta súlyos, disszeminált gombás fertőzések',
        'Gomba-profilaxis nagy kockázatú allogén hematológiai transzplantáltaknál'
      ],
      en: [
        'Systemic treatment of invasive aspergillosis (first-line choice)',
        'Severe invasive Candida infections (especially Fluconazole-resistant cases)',
        'Severe, disseminated fungal infections caused by Scedosporium and Fusarium species',
        'Fungal prophylaxis in high-risk allogeneic hematological transplant recipients'
      ],
      de: [
        'Systemische Behandlung der invasiven Aspergillose (Mittel der ersten Wahl)',
        'Schwere invasive Candida-Infektionen (insbesondere bei Fluconazol-Resistenz)',
        'Schwere, disseminierte Pilzinfektionen durch Scedosporium- und Fusarium-Spezies',
        'Pilzprophylaxe bei allogenen hämatologischen Transplantationspatienten mit hohem Risiko'
      ]
    },
    sideEffects: {
      hu: [
        'Átmeneti látászavarok (~30%-ban: homályos látás, megváltozott színérzékelés, fényérzékenység az infúzió után közvetlenül, magától múlik)',
        'Hepatotoxicitás (májenzimek jelentős emelkedése, monitorozás kötelező)',
        'Neurológiai tünetek (hallucinációk, zavartság, fejfájás)',
        'Bőrreakciók (fényérzékenység, fototoxikus dermatitis - hosszas szedésnél bőrrák kockázatot hordoz)',
        'QT-intervallum megnyúlása és fluorosis (hosszú távú kezelésnél csontfájdalmak)'
      ],
      en: [
        'Transient visual disturbances (in ~30%: blurred vision, altered color perception, photophobia immediately after infusion; self-limiting)',
        'Hepatotoxicity (significant liver enzyme elevations, routine monitoring required)',
        'Neurological symptoms (hallucinations, confusion, headache)',
        'Skin reactions (photosensitivity, phototoxic dermatitis - long-term use carries skin cancer risk)',
        'QT interval prolongation and fluorosis (bone pain in very long-term therapies)'
      ],
      de: [
        'Vorübergehende Sehstörungen (bei ~30 %: verschwommenes Sehen, verändertes Farbsehen, Lichtempfindlichkeit direkt nach der Infusion; selbstbegrenzend)',
        'Hepatotoxizität (deutlicher Anstieg der Leberenzyme, regelmäßige Überwachung zwingend erforderlich)',
        'Neurologische Symptome (Halluzinationen, Verwirrtheit, Kopfschmerzen)',
        'Hautreaktionen (Lichtüberempfindlichkeit, fototoxische Dermatitis - birgt bei Langzeitanwendung Hautkrebsrisiko)',
        'QT-Intervall-Verlängerung und Fluorose (Knochenschmerzen bei sehr langer Anwendung)'
      ]
    },
    practicalTips: {
      hu: [
        'Rendkívül fontos a terápiás gyógyszerszint-monitorozás (TDM)! Cél völgykoncentráció: 1.0 - 5.5 mg/l (toxicitás és terápia-hatékonyság optimalizálására).',
        'Nagyon erős CYP3A4 gátló! Rengeteg kontraindikált gyógyszerinterakciója van (pl. rifampicin, carbamazepin, quinidin jelentősen csökkentik a szintjét, míg ő emeli a sirolimus, tacrolimus szintjét).',
        'Az orális tablettát éhgyomorra kell bevenni (étkezés előtt legalább 1 órával vagy utána 1 órával), mert a zsíros ételek jelentősen rontják a felszívódását.'
      ],
      en: [
        'Therapeutic Drug Monitoring (TDM) is highly recommended! Target trough concentration: 1.0 - 5.5 mg/L (to prevent toxicity and ensure efficacy).',
        'Extremely potent CYP3A4 inhibitor! It has numerous contraindicated drug interactions (e.g., rifampicin, carbamazepine, quinidine reduce its levels; voriconazole significantly increases sirolimus and tacrolimus levels).',
        'Take oral tablets on an empty stomach (at least 1 hour before or 1 hour after meals) as high-fat food significantly decreases absorption.'
      ],
      de: [
        'Therapeutisches Drug Monitoring (TDM) dringend empfohlen! Ziel-Talspiegel: 1,0 - 5,5 mg/l (zur Vermeidung von Toxizität und zur Gewährleistung der Wirksamkeit).',
        'Sehr starker CYP3A4-Inhibitor! Weist zahlreiche kontraindizierte Wechselwirkungen auf (z. B. Rifampicin, Carbamazepin, Quinidin senken seinen Spiegel; Voriconazol erhöht Sirolimus- und Tacrolimus-Spiegel drastisch).',
        'Orale Tabletten auf nüchternen Magen einnehmen (mindestens 1 Stunde vor oder 1 Stunde nach dem Essen), da fettreiche Nahrung die Resorption stark vermindert.'
      ]
    }
  },
  {
    id: 'caspofungin',
    name: 'Caspofungin',
    abbreviation: 'CAS',
    brandNames: 'Cancidas',
    group: {
      hu: 'Echinokandinok (Lipopeptid származék)',
      en: 'Echinocandins (Lipopeptide derivative)',
      de: 'Echinocandine (Lipopeptid-Derivat)'
    },
    halfLife: {
      hu: 'Többfázisú elimináció: béta-fázis kb. 9-11 óra (napi egyszeri i.v. adás), terminális felezési idő ~40-50 óra.',
      en: 'Multiphasic elimination: beta-phase approx. 9-11 hours (supports once-daily i.v. dosing), terminal half-life is ~40-50 hours.',
      de: 'Mehrphasige Elimination: Beta-Phase ca. 9-11 Stunden (ermöglicht einmal tägliche i.v.-Gabe), terminale Halbwertszeit ca. 40-50 Stunden.'
    },
    effectType: {
      hu: 'Fungicid (Candida fajok ellen); Fungisztatikus (Aspergillus ellen)',
      en: 'Fungicidal (against Candida species); Fungistatic (against Aspergillus)',
      de: 'Fungizid (gegen Candida-Spezies); Fungistatisch (gegen Aspergillus)'
    },
    pae: {
      hu: 'Kifejezett és rendkívül tartós mind Candida, mind Aspergillus fajok esetén.',
      en: 'Highly pronounced and prolonged against both Candida and Aspergillus species.',
      de: 'Sehr ausgeprägt und langanhaltend sowohl bei Candida als auch bei Aspergillus.'
    },
    spectrum: {
      hu: 'Candida fajok (beleértve az összes Fluconazol-rezisztens C. glabrata és C. krusei, valamint az MDR C. auris törzset is), Aspergillus fajok. (Cryptococcus neoformans, Mucorales és Fusarium ellen teljesen hatástalan!).',
      en: 'Candida species (including all Fluconazole-resistant C. glabrata and C. krusei, and MDR C. auris strains), Aspergillus species. (Entirely inactive against Cryptococcus, Mucorales, or Fusarium!).',
      de: 'Candida-Spezies (einschließlich aller Fluconazol-resistenter C. glabrata und C. krusei sowie MDR C. auris-Stämme), Aspergillus-Spezies. (Völlig unwirksam gegen Kryptokokken, Mucorales oder Fusarium!).'
    },
    specialFeature: {
      hu: 'Kiváló biztonsági profil humán sejtfal-hiány miatt; minimális gyógyszerinterakció; kizárólag i.v. infúzióban alkalmazható; neutropéniás láz empirikus elsővonalbeli szere.',
      en: 'Excellent safety profile due to absence of cell walls in human cells; minimal drug interactions; strictly intravenous infusion; first-line empirical agent for neutropenic fever.',
      de: 'Hervorragendes Sicherheitsprofil, da menschliche Zellen keine Zellwand besitzen; minimale Wechselwirkungen; nur als i.v. Infusion; First-Line-Mittel bei neutropenischem Fieber.'
    },
    mechanismOfAction: {
      hu: 'Gátolja a béta-(1,3)-D-glükán-szintetáz enzimet, ezáltal szelektíven blokkolja a gomba sejtfalának alapvető szerkezeti elemét képező béta-glükán szintézisét. Ez ozmotikus instabilitást és sejtlízist okoz.',
      en: 'Inhibits beta-(1,3)-D-glucan synthase, selectively blocking the synthesis of beta-glucan, an essential component of the fungal cell wall, leading to osmotic instability and cell lysis.',
      de: 'Hemmt die Beta-(1,3)-D-Glucan-Synthase und blockiert so selektiv die Synthese von Beta-Glucan, einem essenziellen Bestandteil der Pilzzellwand. Dies führt zu osmotischer Instabilität und Zelllyse.'
    },
    dosage: {
      adult: {
        hu: '1. nap: 70 mg i.v. egyszeri telítő dózis, majd naponta 1x 50 mg i.v. fenntartó adag. Súlyos betegeknél vagy >80 kg testtömeg esetén naponta 70 mg fenntartó adag javasolt.',
        en: 'Day 1: Single loading dose of 70 mg i.v., followed by 50 mg i.v. once daily maintenance. In patients >80 kg or severe cases, 70 mg daily maintenance is recommended.',
        de: '1. Tag: Einmalige Sättigungsdosis von 70 mg i.v., danach 50 mg i.v. einmal täglich als Erhaltung. Bei Patienten >80 kg oder schweren Verläufen werden 70 mg täglich empfohlen.'
      },
      pediatric: {
        hu: '3 hónapostól 17 éves korig: 1. nap 70 mg/m² i.v. telítő adag (maximum 70 mg), majd naponta 50 mg/m² i.v. (maximum 70 mg/nap).',
        en: 'From 3 months to 17 years: 70 mg/m² i.v. loading dose on day 1 (max 70 mg), then 50 mg/m² i.v. once daily (max 70 mg/day).',
        de: 'Von 3 Monaten bis 17 Jahren: Sättigungsdosis am 1. Tag 70 mg/m² i.v. (max. 70 mg), danach einmal täglich 50 mg/m² i.v. (max. 70 mg/Tag).'
      },
      renal: {
        hu: 'Semmilyen fokú veseelégtelenségben nem igényel adagmódosítást. Hemodialízis vagy peritoneális dialízis során sem eliminálódik, nem igényel pótdózist.',
        en: 'No dosage adjustment required in any degree of renal impairment. It is not cleared by hemodialysis or peritoneal dialyis, no supplemental doses needed.',
        de: 'Keine Dosisanpassung bei Niereninsuffizienz jeglichen Grades erforderlich. Wird durch Hämodialyse oder Peritonealdialyse nicht eliminiert, keine Zusatzdosis nötig.'
      },
      hepatic: {
        hu: 'Középsúlyos májkárosodásban (Child-Pugh pontszám 7-9): a normál 70 mg telítő dózis után a fenntartó adagot napi 35 mg i.v.-re kell csökkenteni. Súlyos májkárosodásban nincs elég klinikai adat.',
        en: 'Moderate hepatic impairment (Child-Pugh score 7-9): after standard 70 mg loading dose, reduce maintenance dose to 35 mg i.v. daily. No clinical data for severe impairment.',
        de: 'Mäßige Leberfunktionsstörung (Child-Pugh-Score 7-9): Nach der normalen 70-mg-Sättigungsdosis ist die Erhaltungsdosis auf 35 mg i.v. täglich zu senken. Bei schwerer Störung keine ausreichenden Daten.'
      }
    },
    indications: {
      hu: [
        'Invazív candidiasis és candidemia kezelése (elsővonalbeli empirikus szer)',
        'Feltételezett szisztémás gombás fertőzés empirikus kezelése neutropéniás lázas betegeknél',
        'Invazív aspergillosis mentőöv-terápiája (salvage therapy) más szerek (pl. amfotericin, vorikonazol) hatástalansága esetén'
      ],
      en: [
        'Treatment of invasive candidiasis and candidemia (first-line empirical choice)',
        'Empirical therapy for presumed fungal infections in febrile neutropenic patients',
        'Salvage therapy for invasive aspergillosis in patients refractory to or intolerant of other agents (e.g., amphotericin, voriconazole)'
      ],
      de: [
        'Behandlung der invasiven Candidose und Candidämie (First-Line empirisch)',
        'Empirische Therapie bei vermuteten Pilzinfektionen bei febrilem neutropenischem Fieber',
        'Salvage-Therapie bei invasiver Aspergillose bei Patienten, die auf andere Therapeutika nicht ansprechen oder diese nicht vertragen'
      ]
    },
    sideEffects: {
      hu: [
        'Infúziós szövődmények (lokális phlebitis, thrombophlebitis a beadás helyén)',
        'Hisztamin-felszabadulási reakciók (kipirulás, arcduzzanat, viszketés, melegségérzet, ritkán bronchospasmus)',
        'Láz, hidegrázás, fejfájás',
        'Laboratóriumi eltérések (enyhe transzamináz-emelkedés, hypokalaemia, anaemia)'
      ],
      en: [
        'Infusion-site complications (local phlebitis, thrombophlebitis)',
        'Histamine-mediated symptoms (flushing, facial swelling, pruritus, warmth, rarely bronchospasm)',
        'Fever, chills, headache',
        'Laboratory abnormalities (mild transaminase elevation, hypokalemia, anemia)'
      ],
      de: [
        'Komplikationen an der Infusionsstelle (lokale Phlebitis, Thrombophlebitis)',
        'Histaminvermittelte Symptome (Flushing, Gesichtsschwellung, Juckreiz, Wärmegefühl, selten Bronchospasmus)',
        'Fieber, Schüttelfrost, Kopfschmerzen',
        'Laborabweichungen (leichter Transaminasenanstieg, Hypokaliämie, Anämie)'
      ]
    },
    practicalTips: {
      hu: [
        'Soha ne hígítsuk vagy keverjük dextróz (szőlőcukor) tartalmú oldatokkal, mert a hatóanyag instabillá válik és kicsapódik! Kizárólag fiziológiás sóoldat (0.9% NaCl) vagy Ringer-laktát használható.',
        'Mivel a sejtmembrán helyett a sejtfalat támadja (ami az emberi sejtekben nincs), mellékhatásspektruma a legkedvezőbb az összes szisztémás gombaellenes szer közül.',
        'Nem penetrál kielégítően a vizeletbe és az agy-gerincvelői folyadékba (liquor), ezért Candida cystitis, pyelonephritis, endophthalmitis vagy meningitis kezelésére alkalmatlan!'
      ],
      en: [
        'Do NOT dilute or mix with dextrose (glucose) containing solutions, as the active substance becomes unstable and precipitates! Use only 0.9% NaCl or Ringer\'s Lactate.',
        'Since it targets the cell wall (absent in human cells) rather than the cell membrane, it has the most favorable side effect profile among systemic antifungals.',
        'Does not penetrate sufficiently into urine, CSF, or eye tissues. Unsuitable for Candida cystitis, pyelonephritis, endophthalmitis, or meningitis!'
      ],
      de: [
        'NIEMALS mit glucosehaltigen Lösungen verdünnen oder mischen, da der Wirkstoff instabil wird und ausfällt! Nur 0,9 % NaCl oder Ringer-Laktat verwenden.',
        'Da es die Zellwand (in menschlichen Zellen nicht vorhanden) anstelle der Zellmembran angreift, hat es das günstigste Nebenwirkungsprofil aller systemischen Antimykotika.',
        'Dringt nicht ausreichend in Urin, Liquor oder Augengewebe ein. Ungeeignet zur Behandlung von Candida-Cystitis, Pyelonephritis, Endophthalmitis oder Meningitis!'
      ]
    }
  },
  {
    id: 'amphotericin_b',
    name: 'Liposomalis Amphotericin B',
    abbreviation: 'L-AmB / AMB',
    brandNames: 'AmBiSome, Fungizone, Abelcet',
    group: {
      hu: 'Polienek (Természetes makrolid polien antibiotikum)',
      en: 'Polyenes (Natural macrolide polyene antibiotic)',
      de: 'Polyene (Natürliches Makrolid-Polyene-Antibiotikum)'
    },
    halfLife: {
      hu: 'Kezdeti fázisban kb. 24 óra, de a szövetekben való rendkívül erős felhalmozódás miatt a terminális felezési idő akár 15 nap is lehet.',
      en: 'Initial phase approx. 24 hours, but due to extremely high tissue accumulation, the terminal half-life is up to 15 days.',
      de: 'In der Anfangsphase ca. 24 Stunden, aber aufgrund extrem starker Gewebeakkumulation beträgt die terminale Halbwertszeit bis zu 15 Tage.'
    },
    effectType: {
      hu: 'Fungicid (Gyors és rendkívül széles spektrumú gombaölő hatás)',
      en: 'Fungicidal (rapid and exceptionally broad-spectrum fungicidal activity)',
      de: 'Fungizid (schnelle und extrem breite pilztötende Wirkung)'
    },
    pae: {
      hu: 'Kifejezett és rendkívül hosszan tartó poszt-antifungális effektus (PAE) jellemzi.',
      en: 'Characterized by highly pronounced and extremely prolonged post-antifungal effect (PAE).',
      de: 'Gekennzeichnet durch einen sehr ausgeprägten und extrem langanhaltenden Post-Antimykotischen Effekt (PAE).'
    },
    spectrum: {
      hu: 'Szinte minden Candida faj (néhány C. lusitaniae kivételével), Aspergillus fajok, Cryptococcus neoformans, Mucorales (járomspórás fonalasgombák, pl. Rhizopus, Lichtheimia, Mucor), dimorf endémiás gombák (Histoplasma, Coccidioides, Blastomyces). (Aspergillus terreus rezisztens lehet).',
      en: 'Almost all Candida species (except some C. lusitaniae), Aspergillus species, Cryptococcus neoformans, Mucorales (zygomycetes - e.g., Rhizopus, Lichtheimia, Mucor), dimorphic endemic fungi (Histoplasma, Coccidioides, Blastomyces). (Aspergillus terreus may be resistant).',
      de: 'Fast alle Candida-Spezies (außer einigen C. lusitaniae), Aspergillus-Spezies, Cryptococcus neoformans, Mucorales (Zygomyzeten - z. B. Rhizopus, Lichtheimia, Mucor), dimorphe endemische Pilze. (Aspergillus terreus kann resistent sein).'
    },
    specialFeature: {
      hu: 'Az infektológia "legnagyobb kaliberű fegyvere" gombák ellen. A liposzómás forma (L-AmB) drasztikusan csökkenti a nephrotoxicitást a régi konvencionális dezoxikoláthoz képest; elsővonalbeli szer mucormycosisban.',
      en: 'The "heavy artillery" of infectiology against fungi. The liposomal formulation (L-AmB) drastically reduces nephrotoxicity compared to the old conventional deoxycholate form; first-line drug for mucormycosis.',
      de: 'Das "schwerste Geschütz" der Infektiologie gegen Pilze. Die liposomale Formulierung (L-AmB) reduziert die Nephrotoxizität im Vergleich zur alten konventionellen Desoxycholat-Form drastisch; First-Line-Mittel bei Mukormykose.'
    },
    mechanismOfAction: {
      hu: 'Közvetlenül és erősen kötődik a gomba sejtmembránjában lévő ergoszterolhoz. Transzmembrán pórusokat (ioncsatornákat) hoz létre, amin keresztül az alapvető intracelluláris ionok (K+, Mg2+) kiáramlanak, ami gyors sejthalálhoz vezet.',
      en: 'Binds directly and strongly to ergosterol in the fungal cell membrane, forming transmembrane pores (ion channels) that cause leakage of essential intracellular ions (K+, Mg2+), leading to rapid cell death.',
      de: 'Bindet direkt und stark an Ergosterol in der Pilzzellmembran. Bildet Transmembranporen (Ionenkanäle), durch die essenzielle intrazelluläre Ionen (K+, Mg2+) austreten, was zum raschen Zelltod führt.'
    },
    dosage: {
      adult: {
        hu: '3-5 mg/ttkg naponta egyszer i.v. infúzióban (1-2 óra alatt beadva). Mucormycosis vagy központi idegrendszeri fertőzések esetén akár napi 5-10 mg/ttkg is szükséges lehet.',
        en: '3-5 mg/kg once daily i.v. infusion (administered over 1-2 hours). Up to 5-10 mg/kg daily may be required for mucormycosis or CNS infections.',
        de: '3-5 mg/kg einmal täglich als i.v. Infusion (über 1-2 Stunden verabreicht). Bei Mukormykose oder ZNS-Infektionen können bis zu 5-10 mg/kg täglich erforderlich sein.'
      },
      pediatric: {
        hu: '1 hónapos kortól 18 éves korig: 3-5 mg/ttkg naponta egyszer i.v. infúzióban. Súlyos szisztémás fertőzésekben a tolerálhatóság függvényében emelhető.',
        en: 'Ages 1 month to 18 years: 3-5 mg/kg once daily i.v. infusion. In severe systemic infections, can be escalated based on tolerability.',
        de: 'Alter 1 Monat bis 18 Jahre: 3-5 mg/kg einmal täglich als i.v. Infusion. Bei schweren systemischen Infektionen je nach Verträglichkeit steigerbar.'
      },
      renal: {
        hu: 'Nem igényel rutinszerű adagcsökkentést veseelégtelenségben, de szoros vesefunkció-monitorozás (GFR, szérum kreatinin) kötelező. Kreatinin-duplázódás esetén átmeneti leállítás v. dóziscsökkentés mérlegelendő. Az infúzió előtt és után bőséges só-hidrálás javasolt.',
        en: 'No routine dose reduction required in renal impairment, but close monitoring of renal function (GFR, creatinine) is mandatory. If creatinine doubles, consider temporary suspension or dose reduction. Copious saline hydration before and after infusion is strongly advised.',
        de: 'Keine routinemäßige Dosisreduktion bei Niereninsuffizienz erforderlich, aber eine engmaschige Überwachung der Nierenfunktion (GFR, Kreatinin) ist zwingend. Bei Verdoppelung des Kreatinins ist eine Pause oder Dosisreduktion zu erwägen. Vor und nach der Infusion wird eine reichliche Kochsalz-Hydratation empfohlen.'
      },
      hepatic: {
        hu: 'Nem igényel adagmódosítást, de hepatotoxicitás esetén a klinikai/laboratóriumi paramétereket szorosan követni kell.',
        en: 'No dose adjustment required, but clinical and laboratory parameters must be closely monitored in case of hepatotoxicity.',
        de: 'Keine Dosisanpassung erforderlich, aber bei Hepatotoxizität müssen klinische und laborchemische Parameter engmaschig überwacht werden.'
      }
    },
    indications: {
      hu: [
        'Súlyos, életveszélyes szisztémás gombás fertőzések (disszeminált candidiasis, invazív aspergillosis, cryptococcus meningitis)',
        'Mucormycosis és más zygomycosisok kezelése (elsővonalbeli szer, gyakran műtéti debridementtel kombinálva)',
        'Empirikus terápia súlyos neutropéniás lázban, ha bakteriális fertőzés nem igazolódik',
        'Visceralis leishmaniasis (parazita fertőzés) és súlyos endémiás mycosisok',
        'Naegleria fowleri-kombinációban'
      ],
      en: [
        'Severe, life-threatening systemic fungal infections (disseminated candidiasis, invasive aspergillosis, cryptococcal meningitis)',
        'Treatment of mucormycosis and other zygomycoses (first-line agent, often combined with surgical debridement)',
        'Empirical therapy in severe febrile neutropenia when bacterial infection is ruled out',
        'Visceral leishmaniasis (protozoal infection) and severe endemic mycoses',
        'Naegleria fowleri-in combination'
      ],
      de: [
        'Schwere, lebensbedrohliche systemische Pilzinfektionen (disseminierte Candidose, invasive Aspergillose, Kryptokokken-Meningitis)',
        'Behandlung der Mukormykose und anderer Zygomykosen (First-Line, oft kombiniert mit chirurgischem Debridement)',
        'Empirische Therapie bei schwerem febrilem neutropenischem Fieber nach Ausschluss bakterieller Infektionen',
        'Viszeralleishmaniose (Protozoeninfektion) und schwere endemische Mykosen',
        'Naegleria fowleri'
      ]
    },
    sideEffects: {
      hu: [
        'Infúzióval kapcsolatos akut szisztémás reakciók (láz, hidegrázás, rigor, hányinger, hányás, hypotensio, fejfájás - szinte minden betegnél jelentkezik az első napokban, premedikáció javasolt!)',
        'Nephrotoxicitás (vese-arteriolák vazokonstrukciója és közvetlen tubuláris sejtpusztulás, kreatinin-emelkedés, ami a kumulatív dózissal arányos)',
        'Kifejezett elektrolit-vesztés (hipokalémia, hipomagnezémia - pótlást igényel)',
        'Anaemia (a vese károsodása miatt csökken az erythropoetin termelés)'
      ],
      en: [
        'Infusion-related acute systemic reactions (fever, chills, rigors, nausea, vomiting, hypotension, headache - occurs in almost all patients in the first days; premedication recommended!)',
        'Nephrotoxicity (renal arteriole vasoconstriction and direct tubular cell injury, rising creatinine; proportional to cumulative dose)',
        'Severe electrolyte wasting (hypokalemia, hypomagnesemia - requires aggressive supplementation)',
        'Anemia (decreased erythropoietin production secondary to renal tubular damage)'
      ],
      de: [
        'Infusionsbedingte akute systemische Reaktionen (Fieber, Schüttelfrost, Rigor, Übelkeit, Erbrechen, Hypotonie, Kopfschmerzen - tritt bei fast allen Patienten in den ersten Tagen auf; Prämedikation empfohlen!)',
        'Nephrotoxizität (Vasokonstriktion der Nierenarteriolen und direkte tubuläre Zellschädigung, Kreatininanstieg; proportional zur kumulativen Dosis)',
        'Schwerer Elektrolytverlust (Hypokaliämie, Hypomagnesiämie - erfordert aggressive Substitution)',
        'Anämie (verminderte Erythropoetin-Produktion infolge von Nierentubulusschäden)'
      ]
    },
    practicalTips: {
      hu: [
        'Az infúzióval kapcsolatos szisztémás reakciók megelőzésére kötelező a premedikáció: Paracetamol p.o./i.v. + Antihisztamin i.v. + hidrokortizon i.v. szükség szerint.',
        'A nephrotoxicitás kockázatának jelentős csökkentésére az infúzió előtt és után 500-1000 ml fiziológiás sóoldat (0.9% NaCl) adandó infúzióban ("sóterhelés").',
        'SOHA ne oldjuk fel vagy hígítsuk fiziológiás sóoldattal közvetlenül az infúziós üvegben, mert a hatóanyag azonnal kicsapódik! A por feloldása és hígítása kizárólag 5%-os glucose (szőlőcukor) oldattal történhet. (A beteg vénájának előtte/utána való hidrálása azonban sóoldattal történjen!)'
      ],
      en: [
        'Premedication is highly recommended to prevent infusion-related reactions: Paracetamol + Antihistamine + i.v. Hydrocortisone if necessary.',
        'To significantly reduce nephrotoxicity risk, administer 500-1000 mL of normal saline (0.9% NaCl) as a "saline load" immediately before and after the infusion.',
        'NEVER dissolve or dilute with saline in the infusion bottle as it precipitates immediately! Reconstitution and dilution must only be done using 5% Dextrose (glucose) solution. (However, the patient\'s hydration flush before/after should use normal saline!)'
      ],
      de: [
        'Zur Vorbeugung infusionsbedingter Reaktionen ist eine Prämedikation dringend empfohlen: Paracetamol + Antihistaminikum + i.v. Hydrocortison falls nötig.',
        'Zur deutlichen Reduzierung der Nephrotoxizität vor und nach der Infusion 500-1000 ml normale Kochsalzlösung (0,9 % NaCl) als "Kochsalzbelastung" verabreichen.',
        'In der Infusionsflasche NIEMALS mit Kochsalzlösung auflösen oder verdünnen, da der Wirkstoff sofort ausfällt! Auflösung und Verdünnung dürfen nur mit 5%iger Glucose-Lösung erfolgen. (Die Spülung/Hydratation des Patienten vor und nachher sollte jedoch mit Kochsalzlösung erfolgen!)'
      ]
    }
  },
  {
    id: 'itraconazole',
    name: 'Itraconazol',
    abbreviation: 'ITC',
    brandNames: 'Sporanox, Orungal',
    group: {
      hu: 'Azolok (Első generációs lipofil triazol)',
      en: 'Azoles (First-generation lipophilic triazole)',
      de: 'Azole (Lipophiles Triazol der ersten Generation)'
    },
    halfLife: {
      hu: 'kb. 20–30 óra (egyszeri dózis után), de ismételt adagolásnál 30–40 órára nő (akkumuláció).',
      en: 'approx. 20–30 hours (single dose), increases to 30–40 hours upon repeated dosing (accumulation).',
      de: 'ca. 20–30 Stunden (Einzeldosis), steigt bei wiederholter Gabe auf 30–40 Stunden (Akkumulation).'
    },
    effectType: {
      hu: 'Fungisztatikus (Candida és Aspergillus fajok ellen)',
      en: 'Fungistatic (against Candida and Aspergillus species)',
      de: 'Fungistatisch (gegen Candida- und Aspergillus-Spezies)'
    },
    pae: {
      hu: 'Kifejezett és tartós a szöveti akkumuláció miatt.',
      en: 'Pronounced and prolonged due to high tissue accumulation.',
      de: 'Ausgeprägt und langanhaltend aufgrund hoher Gewebeanreicherung.'
    },
    spectrum: {
      hu: 'Dermatophyták (Trichophyton, Microsporum, Epidermophyton), Histoplasma, Blastomyces, Coccidioides, Aspergillus spp., Candida spp. (nem első vonal C. glabrata/krusei ellen).',
      en: 'Dermatophytes (Trichophyton, Microsporum, Epidermophyton), Histoplasma, Blastomyces, Coccidioides, Aspergillus spp., Candida spp. (not first-line for C. glabrata/krusei).',
      de: 'Dermatophyten, Histoplasma, Blastomyces, Coccidioides, Aspergillus spp., Candida spp. (nicht First-Line bei C. glabrata/krusei).'
    },
    specialFeature: {
      hu: 'Extrém lipofil, szöveti koncentrációja a bőrben és körömágyban sokszorosa a plazmaszintnek. Negatív inotrop hatása miatt szívelégtelenségben ELLENJAVALLT!',
      en: 'Extremely lipophilic; tissue concentrations in skin and nails far exceed plasma levels. CONTRAINDICATED in heart failure due to negative inotropic effects!',
      de: 'Extrem lipophil; Gewebekonzentrationen in Haut und Nägeln um ein Vielfaches höher als im Plasma. KONTRAINDIZIERT bei Herzinsuffizienz wegen negativer Inotropie!'
    },
    mechanismOfAction: {
      hu: 'Gátolja a gomba lanoszterol 14-alfa-demetiláz enzimét (CYP450), blokkolva az ergoszterol szintézisét és károsítva a sejtmembránt.',
      en: 'Inhibits fungal lanosterol 14-alpha-demethylase (CYP450), disrupting ergosterol synthesis and cell membrane integrity.',
      de: 'Hemmt die pilzliche Lanosterol-14-alpha-Demethylase (CYP450), blockiert die Ergosterolsynthese und schädigt die Zellmembran.'
    },
    dosage: {
      adult: {
        hu: 'Kapszula: 200–400 mg naponta p.o. (1-2 részletben, kiadós étkezéssel). Belsőleges oldat: 200 mg/nap éhgyomorra.',
        en: 'Capsules: 200–400 mg daily p.o. (in 1–2 doses with a full meal). Oral solution: 200 mg daily on an empty stomach.',
        de: 'Kapseln: 200–400 mg täglich p.o. (mit einer vollen Mahlzeit). Orale Lösung: 200 mg täglich nüchtern.'
      },
      pediatric: {
        hu: '5 mg/ttkg/nap p.o. (csak határozott javallat esetén, korlátozott adatok).',
        en: '5 mg/kg/day p.o. (limited pediatric safety data, use only if strongly indicated).',
        de: '5 mg/kg/Tag p.o. (begrenzte Daten, nur bei strenger Indikation).'
      },
      renal: {
        hu: 'Orális formáknál nem igényel adagmódosítást veseelégtelenségben. (Az i.v. hordozóanyag ciklodextrin felhalmozódhat gFR < 50 ml/perc esetén).',
        en: 'No dose adjustment needed for oral formulations in renal impairment. (Avoid IV formulation if gFR < 50 mL/min due to cyclodextrin).',
        de: 'Keine Dosisanpassung für orale Formen bei Niereninsuffizienz.'
      },
      hepatic: {
        hu: 'Májfunkciós zavarok esetén szoros monitorozás szükséges; súlyos májkárosodásban az adag csökkentése mérlegelendő.',
        en: 'Monitor liver enzymes closely; dose reduction should be considered in severe hepatic impairment.',
        de: 'Engmaschige Überwachung der Leberwerte; Dosisreduktion bei schwerer Leberinsuffizienz zu erwägen.'
      }
    },
    indications: {
      hu: [
        'Onychomycosis és dermatophytosis (köröm- és bőrgombásodás)',
        'Endémiás mycosisok (Histoplasmosis, Blastomycosis, Coccidioidomycosis)',
        'Oropharyngealis / oesophagealis candidiasis (főleg belsőleges oldat)',
        'Aspergillosis alternatív kezelése (ha Voriconazol nem adható)'
      ],
      en: [
        'Onychomycosis and dermatophytosis (nail and skin fungal infections)',
        'Endemic mycoses (Histoplasmosis, Blastomycosis, Coccidioidomycosis)',
        'Oropharyngeal / esophageal candidiasis (especially oral solution)',
        'Alternative treatment for Aspergillosis'
      ],
      de: [
        'Onychomykose und Dermatophytose',
        'Endemische Mykosen (Histoplasmose, Blastomykose, Coccidioidomykose)',
        'Oropharyngeale / ösophageale Candidose',
        'Alternative Behandlung der Aspergillose'
      ]
    },
    sideEffects: {
      hu: [
        'Gastrointestinalis panaszok (hányinger, hasi fájdalom, hasmenés)',
        'Hepatotoxicitás (transzamináz-emelkedés, ritkán súlyos májelégtelenség)',
        'Szívelégtelenség súlyosbodása (negatív inotrop hatás)',
        'Hypokalaemia, hypomagnesaemia, edema',
        'Sokfele kiterjedő gyógyszerinterakciók (erős CYP3A4 gátló!)'
      ],
      en: [
        'Gastrointestinal upset (nausea, abdominal pain, diarrhea)',
        'Hepatotoxicity (elevated transaminases, rarely acute liver failure)',
        'Exacerbation of heart failure (negative inotropic effect)',
        'Hypokalemia, hypomagnesemia, edema',
        'Extensive drug-drug interactions (strong CYP3A4 inhibitor!)'
      ],
      de: [
        'Gastrointestinale Beschwerden (Übelkeit, Bauchschmerzen)',
        'Hepatotoxizität (Transaminasenanstieg, selten Leberversagen)',
        'Verschlechterung einer Herzinsuffizienz (negative Inotropie)',
        'Hypokaliämie, Ödeme',
        'Zahlreiche Wechselwirkungen (starker CYP3A4-Hemmer!)'
      ]
    },
    practicalTips: {
      hu: [
        'A KAPSZULÁT KIADÓS, ZSÍROS ÉTKEZÉSSEL (vagy savas itallal) kell bevenni, míg az ORÁLIS OLDATOT ÉHGYOMORRA kell bevenni a megfelelő felszívódáshoz!',
        'Pangásos szívelégtelenségben (NYHA II-IV) vagy balkamra-diszfunkcióban adása ELLENJAVALLT a negatív inotrop hatás miatt!',
        'Nagyon erős CYP3A4 gátló és P-glikoprotein gátló – ellenőrizzünk minden egyidejű gyógyszert!'
      ],
      en: [
        'Take CAPSULES WITH A FULL MEAL for optimal absorption, but take ORAL SOLUTION ON AN EMPTY STOMACH!',
        'CONTRAINDICATED in patients with congestive heart failure (NYHA II-IV) due to negative inotropic effects!',
        'Potent CYP3A4 and P-glycoprotein inhibitor – carefully verify all co-administered medications!'
      ],
      de: [
        'KAPSELN MIT MAHLZEIT einnehmen, ORALE LÖSUNG NÜCHTERN einnehmen!',
        'KONTRAINDIZIERT bei congestiver Herzinsuffizienz (NYHA II-IV)!',
        'Starker CYP3A4- und P-gp-Hemmer – Wechselwirkungen gründlich prüfen!'
      ]
    }
  },
  {
    id: 'isavuconazole',
    name: 'Isavuconazol',
    abbreviation: 'ISA',
    brandNames: 'Cresemba',
    group: {
      hu: 'Azolok (Legújabb másodgenerációs széles spektrumú triazol)',
      en: 'Azoles (Latest second-generation broad-spectrum triazole)',
      de: 'Azole (Neuestes Breitspektrum-Triazol der zweiten Generation)'
    },
    halfLife: {
      hu: 'Rendkívül hosszú, átlagosan 100–130 óra (napi 1x adagolást tesz lehetővé fenntartásban).',
      en: 'Extremely long, average 100–130 hours (supports once-daily maintenance dosing).',
      de: 'Extrem lang, durchschnittlich 100–130 Stunden (ermöglicht 1x tägliche Erhaltungsdosis).'
    },
    effectType: {
      hu: 'Fungicid (Aspergillus és Mucorales ellen); Fungisztatikus (Candida ellen)',
      en: 'Fungicidal (against Aspergillus and Mucorales); Fungistatic (against Candida)',
      de: 'Fungizid (gegen Aspergillus und Mucorales); Fungistatisch (gegen Candida)'
    },
    pae: {
      hu: 'Kifejezett és tartós Aspergillus és Mucorales gombafajok esetén.',
      en: 'Pronounced and prolonged against Aspergillus and Mucorales species.',
      de: 'Ausgeprägt und langanhaltend gegen Aspergillus und Mucorales.'
    },
    spectrum: {
      hu: 'Aspergillus species (A. fumigatus, A. flavus, A. niger, A. terreus), Mucorales (Rhizopus, Mucor, Lichtheimia), Candida spp., Cryptococcus neoformans.',
      en: 'Aspergillus species (A. fumigatus, A. flavus, A. niger, A. terreus), Mucorales (Rhizopus, Mucor, Lichtheimia), Candida spp., Cryptococcus neoformans.',
      de: 'Aspergillus-Spezies (inkl. A. terreus), Mucorales (Rhizopus, Mucor, Lichtheimia), Candida spp., Cryptococcus neoformans.'
    },
    specialFeature: {
      hu: 'Az EGYETLEN orális és i.v. triazol, amely mind az invazív Aspergillosis, mind a Mucormycosis kezelésére törzskönyvezett! Nem okoz QTc-megnyúlást (sőt QTc-rövidülést vált ki). Ciklodextrin-mentes i.v. kiszerelés.',
      en: 'The ONLY triazole approved for BOTH invasive Aspergillosis and Mucormycosis! Does NOT cause QTc prolongation (causes QTc shortening). Cyclodextrin-free IV formulation.',
      de: 'Das EINZIGE Triazol für invasive Aspergillose UND Mukormykose! Verursacht keine QTc-Verlängerung (sondern QTc-Verkürzung). Cyclodextrin-frei bei IV-Gabe.'
    },
    mechanismOfAction: {
      hu: 'Prodrug (isavuconazonium sulfate), amely plazma észterázok hatására aktív isavuconazollá alakul. Gátolja a 14-alfa-lanoszterol-demetilázt, felborítva a gomba sejtmembrán felépítését.',
      en: 'Water-soluble prodrug (isavuconazonium sulfate) rapidly cleaved by plasma esterases to active isavuconazole. Inhibits 14-alpha-lanosterol demethylase.',
      de: 'Wasserlösliches Prodrug (Isavuconazoniumsulfat), wird durch Esterasen rasch zum aktiven Isavuconazol gespalten. Hemmt die 14-alpha-Lanosterol-Demethylase.'
    },
    dosage: {
      adult: {
        hu: 'Telítő dózis: 200 mg isavuconazole (372 mg prodrug) 8 óránként i.v. vagy p.o. az első 48 órában (6 adag). Fenntartó: 200 mg naponta 1x i.v. vagy p.o.',
        en: 'Loading dose: 200 mg isavuconazole (372 mg prodrug) q8h i.v. or p.o. for first 48 hours (6 doses). Maintenance: 200 mg once daily i.v. or p.o.',
        de: 'Sättigungsdosis: 200 mg Isavuconazol alle 8 Std. i.v. oder p.o. in den ersten 48 Std. (6 Dosen). Erhaltung: 200 mg 1x täglich i.v. oder p.o.'
      },
      pediatric: {
        hu: '1 éves kortól engedélyezett (testsúlyalapú adagolás: <16 kg: 10 mg/kg q8h loading, utána 10 mg/kg q.d.; ≥16 kg felnőtt dózisséma).',
        en: 'Approved from 1 year of age (weight-based: <16 kg: 10 mg/kg q8h loading, then 10 mg/kg q.d.; ≥16 kg adult dosing).',
        de: 'Ab 1 Jahr zugelassen (gewichtsadaptiert: <16 kg: 10 mg/kg alle 8 Std., dann 10 mg/kg 1x täglich).'
      },
      renal: {
        hu: 'Semmilyen fokú veseelégtelenségben nem igényel adagmódosítást (az i.v. formában sincs ciklodextrin!).',
        en: 'No dose adjustment needed in any degree of renal impairment (IV formulation is cyclodextrin-free!).',
        de: 'Keine Dosisanpassung bei Niereninsuffizienz (keine Cyclodextrin-Anreicherung bei IV-Gabe!).'
      },
      hepatic: {
        hu: 'Enyhe és középsúlyos májkárosodásban (Child-Pugh A, B) nem szükséges adagmódosítás.',
        en: 'No dose adjustment required in mild-to-moderate hepatic impairment (Child-Pugh A/B).',
        de: 'Keine Dosisanpassung bei Child-Pugh A/B.'
      }
    },
    indications: {
      hu: [
        'Invazív aspergillosis kezelése felnőttekben és gyermekekben',
        'Mucormycosis kezelése olyan betegeknél, akiknél az amphotericin B nem alkalmazható',
        'Gomba-profilaxis nagy kockázatú hematológiai betegeknél'
      ],
      en: [
        'Treatment of invasive aspergillosis in adults and pediatrics',
        'Treatment of mucormycosis when amphotericin B is inappropriate',
        'Fungal prophylaxis in high-risk hematologic patients'
      ],
      de: [
        'Behandlung der invasiven Aspergillose bei Erwachsenen und Kindern',
        'Behandlung der Mukormykose, wenn Amphotericin B ungeeignet ist',
        'Pilzprophylaxe bei hämatologischen Risikopatienten'
      ]
    },
    sideEffects: {
      hu: [
        'QTc-intervallum RÖVIDÜLÉS (egyedülálló az azolok között!)',
        'Gastrointestinalis panaszok (hányinger, hányás, hasmenés)',
        'Enyhe májenzim-emelkedés (jobban tolerálható, mint a Voriconazol)',
        'Hypokalaemia, perifériás ödéma, fejfájás'
      ],
      en: [
        'QTc interval SHORTENING (unique among azoles!)',
        'Gastrointestinal complaints (nausea, vomiting, diarrhea)',
        'Mild liver enzyme elevation (better tolerated than Voriconazole)',
        'Hypokalemia, peripheral edema, headache'
      ],
      de: [
        'QTc-Intervall-VERKÜRZUNG (einzigartig unter den Azolen!)',
        'Gastrointestinale Beschwerden (Übelkeit, Erbrechen)',
        'Leichter Transaminasenanstieg (besser verträglich als Voriconazol)',
        'Hypokaliämie, periphere Ödeme'
      ]
    },
    practicalTips: {
      hu: [
        'Kiváló alternatívája a Voriconazolnak invazív Aspergillosisban: kevesebb máj- és látástoxicitás, és nincs ciklodextrin az i.v. kiszerelésben!',
        'A többi azollal ellentétben nem megnyújtja, hanem RÖVIDÍTI a QTc szakaszt – familiáris rövid QT szindrómában ELLENJAVALLT!',
        'Közepes erősségű CYP3A4 gátló, kevesebb interakcióval bír, mint a Voriconazol vagy Posaconazol.'
      ],
      en: [
        'Excellent alternative to Voriconazole for invasive Aspergillosis: lower hepatic and visual toxicity, and no cyclodextrin in IV form!',
        'Unlike other azoles, it SHORTENS QTc – CONTRAINDICATED in familial short QT syndrome!',
        'Moderate CYP3A4 inhibitor with fewer drug interaction liabilities than Voriconazole.'
      ],
      de: [
        'Hervorragende Alternative zu Voriconazol bei Aspergillose: weniger Leber- und Sehtoxizität, kein Cyclodextrin!',
        'VERKÜRZT das QTc-Intervall – KONTRAINDIZIERT bei familiärem kurzem QT-Syndrom!',
        'Mäßiger CYP3A4-Hemmer mit weniger Wechselwirkungen als Voriconazol.'
      ]
    }
  },
  {
    id: 'posaconazole',
    name: 'Posaconazol',
    abbreviation: 'POS',
    brandNames: 'Noxafil',
    group: {
      hu: 'Azolok (Második generációs széles spektrumú triazol)',
      en: 'Azoles (Second-generation extended-spectrum triazole)',
      de: 'Azole (Breitspektrum-Triazol der zweiten Generation)'
    },
    halfLife: {
      hu: 'Hosszú, átlagosan 25–35 óra (tartomány: 20–66 óra); a gyomornedv-ellenálló tabletta és az i.v. forma napi 1× adagolást tesz lehetővé.',
      en: 'Long, average 25–35 hours (range: 20–66 hours); supports once-daily dosing for delayed-release tablets and IV solution.',
      de: 'Lang, durchschnittlich 25–35 Stunden (Bereich: 20–66 Stunden); ermöglicht 1× tägliche Gabe bei magensaftresistenten Tabletten und i.v.-Lösung.'
    },
    effectType: {
      hu: 'Fungicid (Aspergillus fajok és részben Mucorales ellen); Fungisztatikus (Candida ellen)',
      en: 'Fungicidal (against Aspergillus species and variably Mucorales); Fungistatic (against Candida)',
      de: 'Fungizid (gegen Aspergillus-Spezies und variabel gegen Mucorales); Fungistatisch (gegen Candida)'
    },
    pae: {
      hu: 'Kifejezett és tartós mind Aspergillus, mind Candida fajok esetén.',
      en: 'Pronounced and prolonged against both Aspergillus and Candida species.',
      de: 'Ausgeprägt und langanhaltend sowohl gegen Aspergillus- als auch gegen Candida-Spezies.'
    },
    spectrum: {
      hu: 'Aspergillus fajok (A. fumigatus, A. flavus, A. niger, A. terreus), Mucorales (Rhizopus, Mucor, Lichtheimia), Candida fajok (beleértve a Fluconazol-rezisztens C. krusei és sok C. glabrata törzset), Cryptococcus neoformans, endémiás dimorf gombák (Histoplasma, Coccidioides, Blastomyces). (Fusarium és Scedosporium ellen korlátozott/változó aktivitás).',
      en: 'Aspergillus species (A. fumigatus, A. flavus, A. niger, A. terreus), Mucorales (Rhizopus, Mucor, Lichtheimia), Candida species (including Fluconazole-resistant C. krusei and many C. glabrata strains), Cryptococcus neoformans, endemic dimorphic fungi (Histoplasma, Coccidioides, Blastomyces). (Limited/variable activity against Fusarium and Scedosporium).',
      de: 'Aspergillus-Spezies (A. fumigatus, A. flavus, A. niger, A. terreus), Mucorales (Rhizopus, Mucor, Lichtheimia), Candida-Spezies (inkl. Fluconazol-resistenter C. krusei und vieler C. glabrata-Stämme), Cryptococcus neoformans, endemische dimorphe Pilze (Histoplasma, Coccidioides, Blastomyces). (Begrenzte/variable Aktivität gegen Fusarium und Scedosporium).'
    },
    specialFeature: {
      hu: 'A nagy kockázatú hematológiai betegek (AML/MDS, súlyos GVHD) invazív penészgomba-profilaxisának arany standard szere; Mucorales ellen is hatásos. A gyomornedv-ellenálló tabletta és a belsőleges szuszpenzió NEM helyettesíthető egymással mg-ra!',
      en: 'Gold standard for invasive mold prophylaxis in high-risk hematologic patients (AML/MDS, severe GVHD); active against Mucorales. Delayed-release tablets and oral suspension are NOT mg-for-mg interchangeable!',
      de: 'Goldstandard für die invasive Schimmelpilz-Prophylaxe bei hämatologischen Hochrisikopatienten (AML/MDS, schwere GVHD); wirksam gegen Mucorales. Magensaftresistente Tabletten und orale Suspension sind NICHT mg-für-mg austauschbar!'
    },
    mechanismOfAction: {
      hu: 'Szelektíven gátolja a gomba lanoszterol 14-alfa-demetiláz (CYP51) enzimét, blokkolva az ergoszterol bioszintézisét. A toxikus szterol-prekurzorok felhalmozódása és az ergoszterol hiánya károsítja a sejtmembrán integritását és gátolja a gombaszaporodást.',
      en: 'Selectively inhibits fungal lanosterol 14-alpha-demethylase (CYP51), blocking ergosterol biosynthesis. Accumulation of toxic sterol precursors and ergosterol depletion disrupt cell membrane integrity and inhibit fungal growth.',
      de: 'Hemmt selektiv die pilzliche Lanosterol-14-alpha-Demethylase (CYP51) und blockiert die Ergosterolbiosynthese. Die Akkumulation toxischer Sterolvorläufer und der Ergosterolmangel schädigen die Zellmembranintegrität und hemmen das Pilzwachstum.'
    },
    dosage: {
      adult: {
        hu: 'Gyomornedv-ellenálló (DR) tabletta / i.v. oldat (preferált): 1. nap telítő dózis 2× 300 mg, majd napi 1× 300 mg (i.v. adás ~90 perc alatt centrális vénába). Belsőleges szuszpenzió (csak ha a tabletta nem adható): profilaxis 3× 200 mg/nap; terápiás/mentőkezelés 2× 400 mg/nap kiadós, zsíros étkezéssel (vagy 4× 200 mg, ha nem tud enni). Oropharyngealis candidiasis (szuszpenzió): 1. nap 2× 100 mg, majd 13 napig 1× 100 mg.',
        en: 'Delayed-release (DR) tablets / IV solution (preferred): Day 1 loading dose 300 mg q12h, then 300 mg once daily (IV infused over ~90 min via central line). Oral suspension (only if tablets unavailable): prophylaxis 200 mg TID; refractory treatment 400 mg BID with a full/high-fat meal (or 200 mg QID if unable to eat). Oropharyngeal candidiasis (suspension): Day 1 100 mg BID, then 100 mg daily for 13 days.',
        de: 'Magensaftresistente (DR) Tabletten / i.v.-Lösung (bevorzugt): 1. Tag Sättigungsdosis 2× 300 mg, danach 1× 300 mg täglich (i.v. über ~90 Min. zentralvenös). Orale Suspension (nur falls Tabletten nicht möglich): Prophylaxe 3× 200 mg/Tag; Salvage-Therapie 2× 400 mg/Tag zu einer fettreichen Mahlzeit (oder 4× 200 mg bei fehlender Nahrungsaufnahme). Oropharyngeale Candidose (Suspension): Tag 1 2× 100 mg, dann 13 Tage 1× 100 mg.'
      },
      pediatric: {
        hu: '2 éves kortól törzskönyvezett (≥40 kg: felnőtt dózis, 2× 300 mg az 1. napon, majd 1× 300 mg/nap; <40 kg: testsúlyalapú i.v. vagy retardált szuszpenziós/tablettás adagolás az alkalmazási előírás szerint, max. 300 mg/dózis). 2 éves kor alatt korlátozott klinikai adat.',
        en: 'Approved from 2 years of age (≥40 kg: adult dosing, 300 mg BID on Day 1, then 300 mg once daily; <40 kg: weight-based dosing via IV or delayed-release oral suspension/tablets per SmPC, max 300 mg/dose). Limited data under 2 years.',
        de: 'Ab 2 Jahren zugelassen (≥40 kg: Erwachsenendosierung, 2× 300 mg an Tag 1, dann 1× 300 mg täglich; <40 kg: gewichtsadaptierte Gabe i.v. oder als retardierte Suspension/Tablette gemäß Fachinformation, max. 300 mg/Dosis). Begrenzte Daten unter 2 Jahren.'
      },
      renal: {
        hu: 'Orális készítmények (tabletta, szuszpenzió): semmilyen fokú veseelégtelenségben nem igényel adagmódosítást (súlyos esetben szorosabb monitorozás). Az i.v. forma SBECD (ciklodextrin) hordozóanyagot tartalmaz: GFR < 50 ml/perc esetén az i.v. adás kerülendő, orális DR tabletta preferált!',
        en: 'Oral formulations (DR tablets, suspension): No dose adjustment required in any degree of renal impairment (monitor closely in severe impairment). The IV formulation contains SBECD (cyclodextrin): avoid IV if CrCl/GFR < 50 mL/min and switch to oral DR tablets whenever possible!',
        de: 'Orale Darreichungsformen (DR-Tabletten, Suspension): Keine Dosisanpassung bei Niereninsuffizienz jeglichen Grades erforderlich. Die i.v.-Form enthält SBECD (Cyclodextrin): bei GFR < 50 ml/min vermeiden und nach Möglichkeit auf orale DR-Tabletten umstellen!'
      },
      hepatic: {
        hu: 'Enyhe, középsúlyos és súlyos májkárosodásban (Child-Pugh A, B, C) sem igényel rutinszerű dózismódosítást, de az expozíció mérsékelten emelkedhet, ezért a májenzimek és a bilirubin szoros követése ajánlott.',
        en: 'No routine dose adjustment required in mild, moderate, or severe hepatic impairment (Child-Pugh A, B, C), though exposure may be slightly increased; close monitoring of liver enzymes and bilirubin is recommended.',
        de: 'Keine routinemäßige Dosisanpassung bei leichter, mäßiger oder schwerer Leberfunktionsstörung (Child-Pugh A, B, C) erforderlich; aufgrund leicht erhöhter Exposition wird eine engmaschige Kontrolle der Leberenzyme und des Bilirubins empfohlen.'
      }
    },
    indications: {
      hu: [
        'Invazív gombás fertőzések profilaxisa nagy kockázatú hematológiai betegekben (AML/MDS indukciós kemoterápia, allogén HSCT súlyos GVHD esetén)',
        'Invazív aspergillosis elsővonalbeli vagy mentőöv-kezelése (salvage therapy) egyéb szerek intoleranciája/hatástalansága esetén',
        'Mucormycosis (zygomycosis) mentő- és fenntartó (step-down) kezelése, illetve alternatíva L-AmB intolerancia esetén',
        'Refrakter fusariosis, chromoblastomycosis, mycetoma és coccidioidomycosis kezelése',
        'Oropharyngealis candidiasis (különösen Fluconazol- vagy Itraconazol-refrakter esetekben)'
      ],
      en: [
        'Prophylaxis of invasive fungal infections in high-risk hematologic patients (AML/MDS remission-induction chemotherapy, allogeneic HSCT with severe GVHD)',
        'First-line or salvage treatment of invasive aspergillosis in patients refractory to or intolerant of other agents',
        'Salvage and step-down treatment of mucormycosis (zygomycosis), or alternative when L-AmB is unsuitable',
        'Treatment of refractory fusariosis, chromoblastomycosis, mycetoma, and coccidioidomycosis',
        'Oropharyngeal candidiasis (particularly Fluconazole- or Itraconazole-refractory cases)'
      ],
      de: [
        'Prophylaxe invasiver Pilzinfektionen bei hämatologischen Hochrisikopatienten (AML/MDS-Induktionschemotherapie, allogene KMT mit schwerer GVHD)',
        'Erstlinien- oder Salvage-Therapie der invasiven Aspergillose bei Therapieresistenz oder Unverträglichkeit anderer Mittel',
        'Salvage- und Step-down-Therapie der Mukormykose (Zygomykose) bzw. Alternative bei L-AmB-Unverträglichkeit',
        'Therapie von refraktärer Fusariose, Chromoblastomykose, Myzetom und Kokzidioidomykose',
        'Oropharyngeale Candidose (insbesondere bei Fluconazol- oder Itraconazol-Refraktärität)'
      ]
    },
    sideEffects: {
      hu: [
        'Gastrointestinalis panaszok (hányinger, hányás, hasmenés, hasi fájdalom)',
        'Hepatotoxicitás (ALT, AST, bilirubin emelkedése; ritkán súlyos cholestasis vagy hepatitis)',
        'Elektrolitzavarok (hypokalaemia, hypomagnesaemia) és pszeudohiperaldoszteronizmus (magas vérnyomás + hypokalaemia + alacsony renin/aldoszteron)',
        'QTc-intervallum megnyúlása (ritmuszavar-veszély más QT-nyújtó szerekkel együtt)',
        'Fejfájás, láz, bőrkiütés, perifériás ödéma, infúziós helyi reakció (i.v. forma esetén)'
      ],
      en: [
        'Gastrointestinal disturbances (nausea, vomiting, diarrhea, abdominal pain)',
        'Hepatotoxicity (elevated ALT, AST, bilirubin; rarely severe cholestasis or hepatitis)',
        'Electrolyte imbalances (hypokalemia, hypomagnesemia) and pseudohyperaldosteronism (hypertension + hypokalemia + suppressed renin/aldosterone)',
        'QTc interval prolongation (arrhythmia risk with other QT-prolonging medications)',
        'Headache, fever, rash, peripheral edema, infusion-site reactions (IV formulation)'
      ],
      de: [
        'Gastrointestinale Beschwerden (Übelkeit, Erbrechen, Durchfall, Bauchschmerzen)',
        'Hepatotoxizität (Anstieg von ALT, AST, Bilirubin; selten schwere Cholestase oder Hepatitis)',
        'Elektrolytstörungen (Hypokaliämie, Hypomagnesiämie) und Pseudohyperaldosteronismus (Hypertonie + Hypokaliämie + erniedrigtes Renin/Aldosteron)',
        'QTc-Intervall-Verlängerung (Arrhythmierisiko mit anderen QT-verlängernden Medikamenten)',
        'Kopfschmerzen, Fieber, Hautausschlag, periphere Ödeme, Reaktionen an der Infusionsstelle (i.v.-Form)'
      ]
    },
    practicalTips: {
      hu: [
        'Gyógyszerforma figyelmeztetés: a gyomornedv-ellenálló (DR) tabletta és a belsőleges szuszpenzió NEM cserélhető ki mg-ra! A DR tabletta sokkal megbízhatóbb felszívódású, és PPI/étkezés alig befolyásolja. A szuszpenziót kötelező kiadós zsíros étkezéssel vagy savas itallal bevenni, PPI-k és hasmenés jelentősen rontják a felszívódását!',
        'Terápiás gyógyszerszint-monitorozás (TDM) erősen javasolt (steady-state elérése után, ~5–7. nap): célérték völgykoncentráció (Cmin) profilaxisban ≥ 0,7 mg/L, invazív gombafertőzés kezelésében ≥ 1,0–1,25 mg/L (felső határ általában < 3,75 mg/L).',
        'Erős CYP3A4 gátló! Jelentősen növeli a tacrolimus, ciklosporin, sirolimus, venetoclax és midazolam szintjét (a vincristin-nel együtt adva súlyos neurotoxicitás miatt ellenjavallt!). A rifampicin, carbamazepin és phenytoin drasztikusan csökkentik a posaconazol szintjét.',
        'Pszeudohiperaldoszteronizmus (PIPH): rendszeresen ellenőrizze a vérnyomást és a szérum káliumszintet! Újonnan fellépő hipertónia + hypokalaemia esetén gondoljon erre, mérjen TDM-et, és mérlegelje a dóziscsökkentést vagy más azolra (pl. isavuconazol) való váltást.'
      ],
      en: [
        'Formulation warning: delayed-release (DR) tablets and oral suspension are NOT mg-for-mg interchangeable! DR tablets offer far superior, predictable bioavailability minimally affected by PPIs or food. Oral suspension MUST be taken with a high-fat meal or acidic beverage and loses absorption with PPIs or diarrhea!',
        'Therapeutic Drug Monitoring (TDM) is strongly recommended (at steady state, ~day 5–7): target trough (Cmin) ≥ 0.7 mg/L for prophylaxis and ≥ 1.0–1.25 mg/L for treatment of invasive mold infections (general upper limit < 3.75 mg/L).',
        'Potent CYP3A4 inhibitor! Markedly increases levels of tacrolimus, cyclosporine, sirolimus, venetoclax, and midazolam (contraindicated with vincristine due to severe neurotoxicity!). Strong CYP3A4 inducers (rifampicin, carbamazepine, phenytoin) sharply reduce posaconazole levels.',
        'Pseudohyperaldosteronism (PIPH): monitor blood pressure and serum potassium regularly! New-onset hypertension + hypokalemia should trigger TDM testing and consideration of dose reduction or switching azoles (e.g., to isavuconazole).'
      ],
      de: [
        'Darreichungsform-Warnung: Magensaftresistente (DR) Tabletten und orale Suspension sind NICHT mg-für-mg austauschbar! DR-Tabletten haben eine deutlich zuverlässigere Bioverfügbarkeit und werden kaum durch PPI oder Nahrung beeinflusst. Die Suspension MUSS mit einer fettreichen Mahlzeit oder einem sauren Getränk eingenommen werden (PPI und Durchfall vermindern die Resorption stark!).',
        'Therapeutisches Drug Monitoring (TDM) dringend empfohlen (im Steady State, ca. Tag 5–7): Ziel-Talspiegel (Cmin) ≥ 0,7 mg/L bei Prophylaxe und ≥ 1,0–1,25 mg/L bei Therapie invasiver Schimmelpilzinfektionen (allgemeine Obergrenze < 3,75 mg/L).',
        'Starker CYP3A4-Inhibitor! Erhöht deutlich die Spiegel von Tacrolimus, Ciclosporin, Sirolimus, Venetoclax und Midazolam (mit Vincristin wegen schwerer Neurotoxizität kontraindiziert!). Starke CYP3A4-Induktoren (Rifampicin, Carbamazepin, Phenytoin) senken den Posaconazol-Spiegel stark.',
        'Pseudohyperaldosteronismus (PIPH): Blutdruck und Serumkalium regelmäßig überwachen! Bei neu aufgetretener Hypertonie + Hypokaliämie TDM bestimmen und eine Dosisreduktion oder einen Wechsel (z. B. auf Isavuconazol) erwägen.'
      ]
    }
  },
  {
    id: 'anidulafungin',
    name: 'Anidulafungin',
    abbreviation: 'ANI',
    brandNames: 'Ecalta, Eraxis',
    group: {
      hu: 'Echinokandinok (Félszintetikus lipopeptid származék)',
      en: 'Echinocandins (Semi-synthetic lipopeptide derivative)',
      de: 'Echinocandine (Semisynthetisches Lipopeptid-Derivat)'
    },
    halfLife: {
      hu: 'Eliminációs felezési idő: kb. 24–26 óra; terminális: ~40–50 óra (napi 1x i.v. adagolás).',
      en: 'Elimination half-life: approx. 24–26 hours; terminal: ~40–50 hours (once-daily i.v. dosing).',
      de: 'Eliminationshalbwertszeit: ca. 24–26 Stunden; terminal: ~40–50 Stunden (1x täglich i.v.).'
    },
    effectType: {
      hu: 'Fungicid (Candida fajok ellen); Fungisztatikus (Aspergillus ellen)',
      en: 'Fungicidal (against Candida species); Fungistatic (against Aspergillus)',
      de: 'Fungizid (gegen Candida-Spezies); Fungistatisch (gegen Aspergillus)'
    },
    pae: {
      hu: 'Kifejezett és hosszan tartó poszt-antifungális effektus Candida fajok ellen.',
      en: 'Pronounced and prolonged post-antifungal effect against Candida species.',
      de: 'Ausgeprägter und langanhaltender post-antimykotischer Effekt gegen Candida.'
    },
    spectrum: {
      hu: 'Candida fajok (C. albicans, C. glabrata, C. krusei, C. tropicalis, C. parapsilosis, C. auris), Aspergillus spp. (Cryptococcus, Mucorales ellen hatástalan!).',
      en: 'Candida species (C. albicans, C. glabrata, C. krusei, C. tropicalis, C. parapsilosis, C. auris), Aspergillus spp. (Inactive against Cryptococcus, Mucorales!).',
      de: 'Candida-Spezies (inkl. C. glabrata, C. krusei, C. auris), Aspergillus spp. (Unwirksam gegen Kryptokokken, Mucorales!).'
    },
    specialFeature: {
      hu: 'Spontán Kémiai Lebomlással bomlik le a szervezetben! Nem a máj metabolizálja, nem a vese üríti – ZÉRÓ máj- vagy vese-specifikus dózismódosítás!',
      en: 'Undergoes spontaneous chemical degradation at body temperature and pH! Zero hepatic or renal dose adjustments required!',
      de: 'Unterliegt dem spontanen chemischen Abbau bei Körpertemperatur und pH-Wert! KEINE Dosisanpassung bei Leber- oder Niereninsuffizienz nötig!'
    },
    mechanismOfAction: {
      hu: 'Szelektíven gátolja a gombák béta-(1,3)-D-glükán-szintetáz enzimét, leállítva a sejtfal építőelemének szintézisét, ami ozmotikus líziséhez vezet.',
      en: 'Selectively inhibits beta-(1,3)-D-glucan synthase, halting cell wall glucan synthesis and triggering osmotic cell lysis.',
      de: 'Hemmt selektiv die Beta-(1,3)-D-Glucan-Synthase, unterbricht den Zellwandaufbau und führt zur osmotischen Lyse.'
    },
    dosage: {
      adult: {
        hu: 'Candidemia / Invazív candidiasis: 1. nap 200 mg i.v. telítő dózis, majd naponta 1x 100 mg i.v. fenntartó adag.',
        en: 'Candidemia / Invasive candidiasis: Loading dose of 200 mg i.v. on day 1, followed by 100 mg i.v. once daily.',
        de: 'Candidämie / Invasive Candidose: Sättigungsdosis 200 mg i.v. am 1. Tag, danach 100 mg i.v. 1x täglich.'
      },
      pediatric: {
        hu: '1 hónapos kortól 18 éves korig: 1. nap 3.0 mg/ttkg i.v. telítő adag (max 200 mg), majd naponta 1.5 mg/ttkg i.v. (max 100 mg/nap).',
        en: 'Ages 1 month to 18 years: Loading dose of 3.0 mg/kg i.v. on day 1 (max 200 mg), then 1.5 mg/kg i.v. once daily (max 100 mg/day).',
        de: 'Alter 1 Monat bis 18 Jahre: Sättigung 3,0 mg/kg i.v. am 1. Tag (max 200 mg), danach 1,5 mg/kg i.v. 1x täglich (max 100 mg/Tag).'
      },
      renal: {
        hu: 'Semmilyen fokú veseelégtelenségben vagy dialízis esetén NEM igényel adagmódosítást.',
        en: 'NO dose adjustment required in any degree of renal impairment or dialysis.',
        de: 'KEINE Dosisanpassung bei Niereninsuffizienz jeglichen Grades oder Dialyse.'
      },
      hepatic: {
        hu: 'Májelégtelenségben (Child-Pugh A, B, C) sem igényel adagmódosítást (spontán lebomlás miatt).',
        en: 'NO dose adjustment needed in mild, moderate, or severe hepatic impairment.',
        de: 'KEINE Dosisanpassung bei Leberinsuffizienz (wegen spontanem Abbau!).'
      }
    },
    indications: {
      hu: [
        'Invazív candidiasis és candidemia kezelése nem-neutropéniás és neutropéniás betegekben',
        'Oesophagealis candidiasis súlyos esetei'
      ],
      en: [
        'Treatment of invasive candidiasis and candidemia in non-neutropenic and neutropenic patients',
        'Severe esophageal candidiasis'
      ],
      de: [
        'Behandlung der invasiven Candidose und Candidämie bei erwachsenen und pädiatrischen Patienten',
        'Schwere ösophageale Candidose'
      ]
    },
    sideEffects: {
      hu: [
        'Hisztamin-felszabadulás miatti infúziós reakciók (kipirulás, dyspnoe, hypotensio – gyors infúzió esetén)',
        'Hasmenés, hányinger',
        'Enyhe, átmeneti hypokalaemia, hypomagnesaemia',
        'Phlebitis az infúzió beadási helyén'
      ],
      en: [
        'Infusion reactions via histamine release (flushing, dyspnea, hypotension – if infused too rapidly)',
        'Diarrhea, nausea',
        'Mild transient hypokalemia, hypomagnesemia',
        'Phlebitis at infusion site'
      ],
      de: [
        'Infusionsreaktionen durch Histaminfreisetzung (Flushing, Hypotonie bei zu rascher Infusion)',
        'Durchfall, Übelkeit',
        'Leichte Hypokaliämie',
        'Phlebitis an der Infusionsstelle'
      ]
    },
    practicalTips: {
      hu: [
        'A legbiztonságosabb echinokandin súlyos máj- és vesebetegekben, mivel spontán bomlással ürül ki a szervezetből – se CYP450 interakciója, se szervszpecifikus akkumulációja nincs!',
        'Az infúzió beadási sebessége ne haladja meg az 1.1 mg/perc értéket a hisztaminoid reakciók elkerülésére (a 100 mg-os adagot legalább 90 perc alatt kell beadni).',
        'Ciklodextrint vagy cukor-hordozót nem tartalmaz.'
      ],
      en: [
        'Safest echinocandin in severe hepatic or renal failure owing to its unique spontaneous degradation route – zero CYP450 interactions!',
        'Infusion rate must not exceed 1.1 mg/min to avoid histamine-like infusion reactions (infuse 100 mg over at least 90 minutes).',
        'Contains no cyclodextrin or sugar carriers.'
      ],
      de: [
        'Sicherstes Echinocandin bei schwerer Leber- oder Niereninsuffizienz wegen spontanem Abbau – keine CYP450-Wechselwirkungen!',
        'Infusionsgeschwindigkeit maximal 1,1 mg/Min (100 mg über mindestens 90 Min. infundieren).',
        'Enthält kein Cyclodextrin.'
      ]
    }
  },
  {
    id: 'micafungin',
    name: 'Micafungin',
    abbreviation: 'MCF',
    brandNames: 'Mycamine',
    group: {
      hu: 'Echinokandinok (Félszintetikus lipopeptid származék)',
      en: 'Echinocandins (Semi-synthetic lipopeptide derivative)',
      de: 'Echinocandine (Semisynthetisches Lipopeptid-Derivat)'
    },
    halfLife: {
      hu: 'kb. 14–17 óra (stabil lineáris kinetika, napi 1x i.v. adagolást tesz lehetővé).',
      en: 'approx. 14–17 hours (stable linear kinetics, supports once-daily i.v. dosing).',
      de: 'ca. 14–17 Stunden (stabile lineare Kinetik, 1x täglich i.v.).'
    },
    effectType: {
      hu: 'Fungicid (Candida fajok ellen); Fungisztatikus (Aspergillus ellen)',
      en: 'Fungicidal (against Candida species); Fungistatic (against Aspergillus)',
      de: 'Fungizid (gegen Candida-Spezies); Fungistatisch (gegen Aspergillus)'
    },
    pae: {
      hu: 'Kifejezett és tartós poszt-antifungális hatás Candida és Aspergillus törzseknél.',
      en: 'Pronounced and prolonged post-antifungal effect against Candida and Aspergillus.',
      de: 'Ausgeprägter und langanhaltender PAE gegen Candida und Aspergillus.'
    },
    spectrum: {
      hu: 'Candida fajok (beleértve a Fluconazol-rezisztens C. glabrata, C. krusei és C. auris törzseket is), Aspergillus spp. (Cryptococcus neoformans és Mucorales ellen hatástalan!).',
      en: 'Candida species (including Fluconazole-resistant C. glabrata, C. krusei, and C. auris), Aspergillus spp. (Inactive against Cryptococcus or Mucorales!).',
      de: 'Candida-Spezies (inkl. C. glabrata, C. krusei, C. auris), Aspergillus spp. (Unwirksam gegen Kryptokokken und Mucorales!).'
    },
    specialFeature: {
      hu: 'Az EGYETLEN echinokandin, amely újszülöttekben és koraszülöttekben is törzskönyvezett! Nem igényel kezdeti telítő dózist (loading dose nélkül indítható candidemiában).',
      en: 'The ONLY echinocandin approved for neonates and premature infants! Does NOT require a loading dose for candidemia.',
      de: 'Das EINZIGE Echinocandin, das auch für Neugeborene und Frühgeborene zugelassen ist! Erfordert KEINE Sättigungsdosis bei Candidämie.'
    },
    mechanismOfAction: {
      hu: 'A béta-(1,3)-D-glükán-szintetáz enzim nem-kompetitív gátlásával leállítja a gomba sejtfalának szintézisét, ami felborítja az ozmotikus egyensúlyt és gombatagok elhalásához vezet.',
      en: 'Non-competitively inhibits beta-(1,3)-D-glucan synthase, halting fungal cell wall construction and causing cell lysis.',
      de: 'Hemmt nicht-kompetitiv die Beta-(1,3)-D-Glucan-Synthase, unterbricht den Zellwandaufbau und führt zur Lyse.'
    },
    dosage: {
      adult: {
        hu: 'Invazív candidiasis / Candidemia: 100 mg/nap i.v. (loading dose NEM szükséges!). Oesophagealis candidiasis: 150 mg/nap i.v. Profilaxis HSCT után: 50 mg/nap i.v.',
        en: 'Invasive candidiasis / Candidemia: 100 mg daily i.v. (NO loading dose required!). Esophageal candidiasis: 150 mg daily i.v. HSCT prophylaxis: 50 mg daily i.v.',
        de: 'Invasive Candidose / Candidämie: 100 mg täglich i.v. (KEINE Sättigungsdosis nötig!). Ösophageale Candidose: 150 mg/Tag i.v. Prophylaxe nach KMT: 50 mg/Tag i.v.'
      },
      pediatric: {
        hu: 'Újszülöttek és csecsemők (<4 hónap): 4–10 mg/ttkg/nap i.v. Gyermekek (≥4 hónap): 1–2 mg/ttkg/nap i.v. (max 100 mg/nap).',
        en: 'Neonates and infants (<4 months): 4–10 mg/kg daily i.v. Children (≥4 months): 1–2 mg/kg daily i.v. (max 100 mg/day).',
        de: 'Neugeborene und Säuglinge (<4 Monate): 4–10 mg/kg täglich i.v. Kinder (≥4 Monate): 1–2 mg/kg täglich i.v. (max 100 mg/Tag).'
      },
      renal: {
        hu: 'Semmilyen fokú veseelégtelenségben nem igényel adagmódosítást.',
        en: 'No dose adjustment required in renal impairment.',
        de: 'Keine Dosisanpassung bei Niereninsuffizienz.'
      },
      hepatic: {
        hu: 'Enyhe és középsúlyos májkárosodásban nem igényel adagmódosítást. Súlyos májelégtelenségben klinikai mérlegelés javasolt.',
        en: 'No dose adjustment needed in mild-to-moderate hepatic impairment. Use with caution in severe impairment.',
        de: 'Keine Dosisanpassung bei leichter bis mäßiger Leberinsuffizienz.'
      }
    },
    indications: {
      hu: [
        'Invazív candidiasis és candidemia kezelése felnőttekben, gyermekekben és újszülöttekben',
        'Oesophagealis candidiasis kezelése',
        'Candida-fertőzés megelőzése allogén őssejt-transzplantált (HSCT) betegekben'
      ],
      en: [
        'Treatment of invasive candidiasis and candidemia in adults, children, and neonates',
        'Treatment of esophageal candidiasis',
        'Prophylaxis of Candida infection in allogeneic HSCT patients'
      ],
      de: [
        'Behandlung der invasiven Candidose und Candidämie bei Erwachsenen, Kindern und Neugeborenen',
        'Behandlung der ösophagealen Candidose',
        'Candida-Prophylaxe bei allogener KMT'
      ]
    },
    sideEffects: {
      hu: [
        'Gastrointestinalis panaszok (hányinger, hányás, hasmenés)',
        'Májenzim-szint emelkedése (ALT, AST, bilirubin)',
        'Transient hypokalemia, hypomagnesaemia, hypocalcemia',
        'Phlebitis, fejfájás, pyrexia'
      ],
      en: [
        'Gastrointestinal symptoms (nausea, vomiting, diarrhea)',
        'Elevated liver enzymes (ALT, AST, bilirubin)',
        'Transient hypokalemia, hypomagnesemia, hypocalcemia',
        'Phlebitis, headache, pyrexia'
      ],
      de: [
        'Gastrointestinale Beschwerden (Übelkeit, Erbrechen)',
        'Anstieg der Leberenzyme (ALT, AST, Bilirubin)',
        'Hypokaliämie, Hypomagnesiämie',
        'Phlebitis, Fieber, Kopfschmerzen'
      ]
    },
    practicalTips: {
      hu: [
        'Egyedülállóan jó választás újszülöttkori és csecsemőkori invazív candidiasisban, ahol a magasabb dózis (4-10 mg/kg) kiváló szervi penetrációt biztosít.',
        'Nincs szükség telítő dózisra (loading dose-ra), az első naptól kezdve a megszokott fenntartó dózissal (100 mg/nap) indítható.',
        'Fényérzékeny oldat – az infúziós üveget/zsákot védeni kell a közvetlen napfénytől!'
      ],
      en: [
        'First-choice echinocandin in neonatal and pediatric invasive candidiasis, where higher mg/kg dosing ensures excellent organ clearance.',
        'No loading dose required; start with standard daily maintenance dose (100 mg/day) on day 1.',
        'Light sensitive solution – protect infusion bag from direct sunlight!'
      ],
      de: [
        'Mittel der Wahl bei neonataler Candidose.',
        'Keine Sättigungsdosis erforderlich (ab Tag 1 mit 100 mg/Tag starten).',
        'Lichtempfindlich – Infusionsbeutel vor direktem Sonnenlicht schützen!'
      ]
    }
  }
];
