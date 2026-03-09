import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowRight,
  CodeSlash,
  Envelope,
  Github,
  Linkedin
} from "react-bootstrap-icons";
import meImg from "./assets/me.png";
import meProWebp from "./assets/me-pro.webp";
import { TypewriterBg } from "./TypewriterBg";

type Highlight = {
  title: string;
  description: string;
  icon: string;
};

type Project = {
  name: string;
  description: string;
  features: string[];
  stack: string[];
};

type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

type ApproachStep = {
  title: string;
  description: string;
};

type Translation = {
  languageLabel: string;
  nav: {
    home: string;
    expertise: string;
    projects: string;
    approach: string;
    testimonials: string;
    contact: string;
  };
  menu: {
    open: string;
    close: string;
  };
  topCta: string;
  hero: {
    availability: string;
    title: string;
    subtitle: string;
    lead: string;
    projectCta: string;
    social: {
      github: string;
      linkedin: string;
      email: string;
      bitbucket: string;
    };
    coreTech: string;
    services: string;
    serviceItems: string[];
  };
  expertise: {
    eyebrow: string;
    title: string;
    highlights: Highlight[];
  };
  approach: {
    eyebrow: string;
    title: string;
    description: string;
    steps: ApproachStep[];
  };
  projects: {
    eyebrow: string;
    title: string;
    items: Project[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    items: Testimonial[];
  };
  contact: {
    eyebrow: string;
    title: string;
    descriptionBeforeMail: string;
    descriptionAfterMail: string;
    emailCta: string;
    callCta: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
};

type Lang = "fr" | "en" | "zh" | "th" | "ru" | "he" | "ar";
type ContactStatus = "idle" | "sending" | "success" | "error";

const STORAGE_KEY = "tidsite.lang";

const languageOptions: Array<{ code: Lang; label: string }> = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" },
  { code: "th", label: "ไทย" },
  { code: "ru", label: "RU" },
  { code: "he", label: "עברית" },
  { code: "ar", label: "العربية" }
];

const translations: Record<Lang, Translation> = {
  fr: {
    languageLabel: "Langue",
    nav: {
      home: "Accueil",
      expertise: "Expertise",
      approach: "Méthode",
      projects: "Projets",
      testimonials: "Témoignages",
      contact: "Contact"
    },
    menu: {
      open: "Ouvrir le menu",
      close: "Fermer le menu"
    },
    topCta: "Parlons de votre projet",
    hero: {
      availability: "● Disponible pour missions",
      title: "Développeur IA & Full-Stack",
      subtitle:
        "Auto-entrepreneur, je conçois et livre des produits IA utiles, fiables et exploitables en production.",
      lead:
        "8+ ans d'expérience sur des produits à fort impact. J'accompagne les entreprises de l'idée au déploiement: cadrage, intégration LLM, automatisation, API et maintenance.",
      projectCta: "Démarrer une mission",
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "Email",
        bitbucket: "Bitbucket"
      },
      coreTech: "Stack principale",
      services: "Prestations",
      serviceItems: [
        "Conception et intégration de fonctionnalités LLM",
        "Automatisation métier et pipelines IA",
        "Développement API + frontend",
        "DevOps, CI/CD, observabilité"
      ]
    },
    expertise: {
      eyebrow: "Ce que je propose",
      title: "Expertise technique orientée business",
      highlights: [
        {
          title: "Ingénierie Produit IA",
          description:
            "Conception de solutions IA prêtes pour la production avec architecture robuste, API stables et déploiements sécurisés.",
          icon: "bi-cpu"
        },
        {
          title: "Intégration LLM",
          description:
            "Mise en place de workflows prompt/RAG, sorties structurées et garde-fous pour des fonctionnalités réellement exploitables.",
          icon: "bi-lightning-charge"
        },
        {
          title: "Systèmes d'Automatisation",
          description:
            "Automatisation de processus de bout en bout avec monitoring, gestion des risques et suivi de performance.",
          icon: "bi-compass"
        }
      ]
    },
    approach: {
      eyebrow: "Méthode de delivery",
      title: "Cadrage, exécution IA, résultats mesurables",
      description:
        "En tant qu'auto-entrepreneur, j'interviens de façon directe et pragmatique: objectifs clairs, architecture solide, livraison rapide, documentation et transfert complet.",
      steps: [
        {
          title: "Cadrage use-case et données",
          description:
            "Définir le besoin réel, les contraintes et les KPI de succès pour éviter les POC sans impact."
        },
        {
          title: "Stratégie modèle et architecture",
          description:
            "Choisir les bons modèles, patterns de prompts et composants techniques selon coût, latence et fiabilité."
        },
        {
          title: "Build, évaluation, automatisation",
          description:
            "Développer les pipelines, APIs et interfaces avec boucles d'évaluation, tests et CI/CD."
        },
        {
          title: "Mise en production et transfert",
          description:
            "Déployer avec observabilité, procédures d'incident et passation claire vers vos équipes."
        }
      ]
    },
    projects: {
      eyebrow: "Réalisations",
      title: "Projets sélectionnés",
      items: [
        {
          name: "AI Trading Automation System",
          description:
            "Conception et développement d'une infrastructure de trading automatisée capable de traiter des signaux de marché et d'exécuter des stratégies programmatiques.",
          features: [
            "Pipeline d'ingestion et de traitement des signaux",
            "Exécution automatique des trades et gestion du risque",
            "Évaluation de stratégie et monitoring de performance",
            "Intégration avec APIs et plateformes de trading"
          ],
          stack: ["Python", "Node.js", "Trading APIs", "Automation"]
        },
        {
          name: "Telegram Signal Processing Engine",
          description:
            "Développement d'un moteur qui parse des signaux de trading depuis Telegram et les convertit en données structurées exploitables.",
          features: [
            "Parsing de signaux en langage naturel",
            "Validation et filtrage des signaux",
            "Pipelines d'exécution automatisés",
            "Monitoring et analytics en temps réel"
          ],
          stack: ["NLP", "LLM", "Telegram API", "Realtime Analytics"]
        },
        {
          name: "Tourism SaaS Platform",
          description:
            "Conception d'une plateforme SaaS reliant touristes, activités locales et partenaires de service.",
          features: [
            "Architecture web et APIs backend",
            "Système de réservation et gestion des services",
            "Intégration de partenaires locaux",
            "Infrastructure web scalable"
          ],
          stack: ["React", "TypeScript", "Node.js", "SaaS"]
        }
      ]
    },
    testimonials: {
      eyebrow: "Clients",
      title: "Ce que disent les partenaires",
      items: [
        {
          quote:
            "TiDeV apporte une vraie clarté produit et technique. Il transforme une vision en architecture solide et livre dans les délais.",
          author: "Emma Choi",
          role: "CEO · GoExpats.com"
        },
        {
          quote:
            "De la CI aux interfaces, chaque détail est maîtrisé. C'est comme intégrer une équipe full-stack senior immédiatement opérationnelle.",
          author: "Marc Vidal",
          role: "CEO · Conuco"
        }
      ]
    },
    contact: {
      eyebrow: "Prêt à avancer ?",
      title: "Parlons de votre prochain produit IA",
      descriptionBeforeMail: "Envoyez un brief court à",
      descriptionAfterMail:
        "ou réservez un créneau. Réponse sous 24h.",
      emailCta: "M'écrire",
      callCta: "Réserver un appel"
    },
    footer: {
      rights: "Tous droits réservés.",
      builtWith: "Site construit avec React, TypeScript, Vite et Bootstrap."
    }
  },
  en: {
    languageLabel: "Language",
    nav: {
      home: "Home",
      expertise: "Expertise",
      projects: "Projects",
      approach: "Approach",
      testimonials: "Testimonials",
      contact: "Contact"
    },
    menu: {
      open: "Open menu",
      close: "Close menu"
    },
    topCta: "Let's talk",
    hero: {
      availability: "● Available for freelance projects",
      title: "AI & Full-Stack Developer",
      subtitle:
        "As an independent contractor, I build AI products that are practical, reliable, and production-ready.",
      lead:
        "8+ years shipping high-impact systems. I help companies move from idea to launch: scoping, LLM integration, automation, APIs, and long-term maintenance.",
      projectCta: "Start a project",
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "Email",
        bitbucket: "Bitbucket"
      },
      coreTech: "Core Tech",
      services: "Services",
      serviceItems: [
        "LLM feature design and implementation",
        "AI automation pipelines and orchestration",
        "API + frontend development",
        "DevOps, CI/CD, observability"
      ]
    },
    expertise: {
      eyebrow: "What I do",
      title: "Business-focused AI engineering",
      highlights: [
        {
          title: "AI Product Engineering",
          description:
            "Design and ship production-grade AI products with robust APIs, scalable backends, and dependable deployment workflows.",
          icon: "bi-cpu"
        },
        {
          title: "LLM Integration",
          description:
            "Build LLM-powered features with prompt pipelines, retrieval workflows, structured outputs, and practical guardrails.",
          icon: "bi-lightning-charge"
        },
        {
          title: "Automation Systems",
          description:
            "Create end-to-end automation for operations and signal processing with monitoring, resilience, and measurable outcomes.",
          icon: "bi-compass"
        }
      ]
    },
    approach: {
      eyebrow: "Delivery approach",
      title: "Strategy, AI execution, measurable impact",
      description:
        "As a freelance partner, I keep delivery direct and transparent: clear goals, solid architecture, fast iterations, and full handover.",
      steps: [
        {
          title: "Use-case and data discovery",
          description:
            "Define the real business problem, constraints, and KPIs to avoid low-value experimentation."
        },
        {
          title: "Model and architecture strategy",
          description:
            "Select models, prompt patterns, and system design based on cost, latency, and reliability."
        },
        {
          title: "Build, evaluate, automate",
          description:
            "Implement pipelines, APIs, and interfaces with evaluation loops, testing, and CI/CD."
        },
        {
          title: "Launch, monitor, transfer",
          description:
            "Ship with observability, incident playbooks, and a clean ownership transfer."
        }
      ]
    },
    projects: {
      eyebrow: "Selected work",
      title: "Selected Projects",
      items: [
        {
          name: "AI Trading Automation System",
          description:
            "Designed and built an automated trading infrastructure capable of processing market signals and executing strategies programmatically.",
          features: [
            "Signal ingestion and processing pipeline",
            "Automated trade execution and risk management",
            "Strategy evaluation and performance monitoring",
            "Integration with trading APIs and platforms"
          ],
          stack: ["Python", "Node.js", "Trading APIs", "Automation"]
        },
        {
          name: "Telegram Signal Processing Engine",
          description:
            "Developed an automated system that parses trading signals from Telegram channels and converts them into structured trading data.",
          features: [
            "Natural language signal parsing",
            "Signal validation and filtering",
            "Automated execution pipelines",
            "Real-time monitoring and analytics"
          ],
          stack: ["NLP", "LLM", "Telegram API", "Realtime Analytics"]
        },
        {
          name: "Tourism SaaS Platform",
          description:
            "Designed and developed a SaaS platform connecting tourists with local businesses and activities.",
          features: [
            "Web platform architecture and backend APIs",
            "Booking and service management system",
            "Integration with local partners and service providers",
            "Scalable web infrastructure"
          ],
          stack: ["React", "TypeScript", "Node.js", "SaaS"]
        }
      ]
    },
    testimonials: {
      eyebrow: "Trusted partners",
      title: "What clients say",
      items: [
        {
          quote:
            "TiDeV elevates every product conversation. He translates vision into elegant architecture and ships on time.",
          author: "Emma Choi",
          role: "CEO · GoExpats.com"
        },
        {
          quote:
            "From CI pipelines to polished UIs, every detail is intentional. It's like adding a full-stack SWAT team.",
          author: "Marc Vidal",
          role: "CEO · Conuco"
        }
      ]
    },
    contact: {
      eyebrow: "Ready to build?",
      title: "Let's ship your next AI product",
      descriptionBeforeMail: "Send a short brief to",
      descriptionAfterMail:
        "or book a slot on my calendar. I reply within 24 hours.",
      emailCta: "Email me",
      callCta: "Book a call"
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with React, TypeScript, Vite, and Bootstrap."
    }
  },
  zh: {
    languageLabel: "语言",
    nav: {
      home: "首页",
      expertise: "专长",
      approach: "方法",
      projects: "项目",
      testimonials: "评价",
      contact: "联系"
    },
    menu: {
      open: "打开菜单",
      close: "关闭菜单"
    },
    topCta: "联系我",
    hero: {
      availability: "● 可承接自由职业项目",
      title: "AI 与全栈开发者",
      subtitle: "作为独立开发者，我交付实用、稳定、可上线的 AI 产品。",
      lead:
        "8年以上高影响力项目经验。我帮助企业从想法到上线：需求梳理、LLM 集成、自动化、API 与持续维护。",
      projectCta: "开始合作",
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "邮箱",
        bitbucket: "Bitbucket"
      },
      coreTech: "核心技术",
      services: "服务",
      serviceItems: [
        "LLM 功能设计与开发",
        "AI 自动化流程与编排",
        "API 与前端开发",
        "DevOps、CI/CD、可观测性"
      ]
    },
    expertise: {
      eyebrow: "我能提供",
      title: "以业务结果为导向的 AI 工程",
      highlights: [
        {
          title: "AI 产品工程",
          description: "构建可生产落地的 AI 系统，具备稳定 API、可扩展后端与可靠部署流程。",
          icon: "bi-cpu"
        },
        {
          title: "LLM 集成",
          description: "落地 Prompt/RAG 工作流、结构化输出与安全护栏，让 AI 功能真正可用。",
          icon: "bi-lightning-charge"
        },
        {
          title: "自动化系统",
          description: "端到端自动化业务流程与信号处理，具备监控、韧性与可量化结果。",
          icon: "bi-compass"
        }
      ]
    },
    approach: {
      eyebrow: "交付方式",
      title: "策略明确，AI 执行，结果可衡量",
      description:
        "作为自由开发合作伙伴，我提供直接透明的交付：目标清晰、架构稳健、迭代快速、完整交接。",
      steps: [
        {
          title: "场景与数据梳理",
          description: "明确真实业务问题、约束条件与 KPI，避免低价值试验。"
        },
        {
          title: "模型与架构策略",
          description: "根据成本、延迟、稳定性选择模型、Prompt 策略与系统架构。"
        },
        {
          title: "开发、评估、自动化",
          description: "构建流水线、API 与界面，并加入评估闭环、测试与 CI/CD。"
        },
        {
          title: "上线、监控、交接",
          description: "通过可观测性、故障预案与清晰文档实现稳定上线与团队接管。"
        }
      ]
    },
    projects: {
      eyebrow: "精选案例",
      title: "代表项目",
      items: [
        {
          name: "AI Trading Automation System",
          description: "设计并开发自动化交易基础设施，可处理市场信号并程序化执行策略。",
          features: [
            "信号采集与处理流水线",
            "自动交易执行与风险管理",
            "策略评估与绩效监控",
            "对接交易 API 与平台"
          ],
          stack: ["Python", "Node.js", "Trading APIs", "Automation"]
        },
        {
          name: "Telegram Signal Processing Engine",
          description:
            "开发自动化系统，从 Telegram 频道解析交易信号并转化为结构化交易数据。",
          features: [
            "自然语言信号解析",
            "信号校验与过滤",
            "自动化执行流水线",
            "实时监控与分析"
          ],
          stack: ["NLP", "LLM", "Telegram API", "Realtime Analytics"]
        },
        {
          name: "Tourism SaaS Platform",
          description: "设计并开发连接游客与本地商家/活动的 SaaS 平台。",
          features: [
            "Web 平台架构与后端 API",
            "预订与服务管理系统",
            "本地合作伙伴集成",
            "可扩展的 Web 基础设施"
          ],
          stack: ["React", "TypeScript", "Node.js", "SaaS"]
        }
      ]
    },
    testimonials: {
      eyebrow: "合作伙伴反馈",
      title: "客户评价",
      items: [
        {
          quote:
            "TiDeV 能显著提升产品与技术讨论质量，把愿景转化为清晰架构，并按时交付。",
          author: "Emma Choi",
          role: "CEO · GoExpats.com"
        },
        {
          quote:
            "从 CI 到界面细节都非常扎实，就像立即加入一支资深全栈团队。",
          author: "Marc Vidal",
          role: "CEO · Conuco"
        }
      ]
    },
    contact: {
      eyebrow: "准备开始？",
      title: "一起打造你的下一个 AI 产品",
      descriptionBeforeMail: "请将简要需求发送至",
      descriptionAfterMail: "或预约时间。我会在 24 小时内回复。",
      emailCta: "邮件联系",
      callCta: "预约通话"
    },
    footer: {
      rights: "保留所有权利。",
      builtWith: "基于 React、TypeScript、Vite 和 Bootstrap 构建。"
    }
  },
  th: {
    languageLabel: "ภาษา",
    nav: {
      home: "หน้าแรก",
      expertise: "ความเชี่ยวชาญ",
      approach: "แนวทาง",
      projects: "โปรเจกต์",
      testimonials: "รีวิว",
      contact: "ติดต่อ"
    },
    menu: {
      open: "เปิดเมนู",
      close: "ปิดเมนู"
    },
    topCta: "คุยโปรเจกต์",
    hero: {
      availability: "● พร้อมรับงานฟรีแลนซ์",
      title: "นักพัฒนา AI และ Full-Stack",
      subtitle:
        "ในฐานะผู้ประกอบอิสระ ผมพัฒนาโซลูชัน AI ที่ใช้งานได้จริง เสถียร และพร้อมขึ้นโปรดักชัน",
      lead:
        "ประสบการณ์กว่า 8 ปีในการส่งมอบระบบที่มีผลลัพธ์ชัดเจน ช่วยตั้งแต่การวางขอบเขตงาน การเชื่อมต่อ LLM ระบบอัตโนมัติ API ไปจนถึงการดูแลต่อเนื่อง",
      projectCta: "เริ่มโปรเจกต์",
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "อีเมล",
        bitbucket: "Bitbucket"
      },
      coreTech: "เทคโนโลยีหลัก",
      services: "บริการ",
      serviceItems: [
        "ออกแบบและพัฒนาฟีเจอร์ LLM",
        "วางระบบ AI automation และ orchestration",
        "พัฒนา API และ frontend",
        "DevOps, CI/CD และ observability"
      ]
    },
    expertise: {
      eyebrow: "สิ่งที่ผมทำ",
      title: "วิศวกรรม AI ที่เน้นผลลัพธ์ทางธุรกิจ",
      highlights: [
        {
          title: "AI Product Engineering",
          description:
            "ออกแบบและส่งมอบผลิตภัณฑ์ AI ระดับ production พร้อม API แข็งแรง backend ขยายได้ และระบบ deploy ที่เชื่อถือได้",
          icon: "bi-cpu"
        },
        {
          title: "LLM Integration",
          description:
            "สร้างฟีเจอร์ด้วย LLM ผ่าน prompt pipeline, RAG, structured output และ guardrails ที่ใช้ได้จริง",
          icon: "bi-lightning-charge"
        },
        {
          title: "Automation Systems",
          description:
            "ทำระบบอัตโนมัติแบบ end-to-end พร้อม monitoring ความทนทาน และตัวชี้วัดที่วัดผลได้",
          icon: "bi-compass"
        }
      ]
    },
    approach: {
      eyebrow: "แนวทางการทำงาน",
      title: "มีกลยุทธ์ ชัดเจนในการส่งมอบ วัดผลได้",
      description:
        "ในรูปแบบฟรีแลนซ์ ผมทำงานแบบตรงไปตรงมา: เป้าหมายชัดเจน สถาปัตยกรรมแข็งแรง รอบส่งมอบเร็ว และมีเอกสารส่งต่องานครบ",
      steps: [
        {
          title: "เก็บโจทย์และข้อมูล",
          description:
            "กำหนดปัญหาธุรกิจจริง ข้อจำกัด และ KPI ให้ชัด เพื่อไม่เสียเวลากับงานทดลองที่ไม่คุ้มค่า"
        },
        {
          title: "วางกลยุทธ์โมเดลและสถาปัตยกรรม",
          description:
            "เลือกโมเดล รูปแบบพรอมป์ต และโครงสร้างระบบให้เหมาะกับต้นทุน ความหน่วง และความน่าเชื่อถือ"
        },
        {
          title: "พัฒนา ประเมินผล ทำอัตโนมัติ",
          description:
            "สร้าง pipeline, API และ UI พร้อม evaluation loop การทดสอบ และ CI/CD"
        },
        {
          title: "เปิดใช้งาน ติดตามผล ส่งมอบ",
          description:
            "ขึ้นระบบจริงด้วย observability แผนรับมือเหตุขัดข้อง และการส่งมอบงานที่ชัดเจน"
        }
      ]
    },
    projects: {
      eyebrow: "ผลงานเด่น",
      title: "Selected Projects",
      items: [
        {
          name: "AI Trading Automation System",
          description:
            "ออกแบบและพัฒนาโครงสร้างพื้นฐานการเทรดอัตโนมัติที่ประมวลผลสัญญาณตลาดและดำเนินกลยุทธ์ได้แบบโปรแกรม",
          features: [
            "Pipeline สำหรับรับและประมวลผลสัญญาณ",
            "ระบบส่งคำสั่งซื้อขายอัตโนมัติและบริหารความเสี่ยง",
            "ประเมินกลยุทธ์และติดตามประสิทธิภาพ",
            "เชื่อมต่อกับ API และแพลตฟอร์มเทรด"
          ],
          stack: ["Python", "Node.js", "Trading APIs", "Automation"]
        },
        {
          name: "Telegram Signal Processing Engine",
          description:
            "พัฒนาระบบอัตโนมัติที่แยกสัญญาณเทรดจาก Telegram และแปลงเป็นข้อมูลเชิงโครงสร้าง",
          features: [
            "แยกสัญญาณด้วย NLP",
            "ตรวจสอบและคัดกรองสัญญาณ",
            "pipeline การทำงานอัตโนมัติ",
            "monitoring และ analytics แบบเรียลไทม์"
          ],
          stack: ["NLP", "LLM", "Telegram API", "Realtime Analytics"]
        },
        {
          name: "Tourism SaaS Platform",
          description:
            "ออกแบบและพัฒนา SaaS ที่เชื่อมโยงนักท่องเที่ยวกับธุรกิจและกิจกรรมท้องถิ่น",
          features: [
            "สถาปัตยกรรมเว็บและ backend APIs",
            "ระบบจองและจัดการบริการ",
            "เชื่อมต่อพาร์ทเนอร์ท้องถิ่น",
            "โครงสร้างพื้นฐานเว็บที่รองรับการขยายตัว"
          ],
          stack: ["React", "TypeScript", "Node.js", "SaaS"]
        }
      ]
    },
    testimonials: {
      eyebrow: "เสียงจากลูกค้า",
      title: "ลูกค้าพูดถึงอย่างไร",
      items: [
        {
          quote:
            "TiDeV ช่วยยกระดับการคุยงานทั้งด้านสินค้าและเทคนิค เปลี่ยนวิสัยทัศน์ให้เป็นสถาปัตยกรรมที่ส่งมอบได้จริงตรงเวลา",
          author: "Emma Choi",
          role: "CEO · GoExpats.com"
        },
        {
          quote:
            "ตั้งแต่ CI ถึง UI รายละเอียดแน่นมาก เหมือนได้ทีม full-stack ระดับซีเนียร์เข้ามาช่วยทันที",
          author: "Marc Vidal",
          role: "CEO · Conuco"
        }
      ]
    },
    contact: {
      eyebrow: "พร้อมเริ่มหรือยัง",
      title: "มาสร้าง AI product ตัวถัดไปของคุณ",
      descriptionBeforeMail: "ส่งสรุปงานสั้นๆ มาที่",
      descriptionAfterMail: "หรือจองเวลาคุยได้เลย ผมตอบกลับภายใน 24 ชั่วโมง",
      emailCta: "ส่งอีเมล",
      callCta: "จองคอล"
    },
    footer: {
      rights: "สงวนลิขสิทธิ์",
      builtWith: "สร้างด้วย React, TypeScript, Vite และ Bootstrap"
    }
  },
  ru: {
    languageLabel: "Язык",
    nav: {
      home: "Главная",
      expertise: "Экспертиза",
      approach: "Подход",
      projects: "Проекты",
      testimonials: "Отзывы",
      contact: "Контакты"
    },
    menu: {
      open: "Открыть меню",
      close: "Закрыть меню"
    },
    topCta: "Обсудить проект",
    hero: {
      availability: "● Доступен для фриланс-проектов",
      title: "AI и Full-Stack разработчик",
      subtitle:
        "Как независимый специалист, я создаю AI-продукты, которые реально работают в продакшене.",
      lead:
        "Более 8 лет опыта в высоконагруженных и продуктовых системах. Помогаю пройти путь от идеи до запуска: scope, LLM-интеграция, автоматизация, API и поддержка.",
      projectCta: "Начать проект",
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "Email",
        bitbucket: "Bitbucket"
      },
      coreTech: "Ключевые технологии",
      services: "Услуги",
      serviceItems: [
        "Проектирование и внедрение LLM-функций",
        "AI-автоматизация и оркестрация",
        "Разработка API и frontend",
        "DevOps, CI/CD, observability"
      ]
    },
    expertise: {
      eyebrow: "Что я делаю",
      title: "AI-инжиниринг с фокусом на бизнес-результат",
      highlights: [
        {
          title: "AI Product Engineering",
          description:
            "Разработка production-ready AI-решений: надежные API, масштабируемый backend и стабильные процессы деплоя.",
          icon: "bi-cpu"
        },
        {
          title: "LLM Integration",
          description:
            "Внедрение LLM-функций: prompt-pipeline, RAG, структурированные ответы и защитные механизмы.",
          icon: "bi-lightning-charge"
        },
        {
          title: "Automation Systems",
          description:
            "Построение end-to-end автоматизации процессов с мониторингом, отказоустойчивостью и измеримым эффектом.",
          icon: "bi-compass"
        }
      ]
    },
    approach: {
      eyebrow: "Подход к работе",
      title: "Стратегия, AI-реализация, измеримый результат",
      description:
        "Как фриланс-партнер, работаю прозрачно и по делу: четкие цели, сильная архитектура, быстрые итерации и полный transfer знаний.",
      steps: [
        {
          title: "Анализ кейса и данных",
          description:
            "Фиксируем бизнес-задачу, ограничения и KPI, чтобы исключить бессмысленные эксперименты."
        },
        {
          title: "Стратегия модели и архитектуры",
          description:
            "Подбираем модели, prompt-паттерны и архитектуру по критериям стоимости, задержки и надежности."
        },
        {
          title: "Разработка, оценка, автоматизация",
          description:
            "Строим pipeline, API и интерфейсы с evaluation-loop, тестами и CI/CD."
        },
        {
          title: "Запуск, мониторинг, передача",
          description:
            "Запуск с наблюдаемостью, регламентами инцидентов и понятной передачей в команду."
        }
      ]
    },
    projects: {
      eyebrow: "Избранные работы",
      title: "Selected Projects",
      items: [
        {
          name: "AI Trading Automation System",
          description:
            "Спроектировал и разработал автоматизированную инфраструктуру трейдинга для обработки рыночных сигналов и программного исполнения стратегий.",
          features: [
            "Пайплайн приема и обработки сигналов",
            "Автоматическое исполнение сделок и риск-менеджмент",
            "Оценка стратегий и мониторинг результатов",
            "Интеграция с торговыми API и платформами"
          ],
          stack: ["Python", "Node.js", "Trading APIs", "Automation"]
        },
        {
          name: "Telegram Signal Processing Engine",
          description:
            "Разработал систему, которая парсит торговые сигналы из Telegram-каналов и преобразует их в структурированные данные.",
          features: [
            "Парсинг сигналов на естественном языке",
            "Валидация и фильтрация сигналов",
            "Автоматизированные пайплайны исполнения",
            "Мониторинг и аналитика в реальном времени"
          ],
          stack: ["NLP", "LLM", "Telegram API", "Realtime Analytics"]
        },
        {
          name: "Tourism SaaS Platform",
          description:
            "Спроектировал и разработал SaaS-платформу, соединяющую туристов с локальными бизнесами и активностями.",
          features: [
            "Архитектура веб-платформы и backend API",
            "Система бронирования и управления услугами",
            "Интеграция локальных партнеров",
            "Масштабируемая веб-инфраструктура"
          ],
          stack: ["React", "TypeScript", "Node.js", "SaaS"]
        }
      ]
    },
    testimonials: {
      eyebrow: "Партнеры",
      title: "Отзывы клиентов",
      items: [
        {
          quote:
            "TiDeV поднимает качество продуктовых и технических решений. Он превращает идею в сильную архитектуру и сдает в срок.",
          author: "Emma Choi",
          role: "CEO · GoExpats.com"
        },
        {
          quote:
            "От CI до UI все сделано очень аккуратно. Это как сразу получить опытную full-stack команду.",
          author: "Marc Vidal",
          role: "CEO · Conuco"
        }
      ]
    },
    contact: {
      eyebrow: "Готовы начать?",
      title: "Давайте запустим ваш следующий AI-продукт",
      descriptionBeforeMail: "Отправьте короткий бриф на",
      descriptionAfterMail:
        "или забронируйте слот в календаре. Отвечаю в течение 24 часов.",
      emailCta: "Написать",
      callCta: "Созвон"
    },
    footer: {
      rights: "Все права защищены.",
      builtWith: "Сайт создан на React, TypeScript, Vite и Bootstrap."
    }
  },
  he: {
    languageLabel: "שפה",
    nav: {
      home: "בית",
      expertise: "מומחיות",
      approach: "שיטה",
      projects: "פרויקטים",
      testimonials: "המלצות",
      contact: "צור קשר"
    },
    menu: {
      open: "פתח תפריט",
      close: "סגור תפריט"
    },
    topCta: "בוא נדבר",
    hero: {
      availability: "● זמין לפרויקטים פרילנס",
      title: "מפתח AI ו-Full-Stack",
      subtitle:
        "כעצמאי, אני בונה מוצרי AI פרקטיים, יציבים ומוכנים לפרודקשן.",
      lead:
        "יותר מ-8 שנות ניסיון במערכות בעלות השפעה. אני מלווה חברות מרעיון ועד השקה: אפיון, אינטגרציית LLM, אוטומציה, API ותחזוקה.",
      projectCta: "להתחיל פרויקט",
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "אימייל",
        bitbucket: "Bitbucket"
      },
      coreTech: "טכנולוגיות ליבה",
      services: "שירותים",
      serviceItems: [
        "תכנון ופיתוח פיצ'רים מבוססי LLM",
        "אוטומציה ותזמור תהליכי AI",
        "פיתוח API ו-frontend",
        "DevOps, CI/CD ו-observability"
      ]
    },
    expertise: {
      eyebrow: "מה אני עושה",
      title: "הנדסת AI ממוקדת תוצאה עסקית",
      highlights: [
        {
          title: "הנדסת מוצרי AI",
          description:
            "תכנון ואספקה של מוצרי AI ברמת production עם API יציב, backend סקיילבילי ותהליכי פריסה אמינים.",
          icon: "bi-cpu"
        },
        {
          title: "אינטגרציית LLM",
          description:
            "בניית יכולות LLM עם prompt pipelines, תהליכי RAG, פלט מובנה והגנות שימושיות.",
          icon: "bi-lightning-charge"
        },
        {
          title: "מערכות אוטומציה",
          description:
            "יצירת אוטומציה מקצה לקצה עם ניטור, עמידות ומדדים מדידים.",
          icon: "bi-compass"
        }
      ]
    },
    approach: {
      eyebrow: "שיטת עבודה",
      title: "אסטרטגיה, ביצוע AI ותוצאות מדידות",
      description:
        "כעצמאי, אני עובד בצורה ישירה: יעדים ברורים, ארכיטקטורה חזקה, איטרציות מהירות והעברת ידע מלאה.",
      steps: [
        {
          title: "הגדרת use-case ונתונים",
          description:
            "מגדירים את הבעיה העסקית, המגבלות וה-KPI כדי להימנע מניסויים ללא ערך."
        },
        {
          title: "אסטרטגיית מודל וארכיטקטורה",
          description:
            "בחירת מודלים, דפוסי prompt וארכיטקטורה לפי עלות, latency ואמינות."
        },
        {
          title: "פיתוח, הערכה ואוטומציה",
          description:
            "מימוש pipelines, APIs וממשקים עם לולאות הערכה, בדיקות ו-CI/CD."
        },
        {
          title: "השקה, ניטור והעברה",
          description:
            "עלייה לפרודקשן עם observability, נהלי תקלות והעברת בעלות מסודרת."
        }
      ]
    },
    projects: {
      eyebrow: "עבודות נבחרות",
      title: "פרויקטים נבחרים",
      items: [
        {
          name: "AI Trading Automation System",
          description:
            "תכנון ופיתוח תשתית מסחר אוטומטית לעיבוד סיגנלים מהשוק ולהרצת אסטרטגיות באופן תכנותי.",
          features: [
            "Pipeline לקליטה ועיבוד סיגנלים",
            "ביצוע עסקאות אוטומטי וניהול סיכונים",
            "הערכת אסטרטגיה ומעקב ביצועים",
            "אינטגרציה עם APIs ופלטפורמות מסחר"
          ],
          stack: ["Python", "Node.js", "Trading APIs", "Automation"]
        },
        {
          name: "Telegram Signal Processing Engine",
          description:
            "פיתוח מנוע שמעבד סיגנלי מסחר מערוצי Telegram וממיר אותם לנתונים מובנים.",
          features: [
            "פענוח סיגנלים בשפה טבעית",
            "אימות וסינון סיגנלים",
            "Pipelines אוטומטיים לביצוע",
            "ניטור ואנליטיקה בזמן אמת"
          ],
          stack: ["NLP", "LLM", "Telegram API", "Realtime Analytics"]
        },
        {
          name: "Tourism SaaS Platform",
          description:
            "תכנון ופיתוח פלטפורמת SaaS שמחברת תיירים עם עסקים ופעילויות מקומיות.",
          features: [
            "ארכיטקטורת web ו-backend APIs",
            "מערכת הזמנות וניהול שירותים",
            "אינטגרציה עם שותפים מקומיים",
            "תשתית web סקיילבילית"
          ],
          stack: ["React", "TypeScript", "Node.js", "SaaS"]
        }
      ]
    },
    testimonials: {
      eyebrow: "לקוחות ממליצים",
      title: "מה לקוחות אומרים",
      items: [
        {
          quote:
            "TiDeV מביא בהירות מוצרית וטכנית. הוא מתרגם חזון לארכיטקטורה חזקה ומספק בזמן.",
          author: "Emma Choi",
          role: "CEO · GoExpats.com"
        },
        {
          quote:
            "מה-CI ועד ה-UI, כל פרט מוקפד. זה כמו לצרף מיד צוות full-stack בכיר.",
          author: "Marc Vidal",
          role: "CEO · Conuco"
        }
      ]
    },
    contact: {
      eyebrow: "מוכנים להתקדם?",
      title: "בואו נבנה את מוצר ה-AI הבא שלכם",
      descriptionBeforeMail: "שלחו תקציר קצר אל",
      descriptionAfterMail: "או קבעו שיחה. תשובה תוך 24 שעות.",
      emailCta: "שלחו אימייל",
      callCta: "קבעו שיחה"
    },
    footer: {
      rights: "כל הזכויות שמורות.",
      builtWith: "נבנה עם React, TypeScript, Vite ו-Bootstrap."
    }
  },
  ar: {
    languageLabel: "اللغة",
    nav: {
      home: "الرئيسية",
      expertise: "الخبرة",
      approach: "المنهجية",
      projects: "المشاريع",
      testimonials: "آراء العملاء",
      contact: "تواصل"
    },
    menu: {
      open: "فتح القائمة",
      close: "إغلاق القائمة"
    },
    topCta: "لنتحدث",
    hero: {
      availability: "● متاح لمشاريع العمل الحر",
      title: "مطوّر AI وFull-Stack",
      subtitle:
        "بصفتي مستقلاً، أبني منتجات AI عملية وموثوقة وجاهزة للإنتاج.",
      lead:
        "أكثر من 8 سنوات خبرة في بناء أنظمة عالية التأثير. أساعد الشركات من الفكرة إلى الإطلاق: التخطيط، تكامل LLM، الأتمتة، APIs، والصيانة.",
      projectCta: "ابدأ مشروعاً",
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "البريد",
        bitbucket: "Bitbucket"
      },
      coreTech: "التقنيات الأساسية",
      services: "الخدمات",
      serviceItems: [
        "تصميم وتطوير ميزات مبنية على LLM",
        "أتمتة وتنسيق سير عمل AI",
        "تطوير API وواجهة front-end",
        "DevOps وCI/CD وobservability"
      ]
    },
    expertise: {
      eyebrow: "ما الذي أقدمه",
      title: "هندسة AI تركّز على نتائج الأعمال",
      highlights: [
        {
          title: "هندسة منتجات AI",
          description:
            "تصميم وتسليم منتجات AI جاهزة للإنتاج مع API قوي، backend قابل للتوسع، وعمليات نشر موثوقة.",
          icon: "bi-cpu"
        },
        {
          title: "تكامل LLM",
          description:
            "بناء ميزات LLM عبر prompt pipelines، وتدفقات RAG، ومخرجات منظّمة، وضوابط عملية.",
          icon: "bi-lightning-charge"
        },
        {
          title: "أنظمة الأتمتة",
          description:
            "إنشاء أتمتة شاملة من البداية للنهاية مع مراقبة عالية ومرونة ونتائج قابلة للقياس.",
          icon: "bi-compass"
        }
      ]
    },
    approach: {
      eyebrow: "أسلوب العمل",
      title: "استراتيجية واضحة، تنفيذ AI، ونتائج قابلة للقياس",
      description:
        "كشريك مستقل، أعمل مباشرة وبشفافية: أهداف واضحة، هندسة متينة، تسليم سريع، ونقل معرفة كامل.",
      steps: [
        {
          title: "تحديد الحالة والبيانات",
          description:
            "تحديد المشكلة الحقيقية والقيود ومؤشرات KPI لتجنّب التجارب منخفضة القيمة."
        },
        {
          title: "استراتيجية النموذج والهندسة",
          description:
            "اختيار النماذج وأنماط prompts والتصميم بحسب التكلفة والكمون والموثوقية."
        },
        {
          title: "البناء والتقييم والأتمتة",
          description:
            "تنفيذ pipelines وAPIs والواجهات مع حلقات تقييم واختبارات وCI/CD."
        },
        {
          title: "الإطلاق والمراقبة والتسليم",
          description:
            "الإطلاق مع observability وخطط الحوادث وتسليم واضح للفريق."
        }
      ]
    },
    projects: {
      eyebrow: "أعمال مختارة",
      title: "مشاريع مختارة",
      items: [
        {
          name: "AI Trading Automation System",
          description:
            "تصميم وبناء بنية تداول آلية قادرة على معالجة إشارات السوق وتنفيذ الاستراتيجيات برمجياً.",
          features: [
            "Pipeline لاستقبال الإشارات ومعالجتها",
            "تنفيذ تداول آلي وإدارة المخاطر",
            "تقييم الاستراتيجية ومراقبة الأداء",
            "تكامل مع APIs ومنصات التداول"
          ],
          stack: ["Python", "Node.js", "Trading APIs", "Automation"]
        },
        {
          name: "Telegram Signal Processing Engine",
          description:
            "تطوير نظام يعالج إشارات التداول من قنوات Telegram ويحوّلها إلى بيانات منظّمة.",
          features: [
            "تحليل الإشارات باللغة الطبيعية",
            "التحقق من الإشارات وتصفيتها",
            "Pipelines تنفيذ آلية",
            "مراقبة وتحليلات لحظية"
          ],
          stack: ["NLP", "LLM", "Telegram API", "Realtime Analytics"]
        },
        {
          name: "Tourism SaaS Platform",
          description:
            "تصميم وتطوير منصة SaaS تربط السياح بالأنشطة والشركات المحلية.",
          features: [
            "هندسة منصة web وbackend APIs",
            "نظام حجز وإدارة خدمات",
            "تكامل مع الشركاء المحليين",
            "بنية web قابلة للتوسع"
          ],
          stack: ["React", "TypeScript", "Node.js", "SaaS"]
        }
      ]
    },
    testimonials: {
      eyebrow: "شركاء موثوقون",
      title: "ماذا يقول العملاء",
      items: [
        {
          quote:
            "TiDeV يضيف وضوحاً تقنياً ومنتجياً حقيقياً. يحوّل الرؤية إلى هندسة قوية ويسلم في الوقت.",
          author: "Emma Choi",
          role: "CEO · GoExpats.com"
        },
        {
          quote:
            "من CI إلى واجهات UI، كل التفاصيل مدروسة. كأنك أضفت فريق full-stack خبير فوراً.",
          author: "Marc Vidal",
          role: "CEO · Conuco"
        }
      ]
    },
    contact: {
      eyebrow: "جاهز للانطلاق؟",
      title: "لنطلق منتج AI القادم لك",
      descriptionBeforeMail: "أرسل ملخصاً قصيراً إلى",
      descriptionAfterMail: "أو احجز موعداً. أرد خلال 24 ساعة.",
      emailCta: "راسلني",
      callCta: "احجز مكالمة"
    },
    footer: {
      rights: "جميع الحقوق محفوظة.",
      builtWith: "مبني باستخدام React وTypeScript وVite وBootstrap."
    }
  }
};

const detectPreferredLanguage = (): Lang => {
  if (typeof window === "undefined") {
    return "fr";
  }

  const params = new URLSearchParams(window.location.search);
  const paramLang = params.get("lang");
  if (paramLang && ["fr", "en", "zh", "th", "ru", "he", "ar"].includes(paramLang)) {
    return paramLang as Lang;
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved && ["fr", "en", "zh", "th", "ru", "he", "ar"].includes(saved)) {
    return saved as Lang;
  }

  const browserLanguages = window.navigator.languages || [window.navigator.language];
  for (const locale of browserLanguages) {
    const normalized = locale.toLowerCase();
    if (normalized.startsWith("fr")) return "fr";
    if (normalized.startsWith("en")) return "en";
    if (normalized.startsWith("zh")) return "zh";
    if (normalized.startsWith("th")) return "th";
    if (normalized.startsWith("ru")) return "ru";
    if (normalized.startsWith("he") || normalized.startsWith("iw")) return "he";
    if (normalized.startsWith("ar")) return "ar";
  }

  return "fr";
};

const getCaseStudies = (lang: Lang) => {
  if (lang === "fr") {
    return {
      eyebrow: "Études de cas",
      title: "Impact métier mesurable",
      items: [
        {
          title: "Automation Trading",
          challenge: "Exécution manuelle lente et erreurs fréquentes.",
          impact: "Processus automatisé 24/7, réduction des erreurs opérationnelles."
        },
        {
          title: "Signal Engine",
          challenge: "Signaux Telegram non structurés et difficilement exploitables.",
          impact: "Parsing temps réel, données normalisées prêtes à l'exécution."
        },
        {
          title: "Tourism SaaS",
          challenge: "Parcours de réservation fragmenté côté partenaires.",
          impact: "Plateforme unifiée, meilleure fluidité des réservations et pilotage."
        }
      ]
    };
  }

  return {
    eyebrow: "Case Studies",
    title: "Measurable Business Impact",
    items: [
      {
        title: "Trading Automation",
        challenge: "Manual execution was slow and error-prone.",
        impact: "24/7 automated flow with lower operational mistakes."
      },
      {
        title: "Signal Engine",
        challenge: "Telegram signals were unstructured and hard to execute.",
        impact: "Real-time parsing into normalized, execution-ready data."
      },
      {
        title: "Tourism SaaS",
        challenge: "Booking journey was fragmented across partners.",
        impact: "Unified platform with smoother booking operations and visibility."
      }
    ]
  };
};

const App: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState<Lang>(detectPreferredLanguage);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [contactStatus, setContactStatus] = useState<ContactStatus>("idle");
  const [contactError, setContactError] = useState("");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
    startedAt: Date.now()
  });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const t = translations[lang];
  const caseStudies = getCaseStudies(lang);

  const navLinks = useMemo(
    () => [
      { label: t.nav.home, href: "#home" },
      { label: t.nav.expertise, href: "#expertise" },
      { label: t.nav.approach, href: "#approach" },
      { label: t.nav.projects, href: "#projects" },
      { label: t.nav.testimonials, href: "#testimonials" },
      { label: t.nav.contact, href: "#contact" }
    ],
    [t]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const onClick = (event: MouseEvent) => {
      if (!mobileOpen) {
        return;
      }

      const target = event.target as Node;
      if (containerRef.current && !containerRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = mobileOpen ? "hidden" : previousOverflow;

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" || lang === "he" ? "rtl" : "ltr";
  }, [lang]);

  const onContactChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const onContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus("sending");
    setContactError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm)
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload?.ok !== true) {
        throw new Error(payload?.error || "Could not send message.");
      }

      setContactStatus("success");
      setContactForm({
        name: "",
        email: "",
        message: "",
        company: "",
        startedAt: Date.now()
      });
    } catch (error) {
      setContactStatus("error");
      setContactError(error instanceof Error ? error.message : "Could not send message.");
    }
  };

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal-on-scroll"));
    if (!elements.length) return;

    const isFigmaCapture = window.location.hash.includes("figmacapture=");
    if (isFigmaCapture) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setShowBackToTop(y > 420);

      const doc = document.documentElement;
      const maxScrollable = doc.scrollHeight - doc.clientHeight;
      const ratio = maxScrollable > 0 ? Math.min(Math.max(y / maxScrollable, 0), 1) : 0;
      setScrollProgress(ratio);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#home, #expertise, #projects, #approach, #testimonials, #contact"
      )
    );
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0.1
      }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [lang]);

  return (
    <div className="app-bg text-light">
      <TypewriterBg />
      <div className="page-content">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="scroll-progress-track" aria-hidden="true">
          <div
            className="scroll-progress-bar"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
        <nav className="top-nav">
          <div
            ref={containerRef}
            className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3"
          >
            <a href="#home" className="brand-name text-decoration-none">
              TiDeV
            </a>
            <button
              type="button"
              className="menu-toggle d-md-none btn btn-primary btn-sm"
              aria-controls="primary-nav"
              aria-expanded={mobileOpen ? "true" : "false"}
              onClick={() => setMobileOpen((state) => !state)}
              aria-label={mobileOpen ? t.menu.close : t.menu.open}
            >
              {mobileOpen ? (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M6 6l12 12M6 18L18 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3 6h18M3 12h18M3 18h18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

            <div
              id="primary-nav"
              className={`nav-links d-flex gap-3 ${mobileOpen ? "open" : ""}`}
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link-item ${activeSection === link.href.slice(1) ? "is-active" : ""}`}
                  aria-current={activeSection === link.href.slice(1) ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="d-flex align-items-center gap-2 flex-wrap justify-content-center">
              <select
                className="lang-select"
                aria-label={t.languageLabel}
                value={lang}
                onChange={(event) => setLang(event.target.value as Lang)}
              >
                {languageOptions.map((option) => (
                  <option key={option.code} value={option.code}>
                    {option.label}
                  </option>
                ))}
              </select>
              <a href="#contact" className="btn btn-primary btn-sm">
                {t.topCta}
              </a>
            </div>
          </div>
        </nav>

        <main id="main-content">
          <header id="home" className="hero text-center text-md-start">
            <div className="container py-4">
              <div className="row align-items-center">
                <div className="d-flex align-items-center gap-4">
                  <picture>
                    <source srcSet={meProWebp} type="image/webp" />
                    <img
                      src={meImg}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      alt="portrait"
                      width={144}
                      height={144}
                      className="profile-avatar"
                    />
                  </picture>
                  <div>
                    <span
                      className="badge rounded-pill mb-2"
                      style={{
                        background: "rgba(129,140,248,0.15)",
                        color: "#a5b4fc",
                        border: "1px solid rgba(129,140,248,0.3)",
                        fontSize: "0.75rem",
                        letterSpacing: "0.08em"
                      }}
                    >
                      {t.hero.availability}
                    </span>
                    <h1 className="display-4 fw-bold lh-sm mb-0 gradient-heading">
                      {t.hero.title}
                    </h1>
                  </div>
                </div>
              </div>
            </div>
            <div className="container py-5">
              <div className="row align-items-center">
                <div className="col-md-7">
                  <div className="glass-panel p-4">
                    <p className="text-uppercase text-secondary fw-semibold tracking">
                      {t.hero.subtitle}
                    </p>
                    <p className="lead text-white mb-4">{t.hero.lead}</p>
                  </div>
                  <div className="d-flex gap-3 flex-wrap mt-4">
                    <a
                      href="#contact"
                      className="btn btn-primary btn-lg shadow-sm d-flex align-items-center gap-2"
                    >
                      {t.hero.projectCta}
                      <ArrowRight />
                    </a>
                    <div className="d-flex gap-3">
                      <a
                        href="https://github.com/tidjean"
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                        aria-label={t.hero.social.github}
                      >
                        <Github size={28} />
                      </a>
                      <a
                        href="https://www.linkedin.com/in/jean-baptiste-aloncle/"
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                        aria-label={t.hero.social.linkedin}
                      >
                        <Linkedin size={28} />
                      </a>
                      <a
                        href="mailto:tidjean@proton.me"
                        className="social-link"
                        aria-label={t.hero.social.email}
                      >
                        <Envelope size={28} />
                      </a>
                      <a
                        href="https://bitbucket.org/tidjean/"
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                        aria-label={t.hero.social.bitbucket}
                      >
                        <CodeSlash size={28} />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-5 mt-5 mt-md-0">
                  <div className="glass-panel p-4">
                    <p className="text-uppercase text-secondary fw-semibold mb-2">
                      {t.hero.coreTech}
                    </p>
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {[
                        "LLM Integrations",
                        "Prompt Engineering",
                        "RAG Pipelines",
                        "TypeScript",
                        "Node.js",
                        "Python",
                        "MySQL",
                        "PostgreSQL",
                        "Linux Server",
                        "OpenAI API",
                        "Automation"
                      ].map((skill) => (
                        <span key={skill} className="badge rounded-pill pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="text-uppercase text-secondary fw-semibold mb-2">
                      {t.hero.services}
                    </p>
                    <ul className="list-unstyled text-white mb-0">
                      {t.hero.serviceItems.map((item) => (
                        <li key={item}>{"\u2022 "}{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <section
            id="expertise"
            className="py-5 border-top border-light section-light"
          >
            <div className="container">
              <div className="section-heading">
                <p className="text-uppercase text-secondary fw-semibold mb-2">
                  {t.expertise.eyebrow}
                </p>
                <h2 className="h1 fw-bold">{t.expertise.title}</h2>
              </div>
              <div className="row g-4">
                {t.expertise.highlights.map((item, index) => (
                  <div className="col-md-4" key={item.title}>
                    <div
                      className="card h-100 bg-dark border-light-subtle reveal-on-scroll"
                      style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
                    >
                      <div className="card-body">
                        <div className="d-flex align-items-center gap-3 mb-3">
                          <div className="icon-circle mb-0">
                            <i className={`bi ${item.icon}`} />
                          </div>
                          <h3 className="h4 mb-0">{item.title}</h3>
                        </div>
                        <p className="text-white-50 mb-0">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            id="approach"
            className="py-5 border-top border-light-subtle section-dark"
          >
            <div className="container">
              <div className="row g-4 align-items-center">
                <div className="col-md-6">
                  <p className="text-uppercase text-secondary fw-semibold mb-2">
                    {t.approach.eyebrow}
                  </p>
                  <h2 className="h1 fw-bold">{t.approach.title}</h2>
                  <p className="text-white-50">{t.approach.description}</p>
                </div>
                <div className="col-md-6">
                  <div className="timeline">
                    {t.approach.steps.map((step, index) => (
                      <div className="timeline-item" key={step.title}>
                        <div className="timeline-badge">{index + 1}</div>
                        <div>
                          <h3 className="h5 mb-1">{step.title}</h3>
                          <p className="text-white-50 mb-0">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="projects" className="py-5 section-light">
            <div className="container">
              <div className="section-heading">
                <p className="text-uppercase text-secondary fw-semibold mb-2">
                  {t.projects.eyebrow}
                </p>
                <h2 className="h1 fw-bold">{t.projects.title}</h2>
              </div>
              <div className="row g-4">
                {t.projects.items.map((project, index) => (
                  <div className="col-md-4" key={project.name}>
                    <div
                      className="card h-100 bg-dark border-light-subtle reveal-on-scroll"
                      style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
                    >
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                          <h3 className="h4 mb-0">{project.name}</h3>
                          <span className="badge rounded-pill project-tech-badge">
                            {project.stack[0]}
                          </span>
                        </div>
                        <p className="text-white-50">{project.description}</p>
                        <ul className="text-white-50 ps-3 mb-3">
                          {project.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                        <div className="d-flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span key={tech} className="badge rounded-pill pill">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="testimonials" className="py-5 section-dark">
            <div className="container">
              <div className="section-heading">
                <p className="text-uppercase text-secondary fw-semibold mb-2">
                  {t.testimonials.eyebrow}
                </p>
                <h2 className="h1 fw-bold">{t.testimonials.title}</h2>
              </div>
              <div className="row g-4">
                {t.testimonials.items.map((testimonial, index) => (
                  <div className="col-md-6" key={testimonial.author}>
                    <div
                      className="card h-100 bg-dark border-light-subtle reveal-on-scroll"
                      style={{ "--reveal-delay": `${index * 100}ms` } as React.CSSProperties}
                    >
                      <div className="card-body">
                        <p className="fs-5 fst-italic text-white">
                          {"\u201C"}
                          {testimonial.quote}
                          {"\u201D"}
                        </p>
                        <p className="fw-semibold mb-0">{testimonial.author}</p>
                        <p className="text-secondary">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="case-studies" className="py-5 section-light">
            <div className="container">
              <div className="section-heading">
                <p className="text-uppercase text-secondary fw-semibold mb-2">
                  {caseStudies.eyebrow}
                </p>
                <h2 className="h1 fw-bold">{caseStudies.title}</h2>
              </div>
              <div className="row g-4">
                {caseStudies.items.map((item, index) => (
                  <div className="col-md-4" key={item.title}>
                    <article
                      className="card h-100 bg-dark border-light-subtle reveal-on-scroll"
                      style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
                    >
                      <div className="card-body">
                        <h3 className="h5 mb-3">{item.title}</h3>
                        <p className="mb-2 text-white-50"><strong>Challenge:</strong> {item.challenge}</p>
                        <p className="mb-0 text-white-50"><strong>Impact:</strong> {item.impact}</p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            id="contact"
            className="py-5 border-top border-light section-light"
          >
            <div className="container text-center">
              <p className="text-uppercase text-secondary fw-semibold mb-2">
                {t.contact.eyebrow}
              </p>
              <h2 className="display-5 fw-bold mb-4">{t.contact.title}</h2>
              <p className="lead text-white-50 mb-4">
                {t.contact.descriptionBeforeMail}{" "}
                <a href="mailto:tidjean@proton.me">tidjean@proton.me</a>{" "}
                {t.contact.descriptionAfterMail}
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a
                  href="mailto:tidjean@proton.me"
                  className="btn btn-outline-light btn-lg"
                >
                  {t.contact.emailCta}
                </a>
                <a
                  href="https://calendly.com/tidjean/30min"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  {t.contact.callCta}
                </a>
              </div>

              <form className="contact-form mt-4 text-start mx-auto" onSubmit={onContactSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      id="name"
                      name="name"
                      className="form-control"
                      value={contactForm.name}
                      onChange={onContactChange}
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={120}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      value={contactForm.email}
                      onChange={onContactChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                  <div className="col-12 d-none" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={contactForm.company}
                      onChange={onContactChange}
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-control"
                      value={contactForm.message}
                      onChange={onContactChange}
                      required
                      minLength={15}
                      maxLength={4000}
                      rows={5}
                    />
                  </div>
                </div>

                <div className="d-flex align-items-center justify-content-between mt-3 gap-3 flex-wrap">
                  <small className="text-secondary">
                    Protected by anti-spam checks (honeypot, time-trap, and rate limiting).
                  </small>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={contactStatus === "sending"}
                  >
                    {contactStatus === "sending" ? "Sending..." : "Send message"}
                  </button>
                </div>

                {contactStatus === "success" && (
                  <p className="mt-3 text-success mb-0">Message sent successfully.</p>
                )}
                {contactStatus === "error" && (
                  <p className="mt-3 text-danger mb-0">{contactError || "Failed to send message."}</p>
                )}
              </form>
            </div>
          </section>

          <footer className="py-4 border-top border-light-subtle">
            <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-secondary">
              <span>
                {"\u00A9"} {new Date().getFullYear()} TiDeV {"\u00B7"} {t.footer.rights}
              </span>
              <div className="footer-links small d-flex gap-3 align-items-center">
                <span>{t.footer.builtWith}</span>
                <a href="/privacy.html">Privacy</a>
                <a href="/legal.html">Legal</a>
              </div>
            </div>
          </footer>
        </main>

        <button
          type="button"
          className={`back-to-top ${showBackToTop ? "is-visible" : ""}`}
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </div>
  );
};

export default App;
