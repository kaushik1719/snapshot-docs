import { jsPDF } from "jspdf";

export const exportPdf = (image, text) => {
  const doc = new jsPDF();
  
  // Page 1: The Scanned Image
  doc.text("Scanned Document", 10, 10);
  doc.addImage(image, 'PNG', 10, 20, 180, 240);
  
  // Page 2: The Extracted Text
  doc.addPage();
  doc.text("Extracted Content", 10, 10);
  doc.setFontSize(10);
  const splitText = doc.splitTextToSize(text, 180);
  doc.text(splitText, 10, 20);
  
  doc.save("SnapshotDoc_Export.pdf");
};