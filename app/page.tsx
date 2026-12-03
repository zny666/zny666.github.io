"use client";

import { Fragment, useState } from "react";

type Lang = "en" | "zh";
type Localized = { en: string; zh: string };

const copy = {
  en: {
    contact: "Let's talk ↗", name: "Ningyue Zhang",
    hero: "M.S. student in Cybersecurity at Shanghai Jiao Tong University, focused on high-performance cryptographic implementations, hardware-software co-design, and side-channel protection.",
    heroAlt: "Exploring efficient cryptographic implementations across FPGA, RISC-V, and heterogeneous systems.",
    explore: "Explore my work", status: "OPEN TO RESEARCH COLLABORATION",
    research: "01 / RESEARCH FOCUS", researchLead: "From algorithms to architecture, building cryptographic computing that is efficient and secure in real systems.",
    publication: "02 / SELECTED PUBLICATIONS", forthcoming: "ICICS 2026 · CCF-C · PUBLISHED",
    signature: "ML-DSA speedup", encapsulation: "ML-KEM speedup", shakeThroughput: "PL SHAKE",
    paper1Summary: "A PS–PL–AIE co-design for ML-DSA and ML-KEM on AMD Versal AI Edge: PS orchestrates protocol control, AIE executes NTT/iNTT and polynomial arithmetic, and a dedicated PL Keccak engine provides SHAKE128/256. Non-blocking task tokens, DMA transfers, and dependency-aware scheduling overlap matrix expansion, transforms, pointwise products, hashing, and data movement. The 12-core AIE-ML kernels process ML-KEM NTT/iNTT in 0.244/0.241 μs per polynomial; the two-round-per-cycle PL Keccak core completes a permutation in 12 cycles and reaches 21.3 Gbps at 235 MHz. On the VD100 three-AIE-core system, measured end-to-end cycle speedups over Cortex-A72 NEON reach 3.78× for ML-DSA and 2.32× for ML-KEM, with estimated energy reductions of 26–48% and 20–22%, respectively.",
    manuscript: "JOURNAL OF CRYPTOLOGIC RESEARCH · MANUSCRIPT",
    unifiedTitle: "A Unified FPGA Matrix and Sampling Architecture for Unstructured LWE Key Encapsulation",
    unifiedAuthors: "N. Zhang et al. · FrodoKEM & Scloud+ · Core developer",
    unifiedSummary: "A unified complete-flow FPGA engine for FrodoKEM and Scloud+ across nine algorithm and public-matrix-expansion configurations. A shared 8×8 multiply–accumulate array and parameterized scheduling support left/right multiplication, variable matrix dimensions, and different access layouts; order-preserving CDT, centered-binomial, and fixed-weight ternary samplers share stream infrastructure with one Keccak core. Row caching, tagged partial-sum merging, secret reconstruction, and stage-aware interfaces overlap matrix generation, computation, hashing, and transfers. On Artix-7 XC7A200T, the AXI-enabled AES configuration uses 46,919 LUTs, 32,020 FFs, 50 BRAM36-equivalent blocks, and no DSPs at 75.50 MHz. Complete Frodo-SHAKE PL flows take 3.777–14.704 ms, while Scloud+-256 takes 15.642 ms.",
    configurations: "configurations", frodoLatency: "Frodo-SHAKE", dspCount: "DSPs",
    paper3Type: "DAC 2027 · UNDER REVIEW",
    paper3Title: "Xmpk: A Cross-Scheme RISC-V Extension for Multivariate Post-Quantum Signatures",
    paper3Authors: "N. Zhang et al. · Core developer",
    paper3Summary: "The first cross-scheme RISC-V extension for multivariate signatures. Its 37 operations combine packed GF(16), GF(256), and GF(127^ℓ) arithmetic, stateful row reuse, and autonomous QGEMM, MQEVAL, SOLVEQ, LINXFM, and EXTGEMM engines through CV-X-IF. Evaluated on 64-bit CVA6 across MAYO, MQOM, QR-UOV, SNOVA, and UOV, Xmpk reaches up to 180× matrix-kernel, 77.9× solve, and 10.93× API speedup. The Artix-7 coprocessor uses 13,392 LUTs, 8,021 FFs, four BRAM36 blocks, and eight DSPs at 80.93 MHz.",
    operations: "operations", matrixSpeedup: "matrix speedup", apiSpeedup: "API speedup",
    experience: "03 / EXPERIENCE", experienceLead: "Working at the intersection of cryptographic research and systems engineering.",
    projects: "05 / PROJECTS", projectsLead: "Research, open-source, systems, and interdisciplinary projects from my résumé.",
    openSource: "04 / OPEN SOURCE WORK", openSourceLead: "Community contributions alongside an independently created and maintained open-source project.",
    communityContributions: "COMMUNITY CONTRIBUTIONS", independentProject: "INDEPENDENT OPEN-SOURCE PROJECT",
    honors: "06 / HONORS & AWARDS", honorsLead: "Competition awards, open-source recognition, university honors, and scholarships.",
    connect: "LET'S CONNECT", footer: "Building secure,\nefficient systems.", resume: "Résumé available on request.", top: "Back to top ↑",
  },
  zh: {
    contact: "联系我 ↗", name: "张宁岳",
    hero: "上海交通大学网络空间安全硕士研究生，专注于密码算法高性能实现、软硬件协同加速与侧信道防护。",
    heroAlt: "探索 FPGA、RISC-V 与异构系统上的高效密码算法实现。",
    explore: "了解我的研究", status: "期待科研合作",
    research: "01 / 研究方向", researchLead: "从算法到架构，在真实系统中实现高效、安全的密码计算。",
    publication: "02 / 代表论文", forthcoming: "ICICS 2026 · CCF-C · 已发表",
    signature: "ML-DSA 加速", encapsulation: "ML-KEM 加速", shakeThroughput: "PL SHAKE",
    paper1Summary: "面向 AMD Versal AI Edge 上 ML-DSA 与 ML-KEM 的 PS–PL–AIE 三域协同设计：PS 负责协议控制与任务编排，AIE 执行 NTT/iNTT 和多项式算术，PL 专用 Keccak 核提供 SHAKE128/256。通过非阻塞任务令牌、DMA 传输和依赖感知调度，重叠矩阵展开、变换、点乘、杂凑与数据搬运。12 核 AIE-ML 的 ML-KEM NTT/iNTT 批量均摊耗时为 0.244/0.241 μs；PL Keccak 核每拍展开两轮，12 拍完成一次置换，在 235 MHz 下达到 21.3 Gbps。VD100 三 AIE 核系统相对 Cortex-A72 NEON 的端到端周期加速最高达到 ML-DSA 3.78×、ML-KEM 2.32×，估算能耗分别降低 26–48% 和 20–22%。",
    manuscript: "《密码学报》· 初稿",
    unifiedTitle: "面向非结构化 LWE 密钥封装的统一 FPGA 矩阵与采样架构",
    unifiedAuthors: "张宁岳 等 · FrodoKEM 与 Scloud+ · 核心开发者",
    unifiedSummary: "面向 FrodoKEM 与 Scloud+ 九种算法及公开矩阵扩展配置的统一完整流程 FPGA 引擎。共享 8×8 乘加阵列和参数化调度兼容左右乘、不同矩阵维度与访问布局；保序 CDT、中心二项和定重三元采样器与单 Keccak 核复用流基础设施。通过行缓存、带标签部分和归并、秘密重建和阶段感知接口，重叠矩阵生成、计算、杂凑与传输。在 Artix-7 XC7A200T 上，含 AXI 的 AES 配置使用 46,919 LUT、32,020 FF、50 个 BRAM36 等效块且不使用 DSP，频率为 75.50 MHz；Frodo-SHAKE 完整 PL 流程耗时为 3.777–14.704 ms，Scloud+-256 为 15.642 ms。",
    configurations: "种配置", frodoLatency: "Frodo-SHAKE", dspCount: "个 DSP",
    paper3Type: "DAC 2027 · 在投",
    paper3Title: "Xmpk：面向多变量后量子签名的跨方案 RISC-V 扩展",
    paper3Authors: "张宁岳 等 · 核心开发者",
    paper3Summary: "首个面向多变量签名跨方案联合加速的 RISC-V 扩展。37 条操作通过 CV-X-IF 统一组织 GF(16)、GF(256)、GF(127^ℓ) 打包运算、行状态复用，以及 QGEMM、MQEVAL、SOLVEQ、LINXFM、EXTGEMM 自主引擎。在 64 位 CVA6 上覆盖 MAYO、MQOM、QR-UOV、SNOVA、UOV，矩阵 Kernel、求解和 API 最高分别加速 180×、77.9×、10.93×。Artix-7 协处理器使用 13,392 LUT、8,021 FF、4 个 BRAM36 和 8 个 DSP，频率达到 80.93 MHz。",
    operations: "条操作", matrixSpeedup: "矩阵加速", apiSpeedup: "API 加速",
    experience: "03 / 实习经历", experienceLead: "密码学研究与系统工程之间的交叉实践。",
    projects: "05 / 项目经历", projectsLead: "简历中的科研、开源、系统与跨学科项目。",
    openSource: "04 / 开源工作", openSourceLead: "社区代码贡献，以及独立创建并持续维护的个人开源项目。",
    communityContributions: "社区贡献", independentProject: "个人开源项目",
    honors: "06 / 荣誉与奖项", honorsLead: "竞赛奖项、开源荣誉、校级荣誉与奖学金。",
    connect: "保持联系", footer: "构建安全、\n高效的系统。", resume: "简历可按需提供。", top: "回到顶部 ↑",
  },
};

const research: Array<{ title: Localized; text: Localized; tags: string }> = [
  { title: { en: "Post-Quantum Cryptography", zh: "后量子密码" }, text: { en: "Algorithm implementation, co-designed architectures, and performance optimization for lattice-based cryptography.", zh: "面向格密码的算法实现、协同架构与性能优化。" }, tags: "ML-DSA · KEM · NTT" },
  { title: { en: "Hardware Acceleration", zh: "硬件加速" }, text: { en: "Hardware-software co-design on FPGA and Versal AI Engine platforms.", zh: "基于 FPGA、Versal AI Engine 的软硬件协同设计。" }, tags: "FPGA · AIE · Verilog" },
  { title: { en: "RISC-V Optimization", zh: "RISC-V 优化" }, text: { en: "High-performance cryptographic primitives using vector extensions and instruction-level optimization.", zh: "利用向量扩展与底层指令实现高性能密码原语。" }, tags: "RVV · Assembly · OpenJDK" },
];

const experience: Array<{ period: string; org: Localized; role: Localized; note: Localized; tags: string[] }> = [
  { period: "2026.09 — PRESENT", org: { en: "ByteDance · Security & Risk", zh: "字节跳动 · 安全与风控" }, role: { en: "Confidential AI Computing R&D Intern", zh: "AI 机密计算研发实习生" }, note: { en: "Integrated reproducible builds into AICC and obfuscated-inference services; designed multi-node, multi-GPU RDMA encryption and optimized GPU cryptographic kernels.", zh: "为 AICC 与混淆推理服务集成可重复构建能力；参与多级多卡 RDMA 加密通信设计，并完成 GPU 加解密 Kernel 性能优化。" }, tags: ["AICC", "RDMA", "GPU Cryptography"] },
  { period: "2026.05 — 2026.09", org: { en: "Alibaba DAMO Academy", zh: "阿里巴巴 · 达摩院" }, role: { en: "Chip Systems Software Engineer Intern", zh: "芯片系统软件工程师实习生" }, note: { en: "Built a multi-agent performance optimization framework capable of running autonomously for 48+ hours; contributed RISC-V cryptographic optimizations to OpenJDK, improving SHA-3 by 1.3× and AES-GCM by 2×.", zh: "构建可持续运行 48+ 小时的多 Agent 性能优化框架；向 OpenJDK 贡献 RISC-V 密码学优化，SHA-3 提升 1.3×，AES-GCM 提升 2×。" }, tags: ["OpenJDK", "RISC-V", "AI Agent"] },
  { period: "2025.10 — 2026.01", org: { en: "Espressif Systems", zh: "乐鑫科技" }, role: { en: "Embedded Software Engineer Intern", zh: "嵌入式软件实习生" }, note: { en: "Contributed to router hardware flow-table design, driver development, and hardware-software integration for an in-house switch chip.", zh: "参与自研交换机芯片的路由器硬件流表设计、驱动开发与软硬件联调。" }, tags: ["Embedded", "Networking", "Driver"] },
  { period: "2025.04 — 2025.08", org: { en: "Huawei 2012 Laboratories", zh: "华为 · 2012 实验室" }, role: { en: "AI Engineer Intern", zh: "AI 工程师实习生" }, note: { en: "Designed FPGA acceleration modules for AES and SM4 in confidential-computing scenarios and explored heterogeneous acceleration for post-quantum cryptography.", zh: "面向机密计算设计 AES 与 SM4 FPGA 加速模块，并探索异构架构下的后量子密码加速方案。" }, tags: ["FPGA", "AES / SM4", "PQC"] },
  { period: "2023.06 — 2023.09", org: { en: "360 Digital Security Group", zh: "奇虎 360 数字安全集团" }, role: { en: "Security Researcher Intern", zh: "安全研究员实习生" }, note: { en: "Researched Bluetooth covert channels, protocol analysis, and fuzzing, reproducing attack scenarios against in-vehicle Bluetooth HFP.", zh: "研究蓝牙隐藏信道、协议分析与 Fuzzing，复现车载蓝牙 HFP 攻击场景。" }, tags: ["Bluetooth", "Fuzzing", "Security"] },
];

const projects: Array<{ period: string; title: Localized; role: Localized; text: Localized; tech: string }> = [
  { period: "2025.09 — 2026.05", title: { en: "Post-Quantum Cryptographic Algorithm Design and Optimization", zh: "后量子密码算法设计与优化实现" }, role: { en: "Team Member", zh: "项目成员" }, text: { en: "Participated in the process and parameter design of MLWR-based KEM and DSA schemes for China's post-quantum cryptography call; implemented the reference C code and AVX2 optimization on x86.", zh: "参与设计基于 MLWR 的 KEM 与 DSA 算法流程和参数，面向中国后量子密码征集完成 C 标准代码与 x86 AVX2 优化实现。" }, tech: "MLWR · KEM · DSA · AVX2" },
  { period: "2025.07 — 2025.09", title: { en: "RVV Acceleration for AES, SM4, and SCloud+", zh: "基于 RVV 加速 AES、SM4 与 SCloud+" }, role: { en: "Project Lead", zh: "项目负责人" }, text: { en: "Vectorized critical paths with RISC-V Vector: AES reached roughly 20× the pure-C implementation, and SCloud+ reached about 2× OpenSSL. The code was contributed to openHiTLS.", zh: "利用 RISC-V Vector 将关键路径重构为向量并行原语；AES 较纯 C 实现提升约 20 倍，SCloud+ 较 OpenSSL 提升约 2 倍，代码已贡献至 openHiTLS。" }, tech: "RVV · AES · SM4 · SCloud+" },
  { period: "2024.05 — 2026.05", title: { en: "KAE and RISC-V Acceleration for openHiTLS", zh: "openHiTLS 支持 KAE 硬件加速与 RISC-V 加速" }, role: { en: "Project Lead", zh: "项目负责人" }, text: { en: "Designed a provider interface for the Kunpeng 920 KAE engine and optimized AES, SM4, ECC, RSA, and SHA-3 on RISC-V, contributing more than 20,000 lines of code.", zh: "设计 provider 方案，将鲲鹏 920 KAE 引擎封装为标准接口，并完成 AES、SM4、ECC、RSA、SHA-3 的 RISC-V 优化，累计贡献代码超过 2 万行。" }, tech: "openHiTLS · KAE · RISC-V" },
  { period: "2024.06 — 2024.09", title: { en: "Reproducible Builds for Confidential-Computing Components", zh: "机密计算关键组件支持可重复构建" }, role: { en: "Project Lead", zh: "项目负责人" }, text: { en: "Used Docker to make binaries and images for CDH, Attestation Agent, and other OpenAnolis components reproducible; recorded build metadata with SBOM and contributed about 1,000 lines of code.", zh: "面向 OpenAnolis 社区，基于 Docker 实现 CDH、Attestation Agent 等组件的二进制与镜像可重复构建，并以 SBOM 记录构建信息，贡献代码约 1000 行。" }, tech: "OpenAnolis · Docker · SBOM" },
  { period: "2023.04 — 2024.04", title: { en: "High-Performance Implementation of Next-Generation Cryptography on RISC-V", zh: "新一代密码算法的 RISC-V 高性能实现" }, role: { en: "Project Lead", zh: "项目负责人" }, text: { en: "Optimized ML-DSA and SHA-3 at assembly level using instruction interleaving and vector instructions, improving performance by more than 5× and winning national First Prize.", zh: "利用指令交叉与矢量指令对 ML-DSA 和 SHA-3 进行汇编级优化，运行效率提升 5 倍以上，并获全国密码技术竞赛一等奖。" }, tech: "RISC-V · ML-DSA · SHA-3" },
  { period: "2022.03 — 2022.08", title: { en: "Remote Wireless Side-Channel Analysis for Bluetooth Devices", zh: "针对蓝牙设备的远程无线侧信道分析系统" }, role: { en: "Core Contributor", zh: "核心成员" }, text: { en: "Recovered AES keys byte by byte from electromagnetic side-channel leakage and improved real-world stability with frequency-specific relay amplification; awarded national First Prize.", zh: "利用设备电磁辐射等侧信道泄露逐字节恢复 AES 密钥，并通过特定频段中继放大提升真实环境稳定性，获全国大学生信息安全竞赛一等奖。" }, tech: "Side Channel · Bluetooth · AES" },
];

const contributions: Array<{ community: string; metric?: string; label?: Localized; text: Localized; url?: string; facts?: Array<{ metric: string; label: Localized }> }> = [
  { community: "openHiTLS", metric: "20,000+", label: { en: "lines changed", zh: "累计修改行数" }, text: { en: "Submitted patches spanning KAE hardware acceleration, RISC-V Vector optimizations, framework fixes, and module testing.", zh: "提交内容涵盖 KAE 硬件加速、RISC-V Vector 优化、框架修复与模块测试。" } },
  { community: "OpenJDK", metric: "2,700+", label: { en: "lines contributed", zh: "提交代码行数" }, text: { en: "Contributed RISC-V cryptographic optimizations across different VLEN configurations, including SHA-3 and AES-GCM.", zh: "面向不同 VLEN 配置贡献 RISC-V 密码学优化，包括 SHA-3 与 AES-GCM 实现。" } },
  { community: "OpenAnolis", metric: "~1,000", label: { en: "lines contributed", zh: "贡献代码行数" }, text: { en: "Contributed reproducible-build support for confidential-computing components and associated build metadata.", zh: "贡献机密计算组件的可重复构建支持与相关构建元数据。" } },
  { community: "NGCC-PQForge", text: { en: "Created and maintains an end-to-end framework that turns NGCC submissions into a traceable, buildable, testable, and benchmarkable post-quantum library. The work standardizes source provenance and candidate/parameter metadata; provides unified C APIs, KAT and functional validation, selective-build tooling, architecture-backend organization, benchmark publication, and OpenSSL 3 Provider integration.", zh: "创建并持续维护端到端开源框架，将 NGCC 投稿算法整理为可追溯、可构建、可测试、可评测的后量子密码库。主要贡献包括规范源码来源与候选/参数元数据，设计统一 C 接口、KAT 与功能验证体系、按需构建工具、架构后端组织和性能结果发布流程，并完成 OpenSSL 3 Provider 集成。" }, url: "https://github.com/zny666/NGCC-PQForge", facts: [
    { metric: "119", label: { en: "NGCC candidates", zh: "个 NGCC 候选" } },
    { metric: "589", label: { en: "build modules", zh: "个构建模块" } },
    { metric: "15,472", label: { en: "benchmark samples", zh: "个基准样本" } },
  ] },
];

const honors: Array<{ year: string; title: Localized }> = [
  { year: "2025", title: { en: "openHiTLS Outstanding Contributor (also awarded in 2024)", zh: "openHiTLS 密码开源社区优秀贡献者（2024、2025）" } },
  { year: "2025", title: { en: "National Second Prize, Open-Source Security Reward Program", zh: "开源安全奖励计划全国二等奖" } },
  { year: "2024", title: { en: "Outstanding Graduate, Shanghai Jiao Tong University", zh: "上海交通大学优秀毕业生" } },
  { year: "2023", title: { en: "National First Prize, 8th Cryptography Technology Competition", zh: "第八届全国密码技术竞赛全国一等奖" } },
  { year: "2023", title: { en: "SJTU Class-B Scholarship", zh: "上海交通大学校级 B 等奖学金" } },
  { year: "2022", title: { en: "National First Prize, College Student Information Security Competition", zh: "全国大学生信息安全竞赛作品赛全国一等奖" } },
  { year: "2022", title: { en: "MCM Meritorious Winner", zh: "美国大学生数学建模竞赛 MCM Meritorious Winner" } },
  { year: "2022", title: { en: "Shao Qiu Scholarship", zh: "绍裘奖学金" } },
  { year: "2021–22", title: { en: "Shanghai First and Second Prizes, National College Mathematical Modeling Competition", zh: "全国大学生数学建模竞赛上海市一等奖、二等奖" } },
  { year: "2021", title: { en: "Shanghai Second Prize, National College Student Mathematics Competition", zh: "全国大学生数学竞赛上海市二等奖" } },
  { year: "2021–22", title: { en: "SJTU Class-C Scholarships", zh: "上海交通大学校级 C 等奖学金" } },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];
  const setLanguage = (next: Lang) => { setLang(next); document.documentElement.lang = next === "en" ? "en" : "zh-CN"; };

  return (
    <main id="top">
      <nav className="nav shell" aria-label={lang === "en" ? "Primary navigation" : "主导航"}>
        <a className="brand" href="#top" aria-label={lang === "en" ? "Ningyue Zhang home" : "张宁岳首页"}>ZNY<span>.</span></a>
        <div className="navLinks"><a href="#research">Research</a><a href="#publication">Publication</a><a href="#experience">Experience</a><a href="#open-source">Open Source</a><a href="#projects">Projects</a></div>
        <div className="navRight"><div className="langToggle" role="group" aria-label="Language"><button className={lang === "en" ? "active" : ""} onClick={() => setLanguage("en")} aria-pressed={lang === "en"}>EN</button><i /><button className={lang === "zh" ? "active" : ""} onClick={() => setLanguage("zh")} aria-pressed={lang === "zh"}>中文</button></div><a className="navContact" href="mailto:zny666@sjtu.edu.cn">{t.contact}</a></div>
      </nav>

      <section className="hero shell"><div className="heroCopy"><p className="eyebrow">SHANGHAI JIAO TONG UNIVERSITY · LoCCS</p><h1>{t.name}<span>Cryptography × Systems</span></h1><p className="lede">{t.hero}</p><p className="lede en">{t.heroAlt}</p><div className="actions"><a className="button primary" href="#research">{t.explore}</a><a className="button secondary" href="https://github.com/zny666" target="_blank" rel="noreferrer">GitHub ↗</a></div></div><div className="portraitFrame"><div className="orbit orbitOne" /><div className="orbit orbitTwo" /><div className="portraitGlow" /><img src="/avatar-20260902.jpg" alt={t.name} /><div className="status"><i /> {t.status}</div></div></section>

      <section className="focus shell section" id="research"><div className="sectionTop"><div className="sectionLabel">{t.research}</div><p>{t.researchLead}</p></div><div className="focusGrid">{research.map((item, index) => <article key={item.tags}><b>0{index + 1}</b><h2>{item.title[lang]}</h2><p>{item.text[lang]}</p><span>{item.tags}</span></article>)}</div></section>

      <section className="publication shell section" id="publication"><div className="sectionTop"><div className="sectionLabel">{t.publication}</div></div><div className="publicationList"><article className="pubEntry"><time className="pubYear">2026</time><div className="pubContent"><p className="pubType">{t.forthcoming}</p><h2>A Holistic PS–PL–AIE Co-Design Methodology for Post-Quantum Cryptography on Versal AI Platforms</h2><p className="authors"><strong>N. Zhang</strong> et al. · The 28th International Conference on Information and Communications Security · Fukui, Japan</p><p className="pubSummary">{t.paper1Summary}</p><div className="pubStats"><span><b>3.78×</b> {t.signature}</span><span><b>2.32×</b> {t.encapsulation}</span><span><b>21.3 Gbps</b> {t.shakeThroughput}</span></div></div></article><article className="pubEntry"><time className="pubYear">2026</time><div className="pubContent"><p className="pubType">{t.manuscript}</p><h2>{t.unifiedTitle}</h2><p className="authors">{t.unifiedAuthors}</p><p className="pubSummary">{t.unifiedSummary}</p><div className="pubStats"><span><b>9</b> {t.configurations}</span><span><b>3.777–14.704 ms</b> {t.frodoLatency}</span><span><b>0</b> {t.dspCount}</span></div></div></article><article className="pubEntry"><time className="pubYear">2026</time><div className="pubContent"><p className="pubType">{t.paper3Type}</p><h2>{t.paper3Title}</h2><p className="authors">{t.paper3Authors}</p><p className="pubSummary">{t.paper3Summary}</p><div className="pubStats"><span><b>37</b> {t.operations}</span><span><b>180×</b> {t.matrixSpeedup}</span><span><b>10.93×</b> {t.apiSpeedup}</span></div></div></article></div></section>

      <section className="experience shell section" id="experience"><div className="sectionTop"><div className="sectionLabel">{t.experience}</div><p>{t.experienceLead}</p></div><div className="timeline">{experience.map(item => <article key={item.period + item.org.en}><time>{item.period}</time><div><h3>{item.org[lang]}</h3><h4>{item.role[lang]}</h4><p>{item.note[lang]}</p><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div></section>

      <section className="contributions shell section" id="open-source"><div className="sectionTop"><div className="sectionLabel">{t.openSource}</div><p>{t.openSourceLead}</p></div><p className="contributionGroupLabel">{t.communityContributions}</p><div className="contributionGrid">{contributions.map(item => item.facts ? <Fragment key={item.community}><p className="personalProjectLabel">{t.independentProject}</p><article className="featuredContribution"><h3><a href={item.url} target="_blank" rel="noreferrer">{item.community} ↗</a></h3><div className="contributionFacts">{item.facts.map(fact => <p className="contributionFact" key={fact.metric}><strong>{fact.metric}</strong><span>{fact.label[lang]}</span></p>)}</div><p className="contributionText">{item.text[lang]}</p></article></Fragment> : <article key={item.community}><h3>{item.community}</h3><p className="contributionMetric"><strong>{item.metric}</strong><span>{item.label?.[lang]}</span></p><p className="contributionText">{item.text[lang]}</p></article>)}</div></section>

      <section className="projects shell section" id="projects"><div className="sectionTop"><div className="sectionLabel">{t.projects}</div><p>{t.projectsLead}</p></div><div className="projectList">{projects.map(project => <article key={project.period + project.title.en}><time>{project.period}</time><div><div className="projectHeading"><h3>{project.title[lang]}</h3><span>{project.role[lang]}</span></div><p>{project.text[lang]}</p><p className="projectMeta">{project.tech}</p></div></article>)}</div></section>

      <section className="awards shell section"><div className="sectionTop"><div className="sectionLabel">{t.honors}</div><p>{t.honorsLead}</p></div><div className="awardList">{honors.map(item => <p key={item.year + item.title.en}><b>{item.year}</b><span>{item.title[lang]}</span></p>)}</div><p className="skillsLine"><b>Skills</b><span>C / C++ · Python · Verilog · RISC-V Assembly · Vivado · FPGA · Embedded Systems · CET-6 570</span></p></section>

      <footer><div className="shell footerGrid"><div><p className="eyebrow">{t.connect}</p><h2>{t.footer.split("\n").map((line, i) => <span key={line}>{line}{i === 0 && <br />}</span>)}</h2></div><div className="footerLinks"><a href="mailto:zny666@sjtu.edu.cn">zny666@sjtu.edu.cn ↗</a><a href="https://github.com/zny666" target="_blank" rel="noreferrer">github.com/zny666 ↗</a><p>{t.resume}</p></div></div><div className="shell copyright"><span>© 2026 Ningyue Zhang</span><a href="#top">{t.top}</a></div></footer>
    </main>
  );
}
