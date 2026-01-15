import { useState, useEffect, useRef } from 'react';
import './MultiSelect.css';

const MultiSelect = ({
  label,
  selected = [],
  onChange,
  options = [],
  placeholder = 'Select options...',
  error,
  required = false,
  fullWidth = false,
  onAddNew,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const filteredOptions = options.filter((option) => {
    const displayName = option.displayName || option.label || option.name || option;
    return displayName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleToggle = (value) => {
    const newSelected = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];
    onChange(newSelected);
  };

  const handleRemove = (value) => {
    onChange(selected.filter((item) => item !== value));
  };

  const getDisplayName = (value) => {
    const option = options.find((opt) => {
      const optValue = typeof opt === 'string' ? opt : opt.name || opt.value;
      return optValue === value;
    });
    return option?.displayName || option?.label || option?.name || value;
  };

  return (
    <div className={`multiselect-wrapper ${fullWidth ? 'multiselect-full' : ''}`}>
      {label && (
        <label className="multiselect-label">
          {label}
          {required && <span className="multiselect-required">*</span>}
        </label>
      )}

      <div className="multiselect-container">
        {/* Selected items */}
        <div className="multiselect-selected">
          {selected.length === 0 ? (
            <span className="multiselect-placeholder">{placeholder}</span>
          ) : (
            selected.map((value) => (
              <span key={value} className="multiselect-tag">
                {getDisplayName(value)}
                <button
                  type="button"
                  className="multiselect-tag-remove"
                  onClick={() => handleRemove(value)}
                >
                  ×
                </button>
              </span>
            ))
          )}
        </div>

        {/* Dropdown button */}
        <button
          type="button"
          className={`multiselect-toggle ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          ▼
        </button>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="multiselect-dropdown" ref={dropdownRef}>
          {/* Search */}
          <div className="multiselect-search">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="multiselect-search-input"
            />
          </div>

          {/* Options */}
          <div className="multiselect-options">
            {filteredOptions.length === 0 ? (
              <div className="multiselect-no-results">No options found</div>
            ) : (
              filteredOptions.map((option) => {
                const value = typeof option === 'string' ? option : option.name || option.value;
                const displayName = option.displayName || option.label || option.name || option;
                const isSelected = selected.includes(value);

                return (
                  <label key={value} className="multiselect-option">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleToggle(value)}
                    />
                    <span>{displayName}</span>
                  </label>
                );
              })
            )}
          </div>

          {/* Add new option */}
          {onAddNew && searchTerm && !filteredOptions.find((opt) => {
            const optValue = typeof opt === 'string' ? opt : opt.name || opt.value;
            return optValue.toLowerCase() === searchTerm.toLowerCase();
          }) && (
            <div className="multiselect-add-new">
              <button
                type="button"
                onClick={() => {
                  onAddNew(searchTerm);
                  setSearchTerm('');
                }}
                className="multiselect-add-btn"
              >
                + Add "{searchTerm}"
              </button>
            </div>
          )}
        </div>
      )}

      {error && <span className="multiselect-error-message">{error}</span>}
    </div>
  );
};

export default MultiSelect;
