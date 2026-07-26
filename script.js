const steps = document.querySelectorAll('.step');
let currentStep = 0;

document.getElementById('yesBtn').onclick = () => moveStep(1);

// Move the "No / Maybe next time" button on hover
const noBtn = document.getElementById('noBtn');
noBtn.addEventListener('mouseover', () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 50);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 50);
  noBtn.style.position = 'fixed';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

document.getElementById('next1').onclick = () => {
  const dateInput = document.getElementById('datePicker');
  if (!dateInput.value) {
    alert("Please pick a date first! 😊");
    return;
  }
  moveStep(2);
};

document.getElementById('next2').onclick = () => moveStep(3);

function moveStep(n) {
  steps[currentStep].classList.remove('active');
  currentStep = n;
  steps[currentStep].classList.add('active');
}

// Form Submission via AJAX to Formspree
const form = document.getElementById('inviteForm');
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const data = new FormData(form);
  
  fetch(form.action, {
    method: 'POST',
    body: data,
    headers: {
      'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      moveStep(4); // Move to the final celebration step
      triggerConfetti();
    } else {
      alert("Oops! Make sure your Formspree form is active.");
    }
  }).catch(error => {
    alert("Oops! Something went wrong submitting your choice.");
  });
});

function triggerConfetti() {
  const canvas = document.getElementById('confetti');
  const myConfetti = confetti.create(canvas, { resize: true });
  myConfetti({ particleCount: 400, spread: 70, origin: { y: 0.6 } });
}