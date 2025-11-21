let selectedProblem = null;
let currentLanguage = 'en';

document.addEventListener('DOMContentLoaded', function() {
  const statusMessage = document.getElementById('statusMessage');
  const steps = document.querySelectorAll('.wizard-step');
  let currentStep = 1;

  // Language selector
  document.getElementById('language').addEventListener('change', function() {
    currentLanguage = this.value;
    translatePage(currentLanguage);
  });

  // Step 1: Problem selection
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function() {
      document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
      selectedProblem = this.dataset.problem;
      document.getElementById('nextToStep2').disabled = false;
    });
  });

  document.getElementById('nextToStep2').addEventListener('click', function() {
    if (selectedProblem) {
      showStep(2);
    }
  });

  // Step 2: Address
  document.getElementById('backToStep1').addEventListener('click', function() {
    showStep(1);
  });

  document.getElementById('nextToStep3').addEventListener('click', function() {
    const address = document.getElementById('address').value.trim();
    if (address) {
      showStep(3);
    } else {
      showStatusMessage('Please enter an address.', 'error');
    }
  });

  // Step 3: Description, method, and submit
  document.getElementById('backToStep2').addEventListener('click', function() {
    showStep(2);
  });

  // Method selection
  document.querySelectorAll('input[name="method"]').forEach(radio => {
    radio.addEventListener('change', function() {
      const imageGroup = document.getElementById('imageGroup');
      if (this.value === 'whatsapp') {
        imageGroup.style.display = 'block';
      } else {
        imageGroup.style.display = 'none';
      }
    });
  });

  document.getElementById('sewageReportForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const address = document.getElementById('address').value.trim();
    const description = document.getElementById('description').value.trim();
    const method = document.querySelector('input[name="method"]:checked').value;
    const image = document.getElementById('image').files[0];

    if (!selectedProblem || !address || !description) {
      showStatusMessage('Please complete all steps.', 'error');
      return;
    }

    if (method === 'whatsapp' && !image) {
      showStatusMessage('Please upload an image for WhatsApp reports.', 'error');
      return;
    }

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const fullDescription = `${getProblemDescription(selectedProblem)}\nAdditional details: ${description}`;

    const formData = new FormData();
    formData.append('description', fullDescription);
    formData.append('address', address);
    formData.append('method', method);
    formData.append('problemType', selectedProblem);
    if (image) {
      formData.append('image', image);
    }

    try {
      const response = await fetch('/send-report', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        showStatusMessage('Report sent successfully!', 'success');
        resetWizard();
      } else {
        showStatusMessage('Failed to send report. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Error sending report:', error);
      showStatusMessage('Network error. Please check your connection and try again.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Report';
    }
  });

  function showStep(stepNumber) {
    steps.forEach(step => step.classList.remove('active'));
    document.getElementById(`step${stepNumber}`).classList.add('active');
    currentStep = stepNumber;
  }

  function resetWizard() {
    selectedProblem = null;
    document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
    document.getElementById('address').value = '';
    document.getElementById('description').value = '';
    document.getElementById('image').value = '';
    document.getElementById('nextToStep2').disabled = true;
    document.querySelector('input[name="method"][value="sms"]').checked = true;
    document.getElementById('imageGroup').style.display = 'none';
    showStep(1);
  }

  function getProblemDescription(problem) {
    return getProblemDescriptionByLanguage(problem, currentLanguage);
  }

  // Initialize with default language
  translatePage(currentLanguage);

  function showStatusMessage(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = type;
    statusMessage.style.display = 'block';

    setTimeout(() => {
      statusMessage.style.display = 'none';
    }, 5000);
  }

  // Translation function
  function translatePage(language) {
    const translations = {
      en: {
        'title': 'Sewage Monitoring & Management System',
        'subtitle': 'Report sewage problems in your area',
        'enter-address': 'Enter Address',
        'address-label': 'Address:',
        'address-placeholder': 'Enter your address...',
        'additional-details': 'Additional Details',
        'description-label': 'Additional Details:',
        'description-placeholder': 'Please provide more details about the problem...',
        'send-via': 'Send via:',
        'sms': 'SMS',
        'whatsapp': 'WhatsApp',
        'upload-image': 'Upload Image:',
        'send-report': 'Send Report',
        'back': 'Back',
        'next': 'Next'
      },
      lg: {
        'title': 'Sistemu Y\'Okulabirira Amasamasa',
        'subtitle': 'Tegeeza ebizibu by\'amasamasa mu kitundu kyo',
        'enter-address': 'Wandiika Adireesi',
        'address-label': 'Adireesi:',
        'address-placeholder': 'Wandiika adireesi yo...',
        'additional-details': 'Ebisingawo',
        'description-label': 'Ebisingawo:',
        'description-placeholder': 'Wandiika ebisingawo ku kibuuzo...',
        'send-via': 'Tuma ku:',
        'sms': 'SMS',
        'whatsapp': 'WhatsApp',
        'upload-image': 'Teekawo Ekifananyi:',
        'send-report': 'Tuma Lipooti',
        'back': 'Dda',
        'next': 'Ddawo'
      }
    };

    document.querySelectorAll('[data-translate]').forEach(element => {
      const key = element.getAttribute('data-translate');
      if (translations[language][key]) {
        if (element.tagName === 'INPUT' && element.type === 'text') {
          element.placeholder = translations[language][key];
        } else if (element.tagName === 'TEXTAREA') {
          element.placeholder = translations[language][key];
        } else {
          element.textContent = translations[language][key];
        }
      }
    });

    // Translate problem cards
    document.querySelectorAll('.card').forEach(card => {
      const problem = card.dataset.problem;
      const h3 = card.querySelector('h3');
      const p = card.querySelector('p');
      if (h3 && p) {
        const desc = getProblemDescriptionByLanguage(problem, language);
        const [title, description] = desc.split(': ');
        h3.textContent = title;
        p.textContent = description;
      }
    });
  }

  // Get problem description by language
  function getProblemDescriptionByLanguage(problem, language) {
    const descriptions = {
      en: {
        'blocked-drain': 'Blocked Drain: Sewage backup from clogged pipes or drains',
        'overflow': 'Sewage Overflow: Sewage spilling out of manholes or drains',
        'odor': 'Foul Odor: Strong sewage smell in the area',
        'contamination': 'Water Contamination: Sewage mixing with drinking water or rivers',
        'broken-pipe': 'Broken Pipe: Visible damage to sewage pipes',
        'sewage-backup': 'Sewage Backup: Sewage backing up into homes or buildings',
        'manhole-missing': 'Missing Manhole Cover: Manhole cover is missing or displaced',
        'illegal-dumping': 'Illegal Dumping: Unauthorized disposal of waste into sewers',
        'street-flooding': 'Street Flooding: Sewage flooding streets or sidewalks',
        'pump-failure': 'Pump Station Failure: Sewage pump station not functioning',
        'grease-buildup': 'Grease Buildup: Excessive grease or fat in sewer lines',
        'root-intrusion': 'Tree Root Intrusion: Tree roots growing into sewer pipes',
        'aging-infrastructure': 'Aging Infrastructure: Old or deteriorating sewer system components',
        'other': 'Other Issue: Other sewage-related problem'
      },
      lg: {
        'blocked-drain': 'Akasaka Akazibwa: Amasamasa agaya mu mpipi ezizibiddwa',
        'overflow': 'Amasamasa Agayira: Amasamasa agayira mu manhole oba mu mpipi',
        'odor': 'Akavundu: Akavundu akabi ak\'amasamasa mu kitundu',
        'contamination': 'Amasamasa Gabiika: Amasamasa gabiika mu mazzi aganywabwe oba mu migga',
        'broken-pipe': 'Akasaka Akamenyeka: Akasaka akamenyeka akalabika',
        'sewage-backup': 'Amasamasa Gagaya: Amasamasa gagaya mu nyumba oba mu bifo',
        'manhole-missing': 'Akasaka Akabula: Akasaka ak\'omugga kabula oba kakyusiddwa',
        'illegal-dumping': 'Okusasula Okutaliimu: Okusasula ebintu mu mpipi mu butaliimu',
        'street-flooding': 'Amasamasa Gabiika: Amasamasa gabiika mu migga oba mu nnimiro',
        'pump-failure': 'Akasaka Ak\'Empompo Katakola: Akasaka ak\'empompo katakola',
        'grease-buildup': 'Akavundu Ak\'Amavuta: Amavuta amangi mu mpipi',
        'root-intrusion': 'Emizi Egiyingira: Emizi egiyingira mu mpipi',
        'aging-infrastructure': 'Ebintu Ebikadde: Ebintu ebikadde ebikozesa amasamasa',
        'other': 'Ekindi: Ekindi ekitaliimu ekikwata ku masamasa'
      }
    };
    return descriptions[language][problem] || descriptions.en[problem];
  }
});
