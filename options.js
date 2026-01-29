const tabs = document.querySelectorAll('.tab');
const sections = document.querySelectorAll('#mid, #carry');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    sections.forEach(sec => sec.style.display = 'none');
    document.getElementById(tab.dataset.target).style.display = 'block';
  });
});
// выбираем все ячейки с винрейтом
  const winrateCells = document.querySelectorAll('td');

  winrateCells.forEach(td => {
  const v = parseFloat(td.textContent.replace(',', '.'));

  if (v < 55) td.classList.add('bad');
  else if (v <= 60) td.classList.add('skill');
  else td.classList.add('good');
});
const searchInput = document.getElementById('heroSearch');
const heroes = document.querySelectorAll('.hero');

searchInput.addEventListener('input', () => {
  const value = searchInput.value.toLowerCase();

  heroes.forEach(hero => {
    const name = hero.querySelector('h2').innerText.toLowerCase();
    hero.style.display = name.includes(value) ? 'block' : 'none';
  });
});
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
    }
  });
});

document.querySelectorAll('.hero').forEach(hero => {
  hero.style.opacity = 0;
  hero.style.transform = 'translateY(30px)';
  hero.style.transition = '0.4s';
  observer.observe(hero);
});

document.querySelectorAll('table').forEach(table => {
  const rows = Array.from(table.querySelectorAll('tr'));
  rows.sort((a, b) => {
    const aVal = parseFloat(a.children[1]?.innerText) || 0;
    const bVal = parseFloat(b.children[1]?.innerText) || 0;
    return bVal - aVal;
  });
  rows.forEach(r => table.appendChild(r));
});
// Проверка наличия cookie
function getCookie(name) {
  const value = "; " + document.cookie;
  const parts = value.split("; " + name + "=");
  if (parts.length === 2) return parts.pop().split(";").shift();
}

// Функция принятия cookie
function acceptCookies() {
  document.cookie = "cookies_accepted=true; path=/; max-age=" + 60*60*24*365; // 1 год
  document.getElementById('cookie-banner').style.display = 'none';

  
  console.log("Cookie приняты!");
}

// Показываем баннер, если согласие не дано
window.addEventListener('load', function() {
  if (!getCookie("cookies_accepted")) {
    document.getElementById('cookie-banner').style.display = 'block';
  }
});

// Обработчик кнопки
document.getElementById('accept-cookies').addEventListener('click', acceptCookies);