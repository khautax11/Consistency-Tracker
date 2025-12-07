/*DOM ELEMENTS*/
const activityForm = document.getElementById('activityForm');
const activityInput = document.getElementById('activityInput');
const activityList = document.getElementById('activityList');
const progressChartCtx = document.getElementById('progressChart');

/* ========== ACTIVITY DATA ========== */
let activities = [];

/* ==========  ADD NEW ACTIVITY ========== */
activityForm.addEventListener('submit',(e) => {
    e.preventDefault();
    const name=activityInput.value.trim();
     if (name === '') return alert('Please enter an activity.');

// Check for duplicate activity//
const exists = activities.some(activity =>
  activity.name.toLowerCase() === name.toLowerCase());
      if (exists) return alert('Sorry!!, This activity already exists.');

     
     //Create New activity object//
const activity = {name,history:[]};
  activities.push(activity);
  saveToLocalStorage(); // Save after adding new activity
  activityInput.value = '';
  renderActivities();
  updateChart();
});

  /* ======= Render Activities ======= */
function renderActivities() {
  activityList.innerHTML = ''; // Clear list

  activities.forEach((activity, index) => {
    const item = document.createElement('div');
    item.classList.add('activity-item');
    

    const nameSpan = document.createElement('span')
    nameSpan.textContent = activity.name;

//==========Check-IN BUTTON=======//
    const checkBtn = document.createElement('button')
    checkBtn.textContent = 'check-in';
    checkBtn.addEventListener('click', () => checkIn(index));

 //==========EDIT BUTTON=======//
 const editbtn =  document.createElement('button');
  editbtn.textContent = 'Edit'; 
  editbtn.addEventListener('click', () => {
    const newName = prompt('Edit activity name:', activity.name);
    if (newName && newName.trim() !== '') {
      activities[index].name = newName.trim();
      saveToLocalStorage(); // save after editing
      renderActivities();
      updateChart();
    }
  });


 
 //==========DELETE BUTTON=======//
 const deleteBtn =document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to remove this activity?')) {
      activities.splice(index, 1);
      saveToLocalStorage(); // save after editing
      renderActivities();
      updateChart();
    }
  });


   item.appendChild(nameSpan);
   item.appendChild(checkBtn);
   item.appendChild(editbtn);
   item.appendChild(deleteBtn);


// Show check-in history dates
const historyList = document.createElement('ul');
historyList.classList.add('history-list'); // optional class for styling

activity.history.forEach(date => {
  const li = document.createElement('li');
  li.textContent = date;
  historyList.appendChild(li);
});

item.appendChild(historyList);

   activityList.appendChild(item);

  });


}

// ========== CHECK-IN ACTIVITY ========== //
function checkIn(index) {
  const today =new Date().toLocaleDateString();
  if (!activities[index].history.includes(today)) {
    activities[index].history.push(today);
    saveToLocalStorage();// Save after check-in
    renderActivities();
    updateChart();
  }
}

/* ========== SAVE TO LOCAL STORAGE========== */
function saveToLocalStorage() {
  localStorage.setItem('activities',
    JSON.stringify(activities));
} 
/* ========== LOAD FROM LOCAL STORAGE========== */
window.addEventListener('load', () => {
  const data = localStorage.getItem('activities');
  if (data)  {
    activities = JSON.parse(data);
    renderActivities();
    updateChart();
  
  }
});
