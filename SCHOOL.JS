function calculateAverage() {
    const inputs = document.querySelectorAll('.subjectInput');
    let total = 0;
    let count = 0;

    inputs.forEach(input => {
        const value = parseFloat(input.value);
        if (!isNaN(value)) {
            total += value;
            count++;
        }
    });

    const average = count > 0 ? (total / count).toFixed(2) : 0;
    document.getElementById('averageResult').textContent = `Average: ${average}`;
}
