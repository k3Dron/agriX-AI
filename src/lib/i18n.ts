// ─── i18n: Multilingual Support ──────────────────────────────────
// Supports English, Hindi, Telugu, Tamil

export type Language = "en" | "hi" | "te" | "ta";

export const LANGUAGE_NAMES: Record<Language, string> = {
    en: "English",
    hi: "हिन्दी",
    te: "తెలుగు",
    ta: "தமிழ்",
};

type TranslationKeys =
    | "nav.dashboard"
    | "nav.diagnosis"
    | "nav.forecast"
    | "nav.advisory"
    | "nav.market"
    | "nav.sensorHub"
    | "nav.community"
    | "nav.learning"
    | "nav.schemes"
    | "nav.chat"
    | "nav.profile"
    | "market.title"
    | "market.subtitle"
    | "market.sell"
    | "market.trends"
    | "market.recentDeals"
    | "dashboard.welcome"
    | "dashboard.monitoring"
    | "dashboard.agentsOnline"
    | "diagnosis.title"
    | "diagnosis.subtitle"
    | "diagnosis.upload"
    | "diagnosis.runDiagnosis"
    | "forecast.title"
    | "forecast.subtitle"
    | "advisory.title"
    | "advisory.subtitle"
    | "advisory.whatIf"
    | "advisory.recommended"
    | "sensor.title"
    | "sensor.subtitle"
    | "sensor.managedCrops"
    | "sensor.addCrop"
    | "sensor.tryNew"
    | "sensor.simulate"
    | "sensor.stop"
    | "community.title"
    | "community.subtitle"
    | "academy.title"
    | "academy.subtitle"
    | "academy.search"
    | "academy.explore"
    | "chat.title"
    | "chat.subtitle"
    | "chat.placeholder"
    | "profile.title"
    | "profile.subtitle"
    | "common.temperature"
    | "common.humidity"
    | "common.soilMoisture"
    | "common.lightIntensity";

const translations: Record<Language, Record<TranslationKeys, string>> = {
    en: {
        "nav.dashboard": "Dashboard",
        "nav.diagnosis": "Diagnosis",
        "nav.forecast": "Weather & Climate",
        "nav.advisory": "Advisory Center",
        "nav.market": "Marketplace",
        "nav.sensorHub": "Sensor Hub",
        "nav.community": "Community App",
        "nav.learning": "Learning Hub",
        "nav.schemes": "Gov. Schemes",
        "nav.chat": "AI Chat",
        "nav.profile": "Profile",
        "market.title": "Marketplace",
        "market.subtitle": "Sell goods and track crop prices",
        "market.sell": "Sell Goods",
        "market.trends": "Price Trends",
        "market.recentDeals": "Recent Market Activity",
        "dashboard.welcome": "Welcome to",
        "dashboard.monitoring": "Monitoring",
        "dashboard.agentsOnline": "All active agents online",
        "diagnosis.title": "Disease Diagnosis",
        "diagnosis.subtitle": "Vision Agent — Explainable CNN Analysis",
        "diagnosis.upload": "Upload a leaf image to analyze",
        "diagnosis.runDiagnosis": "Run Diagnosis",
        "forecast.title": "Risk Forecast",
        "forecast.subtitle": "Prediction Agent — 7-Day Outlook",
        "advisory.title": "Advisory Center",
        "advisory.subtitle": "Advisory Agent — Interactive What-If Simulator",
        "advisory.whatIf": "What-If Simulator",
        "advisory.recommended": "Recommended Academy Lessons",
        "sensor.title": "Sensor Hub",
        "sensor.subtitle": "Multi-Crop Management & Simulation Mode",
        "sensor.managedCrops": "My Managed Crops",
        "sensor.addCrop": "Add New Crop",
        "sensor.tryNew": "Try New Crops",
        "sensor.simulate": "Simulate Sensors",
        "sensor.stop": "Stop Simulation",
        "community.title": "Community Alerts",
        "community.subtitle": "Community Agent — Location-Based Disease Mapping",
        "academy.title": "Agri-Academy",
        "academy.subtitle": "Video tutorials and crop learning",
        "academy.search": "Search lessons...",
        "academy.explore": "Explore new techniques",
        "chat.title": "AI Chat Assistant",
        "chat.subtitle": "Conversational Agent — Multilingual Expert",
        "chat.placeholder": "Ask about crops, diseases, remedies...",
        "profile.title": "Profile & History",
        "profile.subtitle": "Your activity timeline",
        "common.temperature": "Temperature",
        "common.humidity": "Humidity",
        "common.soilMoisture": "Soil Moisture",
        "common.lightIntensity": "Light Intensity",
    },
    hi: {
        "nav.dashboard": "डैशबोर्ड",
        "nav.diagnosis": "रोग निदान",
        "nav.forecast": "मौसम और जलवायु",
        "nav.advisory": "सलाह केंद्र",
        "nav.market": "बाज़ार (मार्केट)",
        "nav.sensorHub": "सेंसर हब",
        "nav.community": "सामुदायिक ऐप",
        "nav.learning": "सीखने का केंद्र",
        "nav.schemes": "सरकारी योजनाएं",
        "nav.chat": "AI चैट",
        "nav.profile": "प्रोफ़ाइल",
        "market.title": "बाज़ार",
        "market.subtitle": "सामान बेचें और फसल की कीमतें ट्रैक करें",
        "market.sell": "सामान बेचें",
        "market.trends": "कीमत के रुझान",
        "market.recentDeals": "हाल की बाज़ार गतिविधि",
        "dashboard.welcome": "स्वागत है",
        "dashboard.monitoring": "निगरानी",
        "dashboard.agentsOnline": "सभी एजेंट सक्रिय",
        "diagnosis.title": "रोग निदान",
        "diagnosis.subtitle": "विज़न एजेंट — व्याख्या योग्य CNN विश्लेषण",
        "diagnosis.upload": "विश्लेषण के लिए पत्ती की तस्वीर अपलोड करें",
        "diagnosis.runDiagnosis": "निदान चलाएं",
        "forecast.title": "जोखिम पूर्वानुमान",
        "forecast.subtitle": "भविष्यवाणी एजेंट — 7 दिन का दृष्टिकोण",
        "advisory.title": "सलाह केंद्र",
        "advisory.subtitle": "सलाहकार एजेंट — इंटरैक्टिव सिम्युलेटर",
        "advisory.whatIf": "क्या-अगर सिम्युलेटर",
        "advisory.recommended": "अनुशंसित अकादमी पाठ",
        "sensor.title": "सेंसर हब",
        "sensor.subtitle": "बहु-फसल प्रबंधन और सिमुलेशन",
        "sensor.managedCrops": "मेरी फसलें",
        "sensor.addCrop": "नई फसल जोड़ें",
        "sensor.tryNew": "नई फसलें आज़माएं",
        "sensor.simulate": "सेंसर सिमुलेट करें",
        "sensor.stop": "सिमुलेशन बंद करें",
        "community.title": "सामुदायिक अलर्ट",
        "community.subtitle": "सामुदायिक एजेंट — स्थान आधारित रोग मैपिंग",
        "academy.title": "Agri-Academy",
        "academy.subtitle": "वीडियो ट्यूटोरियल और फसल सीखना",
        "academy.search": "पाठ खोजें...",
        "academy.explore": "नई तकनीकें खोजें",
        "chat.title": "AI चैट सहायक",
        "chat.subtitle": "वार्तालाप एजेंट — बहुभाषी विशेषज्ञ",
        "chat.placeholder": "फसलों, रोगों, उपचारों के बारे में पूछें...",
        "profile.title": "प्रोफ़ाइल और इतिहास",
        "profile.subtitle": "आपकी गतिविधि समयरेखा",
        "common.temperature": "तापमान",
        "common.humidity": "आर्द्रता",
        "common.soilMoisture": "मिट्टी की नमी",
        "common.lightIntensity": "प्रकाश तीव्रता",
    },
    te: {
        "nav.dashboard": "డాష్‌బోర్డ్",
        "nav.diagnosis": "రోగ నిర్ధారణ",
        "nav.forecast": "వాతావరణం",
        "nav.advisory": "సలహా కేంద్రం",
        "nav.market": "మార్కెట్",
        "nav.sensorHub": "సెన్సార్ హబ్",
        "nav.community": "సముదాయం",
        "nav.learning": "అకాడమీ",
        "nav.schemes": "పథకాలు",
        "nav.chat": "AI చాట్",
        "nav.profile": "ప్రొఫైల్",
        "market.title": "మార్కెట్ ప్లేస్",
        "market.subtitle": "వస్తువులను అమ్మండి మరియు ధరలను ట్రాక్ చేయండి",
        "market.sell": "వస్తువులను అమ్మండి",
        "market.trends": "ధరల ధోరణులు",
        "market.recentDeals": "ఇటీవలి మార్కెట్ కార్యకలాపాలు",
        "dashboard.welcome": "స్వాగతం",
        "dashboard.monitoring": "పర్యవేక్షణ",
        "dashboard.agentsOnline": "అన్ని ఏజెంట్లు ఆన్‌లైన్",
        "diagnosis.title": "రోగ నిర్ధారణ",
        "diagnosis.subtitle": "విజన్ ఏజెంట్ — వివరణాత్మక CNN విశ్లేషణ",
        "diagnosis.upload": "విశ్లేషణ కోసం ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
        "diagnosis.runDiagnosis": "నిర్ధారణ అమలు చేయండి",
        "forecast.title": "ప్రమాద అంచనా",
        "forecast.subtitle": "అంచనా ఏజెంట్ — 7 రోజుల వీక్షణ",
        "advisory.title": "సలహా కేంద్రం",
        "advisory.subtitle": "సలహా ఏజెంట్ — ఇంటరాక్టివ్ సిమ్యులేటర్",
        "advisory.whatIf": "ఏమి-అయితే సిమ్యులేటర్",
        "advisory.recommended": "సిఫార్సు చేసిన అకాడమీ పాఠాలు",
        "sensor.title": "సెన్సార్ హబ్",
        "sensor.subtitle": "బహుళ-పంట నిర్వహణ & అనుకరణ",
        "sensor.managedCrops": "నా పంటలు",
        "sensor.addCrop": "కొత్త పంట జోడించు",
        "sensor.tryNew": "కొత్త పంటలు ప్రయత్నించండి",
        "sensor.simulate": "సెన్సార్లను అనుకరించు",
        "sensor.stop": "అనుకరణ ఆపు",
        "community.title": "సముదాయ హెచ్చరికలు",
        "community.subtitle": "సముదాయ ఏజెంట్ — స్థాన-ఆధారిత మ్యాపింగ్",
        "academy.title": "Agri-Academy",
        "academy.subtitle": "వీడియో ట్యుటోరియల్స్",
        "academy.search": "వెతకండి",
        "academy.explore": "అన్వేషించండి",
        "chat.title": "AI చాట్ సహాయకుడు",
        "chat.subtitle": "సంభాషణ ఏజెంట్ — బహుభాషా నిపుణుడు",
        "chat.placeholder": "పంటలు, వ్యాధులు, నివారణల గురించి అడగండి...",
        "profile.title": "ప్రొఫైల్ & చరిత్ర",
        "profile.subtitle": "మీ కార్యకలాప కాలక్రమం",
        "common.temperature": "ఉష్ణోగ్రత",
        "common.humidity": "తేమ",
        "common.soilMoisture": "నేల తేమ",
        "common.lightIntensity": "కాంతి తీవ్రత",
    },
    ta: {
        "nav.dashboard": "டாஷ்போர்டு",
        "nav.diagnosis": "நோய் கண்டறிதல்",
        "nav.forecast": "வானிலை",
        "nav.advisory": "ஆலோசனை மையம்",
        "nav.market": "சந்தை",
        "nav.sensorHub": "செన్சார் ஹப்",
        "nav.community": "சமூக எச்சரிக்கை",
        "nav.learning": "அகாடமி",
        "nav.schemes": "திட்டங்கள்",
        "nav.chat": "AI அரட்டை",
        "nav.profile": "சுயவிவரம்",
        "market.title": "சந்தை",
        "market.subtitle": "பொருட்களை விற்று விலை நிலவரங்களை கவனிக்கவும்",
        "market.sell": "பொருட்களை விற்கவும்",
        "market.trends": "விலை நிலவரங்கள்",
        "market.recentDeals": "சமீபத்திய சந்தை செயல்பாடுகள்",
        "dashboard.welcome": "வரவேற்கிறோம்",
        "dashboard.monitoring": "கண்காணிப்பு",
        "dashboard.agentsOnline": "அனைத்து ஏஜெண்டுகளும் ஆன்லைனில்",
        "diagnosis.title": "நோய் கண்டறிதல்",
        "diagnosis.subtitle": "விஷன் ఏజెంట్ — వివరణాత్మక CNN విశ్లేషణ",
        "diagnosis.upload": "பகுப்பாய்வுக்கு இலை படத்தை பதிவேற்றவும்",
        "diagnosis.runDiagnosis": "கண்டறிதலை இயக்கு",
        "forecast.title": "ஆபத்து முன்னறிవిப்பு",
        "forecast.subtitle": "முன்கணிப்பு ఏజెంట్ — 7 நாள் பார்வை",
        "advisory.title": "ஆலோசனை மையம்",
        "advisory.subtitle": "ஆலோசகர் ఏజెంట్ — ஊடாடும் சிமுலேட்டர்",
        "advisory.whatIf": "என்ன-ஒருவேளை சிமுலேட்டர்",
        "advisory.recommended": "பரிந்துரைக்கப்பட்ட அகாடமி பாடங்கள்",
        "sensor.title": "సెన్సార్ హబ్",
        "sensor.subtitle": "பல-பயிர்கள் మేలాண்மை & உருவகப்படுத்துதல்",
        "sensor.managedCrops": "என் பயிர்கள்",
        "sensor.addCrop": "புதிய பயிர் சேர்க்க",
        "sensor.tryNew": "புதிய பயிர்களை முயற்சிக்கவும்",
        "sensor.simulate": "సెన్సార్లను உருவகப்படுத்து",
        "sensor.stop": "நிறுத்து",
        "community.title": "சமூக எச்சரிக்கை",
        "community.subtitle": "சமூக ఏజెంట్ — இடம் சார்ந்த మేッピング",
        "academy.title": "வேளாண் அகாடமி",
        "academy.subtitle": "வீடியோ பாடங்கள்",
        "academy.search": "தேடுங்கள்",
        "academy.explore": "ஆராயுங்கள்",
        "chat.title": "AI அரட்டை உதவியாளர்",
        "chat.subtitle": "உரையாடல் ఏజెండ్ — பல மொழி నిపుணர்",
        "chat.placeholder": "பயிர்கள், நோய்கள், தீர்வுகள் பற்றி கேளுங்கள்...",
        "profile.title": "சுயவிவரம் & வரலாறு",
        "profile.subtitle": "உங்கள் செயல்பாட்டு காலவரிசை",
        "common.temperature": "வெப்பநிலை",
        "common.humidity": "ஈரப்பதம்",
        "common.soilMoisture": "மண் ஈரப்பதம்",
        "common.lightIntensity": "ஒளி தீவிரம்",
    },
};

export function t(key: TranslationKeys, lang: Language): string {
    return translations[lang]?.[key] || translations.en[key] || key;
}
