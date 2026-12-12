import { motion } from 'framer-motion'
import FranchiseStep from '../components/FranchiseStep.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import { franchiseSteps } from '../data/brandContent.js'
import { fadeUp, staggerChildren, viewportOnce } from '../motion/variants.js'

function FranchiseSection() {
  return (
    <motion.section
      className="franchise-section section-pad"
      id="franchise"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <div className="section-wrap">
        <SectionLabel title="START WITH ONGYEOL" index="04 / 04" />
        <motion.div
          className="section-heading franchise-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div>
            <p className="eyebrow">YOUR NEW CHAPTER</p>
            <h2>온결과 함께할<br />새로운 하루를 시작하세요</h2>
          </div>
          <p className="heading-note">
            처음이라도 괜찮아요.<br />
            한 걸음씩 함께 준비하겠습니다.
          </p>
        </motion.div>
        <motion.div
          className="franchise-steps"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {franchiseSteps.map((step) => (
            <FranchiseStep step={step} key={step.number} />
          ))}
        </motion.div>
        <motion.div
          className="contact-banner"
          id="contact"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-decoration" aria-hidden="true">O</div>
          <div>
            <p className="eyebrow eyebrow-light">LET'S BREW SOMETHING GOOD</p>
            <h2>온결의 다음 장을<br className="mobile-break" /> 함께 열어볼까요?</h2>
            <p>가맹 상담을 통해 브랜드와 창업 과정을 확인해 보세요.</p>
          </div>
          <a className="button button-light" href="#franchise">
            창업 절차 다시 보기 <span aria-hidden="true">↗</span>
          </a>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default FranchiseSection
