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
async function askLLM() {
    const userPrompt = document.getElementById('llmPrompt').value;

    const promptMap = {
        0: "How do I manage my study time?",
        1: "Explain the water cycle simply.",
        2: "Tips for scoring better in exams?"
    };

    const prompt = promptMap[userPrompt];

    // OpenAI API call
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer YOUR_OPENAI_API_KEY'
        },
        body: JSON.stringify({
            model: "gpt-4",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 100,
            temperature: 0.7
        })
    });

    const data = await response.json();
    const answer = data.choices[0].message.content;

    document.getElementById('llmResponse').innerText = answer;
}
