import { DebateSession } from '@/types';

export const debates: DebateSession[] = [
  {
    id: 'debate-1',
    sessionId: 'debate-1',
    // Old long-form motion (kept for reference):
    // question: 'Can decentralized protocols reliably automate national-scale financial settlement and mitigate the risks of autonomous AI agents by 2030?',
    // Previous short topic: 'Stablecoin v. Incumbent Banking',
    question: 'Stablecoin v. Incumbent Banking: Stablecoins flip SWIFT in SEA cross-border B2B settlement volume by 2030.',
    context: 'As DeFi infrastructure matures and AI agents begin operating financial systems autonomously, a critical question emerges: can smart contracts and decentralized networks handle the reliability, compliance, and scale requirements of sovereign financial settlement?',
    bullSummary: 'No — national-scale settlement demands near-zero latency, regulatory certainty, and legal recourse that permissionless protocols fundamentally cannot provide. Autonomous AI agents introduce systemic risk that no on-chain governance can reliably contain.',
    bearSummary: 'Yes — by 2030, modular blockchain architecture, ZK proofs, and formal verification will reach the reliability bar required for national settlement. AI agents operating within auditable on-chain rails are more transparent and tamper-resistant than legacy systems.',
    bullSpeakerId: 'vinh-nguyen',
    bearSpeakerId: 'harry-bui',
    moderatorId: 'christine-erispe',
    closed: true,
  },
  {
    id: 'debate-2',
    sessionId: 'debate-2',
    // Old long-form motion (kept for reference):
    // question: 'Is the race for higher on-chain yield sustainable, or are points programs and incentive-driven returns inflating a mercenary-capital bubble destined to unwind?',
    // Previous short topic: 'The Yield War',
    question: 'The Yield War: RWA yield kills DeFi-native yield by 2030.',
    context: 'Points programs, looped staking, and ever-higher LRT-style yields have fueled a yield arms race across DeFi. The debate: are these programs bootstrapping durable liquidity and real users, or are they front-loaded subsidies that vanish the moment incentives end?',
    bullSummary: 'No — most current "yield" is recycled token emissions and reflexive leverage, not real economic return. When incentives end, TVL and users will follow. We are watching a coordination failure dressed up as innovation.',
    bearSummary: 'Yes — incentive programs are how every successful network bootstraps liquidity. Today\'s points and yield campaigns are funding real protocol traction, sticky users, and infrastructure that will compound long after rewards taper. The "war" produces winners.',
    bullSpeakerId: 'stan-nguyen',
    bearSpeakerId: 'vuong-le-hanjay',
    moderatorId: 'breeanne-yek',
    closed: true,
  },
  {
    id: 'debate-3',
    sessionId: 'debate-3',
    // Old long-form motion (kept for reference):
    // question: 'Is AI making Web3 protocols more or less secure?',
    // Previous short topic: 'AI × Web3 Security',
    question: 'AI × Web3 Security: AI defenders outpace AI attackers in Web3 through 2028.',
    context: 'AI now sits on both sides of Web3 security — accelerating audits, fuzzing, and monitoring on the defensive side, while also enabling automated exploit discovery, prompt-injection of agentic protocols, and AI-driven social engineering on the offensive side. The net effect on protocol safety is contested.',
    bullSummary: 'More secure — AI compresses audit cycles, surfaces vulnerabilities before mainnet, and enables real-time anomaly detection at a scale humans cannot match. Defenders ship faster guardrails, formal verification, and monitoring than attackers can weaponize.',
    bearSummary: 'Less secure — AI lowers the cost of attack faster than the cost of defense. Automated exploit discovery, agentic-protocol prompt injection, and AI-generated phishing scale offense disproportionately. Net result: a wider, faster-moving threat surface.',
    bullSpeakerId: 'long-nguyen',
    bearSpeakerId: 'hieu-bui',
    moderatorId: 'alexis-low',
    closed: true,
  },
];

export function getDebateById(id: string): DebateSession | undefined {
  return debates.find((d) => d.id === id);
}
