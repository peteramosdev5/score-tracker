const totalStudentsEl = document.getElementById('totalStudents');
const classAverage = document.getElementById('classAverage');
const totalPassed = document.getElementById('totalPassed');
const addButton = document.getElementById('addButton');
const studentsList = document.getElementById('studentsList');
const studentname = document.getElementById('studentname');
const subject = document.getElementById('subject');
const score = document.getElementById('scoreInput');
const emptyStudent = document.getElementById('emptyStudent');

let register = JSON.parse(localStorage.getItem('register')) || [];

function saveRegister() {
    localStorage.setItem('register', JSON.stringify(register));
}

addButton.addEventListener('click', () => {
    const nameValue = studentname.value.trim();
    const subjectValue = subject.value.trim();
    const scoreValue = Number(scoreInput.value);

    if (!nameValue || !subjectValue || scoreInput.value === '') {
        return;
    }

    register.push({name: nameValue, subject: subjectValue, score: scoreValue});
    saveRegister();

    studentname.value = '';
    subjectValue.value = '';
    scoreInput.value = '';
    studentname.focus();
    showResult();
});

function showResult() {
    studentsList.innerHTML = '';
    emptyStudent.style.display = register.length === 0? 'block' : 'none';

    let total = 0;
    let passed = 0;

    register.forEach((student, index) => {
        total = total + student.score;
        if (student.score >= 50) {
            passed++;
        }
        let badgeClass = "";

        if (student.score >= 50) {
            badgeClass = "bg-green-300 p-1"
        } else {
            badgeClass = "bg-red-600 p-1"
        }
        totalStudentsEl.textContent = register.length;
        classAverage.textContent = Math.round(total / register.length);
        totalPassed.textContent = passed;

        const card = document.createElement('div');
        card.className = "bg-slate-100 border border-gray-200 rounded-lg flex justify-between p-2";
        card.innerHTML = `<span><strong>${student.name}</strong></span>
        <span><strong>${student.subject}</strong></span>
        <span class="${badgeClass}"><strong>${student.score}</strong></span>
        `;
        studentsList.appendChild(card);
    })
    
}

saveRegister();
showResult();

       
    