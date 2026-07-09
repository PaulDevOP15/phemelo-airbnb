import { REVIEW_CATEGORY_LABELS, getRatingBarWidth } from "../utils/listingDetails";

// Airbnb-style category breakdown above the reviews list
const ReviewSummary = ({ categories }) => {
  if (!categories) {
    return null;
  }

  return (
    <div className="rating-breakdown">
      {Object.entries(REVIEW_CATEGORY_LABELS).map(([key, label]) => {
        const score = categories[key];

        if (score == null) {
          return null;
        }

        return (
          <div key={key} className="rating-bar-row">
            <span className="rating-bar-row__label">{label}</span>
            <div className="rating-bar-row__track">
              <div
                className="rating-bar-row__fill"
                style={{ width: getRatingBarWidth(score) }}
              />
            </div>
            <span className="rating-bar-row__score">{score.toFixed(1)}</span>
          </div>
        );
      })}
    </div>
  );
};

export default ReviewSummary;
