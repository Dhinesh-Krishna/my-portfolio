const form = document.getElementById('registrationForm');
const teamsTableBody = document.getElementById('teamsTableBody');
const teamCountEl = document.getElementById('teamCount');
const modal = document.getElementById('successModal');
const modalMessage = document.getElementById('modalMessage');
const closeModalBtn = document.getElementById('closeModalBtn');
const matchdayCountdown = document.getElementById('matchdayCountdown');
const copyVenueBtn = document.getElementById('copyVenueBtn');
const copyVenueStatus = document.getElementById('copyVenueStatus');

let registeredCount = 3;
const maxSlots = 16;

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (registeredCount >= maxSlots) {
    alert('Sorry, all 16 tournament slots are full!');
    return;
  }

  // Capture form inputs
  const teamName = document.getElementById('teamName').value.trim();
  const locality = document.getElementById('locality').value;
  const category = document.getElementById('category').value;
  const captainName = document.getElementById('captainName').value.trim();
  const playersInput = document.getElementById('players').value.trim();

  // Validate squad size (5 to 8 players)
  const playerList = playersInput
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  if (playerList.length < 5 || playerList.length > 8) {
    alert(`Please enter between 5 and 8 players separated by commas. You entered ${playerList.length}.`);
    return;
  }

  // Increment count & append new row to table
  registeredCount++;
  teamCountEl.textContent = registeredCount;

  const newRow = document.createElement('tr');
  newRow.innerHTML = `
    <td>${registeredCount}</td>
    <td>${escapeHTML(teamName)}</td>
    <td>${escapeHTML(locality)}</td>
    <td>${escapeHTML(category)}</td>
    <td>${escapeHTML(captainName)}</td>
    <td><span class="status-pending">Pending Payment</span></td>
  `;
  teamsTableBody.appendChild(newRow);

  // Show confirmation modal
  modalMessage.textContent = `Team "${teamName}" (Captain: ${captainName}, ${playerList.length} players) has been provisionally registered for Slot #${registeredCount}.`;
  modal.classList.remove('hidden');

  // Reset form
  form.reset();
});

closeModalBtn.addEventListener('click', function () {
  modal.classList.add('hidden');
});

const matchdayStart = new Date(2026, 11, 19);
const matchdayEnd = new Date(2026, 11, 21);

function updateMatchdayCountdown() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (today < matchdayStart) {
    const daysRemaining = Math.ceil((matchdayStart - today) / 86400000);
    matchdayCountdown.textContent = `${daysRemaining} days to go`;
  } else if (today < matchdayEnd) {
    matchdayCountdown.textContent = "It's matchday!";
  } else {
    matchdayCountdown.textContent = 'Thanks for playing!';
  }
}

updateMatchdayCountdown();
window.setInterval(updateMatchdayCountdown, 3600000);

copyVenueBtn.addEventListener('click', async function () {
  const venue = 'KickOff Arena, Indiranagar, Bengaluru';

  try {
    await navigator.clipboard.writeText(venue);
    copyVenueStatus.textContent = 'Venue copied to clipboard.';
  } catch (error) {
    copyVenueStatus.textContent = 'Could not copy the venue. Use “Get directions” instead.';
  }
});

// Close modal when clicking outside the box
modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    modal.classList.add('hidden');
  }
});

const matchCards = document.querySelectorAll('.match-card');

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('has-scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  matchCards.forEach((card) => revealObserver.observe(card));
} else {
  matchCards.forEach((card) => card.classList.add('is-visible'));
}

// Prevent HTML injection in table rows
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}