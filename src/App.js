import React, { useState, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import './App.css';

// Set up the worker source for pdf.js
pdfjsLib.GlobalWorkerOptions.workerSrc = `/pdf.worker.min.mjs`;

const sampleCards = [
  {
    front: 'What is anatomy?',
    back: 'The scientific study of the body’s structures.',
  },
  {
    front: 'What is physiology?',
    back: 'The scientific study of how body structures function together.',
  },
  {
    front: 'What is homeostasis?',
    back: 'The maintenance of steady internal conditions in living organisms.',
  },
];

function App() {
  const [cards, setCards] = useState(sampleCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const parseTextToCards = useCallback((text) => {
    const newCards = [];
    const cardBlocks = text.split(/Flashcard \d+/).filter(block => block.trim().length > 0);

    cardBlocks.forEach(block => {
      const frontMatch = block.match(/Front:([\s\S]*?)Back:/);
      const backMatch = block.match(/Back:([\s\S]*?)Textbook Page:/);

      if (frontMatch && backMatch) {
        const front = frontMatch[1].trim();
        const back = backMatch[1].trim();

        // Prevent duplicates
        if (front && back && !cards.some(card => card.front === front)) {
          newCards.push({ front, back });
        }
      }
    });

    return newCards;
  }, [cards]);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const typedArray = new Uint8Array(e.target.result);
        const pdf = await pdfjsLib.getDocument(typedArray).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          fullText += textContent.items.map(item => item.str).join(' ') + '\n';
        }
        
        const newCards = parseTextToCards(fullText);
        if (newCards.length > 0) {
          setCards(prevCards => [...prevCards, ...newCards]);
          setCurrentIndex(0);
          setIsFlipped(false);
        }
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % cards.length);
    setIsFlipped(false);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + cards.length) % cards.length);
    setIsFlipped(false);
  };
  
  const handleFirst = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleLast = () => {
    setCurrentIndex(cards.length - 1);
    setIsFlipped(false);
  };


  return (
    <div className="App container">
      <h1 className="my-4 text-center">Flashcards App</h1>

      <div className="import-section my-4">
        <div className="input-group">
            <input type="file" className="form-control" id="fileInput" onChange={handleFileUpload} accept=".pdf" />
            <label className="input-group-text" htmlFor="fileInput">Import from PDF</label>
        </div>
      </div>

      {cards.length > 0 ? (
        <>
          <div className="flashcard-container" onClick={handleFlip}>
            <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
              <div className="flashcard-face">
                {cards[currentIndex]?.front}
              </div>
              <div className="flashcard-back">
                {cards[currentIndex]?.back}
              </div>
            </div>
          </div>
          
          <p className="text-center mt-3">{`Card ${currentIndex + 1} of ${cards.length}`}</p>

          <div className="navigation-buttons mt-3">
            <button className="btn btn-secondary" onClick={handleFirst} disabled={currentIndex === 0}>First</button>
            <button className="btn btn-primary" onClick={handlePrev} disabled={currentIndex === 0}>Previous</button>
            <button className="btn btn-primary" onClick={handleNext} disabled={currentIndex === cards.length - 1}>Next</button>
            <button className="btn btn-secondary" onClick={handleLast} disabled={currentIndex === cards.length - 1}>Last</button>
          </div>
        </>
      ) : (
        <div className="text-center p-5 border rounded bg-light">
          <p>No flashcards loaded.</p>
          <p>Please import a PDF file to begin.</p>
        </div>
      )}
    </div>
  );
}

export default App;