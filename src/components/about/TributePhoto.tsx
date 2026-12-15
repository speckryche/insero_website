import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';

/*
 * WEB 75: Jeff Rhoden's photo on /about. To use the real photo, add
 * public/about/jeff-rhoden.jpg (square, at least 400 x 400) and rebuild.
 * Until then a soft grey square with his initials stands in.
 * Server component: the check runs at build time.
 */
const SRC = '/about/jeff-rhoden.jpg';
const hasPhoto = fs.existsSync(path.join(process.cwd(), 'public', SRC));

export function TributePhoto() {
  return hasPhoto ? (
    <Image src={SRC} alt="Jeff Rhoden" width={400} height={400} sizes="(max-width: 759px) 160px, 200px" className="ab-mem-ph" />
  ) : (
    <div className="ab-mem-ph ab-mem-ini" role="img" aria-label="Jeff Rhoden">
      <span aria-hidden="true">JR</span>
    </div>
  );
}

export default TributePhoto;
