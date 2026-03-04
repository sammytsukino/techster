import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import './Canvas.css';

const Canvas = forwardRef(({ config }, ref) => {
  const canvasRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef(null);

  useImperativeHandle(ref, () => ({
    exportImage: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const link = document.createElement('a');
      link.download = `poster-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    const size = config.format === 'square' ? 800 : 
                 config.format === 'portrait' ? 600 : 900;
    const height = config.format === 'square' ? 800 :
                   config.format === 'portrait' ? 900 : 600;
    
    canvas.width = size * dpr;
    canvas.height = height * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = height + 'px';
    
    ctx.scale(dpr, dpr);

    drawPoster(ctx, size, height);
  }, [config]);

  const calculateRowHeights = (totalHeight) => {
    let fixedHeightSum = 0;
    let stretchCount = 0;
    let originalCount = 0;
    
    config.shapes.forEach((shape) => {
      if (shape.ratio === 'stretch') {
        stretchCount++;
      } else if (shape.ratio === 'original') {
        originalCount++;
      } else {
        const ratio = parseFloat(shape.ratio);
        if (!isNaN(ratio)) {
          fixedHeightSum += (totalHeight * ratio / 100);
        }
      }
    });
    
    if (originalCount > 0) {
      fixedHeightSum += (totalHeight / config.shapes.length) * originalCount;
    }
    
    const remainingHeight = totalHeight - fixedHeightSum;
    const stretchHeight = stretchCount > 0 ? remainingHeight / stretchCount : 0;
    
    return config.shapes.map((shape) => {
      if (shape.ratio === 'stretch') {
        return Math.max(0, stretchHeight);
      } else if (shape.ratio === 'original') {
        return totalHeight / config.shapes.length;
      } else {
        const ratio = parseFloat(shape.ratio);
        return isNaN(ratio) ? 0 : (totalHeight * ratio / 100);
      }
    });
  };

  const drawPoster = (ctx, width, height) => {
    ctx.fillStyle = config.canvasColor;
    ctx.fillRect(0, 0, width, height);

    const gapSize = config.columnGap === 'big' ? 40 : 
                    config.columnGap === 'medium' ? 20 : 10;
    const totalGap = gapSize * (config.columns - 1);
    const columnWidth = (width - totalGap) / config.columns;

    const rowHeights = calculateRowHeights(height);

    for (let col = 0; col < config.columns; col++) {
      const x = col * (columnWidth + gapSize);
      
      let currentY = 0;
      config.shapes.forEach((shape, row) => {
        const shapeHeight = rowHeights[row];
        
        if (shapeHeight > 0 && isFinite(shapeHeight)) {
          drawShape(ctx, shape, x, currentY, columnWidth, shapeHeight);
          currentY += shapeHeight;
        }
      });
    }
  };

  const drawShape = (ctx, shape, x, y, width, height) => {
    ctx.save();

    if (!isFinite(x) || !isFinite(y) || !isFinite(width) || !isFinite(height) || 
        width <= 0 || height <= 0) {
      ctx.restore();
      return;
    }

    const gradient = ctx.createLinearGradient(x, y, x, y + height);
    shape.colors.stops.forEach(stop => {
      gradient.addColorStop(Math.max(0, Math.min(1, stop.position)), stop.color);
    });

    ctx.fillStyle = gradient;

    switch (shape.type) {
      case 'rect_1':
      case 'rect_2':
      case 'rect_3':
      case 'rect_4':
      case 'rect_5':
      case 'rect_6':
      case 'rect_7':
      case 'rect_8':
        ctx.fillRect(x, y, width, height);
        break;
      
      case 'dome_1':
      case 'dome_2':
        drawDome(ctx, x, y, width, height, gradient);
        break;
      
      case 'dome_3':
        drawDomeInverted(ctx, x, y, width, height, gradient);
        break;
      
      case 'circle_1':
      case 'circle_2':
        drawCircle(ctx, x, y, width, height, gradient);
        break;
      
      case 'oval_1':
      case 'oval_2':
        drawOval(ctx, x, y, width, height, gradient);
        break;
      
      case 'triangle_1':
        drawTriangle(ctx, x, y, width, height, gradient);
        break;
      
      case 'lines_vertical':
        drawVerticalLines(ctx, x, y, width, height, gradient);
        break;
      
      case 'rounded_rect_1':
        drawRoundedRect(ctx, x, y, width, height, gradient, 20);
        break;
      
      case 'rounded_rect_2':
        drawRoundedRect(ctx, x, y, width, height, gradient, 40);
        break;
      
      default:
        ctx.fillRect(x, y, width, height);
    }

    ctx.restore();
  };

  const drawDome = (ctx, x, y, width, height, gradient) => {
    ctx.beginPath();
    ctx.moveTo(x, y + height);
    ctx.quadraticCurveTo(x + width / 2, y, x + width, y + height);
    ctx.lineTo(x, y + height);
    ctx.fillStyle = gradient;
    ctx.fill();
  };

  const drawCircle = (ctx, x, y, width, height, gradient) => {
    const centerX = x + width / 2;
    const centerY = y + height / 2;
    const radius = Math.min(width, height) / 2;
    
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
  };

  const drawDomeInverted = (ctx, x, y, width, height, gradient) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + width / 2, y + height, x + width, y);
    ctx.lineTo(x + width, y);
    ctx.lineTo(x, y);
    ctx.fillStyle = gradient;
    ctx.fill();
  };

  const drawOval = (ctx, x, y, width, height, gradient) => {
    ctx.beginPath();
    ctx.ellipse(x + width / 2, y + height / 2, width / 2, height / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
  };

  const drawTriangle = (ctx, x, y, width, height, gradient) => {
    ctx.beginPath();
    ctx.moveTo(x + width / 2, y);
    ctx.lineTo(x + width, y + height);
    ctx.lineTo(x, y + height);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
  };

  const drawVerticalLines = (ctx, x, y, width, height, gradient) => {
    const numLines = 12;
    const lineWidth = width / numLines / 2;
    const gap = width / numLines;
    
    for (let i = 0; i < numLines; i++) {
      const lineX = x + (i * gap);
      ctx.fillStyle = gradient;
      ctx.fillRect(lineX, y, lineWidth, height);
    }
  };

  const drawRoundedRect = (ctx, x, y, width, height, gradient, radius) => {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
  };

  return (
    <div className="canvas-container">
      <div className="canvas-wrapper">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
});

Canvas.displayName = 'Canvas';

export default Canvas;
