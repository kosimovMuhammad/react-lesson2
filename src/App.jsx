import React from 'react'
import img1 from './assets/Image (2).png'
import img2 from './assets/Image (3).png'
import img3 from './assets/Image (4).png'
import logo from './assets/logo.png'
import img4 from './assets/Rectangle 847.png'
import img5 from './assets/Hotels.com-Logo.wine 1.png'
import img6 from './assets/Hyatt-Logo.wine 1.png'
import img7 from './assets/img7.png'
import img8 from './assets/img8.png'
import img9 from './assets/img9.png'
import img10 from './assets/Image (5).png'
import img11 from './assets/Rectangle 846.png'
import img12 from './assets/Image (6).png'
import img13 from './assets/Image (7).png'
import img14 from './assets/Image (8).png'
import img15 from './assets/Image (9).png'
import img16 from './assets/Group 23.png'
import img17 from './assets/Group 24.png'
import img18 from './assets/search 1.png'

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="header__logo">
          <img src={logo} alt="Hotelo Logo" className="logo__img" />
        </div>

        <nav className="header__nav">
          <ul className="nav__list">
            <li className="nav__item"><a href="#" className="nav__link">Booking</a></li>
            <li className="nav__item"><a href="#" className="nav__link">Facilities</a></li>
            <li className="nav__item"><a href="#" className="nav__link">About Us</a></li>
            <li className="nav__item"><a href="#" className="nav__link">Location</a></li>
            <li className="nav__item"><a href="#" className="nav__link">Contact</a></li>
          </ul>
        </nav>

        <div className="header__actions">
          <button className="btn-menu">☰</button>
          <button className="btn-primary">Sign In</button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero__content">
          <h1 className="hero__title">Find Your Best Hotel for Deals</h1>
          <p className="hero__description">Lorem ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>

        <div className="search-box">
          <div className="search-box__row">
            <div className="search-box__field">
              <span className="icon"></span>
              <span className="field__text">Jun 10 - 14</span>
            </div>
            <div className="search-box__field">
              <span className="icon"></span>
              <span className="field__text">2 Guests</span>
            </div>
          </div>
          <div className="search-box__input-group">
            <input type="text" className="search-input" placeholder="United States" />
            <button className="btn-search"></button>
          </div>
        </div>
      </section>

      <section className="hotel-gallery">
        <div className="gallery__main">
          <img src={img1} alt="Villa" className="gallery__img" />
          <h2 className="gallery__location-tag">Wagstaffe NSW, Australia</h2>
        </div>
        <div className="gallery__side">
          <div className="gallery__item">
            <img src={img2} alt="Pool" className="gallery__img" />
          </div>
          <div className="gallery__item">
            <img src={img3} alt="Room" className="gallery__img" />
          </div>
        </div>
      </section>

      <section className="facilities">
        <div className="facilities__header">
          <div className="header__content">
            <h2 className="header__title">Facilities & Service</h2>
            <p className="header__text">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              <br /> Lorem Ipsum has been the industry's standard dummy
            </p>
          </div>
          <a href="#" className="header__link-all">View All</a>
        </div>

        <div className="facilities__list">
          <div className="facility-card">
            <div className="facility-card__icon-box">
              <div className="icon-box__bg-circle"></div>
              <span className="icon-box__symbol">🖥️</span>
            </div>
            <h3 className="facility-card__label">Private Workspace</h3>
            <p className="facility-card__info">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
          </div>

          <div className="facility-card">
            <div className="facility-card__icon-box">
              <div className="icon-box__bg-circle"></div>
              <span className="icon-box__symbol">🅿️</span>
            </div>
            <h3 className="facility-card__label">Parking Area</h3>
            <p className="facility-card__info">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
          </div>

          <div className="facility-card">
            <div className="facility-card__icon-box">
              <div className="icon-box__bg-circle"></div>
              <span className="icon-box__symbol">📶</span>
            </div>
            <h3 className="facility-card__label">Free Wifi</h3>
            <p className="facility-card__info">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
          </div>

          <div className="facility-card">
            <div className="facility-card__icon-box">
              <div className="icon-box__bg-circle"></div>
              <span className="icon-box__symbol">☕</span>
            </div>
            <h3 className="facility-card__label">Breakfast</h3>
            <p className="facility-card__info">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
          </div>
        </div>
      </section>

      <section className="about-resort">
        <div className="about-resort__container">
          <div className="about-resort__image">
            <img src={img4} alt="Luxury Resort" className="resort-img" />
          </div>

          <div className="about-resort__content">
            <h2 className="about-resort__title">Finest Luxury Hotels & Resort</h2>
            <p className="about-resort__description">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the industry's standard dummy text ever since the
              1500s, when an unknown printer took a galley of type and scrambled it to
              make a type specimen book.
            </p>

            <div className="about-resort__stats">
              <div className="stat-item">
                <h3 className="stat-number">120K+</h3>
                <p className="stat-label">Website User</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">110K+</h3>
                <p className="stat-label">Happy Clients</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">20K+</h3>
                <p className="stat-label">Active Hotels</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">8Y+</h3>
                <p className="stat-label">company Year</p>
              </div>
            </div>

            <button className="btn-explore">Explore More</button>
          </div>
        </div>

        <div className="partners-bar">
          <img src={img5} alt="Hotels.com" className="partner-logo" />
          <img src={img6} alt="Hyatt" className="partner-logo" />
          <img src={img7} alt="Park Hotels" className="partner-logo" />
          <img src={img8} alt="Cushman & Wakefield" className="partner-logo" />
          <img src={img9} alt="Hilton" className="partner-logo" />
        </div>
      </section>

      <section className="testimonials">
        <div className="testimonial__image">
          <img src={img10} alt="Guest" />
        </div>
        <div className="testimonial__content">
          <div className="testimonial__profile">
            <img src={img11} alt="User" className="profile__avatar" />
            <span className="profile__name">Nazmul Nabeel</span>
          </div>
          <blockquote className="testimonial__quote">
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            Lorem Ipsum has been the industry's standard dummy text ever since the"
          </blockquote>
          <div className="testimonial__dots">
            <span className="dot"></span>
            <span className="dot active"></span>
            <span className="dot"></span>
          </div>
        </div>
      </section>

      <section className="best-hotels">
        <div className="section-header">
          <div className="header__info">
            <h2 className="section__title">Best Quality Hotels</h2>
            <p className="section__subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          </div>
        </div>

        <div className="filter-bar">
          <div className="filter__btns">
            <button className="btn-filter">1 Star</button>
            <button className="btn-filter">2 Star</button>
            <button className="btn-filter">3 Star</button>
            <button className="btn-filter">4 Star</button>
            <button className="btn-filter active">5 Star</button>
          </div>
          <a href="#" className="view-all-link">View All</a>
        </div>

        <div className="hotels__grid">
          <div className="hotel-card">
            <img src={img12} alt="Hotel" className="card__img" />
            <div className="card__body">
              <h4 className="card__title">Swimming pool and beach of luxury...</h4>
              <p className="card__text">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              <div className="card__footer">
                <span className="card__price">$250 <span>/NIGHT</span></span>
                <button className="btn-details">Details</button>
              </div>
            </div>
          </div>

          <div className="hotel-card">
            <img src={img13} alt="Hotel" className="card__img" />
            <div className="card__body">
              <h4 className="card__title">InterContinental Fujairah Resort Clu...</h4>
              <p className="card__text">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              <div className="card__footer">
                <span className="card__price">$250 <span>/NIGHT</span></span>
                <button className="btn-details">Details</button>
              </div>
            </div>
          </div>

          <div className="hotel-card">
            <img src={img14} alt="Hotel" className="card__img" />
            <div className="card__body">
              <h4 className="card__title">Burj Al Arab - Jumeirah Street - Dub...</h4>
              <p className="card__text">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
              <div className="card__footer">
                <span className="card__price">$250 <span>/NIGHT</span></span>
                <button className="btn-details">Details</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="newsletter__container">
          <div className="newsletter__content">
            <h2 className="newsletter__title">Subscribe for our mailing list to get latest updates and offers</h2>
            <p className="newsletter__text">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
            </p>
            <div className="newsletter__form">
              <input type="email" placeholder="Enter your email" className="newsletter__input" />
              <button className="newsletter__btn">Subscribe</button>
            </div>
          </div>
          <div className="newsletter__image">
            <img src={img15} alt="Subscribe" />
          </div>
        </div>
      </section>

      <footer className="main-footer">
        <div className="footer__grid">
          <div className="footer__info">
            <div className="footer__logo">
              <img src={logo} alt="Hotelo" />
            </div>
            <p className="footer__about">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <div className="footer__social">

              <img src={img16} alt="" />
              <img src={img17} alt="" />
              <img src={img18} alt="" />
            </div>
          </div>

          <div className="footer__nav-group">
            <h4 className="footer__nav-title">Home</h4>
            <ul className="footer__nav-list">
              <li>Booking</li>
              <li>Facilities</li>
              <li>Location</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer__nav-group">
            <h4 className="footer__nav-title">Help</h4>
            <ul className="footer__nav-list">
              <li>About Us</li>
              <li>Help center</li>
              <li>Privacy policy</li>
              <li>FAQs</li>
            </ul>
          </div>

          <div className="footer__nav-group">
            <h4 className="footer__nav-title">Get the app</h4>
            <ul className="footer__nav-list">
              <li>iOS app</li>
              <li>Android app</li>
            </ul>
          </div>
        </div>
      </footer>

    </div>
  )
}