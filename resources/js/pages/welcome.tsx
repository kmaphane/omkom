import { Head } from '@inertiajs/react';
import { PortfolioDialog } from '@/components/portfolio-dialog';
import { ProjectPreview } from '@/components/project-preview';
import { usePortfolio } from '@/hooks/use-portfolio';
import { categories, pad } from '@/lib/portfolio';
import '../../css/omkom.css';
export default function Welcome() {
    const {
        category,
        chooseCategory,
        selectedProject,
        project,
        projectOrder,
        projectPosition,
        modal,
        openProject,
        openContact,
        openNotes,
        dismissDialog,
        stepProject,
        projectKeyDown,
        trackRef,
        carousel,
        go,
        galleryKeyDown,
        serviceKeyDown,
        menuOpen,
        toggleMenu,
        submitEnquiry,
        emailDraft,
    } = usePortfolio();
    return (
        <div className="omkom-site" id="top">
            <Head title="Websites & software">
                <meta
                    name="description"
                    content="OMKOM designs and builds websites for businesses and develops its own software for operations, public information and communities."
                />
                <meta name="theme-color" content="#021B25" />
            </Head>

            <a className="skip" href="#main">
                Skip to content
            </a>
            <div className="review-strip">
                <div className="wrap">
                    <span>Design exploration · Light &amp; dark</span>
                    <span className="compare">
                        Laravel review · Not a production deployment
                    </span>
                </div>
            </div>
            <div className="wrap">
                <header className="band-dark">
                    <a className="brand" href="#top" aria-label="OMKOM home">
                        <img
                            src="/omkom/brand/omkom-logo-horizontal-color-dark.svg"
                            alt="OMKOM"
                            width="171"
                            height="45"
                        />
                    </a>
                    <nav className="nav" aria-label="Main navigation">
                        <a
                            href="#work"
                            data-show="web"
                            onClick={() => chooseCategory('web')}
                        >
                            Client work
                        </a>
                        <a
                            href="#work"
                            data-show="business"
                            onClick={() => chooseCategory('business')}
                        >
                            Our software
                        </a>
                        <a href="#services">What we do</a>
                        <button
                            className="button"
                            data-contact
                            onClick={openContact}
                        >
                            Let’s talk <span aria-hidden="true">↗</span>
                        </button>
                    </nav>
                    <button
                        className="menu-toggle"
                        aria-controls="mobile-nav"
                        onClick={toggleMenu}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? 'Close −' : 'Menu ＋'}
                    </button>
                </header>
                <nav
                    id="mobile-nav"
                    aria-label="Mobile navigation"
                    className={`band-dark${menuOpen ? ' open' : ''}`}
                >
                    <a
                        href="#work"
                        data-show="web"
                        onClick={() => chooseCategory('web')}
                    >
                        Client work
                    </a>
                    <a
                        href="#work"
                        data-show="business"
                        onClick={() => chooseCategory('business')}
                    >
                        Our software
                    </a>
                    <a
                        href="#services"
                        onClick={() => {
                            if (menuOpen) toggleMenu();
                        }}
                    >
                        What we do
                    </a>
                    <a
                        href="#process"
                        onClick={() => {
                            if (menuOpen) toggleMenu();
                        }}
                    >
                        Our approach
                    </a>
                    <a
                        href="#contact"
                        onClick={() => {
                            if (menuOpen) toggleMenu();
                        }}
                    >
                        Let’s talk ↗
                    </a>
                </nav>
                <main id="main">
                    <section
                        className="hero band-dark"
                        aria-labelledby="hero-title"
                    >
                        <div>
                            <p className="eyebrow">
                                Web design &amp; software · Maun, Botswana
                            </p>
                            <h1 id="hero-title">
                                Good ideas.
                                <br />
                                Websites &amp;
                                <br />
                                <em>software.</em>
                            </h1>
                            <p className="hero-description">
                                We’re OMKOM. We design and build websites for
                                businesses, and develop our own software for
                                operations, public information and communities.
                            </p>
                            <div className="hero-actions">
                                <a className="button" href="#work">
                                    Explore our work{' '}
                                    <span aria-hidden="true">↗</span>
                                </a>
                                <a className="text-link" href="#process">
                                    How we approach it{' '}
                                    <span aria-hidden="true">↓</span>
                                </a>
                            </div>
                        </div>
                        <div className="hero-photo">
                            <img
                                src="/omkom/assets/architecture.jpg"
                                alt="Architectural lines seen from below"
                                width="1800"
                                height="1200"
                                fetchPriority="high"
                            />
                            <div className="photo-label">
                                Connected by purpose.
                                <br />
                                Empowered by intelligence.
                                <small>
                                    Architecture study · Stock photography
                                </small>
                            </div>
                        </div>
                    </section>
                    <div
                        className="focus-strip"
                        aria-label="Our areas of focus"
                    >
                        <div className="focus-item">
                            <svg
                                className="line-icon"
                                viewBox="0 0 32 32"
                                aria-hidden="true"
                            >
                                <rect
                                    x="4"
                                    y="5"
                                    width="24"
                                    height="20"
                                    rx="1"
                                ></rect>
                                <path d="M4 10h24M8 7.5h1M11 7.5h1M8 15h9M8 19h6"></path>
                            </svg>
                            <div>
                                <strong>Client websites</strong>
                                <span>
                                    Designed, built
                                    <br />
                                    and live online
                                </span>
                            </div>
                        </div>
                        <div className="focus-item">
                            <svg
                                className="line-icon"
                                viewBox="0 0 32 32"
                                aria-hidden="true"
                            >
                                <rect
                                    x="4"
                                    y="4"
                                    width="24"
                                    height="17"
                                    rx="1"
                                ></rect>
                                <path d="M16 21v6M9 28h14M5 17h22"></path>
                            </svg>
                            <div>
                                <strong>Business software</strong>
                                <span>
                                    Everyday operations,
                                    <br />
                                    thoughtfully connected
                                </span>
                            </div>
                        </div>
                        <div className="focus-item">
                            <svg
                                className="line-icon"
                                viewBox="0 0 32 32"
                                aria-hidden="true"
                            >
                                <circle cx="16" cy="9" r="4"></circle>
                                <circle cx="6" cy="21" r="4"></circle>
                                <circle cx="26" cy="21" r="4"></circle>
                                <path d="m13 12-5 6m11-6 5 6M10 21h12"></path>
                            </svg>
                            <div>
                                <strong>Civic &amp; community</strong>
                                <span>
                                    Public information
                                    <br />
                                    and shared stories
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-layout">
                        <section
                            id="work"
                            role="tabpanel"
                            aria-labelledby="work-title"
                        >
                            <div className="section-heading">
                                <h2 id="work-title">
                                    {categories[category].title}
                                </h2>
                                <div className="slider-controls">
                                    <span
                                        className="slider-count"
                                        aria-live="polite"
                                    >{`${pad(carousel.index + 1)}${carousel.visible > 1 ? `–${pad(carousel.index + carousel.visible)}` : ''} / ${pad(projectOrder.length)}`}</span>
                                    <button
                                        className="slider-btn"
                                        data-dir="-1"
                                        aria-label="Previous"
                                        aria-controls="work-track"
                                        onClick={() => go(-1)}
                                        disabled={carousel.index <= 0}
                                    >
                                        ←
                                    </button>
                                    <button
                                        className="slider-btn"
                                        data-dir="1"
                                        aria-label="Next"
                                        aria-controls="work-track"
                                        onClick={() => go(1)}
                                        disabled={
                                            carousel.index >=
                                            projectOrder.length -
                                                carousel.visible
                                        }
                                    >
                                        →
                                    </button>
                                </div>
                            </div>
                            <p className="section-intro" id="work-intro">
                                {categories[category].intro}
                            </p>
                            <div className="clients-col">
                                <div
                                    id="work-track"
                                    tabIndex={0}
                                    role="region"
                                    aria-roledescription="carousel"
                                    aria-label="Selected work"
                                    ref={trackRef}
                                    onKeyDown={galleryKeyDown}
                                    className={`clients${projectOrder.length === 1 ? ' single' : ''}`}
                                >
                                    <article
                                        className="client"
                                        data-sector="Botswana mobile safaris"
                                        data-cat="web"
                                        role="group"
                                        aria-roledescription="slide"
                                        hidden={category !== 'web'}
                                        aria-label={`${projectOrder.indexOf('kwena') + 1} of ${projectOrder.length}`}
                                    >
                                        <ProjectPreview
                                            projectKey="kwena"
                                            onOpen={() => openProject('kwena')}
                                        />
                                        <div className="slide-info">
                                            <h3 className="sr-only">
                                                Kwena Safaris
                                            </h3>
                                            <div className="slide-actions">
                                                <button
                                                    className="details-btn"
                                                    aria-label="View Kwena Safaris project"
                                                    data-detail="kwena"
                                                    onClick={() =>
                                                        openProject('kwena')
                                                    }
                                                >
                                                    View project{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </button>
                                                <a
                                                    href="https://kwenasafaris.com/"
                                                    target="_blank"
                                                    rel="noopener"
                                                    aria-label="Visit Kwena Safaris website (opens in a new tab)"
                                                >
                                                    Visit site{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </a>
                                            </div>
                                        </div>
                                    </article>
                                    <article
                                        className="client"
                                        data-sector="Personally arranged Botswana travel"
                                        data-cat="web"
                                        role="group"
                                        aria-roledescription="slide"
                                        hidden={category !== 'web'}
                                        aria-label={`${projectOrder.indexOf('leafgold') + 1} of ${projectOrder.length}`}
                                    >
                                        <ProjectPreview
                                            projectKey="leafgold"
                                            onOpen={() =>
                                                openProject('leafgold')
                                            }
                                        />
                                        <div className="slide-info">
                                            <h3 className="sr-only">
                                                Leafgold Travel
                                            </h3>
                                            <div className="slide-actions">
                                                <button
                                                    className="details-btn"
                                                    aria-label="View Leafgold Travel project"
                                                    data-detail="leafgold"
                                                    onClick={() =>
                                                        openProject('leafgold')
                                                    }
                                                >
                                                    View project{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </button>
                                                <a
                                                    href="https://leafgoldtravel.com/"
                                                    target="_blank"
                                                    rel="noopener"
                                                    aria-label="Visit Leafgold Travel website (opens in a new tab)"
                                                >
                                                    Visit site{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </a>
                                            </div>
                                        </div>
                                    </article>
                                    <article
                                        className="client"
                                        data-sector="Used cooking oil collection & recycling"
                                        data-cat="web"
                                        role="group"
                                        aria-roledescription="slide"
                                        hidden={category !== 'web'}
                                        aria-label={`${projectOrder.indexOf('roroil') + 1} of ${projectOrder.length}`}
                                    >
                                        <ProjectPreview
                                            projectKey="roroil"
                                            onOpen={() => openProject('roroil')}
                                        />
                                        <div className="slide-info">
                                            <h3 className="sr-only">
                                                ROR Oil Solutions
                                            </h3>
                                            <div className="slide-actions">
                                                <button
                                                    className="details-btn"
                                                    aria-label="View ROR Oil Solutions project"
                                                    data-detail="roroil"
                                                    onClick={() =>
                                                        openProject('roroil')
                                                    }
                                                >
                                                    View project{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </button>
                                                <a
                                                    href="https://roroil.com/"
                                                    target="_blank"
                                                    rel="noopener"
                                                    aria-label="Visit ROR Oil Solutions website (opens in a new tab)"
                                                >
                                                    Visit site{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </a>
                                            </div>
                                        </div>
                                    </article>
                                    <article
                                        className="client"
                                        data-sector="Creative media studio, Maun"
                                        data-cat="web"
                                        role="group"
                                        aria-roledescription="slide"
                                        hidden={category !== 'web'}
                                        aria-label={`${projectOrder.indexOf('trekbond') + 1} of ${projectOrder.length}`}
                                    >
                                        <ProjectPreview
                                            projectKey="trekbond"
                                            onOpen={() =>
                                                openProject('trekbond')
                                            }
                                        />
                                        <div className="slide-info">
                                            <h3 className="sr-only">
                                                Trek-Bond
                                            </h3>
                                            <div className="slide-actions">
                                                <button
                                                    className="details-btn"
                                                    aria-label="View Trek-Bond project"
                                                    data-detail="trekbond"
                                                    onClick={() =>
                                                        openProject('trekbond')
                                                    }
                                                >
                                                    View project{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </button>
                                                <a
                                                    href="https://trekbondbw.com/"
                                                    target="_blank"
                                                    rel="noopener"
                                                    aria-label="Visit Trek-Bond website (opens in a new tab)"
                                                >
                                                    Visit site{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </a>
                                            </div>
                                        </div>
                                    </article>
                                    <article
                                        className="client"
                                        data-sector="Commerce & business operations"
                                        data-cat="business"
                                        role="group"
                                        aria-roledescription="slide"
                                        hidden={category !== 'business'}
                                        aria-label={`${projectOrder.indexOf('tillkom') + 1} of ${projectOrder.length}`}
                                    >
                                        <ProjectPreview
                                            projectKey="tillkom"
                                            onOpen={() =>
                                                openProject('tillkom')
                                            }
                                        />
                                        <div className="slide-info">
                                            <h3 className="sr-only">TillKom</h3>
                                            <div className="slide-actions">
                                                <button
                                                    className="details-btn"
                                                    aria-label="View TillKom project"
                                                    data-detail="tillkom"
                                                    onClick={() =>
                                                        openProject('tillkom')
                                                    }
                                                >
                                                    View project{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                    <article
                                        className="client"
                                        data-sector="Civic information & geography"
                                        data-cat="civic"
                                        role="group"
                                        aria-roledescription="slide"
                                        hidden={category !== 'civic'}
                                        aria-label={`${projectOrder.indexOf('civics') + 1} of ${projectOrder.length}`}
                                    >
                                        <ProjectPreview
                                            projectKey="civics"
                                            onOpen={() => openProject('civics')}
                                        />
                                        <div className="slide-info">
                                            <h3 className="sr-only">
                                                Botswana Civics
                                            </h3>
                                            <div className="slide-actions">
                                                <button
                                                    className="details-btn"
                                                    aria-label="View Botswana Civics project"
                                                    data-detail="civics"
                                                    onClick={() =>
                                                        openProject('civics')
                                                    }
                                                >
                                                    View project{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                    <article
                                        className="client"
                                        data-sector="Outage reports & local information"
                                        data-cat="civic"
                                        role="group"
                                        aria-roledescription="slide"
                                        hidden={category !== 'civic'}
                                        aria-label={`${projectOrder.indexOf('powerpau') + 1} of ${projectOrder.length}`}
                                    >
                                        <ProjectPreview
                                            projectKey="powerpau"
                                            onOpen={() =>
                                                openProject('powerpau')
                                            }
                                        />
                                        <div className="slide-info">
                                            <h3 className="sr-only">
                                                PowerPau
                                            </h3>
                                            <div className="slide-actions">
                                                <button
                                                    className="details-btn"
                                                    aria-label="View PowerPau project"
                                                    data-detail="powerpau"
                                                    onClick={() =>
                                                        openProject('powerpau')
                                                    }
                                                >
                                                    View project{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                    <article
                                        className="client"
                                        data-sector="Private family connections & stories"
                                        data-cat="community"
                                        role="group"
                                        aria-roledescription="slide"
                                        hidden={category !== 'community'}
                                        aria-label={`${projectOrder.indexOf('sikalame') + 1} of ${projectOrder.length}`}
                                    >
                                        <ProjectPreview
                                            projectKey="sikalame"
                                            onOpen={() =>
                                                openProject('sikalame')
                                            }
                                        />
                                        <div className="slide-info">
                                            <h3 className="sr-only">
                                                Sikalame
                                            </h3>
                                            <div className="slide-actions">
                                                <button
                                                    className="details-btn"
                                                    aria-label="View Sikalame project"
                                                    data-detail="sikalame"
                                                    onClick={() =>
                                                        openProject('sikalame')
                                                    }
                                                >
                                                    View project{' '}
                                                    <span aria-hidden="true">
                                                        ↗
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                </div>
                                <div className="work-footer">
                                    <div
                                        className="slider-progress"
                                        aria-hidden="true"
                                    >
                                        <i
                                            style={{
                                                width: `${(carousel.visible / projectOrder.length) * 100}%`,
                                                transform: `translateX(${(carousel.index / carousel.visible) * 100}%)`,
                                            }}
                                        ></i>
                                    </div>
                                    <p className="work-note" id="work-note">
                                        {categories[category].note}
                                    </p>
                                </div>
                            </div>
                        </section>
                        <section
                            className="services"
                            id="services"
                            aria-labelledby="services-title"
                        >
                            <div className="section-heading">
                                <h2 id="services-title">What we do</h2>
                            </div>
                            <p className="section-intro">
                                Choose a service to see the work behind it.
                            </p>
                            <div
                                className="service-list"
                                role="tablist"
                                aria-label="What we do"
                                aria-orientation="vertical"
                                onKeyDown={serviceKeyDown}
                            >
                                <button
                                    className="service-link"
                                    role="tab"
                                    data-cat="web"
                                    aria-controls="work"
                                    onClick={() => chooseCategory('web')}
                                    tabIndex={category === 'web' ? 0 : -1}
                                    aria-selected={category === 'web'}
                                >
                                    <span className="service-icon">
                                        <svg
                                            className="line-icon"
                                            viewBox="0 0 32 32"
                                            aria-hidden="true"
                                        >
                                            <rect
                                                x="4"
                                                y="5"
                                                width="24"
                                                height="20"
                                                rx="1"
                                            ></rect>
                                            <path d="M4 10h24M8 15h9M8 19h6"></path>
                                        </svg>
                                    </span>
                                    <span className="service-text">
                                        <span className="service-name">
                                            Website design &amp; build
                                            <small>4 sites</small>
                                        </span>
                                        <span className="service-desc">
                                            Custom websites for businesses, from
                                            first design to a live domain.
                                        </span>
                                    </span>
                                    <span
                                        className="service-arrow"
                                        aria-hidden="true"
                                    >
                                        →
                                    </span>
                                </button>
                                <button
                                    className="service-link"
                                    role="tab"
                                    data-cat="business"
                                    aria-controls="work"
                                    onClick={() => chooseCategory('business')}
                                    tabIndex={category === 'business' ? 0 : -1}
                                    aria-selected={category === 'business'}
                                >
                                    <span className="service-icon">
                                        <svg
                                            className="line-icon"
                                            viewBox="0 0 32 32"
                                            aria-hidden="true"
                                        >
                                            <rect
                                                x="5"
                                                y="5"
                                                width="22"
                                                height="22"
                                                rx="2"
                                            ></rect>
                                            <path d="M5 12h22M12 12v15m5-10h6m-6 5h6"></path>
                                        </svg>
                                    </span>
                                    <span className="service-text">
                                        <span className="service-name">
                                            Business software
                                            <small>1 product</small>
                                        </span>
                                        <span className="service-desc">
                                            Our own tools for sales, stock,
                                            staff and everyday operations.
                                        </span>
                                    </span>
                                    <span
                                        className="service-arrow"
                                        aria-hidden="true"
                                    >
                                        →
                                    </span>
                                </button>
                                <button
                                    className="service-link"
                                    role="tab"
                                    data-cat="civic"
                                    aria-controls="work"
                                    onClick={() => chooseCategory('civic')}
                                    tabIndex={category === 'civic' ? 0 : -1}
                                    aria-selected={category === 'civic'}
                                >
                                    <span className="service-icon">
                                        <svg
                                            className="line-icon"
                                            viewBox="0 0 32 32"
                                            aria-hidden="true"
                                        >
                                            <path d="m4 9 8-4 8 4 8-4v20l-8 4-8-4-8 4ZM12 5v20M20 9v20"></path>
                                        </svg>
                                    </span>
                                    <span className="service-text">
                                        <span className="service-name">
                                            Civic &amp; geospatial
                                            <small>2 products</small>
                                        </span>
                                        <span className="service-desc">
                                            Map-based experiences for places and
                                            public information.
                                        </span>
                                    </span>
                                    <span
                                        className="service-arrow"
                                        aria-hidden="true"
                                    >
                                        →
                                    </span>
                                </button>
                                <button
                                    className="service-link"
                                    role="tab"
                                    data-cat="community"
                                    aria-controls="work"
                                    onClick={() => chooseCategory('community')}
                                    tabIndex={category === 'community' ? 0 : -1}
                                    aria-selected={category === 'community'}
                                >
                                    <span className="service-icon">
                                        <svg
                                            className="line-icon"
                                            viewBox="0 0 32 32"
                                            aria-hidden="true"
                                        >
                                            <circle
                                                cx="11"
                                                cy="10"
                                                r="4"
                                            ></circle>
                                            <circle
                                                cx="23"
                                                cy="12"
                                                r="3"
                                            ></circle>
                                            <path d="M3 27v-4a8 8 0 0 1 16 0v4m2-8a7 7 0 0 1 8 7"></path>
                                        </svg>
                                    </span>
                                    <span className="service-text">
                                        <span className="service-name">
                                            Community platforms
                                            <small>1 product</small>
                                        </span>
                                        <span className="service-desc">
                                            Private digital spaces for
                                            connections, memories and stories.
                                        </span>
                                    </span>
                                    <span
                                        className="service-arrow"
                                        aria-hidden="true"
                                    >
                                        →
                                    </span>
                                </button>
                            </div>
                            <a className="text-link" href="#contact">
                                Have something in mind?{' '}
                                <span aria-hidden="true">→</span>
                            </a>
                        </section>
                    </div>
                    <section
                        className="process band-dark"
                        id="process"
                        aria-labelledby="process-title"
                    >
                        <div className="process-head">
                            <div className="section-heading">
                                <h2 id="process-title">
                                    From purpose to product
                                </h2>
                            </div>
                            <p>A proposed working approach</p>
                        </div>
                        <div className="steps">
                            <div className="step">
                                <div className="step-number">
                                    01<span aria-hidden="true">⟶</span>
                                </div>
                                <h3>Discover</h3>
                                <p>
                                    Understand the people, the problem and what
                                    matters.
                                </p>
                            </div>
                            <div className="step">
                                <div className="step-number">
                                    02<span aria-hidden="true">⟶</span>
                                </div>
                                <h3>Define</h3>
                                <p>
                                    Agree on the priorities and shape a clear
                                    direction.
                                </p>
                            </div>
                            <div className="step">
                                <div className="step-number">
                                    03<span aria-hidden="true">⟶</span>
                                </div>
                                <h3>Design</h3>
                                <p>
                                    Make the experience clear, useful and
                                    considered.
                                </p>
                            </div>
                            <div className="step">
                                <div className="step-number">
                                    04<span aria-hidden="true">⟶</span>
                                </div>
                                <h3>Develop</h3>
                                <p>
                                    Connect the pieces with careful engineering
                                    and testing.
                                </p>
                            </div>
                            <div className="step">
                                <div className="step-number">
                                    05<span aria-hidden="true">↗</span>
                                </div>
                                <h3>Refine</h3>
                                <p>
                                    Review what works and keep improving the
                                    product.
                                </p>
                            </div>
                        </div>
                    </section>
                    <section
                        className="principles"
                        aria-labelledby="principles-title"
                    >
                        <div className="section-heading">
                            <h2 id="principles-title">What guides the work</h2>
                        </div>
                        <div className="principles-grid">
                            <div className="principle">
                                <span aria-hidden="true">✳</span>
                                <div>
                                    <h3>Start with purpose.</h3>
                                    <p>
                                        A real need is a better starting point
                                        than a list of features. Understand the
                                        people first.
                                    </p>
                                </div>
                            </div>
                            <div className="principle">
                                <span aria-hidden="true">✳</span>
                                <div>
                                    <h3>Connect the pieces.</h3>
                                    <p>
                                        Bring information, workflows and people
                                        into one considered digital experience.
                                    </p>
                                </div>
                            </div>
                            <div className="principle">
                                <span aria-hidden="true">✳</span>
                                <div>
                                    <h3>Build with care.</h3>
                                    <p>
                                        Use shared engineering standards,
                                        testing and review to guide how a
                                        product takes shape.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section
                        className="contact band-dark"
                        id="contact"
                        aria-labelledby="contact-title"
                    >
                        <div>
                            <span className="eyebrow">
                                Your next idea starts here
                            </span>
                            <h2 id="contact-title">
                                Let’s make it meaningful.
                            </h2>
                            <p>
                                A new website. A software idea. A better way
                                forward.
                            </p>
                        </div>
                        <button
                            className="button"
                            data-contact
                            onClick={openContact}
                        >
                            Start a conversation{' '}
                            <span aria-hidden="true">↗</span>
                        </button>
                    </section>
                </main>
                <footer className="band-dark">
                    <div className="footer-brand">
                        <a href="#top" aria-label="OMKOM home">
                            <img
                                src="/omkom/brand/omkom-logo-horizontal-color-dark.svg"
                                alt="OMKOM"
                                width="171"
                                height="45"
                            />
                        </a>
                        <p>
                            Connected by purpose.
                            <br />
                            Empowered by intelligence.
                        </p>
                    </div>
                    <div className="footer-links">
                        <a href="mailto:kenna@omkom.co.bw">
                            kenna@omkom.co.bw ↗
                        </a>
                        <a href="tel:+26776787701">+267 76787701</a>
                        <a href="#top">Back to top ↑</a>
                        <small>© 2026 OMKOM · Maun, Botswana</small>
                    </div>
                </footer>
                <aside className="disclosure band-dark">
                    <p>
                        Design exploration · Client screenshots are from live
                        sites; portfolio use still needs each client’s approval.
                        Software visuals are illustrative. Photography is stock,
                        not OMKOM premises. Services, process and positioning
                        are proposed wording for review. No client statistics or
                        testimonials are asserted.
                    </p>
                    <button id="notes-open" onClick={openNotes}>
                        About this prototype ↗
                    </button>
                </aside>
            </div>
            <PortfolioDialog
                id="project-dialog"
                aria-labelledby="project-title"
                kind="project"
                modal={modal}
                onDismiss={() => dismissDialog('project')}
                onKeyDown={projectKeyDown}
            >
                <div className="detail-grid">
                    <div className="detail-media">
                        <ProjectPreview
                            projectKey={selectedProject}
                            id="project-media"
                        />
                        <p className="detail-caption" id="project-disclosure">
                            {project.disclosure}
                        </p>
                    </div>
                    <div className="detail-body">
                        <div className="dialog-top">
                            <span className="eyebrow" id="project-kind">
                                {project.kind}
                            </span>
                            <button
                                className="close-dialog"
                                aria-label="Close project details"
                                autoFocus
                                onClick={() => dismissDialog('project')}
                            >
                                ×
                            </button>
                        </div>
                        <h2 id="project-title">{project.name}</h2>
                        <p className="detail-status" id="project-status">
                            {project.status}
                        </p>
                        <p className="detail-summary" id="project-description">
                            {project.summary}
                        </p>
                        <h3 className="detail-label" id="project-points-label">
                            {project.url ? 'What we built' : 'What it does'}
                        </h3>
                        <ul className="detail-points" id="project-points">
                            {project.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                        <dl className="detail-facts">
                            <div>
                                <dt>Sector</dt>
                                <dd id="project-type">{project.sector}</dd>
                            </div>
                            <div id="project-site-row" hidden={!project.url}>
                                <dt>Website</dt>
                                <dd>
                                    <a
                                        id="project-domain"
                                        target="_blank"
                                        rel="noopener"
                                        href={project.url ?? undefined}
                                    >
                                        {project.domain} ↗
                                    </a>
                                </dd>
                            </div>
                            <div
                                id="project-tags-row"
                                hidden={project.tags.length === 0}
                            >
                                <dt>Built with</dt>
                                <dd className="tags" id="project-tags">
                                    {project.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </dd>
                            </div>
                        </dl>
                        <div className="detail-bar">
                            <div className="detail-actions">
                                <a
                                    className="button"
                                    id="project-visit"
                                    target="_blank"
                                    rel="noopener"
                                    hidden={!project.url}
                                    href={project.url ?? undefined}
                                >
                                    Visit site <span aria-hidden="true">↗</span>
                                </a>
                                <button
                                    className="button outline"
                                    data-contact
                                    onClick={openContact}
                                >
                                    Start a project{' '}
                                    <span aria-hidden="true">↗</span>
                                </button>
                            </div>
                            <div
                                className="detail-nav"
                                id="detail-nav"
                                hidden={projectOrder.length < 2}
                            >
                                <button
                                    id="detail-prev"
                                    aria-label="Previous project"
                                    onClick={() => stepProject(-1)}
                                    disabled={projectPosition <= 0}
                                >
                                    ←
                                </button>
                                <span id="detail-pos" aria-live="polite">
                                    {`${pad(projectPosition + 1)} / ${pad(projectOrder.length)}`}
                                </span>
                                <button
                                    id="detail-next"
                                    aria-label="Next project"
                                    onClick={() => stepProject(1)}
                                    disabled={
                                        projectPosition >=
                                        projectOrder.length - 1
                                    }
                                >
                                    →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </PortfolioDialog>
            <PortfolioDialog
                id="contact-dialog"
                aria-labelledby="contact-title-modal"
                kind="contact"
                modal={modal}
                onDismiss={() => dismissDialog('contact')}
            >
                <div className="dialog-top">
                    <span className="eyebrow">Let’s make a connection</span>
                    <button
                        className="close-dialog"
                        aria-label="Close project enquiry"
                        onClick={() => dismissDialog('contact')}
                    >
                        ×
                    </button>
                </div>
                <h2 id="contact-title-modal">
                    What are you
                    <br />
                    thinking about?
                </h2>
                <p>A little context is a good place to start.</p>
                <form id="enquiry-form" onSubmit={submitEnquiry}>
                    <div className="form-row">
                        <div>
                            <label htmlFor="person">Your name *</label>
                            <input
                                id="person"
                                name="person"
                                autoComplete="name"
                                required
                                maxLength={100}
                                placeholder="Your name"
                            />
                        </div>
                        <div>
                            <label htmlFor="email">Email address *</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                maxLength={200}
                                placeholder="you@company.com"
                            />
                        </div>
                    </div>
                    <div className="message-field">
                        <label htmlFor="message">Your idea *</label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            maxLength={3000}
                            placeholder="Tell us about the challenge you’re looking to solve."
                        ></textarea>
                    </div>
                    <div className="form-actions">
                        <small>
                            No information is stored or sent here. This prepares
                            a draft in your email app.
                        </small>
                        <button type="submit" className="button">
                            Prepare email <span aria-hidden="true">↗</span>
                        </button>
                    </div>
                    <p id="email-ready" role="status" hidden={!emailDraft}>
                        Your draft is ready.{' '}
                        <a id="email-draft" href={emailDraft ?? undefined}>
                            Open it in your email app ↗
                        </a>
                        <br />
                        Nothing has been sent by this website.
                    </p>
                </form>
            </PortfolioDialog>
            <PortfolioDialog
                id="notes-dialog"
                aria-labelledby="notes-title"
                kind="notes"
                modal={modal}
                onDismiss={() => dismissDialog('notes')}
            >
                <div className="dialog-top">
                    <span className="eyebrow">Design exploration</span>
                    <button
                        className="close-dialog"
                        aria-label="Close prototype notes"
                        onClick={() => dismissDialog('notes')}
                    >
                        ×
                    </button>
                </div>
                <h2 id="notes-title">
                    Light. Dark.
                    <br />
                    One connected experience.
                </h2>
                <p>
                    The reviewed mixed design, now running as a React/Inertia
                    page in the OMKOM Laravel application. Dark hero and closing
                    sections frame a light, interactive portfolio.
                </p>
                <ul>
                    <li>
                        Transparent header and footer vectors preserve the
                        supplied cyan/orange artwork, with the ink lettering
                        changed to white for dark surfaces. This derived export
                        is disclosed, not an original designer master. The
                        browser favicon has no background; its cyan/orange paths
                        are unchanged.
                    </li>
                    <li>
                        Client project details come from the Kwena Safaris,
                        Leafgold Travel and Trek-Bond threads and from each live
                        site. No build notes were found for ROR Oil Solutions,
                        so its card describes only what its live site shows.
                    </li>
                    <li>
                        Client websites: Kwena Safaris, Leafgold Travel, ROR Oil
                        Solutions and Trek-Bond, confirmed by the owner as OMKOM
                        client work and checked live on 1 December 2026.
                        Screenshots are their home pages; photography belongs to
                        each client. Confirm each client is happy to be listed
                        before launch.
                    </li>
                    <li>
                        Company context comes from the OMKOM company brief,
                        Botswana Civics and the latest TillKom decisions.
                        TillKom supersedes the earlier Kompos name.
                    </li>
                    <li>
                        Project interfaces and the map are illustrative
                        concepts, not actual product screenshots or
                        authoritative geography. Public launch status is not
                        asserted.
                    </li>
                    <li>
                        The architectural image is Unsplash stock photography,
                        not OMKOM premises or project photography.
                    </li>
                    <li>
                        Service descriptions, principles and the five-step
                        process are proposed website copy for owner review. No
                        client counts, years of experience or testimonials have
                        been invented.
                    </li>
                    <li>
                        Contact details come from the owner’s OMKOM letterhead;
                        publication suitability still needs confirmation. The
                        enquiry form only prepares a mailto draft.
                    </li>
                    <li>
                        Integrated into the existing Laravel, Inertia and React
                        application. Authentication and dashboard routes remain
                        intact. The contact form still only prepares an email
                        draft; it does not send or store enquiries. This review
                        preview is not a production deployment.
                    </li>
                </ul>
            </PortfolioDialog>
        </div>
    );
}
