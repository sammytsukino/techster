import React from 'react';
import './ControlPanel.css';

const ControlPanel = ({ config, updateConfig, randomizeLayout, randomizeColors, exportImage, addShape, removeShape, duplicateShape, moveShapeUp, moveShapeDown }) => {
  const handleFormatChange = (format) => {
    updateConfig({ format });
  };

  const handleColorChange = (color) => {
    updateConfig({ canvasColor: color });
  };

  const handleShapeChange = (index, field, value) => {
    const newShapes = [...config.shapes];
    newShapes[index] = { ...newShapes[index], [field]: value };
    updateConfig({ shapes: newShapes });
  };

  const handleGradientColorChange = (shapeIndex, stopIndex, color) => {
    const newShapes = [...config.shapes];
    newShapes[shapeIndex].colors.stops[stopIndex].color = color;
    updateConfig({ shapes: newShapes });
  };

  return (
    <div className="control-panel">
      <div className="panel-header">
        <h1>Techster</h1>
        <p className="subtitle">Generative Tool</p>
      </div>

      <div className="section">
        <div className="format-buttons">
          <button 
            className={config.format === 'square' ? 'active' : ''}
            onClick={() => handleFormatChange('square')}
          >
            Square
          </button>
          <button 
            className={config.format === 'instagram' ? 'active' : ''}
            onClick={() => handleFormatChange('instagram')}
          >
            Instagram
          </button>
        </div>
        <div className="format-buttons">
          <button 
            className={config.format === 'portrait' ? 'active' : ''}
            onClick={() => handleFormatChange('portrait')}
          >
            Portrait
          </button>
          <button 
            className={config.format === 'landscape' ? 'active' : ''}
            onClick={() => handleFormatChange('landscape')}
          >
            Landscape
          </button>
        </div>
      </div>

      <div className="section">
        <h3>Magic buttons</h3>
        <button className="magic-button" onClick={randomizeLayout}>
          Random layout + colors
        </button>
        <button className="magic-button" onClick={randomizeLayout}>
          Random layout
        </button>
        <button className="magic-button" onClick={randomizeColors}>
          Random colors
        </button>
        <button className="magic-button export-button" onClick={exportImage}>
          Export PNG
        </button>
      </div>

      <div className="section">
        <h3>Animation</h3>
        <div className="control-group">
          <label>Duration</label>
          <select 
            value={config.animation.duration}
            onChange={(e) => updateConfig({ 
              animation: { ...config.animation, duration: parseInt(e.target.value) }
            })}
          >
            <option value="3">3s</option>
            <option value="5">5s</option>
            <option value="7">7s</option>
            <option value="10">10s</option>
          </select>
        </div>
        <div className="control-group">
          <label>Mode</label>
          <select 
            value={config.animation.mode}
            onChange={(e) => updateConfig({ 
              animation: { ...config.animation, mode: e.target.value }
            })}
          >
            <option value="slide">Slide</option>
            <option value="fade">Fade</option>
            <option value="zoom">Zoom</option>
          </select>
        </div>
        <div className="control-group">
          <label>Direction</label>
          <select 
            value={config.animation.direction}
            onChange={(e) => updateConfig({ 
              animation: { ...config.animation, direction: e.target.value }
            })}
          >
            <option value="left">Left</option>
            <option value="right">Right</option>
            <option value="up">Up</option>
            <option value="down">Down</option>
          </select>
        </div>
        <div className="preview-buttons">
          <button className="preview-btn">Play</button>
          <button className="preview-btn">Stop</button>
        </div>
      </div>

      <div className="section">
        <h3>Colors</h3>
        <div className="control-group">
          <label>Canvas color</label>
          <div className="color-input-group">
            <input 
              type="color" 
              value={config.canvasColor}
              onChange={(e) => handleColorChange(e.target.value)}
            />
            <input 
              type="text" 
              value={config.canvasColor}
              onChange={(e) => handleColorChange(e.target.value)}
              className="color-text"
            />
          </div>
        </div>
        
        <div className="control-group">
          <label>Columns gap</label>
          <select 
            value={config.columnGap}
            onChange={(e) => updateConfig({ columnGap: e.target.value })}
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="big">Big</option>
          </select>
        </div>
      </div>

      <div className="section shapes-section">
        <h3>Master component</h3>
        <div className="tabs">
          <button className="tab active">Column 1</button>
          <button className="tab">Column 2</button>
        </div>

        <div className="shapes-header">
          <p className="shapes-count">{config.shapes.length} filas</p>
          <button className="add-shape-btn" onClick={addShape}>
            + Añadir Fila
          </button>
        </div>

        {config.shapes.map((shape, index) => (
          <div key={index} className="shape-config">
            <div className="shape-header">
              <div className="shape-title-group">
                <h4>Row_{index + 1}</h4>
                <div className="shape-move-buttons">
                  <button 
                    className="shape-move-btn"
                    onClick={() => moveShapeUp(index)}
                    disabled={index === 0}
                    title="Mover arriba"
                  >
                    ▲
                  </button>
                  <button 
                    className="shape-move-btn"
                    onClick={() => moveShapeDown(index)}
                    disabled={index === config.shapes.length - 1}
                    title="Mover abajo"
                  >
                    ▼
                  </button>
                </div>
              </div>
              <div className="shape-actions">
                <button 
                  className="shape-action-btn duplicate"
                  onClick={() => duplicateShape(index)}
                  title="Duplicar"
                >
                  ∆
                </button>
                <button 
                  className="shape-action-btn delete"
                  onClick={() => removeShape(index)}
                  title="Eliminar"
                  disabled={config.shapes.length <= 1}
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="control-group">
              <label>Shape</label>
              <select 
                value={shape.type}
                onChange={(e) => handleShapeChange(index, 'type', e.target.value)}
              >
                <optgroup label="Rectangles">
                  <option value="rect_1">Rect_1</option>
                  <option value="rect_2">Rect_2</option>
                  <option value="rect_3">Rect_3</option>
                  <option value="rect_4">Rect_4</option>
                  <option value="rect_5">Rect_5</option>
                  <option value="rect_6">Rect_6</option>
                  <option value="rect_7">Rect_7</option>
                  <option value="rect_8">Rect_8</option>
                </optgroup>
                <optgroup label="Domes">
                  <option value="dome_1">Dome_1</option>
                  <option value="dome_2">Dome_2</option>
                  <option value="dome_3">Dome_3 (Inverted)</option>
                </optgroup>
                <optgroup label="Circles & Ovals">
                  <option value="circle_1">Circle_1</option>
                  <option value="circle_2">Circle_2</option>
                  <option value="oval_1">Oval_1</option>
                  <option value="oval_2">Oval_2</option>
                </optgroup>
                <optgroup label="Other">
                  <option value="triangle_1">Triangle_1</option>
                  <option value="lines_vertical">Vertical Lines</option>
                  <option value="rounded_rect_1">Rounded Rect_1</option>
                  <option value="rounded_rect_2">Rounded Rect_2</option>
                </optgroup>
              </select>
            </div>
            <div className="control-group">
              <label>Ratio</label>
              <select 
                value={shape.ratio}
                onChange={(e) => handleShapeChange(index, 'ratio', e.target.value)}
              >
                <option value="stretch">Stretch</option>
                <option value="10%">10%</option>
                <option value="15%">15%</option>
                <option value="20%">20%</option>
                <option value="25%">25%</option>
                <option value="30%">30%</option>
                <option value="35%">35%</option>
                <option value="40%">40%</option>
                <option value="50%">50%</option>
                <option value="60%">60%</option>
                <option value="original">Original</option>
              </select>
            </div>

            <div className="gradient-config">
              <label>Gradient Stops</label>
              {shape.colors.stops.map((stop, stopIndex) => (
                <div key={stopIndex} className="color-stop">
                  <span>Stop {stopIndex + 1}</span>
                  <div className="color-input-group">
                    <input 
                      type="color" 
                      value={stop.color}
                      onChange={(e) => handleGradientColorChange(index, stopIndex, e.target.value)}
                    />
                    <input 
                      type="text" 
                      value={stop.color}
                      onChange={(e) => handleGradientColorChange(index, stopIndex, e.target.value)}
                      className="color-text"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="footer">
        <p>Concept & Design: Alan Moulió & Irisi Lei</p>
        <p>UI & Code: @leanmendoza</p>
      </div>
    </div>
  );
};

export default ControlPanel;
