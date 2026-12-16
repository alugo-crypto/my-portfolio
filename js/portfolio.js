// Show or hide the landscaping project description on the Projects page.
const detailsButton = document.querySelector('#project-details-button');
const projectDetails = document.querySelector('#garden-bed-details');

if (detailsButton && projectDetails) {
  function setProjectDetails(expanded) {
    projectDetails.hidden = !expanded;
    detailsButton.setAttribute('aria-expanded', String(expanded));
    detailsButton.textContent = expanded ? 'Hide project details' : 'Show project details';
  }

  setProjectDetails(false);
  detailsButton.hidden = false;
  detailsButton.addEventListener('click', () => {
    setProjectDetails(projectDetails.hidden);
  });
}

// Validate the three required contact fields and show their errors in the page.
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  const fields = [...contactForm.querySelectorAll('[required]')];
  const contactStatus = document.querySelector('#contact-status');

  function validateField(field) {
    const error = document.querySelector(`#${field.id}-error`);
    let message = '';

    if (!field.value.trim()) {
      message = field.dataset.requiredMessage;
    } else if (field.validity.typeMismatch) {
      message = 'Enter a valid email address, such as name@example.com.';
    }

    error.textContent = message;
    if (message) {
      field.setAttribute('aria-invalid', 'true');
    } else {
      field.removeAttribute('aria-invalid');
    }

    return message === '';
  }

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      contactStatus.textContent = '';
      if (field.hasAttribute('aria-invalid')) {
        validateField(field);
      }
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalidFields = fields.filter((field) => !validateField(field));

    if (invalidFields.length) {
      contactStatus.textContent = 'Please correct the highlighted fields.';
      invalidFields[0].focus();
      return;
    }

    contactStatus.textContent = 'Your form passed validation.';
  });

  contactForm.hidden = false;
}

// Fetch live public GitHub profile statistics when requested.
const githubButton = document.querySelector('#github-profile-button');
const githubStatus = document.querySelector('#github-profile-status');

if (githubButton && githubStatus) {
  githubButton.hidden = false;
  githubButton.addEventListener('click', async () => {
    if (githubButton.getAttribute('aria-disabled') === 'true') return;

    githubButton.setAttribute('aria-disabled', 'true');
    githubStatus.textContent = 'Loading GitHub profile…';

    try {
      const response = await fetch('https://api.github.com/users/alugo-crypto');
      if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

      const profile = await response.json();
      githubStatus.textContent = `@${profile.login} has ${profile.public_repos} public repositories.`;
    } catch {
      githubStatus.textContent = 'GitHub profile stats are unavailable right now. Please try again.';
    } finally {
      githubButton.removeAttribute('aria-disabled');
    }
  });
}
