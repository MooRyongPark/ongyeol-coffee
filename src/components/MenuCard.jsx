import { motion } from 'framer-motion'
import { fadeUp } from '../motion/variants.js'

function MenuCard({ drink, index }) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      className="menu-card"
      variants={fadeUp}
      whileHover={{ y: -8, transition: { duration: 0.22 } }}
    >
      <div className="menu-image-wrap">
        <img src={drink.image} alt={drink.alt} loading="lazy" />
        <span className="menu-index">{number}</span>
        <span className="menu-badge">{drink.label}</span>
      </div>
      <div className="menu-card-copy">
        <div>
          <h3>{drink.name}</h3>
          <p>{drink.description}</p>
        </div>
        <span className="menu-arrow" aria-hidden="true">↗</span>
      </div>
    </motion.article>
  )
}

export default MenuCard
