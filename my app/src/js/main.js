import '../styles/main.scss'
import logoImg from '../assets/icons/logo.svg'
import officeImg from '../assets/img/hero.png'
import callIcon from '../assets/icons/call.png'
import chatIcon from '../assets/icons/chat.png'
import profileIcon from '../assets/icons/profile.png'
import repairIcon from '../assets/icons/repair.png'
import statusIcon from '../assets/icons/checkstatus.png'

const app = document.querySelector('.app')

app.innerHTML = `
  <aside class="sidebar" id="sidebar" aria-label="Боковая панель навигации">
    <div class="sidebar__top">
      <button class="round-button sidebar__close" id="closeBtn" type="button" aria-label="Закрыть меню">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <a href="/" class="sidebar__logo" aria-label="CPS — главная">
        <img src="${logoImg}" alt="CPS">
      </a>
      <button class="round-button sidebar__search" type="button" aria-label="Поиск">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.2 4.2"/></svg>
      </button>
    </div>

    <nav class="navigation" aria-label="Основная навигация">
      <ul class="navigation__list">
        <li class="navigation__item navigation__item--active"><a href="#">Ремонт техники</a></li>
        <li class="navigation__item"><a href="#">Услуги и сервисы</a></li>
        <li class="navigation__item"><a href="#">Корпоративным клиентам</a></li>
        <li class="navigation__item"><a href="#">Продавцам техники</a></li>
        <li class="navigation__item"><a href="#">Партнерам</a></li>
        <li class="navigation__item"><a href="#">Производителям</a></li>
        <li class="navigation__item"><a href="#">Наши сервисные центры</a></li>
        <li class="navigation__item"><a href="#">Контакты</a></li>
      </ul>
    </nav>

    <footer class="sidebar__footer">
      <div class="contact-buttons" aria-label="Быстрые контакты">
        <a class="round-button" href="tel:88008908900" aria-label="Позвонить"><img src="${callIcon}" alt=""></a>
        <a class="round-button" href="mailto:mail@cps.com" aria-label="Написать сообщение"><img src="${chatIcon}" alt=""></a>
        <a class="round-button" href="#" aria-label="Профиль"><img src="${profileIcon}" alt=""></a>
      </div>
      <a class="sidebar__email" href="mailto:mail@cps.com">mail@cps.com</a>
      <a class="sidebar__phone" href="tel:88008908900">8 800 890 8900</a>
      <div class="languages" aria-label="Выбор языка">
        <button class="languages__link languages__link--muted" data-lang="RU" type="button">RU</button>
        <button class="languages__link languages__link--active" data-lang="EN" type="button">EN</button>
        <button class="languages__link" data-lang="CH" type="button">CH</button>
      </div>
    </footer>
  </aside>

  <button class="sidebar-reopen" id="openBtn" type="button" aria-label="Открыть меню">
    <span class="sidebar-reopen__line"></span><span class="sidebar-reopen__line"></span><span class="sidebar-reopen__line"></span>
  </button>
  <div class="overlay" id="overlay"></div>

  <header class="header">
    <div class="header__container">
      <div class="header__brand">
        <button class="round-button header__burger" id="burgerBtn" type="button" aria-label="Открыть меню">
          <span class="header__burger-line"></span><span class="header__burger-line"></span><span class="header__burger-line"></span>
        </button>
        <a href="/" class="header__logo" aria-label="CPS — главная"><img src="${logoImg}" alt="CPS"></a>
      </div>
      <div class="header__right">
        <div class="header__contacts" aria-label="Контакты">
          <a class="round-button" href="tel:88008908900" aria-label="Позвонить"><img src="${callIcon}" alt=""></a>
          <a class="round-button" href="mailto:mail@cps.com" aria-label="Написать"><img src="${chatIcon}" alt=""></a>
          <a class="round-button" href="#" aria-label="Профиль"><img src="${profileIcon}" alt=""></a>
        </div>
        <span class="header__divider" aria-hidden="true"></span>
        <div class="header__actions">
          <a class="header__action" href="#" aria-label="Оставить заявку"><span>Оставить заявку</span><img src="${repairIcon}" alt=""></a>
          <a class="header__action" href="#" aria-label="Статус ремонта"><span>Статус ремонта</span><img src="${statusIcon}" alt=""></a>
        </div>
      </div>
    </div>
  </header>

  <main class="main">
    <div class="main__container">
      <div class="page-header">
        <h1 class="page-title">Услуги и сервисы</h1>
        <div class="page-actions">
          <a class="action-link" href="#">Оставить заявку <img src="${repairIcon}" alt=""></a>
          <a class="action-link" href="#">Статус ремонта <img src="${statusIcon}" alt=""></a>
        </div>
      </div>

      <nav class="tabs" aria-label="Разделы услуг">
        <ul class="tabs__list">
          <li class="tabs__item"><a href="#" class="tabs__link tabs__link--brands">Ремонтируемые бренды</a></li>
          <li class="tabs__item"><a href="#" class="tabs__link tabs__link--devices tabs__link--active">Ремонтируемые устройства</a></li>
          <li class="tabs__item"><a href="#" class="tabs__link">Дополнительные услуги</a></li>
          <li class="tabs__item"><a href="#" class="tabs__link">Цены на услуги</a></li>
          <li class="tabs__item"><a href="#" class="tabs__link">Адреса сервисных центров</a></li>
          <li class="tabs__item"><a href="#" class="tabs__link">Специальные цены</a></li>
          <li class="tabs__item"><a href="#" class="tabs__link">Отзывы</a></li>
        </ul>
      </nav>

      <article class="article">
        <div class="article__content">
          <p class="article__text">Мы являемся авторизованным сервисным центром по ремонту техники Dell. Только у нас вы можете отремонтировать свой ноутбук Dell с официальной гарантией производителя.</p>
          <p class="article__text article__text--hidden">Мы успешно работаем с 1992 года и заслужили репутацию надежного партнера, что подтверждает большое количество постоянных клиентов. Мы гордимся тем, что к нам обращаются по рекомендациям и, в свою очередь, советуют нас родным и близким.</p>
          <button class="article__read-more" type="button"><span class="article__read-more-icon">⌄</span> Читать далее</button>
        </div>
        <div class="article__image"><img src="${officeImg}" alt="Вывеска сервисного центра CPS"></div>
      </article>
    </div>
  </main>
`

const sidebar = document.querySelector('.sidebar')
const overlay = document.querySelector('.overlay')
const openButtons = [document.querySelector('#openBtn'), document.querySelector('#burgerBtn')]
const closeButton = document.querySelector('#closeBtn')

function openMenu() {
  sidebar.classList.add('sidebar--open')
  overlay.classList.add('overlay--show')
  document.body.classList.add('sidebar-is-open')
  document.body.classList.remove('sidebar-is-closed')
}

function closeMenu() {
  sidebar.classList.remove('sidebar--open')
  overlay.classList.remove('overlay--show')
  document.body.classList.remove('sidebar-is-open')
  document.body.classList.add('sidebar-is-closed')
}

openButtons.forEach((button) => button?.addEventListener('click', openMenu))
closeButton?.addEventListener('click', closeMenu)
overlay?.addEventListener('click', closeMenu)

const readMoreBtn = document.querySelector('.article__read-more')
const hiddenText = document.querySelector('.article__text--hidden')
readMoreBtn?.addEventListener('click', () => {
  const isExpanded = hiddenText.classList.toggle('article__text--visible')
  readMoreBtn.innerHTML = isExpanded
    ? '<span class="article__read-more-icon">⌃</span> Скрыть'
    : '<span class="article__read-more-icon">⌄</span> Читать далее'
})

const brandTab = document.querySelector('.tabs__link--brands')
const deviceTab = document.querySelector('.tabs__link--devices')
const desktopTabs = window.matchMedia('(min-width: 1440px)')

function syncActiveTab() {
  if (desktopTabs.matches) {
    brandTab?.classList.add('tabs__link--active')
    deviceTab?.classList.remove('tabs__link--active')
  } else {
    deviceTab?.classList.add('tabs__link--active')
    brandTab?.classList.remove('tabs__link--active')
  }
}

desktopTabs.addEventListener('change', syncActiveTab)
syncActiveTab()

document.querySelectorAll('.tabs__link').forEach((tab) => {
  tab.addEventListener('click', (event) => {
    event.preventDefault()
    document.querySelectorAll('.tabs__link').forEach((item) => item.classList.remove('tabs__link--active'))
    tab.classList.add('tabs__link--active')
  })
})

document.querySelectorAll('.navigation__item a').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault()
    document.querySelectorAll('.navigation__item').forEach((item) => item.classList.remove('navigation__item--active'))
    link.parentElement.classList.add('navigation__item--active')
  })
})

document.querySelectorAll('.languages__link').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.languages__link').forEach((item) => item.classList.remove('languages__link--active'))
    button.classList.add('languages__link--active')
  })
})

const desktopSidebar = window.matchMedia('(min-width: 1440px)')

function syncSidebarToViewport() {
  if (desktopSidebar.matches) {
    sidebar.classList.add('sidebar--open')
    overlay.classList.remove('overlay--show')
    document.body.classList.add('sidebar-is-open')
    document.body.classList.remove('sidebar-is-closed')
  } else {
    sidebar.classList.remove('sidebar--open')
    overlay.classList.remove('overlay--show')
    document.body.classList.remove('sidebar-is-open')
    document.body.classList.add('sidebar-is-closed')
  }
}

desktopSidebar.addEventListener('change', syncSidebarToViewport)
syncSidebarToViewport()
