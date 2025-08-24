// Any homepage-specific scripts can go here
console.log("Home page loaded — Welcome to Student Hub!");


// --- Study Buddy: pluggable LLM frontend (client-side) ---
// Choose provider: "openai", "hf", or "mock"
let STUDY_LLM_PROVIDER = "mock"; // change to "openai" or "hf" in production
// Put your keys in localStorage for quick dev: localStorage.OPENAI_KEY = "sk-..."; localStorage.HF_KEY = "hf_..."
async function callStudyLLM(prompt){
    if(STUDY_LLM_PROVIDER === "mock"){
        // Instant mock for demo
        await new Promise(r=>setTimeout(r, 300));
        return "Here's a friendly explanation: " + prompt + " — broken into simple steps and examples.";
    }
    if(STUDY_LLM_PROVIDER === "openai"){
        const key = localStorage.OPENAI_KEY;
        if(!key) throw new Error("Missing OpenAI key: set localStorage.OPENAI_KEY");
        const res = await fetch("https://api.openai.com/v1/chat/completions",{
            method:"POST",
            headers:{ "Content-Type":"application/json", "Authorization":"Bearer "+key },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [{role:"system", content:"You are a supportive study tutor for school and college students."},
                           {role:"user", content: prompt}],
                temperature: 0.4
            })
        });
        const data = await res.json();
        if(!res.ok) throw new Error(data.error?.message||"OpenAI API error");
        return data.choices?.[0]?.message?.content || "No response";
    }
    if(STUDY_LLM_PROVIDER === "hf"){
        const key = localStorage.HF_KEY;
        if(!key) throw new Error("Missing Hugging Face key: set localStorage.HF_KEY");
        const res = await fetch("https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",{
            method:"POST",
            headers:{ "Content-Type":"application/json", "Authorization":"Bearer "+key },
            body: JSON.stringify({ inputs: prompt, parameters:{ max_new_tokens: 256, temperature:0.4 }})
        });
        const data = await res.json();
        if(data.error) throw new Error(data.error);
        const txt = Array.isArray(data) ? data[0]?.generated_text : JSON.stringify(data);
        return txt || "No response";
    }
}

window.askLLM = async function(){
    const sel = document.getElementById("llmPrompt");
    const out = document.getElementById("llmResponse");
    const text = sel?.value || "Explain as if I'm 15.";
    out.textContent = "Thinking...";
    try{
        const ans = await callStudyLLM(text);
        out.textContent = ans;
    }catch(err){
        out.textContent = "LLM error: " + err.message;
    }
};

// Dark mode toggler
window.addEventListener("DOMContentLoaded", ()=>{
    const btn = document.querySelector("[data-action='toggle-dark']");
    if(btn){
        btn.addEventListener("click", ()=>{
            document.documentElement.classList.toggle("dark");
            localStorage.darkMode = document.documentElement.classList.contains("dark") ? "1" : "0";
        });
        if(localStorage.darkMode==="1") document.documentElement.classList.add("dark");
    }
});
