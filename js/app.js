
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
    document.querySelector('#divReview').classList.remove('d-none')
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



