export const GLOVE_DATA = {
  id: "rtw-apex-v1",
  name: "ROTTWEILER APEX-V1",
  subtitle: "TACTICAL PRO BOXING GLOVE",
  price: 80,
  currency: "£",
  currencyCode: "GBP",
  sku: "RTW-APEX-2026-UK",
  rating: 4.9,
  reviewCount: 148,
  inStock: true,
  dispatchTime: "Ships within 24 hours (UK Free Shipping)",
  
  stats: [
    { label: "IMPACT PROTECTION", score: 95, icon: "ShieldAlert", detail: "Dissipates up to 95% strike kinetic energy" },
    { label: "WRIST SUPPORT", score: 92, icon: "Lock", detail: "360° Dual Lock prevents wrist hyper-extension" },
    { label: "DURABILITY", score: 98, icon: "Award", detail: "Military-grade carbon matrix outer shell" },
    { label: "SPEED / WEIGHT RATIO", score: 88, icon: "Zap", detail: "Optimized aerodynamic weight distribution" }
  ],

  hotspots: [
    {
      id: "knuckles",
      title: "QUAD-CORE INJECTION FOAM",
      tag: "IMPACT ZONE",
      coordinates: { x: 0.1, y: 0.5, z: 0.8 },
      screenPos: { top: "28%", left: "55%" },
      summary: "Multi-layered high-density shock absorption designed to dissipate 95% kinetic force.",
      bullets: [
        "4-Layer High-Density EVA & Gel Matrix",
        "Prevents knuckle bruising during 100+ round heavy bag sessions",
        "Curved impact apex for seamless kinetic transfer"
      ]
    },
    {
      id: "wrist",
      title: "DUAL-VENTED WRIST LOCK SYSTEM",
      tag: "STABILIZATION",
      coordinates: { x: 0.0, y: -0.8, z: 0.2 },
      screenPos: { top: "65%", left: "42%" },
      summary: "Ergonomic 360° hook-and-loop wrist wrap engineered to lock wrist alignment in place.",
      bullets: [
        "Reinforced rigid wrist splinting design",
        "Zero-slip industrial velcro rated for 10,000+ cycles",
        "Eliminates wrist twisting on off-center hooks"
      ]
    },
    {
      id: "palm",
      title: "AEROMESH™ THERMAL VENTILATION",
      tag: "CLIMATE CONTROL",
      coordinates: { x: -0.3, y: 0.1, z: -0.4 },
      screenPos: { top: "45%", left: "25%" },
      summary: "Tactical breathable palm mesh keeps hands cool and prevents moisture degradation.",
      bullets: [
        "High-airflow hexagonal micro-mesh",
        "Anti-bacterial interior silver-ion lining",
        "Accelerated drying after intense sparring"
      ]
    },
    {
      id: "leather",
      title: "CARBON-MATRIX SYNTHETIC LEATHER",
      tag: "OUTER SHELL",
      coordinates: { x: 0.4, y: 0.2, z: 0.3 },
      screenPos: { top: "35%", left: "70%" },
      summary: "1.2mm ultra-tough synthetic shell with 3x higher tear resistance than genuine leather.",
      bullets: [
        "Matte finish hydrophobic coating",
        "Resistant to sweat acidity and scuffs",
        "Tactical laser-engraved branding decals"
      ]
    },
    {
      id: "thumb",
      title: "ANATOMICAL THUMB LOCK GUARD",
      tag: "INJURY PREVENTION",
      coordinates: { x: -0.5, y: -0.1, z: 0.5 },
      screenPos: { top: "52%", left: "62%" },
      summary: "Fully attached thumb geometry enforcing correct anatomical fist closure.",
      bullets: [
        "Prevents thumb strain and eye-poking risks",
        "Contoured thumb pocket for effortless fist clenching",
        "Double-stitched safety bridge"
      ]
    }
  ],

  colorways: [
    {
      id: "matte-black",
      name: "Matte Black",
      code: "STEALTH-01",
      hex: "#111115",
      accent: "#E63946",
      metalness: 0.4,
      roughness: 0.6,
      badge: "MOST POPULAR",
      imagePreview: "matte_black_glove"
    },
    {
      id: "crimson-red",
      name: "Crimson Red",
      code: "APEX-RED",
      hex: "#991B1B",
      accent: "#FF2A3B",
      metalness: 0.3,
      roughness: 0.4,
      badge: "OPERATOR FAVORITE",
      imagePreview: "crimson_glove"
    },
    {
      id: "gunmetal-grey",
      name: "Gunmetal Grey",
      code: "TACTICAL-GREY",
      hex: "#374151",
      accent: "#06B6D4",
      metalness: 0.8,
      roughness: 0.3,
      badge: "METALLIC EDITION",
      imagePreview: "gunmetal_glove"
    },
    {
      id: "tactical-gold",
      name: "Stealth Gold",
      code: "CHAMPION-GOLD",
      hex: "#854D0E",
      accent: "#EAB308",
      metalness: 0.9,
      roughness: 0.2,
      badge: "LIMITED RUN",
      imagePreview: "gold_glove"
    }
  ],

  sizes: [
    { id: "12oz", oz: "12 oz", target: "Speed & Mitt Work", desc: "Lightweight velocity focus for mitts & rapid strike drills." },
    { id: "14oz", oz: "14 oz", target: "All-Round Training", desc: "Optimal balance of padding and speed for heavy bags & technical sparring." },
    { id: "16oz", oz: "16 oz", target: "Heavy Sparring & Bag", desc: "Maximum knuckle shock protection for full-contact combat sparring." }
  ],

  comparisonTable: [
    { feature: "Knuckle Foam Tech", rottweiler: "Quad-Core Injected EVA (95% Kinetic Absorption)", standard: "Single-Layer Molded Foam (60% Absorption)" },
    { feature: "Wrist Stabilization", rottweiler: "360° Dual Lock Splinting Strap", standard: "Single Elastic Velcro Band" },
    { feature: "Airflow Ventilation", rottweiler: "AeroMesh™ Hex Micro-Grid Palm", standard: "Basic Stamped Air Holes" },
    { feature: "Outer Shell Material", rottweiler: "1.2mm Carbon-Matrix Synthetic (Tearproof)", standard: "0.8mm Standard PU Synthetic (Cracks Easily)" },
    { feature: "Lining Technology", rottweiler: "Anti-Bacterial Silver-Ion Moisture Wick", standard: "Cotton Cloth Lining (Absorbs Sweat/Odor)" },
    { feature: "Stitching Grade", rottweiler: "Quad-Bonded Heavy Duty Nylon Thread", standard: "Single Thread Machine Stitch" },
    { feature: "Warranty Coverage", rottweiler: "Lifetime Stitching & Hardware Guarantee", standard: "30-Day Limited Return" }
  ],

  combatLogs: [
    {
      id: "log-101",
      author: "Cpt. Marcus Vance",
      callsign: "SHADOW-6",
      rank: "Professional Light-Heavyweight (14-1-0)",
      location: "London Combat Academy, UK",
      date: "2026-06-18",
      rating: 5,
      verifiedBuyer: true,
      title: "100 ROUND HEAVY BAG DESTRUCT TEST — UNBEATABLE WRIST LOCK",
      logContent: "Put these APEX-V1 gloves through 100 full-power rounds on a 150lb heavy leather bag over 3 weeks. Wrist joint feels 100% locked in. No hand sore spots or knuckle bruising whatsoever. The matte black finish still looks brand new.",
      helpfulCount: 42,
      equipmentUsed: "APEX-V1 (16oz Matte Black)"
    },
    {
      id: "log-102",
      author: "Elena Rostov",
      callsign: "VALKYRIE",
      rank: "Amateur Muay Thai Champion",
      location: "Manchester Strike Syndicate",
      date: "2026-07-02",
      rating: 5,
      verifiedBuyer: true,
      title: "TACTICAL SPEED & AEROMESH PALM KEEP HANDS DRY",
      logContent: "The AeroMesh palm is a game-changer. Standard gloves usually smell like death after 2 sessions. The silver-ion lining dries super fast. 14oz weight distribution feels exceptionally snappy on fast counter combinations.",
      helpfulCount: 29,
      equipmentUsed: "APEX-V1 (14oz Crimson Red)"
    },
    {
      id: "log-103",
      author: "Dave 'Ironclad' Miller",
      callsign: "HAMMER",
      rank: "Boxing Coach & Combat Veteran",
      location: "Birmingham Fight Club",
      date: "2026-07-11",
      rating: 5,
      verifiedBuyer: true,
      title: "RECOMMENDED TO ALL MY FIGHTERS",
      logContent: "I've been coaching for 18 years. Most £80 gloves break down within 3 months of heavy sparring. Rottweiler's quad-layer injection foam absorbs power strikes better than some £200 custom Mexican gloves I've used.",
      helpfulCount: 56,
      equipmentUsed: "APEX-V1 (16oz Gunmetal Grey)"
    },
    {
      id: "log-104",
      author: "Tariq Al-Mansoor",
      callsign: "VORTEX",
      rank: "Welterweight Sparring Specialist",
      location: "Leeds Apex Boxing",
      date: "2026-07-15",
      rating: 5,
      verifiedBuyer: true,
      title: "FEELS LIKE WEAPON INSPECT MODE IN REAL LIFE",
      logContent: "The design aesthetics are insane. The tactical HUD styling on the box and the glove accents make you feel like an operator stepping into the ring. Performs even better than it looks.",
      helpfulCount: 18,
      equipmentUsed: "APEX-V1 (12oz Stealth Gold)"
    }
  ]
};
