import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const variantStyles = {
  primary: 'bg-cyan-400 text-slate-950 shadow-[0_20px_50px_rgba(34,211,238,0.2)] hover:bg-cyan-300',
  secondary: 'border border-white/12 bg-white/5 text-white hover:bg-white/10',
  ghost: 'bg-transparent text-slate-200 hover:bg-white/6',
};

function Button({
  children,
  variant = 'primary',
  to,
  href,
  type = 'button',
  className = '',
  target,
  rel,
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950 ${variantStyles[variant]} ${className}`;

  if (to) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <Link to={to} className={classes} {...rest}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    const external = href.startsWith('http');

    return (
      <motion.a
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        href={href}
        target={target ?? (external ? '_blank' : undefined)}
        rel={rel ?? (external ? 'noreferrer noopener' : undefined)}
        className={classes}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} type={type} className={classes} {...rest}>
      {children}
    </motion.button>
  );
}

export default Button;