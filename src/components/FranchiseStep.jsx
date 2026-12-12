import { motion } from 'framer-motion'
import { fadeUp } from '../motion/variants.js'

function FranchiseStep({ step }) {
  return (
    <motion.article
      className="franchise-step"
      variants={fadeUp}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <span className="step-number">{step.number}</span>
      <span className="step-rule" />
      <h3>{step.title}</h3>
      <p>{step.description}</p>
    </motion.article>
  )
}

export default FranchiseStep
