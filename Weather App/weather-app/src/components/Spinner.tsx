import { motion } from 'framer-motion';

const Spinner = () => (
  <motion.div
    className="spinner"
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, ease: 'linear', duration: 1 }}
    style={{
      border: '4px solid rgba(255,255,255,0.2)',
      borderTop: '4px solid white',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      margin: '2rem auto',
    }}
  />
);

export default Spinner;

