import './scss/Nav.scss';
import './scss/Hero.scss';
import './scss/common.scss';
import './scss/Sections.scss';
import './scss/About.scss';
import './scss/Contact.scss';
import './scss/Footer.scss';
import logo from './assets/img/Logo.png';
import logoWhite from './assets/img/Logo-white.png';
import Close from './assets/img/Close.svg';
import instagram from './assets/img/instagram.svg';
import facebook from './assets/img/facebook.svg';
import youtube from './assets/img/youtube.svg';
import whatsapp from './assets/img/whatsapp.svg';
import heart from './assets/img/heart.png';
import { useRef, useState, useEffect } from 'react';
import burger from './assets/img/burger.svg';
import burgerwhite from './assets/img/burger-white.svg';
import trueIcon from './assets/img/trueIcon.svg';
import happyDoctor from './assets/img/happy-doctor.jpg';
import map from './assets/img/map-pin 1.svg';
import mail from './assets/img/mail 1.svg';
import guy from './assets/img/guy-phone.jpg';
import logoGiant from './assets/img/logo-giant.svg';

const App = () => {
    const [active, setActive] = useState(0);
    const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const services = [
        { icon: trueIcon, title: 'Problemas digestivos', text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.' },
        { icon: trueIcon, title: 'Saúde Hormonal', text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.' },
        { icon: trueIcon, title: 'Bem-estar mental', text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.' },
        { icon: trueIcon, title: 'Cuidados Pediátricos', text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.' },
        { icon: trueIcon, title: 'Autoimune e Inflamação', text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.' },
        { icon: trueIcon, title: 'Saúde do Coração', text: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.' },
    ];

    useEffect(() => {
        const handleScroll = () => {
                setScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


  return (
    <div className="doctors">
<nav className={`nav__menu ${scrolled ? 'nav__menu--scrolled' : ''}`}>
        {/* Nav-menu */}

    <div className="container">
            <img className='logo' src={scrolled ? logoWhite : logo} 
            alt="Logo" />

        <div 
        className={`nav__links ${menuOpen ? `nav__links--open` :
        ``}`}
        onMouseLeave={() => setActive(-1)}>

                <img className='nav__logo-white' src={logoWhite} alt="" />

                {menuOpen && (
                <button className='menu-close' onClick={() => setMenuOpen(false)}>
                        <img src={Close} alt="" />
                </button>)}
                
                <div className="nav__items">
            <span className='nav-indicator'
            style={{
                left: linksRef.current[active]?.offsetLeft,
                width: linksRef.current[active]?.offsetWidth,
            }}></span>

            <a 
            ref={el => {linksRef.current[0] = el}}
            className='nav-link' 
            href="#inicio"
            onMouseEnter={() => setActive(0)}
            onClick={() => setMenuOpen(false)}>Início</a>
            <a 
            ref={el => {linksRef.current[1] = el}}
            className='nav-link' href="#sobre"
            onMouseEnter={() => setActive(1)}
            onClick={() => setMenuOpen(false)}>Sobre</a>
            <a 
            ref={el => {linksRef.current[2] = el}}
            className='nav-link' href="#servicos"
            onMouseEnter={() => setActive(2)}
            onClick={() => setMenuOpen(false)}>Serviços</a>
            <a 
            ref={el => {linksRef.current[3] = el}}
            className='nav-link' href="#contato"
            onMouseEnter={() => setActive(3)}
            onClick={() => setMenuOpen(false)}>Depoimentos</a>
                </div>

                <a href="" className={`nav__button ${menuOpen ? 'nav__button--open' : ''}`}>
                        <span className='button-desktop'>AGENDAR CONSULTA</span>
                        <span className='button-mobile'>AGENDE SUA CONSULTA</span>
                </a>

                <div className="nav__socials">
                        <a href=""><img src={instagram} alt="" /></a>
                        <a href=""><img src={facebook} alt="" /></a>
                        <a href=""><img src={youtube} alt="" /></a>
                </div>
        </div>

                
                <button 
                className='burger'
                onClick={() => setMenuOpen(!menuOpen)}
                >
                        <img src={scrolled ? burgerwhite : burger} alt="" />
                </button>

    </div>

</nav>

<section className='hero' id='inicio'>
        {/* Hero */}

        <div className="container">

        <div className="hero__content">
                <p className='hero__subtitle'>BOAS-VINDAS A DOCTORCARE 👋</p>

                <h1 className='hero__title'>Assistência médica simplificada para todos</h1>

                <p className='hero__desc'>Os médicos da DoctorCare vão além dos sintomas para tratar a causa raiz de sua doença e proporcionar uma cura a longo prazo.</p>

                <a href="" className='hero__button'>
                        <img src={whatsapp} alt="" className='whatsapp'/>
                        <span>Agende sua consulta</span>
                </a>
        </div>                                    
                <img src={heart} alt="" className='hero__img'/>
        </div>
</section>

<section className='services' id='servicos'>
        {/* Services */}

        <div className="container">
                <div className="stats">
                        <div className='stats__item'>
                                <h2 className='stats__number'>+3.500</h2>
                                <p className='stats__text'>Pacientes atendidos</p>
                        </div>

                        <div className='stats__item'>
                                <h2 className='stats__number'>+15</h2>
                                <p className='stats__text'>Especialistas disponíveis</p>
                        </div>

                        <div className='stats__item'>
                                <h2 className='stats__number'>+10</h2>
                                <p className='stats__text'>Anos no mercado</p>
                        </div>
                </div>

                <div className="ser__main">
                        <div className="ser__text">SERVIÇOS</div>
                        <div className="ser__subtitle">Como podemos ajudá-lo <br /> a se sentir melhor?</div>
                </div>

        <div className="ser__grid">
                {services.map((service, index) => (
                <div className="ser__card" key={index}>

                <img src={service.icon} alt="" className='ser__icon' />
                <h3 className='ser__title'>{service.title}</h3>
                <p className='ser__text2'>{service.text}</p>

                </div>
        ))}
        </div>
        </div>

</section>

<section className='about' id='sobre'>
        {/* About */}

        <div className="container">

                <div className="about__img">
                <img src={happyDoctor} alt="" />
                </div>

                <div className="about__content">
                        <h3 className='about__title2'>SOBRE NÓS</h3>
                        <h2 className='about__title'>Entenda quem somos <br /> e por que existimos</h2>
                        <p className='about__text'>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>

                </div>
        </div>

</section>

<section className='contact' id='contato'>
        {/* Contact */}

        <div className="container">

                <div className="contact__content">
                <h2 className='contact__title'>Entre em contato <br /> com a gente!</h2>
                        
                <div className="contact__linksbox">
                        <a href="" className='contact__links'>
                                <img src={map} alt="" />
                                <span className='contact__link'>R. Amauri Souza, 346</span>
                        </a>
                        <a href="" className='contact__links'>
                                <img src={mail} alt="" />
                                <span className='contact__link'>contato@doctorcare.com</span>
                        </a>
                </div>

                <a href="" className='contact__button'>
                        <img src={whatsapp} alt="" />
                        <span className='button__text'>Agende sua consulta</span>
                </a>
                </div>

                <div className="contact__img">
                        <img src={guy} alt="" />
                </div>
        </div>
</section>

<footer className='footer'>
        {/* Footer */}

        <div className="container">

                <div className="footer__info">
                <img src={logoGiant} alt="" className='footer__logo'/>
                <div className="footer__text">
                <p className='footer__text'>©2022 - DoctorCare.</p>
                <p className='footer__text'>Todos os direitos reservados.</p>
                </div>
                </div>

                <div className="footer__icons">
                        <a href=""><img src={instagram} alt="" /></a>
                        <a href=""><img src={facebook} alt="" /></a>
                        <a href=""><img src={youtube} alt="" /></a>
                </div>

                

        </div>
</footer>

    </div>
  )
}

export default App