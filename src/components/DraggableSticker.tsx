import React from 'react';
import { motion } from 'framer-motion';

interface DraggableStickerProps {
  children: React.ReactNode;
  initialX: string | number;
  initialY: string | number;
  rotate: string;
}

export const DraggableSticker: React.FC<DraggableStickerProps> = ({ children, initialX, initialY, rotate }) => {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -1000, right: 1000, top: -1000, bottom: 1000 }}
      whileHover={{ scale: 1.1 }}
      whileDrag={{ scale: 1.2, zIndex: 100 }}
      className={`sticker ${rotate}`}
      style={{ left: initialX, top: initialY, position: 'absolute' }}
    >
      {children}
    </motion.div>
  );
};
