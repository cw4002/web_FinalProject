const quizForm = document.getElementById('quiz-form');
const submitQuiz = document.getElementById('submit-quiz');
const result = document.getElementById('quiz-result');

const quizzes = {
    1: [
        { question: "Who wrote 'When Breath Becomes Air'?", choices: ["Paul Kalanithi", "Ocean Vuong", "Mieko Kawakami", "Bessel van der Kolk"], correct: 0 },
        { question: "What is the study of the brain and its functions called?", choices: ["Neurology", "Cardiology", "Dermatology", "Hematology"], correct: 0},
        { question: "Which organ is responsible for producing insulin?", choices: ["Liver", "Pancreas", "Gallbladder", "Kidney"], correct: 1 },
        { question: "What is the longest nerve in the human body?", choices: ["Optic nerve", "Vagus nerve", "Sciatic nerve", "Median nerve"], correct: 2},
        { question: "What was the author's profession?", choices: ["Cardiologist", "Oncologist", "Psychologist", "Neurosurgeon"], correct: 3}
    ],
    2: [
        { question: "Who wrote 'On Earth We're Briefly Gorgeous'?", choices: ["Paul Kalanithi", "Ocean Vuong", "Mieko Kawakami", "Timothy D. Snyder"], correct: 1 },
        { question: "What is a haiku?", choices: ["A Japanese poem with 3 lines", "A type of essay", "A form of fiction", "A musical composition"], correct: 0 },
        { question: "Which of these is NOT a poetic device?", choices: ["Metaphor", "Simile", "Hyperbole", "Algorithm"], correct: 3 },
        { question: "Who wrote the poem “The Road Not Taken”?", choices: ["Robert Frost", "Emily Dickinson", "Wait Whitman", "Sylvia Plath"], correct: 0 },
        { question: "What is the genre of 'On Earth We're Briefly Gorgeous'?", choices: ["Fiction", "Non-Fiction", "Biography", "Poetry"], correct: 0 }
        
    ],
    3: [
        { question: "Who wrote 'Breasts And Eggs'?", choices: ["Paul Kalanithi", "Ocean Vuong", "Mieko Kawakami", "Timothy D. Snyder"], correct: 2},
        { question: "What is the capital city of Japan?", choices: ["Kyoto", "Osaka", "Tokyo", "Nagoya"], correct: 2 },
        { question: "What is the most common writing system used in Japanese?", choices: ["Kanji", "Cyrillic", "Latin", "Greek"], correct: 0 },
        { question: "Which of these is a traditional Japanese garment?", choices: ["Sari", "Hanbok", "Kimono", "Cheongsam"], correct: 2 },
        { question: "What is the primary theme of this book?", choices: ["Women’s bodies and choices", "Overcoming poverty", "Philosophical reflections", "Political revolution"], correct: 0 }
        
    ],
    4: [
        { question: "Who wrote 'The Body Keeps The Score'?", choices: ["Paul Kalanithi", "Bessel van der Kolk", "Mieko Kawakami", "Timothy D. Snyder"], correct: 1},
        { question: "Which hormone is often referred to as the 'stress hormone'?", choices: ["Cortisol", "Dopamine", "Serotonin", "Adrenaline"], correct: 0 },
        { question: "What is the term for a persistent, irrational fear of something?", choices: ["Phobia", "Anxiety", "Depression", "Obsession"], correct: 0 },
        { question: "What is the fight-or-flight response?", choices: ["A body's reaction to danger", "A sleep cycle phase", "A method of meditation", "A breathing technique"], correct: 0 },
        { question: "What type of professional is the author?", choices: ["Neurosurgen", "Influencer", "Psychiatrist", "Actor"], correct: 2 }
        
    ],
    5: [
        { question: "Who wrote 'On Tyranny'?", choices: ["Paul Kalanithi", "Ocean Vuong", "Mieko Kawakami", "Timothy D. Snyder"], correct: 3},
        { question: "What is the term for a government ruled by a single person with absolute power?", choices: ["Democracy", "Monarchy", "Tyranny", "Republic"], correct: 2 },
        { question: "Which country is considered the birthplace of democracy?", choices: ["Italy", "Greece", "China", "Egypt"], correct: 1 },
        { question: "Which U.S. document starts with 'We the People'", choices: ["Declaration of Independence", "U.S. Constitution", "Gettysburg Address", "Bill of Rights"], correct: 1 },
        { question: "What is the genre of this book?", choices: ["Psychological thriller", "Poet", "Science", "Political history and advice"], correct: 3 },
        
    ],
    6: [
        { question: "Who wrote 'Wicked'?", choices: ["Mieko Kawakami", "Gregory Maguire", "J.R.R. Tolkien", "Timothy D. Snyder"], correct: 1},
        { question: "What is the primary setting of “Wicked”?", choices: ["Oz", "Middle-earth", "Hogwarts", "Narnia"], correct: 2 },
        { question: "“Wicked” is a retelling of which classic story?", choices: ["The Wizard of Oz", "Cinderella", "Alice in Wonderland", "PeterPan"], correct: 0 },
        { question: " In popular culture, which color is commonly associated with witches like Elphaba in “Wicked”?", choices: ["Red", "Yellow", "Blue", "Green"], correct: 3 },
        { question: "In the upcoming film adaptation of “Wicked,” which pop star will play Glinda the Good Witch?", choices: ["Lady Gaga", "Ariana Grande", "Talor Swift", "Billie Eilish"], correct: 1 },
        
    ],
    
};

// Get book ID from URL
const params = new URLSearchParams(window.location.search);
const bookId = parseInt(params.get("book_id"), 10);

// Show cart icon
function showCartIcon() {
    const cartIcon = document.createElement('a');
    cartIcon.href = 'shopping.html';
    cartIcon.innerHTML = '<img src="img/shopping-cart.svg" alt="Shopping Cart" style="width: 30px; height: auto; position: fixed; top: 10px; right: 10px;">';
    document.body.appendChild(cartIcon);
}
showCartIcon();

// Show notification
function showNotification(message) {
    // Check if a notification is already displayed
    if (document.querySelector(".notification")) return;
    
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.style.position = "fixed";
    notification.style.top = "0";
    notification.style.left = "0";
    notification.style.width = "100%";
    notification.style.padding = "5px";
    notification.style.backgroundColor = "orange"; 
    notification.style.color = "white";
    notification.style.textShadow = "2px 2px 5px rgba(0, 0, 0, 0.5)";
    notification.style.textAlign = "center";
    notification.style.fontSize = "1.2rem";
    notification.style.zIndex = "1000";
    notification.textContent = message;
    console.log(document.querySelector(".notification"));

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
        console.log("Redirecting to collection.html");
        window.location.href = "collection.html";
    }, 3000);
}

// Check if the user has already taken the quiz
const takenQuizzes = JSON.parse(localStorage.getItem("takenQuizzes")) || [];
if (takenQuizzes.includes(bookId)) {
    showNotification("You've already taken the quiz for this book! Retaking it won't change your discount.");
} else {
    // Mark quiz as taken after submission
    submitQuiz.addEventListener('click', () => {
        if (!takenQuizzes.includes(bookId)) {
            takenQuizzes.push(bookId);
            localStorage.setItem("takenQuizzes", JSON.stringify(takenQuizzes));
        }
    });
}

// Timer
let timer = 60;
const timerElement = document.createElement('p');
timerElement.id = 'timer';
timerElement.textContent = `Time Remaining: ${timer}s`;

// Progress tracker
let currentQuestionIndex = 0;
const progressElement = document.createElement('p');
progressElement.id = 'progress';

// Load quiz questions
if (!bookId || !quizzes[bookId]) {
    quizForm.innerHTML = '<p>No quiz available for this book!</p>';
} else {
    const questions = quizzes[bookId];
    quizForm.before(timerElement);
    quizForm.before(progressElement);

    const interval = setInterval(() => {
        timer--;
        timerElement.textContent = `Time Remaining: ${timer}s`;
        if (timer <= 0) {
            clearInterval(interval);
            submitQuiz.click();
        }
    }, 1000);

    // Render a question
    const renderQuestion = () => {
        const questionData = questions[currentQuestionIndex];
        progressElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
        quizForm.innerHTML = `
            <h3>Question ${currentQuestionIndex + 1}: ${questionData.question}</h3>
            ${questionData.choices
                .map((choice, index) => `
                    <label>
                        <input type="radio" name="answer" value="${index}">
                        ${choice}
                    </label><br>
                `)
                .join('')}
        `;
    };

    // Load first question
    renderQuestion();

    // Handle quiz submission
    submitQuiz.addEventListener('click', (e) => {
        e.preventDefault();
        clearInterval(interval);

        let score = 0;

        // Calculate the score
        questions.forEach((q, index) => {
            const selected = q.userAnswer;
            if (selected !== undefined && selected === q.correct) {
                score++;
            }
        });

        finishQuiz(score);
    });

    // Handle next question
    const nextButton = document.createElement('button');
    nextButton.textContent = 'Next Question';
    nextButton.classList.add('btn', 'btn-primary', 'm-2');
    quizForm.after(nextButton);

    // Hide the submit button initially
    submitQuiz.style.display = 'none';
    
    // Add a check for all questions being answered
    function areAllQuestionsAnswered(questions) {
        return questions.every(q => q.userAnswer !== undefined);
    }

    nextButton.addEventListener('click', () => {
        const selected = quizForm.querySelector('input[name="answer"]:checked');
        if (!selected) {
            alert('Please select an answer!');
            return;
        }

        questions[currentQuestionIndex].userAnswer = parseInt(selected.value, 10);

        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            renderQuestion();
        }

        // Check if all questions are answered and display the submit button
        if (areAllQuestionsAnswered(questions)) {
            nextButton.style.display = 'none';
            submitQuiz.style.display = 'inline-block';
        }
    });

    // Hide submit button initially
    submitQuiz.style.display = 'none';

    // Initial question rendering
    renderQuestion();
    
}

// Finish the quiz and display the result
function finishQuiz(score) {
    const discount = score === 5 ? 0.1 : score === 4 ? 0.05 : 0;
    const resultMessage = discount > 0
        ? `You scored ${score}/5. You've earned a ${discount * 100}% discount!`
        : `You scored ${score}/5. No discount earned.`;

    result.innerHTML = `<p>${resultMessage}</p>`;

    const quizScores = JSON.parse(localStorage.getItem('quizScores')) || {};
    quizScores[bookId] = score;
    localStorage.setItem('quizScores', JSON.stringify(quizScores));

    const takenQuizzes = JSON.parse(localStorage.getItem('takenQuizzes')) || [];
    takenQuizzes.push(bookId);
    localStorage.setItem('takenQuizzes', JSON.stringify(takenQuizzes));

    const addToCartButton = document.createElement('button');
    addToCartButton.textContent = 'Add to Cart';
    addToCartButton.classList.add('btn', 'btn-primary', 'm-2');
    addToCartButton.addEventListener('click', () => {
        addToCart(bookId, discount);
        showNotification('Book added to cart!');
    });

    const returnButton = document.createElement('button');
    returnButton.textContent = 'Return to Collection';
    returnButton.classList.add('btn', 'btn-secondary', 'm-2');
    returnButton.addEventListener('click', () => {
        window.location.href = 'collection.html';
    });

    result.appendChild(addToCartButton);
    result.appendChild(returnButton);
}

// Add a book to the cart
function addToCart(bookId, discount) {
    const books = [
        { id: 1, title: "When Breath Becomes Air", price: 12, image: "img/book1.jpeg" },
        { id: 2, title: "On Earth We're Briefly Gorgeous", price: 12, image: "img/book2.jpeg" },
        { id: 3, title: "Breast and Eggs", price: 15, image: "img/book3.jpeg" },
        { id: 4, title: "The Body Keeps the Score", price: 14, image: "img/book4.jpeg" },
        { id: 5, title: "On Tyranny", price: 13, image: "img/book5.jpeg" },
        { id: 6, title: "Wicked", price: 15, image: "img/book6.jpg" },
    ];

    const book = books.find(b => b.id === bookId);
    if (!book) return;

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === bookId);

    if (existingItem) {
        existingItem.quantity += 1;
        existingItem.discount = discount;
    } else {
        cart.push({ ...book, quantity: 1, discount });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
}