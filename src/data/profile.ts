export const profile = {
  name: 'Abdullah Alrasheed',
  domain: 'tc-sa.com',
  tagline: 'Systems Architect, AI & Cryptography Researcher, Group CTO',
  availability: 'Saudi Arabia | Philippines',
  email: 'a.rasheed@tc-sa.com',
  avatar: '/avatar.jpg', // Place your photo in public/avatar.jpg (or update filename)
  pgpFingerprint: 'E2125856B55BB9F65B1E75B61D24D122FBD4E4B2FFEB8D8AF33AD02D5238B14D',
  pgpPath: '/pgp.txt',

  socials: [
    { label: 'Notes', href: '/notes' },
    { label: 'X', href: 'https://x.com/twistedhardware' },
    { label: 'YouTube', href: 'https://youtube.com/user/roshanRush' },
    { label: 'GitHub', href: 'https://github.com/twistedhardware' },
    { label: 'PGP', href: '#pgp' },
  ],

  intro: [
    'Technology executive, systems architect, and researcher with over two decades of hands-on engineering across Saudi Arabia, the UAE, Europe, North America, and Southeast Asia.',
    'My work spans constrained-hardware cryptography, zero-knowledge privacy infrastructure, post-quantum cryptographic migrations, production LLM/agentic systems, and high-concurrency distributed backends.',
  ],

  focusAreas: [
    {
      title: 'Zero-Knowledge & Agentic AI',
      detail:
        'Full-stack LLM and Model Context Protocol (MCP) tooling, agentic orchestration, and Zero-Knowledge Steerage (ZKS) for governing model behavior without exposing sensitive user context.',
    },
    {
      title: 'Post-Quantum & Constrained Cryptography',
      detail:
        'Porting production protocols (JWT, ECIES replacements) to ML-KEM and ML-DSA, alongside bare-metal smart card cryptography—implementing full Ed25519 signatures on JavaCard 3.0.5 inside 10KB RAM and 180KB EEPROM.',
    },
    {
      title: 'High-Concurrency Systems & Telemetry',
      detail:
        'Production Go architectures, medical IoT and Bluetooth Low Energy (BLE) continuous glucose monitoring pipelines, and multi-homed ISP/BGP network engineering.',
    },
    {
      title: 'Quantitative ML & Autonomous R&D',
      detail:
        'Institutional portfolio risk modeling, high-frequency trading engines, and Reinforcement Learning / Multi-Agent RL (MARL) for autonomous search-and-rescue coordination.',
    },
  ],

  ventures: [
    {
      name: 'IntegrityNet Solutions & Services',
      role: 'Group Chief Technology Officer',
      period: '2016 - Present',
      description:
        'Lead group-wide technology strategy and R&D across AI systems, cryptography/fintech, urban mobility (NYC UNO), and multi-homed telecommunications/ISP infrastructure (NOCStudio).',
    },
    {
      name: 'Tejory',
      role: 'Architect & Lead Firmware/Stack Engineer',
      period: 'IntegrityNet Venture',
      description:
        'Hardware crypto cold-storage ecosystem: custom JavaCard 3.0.5 Applet implementing Ed25519 from lower-level primitives within 180KB EEPROM / 10KB RAM, backend services, and Flutter iOS/Android apps using custom BoringSSL FFI bindings.',
    },
    {
      name: 'GetUSDB',
      role: 'Principal Architect',
      period: 'IntegrityNet Venture',
      description:
        'Self-custody merchant crypto acceptance and fiat off-ramp platform (Brale-integrated) featuring a Zero-Knowledge KYB/KYC orchestration engine that re-onboards merchants across BaaS providers without retaining leakable PII.',
    },
    {
      name: 'Hub71 (Abu Dhabi)',
      role: 'Principal Systems Architect',
      period: '2023 - 2025',
      description:
        'Architected the startup ecosystem management platform handling program wallets/credits, vendor marketplace procurement, and dynamic multi-stage approval workflows.',
    },
    {
      name: 'Manan (Dubai)',
      role: 'Chief Executive Officer',
      period: '2022 - 2024',
      description:
        'Led executive strategy and technical delivery for high-security enterprise software and cryptographic architectures in the UAE.',
    },
    {
      name: 'Karaz (Saudi Arabia)',
      role: 'Fractional Chief Technology Officer',
      period: '2022 - 2023',
      description:
        'Re-architected the core digital health backend from legacy C# to high-concurrency Go and engineered native Swift (iOS) and Kotlin (Android) BLE telemetry layers for continuous glucose monitors.',
    },
  ],

  openSourceAndCommunity: [
    'Open-source contributions to NumPy, TensorFlow, and IPython / Jupyter.',
    'Author of uAdmin (Golang web framework) and boringssl_ffi (BoringSSL cryptographic FFI bindings for Flutter).',
    'Speaker on Machine Learning & Computer Vision for the Saudi Computer Society (جمعية الحاسبات السعودية); founder of Dubai Gophers and Dev&Pizza.',
  ],
};