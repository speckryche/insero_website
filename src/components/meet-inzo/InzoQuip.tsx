/*
 * INZO's speech bubble on /meet-inzo: white, 2px navy border, with a small
 * green "INZO" tag on the top edge. The tag is real text (plus a hidden
 * colon) so screen readers announce who is speaking.
 */
export function InzoQuip({ children }: { children: React.ReactNode }) {
  return (
    <p className="mi-quip">
      <span className="mi-quip-tag">
        INZO<span className="sr-only">:</span>
      </span>{' '}
      {children}
    </p>
  );
}

export default InzoQuip;
