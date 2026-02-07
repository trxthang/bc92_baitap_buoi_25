import React, { useState } from 'react';
import './App.css';
import dataGlasses from './dataGlasses.json';

function App() {
  // State để lưu kính được chọn
  const [selectedGlass, setSelectedGlass] = useState(dataGlasses[0]);

  // Hàm xử lý sự kiện chọn kính
  const handleSelectGlass = (glass) => {
    setSelectedGlass(glass);
  };

  // Hàm import động hình ảnh kính
  const getGlassImage = (filename) => {
    try {
      return require(`./glassesImage/${filename}`);
    } catch (e) {
      return '';
    }
  };

  return (
    <div className="app">
      {/* Tiêu đề ứng dụng */}
      <h1 className="app-title">TRY GLASSES APP ONLINE</h1>

      {/* Phần hiển thị 2 người mẫu */}
      <div className="models-section">
        {/* Người mẫu trái - mặt gốc với card info */}
        <div className="model-box">
          <div className="model-wrapper">
            <img src={require('./glassesImage/model.jpg')} alt="model" className="model-face" />
          </div>
          <div className="model-label">
            <span>Model 1</span>
          </div>
        </div>

        {/* Người mẫu phải - với kính được chọn */}
        <div className="model-box">
          <div className="model-wrapper">
            <img src={require('./glassesImage/model.jpg')} alt="model" className="model-face" />
            {selectedGlass && (
              <img 
                src={getGlassImage(selectedGlass.url.split('/').pop())} 
                alt="selected glasses" 
                className="selected-glass" 
              />
            )}
            {/* Thông tin kính được chọn - nằm trên ảnh */}
            <div className="glass-info-overlay">
              <h3 className="selected-glass-name">{selectedGlass.name}</h3>
              <p className="selected-glass-price">Price: ${selectedGlass.price}</p>
              <p className="selected-glass-desc">{selectedGlass.desc}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Phần danh sách kính để chọn - trong khung trắng */}
      <div className="glasses-section">
        <div className="glasses-list">
          {dataGlasses.map((glass) => (
            <div 
              key={glass.id}
              className={`glass-item ${selectedGlass.id === glass.id ? 'active' : ''}`}
              onClick={() => handleSelectGlass(glass)}
            >
              <img 
                src={getGlassImage(glass.url.split('/').pop())} 
                alt={glass.name}
                className="glass-thumbnail"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
