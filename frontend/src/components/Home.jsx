import { Link } from 'react-router-dom'

// Home page component - shows welcome message and categories
function Home() {
  return (
    <div className="container">
      <div className="text-center">
        <h1 className="title">Welcome to Book Store</h1>
        <p className="subtitle">
          Discover your next favorite book from our collection
        </p>
        <Link to="/books" className="btn-primary">
          Browse Books
        </Link>
      </div>

      <div className="categories">
        <div className="category-card">
          <div className="category-icon blue">📖</div>
          <h3>Fiction</h3>
          <p>Explore fiction books and novels</p>
        </div>

        <div className="category-card">
          <div className="category-icon green">📚</div>
          <h3>Non-Fiction</h3>
          <p>Real stories and biographies</p>
        </div>

        <div className="category-card">
          <div className="category-icon purple">🎓</div>
          <h3>Academic</h3>
          <p>Textbooks and study materials</p>
        </div>
      </div>
    </div>
  )
}

export default Home

