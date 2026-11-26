const localDate = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Jerusalem'});
const cells = [...document.querySelectorAll('[data-day]')];
const columns = [...document.querySelectorAll('thead th[data-day]')];
const exams = [...document.querySelectorAll('article')];
const examDays = new Set(cells.filter(cell => cell.querySelector('.badge')).map(cell => cell.dataset.day));
const nextLine = document.querySelector('#next');
let previousDay;

function updateDates() {
  const today = localDate.format(new Date());
  if (today === previousDay) return;
  previousDay = today;
  for (const cell of cells) cell.classList.toggle('today', cell.dataset.day === today);
  for (const exam of exams) {
    const date = exam.querySelector('time').dateTime;
    exam.classList.toggle('past', date < today);
    exam.classList.toggle('today', date === today);
    exam.querySelector('.today-label')?.remove();
    if (date === today) {
      const label = document.createElement('strong');
      label.className = 'today-label';
      label.textContent = 'اليوم';
      exam.querySelector('.date').append(label);
    }
  }
  const next = columns.find(cell => cell.dataset.day >= today && examDays.has(cell.dataset.day));
  nextLine.hidden = !next;
  if (next) {
    const day = next.querySelector('small').textContent;
    const stamp = next.querySelector('time').cloneNode(true);
    nextLine.replaceChildren('الامتحان القادم يوم ' + day + ' ', stamp, next.dataset.day === today ? '، اليوم' : '');
  }
}
updateDates();
setInterval(updateDates, 30000);
window.addEventListener('pageshow', updateDates);
const printButton = document.querySelector('#print');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());
