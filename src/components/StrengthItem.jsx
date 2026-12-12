import { motion } from 'framer-motion'
import { fadeUp } from '../motion/variants.js'

function StrengthItem({ strength }) {
  return (
    <motion.article
      className="strength-item"
      variants={fadeUp}
      whileHover={{ x: 5, transition: { duration: 0.2 } }}
    >
      <span className="strength-number">{strength.number}</span>
      <div>
        <h3>{strength.title}</h3>
        <p>{strength.description}</p>
      </div>
      <span className="strength-plus" aria-hidden="true">+</span>
    </motion.article>
  )
}

export default StrengthItem
