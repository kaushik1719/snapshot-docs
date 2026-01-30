import React, { useState } from 'react';
import Header from './components/UI/Header';
import Scanner from './components/Camera/Scanner';
import TextPanel from './components/OCR/TextPanel';
import ActionDocs from './components/UI/ActionDocs';
import { useOCR } from './hooks/useOCR';
import { exportPdf } from './utils/exportPdf';
import './App.css';

function App() {
  const [scannedImage, setScannedImage] = useState(null);
  const [extractedText, setExtractedText] = useState("");
  
  // We rename 'loading' to 'isProcessing' right here to avoid the red line!
  const { extractText, loading: isProcessing, progress } = useOCR();

  const handleCapture = async (imageData) => {
    setScannedImage(imageData);
    
    // Start the AI OCR process
    const text = await extractText(imageData);
    setExtractedText(text);
  };

  const handleReset = () => {
    setScannedImage(null);
    setExtractedText("");
  };

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-layout">
        {/* Left Section: Camera & Action Controls */}
        <section className="left-side">
          <Scanner onCapture={handleCapture} />
          
          <ActionDocs 
            onCapture={handleCapture} 
            isProcessing={isProcessing} 
          />
        </section>

        {/* Right Section: AI Results & PDF Export */}
        <section className="right-side">
          <TextPanel 
            text={extractedText} 
            setText={setExtractedText}
            loading={isProcessing}
            progress={progress}
            onExport={() => exportPdf(scannedImage, extractedText)}
            onReset={handleReset}
          />
        </section>
      </main>

      {/* Footer Branding */}
      <footer className="app-footer">
        <p>© 2026 Snapshot-Docs • Built for Privacy</p>
      </footer>
    </div>
  );
}

export default App;