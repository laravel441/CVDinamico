/**
 * CV Renderer Engine (V2 - Sidebar Design)
 */

document.addEventListener('DOMContentLoaded', () => {
    fetchCVData();
});

async function fetchCVData() {
    const loader = document.getElementById('loader');
    const renderTarget = document.getElementById('cv-render');

    try {
        const response = await fetch('data/cv_data.json');
        if (!response.ok) throw new Error('Could not fetch CV data');

        const data = await response.json();
        renderCV(data);

        loader.style.display = 'none';
        renderTarget.style.display = 'grid';

        // Add Export Event
        document.getElementById('export-pdf').addEventListener('click', () => {
            window.print();
        });

    } catch (error) {
        console.error('Error loading CV:', error);
        loader.style.display = 'none';
    }
}

function renderCV(data) {
    const info = data.personal_info;

    // Sidebar
    document.getElementById('user-photo').src = info.photo;
    document.getElementById('user-name').textContent = info.name;
    document.getElementById('user-title').textContent = info.title;
    document.getElementById('user-email').textContent = info.email;
    document.getElementById('user-phone').textContent = info.phone;
    document.getElementById('user-location').textContent = info.location;
    document.getElementById('user-address').textContent = info.address;
    document.getElementById('candidacy-status').textContent = info.candidacy_status;

    // Skills
    const skillsList = document.getElementById('skills-list');
    skillsList.innerHTML = data.skills
        .map(skill => `<span class="skill-tag">${skill}</span>`)
        .join('');

    // References
    const refList = document.getElementById('references-list');
    refList.innerHTML = data.references
        .map(ref => `
            <div class="reference-item">
                <span class="ref-name">${ref.name}</span>
                <span class="ref-rel">${ref.relationship}</span>
                <span class="ref-phone"><i class="fa-solid fa-phone"></i> ${ref.phone}</span>
            </div>
        `)
        .join('');

    // Main Content
    document.getElementById('user-summary').textContent = info.summary;

    // Education
    const eduList = document.getElementById('education-list');
    eduList.innerHTML = data.education.map(edu => `
        <div class="timeline-item">
            <div class="edu-header">
                <span class="edu-role">${edu.role}</span>
                ${edu.status ? `<span class="edu-status">${edu.status}</span>` : ''}
            </div>
            <div class="edu-inst"><i class="fa-solid fa-school"></i> ${edu.institution}</div>
            <div class="edu-period">${edu.period}</div>
        </div>
    `).join('');

    // Achievements
    const achList = document.getElementById('achievements-list');
    achList.innerHTML = data.achievements.map(ach => `
        <div class="achievement-card">
            <i class="fa-regular fa-circle-check"></i>
            <p>${ach}</p>
        </div>
    `).join('');
}
