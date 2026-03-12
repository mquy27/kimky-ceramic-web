import { useLocale } from "next-intl";
import CTAButton from "./CTAButton";
import Timeline from "./Timeline";

interface ServiceProps {
    serviceName?: string;
    description?: string;
    pricing?: {
        price?: number;
        unit?: string;
        priceNote?: string;
    };
    workflow?: any[];
    ctaText?: string;
}

export default function Service({ serviceName, description, pricing, workflow, ctaText }: ServiceProps) {
    const locale = useLocale();
    return (
        <section className="container mx-auto mt-5 md:mt-16 max-w-7xl">
            <div className="max-w-3xl mx-auto text-center">
                {serviceName && <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">{serviceName}</h2>}
                {description && <p className="text-lg text-left text-gray-600 mb-4 whitespace-pre-wrap leading-relaxed">{description}</p>}
            </div>

            {workflow && workflow.length > 0 && (
                <div className="mt-5 md:mt-16">
                    <div className="max-w-7xl mx-auto">
                        {workflow.map((item, index) => (
                            <Timeline key={index} stepIndex={index + 1} {...item} />
                        ))}
                    </div>
                </div>
            )}

            {ctaText && (
                <div className="mt-16 md:mt-24 text-center">
                    <CTAButton ctaText={ctaText} ctaUrl="/contact" ctaStyle="button" />
                </div>
            )}
        </section>
    );
}