'use client';

import { useEffect, useState } from 'react';
import { animateScroll as scroll } from 'react-scroll';
// ICONS
import { IoIosArrowUp } from 'react-icons/io';
// UI
import Tooltip from '../../../feedback/tooltip';
// STYLES
import { ScrollTopIconButton } from './ScrollTopButton.Styles';

export default function ScrollTopButton() {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY >= window.innerHeight);
    }

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollTop = () => {
    scroll.scrollToTop({
      duration: 800,
      smooth: 'easeInOutQuad',
    });
  };

  return (
    <Tooltip title="Remonter">
      <ScrollTopIconButton
        visible={visible}
        onClick={handleScrollTop}
        aria-label="Remonter en haut de page"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
      >
        <IoIosArrowUp size={30} />
      </ScrollTopIconButton>
    </Tooltip>
  );
}
