/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';

const SuggestionsList = ({ suggestions, query, activeIndex, onSelect }) => {
  const activeRef = useRef(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, suggestions]);

  return (
    <div className="suggestions">
      <ul id="suggestions-list" role="listbox">
        {suggestions.map((city, i) => (
          <li
            key={city}
            id={`suggestion-${i}`}
            ref={i === activeIndex ? activeRef : null}
            role="option"
            aria-selected={i === activeIndex}
            className={i === activeIndex ? 'active' : ''}
            // mouseDown (not click) so the input keeps focus
            onMouseDown={(e) => {
              e.preventDefault();
              onSelect(city);
            }}
          >
            <b>{city.slice(0, query.length)}</b>
            {city.slice(query.length)}
          </li>
        ))}
      </ul>
      <div className="suggestions-footer">
        ↑ ↓ برای حرکت · Tab یا Enter برای انتخاب · Esc برای بستن
      </div>
    </div>
  );
};

export default SuggestionsList;
