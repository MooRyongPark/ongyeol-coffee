import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { A11y, Keyboard, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { heroSlides } from '../data/brandContent.js'
import { fadeUp, staggerChildren } from '../motion/variants.js'
import 'swiper/css'
import 'swiper/css/pagination'
import './HeroSection.css'

function HeroSection() {
  const swiperRef = useRef(null)
  const [activeSlide, setActiveSlide] = useState(0)

  return (
    <section
      className="hero-slider-section"
      id="home"
      aria-label="온결 커피 소개"
      aria-roledescription="carousel"
    >
      <Swiper
        className="hero-swiper"
        modules={[A11y, Keyboard, Pagination]}
        slidesPerView={1}
        loop
        speed={700}
        grabCursor
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ clickable: true }}
        a11y={{
          paginationBulletMessage: '{{index}}번째 슬라이드로 이동',
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
        }}
        onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
      >
        {heroSlides.map((slide, index) => {
          const isActive = index === activeSlide

          return (
            <SwiperSlide key={slide.eyebrow}>
            <div className="hero-slide">
              <motion.img
                className="hero-slide-image"
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                initial={{ scale: 1.05 }}
                animate={{ scale: isActive ? 1 : 1.05 }}
                transition={{ duration: 8, ease: 'linear' }}
              />
              <div className="hero-slide-overlay" />
              <motion.div
                className="hero-slide-content"
                variants={staggerChildren}
                initial="hidden"
                animate={isActive ? 'visible' : 'hidden'}
                aria-hidden={!isActive}
                inert={!isActive}
              >
                <motion.p className="hero-slide-eyebrow" variants={fadeUp}>
                  {slide.eyebrow}
                </motion.p>
                <motion.h1 className="hero-slide-title" variants={fadeUp}>
                  {slide.title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </motion.h1>
                <motion.p className="hero-slide-description" variants={fadeUp}>
                  {slide.description}
                </motion.p>
                <motion.a
                  className="button button-light hero-slide-action"
                  href={slide.href}
                  variants={fadeUp}
                  whileHover={{ scale: 1.035 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {slide.action} <span aria-hidden="true">↗</span>
                </motion.a>
              </motion.div>
            </div>
          </SwiperSlide>
          )
        })}
      </Swiper>

      <div className="hero-slider-footer section-wrap">
        <div className="hero-slider-status" aria-live="polite">
          <span>{String(activeSlide + 1).padStart(2, '0')}</span>
          <span>/ {String(heroSlides.length).padStart(2, '0')}</span>
          <a className="hero-scroll-cue" href="#story">
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-slider-controls" aria-label="슬라이드 이동">
          <button
            className="hero-slider-arrow"
            type="button"
            aria-label="이전 슬라이드"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            className="hero-slider-arrow"
            type="button"
            aria-label="다음 슬라이드"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
