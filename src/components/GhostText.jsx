/* eslint-disable react/prop-types */
// Grey inline suggestion. The already-typed part is invisible so it
// doesn't overlap the real input text.
const GhostText = ({ typed, rest }) => (
  <>
    <span className="typed">{typed}</span>
    <span>{rest}</span>
  </>
);

export default GhostText;
