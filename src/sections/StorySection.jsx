import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel.jsx'
import TextLink from '../components/TextLink.jsx'
import { fadeUp, viewportOnce } from '../motion/variants.js'

function StorySection() {
  return (
    <motion.section
      className="story section-wrap section-pad"
      id="story"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <SectionLabel title="OUR STORY" index="01 / 04" />
      <div className="story-content">
        <h2>커피 한 잔에<br />마음을 담습니다<span>.</span></h2>
        <div className="story-description">
          <p>
            온결은 ‘따뜻한 마음이 맺힌다’는 뜻을 담은 이름입니다.
            좋은 재료와 정직한 손길로 만든 커피가 누군가의 하루에
            작은 쉼표가 되기를 바랍니다.
          </p>
          <TextLink href="#strength">온결이 지키는 것</TextLink>
        </div>
      </div>
      <motion.div
        className="story-image-wrap"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7, delay: 0.12 }}
      >
        <motion.img
          src="https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&w=1800&q=90"
          alt="원목 테이블과 햇살이 어우러진 카페 공간"
          loading="lazy"
          initial={{ scale: 1.04 }}
          whileInView={{ scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="story-image-tag"
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.55, delay: 0.35 }}
        >
          <span>O</span> A LITTLE PAUSE, A LOT OF WARMTH
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default StorySection
