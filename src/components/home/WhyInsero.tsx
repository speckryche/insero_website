import { ListChecks, Handshake, UsersThree } from '@phosphor-icons/react/dist/ssr';
import type { Icon } from '@phosphor-icons/react';

/*
 * "Why Insero" strip: three short points, after the proposal scene ("Just pick
 * what fits.") and before "How do you get paid?". Copy is approved wording;
 * keep it verbatim.
 */
const POINTS: { icon: Icon; lead: string; rest: string }[] = [
  {
    icon: ListChecks,
    lead: 'Every quote in one place:',
    rest: 'our software lines up your options side by side.',
  },
  {
    icon: Handshake,
    lead: 'Hands-on from start to finish:',
    rest: 'we do the research, negotiate the pricing and coordinate the move to your new service.',
  },
  {
    icon: UsersThree,
    lead: 'The right experts:',
    rest: 'we bring in engineers and specialists when a project needs them.',
  },
];

export function WhyInsero() {
  // Hidden on phones (WEB 71b): the same points are made by the pillar cards
  // and the proposal above it.
  return (
    <section
      aria-label="Why Insero"
      className="bg-white px-[6vw] py-[clamp(56px,9vh,104px)] font-display text-[#14202c] max-[759px]:hidden"
    >
      <ul className="mx-auto grid max-w-[1180px] grid-cols-3 gap-[clamp(20px,3vw,48px)] max-[860px]:grid-cols-1 max-[860px]:gap-[28px]">
        {POINTS.map(({ icon: PointIcon, lead, rest }) => (
          <li key={lead} className="flex items-start gap-[16px]">
            <span
              aria-hidden="true"
              className="grid h-[48px] w-[48px] flex-none place-items-center rounded-[14px] bg-[#e8f6ec] text-green-text"
            >
              <PointIcon weight="bold" className="h-[24px] w-[24px]" />
            </span>
            <p className="text-[clamp(16px,1.2vw,19px)] leading-[1.55] text-[#2c3a47]">
              <strong className="font-extrabold text-[#14202c]">{lead}</strong> {rest}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default WhyInsero;
