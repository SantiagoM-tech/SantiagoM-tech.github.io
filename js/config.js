/* =========================================================
   ESTE É O FICHEIRO QUE VAIS EDITAR NO DIA A DIA
   ========================================================= */

// Contactos: deixa "" para esconder.
const CONTACTS = {
  github: "https://github.com/SantiagoM-tech",
  email: "",     // exemplo de formato: "nome@dominio.pt"
  linkedin: ""   // endereço completo do teu perfil, a começar por https://
};

// Competências técnicas.
// featured: true = cartão em destaque; false = lista "Conhecimentos complementares".
const SKILLS = [
  {
    name: { pt: "Hardware e componentes", en: "Hardware and components" },
    text: { pt: "Conhecer os componentes de um computador, a sua função e compatibilidade.",
            en: "Knowing the parts of a computer, what they do and how they fit together." },
    tools: [], featured: true
  },
  {
    name: { pt: "Instalação e manutenção de equipamentos", en: "Equipment installation and maintenance" },
    text: { pt: "Instalar, configurar e manter equipamentos informáticos em bom funcionamento.",
            en: "Installing, configuring and keeping IT equipment in good working order." },
    tools: [], featured: true
  },
  {
    name: { pt: "Diagnóstico e resolução de problemas", en: "Troubleshooting" },
    text: { pt: "Identificar a causa de uma avaria ou erro e testar soluções passo a passo.",
            en: "Finding the cause of a fault or error and testing solutions step by step." },
    tools: [], featured: true
  },
  {
    name: { pt: "Sistemas operativos", en: "Operating systems" },
    text: { pt: "Instalar e configurar sistemas operativos.",
            en: "Installing and configuring operating systems." },
    tools: [], featured: true
  },
  {
    name: { pt: "Comunicação de dados", en: "Data communications" },
    text: { pt: "Como a informação circula entre equipamentos: redes, ligações e protocolos.",
            en: "How information moves between devices: networks, connections and protocols." },
    tools: [], featured: true
  },
  {
    name: { pt: "Máquinas virtuais", en: "Virtual machines" },
    text: { pt: "Experiência prática com o VirtualBox, onde instalei e experimentei vários sistemas operativos.",
            en: "Hands-on experience with VirtualBox, where I installed and explored several operating systems." },
    tools: ["VirtualBox", "Linux Mint", "Ubuntu", "Kali Linux", "Windows XP"], featured: false
  },
  {
    name: { pt: "Programação", en: "Programming" },
    text: { pt: "Lógica de programação, algoritmos e pequenos programas.",
            en: "Programming logic, algorithms and small programs." },
    tools: ["Portugol", "Python"], featured: false
  },
  {
    name: { pt: "Cibersegurança", en: "Cybersecurity" },
    text: { pt: "Área de interesse: proteção de sistemas e dados.",
            en: "An area of interest: protecting systems and data." },
    tools: [], featured: false
  }
];

// Projetos e experiências. repo: "" não mostra link (ou "Repositório em breve").
// status: "practice", "preparing", "progress" ou "done" (textos em i18n.js).
// wide: true = ocupa a largura toda.
const PROJECTS = [
  {
    name: { pt: "Projetos em Portugol", en: "Portugol projects" },
    text: { pt: "Exercícios e programas em Portugol para treinar lógica e construir algoritmos.",
            en: "Exercises and programs in Portugol, a Portuguese-language pseudocode, to practise logic and algorithm design." },
    tech: ["Portugol"],
    image: "assets/projects/portugol.svg",
    repo: "",
    status: "preparing",
    wide: true
  }
];

// Competências pessoais.
const SOFT_SKILLS = [
  {
    name: { pt: "Boa comunicação", en: "Good communication" },
    text: { pt: "Relaciono-me bem com as pessoas e explico as coisas com clareza.",
            en: "I get on well with people and explain things clearly." }
  },
  {
    name: { pt: "Trabalho em equipa", en: "Teamwork" },
    text: { pt: "Colaboro, ouço e contribuo para um objetivo comum.",
            en: "I collaborate, listen and contribute to a shared goal." }
  },
  {
    name: { pt: "Facilidade de adaptação", en: "Adaptability" },
    text: { pt: "Ajusto-me a novas ferramentas, contextos e desafios.",
            en: "I adjust to new tools, settings and challenges." }
  },
  {
    name: { pt: "Espírito de entreajuda", en: "Helpfulness" },
    text: { pt: "Gosto de apoiar os outros e de partilhar o que sei.",
            en: "I like supporting others and sharing what I know." }
  },
  {
    name: { pt: "Resolução de problemas", en: "Problem solving" },
    text: { pt: "Analiso a situação com calma e procuro uma solução.",
            en: "I look at the situation calmly and work towards a solution." }
  },
  {
    name: { pt: "Vontade de aprender", en: "Eagerness to learn" },
    text: { pt: "Quero continuar a evoluir, dentro e fora das aulas.",
            en: "I want to keep improving, in and out of class." }
  }
];
