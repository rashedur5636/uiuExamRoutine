const courses = [
    { code: "ENG 1011", title: "English 1", day: "Day 1", time: "Time 1" },
    { code: "ENG 1013", title: "English 2", day: "Day 2", time: "Time 1" },
    { code: "MAT 1101", title: "Calculus 1", day: "Day 1", time: "Time 2" },
    { code: "MAT 1103", title: "Calculus 2", day: "Day 2", time: "Time 3" },
    { code: "PHY 1101", title: "Physics 1", day: "Day 5", time: "Time 1" },
    { code: "PHY 1103", title: "Physics 2", day: "Day 6", time: "Time 1" },
    { code: "EEE 1001", title: "Electrical Circuits 1", day: "Day 1", time: "Time 3" },
    { code: "EEE 1003", title: "Electrical Circuits 2", day: "Day 3", time: "Time 2" },
    { code: "EEE 2103", title: "Electronics 2", day: "Day 2", time: "Time 2" },
    { code: "CHE 2101", title: "Chemistry", day: "Day 4", time: "Time 2" },
    { code: "MAT 2105", title: "Linear Algebra and Differential Equations", day: "Day 5", time: "Time 2" },
    { code: "MAT 2107", title: "Complex Variables, Fourier and Laplace Transforms", day: "Day 6", time: "Time 2" },
    { code: "ACT 3101", title: "Financial and Managerial Accounting", day: "Day 7", time: "Time 2" },
    { code: "MAT 2109", title: "Coordinate Geometry and Vector Analysis", day: "Day 1", time: "Time 3" },
    { code: "EEE 2201", title: "Energy Conversion 1", day: "Day 2", time: "Time 3" },
    { code: "EEE 2401", title: "Structured Programming Language", day: "Day 3", time: "Time 3" },
    { code: "EEE 2301", title: "Signals and Linear Systems", day: "Day 7", time: "Time 1" },
    { code: "EEE 3107", title: "Electrical Properties of Materials", day: "Day 1", time: "Time 2" },
    { code: "EEE 2203", title: "Energy Conversion 2", day: "Day 3", time: "Time 1" },
    { code: "EEE 2105", title: "Digital Electronics", day: "Day 4", time: "Time 3" },
    { code: "EEE 3303", title: "Probability, Statistics and Random Variables", day: "Day 6", time: "Time 3" },
    { code: "SOC 3101", title: "Society, Environment and Engineering Ethics", day: "Day 2", time: "Time 1" },
    { code: "EEE 3305", title: "Engineering Electromagnetics", day: "Day 4", time: "Time 1" },
    { code: "EEE 3309", title: "Digital Signal Processing", day: "Day 5", time: "Time 1" },
    { code: "EEE 3205", title: "Power System", day: "Day 1", time: "Time 2" },
    { code: "EEE 3403", title: "Microprocessor and Interfacing", day: "Day 3", time: "Time 2" },
    { code: "EEE 3307", title: "Communication", day: "Day 5", time: "Time 2" },
    { code: "IPE 4101", title: "Industrial Production Engineering", day: "Day 2", time: "Time 2" },
    { code: "EEE 3207", title: "Power Electronics", day: "Day 4", time: "Time 2" },
    { code: "EEE 4223", title: "Renewable Energy (Major)", day: "Not offer", time: "Not offer" },
    { code: "EEE 4211", title: "Transmission and Distribution Systems (Major)", day: "Day 6", time: "Time 2" },
    { code: "EEE 4109", title: "Control System", day: "Day 1", time: "Time 3" },
    { code: "EEE 4111", title: "Solid State Devices (Minor)", day: "Day 4", time: "Time 3" },
    { code: "EEE 4215", title: "Operation and Control of Power System (Major)", day: "Not offer", time: "Not offer" },
    { code: "EEE 4121", title: "VLSI Design (Minor)", day: "Day 2", time: "Time 3" }
];

// C-এর dayValue ফাংশনের অনুরূপ
function dayValue(day) {
    if (day.startsWith("Day")) {
        return parseInt(day.substring(4));
    }
    return 999;
}

// C-এর timeValue ফাংশনের অনুরূপ
function timeValue(time) {
    if (time.startsWith("Time")) {
        return parseInt(time.substring(5));
    }
    return 999;
}

// C-এর compareCourses ফাংশনের অনুরূপ
function compareCourses(a, b) {
    const d1 = dayValue(a.day);
    const d2 = dayValue(b.day);
    if (d1 !== d2) return d1 - d2;

    const t1 = timeValue(a.time);
    const t2 = timeValue(b.time);
    if (t1 !== t2) return t1 - t2;

    return a.code.localeCompare(b.code);
}

// পেজ লোড হওয়ার পর চেকবক্সগুলো তৈরি করা
document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('course-list-container');
    courses.forEach(course => {
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = course.code;
        checkbox.value = course.code;

        const label = document.createElement('label');
        label.htmlFor = course.code;
        label.textContent = `${course.code} - ${course.title}`;

        listContainer.appendChild(checkbox);
        listContainer.appendChild(label);
    });
});

// বাটনে ক্লিক করলে শিডিউল দেখানো
document.getElementById('searchButton').addEventListener('click', () => {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = ''; // পূর্বের ফলাফল মুছে ফেলা

    // চেক করা চেকবক্সগুলো থেকে কোর্স কোড সংগ্রহ করা
    const checkedCheckboxes = document.querySelectorAll('#course-list-container input[type="checkbox"]:checked');
    const selectedCourseCodes = Array.from(checkedCheckboxes).map(cb => cb.value);

    if (selectedCourseCodes.length === 0) {
        resultsContainer.innerHTML = '<p>অনুগ্রহ করে অন্তত একটি কোর্স নির্বাচন করুন।</p>';
        return;
    }

    const matchedCourses = courses.filter(course => selectedCourseCodes.includes(course.code));

    // ফলাফল সর্ট করা
    matchedCourses.sort(compareCourses);

    // গ্রুপ করে ফলাফল প্রদর্শন করা
    let htmlContent = '';
    let currentDay = null;
    let currentTime = null;

    matchedCourses.forEach(course => {
        if (course.day !== currentDay) {
            if (currentDay !== null) {
                htmlContent += '</ul></div>';
            }
            htmlContent += `<div class="result-group"><h2>${course.day}</h2>`;
            currentDay = course.day;
            currentTime = null;
        }

        if (course.time !== currentTime) {
            if (course.day !== "Not offer") {
                if (currentTime !== null) {
                    htmlContent += '</ul>';
                }
                htmlContent += `<div class="time-group"><h3>${course.time}</h3><ul>`;
            } else {
                 htmlContent += `<div><ul>`;
            }
            currentTime = course.time;
        }

        htmlContent += `<li><strong>${course.code}</strong>: ${course.title}</li>`;
    });

    htmlContent += '</ul></div>';
    resultsContainer.innerHTML = htmlContent;
});