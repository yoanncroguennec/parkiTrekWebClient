'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';

export function usePushNotificationsAnimation(
  rootRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const ctx = gsap.context(() => {
      const notifications = gsap.utils.toArray<HTMLElement>(
        '.parki-floating-card',
      );

      if (!notifications.length) return;

      gsap.set(notifications, {
        autoAlpha: 0,
        y: -14,
        scale: 0.96,
      });

      const timeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.3,
      });

      notifications.forEach((notification) => {
        timeline
          .to(notification, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: 'power3.out',
          })
          .to(notification, {
            duration: 2.5,
          })
          .to(notification, {
            autoAlpha: 0,
            y: -12,
            scale: 0.97,
            duration: 0.35,
            ease: 'power2.in',
          });
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef]);
}
