function addRow() {
    const tableBody = document.getElementById('gpaBody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><input type="text" class="course" placeholder="Course Name"></td>
        <td><input type="number" class="credits" placeholder="Credits"></td>
        <td>
            <select class="grade">
                  <option value="4.0">A+</option>
                            <option value="4.0">A</option>
                            <option value="3.7">A-</option>

                            <option value="3.3">B+</option>
                            <option value="3.0">B</option>
                            <option value="2.7">B-</option>

                            <option value="2.3">C+</option>
                            <option value="2.0">C</option>
                            <option value="1.7">C-</option>

                            <option value="1.3">D+</option>
                            <option value="0.0">F</option>
            </select>
        </td>
        <td class="points">0</td>
        <td><button onclick="removeRow(this)">Remove</button></td>
    `;
    tableBody.appendChild(newRow);
}

function removeRow(button) {
    const row = button.parentElement.parentElement;
    row.parentElement.removeChild(row);
}

function calculateGPA() {
    const rows = document.querySelectorAll('#gpaBody tr');
    let totalPoints = 0;
    let totalCredits = 0;

    rows.forEach(row => {
        const credits = parseFloat(row.querySelector('.credits').value) || 0;
        const grade = parseFloat(row.querySelector('.grade').value) || 0;
        const points = credits * grade;
        row.querySelector('.points').textContent = points.toFixed(2); // Update points in the row

        totalCredits += credits;
        totalPoints += points;
    });

    const gpa = totalCredits ? (totalPoints / totalCredits) : 0;
    document.getElementById('gpaResult').textContent = `Your GPA: ${gpa.toFixed(2)}`;
}
