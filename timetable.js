function addRow() {
    const tableBody = document.querySelector('#timetable tbody');
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td><input type="time" class="timeInput"></td>
        <td><input type="text" class="subjectInput" placeholder="Subject"></td>
        <td><input type="text" class="subjectInput" placeholder="Subject"></td>
        <td><input type="text" class="subjectInput" placeholder="Subject"></td>
        <td><input type="text" class="subjectInput" placeholder="Subject"></td>
        <td><input type="text" class="subjectInput" placeholder="Subject"></td>
        <td><input type="text" class="subjectInput" placeholder="Subject"></td>
        <td><input type="text" class="subjectInput" placeholder="Subject"></td>
    `;

    tableBody.appendChild(newRow);
}

function saveTimetable() {
    const timeSlots = [];
    const rows = document.querySelectorAll('#timetable tbody tr');

    rows.forEach(row => {
        const time = row.querySelector('.timeInput').value;
        const subjects = Array.from(row.querySelectorAll('.subjectInput')).map(input => input.value);
        timeSlots.push({ time, subjects });
    });

    // Display the saved timetable (this could be changed to save in local storage or server-side)
    document.getElementById('message').innerText = JSON.stringify(timeSlots, null, 2);
}
