import { useEffect } from 'react';

export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Check if key combination matches any shortcut
      for (const shortcut in shortcuts) {
        const { key, ctrlKey, shiftKey, altKey, action } = shortcuts[shortcut];
        
        if (
          event.key.toLowerCase() === key.toLowerCase() &&
          event.ctrlKey === (ctrlKey || false) &&
          event.shiftKey === (shiftKey || false) &&
          event.altKey === (altKey || false)
        ) {
          event.preventDefault();
          action();
          return;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [shortcuts]);

  // Common keyboard shortcuts
  export const KEYBOARD_SHORTCUTS = {
    EXPORT_CSV: {
      key: 'e',
      ctrlKey: true,
      action: () => {
        console.log('Export CSV triggered');
        // Trigger export functionality
      }
    },
    EXPORT_PDF: {
      key: 'p',
      ctrlKey: true,
      action: () => {
        console.log('Export PDF triggered');
        // Trigger PDF export
      }
    },
    SEARCH: {
      key: 'f',
      ctrlKey: true,
      action: () => {
        console.log('Search focused');
        // Focus search input
        const searchInput = document.querySelector('input[placeholder*="Search"]');
        if (searchInput) {
          searchInput.focus();
        }
      }
    },
    REFRESH: {
      key: 'r',
      ctrlKey: true,
      action: () => {
        console.log('Refresh triggered');
        // Refresh data
        window.location.reload();
      }
    },
    SELECT_ALL: {
      key: 'a',
      ctrlKey: true,
      action: () => {
        console.log('Select all triggered');
        // Select all checkboxes
        const selectAllCheckbox = document.querySelector('input[type="checkbox"]:not(:checked)');
        if (selectAllCheckbox) {
          selectAllCheckbox.click();
        }
      }
    },
    CLEAR_FILTERS: {
      key: 'Escape',
      action: () => {
        console.log('Clear filters triggered');
        // Clear all filters
        const clearButton = document.querySelector('button[textContent*="Clear"]');
        if (clearButton) {
          clearButton.click();
        }
      }
    }
  };
};
