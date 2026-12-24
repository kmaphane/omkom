import type { CSSProperties } from 'react';
import type { ProjectKey } from '@/lib/portfolio';
type Props = { projectKey: ProjectKey; onOpen?: () => void; id?: string };
export function ProjectPreview({ projectKey, onOpen, id }: Props) {
    const Tag = onOpen ? 'button' : 'div';
    switch (projectKey) {
        case 'kwena':
            return (
                <Tag
                    aria-label="Kwena Safaris details"
                    data-detail={onOpen ? projectKey : undefined}
                    id={id}
                    className={onOpen ? 'shot' : 'shot detail-shot'}
                    onClick={onOpen}
                >
                    <span className="browser">
                        <i></i>
                        <i></i>
                        <i></i>
                        <b>kwenasafaris.com</b>
                    </span>
                    <img
                        src="/omkom/assets/clients/kwena-safaris.jpg"
                        alt="Kwena Safaris home page"
                        width="1200"
                        height="750"
                        loading="lazy"
                    />
                </Tag>
            );
        case 'leafgold':
            return (
                <Tag
                    aria-label="Leafgold Travel details"
                    data-detail={onOpen ? projectKey : undefined}
                    id={id}
                    className={onOpen ? 'shot' : 'shot detail-shot'}
                    onClick={onOpen}
                >
                    <span className="browser">
                        <i></i>
                        <i></i>
                        <i></i>
                        <b>leafgoldtravel.com</b>
                    </span>
                    <img
                        src="/omkom/assets/clients/leafgold-travel.jpg"
                        alt="Leafgold Travel home page"
                        width="1200"
                        height="750"
                        loading="lazy"
                    />
                </Tag>
            );
        case 'roroil':
            return (
                <Tag
                    aria-label="ROR Oil Solutions details"
                    data-detail={onOpen ? projectKey : undefined}
                    id={id}
                    className={onOpen ? 'shot' : 'shot detail-shot'}
                    onClick={onOpen}
                >
                    <span className="browser">
                        <i></i>
                        <i></i>
                        <i></i>
                        <b>roroil.com</b>
                    </span>
                    <img
                        src="/omkom/assets/clients/ror-oil.jpg"
                        alt="ROR Oil Solutions home page"
                        width="1200"
                        height="750"
                        loading="lazy"
                    />
                </Tag>
            );
        case 'trekbond':
            return (
                <Tag
                    aria-label="Trek-Bond details"
                    data-detail={onOpen ? projectKey : undefined}
                    id={id}
                    className={onOpen ? 'shot' : 'shot detail-shot'}
                    onClick={onOpen}
                >
                    <span className="browser">
                        <i></i>
                        <i></i>
                        <i></i>
                        <b>trekbondbw.com</b>
                    </span>
                    <img
                        src="/omkom/assets/clients/trek-bond.jpg"
                        alt="Trek-Bond home page"
                        width="1200"
                        height="750"
                        loading="lazy"
                    />
                </Tag>
            );
        case 'tillkom':
            return (
                <div id={id} className={onOpen ? 'shot' : 'shot detail-shot'}>
                    <Tag
                        className="project-art retail"
                        aria-label="TillKom details"
                        data-detail={onOpen ? projectKey : undefined}
                        onClick={onOpen}
                    >
                        <span className="open" aria-hidden="true">
                            ↗
                        </span>
                        <span className="poster-title">
                            Business,
                            <br />
                            connected.
                        </span>
                        <span className="poster-sub">
                            Selling. Stock. People.
                            <br />
                            One considered system.
                        </span>
                        <div className="app-window" aria-hidden="true">
                            <div className="app-top">
                                <b>TillKom.</b>
                                <span>Overview ↗</span>
                            </div>
                            <div className="app-body">
                                <div className="app-nav">
                                    Sales
                                    <br />
                                    Inventory
                                    <br />
                                    Staff
                                </div>
                                <div className="app-main">
                                    <strong>In view.</strong>
                                    <div className="bars">
                                        <i
                                            style={
                                                {
                                                    '--h': '35%',
                                                } as CSSProperties
                                            }
                                        ></i>
                                        <i
                                            style={
                                                {
                                                    '--h': '65%',
                                                } as CSSProperties
                                            }
                                        ></i>
                                        <i
                                            style={
                                                {
                                                    '--h': '48%',
                                                } as CSSProperties
                                            }
                                        ></i>
                                        <i
                                            style={
                                                {
                                                    '--h': '80%',
                                                } as CSSProperties
                                            }
                                        ></i>
                                        <i
                                            style={
                                                {
                                                    '--h': '72%',
                                                } as CSSProperties
                                            }
                                        ></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <span className="art-label">
                            Illustrative interface concept
                        </span>
                    </Tag>
                </div>
            );
        case 'civics':
            return (
                <div id={id} className={onOpen ? 'shot' : 'shot detail-shot'}>
                    <Tag
                        className="project-art civic"
                        aria-label="Botswana Civics details"
                        data-detail={onOpen ? projectKey : undefined}
                        onClick={onOpen}
                    >
                        <span className="open" aria-hidden="true">
                            ↗
                        </span>
                        <span className="poster-title">
                            People.
                            <br />
                            Places.
                            <br />
                            Public life.
                        </span>
                        <svg
                            className="map-art"
                            viewBox="0 0 240 300"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="m110 14-30 37 13 25-26 31 11 27-35 42 20 38 34-9 30 33 24-38 37-5 17-44-26-42 13-31-39-12-13-41Z"
                                fill="#3c5550"
                                stroke="#8ba198"
                            ></path>
                            <path
                                d="m80 51 73 15-8 50-67 18m15-58 86 33m-112-2 78 9 60 35m-127-17 45 43 65 18m-145-19 80 1 28 23m-28-23 22-61m-82 98 15-38m19 29 26-28"
                                stroke="#94a49a"
                                strokeWidth=".7"
                            ></path>
                            <circle
                                cx="153"
                                cy="195"
                                r="5"
                                fill="#e7b37a"
                            ></circle>
                            <circle
                                cx="153"
                                cy="195"
                                r="12"
                                stroke="#e7b37a"
                                strokeOpacity=".5"
                            ></circle>
                        </svg>
                        <span className="map-label">Know your Botswana.</span>
                        <span className="art-label">
                            Schematic map / design concept
                        </span>
                    </Tag>
                </div>
            );
        case 'powerpau':
            return (
                <div id={id} className={onOpen ? 'shot' : 'shot detail-shot'}>
                    <Tag
                        className="project-art power"
                        aria-label="PowerPau details"
                        data-detail={onOpen ? projectKey : undefined}
                        onClick={onOpen}
                    >
                        <span className="open" aria-hidden="true">
                            ↗
                        </span>
                        <span className="poster-title">
                            A clearer
                            <br />
                            local picture.
                        </span>
                        <span className="poster-sub">
                            Power information.
                            <br />
                            Connected to place.
                        </span>
                        <div className="phone" aria-hidden="true">
                            <b>PowerPau ↗</b>
                            <div className="phone-map"></div>
                        </div>
                        <span className="art-label">
                            Illustrative interface concept
                        </span>
                    </Tag>
                </div>
            );
        case 'sikalame':
            return (
                <div id={id} className={onOpen ? 'shot' : 'shot detail-shot'}>
                    <Tag
                        className="project-art family"
                        aria-label="Sikalame details"
                        data-detail={onOpen ? projectKey : undefined}
                        onClick={onOpen}
                    >
                        <span className="open" aria-hidden="true">
                            ↗
                        </span>
                        <span className="poster-title">
                            Every family.
                            <br />A shared story.
                        </span>
                        <span className="poster-sub">
                            People, memories
                            <br />
                            and the ties between.
                        </span>
                        <div className="family-tree" aria-hidden="true">
                            <i>A</i>
                            <i>M</i>
                            <i>K</i>
                        </div>
                        <span className="art-label">
                            Illustrative design concept
                        </span>
                    </Tag>
                </div>
            );
    }
}
