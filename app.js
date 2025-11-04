let notes = JSON.parse(localStorage.getItem("notes")) || [];

function displayNotes() {
    const notesList = document.getElementById("notesList");
    notesList.innerHTML = "";

    notes.forEach((note, index) => {
        let colorClass = "color" + ((index % 5) + 1);

        notesList.innerHTML += `
        <div class="note ${colorClass}">
            <div class="note-text">${note}</div>
            <div class="actions">
                <button onclick="editNote(${index})">Edit</button>
                <button class="delete" onclick="deleteNote(${index})">Delete</button>
            </div>
        </div>
        `;
    });
}

function addNote() {
    const noteInput = document.getElementById("noteInput");
    const text = noteInput.value.trim();

    if (text === "") {
        alert("Write something!");
        return;
    }

    notes.push(text);
    localStorage.setItem("notes", JSON.stringify(notes));

    noteInput.value = "";
    displayNotes();
}

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}

function editNote(index) {
    const newText = prompt("Edit note:", notes[index]);
    if (newText !== null) {
        notes[index] = newText;
        localStorage.setItem("notes", JSON.stringify(notes));
        displayNotes();
    }
}

/* Dark Mode Toggle */
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

/* Download Notes as File */
function downloadNotes() {
    const text = notes.join("\n\n------------------\n\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "my_notes.txt";
    a.click();

    URL.revokeObjectURL(url);
}

displayNotes();
