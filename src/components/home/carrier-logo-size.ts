/**
 * Intrinsic size of each logo in public/home/carriers, for the width/height
 * attributes on homepage <img> tags (layout-shift guard). The rendered size
 * still comes from each spot's max-height/max-width; these only give the
 * browser the aspect ratio before the file loads. SVGs use their viewBox.
 */
const SIZES: Record<string, [number, number]> = {
  'airespring.png': [278, 62],
  'arista.png': [800, 125],
  'aryaka.png': [800, 179],
  'att.svg': [1000, 411],
  'bigleaf.png': [293, 98],
  'cato.png': [773, 287],
  'cloudflare.png': [701, 100],
  'comcast.svg': [1001, 347],
  'fatbeam.png': [236, 229],
  'goto.png': [300, 147],
  'hunter.png': [300, 59],
  'lumen.png': [257, 36],
  'nextiva.svg': [1450, 410],
  'ringcentral.svg': [961, 146],
  'spectrum.png': [384, 109],
  'verizon.png': [800, 180],
  'zayo.png': [288, 92],
  'ziply.svg': [1170, 722],
  'zoom.png': [384, 87],
};

/** { width, height } for a /home/carriers/... src, or {} if unknown. */
export function logoSize(src: string): { width?: number; height?: number } {
  const s = SIZES[src.split('/').pop() ?? ''];
  return s ? { width: s[0], height: s[1] } : {};
}
