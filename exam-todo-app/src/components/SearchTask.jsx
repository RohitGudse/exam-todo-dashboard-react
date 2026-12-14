
import React, { useState, useEffect } from "react";

const SearchTask = ({ search, setSearch }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchCount, setSearchCount] = useState(0);

  useEffect(() => {
    if (search.trim().length > 0) {
      setSearchCount((previousCount) => previousCount + 1);
    }
  }, [search]);

  const handleSearchChange = (event) => {
    const searchValue = event.target.value;
    setSearch(searchValue);
  };

  const handleClearSearch = () => {
    setSearch("");
    setIsFocused(false);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Search Your Tasks</h3>
        <span style={styles.subtitle}>
          Find your tasks quickly and easily
        </span>
      </div>

      <div
        style={{
          ...styles.searchWrapper,
          borderColor: isFocused ? "#4f46e5" : "#d1d5db",
          boxShadow: isFocused
            ? "0 0 0 3px rgba(79, 70, 229, 0.12)"
            : "none",
        }}
      >
        <span style={styles.searchIcon}>🔍</span>

        <input
          type="text"
          placeholder="Search tasks by name..."
          value={search}
          onChange={handleSearchChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={styles.input}
          aria-label="Search tasks"
        />

        {search.length > 0 && (
          <button
            type="button"
            onClick={handleClearSearch}
            style={styles.clearButton}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      <div style={styles.footer}>
        <span style={styles.helperText}>
          {search
            ? `Searching for: "${search}"`
            : "Enter a keyword to find your tasks"}
        </span>

        <span style={styles.counter}>
          {search.length} characters
        </span>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: "100%",
    marginBottom: "24px",
    fontFamily: "Arial, sans-serif",
  },

  header: {
    marginBottom: "12px",
  },

  title: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1f2937",
    margin: "0 0 5px",
  },

  subtitle: {
    fontSize: "13px",
    color: "#6b7280",
  },

  searchWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    padding: "0 12px",
    boxSizing: "border-box",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    backgroundColor: "#ffffff",
    transition: "all 0.2s ease",
  },

  searchIcon: {
    fontSize: "16px",
  },

  input: {
    flex: 1,
    minWidth: 0,
    padding: "13px 0",
    border: "none",
    outline: "none",
    fontSize: "14px",
    color: "#374151",
    backgroundColor: "transparent",
  },

  clearButton: {
    border: "none",
    background: "transparent",
    color: "#6b7280",
    cursor: "pointer",
    fontSize: "16px",
    padding: "5px",
  },

  footer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "8px",
    gap: "10px",
  },

  helperText: {
    fontSize: "12px",
    color: "#6b7280",
  },

  counter: {
    fontSize: "12px",
    color: "#9ca3af",
  },
};

export default SearchTask;
