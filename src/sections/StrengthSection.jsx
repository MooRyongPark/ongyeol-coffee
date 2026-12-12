import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel.jsx'
import StrengthItem from '../components/StrengthItem.jsx'
import { strengths } from '../data/brandContent.js'
import { fadeUp, staggerChildren, viewportOnce } from '../motion/variants.js'

function StrengthSection() {
  return (
    <motion.section
      className="strength-section section-pad"
      id="strength"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <div className="section-wrap">
        <SectionLabel title="WHY ONGYEOL" index="03 / 04" light />
        <div className="strength-layout">
          <div className="strength-copy">
            <p className="eyebrow eyebrow-light">OUR PROMISE</p>
            <h2>좋은 한 잔의 기준,<br />함께 만들어갑니다<span>.</span></h2>
            <p className="strength-intro">
              손님에게는 기분 좋은 한 잔을, 파트너에게는 든든한 시작을.
              온결은 오래 함께할 수 있는 브랜드를 고민합니다.
            </p>
            <motion.div
              className="strength-list"
              variants={staggerChildren}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {strengths.map((strength) => (
                <StrengthItem strength={strength} key={strength.number} />
              ))}
            </motion.div>
          </div>
          <div className="strength-visual">
            <motion.img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=90"
              alt="커피를 정성스럽게 준비하는 바리스타"
              loading="lazy"
              initial={{ opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="strength-quote"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.55, delay: 0.25 }}
            >
              <span aria-hidden="true">“</span>
              <p>좋은 커피는<br />좋은 마음에서 시작됩니다.</p>
              <small>ONGYEOL COFFEE</small>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default StrengthSection
