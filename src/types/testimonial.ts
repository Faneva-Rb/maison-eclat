export interface Testimonial {
    quote: string;
    author: string;
    context: string;
    rating?: number;
}

export interface TestimonialProps {
    label?: string;
    title?: string;
    testimonials?: Testimonial[];
    note?: string | null;
    className?: string;
}