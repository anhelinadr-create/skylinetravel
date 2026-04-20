const modal = document.getElementById('bookingModal');
const modalTitle = document.getElementById('modalTourTitle');
const totalPrice = document.getElementById('totalPrice');
const priceDescription = document.getElementById('priceDescription');
const peopleCount = document.getElementById('peopleCount');
const tripDate = document.getElementById('tripDate');
const closeModal = document.getElementById('closeModal');
const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');
const openButtons = document.querySelectorAll('.open-booking');

let currentTour = {
  name: '',
  basePrice: 0,
  days: 0
};

const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0');
const dd = String(today.getDate()).padStart(2, '0');
tripDate.min = `${yyyy}-${mm}-${dd}`;

function getSeasonMultiplier(dateString) {
  if (!dateString) return 1;
  const month = new Date(dateString).getMonth() + 1;

  if ([6, 7, 8].includes(month)) return 1.15;
  if ([12, 1].includes(month)) return 1.1;

  return 1;
}

function getGroupDiscount(count) {
  if (count >= 4) return 0.93;
  return 1;
}

function formatEuro(amount) {
  return `€${Math.round(amount).toLocaleString('uk-UA')}`;
}

function calculatePrice() {
  const people = Number(peopleCount.value || 1);
  const seasonMultiplier = getSeasonMultiplier(tripDate.value);
  const discountMultiplier = getGroupDiscount(people);
  const final = currentTour.basePrice * people * seasonMultiplier * discountMultiplier;

  totalPrice.textContent = formatEuro(final);

  const seasonText = seasonMultiplier > 1 ? 'високий/святковий сезон' : 'стандартний сезон';
  const discountText = discountMultiplier < 1 ? 'застосовано групову знижку 7%' : 'без групової знижки';

  priceDescription.textContent = `${people} ос. · ${currentTour.days} дн. · ${seasonText} · ${discountText}`;
}

openButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentTour.name = button.dataset.tour;
    currentTour.basePrice = Number(button.dataset.price);
    currentTour.days = Number(button.dataset.days);

    modalTitle.textContent = currentTour.name;
    bookingForm.reset();
    successMessage.style.display = 'none';
    totalPrice.textContent = formatEuro(currentTour.basePrice);
    priceDescription.textContent = `1 ос. · ${currentTour.days} дн. · стандартний сезон · без групової знижки`;
    modal.classList.add('active');
  });
});

peopleCount.addEventListener('change', calculatePrice);
tripDate.addEventListener('change', calculatePrice);

closeModal.addEventListener('click', () => {
  modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
  }
});

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  calculatePrice();
  successMessage.style.display = 'block';
});