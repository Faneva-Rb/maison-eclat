
interface Service {
    id: string;
    layer: string;
    nodeId: string;
    image: string;
    imageAlt: string;
    imageNodeId: string;
    number: string;
    numberNodeId: string;
    title: string;
    titleNodeId: string;
    description: string;
    descriptionLayer: string;
    descriptionNodeId: string;
    linkNodeId: string;
}

interface Occasion {
    label: string;
    nodeId: string;
}

interface ServiceCardProps {
    service: Service;
}

const services: Service[] = [
    {
        id: 'traiteur-gastronomique',
        layer: 'Traiteur gastronomique',
        nodeId: '2-86',
        image: '/img/2-87.webp',
        imageAlt: 'Photographie — Traiteur gastronomique',
        imageNodeId: '2-87',
        number: '01',
        numberNodeId: '2-88',
        title: 'Traiteur gastronomique',
        titleNodeId: '2-89',
        description: 'Une cuisine généreuse et de saison, imaginée autour de vos envies. Du cocktail au dîner, chaque saveur compte.',
        descriptionLayer: 'Une cuisine généreuse et de saison, imag',
        descriptionNodeId: '2-90',
        linkNodeId: '2-91',
    },
    {
        id: 'service-exception',
        layer: 'Service d’exception',
        nodeId: '2-92',
        image: '/img/2-93.webp',
        imageAlt: 'Photographie — Service d’exception',
        imageNodeId: '2-93',
        number: '02',
        numberNodeId: '2-94',
        title: 'Service d’exception',
        titleNodeId: '2-95',
        description: 'Des maîtres d’hôtel et serveurs professionnels, attentifs et discrets, pour profiter pleinement de vos invités.',
        descriptionLayer: 'Des maîtres d’hôtel et serveurs professi',
        descriptionNodeId: '2-96',
        linkNodeId: '2-97',
    },
    {
        id: 'receptions-sur-mesure',
        layer: 'Réceptions sur mesure',
        nodeId: '2-98',
        image: '/img/2-99.webp',
        imageAlt: 'Photographie — Réceptions sur mesure',
        imageNodeId: '2-99',
        number: '03',
        numberNodeId: '2-100',
        title: 'Réceptions sur mesure',
        titleNodeId: '2-101',
        description: 'Buffets, cocktails et repas assis : une prestation orchestrée avec soin, du premier échange au dernier détail.',
        descriptionLayer: 'Buffets, cocktails et repas assis : une',
        descriptionNodeId: '2-102',
        linkNodeId: '2-103',
    },
];

const occasions: Occasion[] = [
    { label: 'Mariages & fiançailles', nodeId: '2-106' },
    { label: 'Anniversaires & fêtes privées', nodeId: '2-107' },
    { label: 'Réceptions & séminaires', nodeId: '2-108' },
    { label: 'Baptêmes & cérémonies', nodeId: '2-109' },
    { label: 'Cocktails & soirées', nodeId: '2-110' },
    { label: 'Buffets & repas d’entreprise', nodeId: '2-111' },
];

function ServiceCard({ service }: ServiceCardProps) {
    return (
        <article
            className="flex min-h-[505px] flex-col overflow-hidden pb-[13px]"
            data-layer={service.layer}
            data-node-id={service.nodeId}
            id={service.id}
        >
            <img
                alt={service.imageAlt}
                className="aspect-[100/73] w-full object-cover"
                data-layer={service.imageAlt}
                data-node-id={service.imageNodeId}
                src={service.image}
            />

            <p
                className="mt-5 font-inter text-[11px] font-normal leading-[13px] text-[#8b6d38]"
                data-layer={service.number}
                data-node-id={service.numberNodeId}
            >
                {service.number}
            </p>

            <h3
                className="mt-[9px] font-cormorant text-[32px] font-normal leading-[48px] text-maison-ink max-[1100px]:text-[29px] max-[1100px]:leading-[40px]"
                data-layer={service.title}
                data-node-id={service.titleNodeId}
            >
                {service.title}
            </h3>

            <p
                className="mt-px font-inter text-[13px] font-normal leading-[1.5] text-[#62665f]"
                data-layer={service.descriptionLayer}
                data-node-id={service.descriptionNodeId}
            >
                {service.description}
            </p>

            <a
                className="mt-[54px] inline-flex w-fit items-center font-inter text-xs font-normal leading-4 text-[#8b6d38] no-underline transition-colors duration-150 hover:text-[#6f562b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maison-ink"
                data-layer="Découvrir la prestation  ↗"
                data-node-id={service.linkNodeId}
                href="#nos-services"
            >
                <span className="whitespace-pre">
                    Découvrir la prestation  ↗
                </span>
            </a>
        </article>
    );
}

function Services() {
    return (
        <section
            aria-labelledby="services-heading"
            className="min-h-[935px] overflow-hidden bg-[#efeae1] pt-[56px] pb-[94px] max-[600px]:min-h-0 max-[600px]:pt-10 max-[600px]:pb-16"
            data-layer="Services"
            data-node-id="2-6"
            id="nos-services"
        >
            <div className="mx-auto w-full max-w-[1440px] px-24 max-[1000px]:px-12 max-[600px]:px-6">
                <header>
                    <p
                        className="font-inter text-[10px] font-normal leading-3 text-[#8b6d38]"
                        data-layer="NOS SAVOIR-FAIRE"
                        data-node-id="2-83"
                    >
                        NOS SAVOIR-FAIRE
                    </p>

                    <h2
                        className="mt-4 font-cormorant text-[46px] font-normal leading-[55px] text-maison-ink max-[600px]:text-[36px] max-[600px]:leading-[43px]"
                        data-layer="L’excellence, à chaque instant."
                        data-node-id="2-84"
                        id="services-heading"
                    >
                        L’excellence, à chaque instant.
                    </h2>

                    <p
                        className="mt-1 font-inter text-sm font-normal leading-5 text-[#62665f]"
                        data-layer="Trois expertises. Une même exigence."
                        data-node-id="2-85"
                    >
                        Trois expertises. Une même exigence.
                    </p>
                </header>

                <div className="mt-[27px] grid grid-cols-3 gap-x-6 gap-y-12 max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1">
                    {services.map((service) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                        />
                    ))}
                </div>

                <div
                    className="mt-[34px] h-px w-full bg-[#d6cebf]"
                    data-layer="Séparateur des occasions"
                    data-node-id="2-104"
                />

                <p
                    className="mt-[23px] font-inter text-[10px] font-normal leading-3 text-[#8b6d38]"
                    data-layer="POUR TOUTES VOS OCCASIONS"
                    data-node-id="2-105"
                >
                    POUR TOUTES VOS OCCASIONS
                </p>

                <ul className="mt-[22px] grid grid-cols-3 gap-y-[14px] font-inter text-[13px] font-normal leading-5 text-maison-ink max-[800px]:grid-cols-2 max-[600px]:grid-cols-1">
                    {occasions.map(({ label, nodeId }) => (
                        <li
                            data-layer={label}
                            data-node-id={nodeId}
                            key={nodeId}
                        >
                            {label}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Services;
