import { motion } from 'framer-motion'
import MenuCard from '../components/MenuCard.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import { signatureDrinks } from '../data/brandContent.js'
import { fadeUp, staggerChildren, viewportOnce } from '../motion/variants.js'

function MenuSection() {
  return (
    <section className="menu-section section-pad" id="menu">
      <div className="section-wrap">
        <SectionLabel title="OUR SIGNATURE" index="02 / 04" />
        <motion.div
          className="section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div>
            <p className="eyebrow">MADE WITH CARE</p>
            <h2>오늘의 기분을 깨우는<br />온결의 시그니처</h2>
          </div>
          <p className="heading-note">
            좋은 원두와 정성스러운 레시피로<br />
            매일 생각나는 맛을 만듭니다.
          </p>
        </motion.div>
        <motion.div
          className="menu-grid"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {signatureDrinks.map((drink, index) => (
            <MenuCard drink={drink} index={index} key={drink.name} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default MenuSection
