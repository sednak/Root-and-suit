
// ==========================================
// ROOT AND SUIT - PLANT CARE REMINDER
// ==========================================

// Store reminder timer IDs
let wateringTimer = null;
let fertilizingTimer = null;


// ------------------------------------------
// 1. PLANT CARE REMINDER FEATURE
// ------------------------------------------

const reminderForm = document.getElementById('reminderForm');

if (reminderForm) {

    reminderForm.addEventListener('submit', async function(e) {

        e.preventDefault();

        const plantName = document.getElementById('plantName').value.trim();
        const wateringFreq = Number(document.getElementById('wateringFreq').value);
        const fertilizingFreq = Number(document.getElementById('fertilizingFreq').value);

        const reminderOutput = document.getElementById('reminderOutput');

        // Validate reminder details
        if (
            !plantName ||
            !Number.isFinite(wateringFreq) ||
            !Number.isFinite(fertilizingFreq) ||
            wateringFreq <= 0 ||
            fertilizingFreq <= 0
        ) {
            reminderOutput.textContent = 'Please enter valid plant care details.';
            return;
        }

        // Clear previous reminder schedules
        clearInterval(wateringTimer);
        clearInterval(fertilizingTimer);

        wateringTimer = null;
        fertilizingTimer = null;

        // Check browser notification support
        if (!('Notification' in window)) {
            reminderOutput.innerHTML = `
                <h3>Reminder Set for ${escapeHTML(plantName)}</h3>
                <p>Water every ${wateringFreq} day(s).</p>
                <p>Fertilize every ${fertilizingFreq} day(s).</p>
                <p>Your browser does not support notifications.</p>
            `;
            return;
        }

        // Request notification permission if needed
        let permission = Notification.permission;

        if (permission === 'default') {
            permission = await Notification.requestPermission();
        }

        // Calculate reminder intervals
        const wateringInterval = wateringFreq * 24 * 60 * 60 * 1000;
        const fertilizingInterval = fertilizingFreq * 24 * 60 * 60 * 1000;

        // Calculate next reminder dates
        let nextWatering = new Date(Date.now() + wateringInterval);
        let nextFertilizing = new Date(Date.now() + fertilizingInterval);

        // Display reminder details
        reminderOutput.innerHTML = `
            <h3>Reminder Set for ${escapeHTML(plantName)}</h3>

            <p>Water every ${wateringFreq} day(s).</p>
            <p>Fertilize every ${fertilizingFreq} day(s).</p>

            <p>
                <strong>Next watering:</strong>
                <span id="nextWatering">${nextWatering.toLocaleString()}</span>
            </p>

            <p>
                <strong>Next fertilizing:</strong>
                <span id="nextFertilizing">${nextFertilizing.toLocaleString()}</span>
            </p>

            <p>Your plant care reminders have been set!</p>

            <p id="notificationStatus"></p>
        `;

        const notificationStatus = document.getElementById('notificationStatus');

        // If notification permission is granted
        if (permission === 'granted') {

            notificationStatus.textContent =
                'Notifications enabled successfully!';

            // Watering reminder
            wateringTimer = setInterval(function() {

                new Notification('Root and Suit 🌱', {
                    body: `Time to water your ${plantName}! Keep your plant healthy.`,
                    tag: 'watering-' + plantName
                });

                // Calculate next watering date
                nextWatering = new Date(Date.now() + wateringInterval);

                const wateringDisplay = document.getElementById('nextWatering');

                if (wateringDisplay) {
                    wateringDisplay.textContent = nextWatering.toLocaleString();
                }

            }, wateringInterval);


            // Fertilizing reminder
            fertilizingTimer = setInterval(function() {

                new Notification('Root and Suit 🌿', {
                    body: `Time to fertilize your ${plantName}! Give it the nutrients it needs.`,
                    tag: 'fertilizing-' + plantName
                });

                // Calculate next fertilizing date
                nextFertilizing = new Date(Date.now() + fertilizingInterval);

                const fertilizingDisplay = document.getElementById('nextFertilizing');

                if (fertilizingDisplay) {
                    fertilizingDisplay.textContent = nextFertilizing.toLocaleString();
                }

            }, fertilizingInterval);


            // Confirmation notification
            new Notification('Root and Suit 🌱', {
                body: `Your plant care reminders have been set for ${plantName}!`
            });

        } else {

            notificationStatus.textContent =
                'Please allow notifications in your browser settings to receive plant care reminders.';

        }

    });

}


// Safely display plant names in reminder HTML
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entities[character];
    });
}


// ------------------------------------------
// 2. GREEN CAPSULE QUIZ FEATURE
// ------------------------------------------

const quizData = [

    {
        question: 'What is the scientific name for the sunflower?',

        options: [
            'Helianthus annuus',
            'Solanum lycopersicum',
            'Pisum sativum'
        ],

        answer: 'Helianthus annuus'
    },

    {
        question: 'Which plant is known as the "Mother-in-law\'s Tongue"?',

        options: [
            'Cactus',
            'Sansevieria',
            'Aloe Vera'
        ],

        answer: 'Sansevieria'
    }

    // More questions can be added here

];

let currentQuestionIndex = 0;


// Load quiz question
function loadQuiz() {

    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const nextBtn = document.getElementById('nextQuestionBtn');
    const feedback = document.getElementById('answerFeedback');

    const currentQuestion = quizData[currentQuestionIndex];

    quizQuestion.textContent = currentQuestion.question;

    quizOptions.innerHTML = '';

    feedback.textContent = '';
    feedback.className = '';

    currentQuestion.options.forEach(function(option) {

        const button = document.createElement('button');

        button.textContent = option;

        button.addEventListener('click', function() {
            checkAnswer(option, currentQuestion.answer);
        });

        quizOptions.appendChild(button);

    });

    nextBtn.disabled = true;
    nextBtn.style.display = 'inline-block';

}


// Check selected answer
function checkAnswer(selected, correct) {

    const nextBtn = document.getElementById('nextQuestionBtn');
    const quizOptions = document.getElementById('quizOptions');
    const feedback = document.getElementById('answerFeedback');

    // Disable all options after selection
    const buttons = quizOptions.querySelectorAll('button');

    buttons.forEach(function(button) {
        button.disabled = true;
    });

    // Display feedback inside the webpage
    if (selected === correct) {

        feedback.textContent = 'Correct! Well done!';
        feedback.className = 'correct';

    } else {

        feedback.textContent =
            'Incorrect! The correct answer is: ' + correct;

        feedback.className = 'incorrect';

    }

    // Enable Next Question button
    nextBtn.disabled = false;

}


// Start quiz
function startQuiz() {

    currentQuestionIndex = 0;

    loadQuiz();

    document.getElementById('quiz').style.display = 'block';
    document.getElementById('home').style.display = 'none';
    document.getElementById('description').style.display = 'none';

}


// Support both original buttons with the same ID
document.querySelectorAll('#startQuizBtn').forEach(function(button) {

    button.addEventListener('click', startQuiz);

});


// Next question button
const nextQuestionBtn = document.getElementById('nextQuestionBtn');

if (nextQuestionBtn) {

    nextQuestionBtn.addEventListener('click', function() {

        currentQuestionIndex++;

        if (currentQuestionIndex < quizData.length) {

            loadQuiz();

        } else {

            // Display quiz completion inside the page
            document.getElementById('quizQuestion').textContent =
                'Congratulations! You have completed the Green Capsule Quiz!';

            document.getElementById('quizOptions').innerHTML = '';

            document.getElementById('answerFeedback').textContent =
                'Thank you for learning with Root and Suit!';

            document.getElementById('answerFeedback').className = 'correct';

            this.style.display = 'none';

        }

    });

}


// ------------------------------------------
// 3. PLANT REMINDER SECTION NAVIGATION
// ------------------------------------------

const startReminderBtn = document.getElementById('startReminderBtn');

if (startReminderBtn) {

    startReminderBtn.addEventListener('click', function() {

        document.getElementById('reminder').style.display = 'block';

        document.getElementById('home').style.display = 'none';

        document.getElementById('description').style.display = 'none';

        document.getElementById('reminder').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

    });

}


// ------------------------------------------
// 4. DESCRIPTION NAVIGATION
// ------------------------------------------

document.querySelectorAll('a[href="#description"]').forEach(function(link) {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const description = document.getElementById('description');

        if (description) {

            description.style.display = 'block';

            description.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });

});




