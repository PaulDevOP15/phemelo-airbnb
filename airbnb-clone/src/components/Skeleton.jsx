import "./Skeleton.css";

export const ListingCardSkeleton = () => (
  <article className="listing-card listing-card--skeleton">
    <div className="skeleton listing-card-skeleton__image" />
    <div className="listing-card-skeleton__body">
      <div className="skeleton skeleton-line skeleton-line--title" />
      <div className="skeleton skeleton-line skeleton-line--short" />
      <div className="skeleton skeleton-line skeleton-line--medium" />
      <div className="skeleton skeleton-line skeleton-line--long" />
    </div>
    <div className="skeleton listing-card-skeleton__price" />
  </article>
);

export const ListingGridSkeleton = ({ count = 4 }) => (
  <div className="listing-list">
    {Array.from({ length: count }, (_, index) => (
      <ListingCardSkeleton key={index} />
    ))}
  </div>
);

export const GallerySkeleton = () => (
  <div className="gallery-skeleton">
    <div className="skeleton gallery-skeleton__cover" />
    <div className="gallery-skeleton__side">
      <div className="skeleton gallery-skeleton__tile" />
      <div className="skeleton gallery-skeleton__tile" />
      <div className="skeleton gallery-skeleton__tile" />
      <div className="skeleton gallery-skeleton__tile" />
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5, columns = 6 }) => (
  <div className="table-skeleton">
    <div className="skeleton table-skeleton__header" />
    {Array.from({ length: rows }, (_, rowIndex) => (
      <div
        key={rowIndex}
        className="table-skeleton__row"
        style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      >
        {Array.from({ length: columns }, (_, colIndex) => (
          <div key={colIndex} className="skeleton table-skeleton__cell" />
        ))}
      </div>
    ))}
  </div>
);

export const BookingCardsSkeleton = ({ count = 3 }) => (
  <div className="booking-cards-skeleton">
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="booking-card booking-card--skeleton">
        <div className="skeleton skeleton-line skeleton-line--title" />
        <div className="skeleton skeleton-line skeleton-line--medium" />
        <div className="skeleton skeleton-line skeleton-line--medium" />
        <div className="skeleton skeleton-line skeleton-line--short" />
        <div className="skeleton booking-card-skeleton__button" />
      </div>
    ))}
  </div>
);

export const AdminListingCardSkeleton = () => (
  <article className="admin-card admin-card--skeleton">
    <div className="skeleton admin-listing-skeleton__image" />
    <div className="admin-listing-skeleton__content">
      <div className="skeleton skeleton-line skeleton-line--title" />
      <div className="skeleton skeleton-line skeleton-line--medium" />
      <div className="skeleton skeleton-line skeleton-line--short" />
    </div>
  </article>
);

export const AdminListingsSkeleton = ({ count = 3 }) => (
  <div className="admin__listings">
    {Array.from({ length: count }, (_, index) => (
      <AdminListingCardSkeleton key={index} />
    ))}
  </div>
);
