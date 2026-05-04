function Card({ children, className = '' }) {
  return <div className={`section-ring rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl ${className}`}>{children}</div>;
}

export default Card;