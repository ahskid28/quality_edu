
console.log("Resources page ready with API integrations.");

async function wikiSearch(q){
    const url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(q);
    const res = await fetch(url);
    if(!res.ok) throw new Error("Wikipedia lookup failed");
    return res.json();
}

async function openLibrarySearch(q){
    const url = "https://openlibrary.org/search.json?q=" + encodeURIComponent(q);
    const res = await fetch(url);
    if(!res.ok) throw new Error("OpenLibrary search failed");
    return res.json();
}

async function dictionaryLookup(q){
    const url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(q);
    const res = await fetch(url);
    if(!res.ok) throw new Error("Dictionary lookup failed");
    return res.json();
}

window.addEventListener("DOMContentLoaded", ()=>{
    const form = document.getElementById("resourceSearch");
    const q = document.getElementById("query");
    const out = document.getElementById("results");
    if(!form) return;

    form.addEventListener("submit", async (e)=>{
        e.preventDefault();
        out.innerHTML = "Searching...";
        const term = q.value.trim();
        if(!term){ out.textContent = "Type something to search."; return; }

        try{
            const [wiki, ol] = await Promise.all([
                wikiSearch(term).catch(()=>null),
                openLibrarySearch(term).catch(()=>null),
            ]);

            const dict = await dictionaryLookup(term).catch(()=>null);

            const parts = [];
            if(wiki){
                parts.push(`
                    <div class="card">
                        <h3>Wikipedia</h3>
                        <p><strong>${wiki.title||term}</strong></p>
                        <p>${(wiki.extract||"No summary found.")}</p>
                        ${wiki.content_urls ? `<a href="${wiki.content_urls.desktop.page}" target="_blank" rel="noopener">Read more</a>` : ""}
                    </div>
                `);
            }
            if(ol && ol.docs){
                const items = ol.docs.slice(0,6).map(b=>`
                    <li>${b.title} ${(b.author_name?("— "+b.author_name.slice(0,2).join(", ")):"")}</li>
                `).join("");
                parts.push(`
                    <div class="card">
                        <h3>Books (Open Library)</h3>
                        <ul>${items||"<li>No books found.</li>"}</ul>
                    </div>
                `);
            }
            if(dict && Array.isArray(dict) && dict[0]?.meanings){
                const first = dict[0].meanings[0];
                const defs = (first.definitions||[]).slice(0,3).map(d=>`<li>${d.definition}</li>`).join("");
                parts.push(`
                    <div class="card">
                        <h3>Dictionary</h3>
                        <p><em>${dict[0].word}</em> — ${first.partOfSpeech||""}</p>
                        <ul>${defs||"<li>No definitions found.</li>"}</ul>
                    </div>
                `);
            }

            out.innerHTML = parts.join("\n") || "No results.";
        }catch(err){
            out.textContent = "Something went wrong: " + err.message;
        }
    });
});
