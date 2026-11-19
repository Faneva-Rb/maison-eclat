export interface Service {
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

export interface Occasion {
    label: string;
    nodeId: string;
}

export interface ServiceCardProps {
    service: Service;
}