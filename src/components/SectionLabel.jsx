import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../motion/variants.js'

function SectionLabel({ title, index, light = false }) {
  return (
    <motion.div
      className={`section-label${light ? ' section-label-light' : ''}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <span>{title}</span>
      <span>{index}</span>
    </motion.div>
  )
}

export default SectionLabel
