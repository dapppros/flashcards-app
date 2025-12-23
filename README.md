# PDF Flashcards App

This is a simple and easy-to-use flashcards application that allows you to study from your own PDF files. You can import a PDF with a specific format, and the application will generate a deck of flashcards for you to study.

## Features

- **Import from PDF:** Easily import your flashcards from a PDF file.
- **Interactive Flashcards:** Click on a card to flip it and see the answer.
- **Deck Navigation:** Navigate through your deck with "First", "Previous", "Next", and "Last" buttons.
- **Duplicate Prevention:** The application automatically prevents duplicate cards from being added to your deck.

## Getting Started

To get started with this application, you need to have Node.js and npm installed on your machine.

1.  **Clone the repository:**
    ```sh
    git clone <repository-url>
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd flashcards-app
    ```

3.  **Install dependencies:**
    ```sh
    npm install
    ```

4.  **Run the application:**
    ```sh
    npm start
    ```
    This will open the application in your default browser at `http://localhost:3000`.

## How to Use

1.  **Prepare your PDF:**
    Make sure your PDF file is formatted correctly. Each flashcard should have the following structure:
    ```
    Flashcard [Card Number]
    Front: [Your Question]
    Back: [Your Answer]
    Textbook Page: [Page Number]
    Verification Snippet: [Snippet]
    ```

2.  **Import your PDF:**
    - Click on the "Import from PDF" button.
    - Select the PDF file from your computer.
    - The application will automatically parse the file and load the flashcards.

3.  **Study your flashcards:**
    - Click on the card to flip it and see the answer.
    - Use the navigation buttons to move through the deck.

## Built With

- [React](https://reactjs.org/) - The web framework used.
- [Bootstrap](https://getbootstrap.com/) - For styling.
- [pdf.js](https://mozilla.github.io/pdf.js/) - For parsing PDF files.