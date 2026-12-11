/**
 * Full Hindi (hi), Marathi (mr), and Spanish (es) translations for:
 * 1. Animated Episode scripts (all 6 modules, acts, dialogue, question intros, discover/minigame prompts)
 * 2. Realm Hotspots & Mini-Games
 * 3. Character Names & Roles
 * 4. Collectible Badge Descriptions & Unlock Conditions
 */

export const CHARACTER_TRANSLATIONS = {
  tara: {
    hi: { name: "तारा", role: "अन्वेषक मार्गदर्शक" },
    mr: { name: "तारा", role: "शोधक मार्गदर्शक" },
    es: { name: "Tara", role: "Guía Exploradora" },
  },
  pip: {
    hi: { name: "पिप", role: "स्टार-फॉक्स साथी" },
    mr: { name: "पिप", role: "स्टार-फॉक्स सोबती" },
    es: { name: "Pip", role: "Zorro Estelar" },
  },
  vidya: {
    hi: { name: "विद्या", role: "बुद्धिमान उल्लू विद्वान" },
    mr: { name: "विद्या", role: "ज्ञानी घुबड विदुषी" },
    es: { name: "Vidya", role: "Búho Sabia" },
  },
  gloop: {
    hi: { name: "ग्लूप", role: "पहेली रक्षक" },
    mr: { name: "ग्लूप", role: "कोडे रक्षक" },
    es: { name: "Gloop", role: "Guardián de Acertijos" },
  },
  aarav: {
    hi: { name: "आरव", role: "युवा साहसी" },
    mr: { name: "आरव", role: "तरुण साहसी" },
    es: { name: "Aarav", role: "Joven Aventurero" },
  },
  kabir: {
    hi: { name: "कबीर", role: "जिज्ञासु छात्र" },
    mr: { name: "कबीर", role: "जिज्ञासू विद्यार्थी" },
    es: { name: "Kabir", role: "Estudiante Curioso" },
  },
  meera: {
    hi: { name: "मीरा", role: "द्वीप की मित्र" },
    mr: { name: "मीरा", role: "बेटाची मैत्रीण" },
    es: { name: "Meera", role: "Amiga de la Isla" },
  },
  riya: {
    hi: { name: "रिया", role: "बैडमिंटन स्टार" },
    mr: { name: "रिया", role: "बॅडमिंटन स्टार" },
    es: { name: "Riya", role: "Estrella de Bádminton" },
  },
  arjun: {
    hi: { name: "अर्जुन", role: "कक्षा वक्ता" },
    mr: { name: "अर्जुन", role: "वर्ग वक्ता" },
    es: { name: "Arjun", role: "Orador de Clase" },
  },
  neha: {
    hi: { name: "नेहा", role: "विज्ञान अन्वेषक" },
    mr: { name: "नेहा", role: "विज्ञान शोधक" },
    es: { name: "Neha", role: "Exploradora Científica" },
  },
  sara: {
    hi: { name: "सारा", role: "गाँव की मित्र" },
    mr: { name: "सारा", role: "गावाची मैत्रीण" },
    es: { name: "Sara", role: "Amiga del Pueblo" },
  },
  aanya: {
    hi: { name: "आन्या", role: "डिजिटल जासूस" },
    mr: { name: "आन्या", role: "डिजिटल गुप्तहेर" },
    es: { name: "Aanya", role: "Detective Digital" },
  },
  teacher: {
    hi: { name: "मिस आशा", role: "दयालु शिक्षिका" },
    mr: { name: "आशा मॅडम", role: "दयाळू शिक्षिका" },
    es: { name: "Maestra Asha", role: "Maestra Amable" },
  },
};

export function getLocalizedCharacterMeta(characterId = "tara", lang = "en", fallbackMeta) {
  const base = fallbackMeta || { name: "Tara", role: "Explorer Guide", accent: "#0F766E" };
  const localized = CHARACTER_TRANSLATIONS[characterId]?.[lang];
  if (!localized) return base;
  return { ...base, ...localized };
}

export const BADGE_TRANSLATIONS = {
  "safety-guardian": {
    hi: { category: "क्षेत्र विजय", description: "सुरक्षा और पहचान में 70%+ अंक प्राप्त कर सेफ्टी फॉरेस्ट जीता।", condition: "सेफ्टी फॉरेस्ट (मेरी सुरक्षा और पहचान) में 70%+ अंक प्राप्त करें" },
    mr: { category: "क्षेत्र विजय", description: "सुरक्षा आणि ओळख मध्ये ७०%+ गुण मिळवून सेफ्टी फॉरेस्ट जिंकले.", condition: "सेफ्टी फॉरेस्ट (माझी सुरक्षा आणि ओळख) मध्ये ७०%+ गुण मिळवा" },
    es: { category: "Conquista de Reino", description: "Conquistaste el Bosque Seguro al obtener 70%+ en Protección e Identidad.", condition: "Obtén 70%+ en Bosque Seguro (Mi Seguridad e Identidad)" },
  },
  "life-protector": {
    hi: { category: "क्षेत्र विजय", description: "जीवन, स्वास्थ्य, पोषण और स्वच्छ पानी पर महारत हासिल की।", condition: "हेल्थ एंड केयर आइलैंड में 70%+ अंक प्राप्त करें" },
    mr: { category: "क्षेत्र विजय", description: "जगणे, आरोग्य, पोषण आणि स्वच्छ पाण्यावर प्रभुत्व मिळवले.", condition: "आरोग्य बेटावर ७०%+ गुण मिळवा" },
    es: { category: "Conquista de Reino", description: "Dominaste Supervivencia, Salud, Nutrición y Agua Limpia en la Isla del Cuidado.", condition: "Obtén 70%+ en Isla de la Salud (Mi Vida y Bienestar)" },
  },
  "knowledge-seeker": {
    hi: { category: "क्षेत्र विजय", description: "शिक्षा और विकास के अधिकार में सफलता हासिल की।", condition: "एजुकेशन किंगडम (मेरा सीखना और विकास) में 70%+ अंक प्राप्त करें" },
    mr: { category: "क्षेत्र विजय", description: "शिक्षण आणि विकासाचा हक्क यशस्वीरीत्या पूर्ण केला.", condition: "शिक्षण राज्यात (माझे शिकणे आणि विकास) ७०%+ गुण मिळवा" },
    es: { category: "Conquista de Reino", description: "Desbloqueaste el Reino de la Educación y dominaste el Derecho a la Educación.", condition: "Obtén 70%+ en Reino de Educación (Mi Aprendizaje)" },
  },
  "voice-champion": {
    hi: { category: "क्षेत्र विजय", description: "चिल्ड्रन वॉयस सिटी में सहभागिता और अभिव्यक्ति का अधिकार निभाया।", condition: "वॉयस सिटी (मेरी आवाज़ और स्वतंत्रता) में 70%+ अंक प्राप्त करें" },
    mr: { category: "क्षेत्र विजय", description: "सहभाग आणि अभिव्यक्ती स्वातंत्र्य हक्काचा सन्मान केला.", condition: "वॉइस सिटी (माझा आवाज आणि स्वातंत्र्य) मध्ये ७०%+ गुण मिळवा" },
    es: { category: "Conquista de Reino", description: "Alzaste tu voz con respeto en Ciudad de las Voces por la Participación.", condition: "Obtén 70%+ en Ciudad de Voces (Mi Voz y Libertad)" },
  },
  "equality-hero": {
    hi: { category: "क्षेत्र विजय", description: "समानता गांव में पारिवारिक देखभाल और समावेशन का पुल बनाया।", condition: "समानता गांव (मेरा परिवार, समानता) में 70%+ अंक प्राप्त करें" },
    mr: { category: "क्षेत्र विजय", description: "समानता गावात कुटुंब, समानता आणि समावेशनाचा पूल बांधला.", condition: "समानता गाव (माझे कुटुंब आणि समानता) मध्ये ७०%+ गुण मिळवा" },
    es: { category: "Conquista de Reino", description: "Construiste el Puente de Inclusión en la Aldea de la Igualdad.", condition: "Obtén 70%+ en Aldea de la Igualdad (Mi Familia e Inclusión)" },
  },
  "play-privacy-star": {
    hi: { category: "क्षेत्र विजय", description: "डिजिटल निजता की रक्षा की और खेलने के अधिकार का समर्थन किया।", condition: "प्ले एंड प्राइवेसी पीक्स में 70%+ अंक प्राप्त करें" },
    mr: { category: "क्षेत्र विजय", description: "डिजिटल गोपनीयतेचे रक्षण केले आणि खेळण्याचा हक्क जपला.", condition: "खेळ आणि गोपनीयता शिखरावर ७०%+ गुण मिळवा" },
    es: { category: "Conquista de Reino", description: "Protegiste secretos digitales y defendiste el Derecho al Juego y Privacidad.", condition: "Obtén 70%+ en Cumbres del Juego y Privacidad" },
  },
  "welcome-explorer": {
    hi: { category: "अन्वेषक रैंक", description: "EduRights रोमांचक संसार में पहला कदम रखा।", condition: "अपनी EduRights यात्रा शुरू करें (स्तर 1)" },
    mr: { category: "शोधक रँक", description: "EduRights साहसी जगात पहिले पाऊल ठेवले.", condition: "तुमचा EduRights प्रवास सुरू करा (पातळी १)" },
    es: { category: "Rango de Explorador", description: "Diste tus primeros pasos en el Mundo de Aventuras EduRights.", condition: "Comienza tu viaje EduRights (Nivel 1)" },
  },
  "quick-learner": {
    hi: { category: "अन्वेषक रैंक", description: "100+ XP अर्जित कर स्तर 2 प्राप्त किया।", condition: "स्तर 2 तक पहुंचने के लिए 100 XP अर्जित करें" },
    mr: { category: "शोधक रँक", description: "१००+ XP मिळवून पातळी २ गाठली.", condition: "पातळी २ गाठण्यासाठी १०० XP मिळवा" },
    es: { category: "Rango de Explorador", description: "Alcanzaste el Nivel 2 ganando 100+ XP en misiones.", condition: "Gana 100 XP para alcanzar el Nivel 2" },
  },
  "rights-champion": {
    hi: { category: "अन्वेषक रैंक", description: "200+ XP अर्जित कर स्तर 3 प्राप्त किया।", condition: "स्तर 3 तक पहुंचने के लिए 200 XP अर्जित करें" },
    mr: { category: "शोधक रँक", description: "२००+ XP मिळवून पातळी ३ गाठली.", condition: "पातळी ३ गाठण्यासाठी २०० XP मिळवा" },
    es: { category: "Rango de Explorador", description: "Ascendiste al Nivel 3 ganando 200+ XP.", condition: "Gana 200 XP para alcanzar el Nivel 3" },
  },
  "knowledge-hero": {
    hi: { category: "अन्वेषक रैंक", description: "325+ XP कानूनी ज्ञान के साथ स्तर 4 प्राप्त किया।", condition: "स्तर 4 तक पहुंचने के लिए 325 XP अर्जित करें" },
    mr: { category: "शोधक रँक", description: "३२५+ XP मिळवून पातळी ४ गाठली.", condition: "पातळी ४ गाठण्यासाठी ३२५ XP मिळवा" },
    es: { category: "Rango de Explorador", description: "Alcanzaste el Nivel 4 con 325+ XP de sabiduría legal.", condition: "Gana 325 XP para alcanzar el Nivel 4" },
  },
  "justice-master": {
    hi: { category: "अन्वेषक रैंक", description: "सभी क्षेत्रों में सर्वोच्च अन्वेषक रैंक (स्तर 5, 450+ XP) प्राप्त किया!", condition: "स्तर 5 तक पहुंचने के लिए 450 XP अर्जित करें" },
    mr: { category: "शोधक रँक", description: "सर्व क्षेत्रांमध्ये सर्वोच्च पातळी (पातळी ५, ४५०+ XP) गाठली!", condition: "पातळी ५ गाठण्यासाठी ४५० XP मिळवा" },
    es: { category: "Rango de Explorador", description: "¡Alcanzaste el máximo rango de Explorador (Nivel 5, 450+ XP)!", condition: "Gana 450 XP para alcanzar el Nivel 5" },
  },
};

export function getLocalizedBadgeMeta(badgeDef, lang = "en") {
  if (!badgeDef || lang === "en") return badgeDef;
  const tr = BADGE_TRANSLATIONS[badgeDef.id]?.[lang];
  if (!tr) return badgeDef;
  return { ...badgeDef, ...tr };
}

export const EPISODE_TRANSLATIONS = {
  "my-safety-and-identity": {
    hi: {
      episodeTitle: "स्टारलाइट लेन की फुसफुसाती लालटेनें",
      acts: {
        "ep1-act1": {
          actLabel: "दृश्य 1: स्टारलाइट लेन",
          steps: {
            0: { text: "तारा और पिप सुनहरी लालटेन लिए स्टारलाइट लेन में आते हैं—तभी उन्हें पास की दुकान के पीछे रोते हुए आरव दिखते हैं!" },
            1: { text: "आरव फुसफुसाते हैं: 'मेरे दोस्त से कारखाने में खतरनाक काम करवाया जा रहा है... वह स्कूल नहीं जा पा रहा और चुप रहने से डर रहा है!'" },
            2: { text: "तारा हिम्मत बढ़ाते हुए मुड़ती हैं: 'बच्चे कभी अकेले नहीं हैं! खोजी साथी, आरव की मदद करें—कहानी का पहला सुराग सुलझाएं!'" },
            3: { promptIntro: "तारा ने पूछा — क्या आप आरव की मदद कर सकते हैं?" },
            4: { promptIntro: "पिप ने बालश्रम के खिलाफ कानून की तरफ इशारा किया!" },
            5: { promptIntro: "खोजी चुनौती — सही और जिम्मेदार कदम क्या है?" },
          },
        },
        "ep1-act2": {
          actLabel: "दृश्य 2: सुरक्षा वॉचटावर",
          steps: {
            0: { text: "मिस आशा और तारा सुरक्षा वॉचटावर पर पहुंचती हैं! 'हर बच्चा नुकसान से सुरक्षित रहने का हकदार है—POCSO अधिनियम 2012 और बालश्रम निषेध कानून बच्चों की रक्षा करते हैं!'" },
            1: { intro: "जांच का समय! वॉचटावर पिन पर टैप करके सुरक्षा और पहचान के सुराग खोजें (और वीडियो पाठ भी देखें!)" },
            2: { promptIntro: "मिस आशा का त्वरित सुरक्षा प्रश्न:" },
            3: { promptIntro: "सही या गलत — आइए एक महत्वपूर्ण सुरक्षा नियम स्पष्ट करें!" },
          },
        },
        "ep1-act3": {
          actLabel: "दृश्य 3: खोया हुआ पहचान पत्र",
          steps: {
            0: { text: "तभी पिप को चिंता में डूबा छोटा बच्चा दिखता है! 'मुझे नाम और जन्म पंजीकरण प्रमाणपत्र की जरूरत है, ताकि स्कूल में दाखिला मिल सके!'" },
            1: { text: "विद्या पंख फड़फड़ाते हुए उतरती हैं: 'UNCRC अनुच्छेद 7 व 8 आपका नाम और कानूनी पहचान सुनिश्चित करते हैं—चलिए पहचान पत्र से जुड़े प्रश्न हल करें!'" },
            2: { promptIntro: "विद्या पूछती हैं — पहचान के लिए सबसे जरूरी क्या है?" },
            3: { promptIntro: "पंजीकरण पर तारा का प्रश्न:" },
            4: { promptIntro: "कानूनी तथ्य जांचें!" },
            5: { intro: "पिन की गई ढालों को उनके कानूनी कानून से मिलाएं ताकि स्कूल का रास्ता खुले!" },
          },
        },
        "ep1-act4": {
          actLabel: "दृश्य 4: रक्षक का द्वार",
          steps: {
            0: { text: "पहेली रक्षक ग्लूप सुनहरे कंफ़ेटी के साथ प्रकट होता है! 'शाबाश खोजी! सेफ्टी गार्जियन बैज जीतने के लिए मेरे अंतिम दो प्रश्न हल करें!'" },
            1: { promptIntro: "ग्लूप की अंतिम पहेली 1:" },
            2: { promptIntro: "अंतिम सुरक्षा द्वार — वाक्य पूरा करें!" },
          },
        },
      },
    },
    mr: {
      episodeTitle: "स्टारलाइट लेनचे कुजबुजणारे कंदील",
      acts: {
        "ep1-act1": {
          actLabel: "दृश्य १: स्टारलाइट लेन",
          steps: {
            0: { text: "तारा आणि पिप सोन्याचा कंदील घेऊन स्टारलाइट लेनमध्ये येतात—तितक्यात दुकानाजवळ आरव रडताना दिसतो!" },
            1: { text: "आरव हळू आवाजात सांगतो: 'माझ्या मित्राला कारखान्यात धोकादायक काम करायला लावत आहेत... तो शाळेत येऊ शकत नाही आणि गप्प बसला आहे!'" },
            2: { text: "तारा आरवला धीर देते: 'मुले कधीच एकटी नसतात! शोधक मित्रा, आरवला मदत कर—आपला पहिला तपास सुरू करूया!'" },
            3: { promptIntro: "तारा विचारते — आपण आरवला मदत करूया का?" },
            4: { promptIntro: "पिप बालमजुरीबद्दलच्या कायद्याकडे बोट दाखवतो!" },
            5: { promptIntro: "शोधक निवड — योग्य आणि जबाबदार कृती कोणती?" },
          },
        },
        "ep1-act2": {
          actLabel: "दृश्य २: सुरक्षा टेहळणी बुरूज",
          steps: {
            0: { text: "आशा मॅडम आणि तारा सुरक्षा बुरुजावर पोहोचतात! 'प्रत्येक मुलाला सुरक्षित राहण्याचा हक्क आहे—POCSO कायदा २०१२ आणि बालमजुरी बंदी कायदा मुलांचे रक्षण करतात!'" },
            1: { intro: "शोध वेळ! बुरुजावरील खुणांवर टॅप करून सुरक्षा आणि ओळखीचे संकेत शोधा (आणि व्हिडिओ धडे पहा!)" },
            2: { promptIntro: "आशा मॅडमची सुरक्षा प्रश्नमंजुषा:" },
            3: { promptIntro: "खरे की खोटे — एक महत्त्वाचा सुरक्षा नियम समजावून सांगूया!" },
          },
        },
        "ep1-act3": {
          actLabel: "दृश्य ३: हरवलेली जन्म नोंद",
          steps: {
            0: { text: "अचानक पिपला एक चिंतेत असलेला छोटा मुलगा दिसतो! 'मला शाळेत प्रवेशासाठी माझे अधिकृत नाव आणि जन्म नोंदणी हवी आहे!'" },
            1: { text: "विद्या ज्ञानाचा खलिता घेऊन येते: 'UNCRC कलम ७ आणि ८ तुमचे नाव आणि कायदेशीर ओळख सुरक्षित ठेवतात—चला ओळख तपास पूर्ण करूया!'" },
            2: { promptIntro: "विद्या विचारते — ओळखीचा मुख्य भाग कोणता?" },
            3: { promptIntro: "तारा विचारते — नोंदणी महत्त्वाची का आहे?" },
            4: { promptIntro: "कायद्याचे ज्ञान तपासा!" },
            5: { intro: "सुरक्षा ढाली त्यांच्या योग्य कायदेशीर संरक्षणाशी जोडा आणि पुढे जा!" },
          },
        },
        "ep1-act4": {
          actLabel: "दृश्य ४: रक्षकाचे प्रवेशद्वार",
          steps: {
            0: { text: "कोडे रक्षक ग्लूप सोन्याच्या फुलांसह समोर येतो! 'शाब्बास! सेफ्टी गार्डियन बॅज जिंकण्यासाठी माझी शेवटची दोन कोडी सोडवा!'" },
            1: { promptIntro: "ग्लूपचे कोडे १:" },
            2: { promptIntro: "अंतिम सुरक्षा द्वार — वाक्य पूर्ण करा!" },
          },
        },
      },
    },
    es: {
      episodeTitle: "Los Faroles Susurrantes del Callejón Estelar",
      acts: {
        "ep1-act1": {
          actLabel: "Escena 1: Callejón Estelar",
          steps: {
            0: { text: "Tara y Pip llegan al Callejón Estelar con un farol dorado, ¡cuando escuchan a Aarav llorando cerca del taller!" },
            1: { text: "Aarav susurra preocupado: 'A mi amigo lo obligan a trabajar cargando cajas peligrosas en vez de ir a la escuela... tiene miedo de hablar'." },
            2: { text: "Tara lo anima con firmeza: '¡Ningún niño está solo! Explorador, ¡ayudemos a Aarav con la primera pista!'" },
            3: { promptIntro: "Tara pregunta — ¿Puedes ayudar a Aarav?" },
            4: { promptIntro: "Pip señala una señal sobre el trabajo infantil." },
            5: { promptIntro: "Decisión de Explorador — ¿Cuál es la acción responsable?" },
          },
        },
        "ep1-act2": {
          actLabel: "Escena 2: La Torre Vigilante",
          steps: {
            0: { text: "La Maestra Asha y Tara llegan a la Torre Vigilante: 'Todo niño tiene derecho a protección contra abusos—la Ley POCSO 2012 y leyes contra el trabajo infantil nos protegen'." },
            1: { intro: "¡Hora de explorar! Toca las señales en la torre para reunir pistas de seguridad e identidad." },
            2: { promptIntro: "Pregunta rápida de seguridad de la Maestra Asha:" },
            3: { promptIntro: "Verdadero o Falso — ¡Aclaremos esta regla vital de seguridad!" },
          },
        },
        "ep1-act3": {
          actLabel: "Escena 3: El Pergamino de Identidad",
          steps: {
            0: { text: "Pip encuentra a un niño sin su certificado de nacimiento preocupado porque necesita demostrar su nombre e identidad para inscribirse en la escuela." },
            1: { text: "Vidya abre su pergamino: '¡Los Artículos 7 y 8 de la CDN protegen tu nombre y registro legal! Resolvamos las pistas de identidad'." },
            2: { promptIntro: "Vidya pregunta — ¿Qué forma parte oficial de tu identidad?" },
            3: { promptIntro: "Tara pregunta sobre el registro de nacimiento:" },
            4: { promptIntro: "¡Verificación legal!" },
            5: { intro: "¡Une cada escudo con su protección legal para abrir la puerta escolar!" },
          },
        },
        "ep1-act4": {
          actLabel: "Escena 4: Puerta del Guardián",
          steps: {
            0: { text: "¡Gloop aparece con confeti dorado! '¡Bravo, Explorador! ¡Responde mis dos últimos acertijos para ganar la insignia Guardián Seguro!'" },
            1: { promptIntro: "Acertijo Final 1 de Gloop:" },
            2: { promptIntro: "Última Puerta — ¡Completa la frase!" },
          },
        },
      },
    },
  },
  "my-life-and-wellbeing": {
    hi: {
      episodeTitle: "सनलिट केयर द्वीपसमूह की यात्रा",
      acts: {
        "ep2-act1": {
          actLabel: "दृश्य 1: केयर सेंटर बंदरगाह",
          steps: {
            0: { text: "तारा और पिप केयर सेंटर बंदरगाह पर उतरते हैं, जहाँ मीरा तेज बुखार से कमजोर महसूस कर रही है और उसके पास स्वच्छ पानी नहीं है।" },
            1: { text: "मीरा कहती है: 'डॉक्टर के पास जाने में डर लग रहा है... क्या मैं घर पर ही छुपकर रहूं?'" },
            2: { text: "तारा उसका हाथ थामकर कहती है: 'कभी नहीं मीरा! अनुच्छेद 21 और स्वास्थ्य का अधिकार तुम्हारी रक्षा करते हैं। आओ मदद करें!'" },
            3: { promptIntro: "तारा पूछती है — जीवन के लिए सबसे जरूरी क्या है?" },
            4: { promptIntro: "बीमार मीरा को सबसे पहले क्या करना चाहिए?" },
            5: { promptIntro: "संवैधानिक प्रश्न!" },
          },
        },
        "ep2-act2": {
          actLabel: "दृश्य 2: हीलिंग बीकन",
          steps: {
            0: { text: "विद्या हेल्थ लाइटहाउस पर बताती हैं: 'राष्ट्रीय स्वास्थ्य मिशन (NHM) और समय पर टीकाकरण बच्चों को गंभीर बीमारियों से बचाते हैं!'" },
            1: { promptIntro: "विद्या का स्वास्थ्य प्रश्न:" },
            2: { promptIntro: "पिप टीकाकरण के बारे में जानना चाहता है!" },
            3: { intro: "द्वीप की सभी सुरक्षा स्थानों को खोजें — लाइटहाउस, फलों का बाग और स्वच्छ जल झरना!" },
          },
        },
        "ep2-act3": {
          actLabel: "दृश्य 3: रिया का इंद्रधनुषी टिफ़िन",
          steps: {
            0: { text: "फलों के बाग में रिया पैकेट चिप्स और सोडा पीकर चक्कर महसूस कर रही है!" },
            1: { text: "तारा ताजे फल, दाल और रोटी देती है: 'राष्ट्रीय खाद्य सुरक्षा अधिनियम 2013 और मध्याह्न भोजन बच्चों के पोषण के अधिकार की रक्षा करते हैं!'" },
            2: { promptIntro: "ताकत और विकास के लिए पौष्टिक भोजन क्यों जरूरी है?" },
            3: { promptIntro: "खाद्य सुरक्षा कानून की जांच करें!" },
            4: { promptIntro: "रिया किस स्वस्थ विकल्प को चुने?" },
            5: { intro: "हेल्दी एक्सप्लोरर किट पैक करें! केवल सुरक्षित आदतें और पौष्टिक भोजन चुनें।" },
          },
        },
        "ep2-act4": {
          actLabel: "दृश्य 4: क्रिस्टल जल झरना",
          steps: {
            0: { text: "झरने के पास ग्लूप अंतिम स्वास्थ्य चुनौती लेकर आता है: 'आओ शुद्ध जल और सरकारी अभियानों के दो प्रश्न हल करें!'" },
            1: { promptIntro: "स्वच्छ पानी पर ग्लूप का प्रश्न:" },
            2: { promptIntro: "अंतिम चुनौती!" },
          },
        },
      },
    },
    mr: {
      episodeTitle: "सनलिट केअर बेटांवरील सफर",
      acts: {
        "ep2-act1": {
          actLabel: "दृश्य १: केअर सेंटर बंदर",
          steps: {
            0: { text: "तारा आणि पिप केअर सेंटर बंदरावर उतरतात, जिथे मीराला खूप ताप आला आहे आणि स्वच्छ पाणीही नाही." },
            1: { text: "मीरा थकलेल्या आवाजात म्हणते: 'मला दवाखान्यात जायची भीती वाटते... मी आजार लपवून ठेवू का?'" },
            2: { text: "तारा तिचा हात धरते: 'अजिबात नाही मीरा! कलम २१ आणि आरोग्याचा हक्क तुझ्यासोबत आहेत. चला मदत करूया!'" },
            3: { promptIntro: "तारा विचारते — जगण्यासाठी सर्वात मूलभूत गरज कोणती?" },
            4: { promptIntro: "गंभीर आजारात मीराने काय केले पाहिजे?" },
            5: { promptIntro: "संविधानाबद्दलचा प्रश्न!" },
          },
        },
        "ep2-act2": {
          actLabel: "दृश्य २: आरोग्य दीपगृह",
          steps: {
            0: { text: "विद्या आरोग्य दीपगृहावर समजावून सांगते: 'राष्ट्रीय आरोग्य अभियान (NHM) आणि लसीकरण मुलांचे आजारांपासून रक्षण करतात!'" },
            1: { promptIntro: "विद्याचा आरोग्य प्रश्न:" },
            2: { promptIntro: "पिप लसीकरणाबद्दल विचारतो!" },
            3: { intro: "बेटावरील आरोग्य ठिकाणे शोधा — दीपगृह, फळबाग आणि स्वच्छ पाण्याचा झरा!" },
          },
        },
        "ep2-act3": {
          actLabel: "दृश्य ३: रियाचा पौष्टिक डबा",
          steps: {
            0: { text: "फळबागेत रिया फक्त चिप्स आणि सोडा खाऊन थकल्यासारखी वाटते!" },
            1: { text: "तारा ताजी फळे आणि पौष्टिक जेवण देते: 'राष्ट्रीय अन्न सुरक्षा कायदा २०१३ आणि शालेय पोषण आहार मुलांचे पोषण जपतात!'" },
            2: { promptIntro: "वाढीसाठी पौष्टिक अन्न का महत्त्वाचे आहे?" },
            3: { promptIntro: "अन्न सुरक्षा कायदा तपासा!" },
            4: { promptIntro: "रियाने अधिक आरोग्यदायी पर्याय निवडावा!" },
            5: { intro: "आरोग्यदायी शोधक किट भरा! फक्त सुरक्षित आणि पौष्टिक पर्याय निवडा." },
          },
        },
        "ep2-act4": {
          actLabel: "दृश्य ४: स्वच्छ पाण्याचा झरा",
          steps: {
            0: { text: "स्वच्छ झऱ्यापाशी ग्लूप शेवटच्या आव्हानासह येतो: 'लाइफ प्रोटेक्टर बॅजसाठी पाण्यावरील हे दोन प्रश्न सोडवा!'" },
            1: { promptIntro: "स्वच्छ पिण्याच्या पाण्यावर ग्लूपचा प्रश्न:" },
            2: { promptIntro: "अंतिम आरोग्य आव्हान!" },
          },
        },
      },
    },
    es: {
      episodeTitle: "Viaje al Archipiélago del Cuidado",
      acts: {
        "ep2-act1": {
          actLabel: "Escena 1: Puerto del Cuidado",
          steps: {
            0: { text: "Tara y Pip llegan al puerto y encuentran a Meera con fiebre alta y sin agua potable limpia." },
            1: { text: "Meera susurra débil: '¿Y si escondo que estoy enferma porque me da miedo ir al centro de salud?'" },
            2: { text: "Tara la abraza: '¡Nunca escondas una enfermedad, Meera! El Artículo 21 y el Derecho a la Salud te protegen. ¡Ayudemos!'" },
            3: { promptIntro: "Tara pregunta — ¿Qué es fundamental para sobrevivir?" },
            4: { promptIntro: "¿Qué debe hacer Meera al estar gravemente enferma?" },
            5: { promptIntro: "¡Pregunta sobre nuestra Constitución!" },
          },
        },
        "ep2-act2": {
          actLabel: "Escena 2: El Faro Sanador",
          steps: {
            0: { text: "Vidya explica en el Faro: 'La Misión Nacional de Salud (NHM) y las vacunas protegen a los niños contra enfermedades peligrosas'." },
            1: { promptIntro: "Pregunta médica de Vidya:" },
            2: { promptIntro: "¡Pip pregunta sobre la vacunación!" },
            3: { intro: "¡Explora el Faro, el Huerto Arcoíris y el Manantial de Agua Pura!" },
          },
        },
        "ep2-act3": {
          actLabel: "Escena 3: La Lonchera Arcoíris de Riya",
          steps: {
            0: { text: "Riya se siente mareada tras comer solo papas fritas y refrescos en vez de frutas y comidas nutritivas." },
            1: { text: "Tara le comparte fruta fresca: '¡La Ley de Seguridad Alimentaria 2013 garantiza nutrición para crecer fuerte!'" },
            2: { promptIntro: "¿Por qué es vital comer alimentos nutritivos?" },
            3: { promptIntro: "¡Identifica la ley de seguridad alimentaria!" },
            4: { promptIntro: "¿Cuál es la elección más saludable para Riya?" },
            5: { intro: "¡Empaca la Mochila Saludable eligiendo solo hábitos sanos!" },
          },
        },
        "ep2-act4": {
          actLabel: "Escena 4: La Fuente Cristalina",
          steps: {
            0: { text: "Gloop aparece junto a la fuente: '¡Dos últimos acertijos sobre agua limpia para ganar la insignia Protector de la Vida!'" },
            1: { promptIntro: "Pregunta de Gloop sobre el agua limpia:" },
            2: { promptIntro: "¡Último reto de bienestar!" },
          },
        },
      },
    },
  },
  "my-learning-and-growth": {
    hi: {
      episodeTitle: "बंद अकादमी द्वार का रहस्य",
      acts: {
        "ep3-act1": {
          actLabel: "दृश्य 1: सृजनशील स्टूडियो",
          steps: {
            0: { text: "तारा एक चित्रकला स्टूडियो में जाती है, जहाँ बच्चे पेंटिंग, गाना और साइंस मॉडल बना रहे हैं!" },
            1: { text: "विद्या समझाती हैं: 'विकास केवल लंबाई बढ़ना नहीं है—इसमें शारीरिक, मानसिक, भावनात्मक और सामाजिक वृद्धि शामिल है!'" },
            2: { promptIntro: "विद्या पूछती हैं — विकास का असली अर्थ क्या है?" },
            3: { promptIntro: "कौशल और विकास पर एक त्वरित प्रश्न:" },
            4: { promptIntro: "पिप पूछता है — खेल और कला क्यों जरूरी हैं?" },
            5: { promptIntro: "सही या गलत — रचनात्मकता की जांच!" },
          },
        },
        "ep3-act2": {
          actLabel: "दृश्य 2: गेट के बाहर कबीर",
          steps: {
            0: { text: "बाहर 10 वर्षीय कबीर स्कूल की किताबें पकड़े बंद सुनहरे द्वार को देख रहा है: 'मुझे विज्ञान सीखना है, पर रास्ता बंद है!'" },
            1: { text: "तारा अपना RTE अधिनियम 2009 बैज दिखाती है: 'भारत का अनुच्छेद 21A हर 6–14 वर्ष के बच्चे को मुफ्त और अनिवार्य शिक्षा देता है!'" },
            2: { promptIntro: "कबीर को स्कूल की चाबी पाने में मदद करें:" },
            3: { promptIntro: "RTE का पूरा नाम क्या है?" },
            4: { promptIntro: "RTE आयु सीमा जांचें!" },
            5: { intro: "अकादमी द्वार, सृजनशील आंगन और विद्या की डेस्क पर टैप करके सभी सुराग खोजें!" },
          },
        },
        "ep3-act3": {
          actLabel: "दृश्य 3: रोशन कक्षा के अंदर",
          steps: {
            0: { text: "सुनहरा द्वार खुलता है! कबीर खुशी से कक्षा में जाता है, जहाँ मिस आशा बच्चों को उत्साहित कर रही हैं।" },
            1: { intro: "राज्य के तीन शिक्षा स्तंभों को जोड़ें!" },
            2: { promptIntro: "कबीर के लिए शिक्षा क्यों महत्वपूर्ण है?" },
          },
        },
        "ep3-act4": {
          actLabel: "दृश्य 4: सुनहरा घंटाघर",
          steps: {
            0: { text: "घंटाघर पर ग्लूप नॉलेज सीकर बैज के लिए दो अंतिम प्रश्न पूछता है!" },
            1: { promptIntro: "सीखने की आदत — प्रश्न पूछना कैसा है?" },
            2: { promptIntro: "अंतिम घंटाघर पहेली!" },
          },
        },
      },
    },
    mr: {
      episodeTitle: "बंद विद्यालयाच्या प्रवेशद्वाराचे रहस्य",
      acts: {
        "ep3-act1": {
          actLabel: "दृश्य १: कला दालन",
          steps: {
            0: { text: "तारा कला दालनात प्रवेश करते, जिथे मुले चित्रकला, संगीत आणि विज्ञानाचे प्रयोग आनंदाने करत आहेत!" },
            1: { text: "विद्या समजावून सांगते: 'विकास म्हणजे फक्त उंची वाढणे नाही—त्यात शारीरिक, मानसिक, भावनिक आणि सामाजिक वाढ समाविष्ट असते!'" },
            2: { promptIntro: "विद्या विचारते — विकासाचा खरा अर्थ काय?" },
            3: { promptIntro: "विकास कौशल्यांवर आधारित प्रश्न:" },
            4: { promptIntro: "पिप विचारतो — खेळणे का महत्त्वाचे आहे?" },
            5: { promptIntro: "खरे की खोटे — सर्जनशीलतेची तपासणी!" },
          },
        },
        "ep3-act2": {
          actLabel: "दृश्य २: प्रवेशद्वाराबाहेर कबीर",
          steps: {
            0: { text: "बाहेर १० वर्षांचा कबीर वह्या घेऊन बंद दाराकडे पाहतोय: 'मला शाळेत जाऊन विज्ञान शिकायचे आहे, पण दार बंद आहे!'" },
            1: { text: "तारा तिचा RTE कायदा २००९ बॅज दाखवते: 'भारतीय संविधानाचे कलम २१A ६ ते १४ वयोगटातील मुलांना मोफत आणि सक्तीचे शिक्षण देते!'" },
            2: { promptIntro: "कबीरला शाळेची किल्ली मिळवायला मदत करा:" },
            3: { promptIntro: "RTE म्हणजे काय?" },
            4: { promptIntro: "RTE वयोगट ओळखा!" },
            5: { intro: "RTE सुवर्णद्वार, कला अंगण आणि विद्याच्या ज्ञानपीठावर टॅप करून सर्व संकेत शोधा!" },
          },
        },
        "ep3-act3": {
          actLabel: "दृश्य ३: प्रकाशमान वर्गात",
          steps: {
            0: { text: "सुवर्णद्वार उघडते! कबीर उत्साहाने वर्गात जातो, जिथे आशा मॅडम मुलांना प्रश्न विचारायला प्रोत्साहन देत आहेत." },
            1: { intro: "शिक्षण राज्याचे आधारस्तंभ योग्य जोड्या लावून पूर्ण करा!" },
            2: { promptIntro: "कबीरसाठी शिक्षण महत्त्वाचे का आहे?" },
          },
        },
        "ep3-act4": {
          actLabel: "दृश्य ४: सुवर्ण घंटा मनोरा",
          steps: {
            0: { text: "मनोऱ्यावर ग्लूप नॉलेज सीकर बॅजसाठी शेवटचे दोन प्रश्न विचारतो!" },
            1: { promptIntro: "शिकण्याची सवय — प्रश्न विचारणे चांगले का?" },
            2: { promptIntro: "अंतिम घंटा कोडे!" },
          },
        },
      },
    },
    es: {
      episodeTitle: "El Misterio de la Puerta Cerrada",
      acts: {
        "ep3-act1": {
          actLabel: "Escena 1: El Estudio Creativo",
          steps: {
            0: { text: "Tara entra al estudio luminoso donde niños pintan, cantan y arman experimentos científicos." },
            1: { text: "Vidya explica: '¡El desarrollo incluye crecer física, mental, emocional y socialmente!'" },
            2: { promptIntro: "Vidya pregunta — ¿Qué significa el desarrollo?" },
            3: { promptIntro: "Pregunta rápida sobre actividades de crecimiento:" },
            4: { promptIntro: "Pip pregunta — ¿Por qué es valioso el juego?" },
            5: { promptIntro: "Verdadero o Falso — ¡La creatividad!" },
          },
        },
        "ep3-act2": {
          actLabel: "Escena 2: Kabir Ante la Puerta",
          steps: {
            0: { text: "Afuera, Kabir (10 años) mira tristemente la puerta cerrada: 'Quiero estudiar ciencia pero el portón está trabado'." },
            1: { text: "Tara muestra su insignia RTE 2009: '¡El Artículo 21A garantiza educación gratuita y obligatoria de los 6 a los 14 años!'" },
            2: { promptIntro: "Ayuda a Kabir a abrir la puerta de la escuela:" },
            3: { promptIntro: "¿Qué significa RTE?" },
            4: { promptIntro: "¡Rango de edad de la Ley RTE!" },
            5: { intro: "¡Toca las señales en la Puerta Dorada, Patio Creativo y Escritorio de Vidya!" },
          },
        },
        "ep3-act3": {
          actLabel: "Escena 3: En el Salón Iluminado",
          steps: {
            0: { text: "¡La puerta se abre! Kabir entra feliz mientras la Maestra Asha anima a todos a preguntar sin temor." },
            1: { intro: "¡Conecta los tres pilares educativos del reino!" },
            2: { promptIntro: "¿Por qué es tan importante la educación?" },
          },
        },
        "ep3-act4": {
          actLabel: "Escena 4: La Torre de la Campana",
          steps: {
            0: { text: "Gloop aparece en la torre con las dos preguntas finales para la insignia Buscador de Conocimiento." },
            1: { promptIntro: "Hábito de aprendizaje — ¿Se debe animar a preguntar?" },
            2: { promptIntro: "¡Último reto de la campana!" },
          },
        },
      },
    },
  },
  "my-voice-and-freedom": {
    hi: {
      episodeTitle: "इको प्लाज़ा का उत्सव",
      acts: {
        "ep4-act1": {
          actLabel: "दृश्य 1: स्कूल क्लब की समस्या",
          steps: {
            0: { text: "इको प्लाज़ा में छात्र चिंतित हैं: 'विज्ञान क्लब हमारे सुझाव सुने बिना ही बंद हो रहा है!'" },
            1: { text: "अर्जुन तारा को देखते हैं: 'बच्चे बात कर रहे हैं, लेकिन कोई उनकी बात नहीं सुन रहा। बच्चों की आवाज़ का क्या महत्व है?'" },
            2: { promptIntro: "अर्जुन और तारा की सहायता करें — सहभागिता का अर्थ क्या है?" },
            3: { promptIntro: "जब किसी का मत अलग हो तब हमें क्या करना चाहिए?" },
            4: { promptIntro: "सही या गलत — क्या बच्चों को राय व्यक्त करने से रोकना चाहिए?" },
          },
        },
        "ep4-act2": {
          actLabel: "दृश्य 2: इको प्लाज़ा मंच",
          steps: {
            0: { text: "विद्या घोषणा करती हैं: 'UNCRC अनुच्छेद 12 आपको सुने जाने का अधिकार देता है, और अनुच्छेद 13 अभिव्यक्ति की स्वतंत्रता!'" },
            1: { intro: "इको स्टेज, प्रसारण टॉवर और स्कूल मतपेटी का पता लगाएं!" },
            2: { promptIntro: "विद्या पूछती हैं — UNCRC की कौन सी धारा बच्चों की आवाज़ से जुड़ी है?" },
            3: { promptIntro: "अर्जुन पूछता है — सहभागिता का सही उदाहरण चुनें!" },
          },
        },
        "ep4-act3": {
          actLabel: "दृश्य 3: सम्मानजनक प्रसारण",
          steps: {
            0: { text: "बच्चे सम्मानजनक चर्चा आयोजित करते हैं—लेकिन पहले अच्छी टाउन हॉल बैठक के नियम क्रम में लगाएं!" },
            1: { intro: "इको टाउन हॉल नियम बनाएं! चरणों को ऊपर-नीचे कर सही क्रम में लगाएं।" },
            2: { promptIntro: "अभिव्यक्ति की स्वतंत्रता हमें क्या करने की अनुमति देती है?" },
            3: { promptIntro: "असहमति होने पर आप क्या करेंगे?" },
            4: { promptIntro: "संविधान प्रश्न — कौन सा अनुच्छेद अभिव्यक्ति की स्वतंत्रता देता है?" },
          },
        },
        "ep4-act4": {
          actLabel: "दृश्य 4: इको बेल समापन",
          steps: {
            0: { text: "स्कूल क्लब फिर से खुलता है! ग्लूप वॉयस चैंपियन बैज के लिए अंतिम दो प्रश्न पूछता है:" },
            1: { promptIntro: "सही या गलत — जिम्मेदारी की जांच!" },
            2: { promptIntro: "अंतिम अभिव्यक्ति प्रश्न!" },
          },
        },
      },
    },
    mr: {
      episodeTitle: "इको प्लाझाचा महोत्सव",
      acts: {
        "ep4-act1": {
          actLabel: "दृश्य १: शाळा क्लबचा पेच",
          steps: {
            0: { text: "इको प्लाझातील विद्यार्थी चिंतेत आहेत: 'आमच्या कल्पना न ऐकताच विज्ञान क्लब बंद केला जात आहे!'" },
            1: { text: "अर्जुन ताराकडे पाहतो: 'सर्व मुले बोलत आहेत, पण कोणीच एकमेकांचे ऐकत नाही. सहभाग म्हणजे नेमके काय?'" },
            2: { promptIntro: "अर्जुन व ताराला मदत करा — सहभाग म्हणजे काय?" },
            3: { promptIntro: "इतरांचे मत वेगळे असल्यास तुम्ही काय कराल?" },
            4: { promptIntro: "खरे की खोटे — मुलांनी कधीही मत मांडू नये का?" },
          },
        },
        "ep4-act2": {
          actLabel: "दृश्य २: इको प्लाझा मंच",
          steps: {
            0: { text: "विद्या सांगते: 'UNCRC कलम १२ तुम्हाला ऐकले जाण्याचा हक्क देते, आणि कलम १३ अभिव्यक्ती स्वातंत्र्य!'" },
            1: { intro: "इको मंच, प्रसारण मनोरा आणि शाळा मतपेटी तपासा!" },
            2: { promptIntro: "विद्या विचारते — ऐकले जाण्याच्या हक्काचे UNCRC कलम कोणते?" },
            3: { promptIntro: "अर्जुन विचारतो — सहभागाचे उत्तम उदाहरण निवडा!" },
          },
        },
        "ep4-act3": {
          actLabel: "दृश्य ३: आदरयुक्त चर्चासत्र",
          steps: {
            0: { text: "मुले आदरयुक्त चर्चासत्र आयोजित करतात—पण आधी चांगल्या टाउन हॉल सभेची पावले क्रमाने लावा!" },
            1: { intro: "आदरयुक्त टाउन हॉल तयार करा! पावले योग्य क्रमाने लावा." },
            2: { promptIntro: "अभिव्यक्ती स्वातंत्र्य काय परवानगी देते?" },
            3: { promptIntro: "कोणी तुमच्याशी असहमत असल्यास तुम्ही काय कराल?" },
            4: { promptIntro: "संविधानातील कोणते कलम भाषण व अभिव्यक्ती स्वातंत्र्य देते?" },
          },
        },
        "ep4-act4": {
          actLabel: "दृश्य ४: इको बेल समारोप",
          steps: {
            0: { text: "क्लब पुन्हा उत्साहाने सुरू होतो! व्हॉइस चॅम्पियन बॅजसाठी ग्लूप शेवटचे दोन प्रश्न विचारतो:" },
            1: { promptIntro: "खरे की खोटे — जबाबदारीची तपासणी!" },
            2: { promptIntro: "अंतिम अभिव्यक्ती प्रश्न!" },
          },
        },
      },
    },
    es: {
      episodeTitle: "Festival en la Plaza del Eco",
      acts: {
        "ep4-act1": {
          actLabel: "Escena 1: Misterio del Club Escolar",
          steps: {
            0: { text: "En la Plaza del Eco, los estudiantes están preocupados: '¡Quieren cerrar el club de ciencias sin pedirnos nuestra opinión!'" },
            1: { text: "Arjun pregunta a Tara: '¿Por qué es importante que escuchen nuestras ideas como niños?'" },
            2: { promptIntro: "Ayuda a Arjun — ¿Qué significa participar?" },
            3: { promptIntro: "¿Cómo debemos actuar cuando alguien opina distinto?" },
            4: { promptIntro: "Verdadero o Falso — ¿Los niños nunca deberían opinar?" },
          },
        },
        "ep4-act2": {
          actLabel: "Escena 2: Escenario Plaza del Eco",
          steps: {
            0: { text: "Vidya anuncia: '¡El Artículo 12 de la CDN asegura que te escuchen, y el Artículo 13 protege tu libertad de expresión!'" },
            1: { intro: "¡Explora el Escenario, la Torre de Radio y la Urna del Club!" },
            2: { promptIntro: "Vidya pregunta — ¿Qué artículo de la CDN protege el derecho a ser escuchado?" },
            3: { promptIntro: "Arjun pregunta — ¡Elige un buen ejemplo de participación!" },
          },
        },
        "ep4-act3": {
          actLabel: "Escena 3: Transmisión Respetuosa",
          steps: {
            0: { text: "Los estudiantes organizan un diálogo respetuoso. ¡Ordena primero las reglas del encuentro!" },
            1: { intro: "¡Ordena los pasos del Cabildo Respetuoso usando las flechas!" },
            2: { promptIntro: "¿Qué permite la libertad de expresión responsable?" },
            3: { promptIntro: "¿Qué haces si alguien está en desacuerdo contigo?" },
            4: { promptIntro: "¡Artículo constitucional sobre libertad de expresión!" },
          },
        },
        "ep4-act4": {
          actLabel: "Escena 4: Campana del Eco",
          steps: {
            0: { text: "¡El club reabre con alegría! Gloop trae dos preguntas finales para la insignia Campeón de la Voz:" },
            1: { promptIntro: "Verdadero o Falso — ¡Expresión con respeto!" },
            2: { promptIntro: "¡Última pregunta sobre libertad de expresión!" },
          },
        },
      },
    },
  },
  "my-family-equality-and-inclusion": {
    hi: {
      episodeTitle: "एकता ग्राम में अपनत्व का पुल",
      acts: {
        "ep5-act1": {
          actLabel: "दृश्य 1: सुरक्षित देखभाल कुटिया",
          steps: {
            0: { text: "समानता गांव में सारा शांत बैठी है: 'अगर घर या बाहर किसी बच्चे को सुरक्षित महसूस न हो, तो क्या मदद मिलती है?'" },
            1: { text: "तारा पास बैठती है: 'हर बच्चे को प्रेमपूर्ण पारिवारिक देखभाल का अधिकार है, और किशोर न्याय अधिनियम 2015 सुरक्षा सुनिश्चित करता है!'" },
            2: { promptIntro: "सारा जानना चाहती है — पारिवारिक देखभाल क्या देती है?" },
            3: { promptIntro: "अगर कोई बच्चा घर पर सुरक्षित न हो तो क्या करे?" },
            4: { promptIntro: "देखभाल और सुरक्षा का कानून पहचानें!" },
          },
        },
        "ep5-act2": {
          actLabel: "दृश्य 2: सुनहरा तराजू चौक",
          steps: {
            0: { text: "विद्या बताती हैं: 'सुनहरे तराजू को देखो! लिंग, भाषा, पृष्ठभूमि या दिव्यांगता से परे हर बच्चा समान सम्मान का हकदार है!'" },
            1: { intro: "एकता ग्राम देखें—सुरक्षित कुटिया, तराजू चौक और सुलभ रैंप!" },
            2: { promptIntro: "दैनिक जीवन में समानता के अधिकार का अर्थ क्या है?" },
            3: { promptIntro: "कानून के समक्ष समानता कौन सा संवैधानिक अनुच्छेद देता है?" },
            4: { promptIntro: "पिप को भेदभाव दिखता है — कौन सी स्थिति अन्यायपूर्ण भेदभाव है?" },
          },
        },
        "ep5-act3": {
          actLabel: "दृश्य 3: नेहा का विज्ञान मेला मंच",
          steps: {
            0: { text: "नेहा अपनी व्हीलचेयर पर विज्ञान मॉडल लेकर आती हैं—पर ऊंची सीढ़ियां रास्ता रोकती हैं! 'क्या मैं मेले में शामिल नहीं हो सकती?'" },
            1: { text: "तारा और शिक्षक मिलकर सुलभ रैंप लगाते हैं: 'समावेशन का अर्थ है बाधाएं हटाना ताकि हर बच्चा साथ चमक सके!'" },
            2: { promptIntro: "सही या गलत — क्या दिव्यांगता के कारण अवसर छीनने चाहिए?" },
            3: { promptIntro: "क्या व्हीलचेयर उपयोग करने वाले बच्चे को स्कूल की गतिविधि से बाहर रखना चाहिए?" },
            4: { intro: "समानता के सुनहरे तराजू को उसके कानूनी स्तंभ से मिलाएं!" },
          },
        },
        "ep5-act4": {
          actLabel: "दृश्य 4: एकता उत्सव द्वार",
          steps: {
            0: { text: "नेहा का मॉडल चमक उठता है! ग्लूप अंतिम दो समावेशन प्रश्न पूछता है:" },
            1: { promptIntro: "स्कूल और समाज में सच्चे समावेशन का अर्थ क्या है?" },
            2: { promptIntro: "भारत में दिव्यांग जनों के अधिकारों की रक्षा कौन सा कानून करता है?" },
          },
        },
      },
    },
    mr: {
      episodeTitle: "एकता गावातील आपुलकीचा पूल",
      acts: {
        "ep5-act1": {
          actLabel: "दृश्य १: सुरक्षित काळजी कुटी",
          steps: {
            0: { text: "समानता गावात सारा शांत बसली आहे: 'जर एखाद्या मुलाला घरात सुरक्षित वाटत नसेल, तर त्याला मदत मिळते का?'" },
            1: { text: "तारा तिला धीर देते: 'प्रत्येक मुलाला प्रेमळ काळजीचा हक्क आहे आणि बाल न्याय कायदा २०१५ संरक्षण देतो!'" },
            2: { promptIntro: "सारा विचारते — कौटुंबिक काळजी मुलांना काय देते?" },
            3: { promptIntro: "घरी असुरक्षित वाटल्यास मुलाने काय करावे?" },
            4: { promptIntro: "मुलांची काळजी आणि संरक्षणाचा कायदा ओळखा!" },
          },
        },
        "ep5-act2": {
          actLabel: "दृश्य २: सुवर्ण तराजू चौक",
          steps: {
            0: { text: "विद्या समजावते: 'समान तराजू पहा! जात, भाषा, लिंग किंवा दिव्यांगत्वापलीकडे प्रत्येक मुलाला समान सन्मान हवा!'" },
            1: { intro: "सुरक्षित कुटी, तराजू चौक आणि सुलभ रॅम्पचे संकेत शोधा!" },
            2: { promptIntro: "समानतेचा अर्थ काय?" },
            3: { promptIntro: "कायद्यापुढे समानता कोणते कलम देते?" },
            4: { promptIntro: "भेदभावाचे उदाहरण ओळखा!" },
          },
        },
        "ep5-act3": {
          actLabel: "दृश्य ३: नेहाचा विज्ञान मंच",
          steps: {
            0: { text: "नेहा व्हीलचेअरवर विज्ञान प्रकल्प घेऊन येते—पण पायऱ्या अडथळा ठरतात! 'मी स्पर्धेत भाग घेऊ शकेन का?'" },
            1: { text: "तारा आणि मित्र मिळून सुलभ रॅम्प बसवतात: 'समावेशन म्हणजे अडथळे दूर करून प्रत्येकाला संधी देणे!'" },
            2: { promptIntro: "खरे की खोटे — दिव्यांगत्वामुळे संधी नाकाराव्यात का?" },
            3: { promptIntro: "व्हीलचेअर वापरणाऱ्या मुलाला उपक्रमातून वगळावे का?" },
            4: { intro: "समानतेच्या तराजूला योग्य कायदेशीर स्तंभाशी जोडा!" },
          },
        },
        "ep5-act4": {
          actLabel: "दृश्य ४: एकता उत्सव द्वार",
          steps: {
            0: { text: "नेहाचा प्रयोग यशस्वी होतो! इक्वॅलिटी हिरो बॅजसाठी ग्लूप शेवटचे दोन प्रश्न विचारतो:" },
            1: { promptIntro: "समावेशन (Inclusion) म्हणजे काय?" },
            2: { promptIntro: "दिव्यांग व्यक्तींच्या हक्कांचे संरक्षण कोणता कायदा करतो?" },
          },
        },
      },
    },
    es: {
      episodeTitle: "El Puente de Pertenencia en la Aldea de la Igualdad",
      acts: {
        "ep5-act1": {
          actLabel: "Escena 1: Cabaña de Cuidado Seguro",
          steps: {
            0: { text: "Sara pregunta suavemente: 'Si un niño no se siente seguro en casa, ¿existe algún sistema que lo proteja?'" },
            1: { text: "Tara responde: 'Todo niño merece cuidado y amor, y la Ley de Justicia Juvenil 2015 protege a quienes lo necesitan'." },
            2: { promptIntro: "Sara pregunta — ¿Qué brinda el cuidado familiar?" },
            3: { promptIntro: "¿Qué debe hacer un niño si no se siente seguro en casa?" },
            4: { promptIntro: "¡Identifica la ley de cuidado y protección infantil!" },
          },
        },
        "ep5-act2": {
          actLabel: "Escena 2: Plaza de la Balanza Dorada",
          steps: {
            0: { text: "Vidya señala la balanza: '¡Todo niño—sin importar género, origen o discapacidad—merece igual respeto y dignidad!'" },
            1: { intro: "¡Explora la Cabaña, la Balanza Dorada y la Rampa de Unidad!" },
            2: { promptIntro: "¿Qué significa igualdad en la vida cotidiana?" },
            3: { promptIntro: "¿Qué artículo constitucional garantiza igualdad ante la ley?" },
            4: { promptIntro: "Pip detecta injusticia — ¿Cuál es un ejemplo de discriminación?" },
          },
        },
        "ep5-act3": {
          actLabel: "Escena 3: Escenario Científico de Neha",
          steps: {
            0: { text: "Neha llega en su silla de ruedas con su volcán científico, pero las escaleras bloquean el escenario." },
            1: { text: "Tara y sus amigos colocan una rampa segura: '¡Inclusión es eliminar barreras para que todos brillen juntos!'" },
            2: { promptIntro: "Verdadero o Falso — ¿Debe una discapacidad negar oportunidades?" },
            3: { promptIntro: "¿Debe excluirse a un niño en silla de ruedas de las actividades?" },
            4: { intro: "¡Equilibra la Balanza Dorada conectando cada derecho con su ley!" },
          },
        },
        "ep5-act4": {
          actLabel: "Escena 4: Puerta de la Unidad",
          steps: {
            0: { text: "¡El volcán de Neha brilla con chispas doradas! Gloop lanza los dos últimos retos de inclusión:" },
            1: { promptIntro: "¿Qué significa la verdadera inclusión?" },
            2: { promptIntro: "¿Qué ley protege los derechos y accesibilidad de personas con discapacidad?" },
          },
        },
      },
    },
  },
  "my-play-and-privacy": {
    hi: {
      episodeTitle: "पतंगें और क्रिस्टल पासवर्ड तिजोरी",
      acts: {
        "ep6-act1": {
          actLabel: "दृश्य 1: आसमानी पतंग मैदान",
          steps: {
            0: { text: "पतंग मैदान पर रिया किताबों के बीच बैठी सोच रही है: 'मुझे लगा बैडमिंटन खेलना समय की बर्बादी है... क्या सिर्फ पढ़ना ही चाहिए?'" },
            1: { text: "तारा मुस्कुराती हैं और पिप पतंग उड़ाता है: 'खेल समय की बर्बादी नहीं है! UNCRC अनुच्छेद 31 हर बच्चे को खेल, आराम और मनोरंजन का अधिकार देता है!'" },
            2: { promptIntro: "तारा पूछती हैं — बच्चों के लिए खेल और मनोरंजन क्यों महत्वपूर्ण हैं?" },
            3: { promptIntro: "रिया अपना बैडमिंटन रैकेट उठाती है! इनमें से कौन स्वस्थ मनोरंजन है?" },
            4: { promptIntro: "UNCRC का कौन सा अनुच्छेद बच्चों के आराम और खेलने के अधिकार से जुड़ा है?" },
            5: { promptIntro: "सही या गलत — पढ़ाई के साथ-साथ आराम भी उतना ही जरूरी है!" },
            6: { promptIntro: "टीम खेल साथ खेलने से बच्चे कौन से उपयोगी कौशल सीखते हैं?" },
          },
        },
        "ep6-act2": {
          actLabel: "दृश्य 2: क्रिस्टल पासवर्ड तिजोरी",
          steps: {
            0: { text: "वेधशाला में आन्या के टैबलेट पर संदेश आता है: 'अरे तारा! एक अनजान व्यक्ति इनाम के बदले मेरा पासवर्ड और घर का पता मांग रहा है!'" },
            1: { text: "तारा तुरंत रोकती हैं: 'रुक जाओ आन्या! पासवर्ड, घर का पता और निजी फोटो क्रिस्टल निजता तिजोरी में गुप्त रहने चाहिए!'" },
            2: { intro: "प्ले एंड प्राइवेसी पीक्स खोजें—पतंग मैदान, क्रिस्टल पासवर्ड तिजोरी और अभिभावक घंटी पर टैप करें!" },
            3: { promptIntro: "आन्या पूछती हैं — किस व्यक्तिगत जानकारी को गुप्त रखना चाहिए?" },
            4: { promptIntro: "अगर कोई ऑनलाइन आपका पासवर्ड मांगे तो तुरंत क्या करें?" },
            5: { promptIntro: "पिप ताला जांचता है! कौन सी आदत स्मार्ट ऑनलाइन सुरक्षा नियम है?" },
          },
        },
        "ep6-act3": {
          actLabel: "दृश्य 3: तिजोरी रक्षक चुनौती",
          steps: {
            0: { text: "आन्या संदिग्ध खाते को ब्लॉक कर अपने माता-पिता को बताती है! अब ग्लूप तिजोरी मिनी-गेम और अंतिम ताला खोलता है!" },
            1: { intro: "क्रिस्टल निजता तिजोरी की रक्षा करें! केवल खेल व निजता की सुरक्षित आदतें चुनें।" },
            2: { promptIntro: "सही या गलत — क्या ऑनलाइन विवरण साझा करने से पहले हमेशा सावधानी से सोचना चाहिए?" },
            3: { promptIntro: "अंतिम तिजोरी ताला! कौन सा भारतीय कानून डिजिटल व्यक्तिगत डेटा की रक्षा करता है?" },
          },
        },
      },
    },
    mr: {
      episodeTitle: "पतंग आणि क्रिस्टल पासवर्ड तिजोरी",
      acts: {
        "ep6-act1": {
          actLabel: "दृश्य १: आकाशातले पतंग मैदान",
          steps: {
            0: { text: "पतंग मैदानावर रिया पुस्तकांभोवती बसून विचार करतेय: 'मला वाटले बॅडमिंटन खेळणे वेळेचा अपव्यय आहे... मी फक्त अभ्यासच करावा का?'" },
            1: { text: "तारा हसत समजावते: 'खेळ वेळेचा अपव्यय नाही! UNCRC कलम ३१ तुम्हाला खेळ, विश्रांती आणि मनोरंजनाचा हक्क देते!'" },
            2: { promptIntro: "तारा विचारते — मुलांसाठी खेळ आणि मनोरंजन का महत्त्वाचे आहे?" },
            3: { promptIntro: "रिया बॅडमिंटन रॅकेट उचलते! आरोग्यदायी मनोरंजनाचे उदाहरण निवडा!" },
            4: { promptIntro: "UNCRC चे कोणते कलम खेळ व विश्रांतीचा हक्क मान्य करते?" },
            5: { promptIntro: "खरे की खोटे — अभ्यास आणि उपक्रमांसोबत विश्रांतीही तितकीच आवश्यक आहे का?" },
            6: { promptIntro: "सांघिक खेळ खेळून मुले कोणती कौशल्ये शिकतात?" },
          },
        },
        "ep6-act2": {
          actLabel: "दृश्य २: क्रिस्टल पासवर्ड तिजोरी",
          steps: {
            0: { text: "आन्याच्या टॅबलेटवर संदेश येतो: 'तारा! एक अनोळखी व्यक्ती ऑनलाइन माझा पासवर्ड आणि घरचा पत्ता मागत आहे!'" },
            1: { text: "तारा लगेच थांबवते: 'थांब आन्या! पासवर्ड, घरचा पत्ता आणि खाजगी फोटो क्रिस्टल तिजोरीत गुप्त ठेवायला हवेत!'" },
            2: { intro: "पतंग मैदान, क्रिस्टल पासवर्ड तिजोरी आणि पालक घंटा यावर टॅप करून सर्व सुराग शोधा!" },
            3: { promptIntro: "आन्या विचारते — कोणती वैयक्तिक माहिती खाजगी ठेवली पाहिजे?" },
            4: { promptIntro: "ऑनलाइन कोणी पासवर्ड मागितल्यास तुम्ही काय कराल?" },
            5: { promptIntro: "पिप तिजोरीचे कुलूप तपासतो! ऑनलाइन सुरक्षिततेची चांगली सवय कोणती?" },
          },
        },
        "ep6-act3": {
          actLabel: "दृश्य ३: तिजोरी रक्षक आव्हान",
          steps: {
            0: { text: "आन्या त्या संशयास्पद खात्याला ब्लॉक करून पालकांना सांगते! आता ग्लूप अंतिम तिजोरीचे आव्हान उघडतो!" },
            1: { intro: "क्रिस्टल निजता तिजोरीचे रक्षण करा! फक्त सुरक्षित सवयी निवडा." },
            2: { promptIntro: "खरे की खोटे — वैयक्तिक माहिती शेअर करण्यापूर्वी विचार करावा का?" },
            3: { promptIntro: "अंतिम कुलूप! डिजिटल वैयक्तिक डेटा संरक्षणासाठी भारतीय कायदा कोणता?" },
          },
        },
      },
    },
    es: {
      episodeTitle: "Cometas y la Bóveda de Cristal",
      acts: {
        "ep6-act1": {
          actLabel: "Escena 1: Pradera de Cometas",
          steps: {
            0: { text: "En la pradera, Riya duda rodeada de libros: 'Pensé que jugar bádminton era perder tiempo... ¿solo debería estudiar?'" },
            1: { text: "Tara ríe cálidamente mientras Pip persigue una cometa: '¡Jugar NO es perder tiempo! El Artículo 31 de la CDN protege tu derecho al juego y descanso'." },
            2: { promptIntro: "Tara pregunta — ¿Por qué es tan valioso jugar?" },
            3: { promptIntro: "¡Riya toma su raqueta! ¿Cuál es una recreación saludable?" },
            4: { promptIntro: "¿Qué artículo de la CDN reconoce el descanso, juego y recreación?" },
            5: { promptIntro: "Verdadero o Falso — ¡Los niños necesitan descanso además de estudiar!" },
            6: { promptIntro: "¿Qué valiosas habilidades enseñan los deportes en equipo?" },
          },
        },
        "ep6-act2": {
          actLabel: "Escena 2: La Bóveda de Contraseñas",
          steps: {
            0: { text: "Suena la tableta de Aanya: '¡Tara! Un extraño en línea pide mi contraseña y dirección para enviarme un premio sorpresa!'" },
            1: { text: "Tara la detiene de inmediato: '¡Alto ahí, Aanya! Piensa antes de compartir: ¡contraseñas y direcciones van bajo llave en la Bóveda!'" },
            2: { intro: "¡Explora las Cumbres tocando la Pradera de Cometas, la Bóveda y la Campana Guardiana!" },
            3: { promptIntro: "Aanya pregunta — ¿Qué datos deben mantenerse privados?" },
            4: { promptIntro: "Si alguien en línea te pide tu contraseña, ¿qué haces de inmediato?" },
            5: { promptIntro: "¡Pip revisa el candado! ¿Qué hábito es seguro en línea?" },
          },
        },
        "ep6-act3": {
          actLabel: "Escena 3: Reto Guardián de la Bóveda",
          steps: {
            0: { text: "¡Aanya bloquea la cuenta sospechosa y avisa a sus padres! Ahora Gloop abre el minijuego y el último candado." },
            1: { intro: "¡Protege la Bóveda seleccionando SOLO los hábitos seguros de Juego y Privacidad!" },
            2: { promptIntro: "Verdadero o Falso — ¿Hay que pensar antes de compartir datos en línea?" },
            3: { promptIntro: "¡Último candado! ¿Qué ley protege los datos personales digitales en India?" },
          },
        },
      },
    },
  },
};

export function getLocalizedEpisodeScript(slug, lang = "en", baseScript) {
  if (!baseScript || lang === "en") return baseScript;
  const tr = EPISODE_TRANSLATIONS[slug]?.[lang];
  if (!tr) return baseScript;

  return {
    ...baseScript,
    episodeTitle: tr.episodeTitle || baseScript.episodeTitle,
    acts: (baseScript.acts || []).map((act) => {
      const actTr = tr.acts?.[act.id];
      if (!actTr) return act;
      return {
        ...act,
        actLabel: actTr.actLabel || act.actLabel,
        steps: (act.steps || []).map((step, sIdx) => {
          const stTr = actTr.steps?.[sIdx];
          if (!stTr) return step;
          return {
            ...step,
            text: stTr.text ?? step.text,
            intro: stTr.intro ?? step.intro,
            promptIntro: stTr.promptIntro ?? step.promptIntro,
          };
        }),
      };
    }),
  };
}

export const REALM_INTERACTIVE_TRANSLATIONS = {
  "my-safety-and-identity": {
    hi: {
      hotspots: {
        watchtower: { label: "रेंजर वॉचटावर", clue: "POCSO अधिनियम 2012 और बालश्रम निषेध कानून बच्चों को सभी प्रकार के नुकसान और शोषण से बचाते हैं।" },
        "scroll-tree": { label: "जन्म पंजीकरण पत्र", clue: "जन्म और मृत्यु पंजीकरण अधिनियम 1969 जन्म का कानूनी रिकॉर्ड बनाता है, जिससे स्कूल और स्वास्थ्य सुविधाएं मिलती हैं।" },
        "lantern-post": { label: "विश्वसनीय वयस्क बीकन", clue: "यदि आप कभी असुरक्षित महसूस करें, तो तुरंत माता-पिता, शिक्षक या विश्वसनीय वयस्क को बताएं—यह कभी बच्चे की गलती नहीं होती!" },
      },
      miniGame: {
        title: "ढाल को कानूनी सुरक्षा से मिलाएं!",
        instruction: "बच्चों के सुरक्षा और पहचान के अधिकारों की रक्षा करने वाले कानून से हर स्थिति को जोड़ें।",
        pairs: {
          p1: { left: "बच्चे को खतरनाक कारखाने में काम के लिए मजबूर करना", right: "बालश्रम निषेध अधिनियम, 1986" },
          p2: { left: "नवजात शिशु का आधिकारिक नाम व जन्मतिथि दर्ज करना", right: "जन्म एवं मृत्यु पंजीकरण अधिनियम, 1969" },
          p3: { left: "बच्चों को दुर्व्यवहार और उत्पीड़न से बचाना", right: "POCSO अधिनियम, 2012" },
        },
      },
    },
    mr: {
      hotspots: {
        watchtower: { label: "रेंजर टेहळणी बुरूज", clue: "POCSO कायदा २०१२ आणि बालमजुरी बंदी कायदा मुलांचे सर्व प्रकारच्या शोषणापासून संरक्षण करतात." },
        "scroll-tree": { label: "जन्म नोंदणी खलिता", clue: "जन्म व मृत्यू नोंदणी कायदा १९६९ मुलाच्या जन्माची कायदेशीर नोंद करतो, ज्यामुळे शिक्षण व आरोग्य सेवा मिळतात." },
        "lantern-post": { label: "विश्वासू प्रौढ दिवा", clue: "कधीही असुरक्षित वाटल्यास पालक, शिक्षक किंवा विश्वासू प्रौढ व्यक्तीला सांगा—यात मुलाची कधीही चूक नसते!" },
      },
      miniGame: {
        title: "सुरक्षा ढाल योग्य कायद्याशी जोडा!",
        instruction: "बालकांचे सुरक्षा आणि ओळखीचे हक्क जपणाऱ्या कायद्याशी प्रत्येक प्रसंग जोडा.",
        pairs: {
          p1: { left: "मुलाला धोकादायक कारखान्यात काम करायला लावणे", right: "बालमजुरी बंदी कायदा, १९८६" },
          p2: { left: "नवजात बालकाचे अधिकृत नाव आणि जन्मतारीख नोंदवणे", right: "जन्म व मृत्यू नोंदणी कायदा, १९६९" },
          p3: { left: "मुलांचे छळ आणि अत्याचारापासून संरक्षण करणे", right: "POCSO कायदा, २०१२" },
        },
      },
    },
    es: {
      hotspots: {
        watchtower: { label: "Torre Vigilante", clue: "La Ley POCSO 2012 y las leyes contra el trabajo infantil protegen a los niños de daños y explotación." },
        "scroll-tree": { label: "Pergamino de Nacimiento", clue: "El registro oficial otorga reconocimiento legal para acceder a la escuela y atención médica." },
        "lantern-post": { label: "Faro del Adulto de Confianza", clue: "Si te sientes inseguro, cuéntalo de inmediato a tus padres o maestros: ¡nunca es culpa del niño!" },
      },
      miniGame: {
        title: "¡Une el Escudo con su Protección Legal!",
        instruction: "Conecta cada situación con la ley que protege los derechos de seguridad e identidad.",
        pairs: {
          p1: { left: "Un niño obligado a trabajar en una fábrica peligrosa", right: "Ley contra el Trabajo Infantil, 1986" },
          p2: { left: "Registrar el nombre oficial y nacimiento de un bebé", right: "Ley de Registro de Nacimientos, 1969" },
          p3: { left: "Proteger a los niños del abuso y el acoso", right: "Ley POCSO, 2012" },
        },
      },
    },
  },
  "my-life-and-wellbeing": {
    hi: {
      hotspots: {
        lighthouse: { label: "केयर लाइटहाउस", clue: "अनुच्छेद 21 जीवन के अधिकार की रक्षा करता है, और राष्ट्रीय स्वास्थ्य मिशन व टीकाकरण बच्चों को स्वस्थ रखते हैं।" },
        orchard: { label: "इंद्रधनुषी फलों का बाग", clue: "राष्ट्रीय खाद्य सुरक्षा अधिनियम 2013 और पीएम पोषण बच्चों को पौष्टिक भोजन प्रदान करते हैं।" },
        spring: { label: "शुद्ध जल झरना", clue: "स्वच्छ पेयजल बीमारियों से बचाता है—जल जीवन मिशन गांव-गांव सुरक्षित पानी पहुंचाता है।" },
      },
      miniGame: {
        title: "हेल्दी एक्सप्लोरर किट पैक करें!",
        instruction: "बच्चों के स्वस्थ और सुरक्षित रहने के लिए 3 सबसे बेहतर विकल्प चुनें।",
        items: {
          s1: "ताजे फल और संतुलित भोजन",
          s2: "शुद्ध और फ़िल्टर किया पीने का पानी",
          s3: "बुखार आने पर डॉक्टर से बचना",
          s4: "खाने से पहले हाथ धोना",
          s5: "रोज़ केवल पैकेट चिप्स खाना",
        },
      },
    },
    mr: {
      hotspots: {
        lighthouse: { label: "आरोग्य दीपगृह", clue: "कलम २१ जगण्याच्या हक्काचे रक्षण करते, तर राष्ट्रीय आरोग्य अभियान आणि लसीकरण मुलांना निरोगी ठेवते." },
        orchard: { label: "फळबाग", clue: "राष्ट्रीय अन्न सुरक्षा कायदा २०१३ आणि शालेय पोषण आहारामुळे मुलांना पौष्टिक अन्न मिळते." },
        spring: { label: "शुद्ध पाण्याचा झरा", clue: "स्वच्छ पाणी आजार रोखते—जल जीवन मिशन गावांमध्ये सुरक्षित पिण्याचे पाणी पोहोचवते." },
      },
      miniGame: {
        title: "आरोग्यदायी शोधक किट भरा!",
        instruction: "मुलांना निरोगी आणि सुरक्षित ठेवणाऱ्या ३ सर्वोत्तम सवयी निवडा.",
        items: {
          s1: "ताजी फळे आणि संतुलित आहार",
          s2: "स्वच्छ आणि गाळलेले पिण्याचे पाणी",
          s3: "ताप आल्यावर डॉक्टरांकडे जाणे टाळणे",
          s4: "जेवणापूर्वी हात स्वच्छ धुणे",
          s5: "दररोज फक्त पॅकेट चिप्स खाणे",
        },
      },
    },
    es: {
      hotspots: {
        lighthouse: { label: "Faro del Cuidado", clue: "El Artículo 21 protege la vida, y la Misión Nacional de Salud junto con las vacunas mantienen sanos a los niños." },
        orchard: { label: "Huerto Arcoíris", clue: "La Ley de Seguridad Alimentaria 2013 asegura alimentos nutritivos para crecer fuerte." },
        spring: { label: "Manantial Puro", clue: "El agua limpia previene enfermedades; la Misión Jal Jeevan lleva agua potable a las comunidades." },
      },
      miniGame: {
        title: "¡Empaca la Mochila Saludable!",
        instruction: "Elige las 3 mejores opciones que mantienen a los niños sanos y fuertes.",
        items: {
          s1: "Frutas frescas y comida balanceada",
          s2: "Agua potable limpia y filtrada",
          s3: "Evitar al médico con fiebre",
          s4: "Lavarse las manos antes de comer",
          s5: "Comer solo frituras todo el día",
        },
      },
    },
  },
  "my-learning-and-growth": {
    hi: {
      hotspots: {
        "academy-gate": { label: "RTE सुनहरा द्वार", clue: "अनुच्छेद 21A और RTE अधिनियम 2009 6–14 वर्ष के हर बच्चे को मुफ्त और अनिवार्य शिक्षा देते हैं।" },
        "art-studio": { label: "सृजनशील आंगन", clue: "विकास में पढ़ाई के साथ खेल, कला, संगीत और टीम वर्क भी शामिल हैं।" },
        "owl-desk": { label: "विद्या की ज्ञान डेस्क", clue: "कक्षा में प्रश्न पूछें—जब पढ़ाई कठिन लगे तो हमेशा शिक्षक से सहायता मांगें!" },
      },
      miniGame: {
        title: "शिक्षा राज्य के स्तंभ खोलें!",
        instruction: "प्रत्येक शैक्षिक लक्ष्य को उसके कानूनी अधिकार या कार्यक्रम से जोड़ें।",
        pairs: {
          e1: { left: "6–14 वर्ष के बच्चों के लिए मुफ्त स्कूली शिक्षा", right: "RTE अधिनियम, 2009" },
          e2: { left: "प्रारंभिक बाल देखभाल एवं पोषण सहायता", right: "ICDS कार्यक्रम" },
          e3: { left: "चित्रकला, खेल, विज्ञान और टीम वर्क", right: "समग्र विकास (NEP 2020)" },
        },
      },
    },
    mr: {
      hotspots: {
        "academy-gate": { label: "RTE सुवर्णद्वार", clue: "कलम २१A आणि RTE कायदा २००९ ६ ते १४ वर्षांच्या प्रत्येक मुलाला मोफत व सक्तीचे शिक्षण देतात." },
        "art-studio": { label: "कला अंगण", clue: "विकासामध्ये केवळ परीक्षाच नव्हे तर खेळ, कला, संगीत आणि संघभावना यांचाही समावेश असतो." },
        "owl-desk": { label: "विद्याचे ज्ञानपीठ", clue: "वर्गात जिज्ञासेने प्रश्न विचारा—शिकताना अडचण आल्यास नेहमी शिक्षकांची मदत घ्या!" },
      },
      miniGame: {
        title: "शिक्षण राज्याचे आधारस्तंभ उघडा!",
        instruction: "प्रत्येक शिक्षण उद्दिष्ट त्याच्या कायदेशीर हक्काशी किंवा कार्यक्रमाशी जोडा.",
        pairs: {
          e1: { left: "६–१४ वयोगटातील मुलांसाठी मोफत शिक्षण", right: "RTE कायदा, २००९" },
          e2: { left: "बाल संगोपन आणि पोषण सहाय्य", right: "ICDS कार्यक्रम" },
          e3: { left: "चित्रकला, खेळ, विज्ञान आणि सहकार्य", right: "सर्वांगीण विकास (NEP 2020)" },
        },
      },
    },
    es: {
      hotspots: {
        "academy-gate": { label: "Puerta Dorada RTE", clue: "El Artículo 21A y la Ley RTE 2009 aseguran educación gratuita y obligatoria de 6 a 14 años." },
        "art-studio": { label: "Patio Creativo", clue: "El desarrollo integral combina arte, deportes, amistad y aprendizaje." },
        "owl-desk": { label: "Escritorio de Vidya", clue: "¡Haz preguntas en clase y pide orientación a tu maestro cuando algo sea difícil!" },
      },
      miniGame: {
        title: "¡Desbloquea los Pilares del Reino!",
        instruction: "Conecta cada meta educativa con su ley o programa de apoyo.",
        pairs: {
          e1: { left: "Educación gratuita de los 6 a los 14 años", right: "Ley RTE, 2009" },
          e2: { left: "Cuidado infantil temprano y nutrición", right: "Programa ICDS" },
          e3: { left: "Dibujo, deportes, ciencia y cooperación", right: "Desarrollo Integral (NEP 2020)" },
        },
      },
    },
  },
  "my-voice-and-freedom": {
    hi: {
      hotspots: {
        "echo-stage": { label: "इको स्टेज", clue: "UNCRC अनुच्छेद 12 बच्चों को उनसे जुड़े मामलों में अपनी राय रखने और सुने जाने का अधिकार देता है!" },
        "radio-tower": { label: "प्रसारण टॉवर", clue: "अनुच्छेद 19(1)(a) और UNCRC अनुच्छेद 13 शांतिपूर्ण, सम्मानजनक अभिव्यक्ति की स्वतंत्रता देते हैं।" },
        "club-board": { label: "स्कूल क्लब मतपेटी", clue: "अच्छे विचारों से असहमति होने पर भी सम्मानपूर्वक सुनना सच्ची सहभागिता है।" },
      },
      miniGame: {
        title: "सम्मानजनक टाउन हॉल बनाएं!",
        instruction: "निष्पक्ष चर्चा के इन 4 चरणों को ऊपर से नीचे सही क्रम में सजाएं।",
        steps: [
          "जब दूसरे अपने विचार साझा करें तो शांति से सुनें",
          "अपने विचार स्पष्ट और विनम्रता से व्यक्त करें",
          "बिना मज़ाक उड़ाए सभी के सुझावों पर विचार करें",
          "मिलकर एक न्यायसंगत योजना पर सहमत हों",
        ],
      },
    },
    mr: {
      hotspots: {
        "echo-stage": { label: "इको मंच", clue: "UNCRC कलम १२ मुलांना त्यांच्याशी संबंधित निर्णयांमध्ये मत मांडण्याचा हक्क देते!" },
        "radio-tower": { label: "प्रसारण मनोरा", clue: "कलम १९(१)(a) आणि UNCRC कलम १३ जबाबदारीने अभिव्यक्तीचे स्वातंत्र्य देतात." },
        "club-board": { label: "शाळा क्लब मतपेटी", clue: "मतभेद असले तरी इतरांचे म्हणणे आदराने ऐकणे हा खरा सहभाग आहे." },
      },
      miniGame: {
        title: "आदरयुक्त टाउन हॉल तयार करा!",
        instruction: "निष्पक्ष चर्चेच्या या ४ पायऱ्या वरपासून खालपर्यंत योग्य क्रमाने लावा.",
        steps: [
          "इतरांचे विचार मांडताना शांतपणे ऐका",
          "तुमचे विचार स्पष्ट आणि नम्रपणे मांडा",
          "कोणालाही न चिडवता सर्वांच्या सूचनांचा विचार करा",
          "मिळून एका योग्य योजनेवर सहमत व्हा",
        ],
      },
    },
    es: {
      hotspots: {
        "echo-stage": { label: "Escenario del Eco", clue: "¡El Artículo 12 de la CDN asegura que la opinión de los niños sea escuchada en asuntos que les afectan!" },
        "radio-tower": { label: "Torre de Radio", clue: "El Artículo 19(1)(a) y el Artículo 13 de la CDN protegen la expresión respetuosa." },
        "club-board": { label: "Urna Escolar", clue: "Participar significa proponer ideas con amabilidad y escuchar aunque pensemos distinto." },
      },
      miniGame: {
        title: "¡Construye el Cabildo Respetuoso!",
        instruction: "Ordena estos 4 pasos de una asamblea justa de arriba hacia abajo.",
        steps: [
          "Escuchar en silencio mientras los demás hablan",
          "Expresar tus propias ideas con claridad y respeto",
          "Valorar las sugerencias de todos sin burlarse",
          "Acordar juntos un plan justo para el grupo",
        ],
      },
    },
  },
  "my-family-equality-and-inclusion": {
    hi: {
      hotspots: {
        "family-hearth": { label: "सुरक्षित देखभाल कुटिया", clue: "हर बच्चा सुरक्षित और स्नेहपूर्ण देखभाल का हकदार है—किशोर न्याय अधिनियम 2015 सहायता प्रदान करता है।" },
        "scales-plaza": { label: "सुनहरा तराजू चौक", clue: "अनुच्छेद 14 व 15 भेदभाव के बिना कानून के समक्ष समानता की गारंटी देते हैं।" },
        "ramp-bridge": { label: "सुलभ एकता रैंप", clue: "RPwD अधिनियम 2016 दिव्यांग बच्चों के लिए समान अवसर और सुलभ स्कूल सुनिश्चित करता है!" },
      },
      miniGame: {
        title: "समानता का सुनहरा तराजू संतुलित करें!",
        instruction: "प्रत्येक समानता अधिकार को उसके संवैधानिक या कानूनी आधार से जोड़ें।",
        pairs: {
          eq1: { left: "कानून के समक्ष हर बच्चे को समान सुरक्षा", right: "अनुच्छेद 14 व अनुच्छेद 15" },
          eq2: { left: "सुलभ कक्षाएं और समान खेल अवसर", right: "RPwD अधिनियम, 2016" },
          eq3: { left: "सुरक्षित पारिवारिक देखभाल की व्यवस्था", right: "किशोर न्याय अधिनियम, 2015" },
        },
      },
    },
    mr: {
      hotspots: {
        "family-hearth": { label: "सुरक्षित काळजी कुटी", clue: "प्रत्येक मुलाला सुरक्षित व प्रेमळ काळजी मिळण्याचा हक्क आहे—बाल न्याय कायदा २०१५ संरक्षण देतो." },
        "scales-plaza": { label: "सुवर्ण तराजू चौक", clue: "कलम १४ व १५ भेदभावाशिवाय कायद्यापुढे समानतेची हमी देतात." },
        "ramp-bridge": { label: "सुलभ एकता रॅम्प", clue: "RPwD कायदा २०१६ दिव्यांग मुलांसाठी सुलभ शाळा आणि समान संधी सुनिश्चित करतो!" },
      },
      miniGame: {
        title: "समानतेचा सुवर्ण तराजू संतुलित करा!",
        instruction: "प्रत्येक समानतेचा हक्क त्याच्या कायदेशीर आधाराशी जोडा.",
        pairs: {
          eq1: { left: "कायद्यापुढे प्रत्येक मुलाला समान संरक्षण", right: "कलम १४ व कलम १५" },
          eq2: { left: "सुलभ वर्ग आणि समान क्रीडा संधी", right: "RPwD कायदा, २०१६" },
          eq3: { left: "असुरक्षित परिस्थितीत सुरक्षित काळजी व्यवस्था", right: "बाल न्याय कायदा, २०१५" },
        },
      },
    },
    es: {
      hotspots: {
        "family-hearth": { label: "Cabaña Segura", clue: "La Ley de Justicia Juvenil 2015 protege el cuidado de niños cuando no están seguros en casa." },
        "scales-plaza": { label: "Plaza de la Balanza", clue: "Los Artículos 14 y 15 garantizan igualdad ante la ley sin discriminación." },
        "ramp-bridge": { label: "Rampa de Unidad", clue: "¡La Ley RPwD 2016 asegura inclusión, accesibilidad escolar y oportunidades iguales!" },
      },
      miniGame: {
        title: "¡Equilibra la Balanza de la Igualdad!",
        instruction: "Conecta cada derecho de igualdad con su pilar constitucional o legal.",
        pairs: {
          eq1: { left: "Protección igualitaria ante la ley", right: "Artículos 14 y 15" },
          eq2: { left: "Aulas accesibles y deporte inclusivo", right: "Ley RPwD, 2016" },
          eq3: { left: "Sistema seguro de cuidado infantil", right: "Ley de Justicia Juvenil, 2015" },
        },
      },
    },
  },
  "my-play-and-privacy": {
    hi: {
      hotspots: {
        "kite-meadow": { label: "पतंग मैदान", clue: "UNCRC अनुच्छेद 31 हर बच्चे के आराम, खेल और रचनात्मकता के अधिकार को मान्यता देता है!" },
        "crystal-vault": { label: "क्रिस्टल पासवर्ड तिजोरी", clue: "भारत का डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम 2023 बच्चों के ऑनलाइन डेटा की रक्षा करता है—पासवर्ड कभी साझा न करें।" },
        "alert-bell": { label: "अभिभावक घंटी", clue: "यदि कोई अनजान व्यक्ति ऑनलाइन पासवर्ड या पता मांगे—तुरंत रुकें, ब्लॉक करें और माता-पिता को बताएं!" },
      },
      miniGame: {
        title: "क्रिस्टल निजता तिजोरी की रक्षा करें!",
        instruction: "केवल वे सुरक्षित आदतें चुनें जो खेल और निजता के अधिकार की रक्षा करती हैं।",
        items: {
          pp1: "अजनबियों से पासवर्ड गुप्त रखना",
          pp2: "पढ़ाई के साथ बाहरी खेल और आराम का संतुलन",
          pp3: "घर का पता और लाइव लोकेशन सार्वजनिक करना",
          pp4: "संदिग्ध ऑनलाइन संदेश के बारे में माता-पिता को बताना",
          pp5: "नींद छोड़कर बिना आराम लगातार खेलना",
        },
      },
    },
    mr: {
      hotspots: {
        "kite-meadow": { label: "पतंग मैदान", clue: "UNCRC कलम ३१ प्रत्येक मुलाचा विश्रांती, खेळ आणि सर्जनशीलतेचा हक्क मान्य करते!" },
        "crystal-vault": { label: "क्रिस्टल पासवर्ड तिजोरी", clue: "DPDP कायदा २०२३ मुलांच्या डिजिटल डेटाचे संरक्षण करतो—पासवर्ड कधीही शेअर करू नका." },
        "alert-bell": { label: "पालक सूचना घंटा", clue: "अनोळखी व्यक्तीने ऑनलाइन पासवर्ड किंवा पत्ता मागितल्यास—थांबा, ब्लॉक करा आणि पालकांना सांगा!" },
      },
      miniGame: {
        title: "क्रिस्टल निजता तिजोरीचे रक्षण करा!",
        instruction: "खेळ आणि गोपनीयतेच्या हक्काचे रक्षण करणाऱ्या सुरक्षित सवयी निवडा.",
        items: {
          pp1: "अनोळखी लोकांपासून पासवर्ड गुप्त ठेवणे",
          pp2: "अभ्यासासोबत मैदानी खेळ व विश्रांतीचा समतोल",
          pp3: "घरचा पत्ता व थेट लोकेशन सार्वजनिक करणे",
          pp4: "संशयास्पद ऑनलाइन संदेशाबद्दल पालकांना सांगणे",
          pp5: "झोप सोडून सतत खेळत राहणे",
        },
      },
    },
    es: {
      hotspots: {
        "kite-meadow": { label: "Pradera de Cometas", clue: "¡El Artículo 31 de la CDN reconoce el derecho infantil al descanso, recreación y juego!" },
        "crystal-vault": { label: "Bóveda de Contraseñas", clue: "La Ley DPDP 2023 resguarda tus datos personales—nunca compartas contraseñas ni direcciones." },
        "alert-bell": { label: "Campana Guardiana", clue: "Si un extraño te pide contraseñas o ubicación en línea—detente, bloquéalo y avisa a tus padres." },
      },
      miniGame: {
        title: "¡Protege la Bóveda de Privacidad!",
        instruction: "Elige SOLO los hábitos seguros que cuidan tu Derecho al Juego y Privacidad.",
        items: {
          pp1: "Mantener contraseñas en secreto ante desconocidos",
          pp2: "Equilibrar estudio, deporte al aire libre y descanso",
          pp3: "Publicar tu dirección y ubicación en vivo",
          pp4: "Avisar a tus padres ante mensajes sospechosos",
          pp5: "Saltar el sueño sin descansar nunca",
        },
      },
    },
  },
};

export function getLocalizedRealm(realm, slug, lang = "en") {
  if (!realm || lang === "en") return realm;
  const tr = REALM_INTERACTIVE_TRANSLATIONS[slug]?.[lang];
  if (!tr) return realm;

  const localizedHotspots = (realm.hotspots || []).map((spot) => {
    const spotTr = tr.hotspots?.[spot.id];
    return spotTr ? { ...spot, ...spotTr } : spot;
  });

  let localizedMiniGame = realm.miniGame;
  if (realm.miniGame && tr.miniGame) {
    localizedMiniGame = {
      ...realm.miniGame,
      title: tr.miniGame.title || realm.miniGame.title,
      instruction: tr.miniGame.instruction || realm.miniGame.instruction,
      pairs: realm.miniGame.pairs
        ? realm.miniGame.pairs.map((p) => {
            const pTr = tr.miniGame.pairs?.[p.id];
            return pTr ? { ...p, ...pTr } : p;
          })
        : undefined,
      items: realm.miniGame.items
        ? realm.miniGame.items.map((it) => ({
            ...it,
            label: tr.miniGame.items?.[it.id] || it.label,
          }))
        : undefined,
      steps: Array.isArray(tr.miniGame.steps) ? tr.miniGame.steps : realm.miniGame.steps,
    };
  }

  return {
    ...realm,
    hotspots: localizedHotspots,
    miniGame: localizedMiniGame,
  };
}
