# 🛡️ Snapshot-Docs: Privacy-First Document Scanner

**Snapshot-Docs** is a professional-grade, browser-native document digitization tool. It enables users to scan documents, detect edges in real-time, perform OCR (Optical Character Recognition), and export to PDF—**without any data ever leaving the user's device.**

![Snapshot-Docs Banner](https://img.shields.google.com/badge/Privacy-100%25%20Offline-brightgreen?style=for-the-badge)
![React](https://img.shields.google.com/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![OpenCV](https://img.shields.google.com/badge/OpenCV-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white)

---

## 🚀 Key Features

* **Real-time Edge Detection**: Uses computer vision to identify document boundaries in the live camera feed.
* **Local OCR Engine**: Extracts text directly in the browser using Tesseract.js (WebWorkers).
* **Privacy-First Architecture**: Zero server uploads. Ideal for sensitive ID cards, receipts, and personal notes.
* **Perspective Correction**: Automatically "flattens" and crops documents for a professional scan look.
* **Glassmorphic UI**: High-end, responsive design optimized for both Mobile and Desktop.

---

## 🛠️ Technical Architecture

This project leverages advanced browser APIs and WebAssembly (Wasm) to perform tasks traditionally reserved for backend servers.



### Tech Stack
* **Frontend**: React.js (Hooks, Context)
* **Vision Engine**: OpenCV.js (WebAssembly) via `jscanify`
* **OCR**: Tesseract.js (Local Language Trained Data)
* **Styling**: Pure CSS Modules (Glassmorphism + Framer Motion)
* **Document Generation**: jsPDF

---

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/snapshot-docs.git](https://github.com/YOUR_USERNAME/snapshot-docs.git)
   cd snapshot-docs