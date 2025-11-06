import { MediationSession, Agent, AgentOutput, SettlementOption, FinalReport, Article } from '../types';

// Mock constitutional articles data
const mockArticles: Article[] = [
  {
    number: "14",
    title: "Right to Equality",
    summary: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
    fullText: "Article 14 of the Constitution of India reads as: \"The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.\" This article is the cornerstone of the constitutional scheme and the rule of law.",
    part: "Part III - Fundamental Rights",
    relatedQA: [
      {
        question: "What does equality before law mean?",
        answer: "Equality before law means that all persons, regardless of their status, are subject to the same laws and legal procedures."
      }
    ]
  },
  {
    number: "19",
    title: "Protection of certain rights regarding freedom of speech etc.",
    summary: "All citizens shall have the right to freedom of speech and expression, to assemble peaceably, and to form associations.",
    fullText: "All citizens shall have the right— (a) to freedom of speech and expression; (b) to assemble peaceably and without arms; (c) to form associations or unions.",
    part: "Part III - Fundamental Rights",
    relatedQA: [
      {
        question: "Are there any restrictions on freedom of speech?",
        answer: "Yes, reasonable restrictions can be imposed in the interests of sovereignty, security of state, public order, decency, morality, or contempt of court."
      }
    ]
  },
  {
    number: "21",
    title: "Protection of life and personal liberty",
    summary: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
    fullText: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
    part: "Part III - Fundamental Rights",
    relatedQA: [
      {
        question: "What is the scope of Article 21?",
        answer: "Article 21 has been interpreted broadly to include right to livelihood, right to privacy, right to clean environment, and many other rights."
      }
    ]
  }
];

// Mock agent responses
const mockAgentOutputs: Record<string, AgentOutput> = {
  aarya: {
    summary: "Identified key facts, timeline of events, and potential contradictions in the dispute",
    details: {
      facts: [
        "Contract signed on January 15, 2024",
        "Payment delay of 45 days from agreed terms",
        "Quality issues reported on March 3, 2024"
      ],
      timeline: [
        { date: "Jan 15", event: "Contract execution" },
        { date: "Feb 28", event: "First delivery" },
        { date: "Mar 3", event: "Quality complaint raised" }
      ],
      contradictions: ["Party A claims payment was made, but no bank records provided"]
    },
    confidence: 0.87
  },
  lex: {
    summary: "Retrieved relevant legal provisions and precedent cases",
    details: {
      applicableLaws: ["Indian Contract Act, 1872", "Sale of Goods Act, 1930"],
      precedents: ["Hadley v. Baxendale (1854)", "Karsandas v. Jeramdas (1908)"]
    },
    sources: [
      { type: 'act', title: 'Indian Contract Act, 1872', reference: 'Section 73' },
      { type: 'case', title: 'Hadley v. Baxendale', reference: '(1854) 9 Exch 341' }
    ],
    confidence: 0.92
  },
  samvid: {
    summary: "Mapped underlying interests and motivations of all parties",
    details: {
      partyInterests: {
        "Party A": ["Maintain reputation", "Recover costs", "Future business relationship"],
        "Party B": ["Financial stability", "Avoid legal costs", "Quick resolution"]
      },
      commonGround: ["Both want to avoid prolonged litigation", "Preserve business relationship"]
    },
    confidence: 0.78
  },
  pragya: {
    summary: "Generated multiple settlement pathways with varying terms",
    details: {
      options: [
        {
          title: "Partial Payment with Extended Terms",
          description: "60% immediate payment, 40% over 6 months",
          pros: ["Immediate cash flow", "Manageable for debtor"],
          cons: ["Extended timeline", "Risk of non-payment"]
        },
        {
          title: "Goods Replacement Agreement",
          description: "Replace defective goods with quality upgrade",
          pros: ["Addresses core issue", "Maintains relationship"],
          cons: ["Additional costs", "Time delay"]
        }
      ]
    },
    confidence: 0.85
  },
  nyaya: {
    summary: "Evaluated options on legality, fairness, and social acceptance criteria",
    details: {
      evaluations: [
        {
          option: "Partial Payment with Extended Terms",
          legalityScore: 0.88,
          fairnessScore: 0.75,
          socialAcceptanceScore: 0.82
        }
      ]
    },
    confidence: 0.91,
    fairnessScore: 0.79
  },
  justina: {
    summary: "Final mediation recommendation with comprehensive settlement terms",
    details: {
      recommendation: "Hybrid settlement combining partial payment and goods replacement",
      reasoning: "Addresses both financial and quality concerns while maintaining business relationship",
      implementation: ["Immediate 40% payment", "Quality replacement within 30 days", "Remaining payment on delivery"]
    },
    confidence: 0.89
  }
};

// Simulate API delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function startMediationSession(query: string): Promise<MediationSession> {
  await delay(500);
  
  const agents: Agent[] = [
    { id: 'aarya', name: 'Aarya', icon: 'Search', description: 'Argument Analysis Agent', status: 'pending' },
    { id: 'lex', name: 'Lex', icon: 'Book', description: 'Legal Retrieval Agent', status: 'pending' },
    { id: 'samvid', name: 'Samvid', icon: 'Eye', description: 'Interest Mapping Agent', status: 'pending' },
    { id: 'pragya', name: 'Pragya', icon: 'Lightbulb', description: 'Option Generator Agent', status: 'pending' },
    { id: 'nyaya', name: 'Nyaya', icon: 'Scale', description: 'Fairness Evaluation Agent', status: 'pending' },
    { id: 'justina', name: 'Justina', icon: 'Users', description: 'Mediator Output Agent', status: 'pending' }
  ];

  return {
    id: Date.now().toString(),
    query,
    timestamp: new Date(),
    status: 'processing',
    agents
  };
}

export async function processAgent(agentId: string, sessionId: string): Promise<Agent> {
  // Simulate processing time
  await delay(Math.random() * 2000 + 1000);
  
  const agent: Agent = {
    id: agentId,
    name: agentId.charAt(0).toUpperCase() + agentId.slice(1),
    icon: 'Search',
    description: `${agentId} Agent`,
    status: 'complete',
    output: mockAgentOutputs[agentId]
  };

  return agent;
}

export async function generateFinalReport(sessionId: string): Promise<FinalReport> {
  await delay(1000);

  const settlementOptions: SettlementOption[] = [
    {
      id: '1',
      title: 'Partial Payment with Extended Terms',
      description: '60% immediate payment, 40% over 6 months with 2% interest',
      legalityScore: 88,
      fairnessScore: 75,
      socialAcceptanceScore: 82,
      compositeScore: 82
    },
    {
      id: '2',
      title: 'Goods Replacement Agreement',
      description: 'Replace defective goods with quality upgrade at no additional cost',
      legalityScore: 92,
      fairnessScore: 85,
      socialAcceptanceScore: 78,
      compositeScore: 85
    },
    {
      id: '3',
      title: 'Mediated Mutual Termination',
      description: 'Mutual contract termination with shared costs and confidentiality',
      legalityScore: 85,
      fairnessScore: 70,
      socialAcceptanceScore: 75,
      compositeScore: 77
    }
  ];

  return {
    summary: 'Based on comprehensive analysis, the recommended settlement balances legal compliance with practical considerations for both parties.',
    recommendedOption: settlementOptions[1], // Goods replacement has highest composite score
    allOptions: settlementOptions,
    nextSteps: [
      'Draft formal settlement agreement',
      'Review terms with legal counsel',
      'Execute agreement within 14 days',
      'Establish monitoring mechanism'
    ],
    legalDisclaimer: 'This mediation analysis is for informational purposes only and does not constitute legal advice. Consult qualified legal counsel before making any decisions.'
  };
}

export async function searchArticles(query: string): Promise<Article[]> {
  await delay(300);
  
  if (!query) return mockArticles;
  
  return mockArticles.filter(article => 
    article.title.toLowerCase().includes(query.toLowerCase()) ||
    article.number.includes(query) ||
    article.summary.toLowerCase().includes(query.toLowerCase())
  );
}

export async function getArticleByNumber(number: string): Promise<Article | null> {
  await delay(200);
  return mockArticles.find(article => article.number === number) || null;
}

export function getAllArticles(): Article[] {
  return mockArticles;
}