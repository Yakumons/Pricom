const questionsModule1 = [
    {
        question: "What is signal noise?",
        options: ["A desired signal", "Unwanted interference that degrades a communication signal", "A type of radio wave", "A digital pulse"],
        answer: 1
    },
    {
        question: "Which type of noise comes from sources that cannot be controlled by humans?",
        options: ["Internal Noise", "External Noise", "Thermal Noise", "Shot Noise"],
        answer: 1
    },
    {
        question: "What is an example of industrial noise?",
        options: ["Lightning", "Sun radiation", "Automotive ignition systems", "Electrons in a conductor"],
        answer: 2
    },
    {
        question: "What is atmospheric noise also known as?",
        options: ["White noise", "Static", "Flicker noise", "Shot noise"],
        answer: 1
    },
    {
        question: "What causes extraterrestrial noise from the sun?",
        options: ["Lightning", "Solar radiation in a broad noise spectrum", "Electric motors", "Semiconductor variations"],
        answer: 1
    },
    {
        question: "What is internal noise?",
        options: ["Noise from space", "Noise from electronic components in a receiver", "Noise from manufacturing equipment", "Noise from the atmosphere"],
        answer: 1
    },
    {
        question: "What is thermal noise caused by?",
        options: ["Random motion of free electrons due to heat", "Non-linear circuits", "Transit time of electrons", "Variations in resistance"],
        answer: 0
    },
    {
        question: "What is thermal noise also known as?",
        options: ["Shot Noise", "White Noise", "Flicker Noise", "Transit-Time Noise"],
        answer: 1
    },
    {
        question: "What is semiconductor noise?",
        options: ["Noise from heat", "Noise from diodes and transistors", "Noise from lightning", "Noise from the sun"],
        answer: 1
    },
    {
        question: "What is shot noise?",
        options: ["Random paths of current carriers", "Variations in transit time", "Inverse proportional to frequency", "New signals from non-linear circuits"],
        answer: 0
    },
    {
        question: "What is flicker noise also known as?",
        options: ["White noise", "1/f noise", "Shot noise", "Transit-time noise"],
        answer: 1
    },
    {
        question: "What is intermodulation distortion?",
        options: ["Noise from heat", "New signals and harmonics from circuit nonlinearities", "Noise from space", "Noise from manufacturing"],
        answer: 1
    },
    {
        question: "What does SNR stand for?",
        options: ["Signal-to-Noise Ratio", "Signal Noise Reduction", "System Noise Ratio", "Static Noise Ratio"],
        answer: 0
    },
    {
        question: "What is the formula for SNR in terms of voltage?",
        options: ["SNR = Ps/Pn", "SNR = Vs/Vn", "SNR = Vs + Vn", "SNR = Ps - Pn"],
        answer: 1
    },
    {
        question: "What is noise factor (NR)?",
        options: ["Ratio of signal power to noise power", "Ratio of S/N at input to S/N at output", "Ratio of voltage to power", "Ratio of bandwidth to frequency"],
        answer: 1
    },
    {
        question: "What is noise figure (NF)?",
        options: ["Noise factor in decibels", "Signal strength in dBm", "Bandwidth in kHz", "Shape factor ratio"],
        answer: 0
    },
    {
        question: "What is distortion?",
        options: ["Unwanted interference", "Alteration of the waveform of a signal", "Random frequencies", "Binary pulses"],
        answer: 1
    },
    {
        question: "How does noise affect analog signals?",
        options: ["It only affects digital signals", "It degrades the signal", "It improves clarity", "It adds desired frequencies"],
        answer: 1
    },
    {
        question: "Why is more noise needed to affect digital signals?",
        options: ["They use analog waves", "They use binary pulses", "They have no interference", "They amplify noise"],
        answer: 1
    },
    {
        question: "What is an example of noise in AM/FM radio?",
        options: ["Desired signal", "Hiss or static", "Digital bits", "Binary pulses"],
        answer: 1
    },
    {
        question: "What is 'snow' on a black-and-white TV?",
        options: ["Desired picture", "Noise", "Signal strength", "Digital pixels"],
        answer: 1
    },
    {
        question: "What is 'confetti' on a colored TV?",
        options: ["Desired colors", "Noise", "Signal modulation", "Binary data"],
        answer: 1
    },
    {
        question: "What are transients in industrial noise?",
        options: ["Steady currents", "Momentary bursts of energy", "Constant voltages", "Desired signals"],
        answer: 1
    },
    {
        question: "What causes gas-filled lights to produce noise?",
        options: ["They are linear", "They switch high voltages/currents", "They have low resistance", "They block signals"],
        answer: 1
    },
    {
        question: "What is the frequency impact of atmospheric noise?",
        options: ["Above 30 MHz", "Below 30 MHz", "At 1 GHz", "At 10 MHz"],
        answer: 1
    },
    {
        question: "What is the 11-year cycle of solar noise?",
        options: ["Peak noise every year", "Repeatable cycle with intense noise at peak", "No cycle", "Daily variation"],
        answer: 1
    },
    {
        question: "What frequency range does cosmic noise affect?",
        options: ["1-10 MHz", "10 MHz to 1.5 GHz", "Above 1.5 GHz", "Below 1 MHz"],
        answer: 1
    },
    {
        question: "What is Johnson noise?",
        options: ["Shot noise", "Thermal noise", "Flicker noise", "Transit-time noise"],
        answer: 1
    },
    {
        question: "What is pink noise?",
        options: ["Infinite bandwidth noise", "Filtered white noise", "Shot noise", "Flicker noise"],
        answer: 1
    },
    {
        question: "What causes transit-time noise?",
        options: ["Heat", "Transit time same as signal frequency", "Resistance variations", "Non-linear circuits"],
        answer: 1
    },
    {
        question: "What is the formula for NF?",
        options: ["NF = 10 log NR", "NF = NR / 10", "NF = log NR", "NF = 10 * NR"],
        answer: 0
    },
    {
        question: "How does distortion differ from noise?",
        options: ["It fully affects the signal", "It does not fully affect the signal", "It is always desirable", "It adds frequencies"],
        answer: 1
    },
    {
        question: "What is an example of desirable distortion?",
        options: ["Garbled sounds", "Dolby system for noise reduction", "Hiss in radio", "Snow on TV"],
        answer: 1
    }
];

const questionsModule2 = [
    {
        question: "What is selectivity in a radio receiver?",
        options: ["The ability to amplify signals", "The ability to identify and select a desired signal", "The ability to generate noise", "The ability to distort signals"],
        answer: 1
    },
    {
        question: "How is selectivity achieved in a receiver?",
        options: ["Using tuned circuits like LC circuits", "By increasing noise", "By reducing gain", "By adding distortion"],
        answer: 0
    },
    {
        question: "What is the quality factor (Q) in a tuned circuit?",
        options: ["The bandwidth", "The resonant frequency", "The steepness of attenuation", "The signal strength"],
        answer: 2
    },
    {
        question: "What is the bandwidth formula for a tuned circuit?",
        options: ["BW = fr * Q", "BW = fr / Q", "BW = fr + Q", "BW = fr - Q"],
        answer: 1
    },
    {
        question: "What is the shape factor?",
        options: ["Ratio of 60-dB bandwidth to 6-dB bandwidth", "Ratio of signal to noise", "Ratio of gain to loss", "Ratio of frequency to time"],
        answer: 0
    },
    {
        question: "What is sensitivity in a radio receiver?",
        options: ["The ability to reject noise", "The ability to pick up weak signals", "The ability to modulate signals", "The ability to filter frequencies"],
        answer: 1
    },
    {
        question: "What affects the sensitivity of a receiver?",
        options: ["Only gain", "Only SNR", "Overall gain and SNR", "Only bandwidth"],
        answer: 2
    },
    {
        question: "What does MDS stand for?",
        options: ["Maximum Discernible Signal", "Minimum Discernible Signal", "Modulated Digital Signal", "Measured Data Signal"],
        answer: 1
    },
    {
        question: "What is MDS expressed in?",
        options: ["Volts", "Watts", "dBm", "Hz"],
        answer: 2
    },
    {
        question: "What is the formula for dBm?",
        options: ["10 log(P / 1 mW)", "20 log(V / 1 V)", "P / R", "V^2 / R"],
        answer: 0
    },
    {
        question: "What is radio emission code designation?",
        options: ["A code for noise types", "A code with letter, number, and subscript for modulation and information", "A formula for SNR", "A type of distortion"],
        answer: 1
    },
    {
        question: "What does the capital letter in emission code define?",
        options: ["Bandwidth", "Modulation type", "Information type", "Multiplexing"],
        answer: 1
    },
    {
        question: "What does the number in emission code define?",
        options: ["Bandwidth", "Modulation type", "Transmitted information type", "Multiplexing"],
        answer: 2
    },
    {
        question: "What is ITU Emission Designation?",
        options: ["A system for describing signals with bandwidth, modulation, etc.", "A type of noise", "A receiver sensitivity measure", "A distortion effect"],
        answer: 0
    },
    {
        question: "What is the bandwidth designator format?",
        options: ["BBBB", "123 45", "Three digits and a letter", "Capital letter only"],
        answer: 2
    },
    {
        question: "What is the resonant frequency (fr) in BW formula?",
        options: ["Bandwidth", "Quality factor", "The frequency at which circuit resonates", "Attenuation level"],
        answer: 2
    },
    {
        question: "What happens if Q is increased in a tuned circuit?",
        options: ["Bandwidth increases", "Bandwidth narrows", "Frequency shifts", "Gain reduces"],
        answer: 1
    },
    {
        question: "What is skirt selectivity?",
        options: ["The center of the curve", "The sides of the response curve", "The peak of the curve", "The noise level"],
        answer: 1
    },
    {
        question: "What is used to achieve improved selectivity?",
        options: ["Only LC circuits", "Cascading circuits or crystal/ceramic filters", "Increasing noise", "Reducing gain"],
        answer: 1
    },
    {
        question: "What is the ideal receiver selectivity curve?",
        options: ["Gradual attenuation", "Perfectly vertical sides", "Wide bandwidth", "High noise"],
        answer: 1
    },
    {
        question: "What is overall gain in sensitivity?",
        options: ["The loss factor", "The factor signal is multiplied by", "The noise level", "The bandwidth"],
        answer: 1
    },
    {
        question: "What is noise floor?",
        options: ["Signal strength", "Internally generated noise value", "External interference", "Bandwidth limit"],
        answer: 1
    },
    {
        question: "What is the input impedance of most receivers?",
        options: ["10 Ω", "50 Ω", "100 Ω", "1 kΩ"],
        answer: 1
    },
    {
        question: "What is the power calculation for MDS example?",
        options: ["P = V * R", "P = V^2 / R", "P = V / R", "P = R / V"],
        answer: 1
    },
    {
        question: "What is the dBm value for 2e-14 W?",
        options: ["-100 dBm", "-107 dBm", "-106.99 dBm", "-110 dBm"],
        answer: 2
    },
    {
        question: "What does BBBB in ITU format define?",
        options: ["Modulation", "Bandwidth", "Information type", "Multiplexing"],
        answer: 1
    },
    {
        question: "What does the first capital letter in ITU define?",
        options: ["Bandwidth", "Modulation type", "Information type", "Details"],
        answer: 1
    },
    {
        question: "What does the number in ITU define?",
        options: ["Bandwidth", "Modulation", "Modulating signal type", "Information type"],
        answer: 2
    },
    {
        question: "What does the second capital letter in ITU define?",
        options: ["Bandwidth", "Modulation", "Information type being transmitted", "Multiplexing"],
        answer: 2
    },
    {
        question: "What are optional letters in ITU?",
        options: ["BBBB", "First letter and number", "4th and 5th letters", "All letters"],
        answer: 2
    },
    {
        question: "What does H in bandwidth designator mean?",
        options: ["Hertz", "Hundred", "High", "Hex"],
        answer: 0
    },
    {
        question: "What does K in bandwidth mean?",
        options: ["Kelvin", "Kilohertz", "Kilo", "Known"],
        answer: 1
    },
    {
        question: "What does M in bandwidth mean?",
        options: ["Milli", "Mega", "Meter", "Minute"],
        answer: 1
    },
    {
        question: "What does G in bandwidth mean?",
        options: ["Gram", "Giga", "Gate", "General"],
        answer: 1
    }
];

let currentModule = null;
let userAnswers = [];
let feedbackElements = [];
let shuffledQuestions = [];

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

document.getElementById('module1-btn').addEventListener('click', () => loadQuiz(1));
document.getElementById('module2-btn').addEventListener('click', () => loadQuiz(2));
document.getElementById('reset-btn').addEventListener('click', resetQuiz);

function loadQuiz(module) {
    currentModule = module;
    const originalQuestions = module === 1 ? questionsModule1 : questionsModule2;
    shuffledQuestions = shuffleArray([...originalQuestions]); // Shuffle questions
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.innerHTML = '';
    userAnswers = [];
    feedbackElements = [];

    updateProgress(0, shuffledQuestions.length);
    updateScore(0, shuffledQuestions.length);

    shuffledQuestions.forEach((q, index) => {
        // Shuffle options for each question
        const shuffledOptions = shuffleArray([...q.options]);
        const correctIndex = shuffledOptions.indexOf(q.options[q.answer]);

        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.style.animationDelay = `${index * 0.1}s`;
        questionDiv.innerHTML = `
            <p>${index + 1}. ${q.question}</p>
            <ul class="options">
                ${shuffledOptions.map((option, i) => `
                    <li onclick="selectOption(${index}, ${i})">
                        <input type="radio" name="q${index}" value="${i}" id="q${index}o${i}" data-correct="${i === correctIndex ? 'true' : 'false'}">
                        <label for="q${index}o${i}">${option}</label>
                    </li>
                `).join('')}
            </ul>
            <div class="feedback" id="feedback${index}"></div>
        `;
        quizContainer.appendChild(questionDiv);

        // Add event listener for real-time correction
        const radios = questionDiv.querySelectorAll(`input[name="q${index}"]`);
        radios.forEach(radio => {
            radio.addEventListener('change', () => checkAnswer(index, parseInt(radio.value), shuffledQuestions.length, correctIndex));
        });

        feedbackElements.push(document.getElementById(`feedback${index}`));
    });
}

function selectOption(questionIndex, optionIndex) {
    const radio = document.getElementById(`q${questionIndex}o${optionIndex}`);
    radio.checked = true;
    checkAnswer(questionIndex, optionIndex, shuffledQuestions.length);
}

function checkAnswer(questionIndex, selectedOption, totalQuestions) {
    const feedbackElement = feedbackElements[questionIndex];
    const correctIndex = parseInt(document.querySelector(`input[name="q${questionIndex}"][data-correct="true"]`).value);

    if (selectedOption === correctIndex) {
        feedbackElement.textContent = "Correct!";
        feedbackElement.className = "feedback correct";
    } else {
        feedbackElement.textContent = "Incorrect. The correct answer is: " + shuffledQuestions[questionIndex].options[shuffledQuestions[questionIndex].answer];
        feedbackElement.className = "feedback incorrect";
    }

    userAnswers[questionIndex] = selectedOption;
    updateScoreAndProgress(totalQuestions);
}

function updateProgress(answered, total) {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const percentage = (answered / total) * 100;
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `Question ${answered} of ${total}`;
}

function updateScore(correct, total) {
    const scoreDisplay = document.getElementById('score-display');
    scoreDisplay.textContent = `Score: ${correct} / ${total}`;
}

function updateScoreAndProgress(totalQuestions) {
    let correctCount = 0;
    let answeredCount = 0;

    shuffledQuestions.forEach((q, index) => {
        if (userAnswers[index] !== undefined) {
            answeredCount++;
            // Find the correct index in the shuffled options
            const shuffledOptions = document.querySelectorAll(`input[name="q${index}"]`);
            let correctIndex = -1;
            shuffledOptions.forEach((radio, i) => {
                if (radio.getAttribute('data-correct') === 'true') {
                    correctIndex = i;
                }
            });
            if (userAnswers[index] === correctIndex) {
                correctCount++;
            }
        }
    });

    updateProgress(answeredCount, totalQuestions);
    updateScore(correctCount, totalQuestions);
}

function resetQuiz() {
    if (currentModule) {
        loadQuiz(currentModule);
    }
}