/* Lead-in to the four pillar cards (spec section.intro). The small eyebrow
   is a plain-language H2 for search ("what does Insero do") above the
   designed headline. */
export function HomeIntro() {
  return (
    <section className="px-[6vw] pt-[calc(12vh+32px)] pb-[2vh] max-[600px]:pt-[calc(12vh+24px)] text-center font-display text-[#14202c]">
      <h2 className="mb-[14px] text-[13px] font-extrabold! uppercase leading-[1.4]! tracking-[.16em] text-green-text!">
        Business internet, voice, backup (SD-WAN) and security
      </h2>
      <h2 className="text-[min(clamp(34px,4.2vw,38px),var(--h1-cap,38px))] font-extrabold! leading-[1.05]! tracking-[-.025em] text-[#14202c]!">
        Your tech, in <em className="text-green-bright not-italic">four simple pieces.</em>
      </h2>
      <p className="mt-[14px] text-[clamp(16px,1.25vw,20px)] text-[#5b6875]">
        Pick one or all four. We compare the carriers available at your address for each.
      </p>
    </section>
  );
}

export default HomeIntro;
