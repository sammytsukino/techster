import React, { useState, useRef } from 'react';
import Canvas from './components/Canvas';
import ControlPanel from './components/ControlPanel';
import './App.css';

function App() {
  const canvasRef = useRef(null);
  const generateInitialGradient = (color1, color2, color3) => ({
    type: 'vertical',
    stops: [
      { color: color1, position: 0 },
      { color: color2, position: 0.5 },
      { color: color3, position: 1 }
    ]
  });

  const [config, setConfig] = useState({
    format: 'square',
    canvasColor: '#674140',
    columns: 3,
    rows: 3,
    columnGap: 'big',
    shapes: [
      { type: 'circle_1', ratio: 'stretch', colors: generateInitialGradient('#e213cd', '#6c9e5f', '#c0edd3') },
      { type: 'lines_vertical', ratio: '30%', colors: generateInitialGradient('#5c88d6', '#d0a85c', '#5cd0cf') },
      { type: 'dome_2', ratio: 'stretch', colors: generateInitialGradient('#d65c7a', '#a65cd0', '#d0d65c') },
    ],
    animation: {
      duration: 7,
      mode: 'slide',
      direction: 'left'
    }
  });

  function generateGradient() {
    const colors = [
      // Pinks & Magentas
      '#e213cd', '#ff69b4', '#ff1493', '#c71585', '#db7093',
      // Purples & Blues
      '#a65cd0', '#5c88d6', '#5c6cd6', '#4169e1', '#1e90ff', '#00bfff',
      // Greens
      '#6c9e5f', '#32cd32', '#00ff7f', '#90ee90', '#98fb98', '#7fff00',
      // Yellows & Oranges
      '#d0a85c', '#d0d65c', '#d6945c', '#ffd700', '#ffa500', '#ff8c00',
      // Cyans & Teals
      '#5cd0cf', '#00ffff', '#40e0d0', '#48d1cc', '#00ced1',
      // Reds & Corals
      '#d65c7a', '#ff6347', '#ff4500', '#dc143c',
      // Pastels
      '#c0edd3', '#e0bbe4', '#d5f4e6', '#ffdfd3', '#f7e7ce',
      // Neons
      '#cf5cd0', '#39ff14', '#ffff00', '#ff00ff', '#00ffff'
    ];
    
    const numStops = Math.floor(Math.random() * 3) + 2; // 2-4 stops
    const gradient = [];
    
    for (let i = 0; i < numStops; i++) {
      gradient.push({
        color: colors[Math.floor(Math.random() * colors.length)],
        position: i / (numStops - 1)
      });
    }
    
    return {
      type: 'vertical',
      stops: gradient
    };
  }

  const randomizeLayout = () => {
    const shapeTypes = [
      'rect_1', 'rect_2', 'rect_3', 'rect_4', 'rect_5', 'rect_6', 'rect_7', 'rect_8',
      'dome_1', 'dome_2', 'dome_3',
      'circle_1', 'circle_2',
      'oval_1', 'oval_2',
      'triangle_1',
      'lines_vertical',
      'rounded_rect_1', 'rounded_rect_2'
    ];
    const ratios = ['stretch', '15%', '20%', '25%', '30%', '35%', '40%', 'original'];
    
    const numShapes = Math.floor(Math.random() * 3) + 2;
    const newShapes = [];
    
    for (let i = 0; i < numShapes; i++) {
      newShapes.push({
        type: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
        ratio: ratios[Math.floor(Math.random() * ratios.length)],
        colors: generateGradient()
      });
    }
    
    setConfig({
      ...config,
      columns: Math.floor(Math.random() * 5) + 2,
      rows: numShapes,
      shapes: newShapes
    });
  };

  const randomizeColors = () => {
    const bgColors = [
      '#674140', '#2a5c3f', '#3f2a5c', '#5c3f2a', '#2a3f5c',
      '#1a1a2e', '#16213e', '#0f3460', '#533483', '#5f27cd',
      '#341f97', '#ee5a6f', '#c23616', '#0a3d62', '#1e3799'
    ];
    
    setConfig({
      ...config,
      canvasColor: bgColors[Math.floor(Math.random() * bgColors.length)],
      shapes: config.shapes.map(shape => ({
        ...shape,
        colors: generateGradient()
      }))
    });
  };

  const updateConfig = (newConfig) => {
    setConfig({ ...config, ...newConfig });
  };

  const addShape = () => {
    const newShape = {
      type: 'rect_1',
      ratio: 'stretch',
      colors: generateGradient()
    };
    
    setConfig({
      ...config,
      shapes: [...config.shapes, newShape]
    });
  };

  const removeShape = (index) => {
    if (config.shapes.length <= 1) {
      alert('Necesitas al menos una fila');
      return;
    }
    
    const newShapes = config.shapes.filter((_, i) => i !== index);
    setConfig({
      ...config,
      shapes: newShapes
    });
  };

  const duplicateShape = (index) => {
    const shapeToDuplicate = { ...config.shapes[index], colors: generateGradient() };
    const newShapes = [...config.shapes];
    newShapes.splice(index + 1, 0, shapeToDuplicate);
    
    setConfig({
      ...config,
      shapes: newShapes
    });
  };

  const moveShapeUp = (index) => {
    if (index === 0) return;
    
    const newShapes = [...config.shapes];
    [newShapes[index - 1], newShapes[index]] = [newShapes[index], newShapes[index - 1]];
    
    setConfig({
      ...config,
      shapes: newShapes
    });
  };

  const moveShapeDown = (index) => {
    if (index === config.shapes.length - 1) return;
    
    const newShapes = [...config.shapes];
    [newShapes[index], newShapes[index + 1]] = [newShapes[index + 1], newShapes[index]];
    
    setConfig({
      ...config,
      shapes: newShapes
    });
  };

  const exportImage = () => {
    if (canvasRef.current) {
      canvasRef.current.exportImage();
    }
  };

  return (
    <div className="app">
      <Canvas ref={canvasRef} config={config} />
      <ControlPanel 
        config={config} 
        updateConfig={updateConfig}
        randomizeLayout={randomizeLayout}
        randomizeColors={randomizeColors}
        exportImage={exportImage}
        addShape={addShape}
        removeShape={removeShape}
        duplicateShape={duplicateShape}
        moveShapeUp={moveShapeUp}
        moveShapeDown={moveShapeDown}
      />
    </div>
  );
}

export default App;
