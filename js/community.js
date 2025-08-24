// Fake chat wall for classroom hangout
const board = [];

function postMsg() {
    const msg = document.getElementById('studentMsg').value.trim();
    if(msg.length < 1) {
        alert('Message cannot be empty');
        return;
    }
    board.push(msg);
    renderBoard();
    document.getElementById('studentMsg').value = "";
}

function renderBoard() {
    const ul = document.getElementById('msgBoard');
    ul.innerHTML = '';
    board.slice(-7).forEach(msg => {
        const li = document.createElement('li');
        li.innerText = msg;
        ul.appendChild(li);
    });
}

function askHelp() {
    alert('Request sent to Seniors & Juniors Help Club. Someone will reach out to you soon!');
}
