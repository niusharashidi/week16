/* eslint-disable react/prop-types */
import { useAutocomplete } from '../hooks/useAutocomplete';
import Input from './Input';
import GhostText from './GhostText';
import SuggestionsList from './SuggestionsList';
import ErrorMessage from './ErrorMessage';

const CityAutocomplete = ({ cities }) => {
  const {
    value, matches, active, ghost, status, showList,
    handleChange, handleKeyDown, accept, onFocus, onBlur,
  } = useAutocomplete(cities);

  return (
    <Input
      value={value}
      handleChange={handleChange}
      hint={ghost ? <GhostText typed={value} rest={ghost} /> : null}
      status={status}
      onKeyDown={handleKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      role="combobox"
      aria-label="City name"
      aria-expanded={showList}
      aria-controls="suggestions-list"
      aria-autocomplete="both"
      aria-activedescendant={showList ? `suggestion-${active}` : undefined}
    >
      {showList && (
        <SuggestionsList
          suggestions={matches}
          query={value}
          activeIndex={active}
          onSelect={accept}
        />
      )}
      {status === 'invalid' && <ErrorMessage value={value} />}
    </Input>
  );
};

export default CityAutocomplete;
