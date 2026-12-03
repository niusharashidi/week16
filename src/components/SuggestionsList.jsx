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
        {suggestions.map((city, i) => {
          const start = city.indexOf(query);
          const end = start + query.length;
          return (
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
            {city.slice(0, start)}
            <b>{city.slice(start, end)}</b>
            {city.slice(end)}
          </li>
          );
        })}
      </ul>
      <div className="suggestions-footer">
        ↑ ↓ برای حرکت · Tab یا Enter برای انتخاب · Esc برای بستن
      </div>
    </div>
  );
};

export default SuggestionsList;