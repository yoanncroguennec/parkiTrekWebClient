'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import CustomEase from 'gsap/dist/CustomEase';
import MyStoryClient from './MyStoryClient/index copy';
// import MyStoryClient from "./MyStoryClient/index copy";

gsap.registerPlugin(CustomEase);

CustomEase.create('hop', '0.9, 0, 0.1, 1');

export default function Home() {
  return <MyStoryClient />;
}
