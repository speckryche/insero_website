// Trust and compliance claims for the /ringcentral trust strip.
//
// Rules, matching zoom-platform-claims.ts and nextiva-platform-claims.ts:
//  - First-party RingCentral sources only (ringcentral.com).
//  - `text` is the claim as it should read on the page. If RingCentral
//    qualifies something, the qualifier belongs in `text`, not only in
//    `caveat`.
//  - Update `lastVerified` in the same edit as any wording change.
//
// Checked and deliberately NOT claimed (2026-12-10):
//  - BAA (business associate agreement): no ringcentral.com page read says
//    RingCentral signs one. Don't write "HIPAA with a BAA" until it does.
//  - HITRUST: the certificate is scoped to "RingCentral Office, Engage
//    Product", older product names; RingEX and RingCX aren't listed.
//  - GDPR: only a logo on the trust center, no certificate or attestation.
//  - FedRAMP / StateRAMP: not mentioned.
//  - End-to-end encrypted calls and chats: "available in closed beta".
//  - The compliance page's "Global SOC 2 Type 2" and ISO 9001/27001/22301
//    entries under "Equinix Data Center" are the data-center vendor's, not
//    RingCentral's.

export interface PlatformClaim {
  /** Rendered verbatim on the page. */
  text: string;
  sourceUrl: string;
  /** What the source actually says, where the page could easily overreach. */
  caveat: string;
}

/** Each source below was fetched and read on this date. */
export const lastVerified = '2026-12-10';

const TRUST_CENTER = 'https://www.ringcentral.com/trust-center.html';
const COMPLIANCE = 'https://www.ringcentral.com/trust-center/compliance.html';

export const ringCentralPlatformClaims = {
  uptimeSla: {
    text: 'a 99.999% SLA uptime for Phone',
    sourceUrl: TRUST_CENTER,
    caveat:
      'Trust center, Security Policy Controls, Phone list: "99.999% SLA uptime". Stated as an SLA, under Phone only; no period or region. The homepage separately says "99.999% Availability" (ringcentral-stats.ts); don\'t merge the two wordings.',
  },
  soc: {
    text: 'SOC 2+ (FINRA CSR, HIPAA) and SOC 3 reports for RingEX and RingCX',
    sourceUrl: COMPLIANCE,
    caveat:
      'Compliance page lists "SOC 2+ FINRA CSR, HIPAA Report" and "SOC 3 Report" for RingEX and RingCX, with an annual third-party audit. The RingEX entry states no SOC 2 type; only the trust portal (trust.ringcentral.com) says "SOC 2 Type 2", and only for RingCX. Don\'t write "SOC 2 Type 2" for RingEX. The HIPAA part is an audit report, not a BAA.',
  },
  iso: {
    text: 'ISO/IEC 27001 certification, extending to ISO/IEC 27017 and 27018, for RingEX and RingCX',
    sourceUrl: COMPLIANCE,
    caveat:
      'Compliance page: "RingCentral\'s ISO/IEC 27001:2013 certification also extends to the additional requirements described within both ISO/IEC 27017:2015 and ISO/IEC 27018:2019." ISO 22301 is also listed for RingEX. ISO/IEC 27701 is not listed.',
  },
  pci: {
    text: 'a PCI DSS Attestation of Compliance for RingCX',
    sourceUrl: COMPLIANCE,
    caveat:
      'Compliance page: "RingCX PCI AoC", assessed annually by a PCI Qualified Security Assessor. No PCI DSS claim for RingEX; don\'t extend it to the phone plans.',
  },
} satisfies Record<string, PlatformClaim>;
