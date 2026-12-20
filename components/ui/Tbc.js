/**
 * Marks copy that is still a [square bracket] placeholder in the content
 * doc. Renders loudly on purpose: nothing marked like this should launch.
 */
export default function Tbc({ children }) {
  return (
    <span className="tbc" title="To be confirmed before launch">
      [{children}]
    </span>
  );
}

/** Show a confirmed value, or a Tbc marker with the doc's placeholder. */
export function orTbc(value, placeholder) {
  return value ? value : <Tbc>{placeholder}</Tbc>;
}
