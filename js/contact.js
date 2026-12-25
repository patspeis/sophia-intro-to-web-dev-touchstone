/* select the form, its preference fields, and the feedback areas */
const form = document.querySelector("#inquiry-form");
const interest = document.querySelector("#interest");
const availability = document.querySelector("#availability");
const nextStep = document.querySelector("#interest-next-step");
const status = document.querySelector("#inquiry-status");

/* maps each interest to a next step tip */
const interestTips = {
  volunteer: "Tell us which role interests you: events, animal transport, or sorting supplies.",
  foster: "Tell us about your household and what kinds of pets you could take in.",
  adoption: "Tell us what kind of pet you are looking for and ask about arranging a visit."
};

/* array of required field ids and their messages for empty values */
const requiredFields = [
  { id: "name", message: "Enter your name." },
  { id: "email", message: "Enter your email address." },
  { id: "interest", message: "Choose how you would like to get involved." },
  { id: "availability", message: "Tell us the days and times you are usually free." },
  { id: "message", message: "Write a short message about your inquiry." }
];

/* show the tip for the selected interest or clear it if no interest is selected */
function showNextStep() {
  nextStep.textContent = interestTips[interest.value] || "";
}

/* save a preference in sessionstorage or remove it when the field is cleared */
function savePreference(key, value) {
  if (value) {
    sessionStorage.setItem(key, value);
  } else {
    sessionStorage.removeItem(key);
  }
}

/* restore the saved interest and availability then show the matching tip */
function restorePreferences() {
  const savedInterest = sessionStorage.getItem("rescue-interest");
  if (interestTips[savedInterest]) {
    interest.value = savedInterest;
  }
  availability.value = sessionStorage.getItem("rescue-availability") || "";
  showNextStep();
}

/* check for an empty value or an invalid email format show feedback, and return true if the field passes */
function validateField(rule) {
  const field = document.getElementById(rule.id);
  const feedback = document.getElementById(rule.id + "-error");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let error = "";

  if (!field.value.trim()) {
    error = rule.message;
  } else if (rule.id === "email" && !emailPattern.test(field.value.trim())) {
    error = "Enter an email address like name@example.com.";
  }

  feedback.textContent = error;
  if (error) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.setAttribute("aria-invalid", "false");
  }
  return !error;
}

/* keep the demo form on the page check every required field then show the result */
function checkInquiry(event) {
  event.preventDefault();
  let formIsValid = true;

  for (let i = 0; i < requiredFields.length; i++) {
    if (!validateField(requiredFields[i])) {
      formIsValid = false;
    }
  }

  if (!formIsValid) {
    status.textContent = "Fix the fields marked above and try again.";
  } else {
    status.textContent = "Your inquiry passed the checks. This demo does not send it to the rescue.";
  }
}

/* update the tip and save the selection when the interest changes */
interest.addEventListener("change", function () {
  showNextStep();
  savePreference("rescue-interest", interest.value);
});

/* save availability as the user types */
availability.addEventListener("input", function () {
  savePreference("rescue-availability", availability.value);
});

/* clear the previous submission message when the user edits the form */
form.addEventListener("input", function () {
  status.textContent = "";
});

/* check a field again as the user edits it after an error */
for (let i = 0; i < requiredFields.length; i++) {
  const rule = requiredFields[i];
  const field = document.getElementById(rule.id);
  field.addEventListener("input", function () {
    if (field.getAttribute("aria-invalid") === "true") {
      validateField(rule);
    }
  });
}

/* check the fields when the submit button is activated */
const submitButton = document.querySelector('#inquiry-form button[type="submit"]');
submitButton.addEventListener("click", checkInquiry);
form.addEventListener("submit", checkInquiry);

/* restore saved preferences when the page loads */
restorePreferences();
