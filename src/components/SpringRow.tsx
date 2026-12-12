import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { SPRINGS } from '../motion/tokens';
import './SpringRow.css';

interface SpringRowProps {
  children: React.ReactNode;
}

// Horizontal card row. Drag it to see more cards.
// The spring bounces (0.2) only when you let go of a drag.
const SpringRow: React.FC<SpringRowProps> = ({ children }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragDistance = useRef(0);
  const [maxDrag, setMaxDrag] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = track?.parentElement;
      if (!track || !viewport) return;
      setMaxDrag(Math.max(0, track.offsetWidth - viewport.clientWidth));
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [children]);

  return (
    <div className="spring-row">
      <motion.div
        ref={trackRef}
        className="spring-row-track"
        drag="x"
        dragConstraints={{ left: -maxDrag, right: 0 }}
        dragElastic={0.06}
        transition={SPRINGS.drag}
        onDragStart={() => {
          dragDistance.current = 0;
        }}
        onDrag={(_, info) => {
          dragDistance.current = Math.abs(info.offset.x);
        }}
        onDragEnd={() => {
          // Clear after the click that ends the drag has fired.
          setTimeout(() => {
            dragDistance.current = 0;
          }, 0);
        }}
        onClickCapture={(event) => {
          // A drag must not open a card link.
          if (dragDistance.current > 6) {
            event.preventDefault();
            event.stopPropagation();
            dragDistance.current = 0;
          }
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default SpringRow;
