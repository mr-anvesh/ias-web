"use client";

import { useEffect, useRef, useState } from 'react';
import type { WorldProps } from './globe';

export default function SimpleGlobe(props: WorldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Simple globe visualization using 2D canvas
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) * 0.8;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw globe base
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    gradient.addColorStop(0, '#4a5568');
    gradient.addColorStop(0.7, '#2d3748');
    gradient.addColorStop(1, '#1a202c');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Draw grid lines (longitude and latitude)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;

    // Longitude lines
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6;
      const radiusX = Math.abs(radius * Math.cos(angle));
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, radiusX, radius, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Latitude lines
    for (let i = 1; i < 6; i++) {
      const y = (radius * i) / 3;
      if (y >= radius) continue; // Skip if y is too large
      
      const cosValue = y / radius;
      if (cosValue > 1) continue; // Skip invalid values
      
      const ellipseRadius = Math.abs(radius * Math.sin(Math.acos(cosValue)));
      const ellipseHeight = Math.abs(ellipseRadius * 0.3);
      
      if (ellipseRadius > 0 && ellipseHeight > 0) {
        ctx.beginPath();
        ctx.ellipse(centerX, centerY - y, ellipseRadius, ellipseHeight, 0, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.ellipse(centerX, centerY + y, ellipseRadius, ellipseHeight, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Draw connection arcs
    if (props.data) {
      props.data.forEach((connection, index) => {
        const color = connection.color || '#60a5fa';
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.7;

        // Simple arc representation
        const startX = centerX + (radius * 0.7) * Math.cos(connection.startLng * Math.PI / 180);
        const startY = centerY + (radius * 0.7) * Math.sin(connection.startLat * Math.PI / 180);
        const endX = centerX + (radius * 0.7) * Math.cos(connection.endLng * Math.PI / 180);
        const endY = centerY + (radius * 0.7) * Math.sin(connection.endLat * Math.PI / 180);

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(centerX, centerY - radius * 0.3, endX, endY);
        ctx.stroke();

        // Draw connection points
        ctx.fillStyle = color;
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(startX, startY, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(endX, endY, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Add a subtle animation
    let rotation = 0;
    const animate = () => {
      rotation += 0.005;
      
      // Clear and redraw with rotation
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotation);
      ctx.translate(-centerX, -centerY);
      
      // Redraw the globe (simplified for animation)
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
      requestAnimationFrame(animate);
    };

    if (props.globeConfig?.autoRotate) {
      animate();
    }

  }, [isMounted, props.data, props.globeConfig]);

  if (!isMounted) {
    return (
      <div className="w-full h-full bg-black/20 flex items-center justify-center">
        <div className="text-white text-sm">Loading Globe...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          background: 'transparent',
        }}
      />
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-blue-500/10 to-transparent opacity-50 animate-pulse" />
      </div>
    </div>
  );
}
