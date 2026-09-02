"use client";

import { useState } from "react";

type Lang = "en" | "zh";
type Localized = { en: string; zh: string };

const copy = {
  en: {
    contact: "Let's talk ↗", name: "Ningyue Zhang",
    hero: "M.S. student in Cybersecurity at Shanghai Jiao Tong University, focused on high-performance cryptographic implementations, hardware-software co-design, and side-channel protection.",
    heroAlt: "Exploring efficient cryptographic implementations across FPGA, RISC-V, and heterogeneous systems.",
    explore: "Explore my work", status: "OPEN TO RESEARCH COLLABORATION",
    researchLead: "From algorithms to architecture, building cryptographic computing that is efficient and secure in real systems.",
    publication: "02 / SELECTED PUBLICATION", forthcoming: "ICICS 2026 · CCF-C · FORTHCOMING",
    signature: "Signature", encapsulation: "Encapsulation", cores: "AIE cores",
    experience: "03 / EXPERIENCE", experienceLead: "Working at the intersection of cryptographic research and systems engineering.",
    projects: "04 / SELECTED PROJECTS", projectsLead: "Representative research, open-source, and engineering work.",
    honors: "05 / HONORS & SKILLS", honorsLead: "Competitions, open-source contributions, and technical capabilities.",
    connect: "LET'S CONNECT", footer: "Building secure,\nefficient systems.", resume: "Résumé available on request.", top: "Back to top ↑",
  },
  zh: {
    contact: "联系我 ↗", name: "张宁岳",
    hero: "上海交通大学网络空间安全硕士研究生，专注于密码算法高性能实现、软硬件协同加速与侧信道防护。",
    heroAlt: "探索 FPGA、RISC-V 与异构系统上的高效密码算法实现。",
    explore: "了解我的研究", status: "期待科研合作",
    researchLead: "从算法到架构，在真实系统中实现高效、安全的密码计算。",
    publication: "02 / 代表论文", forthcoming: "ICICS 2026 · CCF-C · 即将发表",
    signature: "签名性能", encapsulation: "封装性能", cores: "AIE 核心",
    experience: "03 / 实习经历", experienceLead: "密码学研究与系统工程之间的交叉实践。",
    projects: "04 / 代表项目", projectsLead: "代表性研究、开源与工程项目。",
    honors: "05 / 荣誉与技能", honorsLead: "竞赛、开源贡献与技术能力。",
    connect: "保持联系", footer: "构建安全、\n高效的系统。", resume: "简历可按需提供。", top: "回到顶部 ↑",
  },
};

const research: Array<{ title: Localized; text: Localized; tags: string }> = [
  { title: { en: "Post-Quantum Cryptography", zh: "后量子密码" }, text: { en: "Algorithm implementation, co-designed architectures, and performance optimization for lattice-based cryptography.", zh: "面向格密码的算法实现、协同架构与性能优化。" }, tags: "ML-DSA · KEM · NTT" },
  { title: { en: "Hardware Acceleration", zh: "硬件加速" }, text: { en: "Hardware-software co-design on FPGA and Versal AI Engine platforms.", zh: "基于 FPGA、Versal AI Engine 的软硬件协同设计。" }, tags: "FPGA · AIE · Verilog" },
  { title: { en: "RISC-V Optimization", zh: "RISC-V 优化" }, text: { en: "High-performance cryptographic primitives using vector extensions and instruction-level optimization.", zh: "利用向量扩展与底层指令实现高性能密码原语。" }, tags: "RVV · Assembly · OpenJDK" },
];

const experience: Array<{ period: string; org: Localized; role: Localized; note: Localized; tags: string[] }> = [
  { period: "2026.05 — 2026.09", org: { en: "Alibaba DAMO Academy", zh: "阿里巴巴 · 达摩院" }, role: { en: "Chip Systems Software Engineer Intern", zh: "芯片系统软件工程师实习生" }, note: { en: "Built a multi-agent performance optimization framework capable of running autonomously for 48+ hours; contributed RISC-V cryptographic optimizations to OpenJDK, improving SHA-3 by 1.3× and AES-GCM by 2×.", zh: "构建可持续运行 48+ 小时的多 Agent 性能优化框架；向 OpenJDK 贡献 RISC-V 密码学优化，SHA-3 提升 1.3×，AES-GCM 提升 2×。" }, tags: ["OpenJDK", "RISC-V", "AI Agent"] },
  { period: "2025.10 — 2026.01", org: { en: "Espressif Systems", zh: "乐鑫科技" }, role: { en: "Embedded Software Engineer Intern", zh: "嵌入式软件实习生" }, note: { en: "Contributed to router hardware flow-table design, driver development, and hardware-software integration for an in-house switch chip.", zh: "参与自研交换机芯片的路由器硬件流表设计、驱动开发与软硬件联调。" }, tags: ["Embedded", "Networking", "Driver"] },
  { period: "2025.04 — 2025.08", org: { en: "Huawei 2012 Laboratories", zh: "华为 · 2012 实验室" }, role: { en: "AI Engineer Intern", zh: "AI 工程师实习生" }, note: { en: "Designed FPGA acceleration modules for AES and SM4 in confidential-computing scenarios and explored heterogeneous acceleration for post-quantum cryptography.", zh: "面向机密计算设计 AES 与 SM4 FPGA 加速模块，并探索异构架构下的后量子密码加速方案。" }, tags: ["FPGA", "AES / SM4", "PQC"] },
  { period: "2023.06 — 2023.09", org: { en: "360 Digital Security Group", zh: "奇虎 360 数字安全集团" }, role: { en: "Security Researcher Intern", zh: "安全研究员实习生" }, note: { en: "Researched Bluetooth covert channels, protocol analysis, and fuzzing, reproducing attack scenarios against in-vehicle Bluetooth HFP.", zh: "研究蓝牙隐藏信道、协议分析与 Fuzzing，复现车载蓝牙 HFP 攻击场景。" }, tags: ["Bluetooth", "Fuzzing", "Security"] },
];

const projects: Array<{ n: string; title: Localized; subtitle: string; metric: string; metricNote: Localized; text: Localized; accent: string }> = [
  { n: "01", title: { en: "Post-Quantum Cryptography on Versal AI", zh: "Versal AI 上的后量子密码加速" }, subtitle: "PS–PL–AIE Co-design", metric: "2.87×", metricNote: { en: "signature speedup", zh: "签名性能提升" }, text: { en: "Offloaded NTT to AI Engine arrays and mapped SHA-3 to programmable logic, overlapping data transfer and computation through task-level pipelining.", zh: "将 NTT 卸载至 AI Engine 阵列、SHA-3 映射至 PL，并通过任务级流水线重叠传输与计算。" }, accent: "lime" },
  { n: "02", title: { en: "High-Performance Cryptography on RISC-V", zh: "新一代密码算法的 RISC-V 实现" }, subtitle: "ML-DSA · SHA-3 · RVV", metric: "5×+", metricNote: { en: "performance gain", zh: "运行效率提升" }, text: { en: "Applied instruction interleaving and vector extensions for assembly-level optimization; awarded First Prize in the National Cryptography Technology Competition.", zh: "利用指令交叉与向量扩展进行汇编级优化，获第八届全国密码技术竞赛全国一等奖。" }, accent: "dark" },
  { n: "03", title: { en: "openHiTLS × KAE Acceleration", zh: "openHiTLS × KAE 硬件加速" }, subtitle: "Open source contribution", metric: "8.3K+", metricNote: { en: "lines contributed", zh: "贡献代码行数" }, text: { en: "Wrapped the Kunpeng 920 KAE engine behind a standard provider interface and completed framework fixes, adaptation, and module testing.", zh: "将鲲鹏 920 KAE 引擎封装为标准 provider 接口，完成框架修复、适配与模块测试。" }, accent: "paper" },
  { n: "04", title: { en: "Unified FPGA Framework for Lattice Crypto", zh: "统一 FPGA 格密码加速框架" }, subtitle: "FrodoKEM · SCloud+", metric: "10×", metricNote: { en: "vs. software", zh: "相较软件实现" }, text: { en: "Developed configurable operators and pipelined microarchitectures for unstructured lattice schemes, combining acceleration with randomized side-channel protection.", zh: "提取无结构格密码共性算子，通过可配置微架构、任务级流水线和随机化计算实现加速与侧信道防护。" }, accent: "paper" },
];

const honors: Array<{ year: string; title: Localized }> = [
  { year: "2025", title: { en: "openHiTLS Outstanding Open-Source Contributor", zh: "openHiTLS 密码开源社区优秀贡献者" } },
  { year: "2023", title: { en: "First Prize, National Cryptography Technology Competition", zh: "第八届全国密码技术竞赛全国一等奖" } },
  { year: "2022", title: { en: "First Prize, National College Student Information Security Competition", zh: "全国大学生信息安全竞赛作品赛全国一等奖" } },
  { year: "2022", title: { en: "MCM Meritorious Winner", zh: "MCM Meritorious Winner" } },
  { year: "2024", title: { en: "Outstanding Graduate, Shanghai Jiao Tong University", zh: "上海交通大学优秀毕业生" } },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];
  const setLanguage = (next: Lang) => { setLang(next); document.documentElement.lang = next === "en" ? "en" : "zh-CN"; };

  return (
    <main id="top">
      <nav className="nav shell" aria-label={lang === "en" ? "Primary navigation" : "主导航"}>
        <a className="brand" href="#top" aria-label={lang === "en" ? "Ningyue Zhang home" : "张宁岳首页"}>ZNY<span>.</span></a>
        <div className="navLinks"><a href="#research">Research</a><a href="#publication">Publication</a><a href="#experience">Experience</a><a href="#projects">Projects</a></div>
        <div className="navRight"><div className="langToggle" role="group" aria-label="Language"><button className={lang === "en" ? "active" : ""} onClick={() => setLanguage("en")} aria-pressed={lang === "en"}>EN</button><i /><button className={lang === "zh" ? "active" : ""} onClick={() => setLanguage("zh")} aria-pressed={lang === "zh"}>中文</button></div><a className="navContact" href="mailto:zny666@sjtu.edu.cn">{t.contact}</a></div>
      </nav>

      <section className="hero shell"><div className="heroCopy"><p className="eyebrow">SHANGHAI JIAO TONG UNIVERSITY · LoCCS</p><h1>{t.name}<span>Cryptography × Systems</span></h1><p className="lede">{t.hero}</p><p className="lede en">{t.heroAlt}</p><div className="actions"><a className="button primary" href="#research">{t.explore}</a><a className="button secondary" href="https://github.com/zny666" target="_blank" rel="noreferrer">GitHub ↗</a></div></div><div className="portraitFrame"><div className="orbit orbitOne" /><div className="orbit orbitTwo" /><div className="portraitGlow" /><img src="https://avatars.githubusercontent.com/u/99972044?v=4" alt={t.name} /><div className="status"><i /> {t.status}</div></div></section>

      <section className="focus shell section" id="research"><div className="sectionTop"><div className="sectionLabel">01 / RESEARCH FOCUS</div><p>{t.researchLead}</p></div><div className="focusGrid">{research.map((item, index) => <article key={item.tags}><b>0{index + 1}</b><h2>{item.title[lang]}</h2><p>{item.text[lang]}</p><span>{item.tags}</span></article>)}</div></section>

      <section className="publication shell section" id="publication"><div className="sectionTop"><div className="sectionLabel">{t.publication}</div></div><article className="pubEntry"><time className="pubYear">2026</time><div className="pubContent"><p className="pubType">{t.forthcoming}</p><h2>A Holistic PS–PL–AIE Co-Design Methodology for Post-Quantum Cryptography on Versal AI Platforms</h2><p className="authors"><strong>N. Zhang</strong> et al. · The 28th International Conference on Information and Communications Security · Fukui, Japan</p><div className="pubStats"><span><b>2.87×</b> {t.signature}</span><span><b>2.27×</b> {t.encapsulation}</span><span><b>4</b> {t.cores}</span></div></div></article></section>

      <section className="experience shell section" id="experience"><div className="sectionTop"><div className="sectionLabel">{t.experience}</div><p>{t.experienceLead}</p></div><div className="timeline">{experience.map(item => <article key={item.period + item.org.en}><time>{item.period}</time><div><h3>{item.org[lang]}</h3><h4>{item.role[lang]}</h4><p>{item.note[lang]}</p><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div></section>

      <section className="projects section" id="projects"><div className="shell sectionTop"><div className="sectionLabel">{t.projects}</div><p>{t.projectsLead}</p></div><div className="shell projectGrid">{projects.map(project => <article className={project.accent} key={project.n}><div className="projectNum">{project.n}</div><div className="projectBody"><p className="projectSubtitle">{project.subtitle}</p><h3>{project.title[lang]}</h3><p>{project.text[lang]}</p></div><div className="metric"><b>{project.metric}</b><span>{project.metricNote[lang]}</span></div></article>)}</div></section>

      <section className="awards shell section"><div className="sectionTop"><div className="sectionLabel">{t.honors}</div><p>{t.honorsLead}</p></div><div className="awardGrid"><div className="awardList">{honors.map(item => <p key={item.year + item.title.en}><b>{item.year}</b><span>{item.title[lang]}</span></p>)}</div><div className="skillCloud">{["C / C++", "Python", "Verilog", "RISC-V ASM", "Vivado", "FPGA", "OpenJDK", "AVX2", "Embedded Systems", "Side-channel Security"].map(skill => <span key={skill}>{skill}</span>)}</div></div></section>

      <footer><div className="shell footerGrid"><div><p className="eyebrow">{t.connect}</p><h2>{t.footer.split("\n").map((line, i) => <span key={line}>{line}{i === 0 && <br />}</span>)}</h2></div><div className="footerLinks"><a href="mailto:zny666@sjtu.edu.cn">zny666@sjtu.edu.cn ↗</a><a href="https://github.com/zny666" target="_blank" rel="noreferrer">github.com/zny666 ↗</a><p>{t.resume}</p></div></div><div className="shell copyright"><span>© 2026 Ningyue Zhang</span><a href="#top">{t.top}</a></div></footer>
    </main>
  );
}
