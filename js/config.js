/* =========================================================
   ESTE É O FICHEIRO QUE VAIS EDITAR NO DIA A DIA
   ========================================================= */

// Contactos: deixa "" para esconder.
const CONTACTS = {
  github: "https://github.com/SantiagoM-tech",
  email: "",     // exemplo de formato: "nome@dominio.pt"
  linkedin: ""   // endereço completo do teu perfil, a começar por https://
};

// Competências. project: true = bolinha preenchida.
const SKILLS = [
  {
    name: { pt: "Hardware e manutenção", en: "Hardware and maintenance" },
    text: { pt: "Componentes, montagem, diagnóstico e manutenção de equipamentos.",
            en: "Components, assembly, diagnostics and equipment maintenance." },
    tools: [], project: false
  },
  {
    name: { pt: "Sistemas operativos", en: "Operating systems" },
    text: { pt: "Instalação, configuração e utilização de sistemas.",
            en: "Installing, configuring and using systems." },
    tools: ["Linux Mint"], project: true
  },
  {
    name: { pt: "Redes informáticas", en: "Computer networks" },
    text: { pt: "Ligação, configuração e resolução de problemas em redes.",
            en: "Connecting, configuring and troubleshooting networks." },
    tools: [], project: false
  },
  {
    name: { pt: "Programação", en: "Programming" },
    text: { pt: "Lógica de programação, algoritmos e pequenos programas.",
            en: "Programming logic, algorithms and small programs." },
    tools: ["Portugol", "Python"], project: true
  },
  {
    name: { pt: "Virtualização", en: "Virtualisation" },
    text: { pt: "Máquinas virtuais para testar sistemas em segurança.",
            en: "Virtual machines for testing systems safely." },
    tools: ["VirtualBox"], project: true
  },
  {
    name: { pt: "Cibersegurança", en: "Cybersecurity" },
    text: { pt: "Boas práticas de proteção de sistemas e dados.",
            en: "Good practices for protecting systems and data." },
    tools: [], project: false
  }
];

// Projetos. repo: "" mostra "Repositório em breve".
// status: "preparing", "progress" ou "done" (textos em i18n.js).
const PROJECTS = [
  {
    name: { pt: "Projetos em Portugol", en: "Portugol projects" },
    text: { pt: "Exercícios e programas em Portugol para treinar lógica e construir algoritmos.",
            en: "Exercises and programs in Portugol, a Portuguese-language pseudocode, to practise logic and algorithm design." },
    tech: ["Portugol"],
    image: "assets/projects/portugol.svg",
    repo: "",
    status: "preparing"
  },
  {
    name: { pt: "Linux Mint em VirtualBox", en: "Linux Mint on VirtualBox" },
    text: { pt: "Configuração e utilização do Linux Mint numa máquina virtual.",
            en: "Setting up and using Linux Mint inside a virtual machine." },
    tech: ["Linux Mint", "VirtualBox"],
    image: "assets/projects/linux.svg",
    repo: "",
    status: "preparing"
  },
  {
    name: { pt: "Eletrónica e simulação", en: "Electronics and simulation" },
    text: { pt: "Projetos de eletrónica com simulação de circuitos no Qucs-S.",
            en: "Electronics projects using circuit simulation in Qucs-S." },
    tech: ["Qucs-S"],
    image: "assets/projects/qucs.svg",
    repo: "",
    status: "preparing"
  },
  {
    name: { pt: "Controlo de drones com Python", en: "Drone control with Python" },
    text: { pt: "Experiências de controlo de drones através de código Python.",
            en: "Experiments in controlling drones with Python code." },
    tech: ["Python"],
    image: "assets/projects/drone.svg",
    repo: "",
    status: "preparing"
  }
];
