export default function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to RBAC Store</h1>
        <p className="subtitle">Discover our amazing collection of products</p> 
        <div className="student-info">EXP 3 by 23BAI70414</div>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <h3>Secure Shopping</h3>
          <p>Protected by advanced authentication</p>
        </div>
        <div className="feature-card">
          <h3>Fast Delivery</h3>
          <p>Get your products in record time</p>
        </div>
        <div className="feature-card">
          <h3>Quality Guarantee</h3>
          <p>Only the best items for our customers</p>
        </div>
      </div>
    </div>
  );
}
