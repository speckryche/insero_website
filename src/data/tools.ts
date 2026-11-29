// The interactive tools under /tools. Single source for the /tools page and
// the Learn hub (/resources), so a new tool shows up in both.

export type Tool = {
  title: string;
  description: string;
  href: string;
  /** Short label for the Learn hub card. */
  kind: string;
  icon: 'bandwidth' | 'pots';
};

export const TOOLS: Tool[] = [
  {
    title: 'Bandwidth Calculator',
    description:
      'Figure out how much internet bandwidth your business actually needs based on headcount, usage patterns, and reliability requirements.',
    href: '/tools/bandwidth-calculator',
    kind: 'CALCULATOR',
    icon: 'bandwidth',
  },
  {
    title: 'POTS Replacement Cost Estimator',
    description:
      "Find out what you're really paying for POTS lines, what replacement would cost across realistic options, and how much you could save by migrating.",
    href: '/tools/pots-cost-estimator',
    kind: 'ESTIMATOR',
    icon: 'pots',
  },
];
