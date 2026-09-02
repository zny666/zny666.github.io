import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "张宁岳 · Cryptography & Systems",
  description: "上海交通大学网络空间安全硕士研究生，研究密码算法高性能实现、软硬件协同加速与侧信道防护。",
};

const experience = [
  { period: "2026.05 — 2026.09", org: "阿里巴巴 · 达摩院", role: "芯片系统软件工程师实习生", note: "构建可持续运行 48+ 小时的多 Agent 性能优化框架；向 OpenJDK 贡献 RISC-V 密码学优化，SHA-3 提升 1.3×，AES-GCM 提升 2×。", tags: ["OpenJDK", "RISC-V", "AI Agent"] },
  { period: "2025.10 — 2026.01", org: "乐鑫科技", role: "嵌入式软件实习生", note: "参与自研交换机芯片的路由器硬件流表设计、驱动开发与软硬件联调。", tags: ["Embedded", "Networking", "Driver"] },
  { period: "2025.04 — 2025.08", org: "华为 · 2012 实验室", role: "AI 工程师实习生", note: "面向机密计算设计 AES 与 SM4 FPGA 加速模块，并探索异构架构下的后量子密码加速方案。", tags: ["FPGA", "AES / SM4", "PQC"] },
  { period: "2023.06 — 2023.09", org: "奇虎 360 数字安全集团", role: "安全研究员实习生", note: "研究蓝牙隐藏信道、协议分析与 Fuzzing，复现车载蓝牙 HFP 攻击场景。", tags: ["Bluetooth", "Fuzzing", "Security"] },
];

const projects = [
  { n: "01", title: "Versal AI 上的后量子密码加速", subtitle: "PS–PL–AIE Co-design", metric: "2.87×", metricNote: "签名性能提升", text: "将 NTT 卸载至 AI Engine 阵列、SHA-3 映射至 PL，并通过任务级流水线重叠传输与计算。", accent: "lime" },
  { n: "02", title: "新一代密码算法的 RISC-V 实现", subtitle: "ML-DSA · SHA-3 · RVV", metric: "5×+", metricNote: "运行效率提升", text: "利用指令交叉与向量扩展进行汇编级优化，获第八届全国密码技术竞赛全国一等奖。", accent: "dark" },
  { n: "03", title: "openHiTLS × KAE 硬件加速", subtitle: "Open source contribution", metric: "8.3K+", metricNote: "贡献代码行数", text: "将鲲鹏 920 KAE 引擎封装为标准 provider 接口，完成框架修复、适配与模块测试。", accent: "paper" },
  { n: "04", title: "统一 FPGA 格密码加速框架", subtitle: "FrodoKEM · SCloud+", metric: "10×", metricNote: "相较软件实现", text: "提取无结构格密码共性算子，通过可配置微架构、任务级流水线和随机化计算实现加速与侧信道防护。", accent: "paper" },
];

export default function Home() {
  return (
    <main id="top">
      <nav className="nav shell" aria-label="主导航">
        <a className="brand" href="#top" aria-label="张宁岳首页">ZNY<span>.</span></a>
        <div className="navLinks"><a href="#research">Research</a><a href="#publication">Publication</a><a href="#experience">Experience</a><a href="#projects">Projects</a></div>
        <a className="navContact" href="mailto:zny666@sjtu.edu.cn">Let&apos;s talk ↗</a>
      </nav>

      <section className="hero shell">
        <div className="heroCopy">
          <p className="eyebrow">SHANGHAI JIAO TONG UNIVERSITY · LoCCS</p>
          <h1>张宁岳<span>Cryptography × Systems</span></h1>
          <p className="lede">上海交通大学网络空间安全硕士研究生，专注于密码算法高性能实现、软硬件协同加速与侧信道防护。</p>
          <p className="lede en">M.S. student in Cybersecurity, exploring efficient cryptographic implementations across FPGA, RISC-V and heterogeneous systems.</p>
          <div className="actions"><a className="button primary" href="#research">Explore my work</a><a className="button secondary" href="https://github.com/zny666" target="_blank" rel="noreferrer">GitHub ↗</a></div>
        </div>
        <div className="portraitFrame">
          <div className="orbit orbitOne" /><div className="orbit orbitTwo" /><div className="portraitGlow" />
          <img src="https://avatars.githubusercontent.com/u/99972044?v=4" alt="张宁岳" />
          <div className="status"><i /> OPEN TO RESEARCH COLLABORATION</div>
        </div>
      </section>

      <section className="focus shell section" id="research">
        <div className="sectionTop"><div className="sectionLabel">01 / RESEARCH FOCUS</div><p>从算法到架构，在真实系统中实现高效、安全的密码计算。</p></div>
        <div className="focusGrid">
          <article><b>01</b><h2>Post-Quantum<br />Cryptography</h2><p>面向格密码的算法实现、协同架构与性能优化。</p><span>ML-DSA · KEM · NTT</span></article>
          <article><b>02</b><h2>Hardware<br />Acceleration</h2><p>基于 FPGA、Versal AI Engine 的软硬件协同设计。</p><span>FPGA · AIE · Verilog</span></article>
          <article><b>03</b><h2>RISC-V<br />Optimization</h2><p>利用向量扩展与底层指令实现高性能密码原语。</p><span>RVV · Assembly · OpenJDK</span></article>
        </div>
      </section>

      <section className="publication section" id="publication"><div className="shell publicationGrid">
        <div><div className="sectionLabel invert">02 / SELECTED PUBLICATION</div><div className="pubYear">2026</div></div>
        <article><p className="pubType">ICICS 2026 · CCF-C · FORTHCOMING</p><h2>A Holistic PS–PL–AIE Co-Design Methodology for Post-Quantum Cryptography on Versal AI Platforms</h2><p className="authors"><strong>N. Zhang</strong> et al. · The 28th International Conference on Information and Communications Security · Fukui, Japan</p><div className="pubStats"><span><b>2.87×</b> Signature</span><span><b>2.27×</b> Encapsulation</span><span><b>4</b> AIE cores</span></div></article>
      </div></section>

      <section className="experience shell section" id="experience">
        <div className="sectionTop"><div className="sectionLabel">03 / EXPERIENCE</div><p>密码学研究与系统工程之间的交叉实践。</p></div>
        <div className="timeline">{experience.map((item) => <article key={item.org}><time>{item.period}</time><div><h3>{item.org}</h3><h4>{item.role}</h4><p>{item.note}</p><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>

      <section className="projects section" id="projects">
        <div className="shell sectionTop"><div className="sectionLabel">04 / SELECTED PROJECTS</div><p>代表性研究、开源与工程项目。</p></div>
        <div className="shell projectGrid">{projects.map(project => <article className={project.accent} key={project.n}><div className="projectNum">{project.n}</div><div className="projectBody"><p className="projectSubtitle">{project.subtitle}</p><h3>{project.title}</h3><p>{project.text}</p></div><div className="metric"><b>{project.metric}</b><span>{project.metricNote}</span></div></article>)}</div>
      </section>

      <section className="awards shell section">
        <div className="sectionTop"><div className="sectionLabel">05 / HONORS & SKILLS</div><p>竞赛、开源贡献与技术能力。</p></div>
        <div className="awardGrid"><div className="awardList"><p><b>2025</b><span>openHiTLS 密码开源社区优秀贡献者</span></p><p><b>2023</b><span>第八届全国密码技术竞赛全国一等奖</span></p><p><b>2022</b><span>全国大学生信息安全竞赛作品赛全国一等奖</span></p><p><b>2022</b><span>MCM Meritorious Winner</span></p><p><b>2024</b><span>上海交通大学优秀毕业生</span></p></div><div className="skillCloud">{["C / C++", "Python", "Verilog", "RISC-V ASM", "Vivado", "FPGA", "OpenJDK", "AVX2", "Embedded Systems", "Side-channel Security"].map(skill => <span key={skill}>{skill}</span>)}</div></div>
      </section>

      <footer><div className="shell footerGrid"><div><p className="eyebrow">LET&apos;S CONNECT</p><h2>Building secure,<br />efficient systems.</h2></div><div className="footerLinks"><a href="mailto:zny666@sjtu.edu.cn">zny666@sjtu.edu.cn ↗</a><a href="https://github.com/zny666" target="_blank" rel="noreferrer">github.com/zny666 ↗</a><p>Résumé available on request.</p></div></div><div className="shell copyright"><span>© 2026 Ningyue Zhang</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
