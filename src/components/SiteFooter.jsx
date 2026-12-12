import { motion } from 'framer-motion'
import BrandLink from './BrandLink.jsx'
import { fadeUp, viewportOnce } from '../motion/variants.js'

function SiteFooter() {
  return (
    <motion.footer
      className="site-footer"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <div className="section-wrap footer-inner">
        <BrandLink
          href="#home"
          label="온결 커피 맨 위로"
          className="footer-brand"
        />
        <p>좋은 커피가 머무는 하루, 온결</p>
        <a className="back-to-top" href="#home">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="section-wrap footer-bottom">
        <span>© ONGYEOL COFFEE. ALL RIGHTS RESERVED.</span>
        <span>따뜻한 마음이 맺히는 곳</span>
      </div>
    </motion.footer>
  )
}

export default SiteFooter
