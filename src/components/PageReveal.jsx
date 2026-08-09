function PageReveal({ children, className = "" }) {
  return (
    <div className={`page-reveal ${className}`}>
      {children}
    </div>
  );
}

export default PageReveal;