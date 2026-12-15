
import React, { useState } from "react";
import "./QuoteWidget.css";

const quoteData = [
  {
    id: 1,
    text: "Success comes from consistency, patience, and never giving up on your dreams.",
    author: "Daily Motivation",
    category: "Success",
  },
  {
    id: 2,
    text: "Study today, work hard tomorrow, and create a future you can be proud of.",
    author: "Study Motivation",
    category: "Education",
  },
  {
    id: 3,
    text: "Small progress every day leads to big results over time.",
    author: "Growth Mindset",
    category: "Growth",
  },
  {
    id: 4,
    text: "Don't compare your journey with others. Everyone has their own timeline.",
    author: "Positive Thinking",
    category: "Life",
  },
  {
    id: 5,
    text: "Your future is created by what you do today, not tomorrow.",
    author: "Daily Inspiration",
    category: "Success",
  },
  {
    id: 6,
    text: "Believe in yourself even when nobody else understands your vision.",
    author: "Self Confidence",
    category: "Confidence",
  },
  {
    id: 7,
    text: "Every expert was once a beginner who refused to quit.",
    author: "Learning Mindset",
    category: "Education",
  },
  {
    id: 8,
    text: "Discipline will take you places where motivation cannot.",
    author: "Success Mindset",
    category: "Discipline",
  },
  {
    id: 9,
    text: "Dream big, start small, and take action every single day.",
    author: "Daily Motivation",
    category: "Growth",
  },
  {
    id: 10,
    text: "Your hard work today is building the opportunities of tomorrow.",
    author: "Future Goals",
    category: "Success",
  },
];

export default function QuoteWidget() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedQuotes, setLikedQuotes] = useState([]);
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const currentQuote = quoteData[currentIndex];

  const isLiked = likedQuotes.includes(currentQuote.id);

  const filteredQuotes =
    selectedCategory === "All"
      ? quoteData
      : quoteData.filter(
          (quote) => quote.category === selectedCategory
        );

  const nextQuote = () => {
    const currentPosition = filteredQuotes.findIndex(
      (quote) => quote.id === currentQuote.id
    );

    const nextPosition =
      (currentPosition + 1) % filteredQuotes.length;

    const nextQuoteItem = filteredQuotes[nextPosition];

    setCurrentIndex(
      quoteData.findIndex(
        (quote) => quote.id === nextQuoteItem.id
      )
    );
  };

  const previousQuote = () => {
    const currentPosition = filteredQuotes.findIndex(
      (quote) => quote.id === currentQuote.id
    );

    const previousPosition =
      (currentPosition - 1 + filteredQuotes.length) %
      filteredQuotes.length;

    const previousQuoteItem =
      filteredQuotes[previousPosition];

    setCurrentIndex(
      quoteData.findIndex(
        (quote) => quote.id === previousQuoteItem.id
      )
    );
  };

  const toggleLike = () => {
    setLikedQuotes((previousLikes) =>
      isLiked
        ? previousLikes.filter(
            (id) => id !== currentQuote.id
          )
        : [...previousLikes, currentQuote.id]
    );
  };

  const copyQuote = async () => {
    const textToCopy =
      `"${currentQuote.text}" — ${currentQuote.author}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      alert("Quote copied successfully!");
    } catch (error) {
      console.error("Unable to copy quote:", error);
      alert("Could not copy the quote.");
    }
  };

  const changeCategory = (category) => {
    setSelectedCategory(category);

    const firstQuote =
      category === "All"
        ? quoteData[0]
        : quoteData.find(
            (quote) => quote.category === category
          );

    if (firstQuote) {
      setCurrentIndex(
        quoteData.findIndex(
          (quote) => quote.id === firstQuote.id
        )
      );
    }
  };

  const randomQuote = () => {
    const availableQuotes = filteredQuotes.filter(
      (quote) => quote.id !== currentQuote.id
    );

    if (availableQuotes.length === 0) return;

    const randomIndex = Math.floor(
      Math.random() * availableQuotes.length
    );

    const randomItem = availableQuotes[randomIndex];

    setCurrentIndex(
      quoteData.findIndex(
        (quote) => quote.id === randomItem.id
      )
    );
  };

  const categories = [
    "All",
    ...new Set(quoteData.map((quote) => quote.category)),
  ];

  return (
    <div className="quote-widget-container">
      <div className="quote-widget-header">
        <div>
          <span className="quote-subtitle">
            DAILY INSPIRATION
          </span>
          <h2>Motivation Corner</h2>
          <p>Make every day a step towards success.</p>
        </div>

        <div className="quote-header-icon">✦</div>
      </div>

      <div className="quote-category-list">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => changeCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="quote-main-card">
        <div className="quote-top">
          <span className="quote-label">
            {currentQuote.category}
          </span>
          <span className="quote-number">
            {currentIndex + 1} / {quoteData.length}
          </span>
        </div>

        <div className="quote-symbol">“</div>

        <p className="quote-text">
          {currentQuote.text}
        </p>

        <p className="quote-author">
          — {currentQuote.author}
        </p>

        <div className="quote-divider"></div>

        <div className="quote-actions">
          <button
            className={
              isLiked ? "quote-action liked" : "quote-action"
            }
            onClick={toggleLike}
          >
            {isLiked ? "♥ Liked" : "♡ Like"}
          </button>

          <button
            className="quote-action"
            onClick={copyQuote}
          >
            📋 Copy
          </button>

          <button
            className="quote-action"
            onClick={randomQuote}
          >
            🔀 Random
          </button>
        </div>
      </div>

      <div className="quote-navigation">
        <button onClick={previousQuote}>
          ← Previous
        </button>

        <button onClick={nextQuote}>
          Next Quote →
        </button>
      </div>

      <div className="quote-footer">
        <div>
          <strong>{quoteData.length}</strong>
          <span> Total Quotes</span>
        </div>

        <div>
          <strong>{likedQuotes.length}</strong>
          <span> Favourite Quotes</span>
        </div>
      </div>
    </div>
  );
}
