// Fake teacher inbox + LLM bot demo

document.getElementById('teacherForm').onsubmit = function(e) {
    e.preventDefault();
    alert('Message sent to teacher. Check your email for a response soon!');
    this.reset();
};

// Fake LLM (pre-written responses per teacher prompt)
function askLLM() {
    const idx = document.getElementById('llmPrompt').value;
    const responses = [
        'Start with a planner. Break tasks into daily targets, take short breaks every hour, and always revise key points!',
        'The water cycle is the process where water evaporates from Earth’s surface, forms clouds by condensation, and returns as rain (precipitation).',
        'Make a revision timetable, attempt old question papers, sleep well, and don’t forget to eat healthy!'
    ];
    document.getElementById('llmResponse').innerText = responses[idx];
}
