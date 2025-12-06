function Card({ className = '', children }) {
  return (
    <div className={`mtro-podium-card ${className}`}>
      {children}
    </div>
  );
}

export default Card;
