import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const categories = [
  {
    to: '/books?category=fiction',
    label: 'Fiction',
    icon: 'F',
    tone: 'rose',
    copy: 'Stories, novels, and weekend page-turners.'
  },
  {
    to: '/books?category=non-fiction',
    label: 'Non-Fiction',
    icon: 'N',
    tone: 'green',
    copy: 'Biographies, business, habits, and real-world ideas.'
  },
  {
    to: '/books?category=academic',
    label: 'Academic',
    icon: 'A',
    tone: 'teal',
    copy: 'Course books, references, and study material.'
  }
]

function Home() {
  return (
    <main className="home-page">
      <motion.section
        className="home-hero"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.12, duration: 0.5 }}
        >
          <p className="eyebrow">Books delivered to your next chapter</p>
          <h1>Big reads, sharp prices, smooth checkout.</h1>
          <p className="subtitle">
            Browse fiction, academic essentials, and practical non-fiction with a faster, cleaner shopping flow.
          </p>
          <div className="hero-actions">
            <motion.div whileTap={{ scale: 0.97 }}>
              <Link to="/books" className="btn-primary">Shop Books</Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Link to="/books?category=academic" className="btn-secondary">Student Picks</Link>
            </motion.div>
          </div>
        </motion.div>
        <motion.div
          className="hero-showcase"
          aria-label="Featured reading collection"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.55 }}
        >
          <img
            src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=80"
            alt="Curated bookstore shelf"
            loading="eager"
          />
          <motion.div
            className="hero-book one"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            Fiction
          </motion.div>
          <motion.div
            className="hero-book two"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            Study
          </motion.div>
          <motion.div
            className="hero-book three"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            Ideas
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        className="featured-strip"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div>
          <p className="eyebrow">Featured picks</p>
          <h2>Fresh shelves for every kind of reader.</h2>
        </div>
        <Link to="/books" className="text-link">Explore catalog</Link>
      </motion.section>

      <section className="categories" aria-label="Popular categories">
        {categories.map((category, index) => (
          <motion.div
            key={category.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.08, duration: 0.42 }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link to={category.to} className="category-card">
              <span className={`category-icon ${category.tone}`}>{category.icon}</span>
              <h3>{category.label}</h3>
              <p>{category.copy}</p>
            </Link>
          </motion.div>
        ))}
      </section>
    </main>
  )
}

export default Home
