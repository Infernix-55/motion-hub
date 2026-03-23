// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

const slides = document.querySelectorAll(".hero-slider .slide");
  let current = 0;

  function nextSlide() {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }

  setInterval(nextSlide, 4000); // Change slide every 4 seconds

// BMI Calculator
const bmiForm = document.getElementById('bmiForm');
if (bmiForm) {
  bmiForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const height = parseFloat(document.getElementById('height').value) / 100; // Convert cm to m
    const weight = parseFloat(document.getElementById('weight').value);
    
    if (height <= 0 || weight <= 0) {
      alert('Please enter valid measurements');
      return;
    }
    
    const bmi = (weight / (height * height)).toFixed(1);
    document.getElementById('bmiValue').textContent = bmi;
    
    let category = '';
    if (bmi < 18.5) {
      category = 'Underweight - You may need to gain weight. Consult a healthcare professional.';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Normal Weight - Great! Maintain your healthy lifestyle.';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight - Consider a balanced diet and exercise program.';
    } else {
      category = 'Obese - Consult a healthcare professional for personalized advice.';
    }
    
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('bmiResult').style.display = 'block';
  });
}

// Submit page form data handler
function handleSubmitPageData() {
    const dataBox = document.getElementById('dataBox');
    if (!dataBox) return; // Exit if not on submit page

    const formData = JSON.parse(localStorage.getItem('formData') || '{}');

    if (Object.keys(formData).length === 0) {
        dataBox.innerHTML = '<p style="color: #cbd5f5; text-align: center;">No form data received.</p>';
    } else {
        let html = '';
        
        if (formData.firstName) {
            html += `<div class="data-item">
                <div class="data-label">First Name</div>
                <div class="data-value">${formData.firstName}</div>
            </div>`;
        }
        
        if (formData.lastName) {
            html += `<div class="data-item">
                <div class="data-label">Last Name</div>
                <div class="data-value">${formData.lastName}</div>
            </div>`;
        }
        
        if (formData.email) {
            html += `<div class="data-item">
                <div class="data-label">Email Address</div>
                <div class="data-value">${formData.email}</div>
            </div>`;
        }
        
        if (formData.comment) {
            html += `<div class="data-item">
                <div class="data-label">Your Message</div>
                <div class="data-value">${formData.comment}</div>
            </div>`;
        }
        
        dataBox.innerHTML = html;
    }

    // Keep localStorage - don't clear it so users can access plans page later!
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
    handleSubmitPageData();
});

// Plans page specific functionality

// Handle BMI calculation and plan recommendation
function handlePlansPageBmi() {
    const bmiForm = document.getElementById('plansFormBmi');
    if (!bmiForm) return; // Exit if not on plans page

    bmiForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const height = parseFloat(document.getElementById('planHeight').value) / 100; // Convert cm to m
        const weight = parseFloat(document.getElementById('planWeight').value);

        if (height <= 0 || weight <= 0) {
            alert('Please enter valid measurements');
            return;
        }

        const bmi = (weight / (height * height)).toFixed(1);
        document.getElementById('planBmiValue').textContent = bmi;

        let category = '';
        let recommendedPlanCard = '';

        // Determine BMI category and recommended plan
        if (bmi < 18.5) {
            category = 'Underweight - Consider gaining weight before intense training. Start with Beginner plan.';
            recommendedPlanCard = createPlanCard('🔥 Beginner Plan', 'Perfect for building a foundation before advanced training.', '3 workouts per week', '30-45 minutes per session', 'Full-body exercises', 'Technique focus');
        } else if (bmi >= 18.5 && bmi < 25) {
            category = 'Normal Weight - Excellent! Choose Beginner or Advanced based on your experience.';
            recommendedPlanCard = createPlanCard('⚡ Advanced Plan', 'You\'re at an ideal weight! Push your limits with advanced training.', '5-6 workouts per week', '60-90 minutes per session', 'Specialized programs', 'Peak performance training');
        } else if (bmi >= 25 && bmi < 30) {
            category = 'Overweight - Intermediate plan with focus on cardio and balanced strength.';
            recommendedPlanCard = createPlanCard('💪 Intermediate Plan', 'Build strength while managing weight with balanced workouts.', '4 workouts per week', '45-60 minutes per session', 'Split training routines', 'Progressive overload');
        } else {
            category = 'Obese - Start with Beginner plan and gradually progress. Consult a professional.';
            recommendedPlanCard = createPlanCard('🔥 Beginner Plan', 'Start your fitness journey safely with modified exercises.', '3 workouts per week', '30-45 minutes per session', 'Full-body exercises', 'Technique focus');
        }

        document.getElementById('planBmiCategory').textContent = category;
        document.getElementById('planBmiResult').style.display = 'block';

        // Show recommended plan
        document.getElementById('recommendedPlanCard').innerHTML = recommendedPlanCard;
        document.getElementById('recommendedPlan').style.display = 'grid';
        document.getElementById('recommendedTitle').style.display = 'block';

        // Scroll to recommended plan
        setTimeout(() => {
            document.getElementById('recommendedTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
    });
}

// Helper function to create plan card HTML
function createPlanCard(title, description, ...features) {
    let featuresList = features.map(feature => `<li>${feature}</li>`).join('');
    return `
        <div class="plan-card" style="border-color: rgba(249, 115, 22, 0.5); box-shadow: 0 0 20px rgba(249, 115, 22, 0.3);">
            <h3>${title}</h3>
            <p class="plan-description">${description}</p>
            <ul class="plan-features">
                ${featuresList}
            </ul>
            <p style="color: #22c55e; font-size: 14px; font-weight: 700; margin-top: 15px;">✓ Recommended for you</p>
        </div>
    `;
}

// Check if user is subscribed and show appropriate content
function checkPlansPageSubscription() {
    const subscriptionGate = document.getElementById('subscriptionGate');
    const plansContent = document.getElementById('plansContent');
    
    if (!subscriptionGate || !plansContent) return; // Exit if not on plans page

    const isSubscribed = localStorage.getItem('formData');

    if (isSubscribed) {
        // User has subscribed, show plans content
        subscriptionGate.style.display = 'none';
        plansContent.classList.add('active');
    } else {
        // User has not subscribed, show subscription gate
        subscriptionGate.style.display = 'block';
        plansContent.classList.remove('active');
    }
}

// Initialize plans page on load
document.addEventListener('DOMContentLoaded', function() {
    handleSubmitPageData();
    checkPlansPageSubscription();
    handlePlansPageBmi();
});

// Training page subscription check
function handleTrainingPageSubscription() {
    const isSubscribed = localStorage.getItem('formData');
    const trainingForm = document.getElementById('trainingForm');
    const alreadySubscribedDiv = document.getElementById('alreadySubscribed');

    if (!trainingForm || !alreadySubscribedDiv) return; // Exit if not on training page

    if (isSubscribed) {
        // User is already subscribed
        trainingForm.style.display = 'none';
        alreadySubscribedDiv.style.display = 'block';
    } else {
        // User is not subscribed yet
        trainingForm.style.display = 'block';
        alreadySubscribedDiv.style.display = 'none';
    }
}

// Training form submission handler
function handleTrainingFormSubmission() {
    const trainingForm = document.getElementById('trainingForm');
    if (!trainingForm) return; // Exit if not on training page

    trainingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('userEmail').value,
            comment: document.getElementById('userComment').value
        };
        
        // Store in localStorage
        localStorage.setItem('formData', JSON.stringify(formData));
        
        // Redirect to submit page
        window.location.href = 'submit.html';
    });
}

// Initialize training page on load
document.addEventListener('DOMContentLoaded', function() {
    handleTrainingPageSubscription();
    handleTrainingFormSubmission();
});
