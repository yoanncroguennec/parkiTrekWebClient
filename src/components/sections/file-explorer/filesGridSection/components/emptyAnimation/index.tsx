import { Typography } from '@mui/material';
import { motion } from 'framer-motion';

export default function EmptyAnimation() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        repeatType: 'reverse',
      }}
      style={{
        textAlign: 'center',
        marginTop: 80,
      }}
    >
      <Typography component="h6" variant="h6" color="textSecondary">
        Aucun fichier ni dossier
      </Typography>
    </motion.div>
  );
}
