// A name whose hyphenated words stay whole: "E-Commerce" and "LIVE-ADDIS" move to the next line instead of splitting.
export default function Name({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
