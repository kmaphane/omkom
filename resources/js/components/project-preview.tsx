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
                <Tag
                    aria-label="TillKom details"
                    data-detail={onOpen ? projectKey : undefined}
                    id={id}
                    className={onOpen ? 'shot' : 'shot detail-shot'}
                    onClick={onOpen}
                >
                    <span className="browser">
                        <i></i>
                        <i></i>
                        <i></i>
                        <b>TillKom</b>
                    </span>
                    <img
                        src="/omkom/assets/products/tillkom.jpg"
                        alt="TillKom landing page"
                        width="1200"
                        height="750"
                        loading="lazy"
                    />
                </Tag>
            );
        case 'civics':
            return (
                <Tag
                    aria-label="Botswana Civics details"
                    data-detail={onOpen ? projectKey : undefined}
                    id={id}
                    className={onOpen ? 'shot' : 'shot detail-shot'}
                    onClick={onOpen}
                >
                    <span className="browser">
                        <i></i>
                        <i></i>
                        <i></i>
                        <b>botswanacivics.laravel.cloud</b>
                    </span>
                    <img
                        src="/omkom/assets/products/botswana-civics.jpg"
                        alt="Botswana Civics home page"
                        width="1200"
                        height="750"
                        loading="lazy"
                    />
                </Tag>
            );
        case 'powerpau':
            return (
                <Tag
                    aria-label="PowerPau details"
                    data-detail={onOpen ? projectKey : undefined}
                    id={id}
                    className={onOpen ? 'shot' : 'shot detail-shot'}
                    onClick={onOpen}
                >
                    <span className="browser">
                        <i></i>
                        <i></i>
                        <i></i>
                        <b>PowerPau</b>
                    </span>
                    <img
                        src="/omkom/assets/products/powerpau.jpg"
                        alt="PowerPau power interruption notice with a map of affected areas"
                        width="1200"
                        height="750"
                        loading="lazy"
                    />
                </Tag>
            );
        case 'sikalame':
            return (
                <Tag
                    aria-label="Sikalame details"
                    data-detail={onOpen ? projectKey : undefined}
                    id={id}
                    className={onOpen ? 'shot' : 'shot detail-shot'}
                    onClick={onOpen}
                >
                    <span className="browser">
                        <i></i>
                        <i></i>
                        <i></i>
                        <b>sikalame.laravel.cloud</b>
                    </span>
                    <img
                        src="/omkom/assets/products/sikalame.jpg"
                        alt="Sikalame sign-in page"
                        width="1200"
                        height="750"
                        loading="lazy"
                    />
                </Tag>
            );
    }
}
