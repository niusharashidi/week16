import { useMemo, useState } from 'react';

// A single letter would match half of the list anywhere inside a name,
// so "contains" matching only starts from 2 characters.
const MIN_INNER_LENGTH = 2;

// All state and logic of the autocomplete lives here, UI-agnostic.
export function useAutocomplete(options) {
  const [value, setValue] = useState('');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  // Case-sensitive matching. Names that START with the input come first
  // ("N" -> Naperville), then names that merely CONTAIN it
  // ("Franci" -> San Francisco).
  const matches = useMemo(() => {
    if (!value) return [];
    const prefix = options.filter((option) => option.startsWith(value));
    const inner =
      value.length >= MIN_INNER_LENGTH
        ? options.filter(
            (option) => !option.startsWith(value) && option.includes(value)
          )
        : [];
    return [...prefix, ...inner];
  }, [options, value]);

  const suggestion = matches[active] ?? '';
  // Inline ghost text only makes sense for prefix matches
  const ghost = suggestion.startsWith(value) ? suggestion.slice(value.length) : '';
  const isExact = options.includes(value);

  let status = '';
  if (value) status = isExact ? 'valid' : matches.length ? '' : 'invalid';

  const showList = open && matches.length > 0 && !(matches.length === 1 && isExact);

  const handleChange = (e) => {
    setValue(e.target.value);
    setActive(0);
    setOpen(true);
  };

  const accept = (option) => {
    setValue(option);
    setActive(0);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    const atEnd = e.target.selectionStart === value.length;

    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        if (!matches.length) return;
        e.preventDefault();
        setOpen(true);
        const step = e.key === 'ArrowDown' ? 1 : -1;
        setActive((a) => (a + step + matches.length) % matches.length);
        break;
      }
      case 'Tab':
      case 'Enter':
        if (suggestion && suggestion !== value && (showList || ghost)) {
          e.preventDefault();
          accept(suggestion);
        }
        break;
      case 'ArrowRight':
        if (ghost && atEnd) {
          e.preventDefault();
          accept(suggestion);
        }
        break;
      case 'Escape':
        setOpen(false);
        break;
      default:
    }
  };

  return {
    value,
    matches,
    active,
    ghost,
    status,
    showList,
    handleChange,
    handleKeyDown,
    accept,
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false),
  };
}