import TextBlock from "./sections/TextBlock";
import HeroImage from "./sections/HeroImage";
import TwoColumn from "./sections/TwoColumn";
import MosaicGallery from "./sections/MosaicGallery";
import Quote from "./sections/Quote";
import Service from "./sections/Service";
import TableBlock from "./sections/TableBlock";
import ContentGallery from "./sections/ContentGallery";
import FormBlock from "./sections/FormBlock";
import FaqBlock from "./sections/FaqBlock";

interface RenderBodyProps {
    content: any[];
}

export default function RenderBody({ content }: RenderBodyProps) {
    if (!content || !Array.isArray(content)) {
        return null;
    }

    return (
        <div className="flex flex-col" itemProp="articleBody">
            {content.map((block: any, index: number) => {
                // Use block._key as unique key if available, otherwise index
                const key = block._key || `block-${index}`;

                switch (block._type) {
                    case 'textBlock':
                        return <TextBlock key={key} content={block.content} layout={block.layout} width={block.width} heading={block.heading} hasCta={block.hasCta} ctaText={block.ctaText} ctaUrl={block.ctaUrl} ctaStyle={block.ctaStyle} enableAnimation={block.enableAnimation} blockSpacing={block.blockSpacing} />;
                    case 'heroImage':
                        return <HeroImage key={key} mediaType={block.mediaType} video={block.video} image={block.image} title={block.title} content={block.content} caption={block.caption} layout={block.layout} blockSpacing={block.blockSpacing} />;
                    case 'twoColumn':
                        return <TwoColumn key={key} title={block.title} titleSize={block.titleSize} content={block.content} image={block.image} mediaType={block.mediaType} video={block.video} imageSize={block.imageSize} icon={block.icon} reverse={block.reverse} hasCta={block.hasCta} ctaText={block.ctaText} ctaUrl={block.ctaUrl} ctaStyle={block.ctaStyle} backgroundColor={block.backgroundColor} textColor={block.textColor} isCardLayout={block.isCardLayout} blockSpacing={block.blockSpacing} />;
                    case 'mosaicGallery':
                        return <MosaicGallery key={key} images={block.images} layoutType={block.layoutType} singleLayout={block.singleLayout} blockSpacing={block.blockSpacing} />;
                    case 'quote':
                        return <Quote key={key} text={block.text} author={block.author} authorRole={block.authorRole} authorImage={block.authorImage} blockSpacing={block.blockSpacing} />;
                    case 'services':
                        return <Service key={key} serviceName={block.serviceName} description={block.description} pricing={block.pricing} workflow={block.workflow} ctaText={block.ctaText} blockSpacing={block.blockSpacing} />;
                    case 'tableBlock':
                        return <TableBlock key={key} title={block.title} tableData={block.tableData} width={block.width} blockSpacing={block.blockSpacing} />;
                    case 'contentGallery':
                        return <ContentGallery key={key} title={block.title} content={block.content} reverse={block.reverse} galleryGroups={block.galleryGroups} enableAnimation={block.enableAnimation} blockSpacing={block.blockSpacing} />;
                    case 'formBlock':
                        return <FormBlock key={key} title={block.title} description={block.description} formType={block.formType} submitButtonText={block.submitButtonText} successMessage={block.successMessage} layout={block.layout} image={block.imageUrl} imageSize={block.imageSize} backgroundColor={block.backgroundColor} blockSpacing={block.blockSpacing} />;
                    case 'faqBlock':
                        return <FaqBlock key={key} title={block.title} description={block.description} faqs={block.faqs} blockSpacing={block.blockSpacing} />;
                    default:
                        // Useful for debugging if a new block type is added but not handled
                        console.warn('Unknown block type:', block._type);
                        return null;
                }
            })}
        </div>
    );
}