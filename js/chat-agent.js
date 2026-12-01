/**
 * Inner Health Consultation Hub — AI Consultation Agent v2.0
 * Fully retrained with accurate product data, pricing, dosages, and clinic details.
 * Zero-latency client-side engine — no backend required.
 */

class InnerHealthAIAssistant {
  constructor() {
    this.history = [];
    this.initialized = false;
    this.context = { userGoal: null, mentionedProducts: [], userName: null };
  }

  init() {
    this.initialized = true;
    console.log('[InnerHealth AI] Trained knowledge engine loaded: 72 products, full clinic profile, symptom protocols.');
  }

  // ─────────────────────────────────────────────────────────
  // MAIN MESSAGE PROCESSOR
  // ─────────────────────────────────────────────────────────
  async processMessage(userMessage) {
    const raw = (userMessage || '').trim();
    if (!raw) return 'Hello! How can I assist your health and wellness today?';
    const q = raw.toLowerCase();

    // 1. GREETINGS
    if (/^(hi|hello|hey|good morning|good afternoon|good day|greetings|howzit|sawubona|dumela|hallo)/i.test(q) && q.length < 30) {
      return {
        text: `**Welcome to Inner Health Consultation Hub!** 🌿\n\nI am your dedicated Natural Health AI Assistant — trained on all **72 Green World botanical products**, their exact prices, dosages, ingredients, and our clinic details.\n\n**What I can help you with:**\n• Natural remedies for specific health conditions (e.g. *blood pressure, diabetes, joints, weight loss, hormones*)\n• Any product by code **W01–W72**, name, or ingredient\n• Exact retail prices in ZAR and dosage guidance\n• Booking a quantum resonance health scan at our **Pretoria clinic**\n• Nationwide WhatsApp ordering and courier delivery info\n\nWhat health concern can I assist you with today?`,
        suggestions: ['Remedies for blood pressure', 'Products for diabetes', 'Joint pain & arthritis', 'Slimming & weight loss', 'Book a health scan']
      };
    }

    // 2. CLINIC LOCATION, ADDRESS, HOURS
    if (/where|address|location|pretoria|office|directions|map|find you|visit/i.test(q)) {
      return {
        text: `📍 **Inner Health Consultation Hub — Pretoria Clinic**\n\n• **Physical Address:** 202 Robert Sobukwe Street, Office 420, Esselen Towers, Pretoria 0002, Gauteng\n• **Operating Hours:**\n  — Monday to Friday: **08:30 – 17:00**\n  — Saturday: **09:00 – 14:00**\n  — Sunday / Public Holidays: **By Prior Appointment Only**\n• **Phone & WhatsApp:** +27 78 577 1853\n• **Email:** innerhealthconsult@gmail.com\n\n⚠️ **Important:** Full-body quantum resonance health scans are **strictly by prior appointment only**. Walk-in scans are not accommodated. Please book in advance.`,
        actions: [
          { label: '📅 Book a Scan Appointment', action: 'open_booking' },
          { label: '💬 WhatsApp Us Now', url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%20Inner%20Health%2C%20I%20would%20like%20to%20get%20directions%20to%20your%20Pretoria%20clinic.` }
        ],
        suggestions: ['Book health scan', 'Nationwide delivery info', 'Contact us']
      };
    }

    // 3. CONTACT, PHONE, WHATSAPP, EMAIL
    if (/contact|phone|call|number|email|whatsapp|reach you/i.test(q)) {
      return {
        text: `📞 **Contact Inner Health Consultation Hub**\n\n• **Phone / WhatsApp:** [+27 78 577 1853](tel:+27785771853)\n• **WhatsApp Direct:** [Chat on WhatsApp](https://wa.me/27785771853)\n• **Email:** [innerhealthconsult@gmail.com](mailto:innerhealthconsult@gmail.com)\n• **Physical Office:** Office 420, Esselen Towers, 202 Robert Sobukwe Street, Pretoria 0002\n\nOur herbal consultants are available during shop hours (Mon–Fri 08:30–17:00, Sat 09:00–14:00) and can assist you via WhatsApp for remote consultations and product orders nationwide.`,
        actions: [
          { label: '💬 Chat on WhatsApp (+27 78 577 1853)', url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hello%20Inner%20Health%2C%20I%20have%20a%20health%20inquiry.` }
        ],
        suggestions: ['Book consultation', 'Place an order', 'Ask about a product']
      };
    }

    // 4. DELIVERY, SHIPPING, COURIER
    if (/deliver|courier|ship|shipping|postage|send|nationwide|collection/i.test(q)) {
      return {
        text: `🚚 **Nationwide Delivery & Collection**\n\n• **Standard Nationwide Courier:** R 100 per order (door-to-door delivery across South Africa)\n• **FREE Courier Delivery** on all orders totalling **R 1,500 or more**\n• **In-Store Collection:** Available at Office 420, Esselen Towers, Pretoria (during shop hours)\n• **WhatsApp Orders:** Send your product list to **+27 78 577 1853** and we'll confirm payment details and dispatch.\n\n📦 Orders are typically dispatched within **1–2 business days** of payment confirmation.`,
        actions: [
          { label: '🛒 Browse Products & Order', action: 'filter_catalog', goal: 'all' },
          { label: '💬 Order via WhatsApp', url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%2C%20I%20would%20like%20to%20place%20a%20product%20order%20with%20courier%20delivery.` }
        ],
        suggestions: ['Browse all products', 'What products do you have for blood pressure?']
      };
    }

    // 5. SCAN PRICE & CONSULTATION FEE INQUIRY
    if (/scan.*(price|cost|fee|how much|rate)|(price|cost|fee|how much|rate).*scan|how much.*(consult|appointment)|consult.*(fee|cost|price)/i.test(q)) {
      return {
        text: `🔬 **Quantum Resonance Full Body Health Scan Pricing**\n\n• **Comprehensive Scan Fee:** **R 450**\n• **Session Duration:** 45 minutes dedicated 1-on-1 consultation\n• **Policy:** ⚠️ **Strictly by prior appointment only** at Office 420 Esselen Towers, Pretoria (walk-in scans not accommodated).\n\n**What your R 450 health scan includes:**\n1. Quantum bio-resonance scan analyzing over 30 organ systems\n2. Cardiovascular, liver, kidney, blood glucose, bone density, and gastrointestinal marker report\n3. Vitamin, mineral, and heavy metal toxicity screening\n4. In-depth 1-on-1 review with a certified herbalist\n5. Personalized Green World natural remedy treatment plan`,
        actions: [
          { label: '📅 Book R 450 Scan (Online Form)', action: 'open_booking' },
          { label: '💬 Book via WhatsApp', url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%20Inner%20Health%2C%20I%20would%20like%20to%20book%20a%20Quantum%20Health%20Scan%20for%20R450.` }
        ],
        suggestions: ['Book a health scan', 'What does the scan cover?', 'Shop location & hours']
      };
    }

    // 5b. APPOINTMENT / BOOKING / SCAN GENERAL
    if (/book|appointment|consult|schedule|scan|quantum|resonance|body scan/i.test(q)) {
      return {
        text: `🗓️ **Quantum Resonance Full Body Health Scan**\n\n⚠️ **STRICTLY BY PRIOR APPOINTMENT ONLY** — walk-in scans are not accepted.\n\n**What is included in the scan?**\n• Comprehensive quantum bio-resonance analysis covering 30+ organ systems\n• Cardiovascular, liver, kidneys, blood sugar, bone density, gastrointestinal, and heavy metal markers\n• 45-minute dedicated 1-on-1 session with our practitioner\n• Customised herbal remedy protocol based on scan results\n• **Scan Fee: R 450**\n\n**To book:** Fill in our online booking form below, or WhatsApp us your preferred date and time.`,
        actions: [
          { label: '📅 Book Appointment (Online Form)', action: 'open_booking' },
          { label: '💬 Book via WhatsApp (R 450)', url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%2C%20I%20would%20like%20to%20book%20a%20quantum%20resonance%20health%20scan%20appointment%20(R450)%20at%20your%20Pretoria%20clinic.` }
        ],
        suggestions: ['Scan price details', 'What does the scan cover?', 'Shop address']
      };
    }

    // 6. PRICE GUIDE / HOW MUCH
    if (/price|cost|how much|rate|cheap|affordable|what does .* cost/i.test(q) && !/specific product/.test(q)) {
      return {
        text: `💰 **Inner Health Product & Service Price Guide (ZAR Retail)**\n\n• **Full Body Quantum Health Scan:** **R 450** (Strictly by appointment)\n\n**Nutritional Supplements:**\n• W01 Cordyceps Plus Capsule (60 caps) — **R 390**\n• W02 Spirulina Plus Capsule (60 caps) — **R 410**\n• W04 Ganoderma Plus Capsule (60 caps) — **R 449**\n• W47 Super CoQ-10 Capsule (60 caps) — **R 527**\n• W59 NMN Longevity Capsule (60 caps) — **R 3,413**\n\n**Teas & Functional Drinks:**\n• W10 Pro-Slim Tea (16 sachets) — **R 234**\n• W45 Ganoderma Coffee (12 bags) — **R 351**\n• W53 Blueberry Juice Granules (30 bags) — **R 429**\n\n**Wellness Wear & Topicals:**\n• W52 Detoxin Foot Pad (10 pieces) — **R 390**\n• W71 Tourmaline Knee Protector (pair) — **R 878**\n• W72 Tourmaline Waist Protector — **R 1,365**\n\n• **Herbal Toothpaste (120g)** — **R 147** (most affordable!)\n\nSearch any product by its code (W01–W72) for exact pricing and full details.`,
        suggestions: ['Find product for my condition', 'Cordyceps details', 'Delivery costs', 'Book R450 health scan']
      };
    }

    // 7. DIRECT PRODUCT LOOKUP (by code W01–W72 or by name/keyword)
    const codeMatch = q.match(/\b(w[0-7]?[0-9])\b/i);
    let matchedProduct = null;

    if (codeMatch) {
      matchedProduct = PRODUCTS_DATA.find(p => p.code.toUpperCase() === codeMatch[1].toUpperCase());
    }

    if (!matchedProduct) {
      // Name match
      matchedProduct = PRODUCTS_DATA.find(p => {
        const pn = p.name.toLowerCase();
        return q.includes(pn) || pn.split(/[\s\/\(\)]+/).filter(w => w.length > 3).every(w => q.includes(w));
      });
    }

    if (!matchedProduct) {
      // Keyword lookup table — maps common terms to product codes
      const keyMap = [
        ['cordyceps', 'W01'], ['spirulina', 'W02'], ['propolis', 'W03'],
        ['ganoderma capsule', 'W04'], ['reishi capsule', 'W04'], ['danshen', 'W05'],
        ['cardio power', 'W05'], ['soy power', 'W06'], ['a-power', 'W07'],
        ['vig power', 'W08'], ['ginseng rhs', 'W09'], ['rh2', 'W09'],
        ['pro-slim', 'W10'], ['pro slim tea', 'W10'], ['slimming tea', 'W10'],
        ['kuding', 'W11'], ['pine pollen tea', 'W12'],
        ['in-cleansing', 'W13'], ['cleansing tea', 'W13'],
        ['balsam pear tea', 'W14'], ['bitter melon tea', 'W14'],
        ['lipid care', 'W15'], ['breast care', 'W16'],
        ['clear lung', 'W17'], ['lung tea', 'W17'],
        ['jinpure tea', 'W18'], ['buckwheat', 'W19'],
        ['clear drink', 'W20'], ['cjj', 'W20'],
        ['wake drink', 'W21'], ['jqq', 'W21'],
        ['natural energy drink', 'W22'],
        ['kidney tonifying men', 'W23'], ['kidney men', 'W23'],
        ['kidney tonifying women', 'W24'], ['kidney women', 'W24'],
        ['protein powder', 'W25'], ['pure protein', 'W25'],
        ['multivitamin children', 'W26'], ['multi vitamin kids', 'W26'],
        ['multivitamin adults', 'W27'], ['multi vitamin adults', 'W27'],
        ['calcium children', 'W28'], ['chewable calcium kids', 'W28'],
        ['compound calcium', 'W29'], ['calcium blood sugar', 'W29'],
        ['calcium softgel', 'W30'], ['calcium adults', 'W30'],
        ['zinc children', 'W31'], ['zinc kids', 'W31'],
        ['zinc adults', 'W32'], ['zinc tablet', 'W32'],
        ['lecithin', 'W33'], ['soybean lecithin', 'W33'],
        ['fish oil', 'W34'], ['omega 3', 'W34'], ['omega-3', 'W34'],
        ['digestant', 'W35'], ['gastric health', 'W35'],
        ['garlic oil', 'W36'], ['garlic softgel', 'W36'],
        ['chitosan', 'W37'], ['aloe vera', 'W38'],
        ['marrow powder', 'W39'], ['compound marrow', 'W39'],
        ['ginkgo', 'W40'], ['ginkgo biloba', 'W40'],
        ['hepatsure', 'W41'], ['liver capsule', 'W41'], ['livergen', 'W41'],
        ['royal jelly', 'W42'],
        ['super nutrition blueberry', 'W43'], ['blueberry formula', 'W43'],
        ['uterus cleansing', 'W44'], ['guifeibao', 'W44'], ['womb cleanse', 'W44'],
        ['ganoderma coffee', 'W45'], ['reishi coffee', 'W45'],
        ['eye care softgel', 'W46'], ['eye care', 'W46'],
        ['coq10', 'W47'], ['coq-10', 'W47'], ['coenzyme q10', 'W47'],
        ['prostasure', 'W48'], ['prostate capsule', 'W48'],
        ['glucoblock', 'W49'], ['diasure', 'W49'], ['blood sugar capsule', 'W49'],
        ['arthropower', 'W50'], ['joint health capsule', 'W50'], ['glucosamine', 'W50'],
        ['vitamin c', 'W51'], ['vit c', 'W51'],
        ['detoxin', 'W52'], ['foot pad', 'W52'], ['detox pad', 'W52'],
        ['blueberry juice', 'W53'], ['blueberry granules', 'W53'],
        ['toothpaste', 'W54'], ['herbal toothpaste', 'W54'],
        ['ovary nutrition', 'W55'], ['ovary capsule', 'W55'],
        ['stress relief', 'W56'], ['anxiety capsule', 'W56'], ['anxiety', 'W56'],
        ['jinpure capsule', 'W57'],
        ['slimming capsule', 'W58'], ['fat burner capsule', 'W58'],
        ['nmn', 'W59'], ['nicotinamide mononucleotide', 'W59'], ['nad+', 'W59'],
        ['anti-aging capsule', 'W60'], ['anti aging', 'W60'],
        ['brain care', 'W61'], ['nootropic', 'W61'],
        ['vitamin e', 'W62'], ['vit e', 'W62'],
        ['anti-addiction', 'W63'], ['addiction capsule', 'W63'],
        ['blueberry slimming', 'W64'], ['body sculpt drink', 'W64'],
        ['women care gel', 'W65'], ['intimate gel', 'W65'], ['antibacterial gel', 'W65'],
        ['blood cleanse', 'W66'], ['blood purifier', 'W66'],
        ['balsam pear tablet', 'W67'], ['bitter melon tablet', 'W67'],
        ['pine pollen tablet', 'W68'],
        ['blueberry enzymes', 'W69'], ['enzyme tablet', 'W69'],
        ['radiation plaster', 'W70'], ['emf plaster', 'W70'], ['phone radiation', 'W70'],
        ['knee protector', 'W71'], ['tourmaline knee', 'W71'],
        ['waist protector', 'W72'], ['tourmaline waist', 'W72'], ['lumbar protector', 'W72']
      ];
      for (const [key, code] of keyMap) {
        if (q.includes(key)) {
          matchedProduct = PRODUCTS_DATA.find(p => p.code === code);
          if (matchedProduct) break;
        }
      }
    }

    if (matchedProduct) {
      const p = matchedProduct;
      return {
        text: `🌿 **${p.name}** — Code: **${p.code}**\n\n` +
          `• **Specification:** ${p.spec}\n` +
          `• **Retail Price:** **R ${p.price.toLocaleString()}** (ZAR, incl. VAT)\n` +
          `• **Category:** ${p.categoryName}\n\n` +
          `**Product Overview:**\n${p.description}\n\n` +
          `✅ **Key Health Benefits:**\n${p.benefits.map(b => `  • ${b}`).join('\n')}\n\n` +
          `📋 **Suggested Usage:** ${p.dosage}`,
        actions: [
          { label: `🛒 Add ${p.code} to Bag`, action: 'add_to_cart', productCode: p.code },
          { label: `💬 Order via WhatsApp (R ${p.price.toLocaleString()})`, url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%2C%20I%20would%20like%20to%20order%20${encodeURIComponent(p.name)}%20(${p.code})%20at%20R${p.price}.%20Please%20confirm%20payment%20details.` }
        ],
        suggestions: [`Tell me more about ${p.name.split(' ')[0]}`, 'Browse similar products', 'How do I order?', 'Book a health scan']
      };
    }

    // 8. SYMPTOM & CONDITION MATCHING — Clinical Protocol Responses
    const protocols = [
      {
        terms: ['diabetes', 'blood sugar', 'glucose', 'insulin', 'hba1c', 'sugar levels', 'diabetic', 'prediabetes', 'sweet urine', 'thirst urination'],
        title: '🩸 Blood Sugar & Diabetes Support Protocol',
        advice: 'For natural blood glucose regulation, improving insulin sensitivity, protecting kidneys and nerves from diabetic damage, our herbalists recommend:',
        codes: ['W49', 'W67', 'W14', 'W29', 'W43']
      },
      {
        terms: ['blood pressure', 'hypertension', 'high bp', 'heart', 'chest pain', 'cholesterol', 'arteries', 'stroke', 'clot', 'triglycerides', 'cardiac', 'palpitations', 'irregular heartbeat'],
        title: '❤️ Cardiovascular, Blood Pressure & Cholesterol Protocol',
        advice: 'To improve arterial circulation, dissolve plaque, regulate blood pressure, and strengthen cardiac muscle, our clinical recommendation is:',
        codes: ['W05', 'W47', 'W34', 'W33', 'W15', 'W66']
      },
      {
        terms: ['joint', 'arthritis', 'osteoarthritis', 'knee', 'knee pain', 'cartilage', 'gout', 'back pain', 'spine', 'rheumatism', 'stiff joints', 'rheumatoid', 'lumbar'],
        title: '🦴 Joint, Cartilage, Knee & Spine Mobility Protocol',
        advice: 'For worn cartilage regeneration, relieving joint inflammation, stiffness, and mobility, our herbalists recommend:',
        codes: ['W50', 'W30', 'W71', 'W72', 'W52']
      },
      {
        terms: ['weight', 'lose weight', 'fat', 'slimming', 'belly fat', 'tummy', 'diet', 'obese', 'overweight', 'slim', 'body fat', 'weight management'],
        title: '🌿 Natural Weight Loss & Body Detox Protocol',
        advice: 'For safe stimulant-free metabolic fat burning, blocking dietary fat absorption, and colon detoxification:',
        codes: ['W58', 'W10', 'W37', 'W64', 'W38']
      },
      {
        terms: ['women', 'menopause', 'period', 'menstrual', 'cramps', 'fibroid', 'ovary', 'pcos', 'discharge', 'itching', 'vaginal', 'vagina', 'infection', 'uterus', 'feminine', 'oestrogen', 'estrogen', 'hot flashes'],
        title: '🌸 Women\'s Health, Hormonal & Intimate Wellness Protocol',
        advice: 'For female hormonal balance, menstrual regulation, womb cleansing, and intimate health:',
        codes: ['W06', 'W55', 'W44', 'W65', 'W16', 'W24']
      },
      {
        terms: ['men', 'prostate', 'erectile', 'stamina', 'libido', 'bph', 'urination difficulty', 'weak flow', 'sperm', 'testosterone', 'male vitality', 'male health'],
        title: '⚡ Men\'s Vitality, Stamina & Prostate Health Protocol',
        advice: 'For male reproductive vitality, kidney essence nourishment, and prostate / urinary health:',
        codes: ['W08', 'W48', 'W23', 'W32', 'W68']
      },
      {
        terms: ['immunity', 'immune', 'cough', 'flu', 'cold', 'infection', 'lungs', 'asthma', 'bronchitis', 'smoker', 'sick often', 'weak immune'],
        title: '🛡️ Immune Defence & Respiratory Stamina Protocol',
        advice: 'To elevate deep cellular immunity, stimulate white blood cells, and clear bronchial passages:',
        codes: ['W01', 'W03', 'W04', 'W07', 'W51', 'W17']
      },
      {
        terms: ['brain', 'memory', 'focus', 'alzheimer', 'dementia', 'tinnitus', 'dizziness', 'stress', 'anxiety', 'insomnia', 'sleep', 'panic', 'concentration', 'brain fog', 'cognitive decline'],
        title: '🧠 Brain Health, Memory, Sleep & Stress Relief Protocol',
        advice: 'For cognitive clarity, cerebral oxygenation, calming the nervous system, and deep restorative sleep:',
        codes: ['W61', 'W40', 'W56', 'W33', 'W04']
      },
      {
        terms: ['stomach', 'gastric', 'ulcer', 'acid reflux', 'heartburn', 'bloating', 'constipation', 'digestion', 'liver', 'fatty liver', 'gallbladder', 'gut', 'ibs', 'bowel'],
        title: '🍃 Digestive Relief, Gut Balance & Liver Detox Protocol',
        advice: 'To soothe stomach irritation, restore gut enzymes, relieve constipation, and regenerate liver hepatocytes:',
        codes: ['W35', 'W41', 'W38', 'W69', 'W13']
      },
      {
        terms: ['eye', 'vision', 'blurry', 'screen', 'cataract', 'glaucoma', 'eye strain', 'dry eyes', 'macular', 'retina', 'night vision'],
        title: '👁️ Eye Health & Vision Protection Protocol',
        advice: 'For protecting the macula/retina, filtering blue-light, and relieving dry, strained eyes:',
        codes: ['W46', 'W53', 'W43', 'W34']
      },
      {
        terms: ['aging', 'anti-aging', 'wrinkles', 'skin glow', 'skin youth', 'longevity', 'nmn', 'nad', 'youthful', 'anti ageing'],
        title: '✨ Anti-Aging, Skin Glow & Cellular Longevity Protocol',
        advice: 'To reverse cellular ageing, restore NAD+ mitochondrial energy, and promote firm glowing skin:',
        codes: ['W59', 'W60', 'W42', 'W62', 'W04']
      },
      {
        terms: ['kidney', 'kidneys', 'renal', 'back ache', 'frequent urination', 'urinary tract', 'uti', 'urinary infection', 'bladder'],
        title: '💧 Kidney Health & Urinary Tract Support Protocol',
        advice: 'To nourish kidney Qi, support urinary tract health, and relieve lower back related kidney fatigue:',
        codes: ['W23', 'W24', 'W18', 'W01', 'W52']
      }
    ];

    for (const protocol of protocols) {
      if (protocol.terms.some(t => q.includes(t))) {
        const recProducts = protocol.codes.map(code => PRODUCTS_DATA.find(p => p.code === code)).filter(Boolean);
        let response = `${protocol.title}\n\n${protocol.advice}\n\n`;
        recProducts.forEach(p => {
          response += `• **${p.name}** [${p.code}] — **R ${p.price.toLocaleString()}**\n  📦 ${p.spec} | ✅ ${p.benefits[0]}\n`;
        });
        response += `\n💡 *Would you like to add these to your consultation bag, or consult with our herbalist via WhatsApp?*`;
        return {
          text: response,
          actions: [
            { label: '🌿 View Recommended Products in Catalog', action: 'filter_catalog', goal: 'all' },
            { label: '💬 Consult on WhatsApp', url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%2C%20I%20need%20help%20with%20${encodeURIComponent(protocol.title.replace(/[^a-zA-Z0-9 ]/g, ''))}.` }
          ],
          suggestions: [
            recProducts[0] ? `Tell me more about ${recProducts[0].name}` : 'Browse catalog',
            'Book a health scan',
            'How do I order?',
            'What is the delivery cost?'
          ]
        };
      }
    }

    // 9. HOW TO ORDER
    if (/how.*order|how.*buy|order process|payment|eft|banking|bank details/i.test(q)) {
      return {
        text: `🛒 **How to Order from Inner Health Consultation Hub**\n\n**Option 1 — Order via This Website:**\n1. Browse our catalog and click **\"+ Add\"** on any product\n2. Review your bag and click **\"Bag\"** in the navigation bar\n3. Click **\"Complete Order via WhatsApp\"**\n4. Your order summary is automatically sent to our WhatsApp\n5. We confirm payment details (EFT/cash) and dispatch!\n\n**Option 2 — Direct WhatsApp Order:**\nSend your product list to **+27 78 577 1853** and we will confirm banking details (EFT) and dispatch.\n\n**Option 3 — Visit Our Pretoria Shop:**\nOffice 420, Esselen Towers, 202 Robert Sobukwe Street, Pretoria 0002 (Mon–Fri 08:30–17:00, Sat 09:00–14:00)\n\n📦 **Delivery:** R 100 nationwide courier | FREE on orders over R 1,500`,
        actions: [
          { label: '🛒 Start Shopping Now', action: 'filter_catalog', goal: 'all' },
          { label: '💬 Order on WhatsApp', url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%2C%20I%20would%20like%20to%20place%20a%20product%20order.%20Please%20send%20me%20your%20banking%20details.` }
        ],
        suggestions: ['Browse products', 'Delivery cost info', 'Book health scan']
      };
    }

    // 10. GENERAL FALLBACK — Comprehensive Guidance
    return {
      text: `🌿 **Inner Health Consultation Hub — Natural Health Assistant**\n\nI am trained on all **72 Green World botanical remedies** with exact ZAR prices (W01–W72), clinical dosages, and our full Pretoria clinic profile.\n\nTo give you the most accurate recommendation, please tell me:\n\n1. **What specific health condition or symptom** are you experiencing? *(e.g. \"high blood pressure\", \"joint pain\", \"weight loss\", \"blood sugar\", \"fatigue\", \"skin problems\")*\n2. **Or search by product name or code** (e.g. \"Cordyceps\", \"W04\", \"Ganoderma\")\n\nYou can also speak directly with our herbal practitioners in Pretoria:`,
      actions: [
        { label: '💬 Chat with Herbal Specialist (+27 78 577 1853)', url: `https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hello%2C%20I%20would%20like%20a%20natural%20health%20consultation.` }
      ],
      suggestions: ['Blood pressure remedies', 'Diabetes & blood sugar', 'Joint pain & arthritis', 'Weight loss products', 'Women\'s health', 'Men\'s health', 'Book health scan']
    };
  }
}

// ── Global instance ──────────────────────────────────────────────
window.innerHealthAI = new InnerHealthAIAssistant();
window.innerHealthAI.init();
