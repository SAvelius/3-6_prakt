import '../styles/main.scss'
import logoImg from '../assets/icons/logo.svg'
import officeImg from '../assets/img/cps-sign.jpg'
import callIcon from '../assets/icons/call.png'
import chatIcon from '../assets/icons/chat.png'
import profileIcon from '../assets/icons/profile.png'
import repairIcon from '../assets/icons/repair.png'
import statusIcon from '../assets/icons/checkstatus.png'

import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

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
    <button class="header__burger" id="burgerBtn" type="button" aria-label="Открыть меню">
      <span class="header__burger-line"></span>
      <span class="header__burger-line"></span>
      <span class="header__burger-line"></span>
    </button>
    <span class="header__divider"></span>
    <a href="/" class="header__logo" aria-label="CPS">
      <img src="/images/logo-cps.svg" alt="CPS">
    </a>
    <div class="header__actions">
      <div class="header__contacts">
        <a class="round-button" href="tel:88008908900" aria-label="Позвонить"><img src="/images/call.svg" alt=""></a>
        <a class="round-button" href="#" aria-label="Написать"><img src="/images/chat.svg" alt=""></a>
        <a class="round-button" href="#" aria-label="Профиль"><img src="/images/profile.svg" alt=""></a>
      </div>
      <span class="header__divider"></span>
      <a class="round-button" href="#" aria-label="Оставить заявку"><img src="/images/repair.svg" alt=""></a>
      <a class="round-button" href="#" aria-label="Статус ремонта"><img src="/images/checkstatus.svg" alt=""></a>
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

      <section class="brands" id="brands">
        <h2 class="brands__title">Ремонт техники различных брендов</h2>
        <div class="brands__slider swiper">
          <div class="swiper-wrapper">
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/Lenovo.svg" alt="Lenovo">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/Samsung.svg" alt="Samsung">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/Apple.svg" alt="Apple">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/ViewSonic.svg" alt="ViewSonic">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/Bosch.svg" alt="Bosch">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/hp.svg" alt="HP">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/aser.svg" alt="Acer">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/Sony.svg" alt="Sony">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/Lenovo.svg" alt="Lenovo">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/Samsung.svg" alt="Samsung">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="brands__item">
                <img class="brands__logo" src="/images/Apple.svg" alt="Apple">
                <span class="brands__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
          </div>
          <div class="swiper-pagination"></div>
        </div>
        <button class="brands__more" type="button" id="brandsMoreBtn">
          <span class="brands__more-icon">⌄</span>
          <span class="brands__more-text">Показать все</span>
        </button>
      </section>

      <section class="devices" id="devices">
        <h2 class="devices__title">Ремонт различных видов техники</h2>
        <div class="devices__slider swiper">
          <div class="swiper-wrapper">
            <div class="swiper-slide">
              <a href="#" class="devices__item">
                <p class="devices__name">Ремонт ноутбуков</p>
                <span class="devices__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="devices__item">
                <p class="devices__name">Ремонт планшетов</p>
                <span class="devices__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="devices__item">
                <p class="devices__name">Ремонт ПК</p>
                <span class="devices__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="devices__item">
                <p class="devices__name">Ремонт мониторов</p>
                <span class="devices__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="devices__item">
                <p class="devices__name">Ремонт телефонов</p>
                <span class="devices__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
            <div class="swiper-slide">
              <a href="#" class="devices__item">
                <p class="devices__name">Ремонт принтеров</p>
                <span class="devices__arrow"><img src="/images/go.svg" alt=""></span>
              </a>
            </div>
          </div>
          <div class="swiper-pagination"></div>
        </div>
        <button class="devices__more" type="button" id="devicesMoreBtn">
          <span class="devices__more-icon">⌄</span>
          <span class="devices__more-text">Показать все</span>
        </button>
      </section>

      <section class="prices" id="prices">
        <h2 class="prices__title">Цены на услуги</h2>

        <!-- Mobile: Swiper cards -->
        <div class="prices__slider swiper">
          <div class="swiper-wrapper">
            <div class="swiper-slide">
              <article class="prices__card">
                <h3 class="prices__service">Диагностика</h3>
                <div class="prices__meta">
                  <div class="prices__meta-item"><span>Цена</span><strong>Бесплатно</strong></div>
                  <div class="prices__meta-item"><span>Срок</span><strong>30 мин</strong></div>
                </div>
                <a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>
              </article>
            </div>
            <div class="swiper-slide">
              <article class="prices__card">
                <h3 class="prices__service">Замена дисплея</h3>
                <div class="prices__meta">
                  <div class="prices__meta-item"><span>Цена</span><strong>1000 ₽</strong></div>
                  <div class="prices__meta-item"><span>Срок</span><strong>30-120 мин</strong></div>
                </div>
                <a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>
              </article>
            </div>
            <div class="swiper-slide">
              <article class="prices__card">
                <h3 class="prices__service">Замена полифонического динамика</h3>
                <div class="prices__meta">
                  <div class="prices__meta-item"><span>Цена</span><strong>1000 ₽</strong></div>
                  <div class="prices__meta-item"><span>Срок</span><strong>30-120 мин</strong></div>
                </div>
                <a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>
              </article>
            </div>
            <div class="swiper-slide">
              <article class="prices__card">
                <h3 class="prices__service">Тестирование с выдачей технического заключения</h3>
                <div class="prices__meta">
                  <div class="prices__meta-item"><span>Цена</span><strong>1000 ₽</strong></div>
                  <div class="prices__meta-item"><span>Срок</span><strong>30-120 мин</strong></div>
                </div>
                <a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>
              </article>
            </div>
            <div class="swiper-slide">
              <article class="prices__card">
                <h3 class="prices__service">Замена программного обеспечения</h3>
                <div class="prices__meta">
                  <div class="prices__meta-item"><span>Цена</span><strong>1000 ₽</strong></div>
                  <div class="prices__meta-item"><span>Срок</span><strong>30-120 мин</strong></div>
                </div>
                <a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a>
              </article>
            </div>
          </div>
          <div class="swiper-pagination"></div>
        </div>

        <!-- Tablet/Desktop table -->
        <table class="prices__table">
          <thead>
            <tr>
              <th>Ремонтные услуги</th>
              <th>Цена</th>
              <th>Срок</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Диагностика</td>
              <td>Бесплатно</td>
              <td>30 мин</td>
              <td><a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a></td>
            </tr>
            <tr>
              <td>Замена дисплея</td>
              <td>1000 ₽</td>
              <td>30-120 мин</td>
              <td><a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a></td>
            </tr>
            <tr>
              <td>Замена полифонического динамика</td>
              <td>1000 ₽</td>
              <td>30-120 мин</td>
              <td><a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a></td>
            </tr>
            <tr>
              <td>Тестирование с выдачей технического заключения</td>
              <td>1000 ₽</td>
              <td>30-120 мин</td>
              <td><a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a></td>
            </tr>
            <tr>
              <td>Замена программного обеспечения</td>
              <td>1000 ₽</td>
              <td>30-120 мин</td>
              <td><a href="#" class="prices__order">ЗАКАЗАТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></a></td>
            </tr>
          </tbody>
        </table>

        <p class="prices__note">Все цены указаны с учетом НДС. Стоимость ремонта указана на единичную услугу. Для получения коммерческого предложения на постоянное обслуживание, оставьте заявку.</p>
        <a href="#" class="prices__offer">Получить коммерческое предложение ›</a>
      </section>

      <footer class="footer">
        <p class="footer__copy">© 2019 CPS<br>Разработано командой Apesong</p>
        <a href="#" class="footer__link">Политика конфиденциальности</a>
        <p class="footer__disclaimer">Информация, размещенная на данной странице, не является публичной офертой</p>
      </footer>
    </div>
  </main>

  <!-- Modal: Заказать звонок -->
  <div class="modal" id="modalCall" aria-hidden="true">
    <div class="modal__dialog" role="dialog" aria-labelledby="modalCallTitle">
      <button class="modal__close" type="button" aria-label="Закрыть" data-modal-close>
        <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <h2 class="modal__title" id="modalCallTitle">Заказать звонок</h2>
      <form class="modal__form" id="formCall">
        <input class="modal__input" type="tel" name="phone" placeholder="Телефон" required>
        <p class="modal__policy">Нажимая "отправить", вы даете согласие на <a href="#">обработку персональных данных</a> и соглашаетесь с нашей <a href="#">политикой конфиденциальности</a></p>
        <button class="modal__submit" type="submit">ОТПРАВИТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
      </form>
    </div>
  </div>

  <!-- Modal: Обратная связь -->
  <div class="modal" id="modalFeedback" aria-hidden="true">
    <div class="modal__dialog" role="dialog" aria-labelledby="modalFeedbackTitle">
      <button class="modal__close" type="button" aria-label="Закрыть" data-modal-close>
        <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <h2 class="modal__title" id="modalFeedbackTitle">Обратная связь</h2>
      <form class="modal__form" id="formFeedback">
        <input class="modal__input" type="text" name="name" placeholder="Имя" required>
        <input class="modal__input" type="tel" name="phone" placeholder="Телефон" required>
        <input class="modal__input" type="email" name="email" placeholder="Электронная почта" required>
        <textarea class="modal__textarea" name="message" placeholder="Сообщение" required></textarea>
        <p class="modal__policy">Нажимая "отправить", вы даете согласие на <a href="#">обработку персональных данных</a> и соглашаетесь с нашей <a href="#">политикой конфиденциальности</a></p>
        <button class="modal__submit" type="submit">ОТПРАВИТЬ <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
      </form>
    </div>
  </div>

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

// On mobile/tablet: close menu when clicking a nav item
document.querySelectorAll('.navigation__item a').forEach((link) => {
  link.addEventListener('click', () => {
    if (!window.matchMedia('(min-width: 1440px)').matches) {
      closeMenu()
    }
  })
})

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


// ===== Brands block: Swiper (mobile only) + Show all / Hide =====
const brandsSection = document.querySelector('.brands')
const brandsMoreBtn = document.querySelector('#brandsMoreBtn')
const brandsMoreText = brandsMoreBtn?.querySelector('.brands__more-text')
const brandsMoreIcon = brandsMoreBtn?.querySelector('.brands__more-icon')

let brandsSwiper = null

brandsMoreBtn?.addEventListener('click', () => {
  const isExpanded = brandsSection.classList.toggle('brands--expanded')
  if (isExpanded) {
    brandsMoreText.textContent = 'Скрыть'
    brandsMoreIcon.textContent = '⌃'
  } else {
    brandsMoreText.textContent = 'Показать все'
    brandsMoreIcon.textContent = '⌄'
  }
  if (brandsSwiper) brandsSwiper.update()
})


// ===== Modals =====
const modalCall = document.querySelector('#modalCall')
const modalFeedback = document.querySelector('#modalFeedback')

function openModal(modal) {
  if (!modal) return
  modal.classList.add('modal--open')
  modal.setAttribute('aria-hidden', 'false')
  document.body.style.overflow = 'hidden'
}

function closeModal(modal) {
  if (!modal) return
  modal.classList.remove('modal--open')
  modal.setAttribute('aria-hidden', 'true')
  document.body.style.overflow = ''
}

// Open call modal (phone icons)
document.querySelectorAll('[aria-label="Позвонить"], a[href^="tel:"]').forEach((el) => {
  el.addEventListener('click', (e) => {
    if (el.closest('.header__contacts, .contact-buttons, .header__right')) {
      e.preventDefault()
      openModal(modalCall)
    }
  })
})

// Open feedback modal (chat icons)
document.querySelectorAll('[aria-label="Написать"], [aria-label="Написать сообщение"]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault()
    openModal(modalFeedback)
  })
})

// Close buttons and overlay click
document.querySelectorAll('[data-modal-close]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeModal(btn.closest('.modal'))
  })
})

document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal)
  })
})

// Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal(modalCall)
    closeModal(modalFeedback)
  }
})

// Prevent form submit (demo)
document.querySelectorAll('.modal__form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    closeModal(form.closest('.modal'))
    form.reset()
  })
})


// ===== Responsive sliders (init on mobile, destroy on tablet/desktop) =====
const mobileBreakpoint = window.matchMedia('(max-width: 767.98px)')

function initSwiper(selector) {
  return new Swiper(selector, {
    modules: [Pagination],
    slidesPerView: 'auto',
    spaceBetween: 16,
    observer: true,
    observeParents: true,
    pagination: {
      el: `${selector} .swiper-pagination`,
      clickable: true,
      type: 'bullets',
    },
  })
}

function syncBrandsSwiper() {
  if (mobileBreakpoint.matches) {
    if (!brandsSwiper) brandsSwiper = initSwiper('.brands__slider')
  } else if (brandsSwiper) {
    brandsSwiper.destroy(true, true)
    brandsSwiper = null
  }
}

// ===== Devices block =====
const devicesSection = document.querySelector('.devices')
const devicesMoreBtn = document.querySelector('#devicesMoreBtn')
const devicesMoreText = devicesMoreBtn?.querySelector('.devices__more-text')
const devicesMoreIcon = devicesMoreBtn?.querySelector('.devices__more-icon')

let devicesSwiper = null

function syncDevicesSwiper() {
  if (mobileBreakpoint.matches) {
    if (!devicesSwiper) devicesSwiper = initSwiper('.devices__slider')
  } else if (devicesSwiper) {
    devicesSwiper.destroy(true, true)
    devicesSwiper = null
  }
}

devicesMoreBtn?.addEventListener('click', () => {
  const isExpanded = devicesSection.classList.toggle('devices--expanded')
  if (isExpanded) {
    devicesMoreText.textContent = 'Скрыть'
    devicesMoreIcon.textContent = '⌃'
  } else {
    devicesMoreText.textContent = 'Показать все'
    devicesMoreIcon.textContent = '⌄'
  }
  if (devicesSwiper) devicesSwiper.update()
})

// ===== Prices slider (mobile only) =====
let pricesSwiper = null

function syncPricesSwiper() {
  if (mobileBreakpoint.matches) {
    if (!pricesSwiper) pricesSwiper = initSwiper('.prices__slider')
  } else if (pricesSwiper) {
    pricesSwiper.destroy(true, true)
    pricesSwiper = null
  }
}

function syncMobileSliders() {
  syncBrandsSwiper()
  syncDevicesSwiper()
  syncPricesSwiper()
}

mobileBreakpoint.addEventListener('change', syncMobileSliders)
syncMobileSliders()
