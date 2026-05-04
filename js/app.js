//Add job data to database and clear
document.querySelector('#btnNewJob').addEventListener('click',() => {

    const strJobTitle = document.querySelector('#txtJob').value
    const strResponsibilites = document.querySelector('#txtResponsibilities').value
    const strDate = document.querySelector('#txtDate').value

    fetch('http://localhost:8000/job', 
    {
        method:'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body:
            JSON.stringify({title:strJobTitle,responsibilities:strResponsibilites,date:strDate})
    }
)            
    .then(result => {
        if(result.ok){
            return result.json()
        } else {
            throw new Error(result.status)
        }
    })
.then(data => {
    //AI helped with sweet alerts and clearing values
    Swal.fire({
        title: "Added Job",
        text: "You have added the job to the database!",
        icon: "success"
    });

    document.getElementById('txtJob').value = ''
    document.getElementById('txtResponsibilities').value = ''
    document.getElementById('txtDate').value = ''
})
.catch(err => {
    Swal.fire({
        title: "Error",
        text: `Make sure the job is unique`,
        icon: "error"
    });

});

})

document.querySelector('#btnNextJob').addEventListener('click',() => {

    document.querySelector('#divJobs').classList.add('d-none')
    document.querySelector('#divEducation').classList.remove('d-none')
})

document.querySelector('#btnNextSchool').addEventListener('click',() => {

    document.querySelector('#divEducation').classList.add('d-none')
    document.querySelector('#divSkills').classList.remove('d-none')
})

document.querySelector('#btnNextSkill').addEventListener('click',() => {

    document.querySelector('#divSkills').classList.add('d-none')
    document.querySelector('#divAwards').classList.remove('d-none')
})

document.querySelector('#btnNextAward').addEventListener('click',() => {
    
    document.querySelector('#divAwards').classList.add('d-none')
    document.querySelector('#divCustomize').classList.remove('d-none')
    loadCustomizeStep()
})

document.querySelector('#btnBackEducation').addEventListener('click',() => {
    
    document.querySelector('#divEducation').classList.add('d-none')
    document.querySelector('#divJobs').classList.remove('d-none')
})

document.querySelector('#btnBackSkill').addEventListener('click',() => {
    
    document.querySelector('#divSkills').classList.add('d-none')
    document.querySelector('#divEducation').classList.remove('d-none')
})

document.querySelector('#btnBackAward').addEventListener('click',() => {
    
    document.querySelector('#divAwards').classList.add('d-none')
    document.querySelector('#divSkills').classList.remove('d-none')
})


document.querySelector('#btnNewSkill').addEventListener('click',() => {

    const strSkillName = document.querySelector('#txtSkill').value

    fetch('http://localhost:8000/skill', 
    {
        method:'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body:
            JSON.stringify({name:strSkillName})
    }
)            
    .then(result => {
        if(result.ok){
            return result.json()
        } else {
            throw new Error(result.status)
        }
    })
.then(data => {
    Swal.fire({
        title: "Added Skill",
        text: "You have added the skill to the database!",
        icon: "success"
    });

    document.getElementById('txtSkill').value = ''

})
.catch(err => {
    Swal.fire({
        title: "Error",
        text: `Make sure the skill is unique`,
        icon: "error"
    });

});

})

document.querySelector('#btnNewSchool').addEventListener('click',() => {

    const strSchool = document.querySelector('#txtSchool').value
    const strDegree = document.querySelector('#txtDegree').value
    const numGPA = document.querySelector('#numGPA').value
    const strDate = document.querySelector('#txtEducationDate').value

    fetch('http://localhost:8000/education', 
    {
        method:'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body:
            JSON.stringify({school:strSchool,degree:strDegree,gpa:numGPA,date:strDate})
    }
)            
    .then(result => {
        if(result.ok){
            return result.json()
        } else {
            throw new Error(result.status)
        }
    })
.then(data => {
    //AI helped with sweet alerts and clearing values
    Swal.fire({
        title: "Added School",
        text: "You have added the school to the database!",
        icon: "success"
    });

    document.getElementById('txtSchool').value = ''
    document.getElementById('txtDegree').value = ''
    document.getElementById('numGPA').value = ''
    document.getElementById('txtEducationDate').value = ''
})
.catch(err => {
    Swal.fire({
        title: "Error",
        text: err.message,
        icon: "error"
    });

});

})

document.querySelector('#btnNewAward').addEventListener('click',() => {

    const strAwardTitle = document.querySelector('#txtAward').value
    const strAwardDate = document.querySelector('#txtAwardDate').value


    fetch('http://localhost:8000/award', 
    {
        method:'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body:
            JSON.stringify({name:strAwardTitle,date:strAwardDate})
    }
)            
    .then(result => {
        if(result.ok){
            return result.json()
        } else {
            throw new Error(result.status)
        }
    })
.then(data => {
    Swal.fire({
        title: "Added Skill",
        text: "You have added the award to the database!",
        icon: "success"
    });

    document.getElementById('txtAward').value = ''
    document.getElementById('txtAwardDate').value = ''


})
.catch(err => {
    Swal.fire({
        title: "Error",
        text: `Make sure the Award is unique`,
        icon: "error"
    });

});

})

// Review panel - navigate back to each section
document.querySelector('#btnReviewJob').addEventListener('click',() => {
    document.querySelector('#divReview').classList.add('d-none')
    document.querySelector('#divJobs').classList.remove('d-none')
})

document.querySelector('#btnReviewEducation').addEventListener('click',() => {
    document.querySelector('#divReview').classList.add('d-none')
    document.querySelector('#divEducation').classList.remove('d-none')
})

document.querySelector('#btnReviewSkill').addEventListener('click',() => {
    document.querySelector('#divReview').classList.add('d-none')
    document.querySelector('#divSkills').classList.remove('d-none')
})

document.querySelector('#btnReviewAward').addEventListener('click',() => {
    document.querySelector('#divReview').classList.add('d-none')
    document.querySelector('#divAwards').classList.remove('d-none')
})

document.querySelector('#btnAPI').addEventListener('click',() => {
    const strNewKey = document.querySelector('#txtAPIKey').value

    GEMINI_API_KEY = strNewKey
    console.log(strNewKey)

})

function showAttribution(){
    Swal.fire({
        title: "Libraries Used",
        text: "Express, Cors, SQLite3, Google GenAI, dotenv",
        icon: "info"
    });
}

//Everything after this is AI


// ── View switching ─────────────────────────────────────────────────────────
function showPreview() {
    document.getElementById('viewBuilder').classList.add('d-none')
    document.getElementById('viewPreview').classList.remove('d-none')
    document.getElementById('navBuilder').classList.add('d-none')
    document.getElementById('navPreview').classList.remove('d-none')
    loadResume()
}

function showBuilder() {
    document.getElementById('viewPreview').classList.add('d-none')
    document.getElementById('viewBuilder').classList.remove('d-none')
    document.getElementById('navPreview').classList.add('d-none')
    document.getElementById('navBuilder').classList.remove('d-none')
}

// ── Normalize DB rows by position ──────────────────────────────────────────
function normalizeRows(rows, keys) {
    return rows.map(row => {
        const vals = Object.values(row)
        const out = {}
        keys.forEach((k, i) => out[k] = vals[i] ?? null)
        return out
    })
}

// ── Fetch & render ─────────────────────────────────────────────────────────
let resumeData = null;

// Read checked indices from customize step checkboxes
function getCheckedIndices(containerId) {
    return [...document.querySelectorAll(`#${containerId} input[type=checkbox]`)]
        .map((cb, i) => cb.checked ? i : -1)
        .filter(i => i !== -1)
}

async function loadResume() {
    document.getElementById('btnAiReview').disabled = true

    try {
        // If the customize step was visited, use its stored data and apply checkbox filters.
        // Otherwise fetch fresh from the server and show everything.
        if (allResumeData) {
            resumeData = {
                jobs:      getCheckedIndices('checkJobs').map(i => allResumeData.jobs[i]),
                education: getCheckedIndices('checkEducation').map(i => allResumeData.education[i]),
                skills:    getCheckedIndices('checkSkills').map(i => allResumeData.skills[i]),
                awards:    getCheckedIndices('checkAwards').map(i => allResumeData.awards[i]),
            }
        } else {
            const res = await fetch('http://localhost:8000/resume-data')
            if (!res.ok) throw new Error(`Server error ${res.status}`)
            const raw = await res.json()
            resumeData = {
                jobs:      normalizeRows(raw.jobs,      ['title','responsibilities','date']),
                education: normalizeRows(raw.education, ['school','degree','gpa','date']),
                skills:    normalizeRows(raw.skills,    ['name']),
                awards:    normalizeRows(raw.awards,    ['name','date']),
            }
        }

        renderPreview(resumeData)
        document.getElementById('btnAiReview').disabled = false
    } catch (err) {
        document.getElementById('resume-content').innerHTML =
            `<div class="alert alert-danger">Could not connect to the server.<br><small>${err.message}</small></div>`
    }
}

function renderPreview({ jobs, education, skills, awards }) {
    const content = document.getElementById('resume-content')
    content.innerHTML = `
        <div class="border-bottom border-2 pb-3 mb-4">
            <h1 class="display-5 fw-bold mb-1">Your Name</h1>
            <span class="text-muted">${escHtml(jobs.length ? jobs[0].title : 'Professional Resume')}</span>
        </div>

        ${jobs.length ? `
        <div class="mb-4">
            <h6 class="text-uppercase text-secondary fw-semibold mb-3 border-bottom pb-2">Experience</h6>
            ${jobs.map(j => `
                <div class="mb-3">
                    <div class="d-flex justify-content-between align-items-baseline">
                        <span class="fw-semibold">${escHtml(j.title)}</span>
                        <small class="text-muted">${escHtml(j.date || '')}</small>
                    </div>
                    <p class="text-secondary small mb-0">${escHtml(j.responsibilities)}</p>
                </div>
            `).join('')}
        </div>` : ''}

        ${education.length ? `
        <div class="mb-4">
            <h6 class="text-uppercase text-secondary fw-semibold mb-3 border-bottom pb-2">Education</h6>
            ${education.map(e => `
                <div class="mb-3">
                    <div class="d-flex justify-content-between align-items-baseline">
                        <span class="fw-semibold">${escHtml(e.school)}</span>
                        <small class="text-muted">${escHtml(e.date || '')}</small>
                    </div>
                    <small class="text-muted">${escHtml(e.degree)}${e.gpa ? ` &middot; GPA ${e.gpa}` : ''}</small>
                </div>
            `).join('')}
        </div>` : ''}

        ${skills.length ? `
        <div class="mb-4">
            <h6 class="text-uppercase text-secondary fw-semibold mb-3 border-bottom pb-2">Skills</h6>
            <div class="d-flex flex-wrap gap-2">
                ${skills.map(s => `<span class="badge bg-secondary fw-normal">${escHtml(s.name)}</span>`).join('')}
            </div>
        </div>` : ''}

        ${awards.length ? `
        <div class="mb-2">
            <h6 class="text-uppercase text-secondary fw-semibold mb-3 border-bottom pb-2">Awards &amp; Honors</h6>
            ${awards.map(a => `
                <div class="d-flex justify-content-between border-bottom border-light py-2">
                    <span class="small">${escHtml(a.name)}</span>
                    <small class="text-muted">${escHtml(a.date || '')}</small>
                </div>
            `).join('')}
        </div>` : ''}
    `
}

function escHtml(str) {
    return String(str || '')
        .replace(/&/g,'&amp;').replace(/</g,'&lt;')
        .replace(/>/g,'&gt;').replace(/"/g,'&quot;')
}

// ── Toast ──────────────────────────────────────────────────────────────────
function showToast(msg) {
    document.getElementById('toastMsg').textContent = msg
    bootstrap.Toast.getOrCreateInstance(document.getElementById('liveToast')).show()
}

// ── AI Review ──────────────────────────────────────────────────────────────
async function getAiReview() {
    if (!resumeData) return

    bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('aiOffcanvas')).show()
    document.getElementById('ai-loading').classList.remove('d-none')
    document.getElementById('ai-content').innerHTML = ''

    try {
        const res = await fetch('http://localhost:8000/ai-review', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(resumeData)
        })
        if (!res.ok) throw new Error(`Server error ${res.status}`)
        const data = await res.json()
        document.getElementById('ai-loading').classList.add('d-none')
        document.getElementById('ai-content').innerHTML = formatAiFeedback(data.feedback)
    } catch (err) {
        document.getElementById('ai-loading').classList.add('d-none')
        document.getElementById('ai-content').innerHTML =
            `<div class="alert alert-danger">Could not get AI feedback.<br><small>${err.message}</small></div>`
    }
}

// ── Format Gemini markdown to HTML ─────────────────────────────────────────
function formatAiFeedback(text) {
    return text
        .replace(/^### (.+)$/gm, '<h6 class="fw-semibold text-secondary text-uppercase mt-3 mb-1 border-bottom pb-1">$1</h6>')
        .replace(/^## (.+)$/gm,  '<h5 class="fw-semibold mt-3 mb-1">$1</h5>')
        .replace(/^# (.+)$/gm,   '<h5 class="fw-semibold mt-3 mb-1">$1</h5>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/^\* (.+)$/gm, '<li class="mb-1">$1</li>')
        .replace(/^- (.+)$/gm,  '<li class="mb-1">$1</li>')
        .replace(/(<li.*<\/li>\n?)+/g, '<ul class="ps-3 mb-2">$&</ul>')
        .replace(/\n\n/g, '</p><p class="small">')
        .replace(/^(?!<[hul])(.+)$/gm, '<p class="small">$1</p>')
        .replace(/<p class="small"><\/p>/g, '')
}

// ── Customize step ─────────────────────────────────────────────────────────

// Stores the full dataset fetched during the customize step
let allResumeData = null

function loadCustomizeStep() {
    document.querySelector('#customizeLoading').classList.remove('d-none')
    document.querySelector('#customizeLists').classList.add('d-none')

    fetch('http://localhost:8000/resume-data')
        .then(r => r.ok ? r.json() : Promise.reject(r.status))
        .then(raw => {
            // Store normalized data so loadResume can filter it without re-fetching
            allResumeData = {
                jobs:      normalizeRows(raw.jobs,      ['title','responsibilities','date']),
                education: normalizeRows(raw.education, ['school','degree','gpa','date']),
                skills:    normalizeRows(raw.skills,    ['name']),
                awards:    normalizeRows(raw.awards,    ['name','date']),
            }

            buildCheckboxes('checkJobs',      allResumeData.jobs,      j => `${j.title} (${j.date || 'no date'})`)
            buildCheckboxes('checkEducation', allResumeData.education, e => `${e.school} – ${e.degree}`)
            buildCheckboxes('checkSkills',    allResumeData.skills,    s => s.name)
            buildCheckboxes('checkAwards',    allResumeData.awards,    a => `${a.name} (${a.date || 'no date'})`)

            document.querySelector('#customizeLoading').classList.add('d-none')
            document.querySelector('#customizeLists').classList.remove('d-none')
        })
        .catch(() => {
            document.querySelector('#customizeLoading').innerHTML =
                '<p class="text-danger small">Could not load data from server.</p>'
        })
}

function buildCheckboxes(containerId, items, labelFn) {
    const container = document.querySelector('#' + containerId)
    if (!items.length) {
        container.innerHTML = '<p class="text-muted small fst-italic">Nothing added yet.</p>'
        return
    }
    container.innerHTML = items.map((item, i) => `
        <div class="form-check">
            <input class="form-check-input" type="checkbox" id="${containerId}_${i}"
                   data-section="${containerId}" data-index="${i}" checked>
            <label class="form-check-label small" for="${containerId}_${i}">
                ${labelFn(item)}
            </label>
        </div>
    `).join('')
}

document.querySelector('#btnBackCustomize').addEventListener('click', () => {
    document.querySelector('#divCustomize').classList.add('d-none')
    document.querySelector('#divAwards').classList.remove('d-none')
})

document.querySelector('#btnNextCustomize').addEventListener('click', () => {
    document.querySelector('#divCustomize').classList.add('d-none')
    document.querySelector('#divReview').classList.remove('d-none')
})
