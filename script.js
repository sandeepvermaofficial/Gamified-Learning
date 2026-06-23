// ----------------------
// 🌍 Multilingual Content: Centralized Translations
// ----------------------
const translations = {
  en: {
    translation: {
      app: { name: "Learning Through Play" },
      menu: { home: "Home", modules: "Modules", impact: "Impact", wordWall: "📚 Science Word Wall", mathGame: "🎯 Math Game", visualGame: "🖼 Visual Game", solarGame: "☀ Solar System Game" },
      hero: {
        welcome: "Welcome to Rural Education Platform",
        tagline: "Making learning fun and accessible for rural communities.",
        instruction: "Select a module below to begin your learning journey."
      },
      quiz: {
        title: "🎮 Choose a Learning Module",
        placeholder: "Select a module to start.",
        subject: { math: "🧮 Maths Quiz", science: "🔬 Science Quiz" },
        question: "Question",
        hintBtn: "💡 Get Hint",
      },
      status: {
        coins: "🪙 Coins:",
        badges: "🏆 Badges:",
        lives: "❤️ Lives:"
      },
      feedback: {
        correct: "✅ Correct!",
        incorrect: "❌ Incorrect. You lost a life.",
        quizDone: "🎉 You've completed the {{subject}} quiz!",
        gameOver: "💀 Game Over! You've run out of lives.",
        selectAtLeastOne: "⚠ Please select at least one answer.",
        correctMatch: "🎉 Correct match!",
        incorrectMatch: "❌ Incorrect. You lost a life. ❤️ Lives left: {{lives}}",
        allMatchesComplete: "🏆 All matches complete!"
      },
      common: {
        submit: "Submit",
        restartQuiz: "🔄 Restart Quiz",
        restartGame: "🔄 Restart Game",
        themeToggle: "🌓 Dark mode",
        lightToggle: "☀️ Light mode",
      },
      wordWall: {
        title: "Science Vocabulary",
        searchPlaceholder: "Search words...",
        definition: "Definition not available."
      },
      mathGame: {
        title: "🧠 Drag & Drop Math Game"
      },
      visualGame: {
        title: "🖼 Visual Math Game"
      },
      solarGame: {
        title: "☀️ Emoji Solar System Game"
      },
      impact: {
        title: "Our Impact",
        localLang: "🌾 Local language support",
        offline: "📶 Offline-friendly design",
        engaging: "🎓 Engaging for students and teachers",
      },
      footer: {
        text: "© 2025 Learning Through Play — Prototype"
      },
      hints: {
        evenNumbers: "Even numbers are divisible by 2.",
        squareRoot: "It's a lucky number 🎲",
        gases: "Think of what we breathe 🌬",
        h2o: "You drink it every day 💧"
      },
      words: {
        gravity: "The force that pulls objects toward each other, especially toward Earth.",
        evaporation: "The process by which water changes from a liquid to a gas.",
        photosynthesis: "The process by which plants make food using sunlight, water, and carbon dioxide.",
        magnet: "An object that attracts iron and some other materials.",
        habitat: "The natural home or environment of an animal, plant, or organism.",
        matter: "Anything that has mass and takes up space.",
        energy: "The ability to do work or cause change.",
        friction: "A force that resists motion between two surfaces that are touching.",
        watercycle: "The continuous movement of water through evaporation, condensation, and precipitation.",
        temperature: "A measure of how hot or cold something is."
      },
      badges: {
        none: "None",
        mathWhiz: "🧮 Math Whiz",
        scienceStar: "🔬 Science Star"
      }
    }
  },
  ta: {
    translation: {
      app: { name: "விளையாட்டின் மூலம் கற்றல்" },
      menu: { home: "முகப்பு", modules: "பகுதிகள்", impact: "தாக்கம்", wordWall: "📚 அறிவியல் வார்த்தைச் சுவர்", mathGame: "🎯 கணித விளையாட்டு", visualGame: "🖼 காட்சி விளையாட்டு", solarGame: "☀ சூரிய குடும்ப விளையாட்டு" },
      hero: {
        welcome: "கிராமப்புற கல்வி தளத்திற்கு வருக",
        tagline: "கிராமப்புற சமூகங்களுக்கு கற்றலை வேடிக்கையாகவும் அணுகக்கூடியதாகவும் ஆக்குகிறது.",
        instruction: "உங்கள் கற்றல் பயணத்தைத் தொடங்க கீழே ஒரு பகுதியைத் தேர்ந்தெடுக்கவும்."
      },
      quiz: {
        title: "🎮 ஒரு கற்றல் பகுதியைத் தேர்வு செய்யவும்",
        placeholder: "ஒரு பகுதியைத் தொடங்க தேர்ந்தெடுக்கவும்.",
        subject: { math: "🧮 கணித வினாடி வினா", science: "🔬 அறிவியல் வினாடி வினா" },
        question: "கேள்வி",
        hintBtn: "💡 குறிப்பைப் பெறவும்",
      },
      status: {
        coins: "🪙 காசுகள்:",
        badges: "🏆 பதக்கங்கள்:",
        lives: "❤️ உயிர்கள்:"
      },
      feedback: {
        correct: "✅ சரி!",
        incorrect: "❌ தவறு. நீங்கள் ஒரு உயிரை இழந்தீர்கள்.",
        quizDone: "🎉 நீங்கள் {{subject}} வினாடி வினாவை முடித்துவிட்டீர்கள்!",
        gameOver: "💀 விளையாட்டு முடிந்தது! உங்கள் உயிர்கள் தீர்ந்துவிட்டன.",
        selectAtLeastOne: "⚠ குறைந்தது ஒரு பதிலையாவது தேர்ந்தெடுக்கவும்.",
        correctMatch: "🎉 சரியான பொருத்தம்!",
        incorrectMatch: "❌ தவறு. நீங்கள் ஒரு உயிரை இழந்தீர்கள். ❤️ மீதமுள்ள உயிர்கள்: {{lives}}",
        allMatchesComplete: "🏆 அனைத்து பொருத்தங்களும் நிறைவடைந்துவிட்டன!"
      },
      common: {
        submit: "சமர்ப்பி",
        restartQuiz: "🔄 வினாடி வினாவை மீண்டும் தொடங்கவும்",
        restartGame: "🔄 விளையாட்டை மீண்டும் தொடங்கவும்",
        themeToggle: "🌓 தீமை மாற்று",
        lightToggle: "☀️ தீமை மாற்று",
      },
      wordWall: {
        title: "அறிவியல் சொல்லகராதி",
        searchPlaceholder: "வார்த்தைகளைத் தேடு...",
        definition: "வரையறை கிடைக்கவில்லை."
      },
      mathGame: {
        title: "🧠 இழுத்து விடு கணித விளையாட்டு"
      },
      visualGame: {
        title: "🖼 காட்சி கணித விளையாட்டு"
      },
      solarGame: {
        title: "☀️ சூரிய குடும்ப விளையாட்டு"
      },
      impact: {
        title: "எங்கள் தாக்கம்",
        localLang: "🌾 உள்ளூர் மொழி ஆதரவு",
        offline: "📶 ஆஃப்லைன்-நட்பு வடிவமைப்பு",
        engaging: "🎓 மாணவர்கள் மற்றும் ஆசிரியர்களுக்கு ஈடுபாடு",
      },
      footer: {
        text: "© 2025 விளையாட்டின் மூலம் கற்றல் — முன்மாதிரி"
      },
      hints: {
        evenNumbers: "இரட்டை எண்கள் 2 ஆல் வகுபடும்.",
        squareRoot: "இது ஒரு அதிர்ஷ்ட எண் 🎲",
        gases: "நாம் சுவாசிப்பதைப் பற்றி யோசியுங்கள் 🌬",
        h2o: "நீங்கள் அதை தினமும் குடிக்கிறீர்கள் 💧"
      },
      words: {
        gravity: "பொருட்களை ஒன்றுக்கொன்று ஈர்க்கும், குறிப்பாக பூமியை நோக்கி இழுக்கும் விசை.",
        evaporation: "நீர் ஒரு திரவத்திலிருந்து வாயுவாக மாறும் செயல்முறை.",
        photosynthesis: "சூரிய ஒளி, நீர் மற்றும் கார்பன் டை ஆக்சைடு ஆகியவற்றைப் பயன்படுத்தி தாவரங்கள் உணவை உருவாக்கும் செயல்முறை.",
        magnet: "இரும்பு மற்றும் பிற சில பொருட்களை ஈர்க்கும் ஒரு பொருள்.",
        habitat: "ஒரு விலங்கு, தாவரம் அல்லது உயிரினத்தின் இயற்கையான வீடு அல்லது சூழல்.",
        matter: "எடை மற்றும் இடத்தை அடைக்கும் எதுவாக இருந்தாலும்.",
        energy: "வேலை செய்யும் அல்லது மாற்றத்தை ஏற்படுத்தும் திறன்.",
        friction: "தொடும் இரண்டு பரப்புகளுக்கு இடையே இயக்கத்தை எதிர்க்கும் ஒரு விசை.",
        watercycle: "ஆவியாதல், ஒடுக்கம் மற்றும் மழைப்பொழிவு மூலம் நீரின் தொடர்ச்சியான இயக்கம்.",
        temperature: "ஏதாவது எவ்வளவு சூடாக அல்லது குளிர்ச்சியாக இருக்கிறது என்பதை அளவிடுதல்."
      },
      badges: {
        none: "ஏதுமில்லை",
        mathWhiz: "🧮 கணித மேதை",
        scienceStar: "🔬 அறிவியல் நட்சத்திரம்"
      }
    }
  },
  hi: {
    translation: {
      app: { name: "खेल के माध्यम से सीखना" },
      menu: { home: "होम", modules: "मॉड्यूल", impact: "प्रभाव", wordWall: "📚 विज्ञान शब्द दीवार", mathGame: "🎯 गणित खेल", visualGame: "🖼 दृश्य खेल", solarGame: "☀ सौर मंडल खेल" },
      hero: {
        welcome: "ग्रामीण शिक्षा मंच में आपका स्वागत है",
        tagline: "ग्रामीण समुदायों के लिए सीखने को मजेदार और सुलभ बनाना।",
        instruction: "अपनी सीखने की यात्रा शुरू करने के लिए नीचे एक मॉड्यूल चुनें।"
      },
      quiz: {
        title: "🎮 शुरू करने के लिए एक मॉड्यूल चुनें",
        placeholder: "एक मॉड्यूल शुरू करने के लिए चुनें।",
        subject: { math: "🧮 गणित क्विज़", science: "🔬 विज्ञान क्विज़" },
        question: "प्रश्न",
        hintBtn: "💡 संकेत प्राप्त करें",
      },
      status: {
        coins: "🪙 सिक्के:",
        badges: "🏆 बैज:",
        lives: "❤️ जीवन:"
      },
      feedback: {
        correct: "✅ सही!",
        incorrect: "❌ गलत। आपने एक जीवन खो दिया।",
        quizDone: "🎉 आपने {{subject}} क्विज़ पूरा कर लिया है!",
        gameOver: "💀 खेल खत्म! आपके जीवन समाप्त हो गए हैं।",
        selectAtLeastOne: "⚠ कृपया कम से कम एक उत्तर चुनें।",
        correctMatch: "🎉 सही मिलान!",
        incorrectMatch: "❌ गलत। आपने एक जीवन खो दिया। ❤ शेष जीवन: {{lives}}",
        allMatchesComplete: "🏆 सभी मिलान पूरे हो गए हैं!"
      },
      common: {
        submit: "जमा करें",
        restartQuiz: "🔄 क्विज़ पुनः आरंभ करें",
        restartGame: "🔄 खेल पुनः आरंभ करें",
        themeToggle: "🌓 थीम टॉगल",
        lightToggle: "☀️ थीम टॉगल",
      },
      wordWall: {
        title: "विज्ञान शब्दावली",
        searchPlaceholder: "शब्दों की खोज करें...",
        definition: "परिभाषा उपलब्ध नहीं है।"
      },
      mathGame: {
        title: "🧠 ड्रैग एंड ड्रॉप गणित खेल"
      },
      visualGame: {
        title: "🖼 दृश्य गणित खेल"
      },
      solarGame: {
        title: "☀️ सौर मंडल खेल"
      },
      impact: {
        title: "हमारा प्रभाव",
        localLang: "🌾 स्थानीय भाषा का समर्थन",
        offline: "📶 ऑफ़लाइन-अनुकूल डिज़ाइन",
        engaging: "🎓 छात्रों और शिक्षकों के लिए आकर्षक",
      },
      footer: {
        text: "© 2025 खेल के माध्यम से सीखना — प्रोटोटाइप"
      },
      hints: {
        evenNumbers: "सम संख्याएँ 2 से विभाज्य होती हैं।",
        squareRoot: "यह एक भाग्यशाली संख्या है 🎲",
        gases: "सोचें कि हम क्या सांस लेते हैं 🌬",
        h2o: "आप इसे हर दिन पीते हैं 💧"
      },
      words: {
        gravity: "वह बल जो वस्तुओं को एक दूसरे की ओर, विशेष रूप से पृथ्वी की ओर खींचता है।",
        evaporation: "वह प्रक्रिया जिसके द्वारा पानी एक तरल से गैस में बदल जाता है।",
        photosynthesis: "वह प्रक्रिया जिसके द्वारा पौधे सूर्य के प्रकाश, पानी और कार्बन डाइऑक्साइड का उपयोग करके भोजन बनाते हैं।",
        magnet: "एक वस्तु जो लोहे और कुछ अन्य सामग्रियों को आकर्षित करती है।",
        habitat: "किसी जानवर, पौधे या जीव का प्राकृतिक घर या वातावरण।",
        matter: "कोई भी चीज़ जिसमें द्रव्यमान होता है और जगह घेरती है।",
        energy: "काम करने या बदलाव लाने की क्षमता।",
        friction: "एक बल जो दो सतहों के बीच गति का विरोध करता है जो स्पर्श कर रही हैं।",
        watercycle: "वाष्पीकरण, संघनन और वर्षा के माध्यम से पानी की निरंतर गति।",
        temperature: "कोई चीज कितनी गर्म या ठंडी है, इसका माप।"
      },
      badges: {
        none: "कोई नहीं",
        mathWhiz: "🧮 गणित विज़",
        scienceStar: "🔬 विज्ञान स्टार"
      }
    }
  },
  te: {
    translation: {
      app: { name: "ఆట ద్వారా నేర్చుకోవడం" },
      menu: { home: "హోమ్", modules: "మాడ్యూల్స్", impact: "ప్రభావం", wordWall: "📚 సైన్స్ వర్డ్ వాల్", mathGame: "🎯 మ్యాథ్ గేమ్", visualGame: "🖼 విజువల్ గేమ్", solarGame: "☀️ సోలార్ సిస్టమ్ గేమ్" },
      hero: {
        welcome: "గ్రామీణ విద్యా వేదికకు స్వాగతం",
        tagline: "గ్రామీణ కమ్యూనిటీలకు నేర్చుకోవడాన్ని సరదాగా మరియు సులభంగా అందుబాటులోకి తీసుకురావడం.",
        instruction: "మీ అభ్యాస ప్రయాణాన్ని ప్రారంభించడానికి క్రింద ఒక మాడ్యూల్‌ను ఎంచుకోండి."
      },
      quiz: {
        title: "🎮 ప్రారంభించడానికి ఒక మాడ్యూల్‌ను ఎంచుకోండి",
        placeholder: "క్విజ్ ప్రారంభించడానికి ఒక మాడ్యూల్‌ను ఎంచుకోండి.",
        subject: { math: "🧮 గణితం క్విజ్", science: "🔬 విజ్ఞానశాస్త్రం క్విజ్" },
        question: "ప్రశ్న",
        hintBtn: "💡 సూచన పొందండి",
      },
      status: {
        coins: "🪙 నాణేలు:",
        badges: "🏆 బ్యాడ్జ్‌లు:",
        lives: "❤️ ప్రాణాలు:"
      },
      feedback: {
        correct: "✅ సరైనది!",
        incorrect: "❌ తప్పు. మీరు ఒక ప్రాణం కోల్పోయారు.",
        quizDone: "🎉 మీరు {{subject}} క్విజ్‌ను పూర్తి చేసారు!",
        gameOver: "💀 ఆట ముగిసింది! మీకు ప్రాణాలు అయిపోయాయి.",
        selectAtLeastOne: "⚠ దయచేసి కనీసం ఒక సమాధానాన్ని ఎంచుకోండి.",
        correctMatch: "🎉 సరైన సరిపోలిక!",
        incorrectMatch: "❌ తప్పు. మీరు ఒక ప్రాణం కోల్పోయారు. ❤ మిగిలిన ప్రాణాలు: {{lives}}",
        allMatchesComplete: "🏆 అన్ని సరిపోలికలు పూర్తయ్యాయి!"
      },
      common: {
        submit: "సమర్పించు",
        restartQuiz: "🔄 క్విజ్‌ను తిరిగి ప్రారంభించండి",
        restartGame: "🔄 ఆటను తిరిగి ప్రారంభించండి",
        themeToggle: "🌓 థీమ్ టోగుల్",
        lightToggle: "☀️ థీమ్ టోగుల్",
      },
      wordWall: {
        title: "సైన్స్ పదజాలం",
        searchPlaceholder: "పదాల కోసం శోధించండి...",
        definition: "నిర్వచనం అందుబాటులో లేదు."
      },
      mathGame: {
        title: "🧠 డ్రాగ్ & డ్రాప్ మ్యాథ్ గేమ్"
      },
      visualGame: {
        title: "🖼 విజువల్ మ్యాథ్ గేమ్"
      },
      solarGame: {
        title: "☀️ సోలార్ సిస్టమ్ గేమ్"
      },
      impact: {
        title: "మా ప్రభావం",
        localLang: "🌾 స్థానిక భాషా మద్దతు",
        offline: "📶 ఆఫ్‌లైన్-స్నేహపూర్వక డిజైన్",
        engaging: "🎓 విద్యార్థులు మరియు ఉపాధ్యాయుల కోసం ఆకర్షణీయంగా",
      },
      footer: {
        text: "© 2025 ఆట ద్వారా నేర్చుకోవడం — ప్రోటోటైప్"
      },
      hints: {
        evenNumbers: "సరి సంఖ్యలు 2తో భాగించబడతాయి.",
        squareRoot: "ఇది ఒక అదృష్ట సంఖ్య 🎲",
        gases: "మనం పీల్చే దాని గురించి ఆలోచించండి 🌬",
        h2o: "మీరు ప్రతి రోజు దానిని తాగుతారు 💧"
      },
      words: {
        gravity: "వస్తువులను ఒకదానికొకటి, ముఖ్యంగా భూమి వైపు లాగే శక్తి.",
        evaporation: "నీరు ద్రవం నుండి వాయువుగా మారే ప్రక్రియ.",
        photosynthesis: "సూర్యకాంతి, నీరు మరియు కార్బన్ డయాక్సైడ్ ఉపయోగించి మొక్కలు ఆహారాన్ని తయారుచేసే ప్రక్రియ.",
        magnet: "ఇనుము మరియు కొన్ని ఇతర పదార్థాలను ఆకర్షించే ఒక వస్తువు.",
        habitat: "ఒక జంతువు, మొక్క లేదా జీవి యొక్క సహజ ఇల్లు లేదా పర్యావరణం.",
        matter: "ద్రవ్యరాశి మరియు స్థలాన్ని ఆక్రమించే ఏదైనా.",
        energy: "పని చేయడానికి లేదా మార్పును కలిగించడానికి సామర్థ్యం.",
        friction: "స్పృశించే రెండు ఉపరితలాల మధ్య కదలికను నిరోధించే శక్తి.",
        watercycle: "బాష్పీభవనం, ఘనీభవనం మరియు వర్షపాతం ద్వారా నీటి నిరంతర కదలిక.",
        temperature: "ఒక వస్తువు ఎంత వేడిగా లేదా చల్లగా ఉందో కొలవడం."
      },
      badges: {
        none: "ఏదీ లేదు",
        mathWhiz: "🧮 గణిత విజ్",
        scienceStar: "🔬 విజ్ఞాన నక్షత్రం"
      }
    }
  },
  or: {
    translation: {
      app: { name: "ଖେଳ ମାଧ୍ୟମରେ ଶିଖିବା" },
      menu: { home: "ହୋମ୍", modules: "ମଡ୍ୟୁଲ୍", impact: "ପ୍ରଭାବ", wordWall: "📚 ବିଜ୍ଞାନ ଶବ୍ଦ କାନ୍ଥ", mathGame: "🎯 ଗଣିତ ଖେଳ", visualGame: "🖼 ଦୃଶ୍ୟ ଖେଳ", solarGame: "☀ ସୌର ମଣ୍ଡଳ ଖେଳ" },
      hero: {
        welcome: "ଗ୍ରାମୀଣ ଶିକ୍ଷା ପ୍ଲାଟଫର୍ମକୁ ସ୍ୱାଗତ",
        tagline: "ଗ୍ରାମୀଣ ସମୁଦାୟ ପାଇଁ ଶିକ୍ଷାକୁ ମଜାଦାର ଏବଂ ସହଜ କରିବା।",
        instruction: "ଆପଣଙ୍କ ଶିକ୍ଷା ଯାତ୍ରା ଆରମ୍ଭ କରିବାକୁ ତଳେ ଏକ ମଡ୍ୟୁଲ୍ ଚୟନ କରନ୍ତୁ।"
      },
      quiz: {
        title: "🎮 ଆରମ୍ଭ କରିବା ପାଇଁ ଏକ ମଡ୍ୟୁଲ୍ ଚୟନ କରନ୍ତୁ",
        placeholder: "ଏକ ମଡ୍ୟୁଲ୍ ଆରମ୍ଭ କରିବାକୁ ଚୟନ କରନ୍ତୁ।",
        subject: { math: "🧮 ଗଣିତ କ୍ୱିଜ୍", science: "🔬 ବିଜ୍ଞାନ କ୍ୱିଜ୍" },
        question: "ପ୍ରଶ୍ନ",
        hintBtn: "💡 ଇଙ୍ଗିତ ପାଅ",
      },
      status: {
        coins: "🪙 ମୁଦ୍ରା:",
        badges: "🏆 ବ୍ୟାଜ୍:",
        lives: "❤️ ଜୀବନ:"
      },
      feedback: {
        correct: "✅ ସଠିକ୍!",
        incorrect: "❌ ଭୁଲ୍। ଆପଣ ଏକ ଜୀବନ ହରାଇଲେ।",
        quizDone: "🎉 ଆପଣ {{subject}} କ୍ୱିଜ୍ ସମାପ୍ତ କରିଛନ୍ତି!",
        gameOver: "💀 ଖେଳ ଶେଷ! ଆପଣଙ୍କ ଜୀବନ ସରିଯାଇଛି।",
        selectAtLeastOne: "⚠ ଦୟାକରି ଅନ୍ତତଃ ଗୋଟିଏ ଉତ୍ତର ଚୟନ କରନ୍ତୁ।",
        correctMatch: "🎉 ସଠିକ୍ ମେଳ!",
        incorrectMatch: "❌ ଭୁଲ୍। ଆପଣ ଏକ ଜୀବନ ହରାଇଲେ। ❤ ଜୀବନ ବାକି: {{lives}}",
        allMatchesComplete: "🏆 ସମସ୍ତ ମେଳ ସମାପ୍ତ!"
      },
      common: {
        submit: "ଦାଖଲ କରନ୍ତୁ",
        restartQuiz: "🔄 କ୍ୱିଜ୍ ପୁନଃ ଆରମ୍ଭ କରନ୍ତୁ",
        restartGame: "🔄 ଖେଳ ପୁନଃ ଆରମ୍ଭ କରନ୍ତୁ",
        themeToggle: "🌓 ଥିମ ଟଗଲ୍",
        lightToggle: "☀️ ଥିମ ଟଗଲ୍",
      },
      wordWall: {
        title: "ବିଜ୍ଞାନ ଶବ୍ଦାବଳୀ",
        searchPlaceholder: "ଶବ୍ଦ ଖୋଜନ୍ତୁ...",
        definition: "ସଂଜ୍ଞା ଉପଲବ୍ଧ ନାହିଁ।"
      },
      mathGame: {
        title: "🧠 ଟାଣନ୍ତୁ ଓ ଛାଡନ୍ତୁ ଗଣିତ ଖେଳ"
      },
      visualGame: {
        title: "🖼 ଦୃଶ୍ୟ ଗଣିତ ଖେଳ"
      },
      solarGame: {
        title: "☀ ସୌର ମଣ୍ଡଳ ଖେଳ"
      },
      impact: {
        title: "ଆମର ପ୍ରଭାବ",
        localLang: "🌾 ସ୍ଥାନୀୟ ଭାଷା ସହାୟତା",
        offline: "📶 ଅଫଲାଇନ୍-ଅନୁକୂଳ ଡିଜାଇନ୍",
        engaging: "🎓 ଛାତ୍ର ଏବଂ ଶିକ୍ଷକମାନଙ୍କ ପାଇଁ ଆକର୍ଷଣୀୟ",
      },
      footer: {
        text: "© 2025 ଖେଳ ମାଧ୍ୟମରେ ଶିଖିବା — ପ୍ରୋଟୋଟାଇପ୍"
      },
      hints: {
        evenNumbers: "ଯୁଗ୍ମ ସଂଖ୍ୟା 2 ଦ୍ୱାରା ବିଭାଜ୍ୟ ଅଟେ।",
        squareRoot: "ଏହା ଏକ ଭାଗ୍ୟବାନ ସଂଖ୍ୟା 🎲",
        gases: "ଚିନ୍ତା କରନ୍ତୁ ଆମେ କ’ଣ ନିଶ୍ୱାସ ନେଉ 🌬",
        h2o: "ଆପଣ ଏହାକୁ ପ୍ରତିଦିନ ପିଅନ୍ତି 💧"
      },
      words: {
        gravity: "ଯେଉଁ ବଳ ଦ୍ୱାରା ବସ୍ତୁ ପରସ୍ପରକୁ, ବିଶେଷ କରି ପୃଥିବୀକୁ ଟାଣିଥାଏ।",
        evaporation: "ଯେଉଁ ପ୍ରକ୍ରିୟାରେ ଜଳ ଏକ ତରଳରୁ ଗ୍ୟାସରେ ପରିବର୍ତ୍ତିତ ହୁଏ।",
        photosynthesis: "ଯେଉଁ ପ୍ରକ୍ରିୟାରେ ଉଦ୍ଭିଦ ସୂର୍ଯ୍ୟାଲୋକ, ଜଳ ଏବଂ ଅଙ୍ଗାରକାମ୍ଳ ବ୍ୟବହାର କରି ଖାଦ୍ୟ ତିଆରି କରନ୍ତି।",
        magnet: "ଏକ ବସ୍ତୁ ଯାହା ଲୁହା ଏବଂ ଅନ୍ୟ କିଛି ସାମଗ୍ରୀକୁ ଆକର୍ଷିତ କରେ।",
        habitat: "ଏକ ପଶୁ, ଉଦ୍ଭିଦ କିମ୍ବା ଜୀବର ପ୍ରାକୃତିକ ଘର କିମ୍ବା ପରିବେଶ।",
        matter: "ଯେକୌଣସି ଜିନିଷ ଯାହାର ଓଜନ ଅଛି ଏବଂ ସ୍ଥାନ ଦଖଲ କରେ।",
        energy: "କାମ କରିବା କିମ୍ବା ପରିବର୍ତ୍ତନ କରିବାର କ୍ଷମତା।",
        friction: "ଏକ ବଳ ଯାହା ସ୍ପର୍ଶ କରୁଥିବା ଦୁଇଟି ପୃଷ୍ଠ ମଧ୍ୟରେ ଗତିକୁ ପ୍ରତିରୋଧ କରେ।",
        watercycle: "ବାଷ୍ପୀକରଣ, ଘନୀଭୂତ ଏବଂ ବର୍ଷା ମାଧ୍ୟମରେ ଜଳର ନିରନ୍ତର ଗତି।",
        temperature: "କିଛି କେତେ ଗରମ କିମ୍ବା ଥଣ୍ଡା ଅଛି, ତାହାର ଏକ ମାପ।"
      },
      badges: {
        none: "କିଛି ନାହିଁ",
        mathWhiz: "🧮 ଗଣିତ ବିଜ୍ଞ",
        scienceStar: "🔬 ବିଜ୍ଞାନ ତାରା"
      }
    }
  }
};
// ----------------------
// Quiz Questions
// ----------------------
const questionBank = {
  math: [
    {
      question: "Select all even numbers:",
      choices: ["3", "4", "6", "7"],
      answer: ["4", "6"],
      hint: "hints.evenNumbers",
      type: "msq"
    },
    {
      question: "What is the square root of 49?",
      choices: ["6", "7", "8", "9"],
      answer: ["7"],
      hint: "hints.squareRoot",
      type: "mcq"
    }
  ],
  science: [
    {
      question: "Select all gases in the air:",
      choices: ["Oxygen", "Carbon dioxide", "Water", "Nitrogen"],
      answer: ["Oxygen", "Carbon dioxide", "Nitrogen"],
      hint: "hints.gases",
      type: "msq"
    },
    {
      question: "What is H2O commonly known as?",
      choices: ["Salt", "Water", "Sugar", "Air"],
      answer: ["Water"],
      hint: "hints.h2o",
      type: "mcq"
    }
  ]
};

// ----------------------
// Word Wall Vocabulary & Definitions
// ----------------------
const wordList = [
  "Gravity", "Evaporation", "Photosynthesis", "Magnet", "Habitat",
  "Matter", "Energy", "Friction", "Water Cycle", "Temperature"
];

const wordDefinitions = {
  "Gravity": "words.gravity",
  "Evaporation": "words.evaporation",
  "Photosynthesis": "words.photosynthesis",
  "Magnet": "words.magnet",
  "Habitat": "words.habitat",
  "Matter": "words.matter",
  "Energy": "words.energy",
  "Friction": "words.friction",
  "Water Cycle": "words.watercycle",
  "Temperature": "words.temperature"
};

// ----------------------
// State Variables
// ----------------------
let currentSubject = null;
let currentQuestionIndex = 0;
let coins = 0;
let badges = 'badges.none'; // Use the key for the badge
let lives = 3;
let isDarkMode = false;


// ----------------------
// Utility Functions
// ----------------------
function showOnly(idToShow) {
  const sections = ["questionArea", "wordWall", "mathGame", "visualGame", "solarGame", "heroSection", "impactSection"];
  sections.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      element.style.display = id === idToShow ? "block" : "none";
    }
  });
  const hintArea = document.querySelector(".hint-area");
  if (hintArea) {
    hintArea.style.display = idToShow === "questionArea" ? "block" : "none";
  }
}

function updateStatus() {
  document.getElementById("coins").innerText = coins;
  document.getElementById("badges").innerText = i18next.t(badges);

  for (let i = 1; i <= 3; i++) {
    const heart = document.getElementById(`life${i}`);
    if (heart) {
      if (i <= lives) {
        heart.classList.remove("lost");
      } else {
        heart.classList.add("lost");
      }
    }
  }
}

// ----------------------
// Language Switcher Function
// ----------------------
function changeLanguage(lang) {
  i18next.changeLanguage(lang, (err, t) => {
    if (err) return console.error('Error changing language:', err);
    updateUI();
    // Re-render content if a module is active
    if (currentSubject) showQuestion();
    if (document.getElementById("wordWall")?.style.display === "block") loadWordWall();
    if (document.getElementById("mathGame")?.style.display === "block") loadMathGame();
    if (document.getElementById("visualGame")?.style.display === "block") loadVisualGame();
    if (document.getElementById("solarGame")?.style.display === "block") loadSolarGame();
  });
}

function updateUI() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    element.innerText = i18next.t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    element.placeholder = i18next.t(key);
  });
  updateStatus(); // Also update status bar which contains translatable text
}

// ----------------------
// Theme Toggle Function
// ----------------------
function toggleTheme() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle("dark-mode");
  const themeToggleBtn = document.getElementById("themeToggle");
  if (isDarkMode) {
    themeToggleBtn.setAttribute('data-i18n', 'common.lightToggle');
  } else {
    themeToggleBtn.setAttribute('data-i18n', 'common.themeToggle');
  }
  updateUI(); // Re-translate the button text
}


// ----------------------
// Quiz Logic
// ----------------------
function loadSubject(subject) {
  currentSubject = subject;
  currentQuestionIndex = 0;
  coins = 0;
  badges = 'badges.none';
  lives = 3;
  showOnly("questionArea");
  updateStatus();
  showQuestion();
}

function showQuestion() {
  const questions = questionBank[currentSubject];
  if (!questions || currentQuestionIndex >= questions.length) return;
  
  const question = questions[currentQuestionIndex];
  const isMSQ = question.type === "msq";

  let choicesHTML = question.choices.map(choice => `
    <label>
      <input type="${isMSQ ? "checkbox" : "radio"}" name="userAnswer" value="${choice}" />
      ${choice}
    </label>
  `).join("");

  document.getElementById("questionArea").innerHTML = `
    <p><strong>${i18next.t('quiz.question')}:</strong> ${i18next.t(question.question)}</p>
    <div>${choicesHTML}</div>
    <button onclick="checkAnswer()">${i18next.t('common.submit')}</button>
    <div id="feedback" style="margin-top:10px;"></div>
  `;
  document.getElementById("hintText").innerText = "";
}

function checkAnswer() {
  const question = questionBank[currentSubject][currentQuestionIndex];
  const isMSQ = question.type === "msq";
  const selectedInputs = document.querySelectorAll('input[name="userAnswer"]:checked');
  const feedback = document.getElementById("feedback");

  if (selectedInputs.length === 0) {
    feedback.innerHTML = i18next.t('feedback.selectAtLeastOne');
    return;
  }

  const userAnswers = Array.from(selectedInputs).map(input => input.value);
  const correctAnswers = question.answer;

  const isCorrect = isMSQ
    ? userAnswers.length === correctAnswers.length &&
    userAnswers.every(ans => correctAnswers.includes(ans))
    : userAnswers[0] === correctAnswers[0];

  if (isCorrect) {
    feedback.innerHTML = i18next.t('feedback.correct');
    coins += 10;
    currentQuestionIndex++;
    const heartToPulse = document.getElementById(`life${lives}`);
    if (heartToPulse) {
      heartToPulse.classList.add("pulse");
      setTimeout(() => heartToPulse.classList.remove("pulse"), 500);
    }
    updateStatus();

    if (currentQuestionIndex < questionBank[currentSubject].length) {
      setTimeout(showQuestion, 1000);
    } else {
      const subjectName = i18next.t(`quiz.subject.${currentSubject}`);
      document.getElementById("questionArea").innerHTML = `<p>${i18next.t('feedback.quizDone', { subject: subjectName })}</p>`;
      badges = currentSubject === "math" ? 'badges.mathWhiz' : 'badges.scienceStar';
      updateStatus();
    }
  } else {
    lives--;
    updateStatus();
    if (lives <= 0) {
      document.getElementById("questionArea").innerHTML = `
        <p>${i18next.t('feedback.gameOver')}</p>
        <button onclick="loadSubject('${currentSubject}')">${i18next.t('common.restartQuiz')}</button>
      `;
      document.querySelector(".hint-area").style.display = "none";
    } else {
      feedback.innerHTML = i18next.t('feedback.incorrect');
    }
  }
}

function getHint() {
  if (!currentSubject) return;
  const question = questionBank[currentSubject][currentQuestionIndex];
  document.getElementById("hintText").innerText = i18next.t(question.hint);
}

// ----------------------
// Word Wall Logic
// ----------------------
function loadWordWall() {
  showOnly("wordWall");
  displayWords(wordList);
  document.getElementById("searchInput").value = "";
  document.getElementById("definitionBox").innerHTML = "";
}

function displayWords(words) {
  const grid = document.getElementById("wordGrid");
  grid.innerHTML = "";
  words.forEach(word => {
    const div = document.createElement("div");
    div.className = "word";
    const translatedWord = i18next.t(`words.${word.toLowerCase().replace(' ', '')}`);
    div.innerText = translatedWord;
    div.onclick = () => {
      speakWord(translatedWord);
      showDefinition(word);
    };
    grid.appendChild(div);
  });
}

function speakWord(word) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = i18next.language;
    speechSynthesis.speak(utterance);
  }
}

function showDefinition(word) {
  const definitionKey = wordDefinitions[word];
  const translatedWord = i18next.t(`words.${word.toLowerCase().replace(' ', '')}`);
  const definition = i18next.t(definitionKey) || i18next.t('wordWall.definition');
  document.getElementById("definitionBox").innerHTML = `<strong>${translatedWord}</strong>: ${definition}`;
}

function filterWords() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = wordList.filter(word => 
    i18next.t(`words.${word.toLowerCase().replace(' ', '')}`).toLowerCase().includes(query)
  );
  displayWords(filtered);
}

// ----------------------
// Game Logic
// ----------------------
function resetGameState(gameId, loadGameFunction) {
    lives = 3;
    coins = 0;
    updateStatus();
    loadGameFunction();
}

function loadMathGame() {
  showOnly("mathGame");
  document.getElementById("mathGameContainer").innerHTML = `
    <div class="game-board">
        <div class="problems">
            <h3>Expressions</h3>
            <div class="draggable" draggable="true" data-value="8">5 + 3</div>
            <div class="draggable" draggable="true" data-value="6">10 - 4</div>
            <div class="draggable" draggable="true" data-value="12">6 × 2</div>
        </div>
        <div class="answers">
            <h3>Answers</h3>
            <div class="droppable" data-answer="8"></div>
            <div class="droppable" data-answer="6"></div>
            <div class="droppable" data-answer="12"></div>
        </div>
    </div>
    <div id="gameFeedback" class="feedback"></div>
    <button onclick="resetGameState('mathGame', loadMathGame)" class="game-restart-btn">${i18next.t('common.restartGame')}</button>
  `;
  document.getElementById("gameFeedback").innerText = "";

  document.querySelectorAll("#mathGame .draggable").forEach(item => {
    item.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", item.dataset.value);
    });
  });

  document.querySelectorAll("#mathGame .droppable").forEach(box => {
    box.addEventListener("dragover", e => e.preventDefault());
    box.addEventListener("drop", e => {
      e.preventDefault();
      const droppedValue = e.dataTransfer.getData("text/plain");
      const targetAnswer = box.getAttribute("data-answer");

      if (droppedValue === targetAnswer && !box.innerText) {
        const draggedItem = document.querySelector(`#mathGame .draggable[data-value="${droppedValue}"]`);
        if (draggedItem) {
          box.innerText = draggedItem.innerText;
          draggedItem.style.display = "none";
          box.classList.add("correct");
          
          coins += 5;
          updateStatus();
          document.getElementById("gameFeedback").innerText = i18next.t('feedback.correctMatch');
        }
      } else {
        lives--;
        updateStatus();
        if (lives <= 0) {
          document.getElementById("mathGameContainer").innerHTML = `<p>${i18next.t('feedback.gameOver')}</p><button onclick="resetGameState('mathGame', loadMathGame)">${i18next.t('common.restartGame')}</button>`;
        } else {
          document.getElementById("gameFeedback").innerText = i18next.t('feedback.incorrectMatch', { lives: lives });
        }
      }

      const remaining = Array.from(document.querySelectorAll("#mathGame .draggable")).filter(item => item.style.display !== "none");
      if (remaining.length === 0 && lives > 0) {
        document.getElementById("gameFeedback").innerText = i18next.t('feedback.allMatchesComplete');
      }
    });
  });
}

function loadVisualGame() {
  showOnly("visualGame");
  document.getElementById("visualGameContainer").innerHTML = `
    <div class="game-board">
        <div class="problems">
            <h3>Images</h3>
            <div id="img1" class="draggable" draggable="true" data-answer="2">🐶 + 🐶</div>
            <div id="img2" class="draggable" draggable="true" data-answer="3">🍎 + 🍎 + 🍎</div>
            <div id="img3" class="draggable" draggable="true" data-answer="4">🐠 + 🐠 + 🐠 + 🐠</div>
        </div>
        <div class="answers">
            <h3>Numbers</h3>
            <div class="droppable" data-answer="2">2️⃣</div>
            <div class="droppable" data-answer="3">3️⃣</div>
            <div class="droppable" data-answer="4">4️⃣</div>
        </div>
    </div>
    <div id="visualFeedback" class="feedback"></div>
    <button onclick="resetGameState('visualGame', loadVisualGame)" class="game-restart-btn">${i18next.t('common.restartGame')}</button>
  `;
  document.getElementById("visualFeedback").innerText = "";

  document.querySelectorAll("#visualGame .draggable").forEach(item => {
    item.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", item.getAttribute("data-answer"));
    });
  });

  document.querySelectorAll("#visualGame .droppable").forEach(box => {
    box.addEventListener("dragover", e => e.preventDefault());
    box.addEventListener("drop", e => {
      e.preventDefault();
      const draggedAnswer = e.dataTransfer.getData("text/plain");
      const targetAnswer = box.getAttribute("data-answer");
      const draggedElement = document.querySelector(`#visualGame .draggable[data-answer="${draggedAnswer}"]`);
      
      if (!draggedElement || draggedElement.style.display === "none") return;

      if (draggedAnswer === targetAnswer) {
        box.innerHTML = `✅ ${draggedElement.innerText}`;
        draggedElement.style.display = "none";
        coins += 5;
        updateStatus();
        document.getElementById("visualFeedback").innerText = i18next.t('feedback.correctMatch');
      } else {
        lives--;
        updateStatus();
        if (lives <= 0) {
          document.getElementById("visualGameContainer").innerHTML = `<p>${i18next.t('feedback.gameOver')}</p><button onclick="resetGameState('visualGame', loadVisualGame)">${i18next.t('common.restartGame')}</button>`;
        } else {
          document.getElementById("visualFeedback").innerText = i18next.t('feedback.incorrectMatch', { lives: lives });
        }
      }

      const remaining = Array.from(document.querySelectorAll("#visualGame .draggable")).filter(item => item.style.display !== "none");
      if (remaining.length === 0 && lives > 0) {
        document.getElementById("visualFeedback").innerText = i18next.t('feedback.allMatchesComplete');
      }
    });
  });
}

function loadSolarGame() {
  showOnly("solarGame");
    document.getElementById("solarGameContainer").innerHTML = `
    <div class="game-board-solar">
        <div class="planets-dock">
            <h3>Planets</h3>
            <span class="draggable" draggable="true" data-planet="Mercury">🟤</span>
            <span class="draggable" draggable="true" data-planet="Venus">🟢</span>
            <span class="draggable" draggable="true" data-planet="Earth">🌍</span>
            <span class="draggable" draggable="true" data-planet="Mars">🔴</span>
            <span class="draggable" draggable="true" data-planet="Jupiter">🪐</span>
            <span class="draggable" draggable="true" data-planet="Saturn">💫🟡</span>
            <span class="draggable" draggable="true" data-planet="Uranus">🔵</span>
            <span class="draggable" draggable="true" data-planet="Neptune">🌊🔵</span>
        </div>
        <div class="solar-system">
            <h3>Solar System (from Sun)</h3>
            <div class="droppable" data-planet="Mercury">1st</div>
            <div class="droppable" data-planet="Venus">2nd</div>
            <div class="droppable" data-planet="Earth">3rd (Hint: We are here!)</div>
            <div class="droppable" data-planet="Mars">4th</div>
            <div class="droppable" data-planet="Jupiter">5th</div>
            <div class="droppable" data-planet="Saturn">6th</div>
            <div class="droppable" data-planet="Uranus">7th</div>
            <div class="droppable" data-planet="Neptune">8th</div>
        </div>
    </div>
    <div id="solarFeedback" class="feedback"></div>
    <button onclick="resetGameState('solarGame', loadSolarGame)" class="game-restart-btn">${i18next.t('common.restartGame')}</button>
  `;
  document.getElementById("solarFeedback").innerText = "";

  document.querySelectorAll("#solarGame .draggable").forEach(item => {
    item.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", item.getAttribute("data-planet"));
    });
  });

  document.querySelectorAll("#solarGame .droppable").forEach(zone => {
    zone.addEventListener("dragover", e => {
      e.preventDefault();
      zone.classList.add("hovered");
    });
    zone.addEventListener("dragleave", () => {
      zone.classList.remove("hovered");
    });

    zone.addEventListener("drop", e => {
      e.preventDefault();
      zone.classList.remove("hovered");
      const droppedPlanet = e.dataTransfer.getData("text/plain");
      const correctPlanet = zone.getAttribute("data-planet");

      if (droppedPlanet === correctPlanet) {
        const emoji = document.querySelector(`#solarGame .draggable[data-planet="${droppedPlanet}"]`);
        if (emoji) {
          zone.innerHTML = `${correctPlanet} ${emoji.innerText}`;
          emoji.style.display = "none";
          coins += 5;
          updateStatus();
          document.getElementById("solarFeedback").innerText = i18next.t('feedback.correctMatch');
        }
      } else {
        lives--;
        updateStatus();
        if (lives <= 0) {
          document.getElementById("solarGameContainer").innerHTML = `<p>${i18next.t('feedback.gameOver')}</p><button onclick="resetGameState('solarGame', loadSolarGame)">${i18next.t('common.restartGame')}</button>`;
        } else {
          document.getElementById("solarFeedback").innerText = i18next.t('feedback.incorrectMatch', { lives: lives });
        }
      }

      const remaining = Array.from(document.querySelectorAll("#solarGame .draggable")).filter(item => item.style.display !== "none");
      if (remaining.length === 0 && lives > 0) {
        document.getElementById("solarFeedback").innerText = i18next.t('feedback.allMatchesComplete');
      }
    });
  });
}

// ----------------------
// App Initialization
// ----------------------
document.addEventListener("DOMContentLoaded", () => {
  i18next.init({
    lng: 'en', // default language
    fallbackLng: 'en',
    resources: translations,
    debug: true
  }).then(() => {
    updateUI();
    updateStatus();
    showOnly("heroSection");
  });

  // Attach event listener for theme toggle
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  
  // Attach event listeners for language switchers
  document.querySelectorAll('.lang-switcher button').forEach(button => {
    button.addEventListener('click', (e) => {
        const lang = e.target.getAttribute('data-lang');
        changeLanguage(lang);
    });
  });
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(reg => console.log('Service Worker registered:', reg))
      .catch(err => console.error('Service Worker registration failed:', err));
  });
}