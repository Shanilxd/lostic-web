'use client';

import React, { useEffect, useRef } from 'react';
import { bindSpotlight } from './spotlight';

const glowColorMap = {
    blue: 220, purple: 280, green: 120, red: 0, orange: 30
};
const sizeMap = { sm: 'w-48 h-64', md: 'w-64 h-80', lg: 'w-80 h-96' };

interface GlowCardProps {
    children?: React.ReactNode;
    className?: string;
    glowColor?: keyof typeof glowColorMap;
    size?: keyof typeof sizeMap;
    width?: string | number;
    height?: string | number;
    customSize?: boolean;
}

export function GlowCard({
    children, className = '', glowColor = 'blue', size = 'md',
    width, height, customSize = false
}: GlowCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (cardRef.current) return bindSpotlight(cardRef.current);
    }, []);

    const style = {
        '--base': glowColorMap[glowColor],
        '--spread': glowColor === 'purple' ? 300 : 200,
        width, height
    } as React.CSSProperties;
    const dimensions = customSize ? '' : sizeMap[size] + ' aspect-[3/4]';
    return (
        <div ref={cardRef} data-glow="" style={style}
            className={`relative grid rounded-2xl p-4 gap-4 shadow-[0_1rem_2rem_-1rem_black] backdrop-blur-[5px] ${dimensions} ${className}`}>
            {children}
        </div>
    );
}
