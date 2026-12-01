import { motion } from 'framer-motion';

export default function Button({ variant = 'primary', href, className = '', children, ...props }) {
  const classes = `button button--${variant} ${className}`.trim();

  if (href) {
    return (
      <motion.a
        className={classes}
        href={href}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      className={classes}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}