'use client';

import { MotionConfig } from "motion/react";

/** Coupe les déplacements quand le système demande moins d'animations. */
const Motion = ({ children }: { children: React.ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

export default Motion;
