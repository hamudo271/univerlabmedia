import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import SEO from '../components/SEO';
import { fadeInUp, stagger } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

const NotFound = () => {
  const { seo, main } = useContent('notFound');
  return (
    <div className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-bg-primary px-6 pb-16 pt-32 text-center">
      <SEO title={seo.title} path="/404" noIndex />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(40% 50% at 30% 20%, rgba(37,99,235,0.10), transparent 70%), radial-gradient(36% 46% at 75% 30%, rgba(110,77,246,0.08), transparent 70%)',
        }}
      />
      <motion.div initial="hidden" animate="visible" variants={stagger} className="relative">
        <motion.h1
          variants={fadeInUp}
          className="mb-2 text-[clamp(96px,16vw,168px)] font-extrabold leading-none tracking-[-0.06em] text-accent-primary tabular-nums"
        >
          {main.code}
        </motion.h1>
        <motion.h2 variants={fadeInUp} className="h-section mb-5 text-text-primary">
          {main.headline}
        </motion.h2>
        <motion.p variants={fadeInUp} className="lead mx-auto mb-10 max-w-md whitespace-pre-line text-text-secondary">
          {main.body}
        </motion.p>
        <motion.div variants={fadeInUp}>
          <Link to="/" className="btn btn-primary">
            <Home size={18} />
            {main.homeButton}
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
