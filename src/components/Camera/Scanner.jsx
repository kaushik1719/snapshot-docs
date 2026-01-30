import React, { useRef, useEffect, useState } from 'react';
import jscanify from '../../utils/jscanify.js'; 
import './Scanner.css';

const Scanner = ({ onCapture }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const scannerRef = useRef(null);
  const [isEngineReady, setIsEngineReady] = useState(false);

  useEffect(() => {
    // Initialize the scanning engine
    scannerRef.current = new jscanify();

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode: 'environment',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          // Important: wait for metadata to load to get dimensions
          videoRef.current.onloadedmetadata = () => {
            videoRef.current.play();
            setIsEngineReady(true);
            tick();
          };
        }
      } catch (err) {
        console.error("Camera access denied or error:", err);
        alert("Please allow camera access to use the scanner.");
      }
    }

    const tick = () => {
      if (!canvasRef.current || !videoRef.current || !scannerRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });

      // Match canvas size to actual video stream size
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        if (canvas.width !== video.videoWidth) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }

        // Check if OpenCV is ready on the window object
        if (window.cv && window.cv.Mat) {
          try {
            // Highlighting logic
            const resultCanvas = scannerRef.current.highlightPaper(video);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(resultCanvas, 0, 0, canvas.width, canvas.height);
          } catch (e) {
            // Fallback: Just show raw video if OpenCV fails a specific frame
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          }
        } else {
          // Fallback: If OpenCV isn't ready yet, show raw video
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        }
      }
      
      requestAnimationFrame(tick);
    };

    startCamera();

    return () => {
      // Cleanup: stop camera stream when component unmounts
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const captureImage = () => {
    if (scannerRef.current && videoRef.current && window.cv) {
      // Extract the paper (Perspective Transform)
      const paper = scannerRef.current.extractPaper(videoRef.current, 800, 1100);
      if (paper) {
        onCapture(paper.toDataURL('image/png'));
      } else {
        // If detection fails, capture the raw frame instead of doing nothing
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = videoRef.current.videoWidth;
        tempCanvas.height = videoRef.current.videoHeight;
        tempCanvas.getContext('2d').drawImage(videoRef.current, 0, 0);
        onCapture(tempCanvas.toDataURL('image/png'));
      }
    }
  };

  return (
    <div className="scanner-view glass">
      {/* Hidden video element provides the data source */}
      <video 
        ref={videoRef} 
        playsInline 
        muted 
        style={{ display: 'none' }} 
      />
      
      {/* Visual Canvas */}
      <canvas ref={canvasRef} className="live-canvas" />
      
      {!isEngineReady && (
        <div className="scanner-loading">
          <div className="spinner"></div>
          <p>Waking up Camera...</p>
        </div>
      )}

      <div className="scan-overlay">
        <div className="scan-line"></div>
      </div>

      <button 
        className="capture-btn" 
        onClick={captureImage}
        disabled={!isEngineReady}
      >
        <div className="inner-circle" />
      </button>
    </div>
  );
};

export default Scanner;