import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';

/*
 * WEB 75: Jeff Rhoden's photo on /about. To use the real photo, add
 * public/about/jeff-rhoden.jpg (4:5 portrait, 800 x 1000) and rebuild.
 * Until then a soft grey square with his initials stands in.
 * Server component: the check runs at build time.
 */
const SRC = '/about/jeff-rhoden.jpg';
const hasPhoto = fs.existsSync(path.join(process.cwd(), 'public', SRC));

export function TributePhoto() {
  return hasPhoto ? (
    // WEB 91c: 800x1000 portrait (4:5), served as is: it is the only size
    // that is at least 2x the largest display (340px wide), and no resize
    // goes below 800 wide.
    <Image src={SRC} alt="Jeff Rhoden" width={800} height={1000} unoptimized className="ab-mem-ph" />
  ) : (
    <div className="ab-mem-ph ab-mem-ini" role="img" aria-label="Jeff Rhoden">
      <span aria-hidden="true">JR</span>
    </div>
  );
}

export default TributePhoto;
