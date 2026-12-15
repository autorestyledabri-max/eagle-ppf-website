/* ==========================================================================
   EDITABLE DATA  —  the only block anyone needs to touch to update content.
   In the Next.js build each key below becomes its own file under /data.
   ========================================================================== */
/* Paanchon series par common features (packaging par bhi yahi chhape hain) */
const COMMON_FEATURES = [
  "High clarity",
  "Self healing",
  "Scratch resistant",
  "UV protection",
  "Stain resistant",
  "Easy maintenance"
];

const DATA = {

  /* ---- data/site.ts ---------------------------------------------------- */
  site: {
    name: "Eagle PPF",
    tagline: "Paint protection film",
    domain: "eagleppf.in",
    build: "20260926-M",   // footer me dikhta hai — kaunsa version live hai, turant pata chal jaye
    // Per-route <title> and meta description. Used by the router for SEO.
    meta: {}   // meta ab har page ki apni file me hai: assets/js/pages/<page>.js
  },

  /* ---- data/navigation.ts ---------------------------------------------- */
  navigation: {
    primary: [
      { label: "Home",        href: "/" },
      { label: "About",       href: "/about" },
      { label: "PPF Films",   href: "/paint-protection-film" },
      { label: "Precut",      href: "/precut" },
      { label: "Ceramic",     href: "/ceramic" },
      { label: "Distributor", href: "/distributor" },
      { label: "Contact",     href: "/contact" },
      { label: "Blog",        href: "/blog" }
    ],
    footer: [
      { label: "Home", href: "/" },
      { label: "About & founder", href: "/about" },
      { label: "PPF series", href: "/paint-protection-film" },
      { label: "Precut PPF", href: "/precut" },
      { label: "Ceramic & graphene coating", href: "/ceramic" },
      { label: "Become a distributor", href: "/distributor" },
      { label: "Contact us", href: "/contact" },
      { label: "Blog", href: "/blog" }
    ]
  },

  cta: {
    products: "Explore products",
    detail:   "View details",
    quote:    "Request a quote",
    distributor: "Apply for distribution",
    enquire:  "Enquire now",
    contact:  "Contact us",
    about:    "About Eagle PPF"
  },

  /* ---- data/company.ts --------------------------------------------------
     Everything marked ph:true renders in the amber placeholder style so it
     can never be mistaken for approved copy. Set ph:false once confirmed. */
  company: {
    headline: "Guard the finish.",
    headlineAccent: "Own the road.",   // last word renders outlined in red
    heroLead: { ph:false, text:"Premium paint protection film supply and expert installation under one roof. Eleven years on, still protecting the paint people paid for \u2014 across India." },
    /* Home page ke "About" block ka H1 aur paragraph (sirf Home par dikhta hai) */
    homeAbout: {
      title: "Eagle PPF – Trusted PPF Supplier & Best PPF Brand in India",
      text:  "Eagle PPF is an Indian Leading protection film brand and a trusted PPF Supplier, that is providing high-quality TPU & PCU Films for customers and businesses across India. With a strong focus on quality, modernization and customer’s needs satisfaction, we aim to establish Eagle PPF among the best PPF brands in India. Our Auto PPF Films feature Instant Self-Healing Technology, Anti-Yellowing Properties and Hydrophobic Protection, helping maintain your car's original paint, gloss and appearance. We offer multiple PPF grades to meet different protection requirements, making Eagle PPF a reliable choice for customers searching for the best PPF for cars. Whether you are a professional car detailer, PPF installer, automotive dealer or distributor looking for a dependable wholesale PPF Supplier, Eagle PPF offers premium-quality products and business partnership opportunities at competitive Auto Market. If you are comparing different PPF brands in India or searching for the best PPF company for your automotive PPF business, choose Eagle PPF for premium film quality, professional support with E-warranty and reliable PPF supply solutions."
    },
    intro: { ph:false, text:"For over 11 years Eagle PPF has helped car owners safeguard the look and value of their vehicles \u2014 supplying premium paint protection film and fitting it ourselves, so the quality holds from the film to the final finish." },
    aboutParas: [
      "For over 11 years, Eagle PPF has been a trusted name in paint protection film, helping car owners safeguard the look and value of their vehicles. What started as a focused effort to bring high-quality PPF solutions to car owners has grown into a full-fledged brand offering both premium film supply and expert installation, all under one roof.",
      "At Eagle PPF, we understand that your car is more than just a machine \u2014 it's an investment and, for many, a passion. That's why we deal in multiple types of paint protection film, from gloss and matte finishes to self-healing and stealth variants, ensuring every customer finds the right fit for their vehicle and style. And because we handle the installation ourselves, you get consistent quality from the film to the final finish.",
      "Over the years, we've built our reputation on three pillars: quality material, precision application, and customer trust. Every film we supply and fit is tested and applied with care against scratches, stone chips, UV rays, and everyday wear \u2014 so your car stays showroom-fresh for years to come.",
      "With more than a decade of experience, thousands of vehicles protected, and a growing community of satisfied customers, Eagle PPF continues to set the standard for paint protection in the industry. We're not just selling film \u2014 we're protecting what matters to you, from start to finish."
    ],
    stats: [
      { value:"11+",       label:"Years in paint protection" },
      { value:"2015",      label:"Established" },
      { value:"Pan India", label:"Service coverage" },
      { value:"5",         label:"Film grades" }
    ],
    values: [
      { title:"Quality material", text:{ ph:false, text:"We deal in multiple types of film \u2014 gloss, matte, self-healing and stealth \u2014 and supply only what we are willing to fit ourselves." } },
      { title:"Precision application", text:{ ph:false, text:"Installation is handled in-house, so the finish never depends on someone else's workmanship." } },
      { title:"Customer trust", text:{ ph:false, text:"Clear grades and stated warranties, so an owner knows exactly what they are buying." } }
    ],
    capabilities: [
      "Premium paint protection film supply",
      "Professional in-house installation",
      "Gloss, matte, self-healing and stealth variants",
      "Five grades, from entry-level to lifetime warranty",
      "100% TPU film across all five grades",
      "Pan-India service"
    ],
    pillars: [
      { title:"Film and fitting, one team", text:{ ph:false, text:"We supply the film and install it ourselves. Nothing is handed off, so quality holds from the roll to the finished panel." } },
      { title:"Eleven years of it", text:{ ph:false, text:"Established in 2015, with more than a decade of vehicles protected and a customer base built on repeat work and referrals." } },
      { title:"A grade for every budget", text:{ ph:false, text:"Five films from Crystal to Platinum \u2014 essential coverage at one end, a lifetime warranty at the other." } },
      { title:"Warranty in writing", text:{ ph:false, text:"Every grade carries a stated warranty \u2014 from 3 years on Crystal to lifetime on Platinum." } }
    ]
  },

  /* ---- data/contact.ts -------------------------------------------------- */
  contact: {
    address:  { ph:false, text:"Block B, 76A, Dabri - Palam Rd, Vaishali, Vaishali Colony, Dashrath Puri, New Delhi, Delhi, 110045" },
    phone:    { ph:false, text:"+91 84477 66815" },
    phoneRaw: "918447766815",
    whatsapp: { ph:false, text:"+91 84477 66815" },
    email:    { ph:false, text:"Eagleppf@gmail.com" },
    hours:    { ph:false, text:"Tuesday\u2013Sunday, 10:30 AM \u2013 7:00 PM. Monday closed." },
    areaServed: "Pan India",
    mapsLink: "https://maps.app.goo.gl/Vyag3aNwXgYVz4wo7",
    // Short link (maps.app.goo.gl) iframe me nahi chalta, isliye embed naam + pate se hai.
    mapEmbed: "https://www.google.com/maps?q=EAGLE+PPF,+Block+B,+76A,+Dabri+-+Palam+Rd,+Vaishali,+Vaishali+Colony,+Dashrath+Puri,+New+Delhi,+Delhi+110045&z=17&output=embed",
    // Sirf wahi links jo confirm hain. Naya link milte hi yahan add kar do.
    socials: [
      { label:"Instagram", href:"https://www.instagram.com/eaglepaintprotectionfilm", icon:"instagram" }
    ],
    requirementOptions: ["Full body coverage","Front end / high-impact areas","Selected panels","Interior surfaces","Bulk / dealer supply","Not sure yet"]
  },

  /* ---- data/paint-protection-film.ts -------------------------------------------------
     Add a product by copying one object. Nothing else in the site changes:
     the products grid, the dropdown in the quote form, the related-products
     strip and the /paint-protection-film/<slug> page all read from this array. */
  products: [
    {
      slug:"crystal", metaTitle:"Crystal Series PPF — 180 Micron, 3 Year Warranty | Eagle PPF", metaDesc:"Eagle PPF Crystal: entry-level 100% TPU paint protection film, 180 micron, 3 year warranty.", name:"Crystal", series:"Crystal Series", tier:1,
      micron:180, accent:"#4EC8E8", tagline:"Protect your pride",
      category:"Paint protection film", status:"available",
      image:"assets/img/products/crystal.jpg",
      shortDescription:{ ph:false, text:"Entry-level protection with the clarity and finish kept intact." },
      description:{ ph:false, text:"Our entry-level film, designed for car owners who want reliable, affordable protection without compromising on clarity and finish. Built on the same 100% TPU construction as the rest of the range." },
      gallery:[],
      features: COMMON_FEATURES,
      specifications:[
        { label:"Thickness",        value:"180 micron" },
        { label:"Film", value:"100% TPU - Best film" },
        { label:"Warranty",          value:"3 years" },
        { label:"Position in range", value:"Grade 1 of 5" }
      ],
      applications:["Full body","Front end","High-impact panels","Doors and sills"],
      warranty:{ ph:false, text:"3 years warranty." }
    },
    {
      slug:"silver", metaTitle:"Silver Series PPF — 190 Micron, 5 Year Warranty | Eagle PPF", metaDesc:"Eagle PPF Silver: 190 micron 100% TPU paint protection film with a 5 year warranty.", name:"Silver", series:"Silver Series", tier:2,
      micron:190, accent:"#C6CBD2", tagline:"Protect your pride",
      category:"Paint protection film", status:"available",
      image:"assets/img/products/silver.jpg",
      shortDescription:{ ph:false, text:"Thicker film for daily driving, with a 5-year warranty." },
      description:{ ph:false, text:"A step up in durability and thickness, Silver offers stronger everyday protection backed by a 5-year warranty for added peace of mind." },
      gallery:[],
      features: COMMON_FEATURES,
      specifications:[
        { label:"Thickness",        value:"190 micron" },
        { label:"Film", value:"100% TPU - Best film" },
        { label:"Warranty",          value:"5 years" },
        { label:"Position in range", value:"Grade 2 of 5" }
      ],
      applications:["Full body","Front end","High-impact panels","Doors and sills"],
      warranty:{ ph:false, text:"5 years warranty." }
    },
    {
      slug:"gold", metaTitle:"Gold Series PPF — 200 Micron, 5 Year Warranty | Eagle PPF", metaDesc:"Eagle PPF Gold: 200 micron 100% TPU paint protection film with a 5 year warranty.", name:"Gold", series:"Gold Series", tier:3,
      micron:200, accent:"#D4A73C", tagline:"Protect your pride",
      category:"Paint protection film", status:"available",
      image:"assets/img/products/gold.jpg",
      shortDescription:{ ph:false, text:"Thicker 200 micron film with a 5-year warranty." },
      description:{ ph:false, text:"Built for car owners who want extended protection and confidence, Gold combines a thicker 200 micron film with a 5-year warranty." },
      gallery:[],
      features: COMMON_FEATURES,
      specifications:[
        { label:"Thickness",        value:"200 micron" },
        { label:"Film", value:"100% TPU - Best film" },
        { label:"Warranty",          value:"5 years" },
        { label:"Position in range", value:"Grade 3 of 5" }
      ],
      applications:["Full body","Front end","High-impact panels","Doors and sills"],
      warranty:{ ph:false, text:"5 years warranty." }
    },
    {
      slug:"diamond", metaTitle:"Diamond Series PPF — 210 Micron, 8 Year Warranty | Eagle PPF", metaDesc:"Eagle PPF Diamond: premium 210 micron 100% TPU paint protection film with an 8 year warranty.", name:"Diamond", series:"Diamond Series", tier:4,
      micron:210, accent:"#7FB7F0", tagline:"Protect your pride",
      category:"Paint protection film", status:"available",
      image:"assets/img/products/diamond.jpg",
      shortDescription:{ ph:false, text:"Premium grade: thicker, tougher, built to last." },
      description:{ ph:false, text:"Our premium-grade film for those who demand serious long-term protection — thicker, tougher, and built to last." },
      gallery:[],
      features: COMMON_FEATURES,
      specifications:[
        { label:"Thickness",        value:"210 micron" },
        { label:"Film", value:"100% TPU - Best film" },
        { label:"Warranty",          value:"8 years" },
        { label:"Position in range", value:"Grade 4 of 5" }
      ],
      applications:["Full body","Front end","High-impact panels","Doors and sills"],
      warranty:{ ph:false, text:"8 years warranty." }
    },
    {
      slug:"platinum", metaTitle:"Platinum Series PPF — 220 Micron, Lifetime Warranty | Eagle PPF", metaDesc:"Eagle PPF Platinum: 220 micron 100% TPU paint protection film with a lifetime warranty.", name:"Platinum", series:"Platinum Series", tier:5,
      micron:220, accent:"#E3E7EC", tagline:"The ultimate shield",
      category:"Paint protection film", status:"available",
      image:"assets/img/products/platinum.jpg",
      shortDescription:{ ph:false, text:"The top of the range: 220 micron with a lifetime warranty." },
      description:{ ph:false, text:"The pinnacle of our range. Platinum offers unmatched thickness and a lifetime warranty — true end-to-end protection for the life of your vehicle." },
      gallery:[],
      features: COMMON_FEATURES,
      specifications:[
        { label:"Thickness",        value:"220 micron" },
        { label:"Film", value:"100% TPU - Best film" },
        { label:"Warranty",          value:"Lifetime" },
        { label:"Position in range", value:"Grade 5 of 5" }
      ],
      applications:["Full body","Front end","High-impact panels","Doors and sills"],
      warranty:{ ph:false, text:"Lifetime warranty." }
    }
  ],

  /* ---- /paint-protection-film page ka extra content (Word file se) -------
     Yahan text badlo - page apne aap update ho jaata hai. -------------- */
  ppfPage: {
    "h1": "Paint Protection Film — Premium TPU & PCU PPF by Eagle",
    "intro": [
      "Your car is an investment, and over time sun, dust, rain, stone chips and scratches damage its paint shine. Paint protection film (PPF) is a clear, long-lasting layer applied over your car’s paint to protect it every day.",
      "Eagle PPF is the best Indian brand in the auto PPF industry since 2014. We are globally known for providing the best TPU & PCU PPF. We are a trusted TPU film and PCU film supplier, and we also do professional installation. Whether you are a car owner, detailing studio or dealer, Eagle offers quality film at an affordable price."
    ],
    "whatIs": {
      "image": "/assets/img/ppf-what-is.jpg",
      "imageAlt": "Eagle PPF installer applying paint protection film on the front fender of a red car",
      "title": "What Is Paint Protection Film?",
      "paras": [
        "Paint protection film is a thin, clear and flexible film. It is also known as car PPF film, PPF film or car paint film. It is applied on the car body to protect the original paint.",
        "It forms a protective layer between your car’s original paint and the outside elements. A good quality paint protection film may help to minimise the effect of stone chips, light scratches, road debris and environmental pollutants.",
        "There are various types of modern car paint protection film. They include TPU paint protection film, other specialised PPF films, gloss PPF, matte paint protection film and satin PPF.",
        "In contrast to traditional car paint protection systems, PPF offers a physical barrier of film over the painted surfaces of the vehicle.",
        "Eagle focuses on TPU and PCU PPF films that are used in paint protection applications."
      ]
    },
    "types": {
      "title": "Types of Paint Protection Film",
      "lead": [
        "Choosing the right paint protection film depends on your car, budget, appearance and protection requirements.",
        "Here are some of the most common types of paint protection film available in the automotive market."
      ],
      "items": [
        {
          "title": "TPU Paint Protection Film",
          "paras": [
            "TPU paint protection film is made using Thermoplastic Polyurethane material.",
            "It is generally used in premium car paint protection film applications due to its flexibility, impact and chemical resistance, self-healing and instant self-healing property, and suitability for protective film construction."
          ]
        },
        {
          "title": "PCU Paint Protection Film",
          "paras": [
            "PCU PPF is another product category, known for its non-yellowing property because of its Polycarbonate Urethane material.",
            "Aliphatic PPF offers excellent UV resistance, anti-yellowing, superior optical clarity, high gloss, self-healing properties, chemical resistance, flexibility and long-lasting paint protection."
          ]
        }
      ],
      "closing": "Eagle aims to bring TPU and PCU PPF film solutions to the automotive protection market."
    },
    "finishes": {
      "title": "Finishes of Paint Protection Films",
      "items": [
        {
          "title": "Gloss Finish Paint Protection Film",
          "image": "/assets/img/finishes/gloss-finish-ppf.jpg",
          "imageAlt": "Gloss finish paint protection film on a white car with Eagle PPF, front, rear and side views",
          "imageH": 1067,
          "paras": [
            "Gloss PPF is perfect for those who want to keep their vehicle looking shiny.",
            "Gloss paint protection film offers a smooth, shiny finish and protects the original paint.",
            "It is a popular choice for luxury and premium cars and for customers who like a showroom shine."
          ]
        },
        {
          "title": "Matte Finish Paint Protection Film",
          "image": "/assets/img/finishes/matte-finish-ppf.jpg",
          "imageAlt": "Matte finish paint protection film on a red car with Eagle PPF, front, side and rear views",
          "imageH": 1071,
          "paras": [
            "Matte paint protection film is designed for customers who want a sophisticated non-glossy appearance.",
            "It can give a glossy painted car a stylish matte look while providing a protective film layer.",
            "Matte PPFs are becoming more popular with customers looking for a unique and modern finish for their car."
          ]
        },
        {
          "title": "Satin Finish Paint Protection Film",
          "image": "/assets/img/finishes/satin-finish-ppf.jpg",
          "imageAlt": "Satin finish paint protection film on a red car with Eagle PPF, front, side and rear views",
          "imageH": 1066,
          "paras": [
            "Satin PPF gives you a finish between gloss and matte.",
            "The result is a smooth, soft-sheen appearance without the high reflection of a glossy finish or the flat look of traditional matte finishes.",
            "Satin finish PPF is a great styling choice for customers who want a subtle and premium finish."
          ]
        }
      ]
    },
    "why": {
      "title": "Why Choose Eagle PPF — Premium Quality & Advanced Paint Protection",
      "items": [
        {
          "title": "Premium Material",
          "text": "Eagle PPF offers non-yellowing properties for long-lasting clarity and superior auto paint protection by using Lubrizol-grade Aliphatic TPU PPF and PCU PPF."
        },
        {
          "title": "Crystal-Clear Clarity",
          "text": "Eagle Paint Protection Film helps maintain the original paint colour and natural appearance of your car because of its excellent transparency and colour stability."
        },
        {
          "title": "Advanced Top Coat",
          "text": "Eagle PPF has hydrophobic, stain- and chemical-resistant, self-healing and instant self-healing top-coat technology for improved surface protection and a premium finish."
        },
        {
          "title": "USA Ashland Adhesive",
          "text": "USA Ashland adhesive, which has been developed to reduce glue residue on the vehicle’s paint surface after expert PPF removal, is used in all Eagle Paint Protection Films."
        },
        {
          "title": "Multiple Thickness Options",
          "text": "Eagle TPU and PCU Paint Protection Films come in a range of thicknesses, from 180 to 220 microns, suitable for different protection needs."
        },
        {
          "title": "E-Warranty",
          "text": "Eagle PPF provides warranty coverage ranging from 3 years to lifetime, depending on the selected product series and the relevant e-warranty conditions."
        }
      ]
    },
    "faq": {
      "title": "Frequently Asked Questions",
      "items": [
        {
          "q": "What is the best paint protection film?",
          "a": "The ideal paint protection film is a clear, self-healing TPU or PCU film from a trusted manufacturer that comes with a warranty. Eagle PPF provides both."
        },
        {
          "q": "What is the difference between TPU PPF and PCU PPF?",
          "a": "Both are excellent. TPU is widely used for self-healing and strength. PCU has a clean finish, is smooth, and is simple to install. Our team can help you decide."
        },
        {
          "q": "Does PPF damage my original paint?",
          "a": "No. PPF is safe to remove and protects the paint when installed by expert PPF installers."
        },
        {
          "q": "What is Instant Self-Healing PPF?",
          "a": "Instant self-healing PPF is designed to recover from certain minor surface scratches quickly. The actual recovery time depends on the product’s chemical structure and the surrounding environment."
        },
        {
          "q": "What is a satin finish PPF?",
          "a": "Satin PPF sits between glossy and matte textures and provides a delicate shine. Customers who like a slightly luxurious look can use it."
        },
        {
          "q": "PPF coating vs PPF film — what is the difference?",
          "a": "Many people search for PPF coating, PPF car coating or PPF coating for car. However, PPF is not a liquid coating; it is a film. Ceramic coating is a thin liquid layer, while PPF is thick and offers strong protection against chipping and scratches. To get the best results, most customers install PPF first and apply ceramic coating on top."
        }
      ]
    }
  },

  /* ---- /precut page ka extra content (Word file se). Yahan text badlo. ---- */
  precutPage: {
    "h1": "Interior PPF — Premium Precut Interior Protection Film for Cars",
    "intro": "The interior of your car should be protected just as well as the exterior. Daily use, dust, fingerprints, keys and routine cleaning can cause scratches and damage on highly sensitive interior surfaces. Touchscreens, glossy finishes, dashboard components and piano-black panels are especially exposed to regular wear.",
    "protect": {
      "title": "Protect Your Car’s Interior with Premium Interior PPF",
      "paras": [
        "Eagle is the best precut PPF brand in India, offering premium materials, advanced film technology and vehicle-specific cutting patterns. Our interior films are made to offer reliable protection with a smooth, clear and clean finish.",
        "Whether you drive a Hyundai, Toyota, Mahindra, BMW, Mercedes-Benz or any high-end automobile, Eagle PPF keeps the interior of your vehicle looking clean, neat, new and well-maintained."
      ]
    },
    "why": {
      "title": "Why Choose Eagle PPF Interior PPF?",
      "lead": [
        "Eagle is a leading Indian brand in the auto PPF industry that specialises in premium precut PPF solutions for modern luxury cars. We offer high-quality interior protection by using modern TPU film technology with carefully cut patterns.",
        "Eagle PPF is unique for the following reasons:"
      ],
      "items": [
        {
          "title": "Premium Quality TPU Material",
          "text": "Eagle Interior Precut Films are made from premium 190-micron TPU. Because of its flexibility, clarity and durability, TPU (thermoplastic polyurethane) is a good choice for protecting sensitive interior car surfaces."
        },
        {
          "title": "Instant Self-Healing Technology",
          "text": "Our cutting-edge interior films feature instant self-healing technology. The top layer is designed to remove light surface scratches quickly, helping to maintain a smoother and cleaner appearance."
        },
        {
          "title": "High Clarity and Transparency",
          "text": "A high-quality interior protection film protects your luxury car without affecting its original look. Because of Eagle interior films’ excellent clarity and transparency, the original colour, texture and finish of your interior panels remain visible."
        },
        {
          "title": "Precision-Cut Precut Film",
          "text": "Our precut film patterns are made to fit the size and shape of specific car interior panels. Precut patterns reduce the need for manual cutting during installation and help achieve perfect coverage."
        },
        {
          "title": "Protection for Premium Interior Surfaces",
          "text": "Interior PPF helps to shield soft and frequently handled surfaces from normal wear, fingerprints, minor marks and scratches."
        },
        {
          "title": "World-Class Quality from an Indian Brand",
          "text": "Eagle is proud to be an Indian auto film brand offering high-quality interior protection films. A focus on high-quality TPU materials, advanced technology and exact cutting makes Eagle a reliable choice for car detailers and car professionals."
        }
      ]
    },
    "protects": {
      "title": "What Does Interior PPF Protect?",
      "lead": [
        "The glossy finishes and touchscreen interiors of modern automobiles are easily damaged by regular use.",
        "Eagle PPF Interior Films have been developed for specific interior surfaces, such as:"
      ],
      "items": [
        {
          "title": "Infotainment Screens",
          "text": "Helps protect touchscreen surfaces from common stains and scratches."
        },
        {
          "title": "Digital Instrument Clusters",
          "text": "Gives sensitive display surfaces a layer of protection."
        },
        {
          "title": "Piano Black Interior Panels",
          "text": "Helps maintain the glossy appearance of scratch-sensitive surfaces."
        },
        {
          "title": "Centre Console",
          "text": "Protects the areas around the controls and gear selector that are regularly touched."
        },
        {
          "title": "Dashboard Trims",
          "text": "Helps maintain the original finish of some dashboard surfaces."
        },
        {
          "title": "Door Interior Trims",
          "text": "Helps maintain the stylish, shiny look of door panels."
        }
      ],
      "closing": "With the right interior PPF product, you can maintain the original appearance of your car’s interior for a longer period of time."
    },
    "preferred": {
      "title": "Why Eagle PPF Is a Preferred Choice for Interior Films",
      "lead": [
        "A premium finish and long-lasting protection depend on choosing the correct interior film brand.",
        "Eagle PPF focuses on three important things:"
      ],
      "items": [
        {
          "title": "Quality",
          "text": "TPU-based interior protective films of superior quality."
        },
        {
          "title": "Precision",
          "text": "Precut film patterns developed for specific car types."
        },
        {
          "title": "Performance",
          "text": "Outstanding film clarity and advanced self-healing property."
        }
      ],
      "closing": [
        "Our objective is straightforward: by providing superior Indian automobile film solutions, we want to increase the supply of luxury car interior protection.",
        "Eagle provides interior precut film products made to fulfil professional needs, whether you are an automobile dealer, professional installer, detailing shop or car owner."
      ]
    },
    "faq": {
      "title": "Frequently Asked Questions",
      "items": [
        {
          "q": "What is Interior PPF?",
          "a": "Interior PPF is a clear protective film used on specific car interior surfaces, including dashboard trims, centre consoles, piano-black panels and touchscreens. It helps shield these surfaces from normal wear, minor scuffs and scratches."
        },
        {
          "q": "What is Precut PPF?",
          "a": "Precut PPF is a protective film with patterns made for particular car models and panels. It helps achieve precise coverage and reduces the need for manual cutting during installation."
        },
        {
          "q": "Is Interior PPF good for new cars?",
          "a": "Yes. Installing interior PPF on a new car keeps the interior looking cleaner and better maintained while protecting sensitive parts from daily damage."
        },
        {
          "q": "Is Eagle Interior PPF suitable for Hyundai cars?",
          "a": "Eagle provides interior film patterns specifically adapted to certain Hyundai vehicles. To verify availability, contact our team with the model, year and variant of your vehicle."
        }
      ]
    }
  },

  /* ---- /ceramic page ka extra content (Word file se). Yahan text badlo. ---- */
  ceramicPage: {
    "h1": "Best Ceramic Coating for Cars in India — Eagle PPF",
    "intro": [
      "Eagle Ceramic Coating gives your car a premium look by enhancing paint gloss, boosting its water repellency and making everyday car maintenance easier. Eagle, an Indian automotive protection brand, is designed to provide high-quality ceramic coating products to car owners who are invested in the look and long-term care of their car.",
      "Whether you drive a luxury car, SUV, sedan or hatchback, choosing the right ceramic coating for cars can help you maintain your car’s shine and protect its exterior against everyday pollution. Eagle Ceramic Coating is perfect for the car lover who wants a glossy finish, a smoother paint surface and easier cleaning.",
      "Looking for the best car ceramic coating in India? Be sure to look at Eagle’s premium car protection solutions and beautify your car the way it deserves."
    ],
    "whatIs": {
      "image": "/assets/img/ceramic-coating-for-cars.jpg",
      "imageAlt": "Eagle Ceramic Coating 30ml bottle held over a red car while a detailer wipes the bonnet",
      "title": "Ceramic Coating for Cars",
      "paras": [
        "Ceramic coating is a liquid protective layer applied to the exterior paint of a car. When properly applied and fully cured, it forms a protective surface that adds gloss, improves water repellency and makes routine cleaning easier.",
        "Car coating solutions like ceramic coating are designed to offer a more durable protective finish than traditional car waxes. Its hydrophobic properties help water bead up and roll off the vehicle’s surface, reducing the amount of water and dirt that sticks to the paint.",
        "A best ceramic coating for cars can protect your car’s paint from environmental contaminants, water spots and everyday surface contamination."
      ]
    },
    "why": {
      "title": "Why Choose Eagle Ceramic Coating for Your Car?",
      "lead": "Eagle is an Indian auto protection film brand dedicated to providing high quality ceramic coating and paint protection film products. Eagle aims at providing premium car paint protection to car owners all over India with a focus on product quality, finish and customer satisfaction.",
      "items": [
        {
          "title": "Exceptional Gloss and Shine",
          "text": "Eagle ceramic coating for cars will give your car a rich and glossy appearance. It increases the natural depth of your exterior paint and gives a premium finish."
        },
        {
          "title": "Advanced Hydrophobic Protection",
          "text": "Eagle Ceramic Coating is hydrophobic, causing water to bead up and roll off the painted surface. This makes it easier to wash and helps prevent build up of water and dirt."
        },
        {
          "title": "Protection Against Environmental Contaminants",
          "text": "Your car’s exterior is exposed to dust, road grime, bird droppings, tree sap and other environmental pollutants every day. Ceramic coating adds a protective layer that makes many contaminants easier to remove during routine cleaning."
        },
        {
          "title": "Easier Car Maintenance",
          "text": "Smoother coated surface for easier cleaning and routine maintenance. A properly maintained ceramic-coated surface generally removes dirt and contaminants more easily."
        },
        {
          "title": "Premium Car Appearance",
          "text": "Car ceramic coating improves the appearance of your vehicle, whether it’s a luxury sedan, sports car or everyday SUV. It adds depth, clarity and a high-gloss finish."
        }
      ]
    },
    "factors": {
      "title": "Factors That Affect Car Coating Price",
      "items": [
        {
          "title": "Car Size and Model",
          "text": "Car coating price depends on the surface area of the vehicle. Hatchbacks, sedans, SUVs and luxury cars may need different coatings."
        },
        {
          "title": "Paint Condition",
          "text": "Before the coating process, a car with visible swirl marks, scratches or rust may need to be corrected. This can impact the total cost of ceramic coating for car owners."
        },
        {
          "title": "Ceramic Coating Quality",
          "text": "The quality and formula of the ceramic coating product can affect its performance, durability and the overall cost of ceramic coating."
        },
        {
          "title": "Surface Preparation",
          "text": "Proper washing, cleaning and paint preparation are important to a good ceramic coating finish. Professional preparation can influence the total price of ceramic coating for cars."
        },
        {
          "title": "Professional Application",
          "text": "The final price of the ceramic coating for your car is influenced by the installer’s experience and the process of application."
        }
      ],
      "closing": "Contact Eagle PPF with the make and model of your car for the best ceramic coating price for your car. Our team can help you understand the coating options available to you and help find a solution that works for you."
    },
    "faq": {
      "title": "Frequently Asked Questions About Ceramic Coating",
      "items": [
        {
          "q": "What is the ceramic coating price for a car in India?",
          "a": "The price of a ceramic coating depends on the size of your vehicle, the condition of the paint, the quality of the coating and the application process. Please contact Eagle PPF for a quote on your vehicle and requirements."
        },
        {
          "q": "Can ceramic coating protect a car from scratches?",
          "a": "A ceramic coating will provide a level of defense from minor surface marks but does not defend against deep scratches, stone chips or physical impacts. If you want more physical protection then PPF is the better choice."
        },
        {
          "q": "What is the difference between PPF coating price and ceramic coating price?",
          "a": "PPF coating price usually includes the cost of TPU film, vehicle coverage and installation. The price of ceramic coating depends on the coating product, paint preparation and application."
        },
        {
          "q": "Should I choose ceramic coating or PPF for my car?",
          "a": "Ceramic coating is your best option for gloss enhancement, water resistance and ease of cleaning. PPF will offer you more protection from road debris, scratches and stone chips."
        }
      ]
    }
  },

  productsIntro: "At Eagle PPF we offer five distinct grades of paint protection film, each engineered to match different needs, budgets and levels of protection. Whether you want essential coverage or the ultimate long-term shield for your vehicle, there is an Eagle PPF grade built for you.",

  /* ---- Benefits of paint protection film (category information, safe) --- */
  benefits: [
    { title:"Stone chips and road debris", text:"Highway grit and loose stones hit the film instead of the paint.", icon:"shield" },
    { title:"Wash and swirl marks",        text:"Day-to-day cleaning marks land on the film, not on the clear coat.", icon:"sparkle" },
    { title:"Stains and spotting",         text:"Bird droppings, tree sap and hard water sit on the film, not on the clear coat.", icon:"drop" },
    { title:"Gloss and appearance",        text:"The panel keeps the finish it left the showroom with.", icon:"gloss" },
    { title:"Removable later",             text:"Film can be taken off, leaving the original paint underneath.", icon:"peel" },
    { title:"Resale value",                text:"Original, unrepainted paint is worth more when the car is sold.", icon:"value" }
  ],

  /* ---- data/distributor.ts --------------------------------------------- */
  /* ---- Process steps ----------------------------------------------------- */
  processPPF: [
    { n:"01", title:"Paint",      text:"The factory finish underneath \u2014 the thing worth keeping." },
    { n:"02", title:"Film",       text:"100% TPU film laid over it, clear and self-healing." },
    { n:"03", title:"Protection", text:"Chips, scuffs and wash marks land on the film, not the paint." }
  ],
  processPrecut: [
    { n:"01", title:"Select vehicle", text:"Make, model and year." },
    { n:"02", title:"Select pattern", text:"Interior, exterior or both." },
    { n:"03", title:"Precision cut",  text:"Cut to the model's own pattern, before it reaches the car." },
    { n:"04", title:"Install",        text:"Applied by our team \u2014 no trimming on your paint." },
    { n:"05", title:"Protect",        text:"Coverage that follows the car's own lines." }
  ],
  ceramicLayers: [
    { tag:"01 \u00b7 Environment", title:"What the car lives in", text:"Water spots, road grime, UV, chemical contaminants, everyday dirt.", cls:"" },
    { tag:"02 \u00b7 Eagle Shield", title:"The coating layer", text:"A hydrophobic, high-gloss barrier bonded over the surface.", cls:"layer--film" },
    { tag:"03 \u00b7 Vehicle paint", title:"The finish underneath", text:"Clear coat and colour, kept the way it left the showroom.", cls:"layer--paint" }
  ],

  /* ---- Precut PPF ------------------------------------------------------- */
  precut: {
    title: "Eagle PPF Precut",
    tagline: "Precision cut. Perfect fit. Complete protection.",
    image: "assets/img/products/precut-1.jpg",
    image2: "assets/img/products/precut-2.jpg",
    cardImage: "assets/img/products/precut-card.jpg",   // home page ka Precut card thumbnail — poora composite (Ceramic/Graphene card jaisa)
    intro: "Precut PPF is cut to a vehicle's own pattern before it reaches the car — no guesswork, no trimming on paint. And it is not only for the outside: the same precision covers the panels inside the cabin that pick up marks fastest.",
    exterior: [
      "Bonnet and fenders", "Front bumper", "Headlights", "ORVMs",
      "Door edges and handles", "Pillars", "Running boards", "Other high-impact areas"
    ],
    interior: [
      "Infotainment screens", "Piano-black panels", "Centre console", "Dashboard trims",
      "Door trims", "Instrument cluster", "Touch-sensitive surfaces", "Other vulnerable interior panels"
    ],
    benefits: [
      { title:"Model specific",   text:"Patterns designed for individual vehicle models.", icon:"car" },
      { title:"Precision fit",    text:"Designed around original vehicle contours and body lines.", icon:"front" },
      { title:"Faster installation", text:"Reduces installation time and unnecessary on-car trimming.", icon:"flash" },
      { title:"Consistent results", text:"Standardised patterns help installers repeat the same result every time.", icon:"tick-circle" },
      { title:"Interior + exterior", text:"Complete vehicle protection, inside and out.", icon:"cabin" },
      { title:"Growing coverage", text:"Vehicle-specific pattern coverage is expanding continuously.", icon:"grid" }
    ]
  },

  /* ---- Ceramic coating -------------------------------------------------- */
  ceramic: {
    title: "Eagle PPF Ceramic Coating",
    tagline: "Unmatched gloss. Powerful protection. Effortless maintenance.",
    image: "assets/img/products/ceramic.jpg",
    intro: "A premium protective coating designed to enhance vehicle gloss while adding a protective barrier against everyday contaminants and environmental elements.",
    protects: ["Water spots", "Road grime", "UV exposure", "Chemical contaminants", "Everyday environmental contamination"],
    reasons: [
      { title:"Deep gloss and shine", text:"Enhances the appearance of the paint with a rich, deep gloss.", icon:"gloss" },
      { title:"Advanced hydrophobic protection", text:"Helps water, dirt and grime bead up and move away more easily.", icon:"drop" },
      { title:"UV protection", text:"Helps reduce the effects of prolonged UV exposure, fading and oxidation.", icon:"sun" },
      { title:"Chemical resistance", text:"Adds a protective layer against common contaminants.", icon:"flask" },
      { title:"Easier maintenance", text:"The smooth hydrophobic surface makes washing and maintenance easier.", icon:"sparkle" },
      { title:"Long-lasting protection", text:"Designed to keep protecting while maintaining the vehicle's finish.", icon:"shield" }
    ],
    shield: {
      title: "The Eagle Shield",
      tagline: "Protect. Enhance. Preserve.",
      text: "Eagle PPF Ceramic Coating forms a protective layer over the vehicle's paint, combining high-gloss aesthetics with surface protection.",
      chips: ["Hydrophobic", "UV resistant", "Chemical resistant", "High gloss", "Easy maintenance"]
    }
  },

  /* ---- Graphene coating — Ceramic page ke andar, Ceramic ke neeche -------- */
  graphene: {
    title: "Eagle PPF Graphene Coating",
    tagline: "The future of paint protection is here",
    image: "assets/img/products/graphene-coating-v2.jpg",
    intro: "Graphene Coating is the latest evolution in paint protection technology. Infused with graphene particles, it offers superior hardness, heat dissipation, and anti-static properties compared to traditional ceramic coatings.",
    protects: ["Water spots", "Dust and fine particles", "Heat and thermal shock", "UV exposure", "Environmental contaminants"],
    about: [
      "Graphene Coating represents the latest frontier in automotive surface protection technology. By incorporating graphene particles into the coating matrix, graphene coatings achieve a remarkable combination of properties that surpass conventional ceramic coatings in several key areas.",
      "At Eagle PPF, we apply premium graphene coatings that deliver superior hardness, better thermal conductivity \u2014 meaning the surface dissipates heat more effectively and is less susceptible to thermal shock \u2014 and improved anti-static properties that reduce the attraction of dust and fine particles to the coated surface.",
      "The result is a vehicle that stays cleaner for longer and is more resistant to environmental challenges.",
      "Water spot resistance is one of the key benefits of graphene over standard ceramic. The anti-static properties of graphene mean that water droplets dry with less mineral residue, helping reduce white water spot marks that can occur on coated vehicles. For owners who value a low-maintenance appearance, this can be a significant advantage.",
      "Graphene coatings also provide an exceptional optical finish, with a deep, liquid gloss and enhanced visual depth, particularly on darker vehicle colours."
    ],
    why: [
      "If you want advanced automotive paint protection, strong durability, improved water-spot resistance, and a deep gloss finish, graphene coating provides a modern protection solution.",
      "It is particularly suitable for vehicles parked outdoors, driven in challenging conditions, or owners who want advanced surface protection with easier maintenance."
    ],
    features: [
      { title:"Superior graphene technology", text:"Graphene particles incorporated into the coating matrix.", icon:"grid" },
      { title:"Better heat dissipation", text:"The surface dissipates heat more effectively and is less susceptible to thermal shock.", icon:"heat" },
      { title:"Anti-static properties", text:"Reduces the attraction of dust and fine particles to the coated surface.", icon:"flash" },
      { title:"Harder than standard ceramic", text:"Superior hardness compared to traditional ceramic coatings.", icon:"shield" },
      { title:"Long-lasting protection", text:"Keeps the vehicle cleaner for longer and more resistant to environmental challenges.", icon:"tick-circle" },
      { title:"Water-spot resistance", text:"Water dries with less mineral residue, helping reduce white water spot marks.", icon:"drop" },
      { title:"Enhanced UV protection", text:"Helps protect the finish from the effects of UV exposure.", icon:"sun" }
    ],
    care: [
      "Graphene coating benefits most from pH-neutral washing products, similar to ceramic coating.",
      "Its anti-static properties are particularly useful in dusty environments.",
      "Regular inspections can help assess the coating condition and determine whether maintenance or top-up treatment is required.",
      "Bird droppings, tree sap and other contaminants should be removed promptly."
    ],
    warranty: "Warranty terms for this service: To be confirmed with our team. Please ask us directly when booking."
  },

  /* ---- Founder ---------------------------------------------------------- */
  founder: {
    name: "Kundan Kushwaha",
    role: "Founder & CEO",
    paras: [
      "Kundan Kushwaha comes from a mechanical engineering background and has built his career around the automobile industry.",
      "He has been associated with the automotive industry since 2014 in India and has worked with multiple automotive brands. He has also received training and professional exposure in California, USA, within the automobile industry.",
      "Across automotive, paint protection, detailing and business, he brings roughly 15 years of experience — and with it an understanding of the practical problems faced by customers, installers and automotive professionals alike."
    ]
  },

  /* ---- Why Eagle PPF was created ---------------------------------------- */
  story: {
    title: "Why Eagle PPF was created",
    paras: [
      "In 2014, when the founder entered the automotive industry, paint protection film was barely available in India. Teflon and ceramic coating were what customers were offered, and PPF remained a niche most workshops could not reach.",
      "By 2015 ceramic coating had become prominent and new brands were entering the market. Through those years he trained with different products and technologies, worked with automotive brands and built his own business alongside.",
      "The same problems kept surfacing, year after year, across every kind of customer and workshop.",
      "Eagle PPF was built as the answer to that list — not as another label on someone else's film."
    ],
    problems: [
      "Product quality that changed from batch to batch",
      "Very few genuinely good options to choose from",
      "Prices far above what the protection justified",
      "Customer expectations that did not match what the film actually did",
      "A clear need for better-quality PPF at a reasonable price"
    ],
    focus: ["Quality", "Technology", "Protection", "Customer value"]
  },

  /* ---- TPU technology --------------------------------------------------- */
  tpu: {
    title: "100% TPU-based film",
    lead: "Eagle PPF is built on 100% thermoplastic polyurethane construction, rather than PVC or TPH mixing.",
    points: [
      { title:"100% TPU", text:"The entire range is TPU, not a PVC or TPH blend." },
      { title:"Nano technology", text:"Nano technology worked into the TPU itself." },
      { title:"Ceramic-based options", text:"Ceramic-based film options within the range." },
      { title:"Self-healing", text:"Self-healing technology across the series." },
      { title:"High clarity", text:"Clarity that keeps the paint underneath looking like paint." },
      { title:"Shine retention", text:"Shine retention and paint protection over the life of the film." }
    ]
  },

  /* ---- Mission / Vision -------------------------------------------------- */
  mission: {
    title: "Our mission",
    lead: "What Eagle PPF works on every single day.",
    words: ["Protection", "Quality", "Innovation", "Reliable products", "Customer confidence"]
  },
  vision: {
    title: "Our vision",
    text: "To become a trusted, high-performance PPF brand — advancing protection technology and setting a new benchmark in the automotive protection industry."
  },

  /* ---- Vehicle pattern selector (DEMO DATA) ------------------------------
     Ye sample data hai. Asli pattern database aane par sirf ye object
     badalna hoga, ya API se load kara dena hoga — UI waise ka waisa chalega.
     Koi pattern "available" nahi dikhaya jata; enquiry par confirm hota hai. */
  vehicleData: {
    note: "Pattern coverage is confirmed by our team before installation. This selector records what you drive so we can check the exact pattern for you.",
    makes: {
      "Maruti Suzuki": { models:["Baleno","Brezza","Fronx","Grand Vitara","Swift","Jimny"], years:["2026","2025","2024","2023","2022 or older"] },
      "Hyundai":       { models:["Creta","Venue","i20","Verna","Alcazar","Exter"], years:["2026","2025","2024","2023","2022 or older"] },
      "Tata":          { models:["Nexon","Harrier","Safari","Punch","Curvv","Altroz"], years:["2026","2025","2024","2023","2022 or older"] },
      "Mahindra":      { models:["XUV700","Thar","Scorpio N","XUV 3XO","Bolero"], years:["2026","2025","2024","2023","2022 or older"] },
      "Toyota":        { models:["Fortuner","Innova Hycross","Urban Cruiser","Glanza","Hilux"], years:["2026","2025","2024","2023","2022 or older"] },
      "Kia":           { models:["Seltos","Sonet","Carens","Carnival","EV6"], years:["2026","2025","2024","2023","2022 or older"] },
      "Honda":         { models:["City","Elevate","Amaze","WR-V"], years:["2026","2025","2024","2023","2022 or older"] },
      "MG":            { models:["Hector","Astor","ZS EV","Gloster"], years:["2026","2025","2024","2023","2022 or older"] },
      "Volkswagen":    { models:["Virtus","Taigun","Tiguan"], years:["2026","2025","2024","2023","2022 or older"] },
      "Skoda":         { models:["Slavia","Kushaq","Kodiaq"], years:["2026","2025","2024","2023","2022 or older"] },
      "BMW":           { models:["3 Series","5 Series","X1","X3","X5"], years:["2026","2025","2024","2023","2022 or older"] },
      "Mercedes-Benz": { models:["C-Class","E-Class","GLA","GLC","GLE"], years:["2026","2025","2024","2023","2022 or older"] },
      "Audi":          { models:["A4","A6","Q3","Q5","Q7"], years:["2026","2025","2024","2023","2022 or older"] },
      "Other":         { models:["Not listed here"], years:["2026","2025","2024","2023","2022 or older"] }
    },
    coverage: [
      { id:"exterior", label:"Exterior", note:"Bonnet, bumper, fenders, headlights, ORVMs, door edges, pillars and other high-impact areas." },
      { id:"interior", label:"Interior", note:"Screens, piano-black panels, console, dashboard and door trims, instrument cluster." },
      { id:"both",     label:"Interior + exterior", note:"Complete protection, inside and out." }
    ]
  },

  /* ---- Film ke 4 layers (interactive section) ---------------------------
     Ye PPF ki general construction hai — category ki baat, Eagle ka koi
     claim nahi. Naye layer/feature yahin add ya edit karo. */
  filmLayers: {
    title: "Engineered to disappear.",
    title2: "Built to protect.",
    lead: "Four layers, working as one \u2014 from the topcoat that meets the road to the liner that protects the film before it ever touches your car.",
    layers: [
      { n:"01", name:"Top Coat",      feats:["Self-healing","Hydrophobic","Stain resistant"] },
      { n:"02", name:"TPU Core",      feats:["Impact resistant","Flexible","Optically clear"] },
      { n:"03", name:"Adhesive",      feats:["Strong bonding","Clean application","Removable later"] },
      { n:"04", name:"Release Liner", feats:["Protective backing","Keeps the film clean","Removed at installation"] }
    ]
  },

  applications: [
    { title:"Full body",    text:"Every painted panel covered, front to back.", icon:"car" },
    { title:"Front end",    text:"Bonnet, bumper, fenders, mirrors \u2014 the areas that meet the road first.", icon:"front" },
    { title:"Impact zones", text:"Door edges, sills, loading lip and handle cups.", icon:"shield" },
    { title:"Interior",     text:"Screens, console and trim that scuff with daily use.", icon:"cabin" },
    { title:"Lights",       text:"Headlamp and tail lamp surfaces.", icon:"light" }
  ],

  distributor: {
    lead: { ph:false, text:"Eagle PPF supplies film to detailing studios, workshops and retail counters across India. If paint protection is already part of what you sell \u2014 or you want it to be \u2014 partnering gives you the full five-grade range, from Crystal through to Platinum, with the warranty terms behind it." },
    benefits: [
      { title:"The full range", text:{ ph:false, text:"All five grades available to order: Crystal, Silver, Gold, Diamond and Platinum." } },
      { title:"Warranty behind the product", text:{ ph:false, text:"Every grade carries a stated warranty \u2014 from 3 years on Crystal to lifetime on Platinum." } },
      { title:"Pan-India dispatch", text:{ ph:false, text:"We already service customers across India, so location is not a barrier to supply." } },
      { title:"Installation know-how", text:{ ph:false, text:"Eleven years of fitting experience behind the product. Training and technical support are worked out with each partner during onboarding." } },
      { title:"Distributor pricing", text:{ ph:false, text:"Partner pricing is shared on request, once we understand the volume and the market you sell into." } },
      { title:"Territory", text:{ ph:false, text:"Territory is discussed case by case, based on where you operate and who else we already supply there." } }
    ],
    steps: [
      { title:"Apply", text:{ ph:false, text:"Fill the form below with your business details and the volume you expect to move." } },
      { title:"We call you", text:{ ph:false, text:"Our team reviews the application and calls you to discuss the range, pricing and terms." } },
      { title:"First order", text:{ ph:false, text:"Once terms are agreed, we dispatch your opening stock and get you set up." } }
    ],
    // Ye "requirements" nahi, "apply karte waqt ye ready rakho" hai — isliye
    // koi business rule invent nahi kiya gaya.
    requirements: [
      "What your business does today \u2014 detailing studio, workshop, retail counter or distribution",
      "The city and area you want to cover",
      "Roughly how much film you expect to move in a month",
      "Whether you have an installer on the team, or want training",
      "GST details, for billing"
    ]
  },
  blog: {
    title: "The Eagle PPF blog.",
    intro: "Guides and straight answers on paint protection film, coatings and keeping a car's paint in good shape.",
    posts: [
      {
        slug: "what-is-paint-protection-film",
        title: "What is paint protection film?",
        date: "2026-12-04",
        category: "Guide",
        excerpt: "A clear TPU film applied over the paint so chips, scuffs and wash marks land on the film instead of the finish.",
        body: [
          "Paint protection film (PPF) is a transparent, self-healing film fitted over a car's painted panels.",
          "Stone chips, light scratches and everyday wear land on the film instead of the clear coat. If the car is sold or the film is replaced, it can be removed, leaving the original paint underneath.",
          "Eagle PPF is built on 100% TPU, in five grades from Crystal (180 micron) to Platinum (220 micron)."
        ]
      },
      {
        "slug": "ppf-vs-ceramic-coating",
        "title": "PPF vs Ceramic Coating: Which Is Best for Your Car in India",
        "date": "2026-12-01",
        "updated": "2026-12-15",
        "category": "Guide",
        "excerpt": "PPF protects against stone chips and light scratches; ceramic coating adds gloss and easier washing. Here is how to choose, and when to use both.",
        "metaTitle": "PPF vs Ceramic Coating: Which Is Best in India? | Eagle PPF",
        "metaDesc": "PPF vs ceramic coating compared for Indian roads: protection, gloss, lifespan, cost and when to use both. An honest guide from Eagle PPF.",
        "metaKeywords": "ppf vs ceramic coating, ceramic coating vs ppf, ppf coating price, ceramic coating price for car, graphene coating vs ppf, paint protection film india",
        "body": [
          {
            "t": "p",
            "text": "Paint protection film is the best choice if you want protection against stone chips and light scratches. If you want gloss, water repellency and easier washing at a lower price, choose ceramic coating. Use both for the best protection."
          },
          {
            "t": "img",
            "src": "/assets/img/blog/ppf-vs-ceramic-coating-hero.webp",
            "alt": "Eagle ceramic coating versus Eagle paint protection film comparison",
            "w": 1200,
            "h": 675,
            "max": 1240,
            "eager": true
          },
          {
            "t": "p",
            "text": "We have been supplying and installing paint protection film for over a decade, and the question owners ask us most often is a simple one: PPF or ceramic coating? This ceramic vs PPF coating guide honestly compares the two for car owners, including where ceramic coating is the better option."
          },
          {
            "t": "h2",
            "text": "What Is Paint Protection Film (PPF)?"
          },
          {
            "t": "p",
            "text": "[Paint protection film](/paint-protection-film) is a clear physical layer of polyurethane applied over the painted panels of the car. You may have heard it called a PPF coating or a PPF coat, but it is a film, not a liquid. A good car PPF film takes the impact of dirt, parking rubs and road grime instead of your paint."
          },
          {
            "t": "p",
            "text": "Eagle PPF film is made in India using high-quality PCU material. It is self-healing, anti-cracking and non-yellowing, and it is made with Ashland adhesive from the USA for easy, clean removal without leaving glue residue or pulling the paint."
          },
          {
            "t": "img",
            "src": "/assets/img/blog/ppf-layers-self-healing-diagram.webp",
            "alt": "Layered diagram of Eagle PPF showing the self-healing top coat, TPU core and adhesive over the car paint",
            "w": 1000,
            "h": 1000,
            "max": 620,
            "eager": false
          },
          {
            "t": "h3",
            "text": "Key Features of Premium PPF"
          },
          {
            "t": "ul",
            "items": [
              "**Instant Self-Healing PPF:** Small scratches and swirl marks disappear on their own at normal room temperature.",
              "**Anti-Cracking Properties:** Stays flexible and long-lasting.",
              "**Non-Yellowing PPF:** Keeps a crystal-clear look for years because of the aliphatic material.",
              "**High Gloss PPF:** Enhances the original paint finish of your car.",
              "**Stone Chip Protection:** Helps reduce minor damage from road debris.",
              "**UV-Resistant Film:** Helps protect the film against damage from UV rays.",
              "**Premium Adhesive Technology:** Bonds the PPF strongly and allows easy removal.",
              "**High Optical Clarity:** Retains your car's original colour and finish."
            ]
          },
          {
            "t": "h3",
            "text": "How Self-Healing PPF Works"
          },
          {
            "t": "p",
            "text": "A self-healing PPF has an elastic top coat. Light swirl marks and minor scratches go away when heated by warm water or sunlight. A self-healing paint protection film will not fix a cut, tear or deep hole that goes through the top coat."
          },
          {
            "t": "h2",
            "text": "What Is Ceramic Coating?"
          },
          {
            "t": "p",
            "text": "[Ceramic coating](/ceramic) is a liquid, generally silica-based, that cures to a very thin, hard, water-repellent layer. It adds shine and helps wash away dirt. It resists light chemical damage and UV dulling, but it will not stop stone chips."
          },
          {
            "t": "img",
            "src": "/assets/img/blog/ceramic-coating-benefits.webp",
            "alt": "Detailer applying Eagle ceramic coating, with UV protection, chemical resistance, hydrophobicity and easy-clean benefits",
            "w": 1000,
            "h": 1000,
            "max": 620,
            "eager": false
          },
          {
            "t": "h3",
            "text": "Key Benefits of Ceramic Coating"
          },
          {
            "t": "ul",
            "items": [
              "**Enhanced Gloss:** Gives your car a deep, glossy finish.",
              "**Hydrophobic Protection:** Repels water and minimises water spots.",
              "**Scratch Resistance:** Offers only limited resistance, mainly to very light surface marks.",
              "**UV Protection:** Reduces paint damage caused by UV rays.",
              "**Chemical Resistance:** Shields against certain chemical contaminants.",
              "**Easy Maintenance:** Makes washing and cleaning easier.",
              "**Dirt Repellency:** Helps reduce the adhesion of dirt and harmful substances.",
              "**Long-Lasting Shine:** Helps maintain a showroom shine on your car."
            ]
          },
          {
            "t": "h2",
            "text": "Difference Between PPF and Ceramic Coating"
          },
          {
            "t": "p",
            "text": "If your primary goal is to protect your original paint from stone chips, small road impacts and everyday physical damage, PPF is generally the better choice."
          },
          {
            "t": "p",
            "text": "If your primary goals are to improve gloss, water repellency and ease of cleaning, a ceramic coating may be sufficient."
          },
          {
            "t": "p",
            "text": "Here is how the two compare, feature by feature:"
          },
          {
            "t": "table",
            "head": [
              "Feature",
              "Paint protection film",
              "Ceramic coating"
            ],
            "rows": [
              [
                "Form",
                "Physical film",
                "Liquid that cures on paint"
              ],
              [
                "Stone chip protection",
                "Good",
                "Practically none"
              ],
              [
                "Scratch protection",
                "Good against light and moderate scratches",
                "Limited, mainly minor wash marks"
              ],
              [
                "Self-healing",
                "Yes, in films with a self-healing top coat",
                "Generally no"
              ],
              [
                "Water repellency",
                "Excellent",
                "Good"
              ],
              [
                "Gloss",
                "Adds clarity and shine; matte options exist in the market",
                "Strong gloss boost"
              ],
              [
                "Typical lifespan",
                "About 5 years to lifetime with quality TPU & PCU film",
                "About 2–5 years"
              ],
              [
                "Upfront cost",
                "Higher",
                "Lower"
              ]
            ]
          },
          {
            "t": "p",
            "text": "When comparing a PPF coating and a ceramic coating, how long each lasts depends on the grade of the film or coating, how it is installed, the climate and how it is cared for."
          },
          {
            "t": "p",
            "text": "The biggest difference between ceramic coating and PPF is thickness, measured in microns. A film can take an impact. A coating mostly changes the way the surface behaves."
          },
          {
            "t": "h2",
            "text": "Ceramic Coating vs Paint Protection Film: Which Is Better for Indian Roads?"
          },
          {
            "t": "ul",
            "items": [
              "**Highway driving:** Chips come from loose gravel and spray from heavy trucks. PPF is the better choice.",
              "**Tight city parking:** Bags, bikes and bumpers scrape paint. PPF is useful on edges, bumpers and doors.",
              "**Dust and monsoon:** Water and mud slide off both ceramic coating and the PPF top coat.",
              "**Harsh summer sun:** Both help against UV rays. Yellowing of film depends on the material; high-quality PCU film does not turn yellow.",
              "**Bird droppings and tree sap:** Both save you effort, but remove them quickly."
            ]
          },
          {
            "t": "p",
            "text": "Indian weather conditions can damage automotive paint, as cars are exposed to harsh sunlight, UV radiation, dust, pollution, monsoon rain, road debris and changing temperatures. That makes it even more important to choose the right paint protection solution."
          },
          {
            "t": "h2",
            "text": "Real-Life Example: PPF vs Ceramic Coating in Indian Driving Conditions"
          },
          {
            "t": "p",
            "text": "Suppose you buy a brand-new white luxury SUV worth ₹50 lakh. You drive it in city traffic every day, park it in open spaces and sometimes take it on highways."
          },
          {
            "t": "p",
            "text": "After a few months, you may notice several kinds of paint damage."
          },
          {
            "t": "h3",
            "text": "Scenario 1: Stone Chips on the Front Bumper"
          },
          {
            "t": "p",
            "text": "While driving on the highway, stone chips appear on the front bumper."
          },
          {
            "t": "ul",
            "items": [
              "**With ceramic coating:** The coating is not engineered to withstand stone-chip impact, so the paint may get damaged.",
              "**With PPF:** The film acts as a protective layer and, depending on the situation, absorbs or reduces the impact."
            ]
          },
          {
            "t": "h3",
            "text": "Scenario 2: Light Scratches During Daily Use"
          },
          {
            "t": "p",
            "text": "A light surface mark appears on the car's bonnet."
          },
          {
            "t": "ul",
            "items": [
              "**With ceramic coating:** The coating cannot recover from the scratch.",
              "**With self-healing PPF:** Some light surface scratches may go away or become invisible when treated with proper heat."
            ]
          },
          {
            "t": "h3",
            "text": "Scenario 3: Water Spots and Dust Accumulation"
          },
          {
            "t": "p",
            "text": "After rain or normal dust exposure, the car needs to be cleaned."
          },
          {
            "t": "ul",
            "items": [
              "**With ceramic coating:** The hydrophobic properties make cleaning easier.",
              "**With hydrophobic PPF:** A suitable top coat can also offer water-repellent performance."
            ]
          },
          {
            "t": "h3",
            "text": "Scenario 4: Removing the Protection After Several Years"
          },
          {
            "t": "p",
            "text": "You decide to take off the protective layer."
          },
          {
            "t": "ul",
            "items": [
              "**With ceramic coating:** The coating generally has to be polished or otherwise cleaned off.",
              "**With PPF:** The film is removed carefully using proper techniques. The outcome depends on adhesive quality, paint condition, installation quality and removal method."
            ]
          },
          {
            "t": "h2",
            "text": "PPF Car Coating Cost vs Ceramic Coating Price for Car"
          },
          {
            "t": "table",
            "head": [
              "Service",
              "Indicative price"
            ],
            "rows": [
              [
                "Ceramic coating, hatchback to SUV",
                "₹10,000 – ₹20,000"
              ],
              [
                "Partial front PPF",
                "₹20,000 – ₹25,000"
              ],
              [
                "Full-body PPF, hatchback",
                "₹50,000 – ₹65,000"
              ],
              [
                "Full-body PPF, sedan or mid SUV",
                "₹80,000 – ₹90,000"
              ],
              [
                "Full-body PPF, large SUV or luxury car",
                "₹1,00,000 – ₹1,25,000 and above"
              ]
            ]
          },
          {
            "t": "p",
            "text": "The PPF coating price for cars depends on car size, coverage, PPF film grade, paint correction, installer skill and city. The same applies to the ceramic coating price quoted to car owners. Compare warranty terms, not just the number."
          },
          {
            "t": "h3",
            "text": "Graphene Coating vs PPF"
          },
          {
            "t": "p",
            "text": "Graphene coating is a type of ceramic-style liquid coating that is promoted for better water behaviour and heat resistance. In the graphene coating vs PPF comparison, film still wins on impact protection, because graphene coating is still a thin, liquid-applied layer."
          },
          {
            "t": "p",
            "text": "When comparing graphene coating vs PPF, there are a few things to consider:"
          },
          {
            "t": "ul",
            "items": [
              "Graphene coating does not offer the same physical impact protection as PPF.",
              "PPF can help protect against stone chips and light damage to the body.",
              "Graphene coatings can improve water repellency and surface chemistry.",
              "Both depend on product quality and correct application to perform."
            ]
          },
          {
            "t": "p",
            "text": "If protecting your car's paint is your primary goal, TPU PPF is usually the better option."
          },
          {
            "t": "h2",
            "text": "Can You Apply PPF and Ceramic Coating Together?"
          },
          {
            "t": "p",
            "text": "Yes! In fact, PPF paired with a ceramic coating can be a great option for car owners who want physical paint protection and better surface properties."
          },
          {
            "t": "p",
            "text": "When applied correctly, PPF and ceramic coating can work well together."
          },
          {
            "t": "h2",
            "text": "Why Choose Eagle PPF for Your Car?"
          },
          {
            "t": "p",
            "text": "At Eagle PPF, we believe paint protection should be more than just a transparent film. It should be about protecting the original beauty of your vehicle with the right materials and trusted product technology. Eagle PPF is an Indian brand and manufacturer of PPF. We specialise in high-quality TPU paint protection film for professional automotive detailing applications."
          },
          {
            "t": "img",
            "src": "/assets/img/blog/eagle-ppf-multi-layer-structure.webp",
            "alt": "Eagle PPF multi-layer structure: self-healing top coat, optical clarity layer, TPU core, adhesive layer and release liner",
            "w": 900,
            "h": 1125,
            "max": 560,
            "eager": false
          },
          {
            "t": "h3",
            "text": "What Makes Eagle PPF Worth Considering?"
          },
          {
            "t": "ul",
            "items": [
              "**High-Quality TPU Material:** Designed for flexibility, transparency and reliable protective performance.",
              "**Instant Self-Healing Technology:** Helps recover from some light scratches at normal room temperature.",
              "**Anti-Cracking Properties:** Designed to stay flexible during normal use.",
              "**Non-Yellowing Property:** Specially designed to resist yellowing and maintain clarity.",
              "**USA-Origin Ashland Adhesive:** Chosen to provide reliable bonding and safe removal.",
              "**E-Warranty Support:** Eligible products qualify for digital warranty documentation, subject to the terms of the applicable series."
            ]
          },
          {
            "t": "p",
            "text": "We are committed to giving detailing professionals and car owners a reliable paint protection solution that combines material quality, advanced film properties and practical performance."
          },
          {
            "t": "p",
            "text": "Whether you drive a luxury sedan, premium SUV or everyday vehicle, choosing the right PPF can help maintain your car's original paint and appearance."
          },
          {
            "t": "p",
            "text": "Find the right paint protection film for your car in the Eagle PPF range."
          },
          {
            "t": "h3",
            "text": "Conclusion"
          },
          {
            "t": "p",
            "text": "Ceramic vs PPF is just a question of what kind of protection you want. If scratches and stone chips are your concern, use [automotive PPF](/paint-protection-film). Ceramic coating is the better option for shine and ease of cleaning. Whether you prefer ceramic coating or PPF, Eagle is your best supplier for both requirements, providing quality products for your car protection and detailing needs."
          },
          {
            "t": "h2",
            "text": "Frequently Asked Questions"
          },
          {
            "t": "faq",
            "items": [
              {
                "q": "Which is better, PPF or ceramic coating?",
                "a": "If physical paint protection is your priority, PPF generally performs better. Ceramic coating is suitable if your primary goal is gloss and easier maintenance. Both can be combined."
              },
              {
                "q": "Does ceramic coating stop scratches?",
                "a": "No, it offers little resistance to fine marks. It will not stop stone chips or key scratches."
              },
              {
                "q": "Does PPF damage original paint on removal?",
                "a": "High-quality films such as Eagle PCU film, when removed properly, should not damage the car's factory paint. The higher risk is on repainted or poorly bonded paint, so have it inspected first."
              },
              {
                "q": "Can PPF turn yellow over time?",
                "a": "Some films can discolour because of material quality, UV exposure and environmental conditions. Premium PPF brands like Eagle PPF offer non-yellowing performance backed by an E-Warranty of up to a lifetime, depending on the specific product series and the applicable warranty terms."
              },
              {
                "q": "How long does PPF last?",
                "a": "PPF life depends on film quality, installation, driving conditions, exposure and maintenance. Brands like Eagle PPF provide warranty options up to a lifetime, depending on the product series. Always check the manufacturer's warranty terms and product specifications before choosing a PPF."
              }
            ]
          }
        ]
      }
    ]
  },
  /* ---- FORM DELIVERY ----------------------------------------------------
     Enquiry form ko email tak pahunchane ke do raste hain. Dono ready hain,
     bas mode set karna hai.

     mode: "web3forms"  -> koi server nahi chahiye. Localhost pe bhi chalta hai.
                           Setup (2 minute):
                             1. https://web3forms.com kholo
                             2. Eagleppf@gmail.com daalo -> access key email pe aayegi
                             3. wo key neeche web3formsKey me paste karo
                             4. mode ko "web3forms" kar do -> form LIVE
     mode: "server"     -> Cloudflare Pages / Vercel pe deploy karne ke baad.
                           functions/api/enquiry.js already likha hua hai;
                           usme RESEND_API_KEY environment variable set karni hai.
                           Domain aane ke baad yahi use karna — zyada professional
                           hai kyunki mail aapke apne domain se jata hai.
     mode: "preview"    -> kuch nahi bhejta, sirf UI dikhata hai (aaj ka default).
     ----------------------------------------------------------------------- */
  forms: {
    /* mode: "auto"  <-- aaj ka default, aur sabse safe.
         Pehle server ko try karta hai (Hostinger par contact.php, Cloudflare
         par /api/enquiry). Server na mile ya fail ho jaye to apne aap
         customer ka mail app khol deta hai, poora bhara hua email ke saath.
         Matlab: enquiry kabhi kho ke nahi jaati.

       Doosre options:
         "php"       -> sirf contact.php (Hostinger)
         "server"    -> sirf /api/enquiry (Cloudflare Pages Function)
         "web3forms" -> key daal kar, bina kisi server ke background email
         "mailto"    -> sirf mail app
         "preview"   -> kuch nahi bhejta, sirf UI                             */
    mode: "auto",
    serverEndpoint: "contact.php",
    cloudflareEndpoint: "/api/enquiry",
    mailtoTo: "Eagleppf@gmail.com",
    web3formsKey: "",
    web3formsEndpoint: "https://api.web3forms.com/submit",
    delay: 900,
    subjectPrefix: "Website enquiry"
  }
};

/* ==========================================================================
   ASSETS — logo files live in assets/img/. Swap these files and the
   whole site updates; no component references the logo directly.
   ========================================================================== */
const ASSETS = {
  mark:   "assets/img/eagle-mark.png",
  lockup: "assets/img/eagle-lockup-chrome.png",   // footer logo (supplied chrome lockup)
  about:  "assets/img/about-eagle-range.jpg"     // Home > About Eagle PPF ki photo
  // CTA band ("Tell us about the car") ka background: assets/img/cta-band-bg.jpg (style.css me)
};

/* Clean URLs: make asset paths root-relative so they work on /paint-protection-film/crystal etc. */
(function abs(o){
  for(const k in o){
    const v = o[k];
    if(typeof v === "string"){
      if(v.startsWith("assets/") || v === "contact.php") o[k] = "/" + v;
    } else if(v && typeof v === "object") abs(v);
  }
})(DATA);
(function(o){
  for(const k in o) if(typeof o[k] === "string" && o[k].startsWith("assets/")) o[k] = "/" + o[k];
})(ASSETS);