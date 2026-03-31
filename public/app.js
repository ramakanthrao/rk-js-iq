// State management
let questionsData = {};
let currentCategory = 'javascript';
let currentComplexity = 'all';
let showAnswers = true;

// Interview data storage
const interviewData = {
    selectedQuestions: new Map(), // Map<questionId, {question, complexity, category, response, feedback}>
};

// DOM elements
const container = document.getElementById('questions-container');
const complexitySelect = document.getElementById('complexity-select');
const showAnswersCheckbox = document.getElementById('show-answers');
const questionCount = document.getElementById('question-count');
const selectedCount = document.getElementById('selected-count');
const tabButtons = document.querySelectorAll('.tab-btn');
const candidateNameInput = document.getElementById('candidate-name');
const interviewDateInput = document.getElementById('interview-date');
const positionInput = document.getElementById('position');
const overallObservations = document.getElementById('overall-observations');
const technicalRating = document.getElementById('technical-rating');
const recommendations = document.getElementById('recommendations');
const generateReportBtn = document.getElementById('generate-report');
const clearAllBtn = document.getElementById('clear-all');
const reportModal = document.getElementById('report-modal');
const reportOutput = document.getElementById('report-output');
const copyReportBtn = document.getElementById('copy-report');
const closeReportBtn = document.getElementById('close-report');
const closeModalBtn = document.querySelector('.close-modal');

// Set today's date as default
document.addEventListener('DOMContentLoaded', () => {
    interviewDateInput.value = new Date().toISOString().split('T')[0];
    fetchQuestions();
});

// Configure marked for markdown parsing
marked.setOptions({
    highlight: function(code, lang) {
        if (lang && hljs.getLanguage(lang)) {
            return hljs.highlight(code, { language: lang }).value;
        }
        return hljs.highlightAuto(code).value;
    },
    breaks: true,
    gfm: true
});

// Fetch questions from API
async function fetchQuestions() {
    try {
        const response = await fetch('/api/questions');
        questionsData = await response.json();
        renderQuestions();
    } catch (error) {
        console.error('Error fetching questions:', error);
        container.innerHTML = '<div class="loading">Error loading questions. Please refresh the page.</div>';
    }
}

// Get questions based on current filters
function getFilteredQuestions() {
    const categoryMap = {
        'javascript': questionsData.javascript,
        'advanced-js': questionsData.advancedJs,
        'react': questionsData.react
    };

    const categoryData = categoryMap[currentCategory];
    if (!categoryData) return [];

    if (currentComplexity === 'all') {
        return [
            { level: 'easy', questions: categoryData.easy || [] },
            { level: 'medium', questions: categoryData.medium || [] },
            { level: 'hard', questions: categoryData.hard || [] }
        ].filter(group => group.questions.length > 0);
    }

    const questions = categoryData[currentComplexity] || [];
    return [{ level: currentComplexity, questions }];
}

// Generate unique question ID
function getQuestionId(category, complexity, questionId) {
    return `${category}-${complexity}-${questionId}`;
}

// Update selected count display
function updateSelectedCount() {
    selectedCount.textContent = `${interviewData.selectedQuestions.size} questions selected`;
}

// Render questions to DOM
function renderQuestions() {
    const groups = getFilteredQuestions();
    
    if (groups.length === 0 || groups.every(g => g.questions.length === 0)) {
        container.innerHTML = '<div class="loading">No questions found for the selected filters.</div>';
        questionCount.textContent = '0 questions';
        return;
    }

    let totalQuestions = 0;
    let html = '';

    groups.forEach(group => {
        const levelLabel = group.level.charAt(0).toUpperCase() + group.level.slice(1);
        totalQuestions += group.questions.length;

        html += `
            <div class="complexity-section">
                <div class="section-header ${group.level}">
                    <h2>${levelLabel} Questions</h2>
                    <span class="section-count">${group.questions.length} questions</span>
                </div>
                ${group.questions.map((q, index) => renderQuestionCard(q, group.level, index + 1)).join('')}
            </div>
        `;
    });

    container.innerHTML = html;
    container.className = `questions-container ${showAnswers ? '' : 'hide-answers'}`;
    
    // Update stats
    const categoryNames = {
        'javascript': 'JavaScript',
        'advanced-js': 'Advanced JavaScript',
        'react': 'React'
    };
    questionCount.textContent = `${totalQuestions} questions in ${categoryNames[currentCategory]} (${currentComplexity === 'all' ? 'All levels' : currentComplexity})`;
    updateSelectedCount();

    // Add event listeners for question headers (expand/collapse)
    document.querySelectorAll('.question-header').forEach(header => {
        header.addEventListener('click', (e) => {
            // Don't toggle if clicking on checkbox or label
            if (e.target.closest('.question-select')) return;
            const card = header.closest('.question-card');
            card.classList.toggle('expanded');
        });
    });

    // Add event listeners for selection checkboxes
    document.querySelectorAll('.select-question').forEach(checkbox => {
        checkbox.addEventListener('change', handleQuestionSelect);
    });

    // Add event listeners for response and feedback fields
    document.querySelectorAll('.candidate-response-input').forEach(textarea => {
        textarea.addEventListener('input', handleResponseInput);
    });

    document.querySelectorAll('.interviewer-feedback-input').forEach(textarea => {
        textarea.addEventListener('input', handleFeedbackInput);
    });

    // Highlight code blocks
    document.querySelectorAll('pre code').forEach(block => {
        hljs.highlightElement(block);
    });
}

// Handle question selection
function handleQuestionSelect(e) {
    const checkbox = e.target;
    const card = checkbox.closest('.question-card');
    const questionId = checkbox.dataset.questionId;
    const questionText = checkbox.dataset.question;
    const complexity = checkbox.dataset.complexity;
    const category = checkbox.dataset.category;

    if (checkbox.checked) {
        card.classList.add('selected');
        interviewData.selectedQuestions.set(questionId, {
            question: questionText,
            complexity: complexity,
            category: category,
            response: '',
            feedback: ''
        });
    } else {
        card.classList.remove('selected');
        interviewData.selectedQuestions.delete(questionId);
    }

    updateSelectedCount();
}

// Handle candidate response input
function handleResponseInput(e) {
    const textarea = e.target;
    const questionId = textarea.dataset.questionId;
    
    if (interviewData.selectedQuestions.has(questionId)) {
        interviewData.selectedQuestions.get(questionId).response = textarea.value;
    }
}

// Handle interviewer feedback input
function handleFeedbackInput(e) {
    const textarea = e.target;
    const questionId = textarea.dataset.questionId;
    
    if (interviewData.selectedQuestions.has(questionId)) {
        interviewData.selectedQuestions.get(questionId).feedback = textarea.value;
    }
}

// Render a single question card
function renderQuestionCard(question, complexity, num) {
    const answerHtml = marked.parse(question.answer);
    const questionId = getQuestionId(currentCategory, complexity, question.id);
    const isSelected = interviewData.selectedQuestions.has(questionId);
    const savedData = interviewData.selectedQuestions.get(questionId) || { response: '', feedback: '' };
    
    return `
        <div class="question-card ${isSelected ? 'selected expanded' : ''}">
            <div class="question-header">
                <div class="question-select">
                    <input type="checkbox" 
                           class="select-question" 
                           id="select-${questionId}"
                           data-question-id="${questionId}"
                           data-question="${escapeHtml(question.question)}"
                           data-complexity="${complexity}"
                           data-category="${currentCategory}"
                           ${isSelected ? 'checked' : ''}>
                </div>
                <div class="question-number">${num}</div>
                <div class="question-content">
                    <div class="question-meta">
                        <span class="complexity-badge ${complexity}">${complexity}</span>
                    </div>
                    <div class="question-text">${escapeHtml(question.question)}</div>
                </div>
                <span class="toggle-icon">▼</span>
            </div>
            <div class="answer-section">
                <div class="answer-content">${answerHtml}</div>
            </div>
            <div class="interview-fields">
                <div class="interview-field candidate-response">
                    <label for="response-${questionId}">📝 Candidate's Response:</label>
                    <textarea class="candidate-response-input" 
                              id="response-${questionId}"
                              data-question-id="${questionId}"
                              placeholder="Enter the candidate's response or key points discussed...">${savedData.response}</textarea>
                </div>
                <div class="interview-field interviewer-feedback">
                    <label for="feedback-${questionId}">💬 Your Feedback:</label>
                    <textarea class="interviewer-feedback-input"
                              id="feedback-${questionId}"
                              data-question-id="${questionId}"
                              placeholder="Your assessment of the answer (correct, partially correct, incorrect, areas of concern, notable strengths)...">${savedData.feedback}</textarea>
                </div>
            </div>
        </div>
    `;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Generate formatted report
function generateReport() {
    const candidateName = candidateNameInput.value.trim() || 'Not specified';
    const interviewDate = interviewDateInput.value || 'Not specified';
    const position = positionInput.value.trim() || 'Not specified';
    const observations = overallObservations.value.trim();
    const rating = technicalRating.value;
    const recs = recommendations.value.trim();

    const ratingLabels = {
        '5': 'Excellent',
        '4': 'Good',
        '3': 'Average',
        '2': 'Below Average',
        '1': 'Poor'
    };

    const categoryNames = {
        'javascript': 'JavaScript',
        'advanced-js': 'Advanced JavaScript',
        'react': 'React'
    };

    let report = `═══════════════════════════════════════════════════════════════
                    INTERVIEW ASSESSMENT REPORT
═══════════════════════════════════════════════════════════════

CANDIDATE INFORMATION
───────────────────────────────────────────────────────────────
Candidate Name: ${candidateName}
Position: ${position}
Interview Date: ${interviewDate}
Total Questions Asked: ${interviewData.selectedQuestions.size}

═══════════════════════════════════════════════════════════════
                    QUESTION-WISE ASSESSMENT
═══════════════════════════════════════════════════════════════
`;

    if (interviewData.selectedQuestions.size === 0) {
        report += `\nNo questions were selected for this interview.\n`;
    } else {
        let questionNum = 1;
        
        // Group questions by category
        const groupedQuestions = new Map();
        interviewData.selectedQuestions.forEach((data, id) => {
            const category = data.category;
            if (!groupedQuestions.has(category)) {
                groupedQuestions.set(category, []);
            }
            groupedQuestions.get(category).push({ id, ...data });
        });

        groupedQuestions.forEach((questions, category) => {
            report += `\n📚 ${categoryNames[category] || category}\n`;
            report += `───────────────────────────────────────────────────────────────\n`;
            
            questions.forEach(q => {
                report += `
Question ${questionNum}: [${q.complexity.toUpperCase()}]
${q.question}

Candidate's Response:
${q.response || '(No response recorded)'}

Interviewer's Feedback:
${q.feedback || '(No feedback provided)'}

───────────────────────────────────────────────────────────────
`;
                questionNum++;
            });
        });
    }

    report += `
═══════════════════════════════════════════════════════════════
                    OVERALL ASSESSMENT
═══════════════════════════════════════════════════════════════

Technical Skills Rating: ${rating ? `${rating}/5 - ${ratingLabels[rating]}` : 'Not rated'}

Overall Observations:
${observations || '(No observations provided)'}

Recommendations:
${recs || '(No recommendations provided)'}

═══════════════════════════════════════════════════════════════
                    END OF REPORT
═══════════════════════════════════════════════════════════════
Generated on: ${new Date().toLocaleString()}
`;

    return report;
}

// Show report modal
function showReportModal() {
    const report = generateReport();
    reportOutput.value = report;
    reportModal.classList.add('active');
}

// Hide report modal
function hideReportModal() {
    reportModal.classList.remove('active');
}

// Copy report to clipboard
async function copyToClipboard() {
    try {
        await navigator.clipboard.writeText(reportOutput.value);
        copyReportBtn.textContent = '✅ Copied!';
        copyReportBtn.classList.add('copied');
        setTimeout(() => {
            copyReportBtn.textContent = '📋 Copy to Clipboard';
            copyReportBtn.classList.remove('copied');
        }, 2000);
    } catch (err) {
        // Fallback for older browsers
        reportOutput.select();
        document.execCommand('copy');
        copyReportBtn.textContent = '✅ Copied!';
        copyReportBtn.classList.add('copied');
        setTimeout(() => {
            copyReportBtn.textContent = '📋 Copy to Clipboard';
            copyReportBtn.classList.remove('copied');
        }, 2000);
    }
}

// Clear all interview data
function clearAll() {
    if (confirm('Are you sure you want to clear all interview data? This action cannot be undone.')) {
        interviewData.selectedQuestions.clear();
        candidateNameInput.value = '';
        interviewDateInput.value = new Date().toISOString().split('T')[0];
        positionInput.value = '';
        overallObservations.value = '';
        technicalRating.value = '';
        recommendations.value = '';
        renderQuestions();
    }
}

// Event listeners
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderQuestions();
    });
});

complexitySelect.addEventListener('change', (e) => {
    currentComplexity = e.target.value;
    renderQuestions();
});

showAnswersCheckbox.addEventListener('change', (e) => {
    showAnswers = e.target.checked;
    container.className = `questions-container ${showAnswers ? '' : 'hide-answers'}`;
});

generateReportBtn.addEventListener('click', showReportModal);
clearAllBtn.addEventListener('click', clearAll);
copyReportBtn.addEventListener('click', copyToClipboard);
closeReportBtn.addEventListener('click', hideReportModal);
closeModalBtn.addEventListener('click', hideReportModal);

// Close modal when clicking outside
reportModal.addEventListener('click', (e) => {
    if (e.target === reportModal) {
        hideReportModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reportModal.classList.contains('active')) {
        hideReportModal();
    }
});
