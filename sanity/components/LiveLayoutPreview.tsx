import { Card, Flex, Text, Box } from '@sanity/ui'
import { StringInputProps, useFormValue } from 'sanity'
import { ArrowDown, ArrowRight, Star, Check, Image as ImageIcon, PlayCircle } from 'lucide-react'

const IconMap = {
    'arrow-down': ArrowDown,
    'arrow-right': ArrowRight,
    'star': Star,
    'check': Check,
}

export function LiveLayoutPreview(props: StringInputProps) {
    const parentPath = props.path.slice(0, -1)
    const parentValue: any = useFormValue(parentPath)

    if (!parentValue) return null

    const _type = parentValue._type

    const renderTwoColumn = () => {
        const { titleSize, imageSize, reverse, icon, backgroundColor, textColor } = parentValue
        const isReverse = reverse === true
        
        const bgColor = backgroundColor?.hex || 'transparent'
        const txtColor = textColor?.hex || '#101112'
        const hasBg = !!backgroundColor?.hex

        let imageAspect = '4/3'
        if (imageSize === 'tall') imageAspect = '3/4'
        if (imageSize === 'square') imageAspect = '1/1'

        let titleHeight = '8px'
        if (titleSize === 'large') titleHeight = '14px'
        if (titleSize === 'huge') titleHeight = '24px'

        const IconComp = icon && icon !== 'none' ? IconMap[icon as keyof typeof IconMap] : null

        return (
            <Box padding={hasBg ? 4 : 2} style={{ backgroundColor: bgColor, borderRadius: hasBg ? '8px' : '0', transition: 'background-color 0.3s ease' }}>
                <Flex direction={isReverse ? 'row-reverse' : 'row'} gap={4} align="center">
                    {/* Content Side */}
                    <Flex direction="column" gap={3} style={{ flex: 1 }}>
                        <Box style={{ width: '80%', height: titleHeight, backgroundColor: txtColor, borderRadius: '4px', transition: 'height 0.3s ease, background-color 0.3s' }} />
                        <Flex direction="column" gap={2}>
                            <Box style={{ width: '100%', height: '6px', backgroundColor: txtColor, opacity: 0.5, borderRadius: '2px' }} />
                            <Box style={{ width: '90%', height: '6px', backgroundColor: txtColor, opacity: 0.5, borderRadius: '2px' }} />
                            <Box style={{ width: '95%', height: '6px', backgroundColor: txtColor, opacity: 0.5, borderRadius: '2px' }} />
                            <Box style={{ width: '100%', height: '6px', backgroundColor: txtColor, opacity: 0.5, borderRadius: '2px' }} />
                            <Box style={{ width: '85%', height: '6px', backgroundColor: txtColor, opacity: 0.5, borderRadius: '2px' }} />
                            <Box style={{ width: '60%', height: '6px', backgroundColor: txtColor, opacity: 0.5, borderRadius: '2px' }} />
                    </Flex>
                    {IconComp && (
                        <Box style={{ marginTop: '12px' }}>
                            <IconComp size={titleSize === 'huge' ? 32 : 24} color={txtColor} strokeWidth={1.5} />
                        </Box>
                    )}
                </Flex>
                
                {/* Image Side */}
                <Box style={{ 
                    flex: 1, 
                    aspectRatio: imageAspect, 
                    backgroundColor: '#e6f0ff', 
                    borderRadius: '8px', 
                    border: '2px dashed #2276fc',
                    transition: 'aspect-ratio 0.3s ease'
                }}>
                    <Flex align="center" justify="center" style={{ height: '100%' }}>
                        <ImageIcon size={32} color="#2276fc" strokeWidth={1.5} />
                    </Flex>
                </Box>
            </Flex>
            </Box>
        )
    }

    const renderTextBlock = () => {
        const { layout, width } = parentValue
        
        let containerWidth = '100%'
        if (width === 'max-w-3xl') containerWidth = '60%'
        if (width === 'max-w-5xl') containerWidth = '80%'

        const hasCols = layout === 'leftAligned'
        const isMinimal = layout === 'minimal'

        if (isMinimal) {
            return (
                <Flex direction="column" align="center" gap={3} style={{ width: containerWidth, margin: '0 auto', transition: 'width 0.3s ease' }}>
                    <Box style={{ width: '40%', height: '12px', backgroundColor: '#101112', borderRadius: '4px' }} />
                    <Flex direction="column" align="center" gap={2} style={{ width: '100%' }}>
                        <Box style={{ width: '100%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '90%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '95%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '60%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                    </Flex>
                </Flex>
            )
        }

        if (hasCols) {
            return (
                <Flex gap={4} style={{ width: containerWidth, margin: '0 auto', transition: 'width 0.3s ease' }}>
                    <Box style={{ flex: 1 }}>
                        <Box style={{ width: '80%', height: '14px', backgroundColor: '#101112', borderRadius: '4px' }} />
                    </Box>
                    <Flex direction="column" gap={2} style={{ flex: 2 }}>
                        <Box style={{ width: '100%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '95%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '100%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '90%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '95%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '80%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                    </Flex>
                </Flex>
            )
        }

        return (
            <Flex direction="column" align="center" gap={3} style={{ width: containerWidth, margin: '0 auto', transition: 'width 0.3s ease' }}>
                <Box style={{ width: '50%', height: '14px', backgroundColor: '#101112', borderRadius: '4px' }} />
                <Flex direction="column" align="center" gap={2} style={{ width: '100%' }}>
                    <Box style={{ width: '100%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                    <Box style={{ width: '95%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                    <Box style={{ width: '100%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                    <Box style={{ width: '90%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                    <Box style={{ width: '80%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                </Flex>
            </Flex>
        )
    }

    const renderHeroImage = () => {
        const { layout, mediaType } = parentValue
        const isHalf = layout === 'half'
        const IconComp = mediaType === 'video' ? PlayCircle : ImageIcon

        return (
            <Box style={{ padding: isHalf ? '0 40px' : '0', transition: 'padding 0.3s ease' }}>
                <Box style={{ 
                    width: '100%', 
                    aspectRatio: '21/9', 
                    backgroundColor: '#e6f0ff', 
                    borderRadius: isHalf ? '16px' : '0',
                    border: '2px dashed #2276fc',
                    transition: 'border-radius 0.3s ease'
                }}>
                    <Flex align="center" justify="center" style={{ height: '100%' }}>
                        <IconComp size={48} color="#2276fc" strokeWidth={1.5} />
                    </Flex>
                </Box>
            </Box>
        )
    }

    const renderMosaicGallery = () => {
        const { images, singleLayout, layoutType } = parentValue
        const count = images ? images.length : 0

        if (count === 0) return <Text muted>Vui lòng thêm ảnh/video ở trên để xem preview</Text>

        if (count === 1) {
            let justify: "flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly" = 'center'
            let w = '100%'
            if (singleLayout === 'center') w = '50%'
            if (singleLayout === 'left') { w = '50%'; justify = 'flex-start' }
            if (singleLayout === 'right') { w = '50%'; justify = 'flex-end' }

            return (
                <Flex justify={justify}>
                    <Box style={{ width: w, aspectRatio: '16/9', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc', transition: 'width 0.3s ease' }}>
                        <Flex align="center" justify="center" style={{ height: '100%' }}>
                            <ImageIcon size={32} color="#2276fc" strokeWidth={1.5} />
                        </Flex>
                    </Box>
                </Flex>
            )
        }

        if (count === 2) {
            return (
                <Flex gap={3}>
                    <Box style={{ flex: 1, aspectRatio: '4/3', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                    <Box style={{ flex: 1, aspectRatio: '4/3', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                </Flex>
            )
        }

        if (layoutType === 'scattered') {
            return (
                <Flex wrap="wrap" gap={3} justify="space-around">
                    <Box style={{ width: '40%', height: '100px', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                    <Box style={{ width: '40%', height: '80px', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc', marginTop: '40px' }} />
                    <Box style={{ width: '50%', height: '120px', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc', marginTop: '-20px' }} />
                </Flex>
            )
        }

        const isLeftBig = layoutType === 'left-big' || !layoutType
        return (
            <Flex gap={3} direction={isLeftBig ? 'row' : 'row-reverse'}>
                <Box style={{ flex: 2, aspectRatio: '1/1', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                <Flex direction="column" gap={3} style={{ flex: 1 }}>
                    <Box style={{ flex: 1, backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                    <Box style={{ flex: 1, backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                </Flex>
            </Flex>
        )
    }

    const renderTimeLine = () => {
        const { mediaType, reverse } = parentValue
        const isReverse = reverse === true
        const IconComp = mediaType === 'video' ? PlayCircle : ImageIcon

        return (
            <Flex direction={isReverse ? 'row-reverse' : 'row'} gap={4} align="center">
                <Flex direction="column" gap={3} style={{ flex: 1 }}>
                    <Box style={{ width: '60%', height: '14px', backgroundColor: '#101112', borderRadius: '4px' }} />
                    <Flex direction="column" gap={2}>
                        <Box style={{ width: '100%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '95%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '90%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '75%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                    </Flex>
                </Flex>
                <Box style={{ flex: 1, aspectRatio: '16/9', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }}>
                    <Flex align="center" justify="center" style={{ height: '100%' }}>
                        <IconComp size={32} color="#2276fc" strokeWidth={1.5} />
                    </Flex>
                </Box>
            </Flex>
        )
    }

    const renderContentGallery = () => {
        const { reverse, galleryGroups } = parentValue
        const isReverse = reverse === true
        const hasGallery = galleryGroups && galleryGroups.length > 0

        return (
            <Flex direction={isReverse ? 'row-reverse' : 'row'} gap={4} align="flex-start">
                {/* Content Side (Sticky) */}
                <Flex direction="column" gap={3} style={{ flex: 1, position: 'sticky', top: 0 }}>
                    <Box style={{ width: '80%', height: '18px', backgroundColor: '#101112', borderRadius: '4px' }} />
                    <Flex direction="column" gap={2}>
                        <Box style={{ width: '100%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '95%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '90%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '100%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                        <Box style={{ width: '85%', height: '6px', backgroundColor: '#ced2d9', borderRadius: '2px' }} />
                    </Flex>
                </Flex>
                
                {/* Gallery Side */}
                <Flex direction="column" gap={3} style={{ flex: 2 }}>
                    {!hasGallery ? (
                        <Box style={{ width: '100%', aspectRatio: '4/5', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                    ) : (
                        galleryGroups.slice(0, 3).map((group: any, idx: number) => {
                            if (group._type === 'galleryHalf') {
                                return (
                                    <Flex gap={2} key={idx}>
                                        <Box style={{ flex: 1, aspectRatio: '4/5', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                                        <Box style={{ flex: 1, aspectRatio: '4/5', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                                    </Flex>
                                )
                            }
                            if (group._type === 'gallerySlider') {
                                return (
                                    <Flex gap={2} key={idx} style={{ overflow: 'hidden' }}>
                                        <Box style={{ width: 'calc(50% - 4px)', aspectRatio: '4/5', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc', flexShrink: 0 }} />
                                        <Box style={{ width: 'calc(50% - 4px)', aspectRatio: '4/5', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc', flexShrink: 0 }} />
                                    </Flex>
                                )
                            }
                            // full
                            return <Box key={idx} style={{ width: '100%', aspectRatio: '4/5', backgroundColor: '#e6f0ff', borderRadius: '8px', border: '2px dashed #2276fc' }} />
                        })
                    )}
                </Flex>
            </Flex>
        )
    }

    const renderFormBlock = () => {
        const { layout, backgroundColor, imageSize } = parentValue
        const isSplit = layout === 'split'
        const bgColor = backgroundColor?.hex || 'transparent'
        const hasBg = !!backgroundColor?.hex

        let imageAspect = '4/3'
        if (imageSize === 'tall') imageAspect = '3/4'
        if (imageSize === 'square') imageAspect = '1/1'

        return (
            <Box padding={hasBg ? 4 : 2} style={{ backgroundColor: bgColor, borderRadius: hasBg ? '8px' : '0', transition: 'background-color 0.3s ease' }}>
                {isSplit ? (
                    <Flex gap={4} align="center">
                        <Box style={{ 
                            flex: 1, 
                            aspectRatio: imageAspect, 
                            backgroundColor: '#e6f0ff', 
                            borderRadius: '8px', 
                            border: '2px dashed #2276fc',
                            transition: 'aspect-ratio 0.3s ease'
                        }}>
                            <Flex align="center" justify="center" style={{ height: '100%' }}>
                                <ImageIcon size={32} color="#2276fc" strokeWidth={1.5} />
                            </Flex>
                        </Box>
                        <Flex direction="column" gap={3} style={{ flex: 1 }}>
                            <Box style={{ width: '60%', height: '14px', backgroundColor: '#101112', borderRadius: '4px' }} />
                            <Box style={{ width: '100%', height: '32px', backgroundColor: '#f3f4f6', borderRadius: '4px', border: '1px solid #e0e4eb' }} />
                            <Flex gap={2}>
                                <Box style={{ flex: 1, height: '32px', backgroundColor: '#f3f4f6', borderRadius: '4px', border: '1px solid #e0e4eb' }} />
                                <Box style={{ flex: 1, height: '32px', backgroundColor: '#f3f4f6', borderRadius: '4px', border: '1px solid #e0e4eb' }} />
                            </Flex>
                            <Box style={{ width: '100%', height: '64px', backgroundColor: '#f3f4f6', borderRadius: '4px', border: '1px solid #e0e4eb' }} />
                            <Box style={{ width: '100%', height: '32px', backgroundColor: '#101112', borderRadius: '4px' }} />
                        </Flex>
                    </Flex>
                ) : (
                    <Flex direction="column" gap={3} style={{ width: '60%', margin: '0 auto' }}>
                        <Flex justify="center">
                            <Box style={{ width: '40%', height: '16px', backgroundColor: '#101112', borderRadius: '4px' }} />
                        </Flex>
                        <Box style={{ width: '100%', height: '32px', backgroundColor: '#f3f4f6', borderRadius: '4px', border: '1px solid #e0e4eb' }} />
                        <Flex gap={2}>
                            <Box style={{ flex: 1, height: '32px', backgroundColor: '#f3f4f6', borderRadius: '4px', border: '1px solid #e0e4eb' }} />
                            <Box style={{ flex: 1, height: '32px', backgroundColor: '#f3f4f6', borderRadius: '4px', border: '1px solid #e0e4eb' }} />
                        </Flex>
                        <Box style={{ width: '100%', height: '64px', backgroundColor: '#f3f4f6', borderRadius: '4px', border: '1px solid #e0e4eb' }} />
                        <Box style={{ width: '100%', height: '32px', backgroundColor: '#101112', borderRadius: '4px' }} />
                    </Flex>
                )}
            </Box>
        )
    }

    const renderPreview = () => {
        switch (_type) {
            case 'twoColumn':
                return renderTwoColumn()
            case 'textBlock':
                return renderTextBlock()
            case 'heroImage':
                return renderHeroImage()
            case 'mosaicGallery':
                return renderMosaicGallery()
            case 'timeLine':
                return renderTimeLine()
            case 'contentGallery':
                return renderContentGallery()
            case 'formBlock':
                return renderFormBlock()
            default:
                return renderTwoColumn() // fallback for now
        }
    }

    return (
        <Card padding={4} radius={3} shadow={1} tone="transparent" style={{ border: '1px solid #e0e4eb', backgroundColor: '#f9fafb' }}>
            <Flex direction="column" gap={4}>
                {renderPreview()}
            </Flex>
        </Card>
    )
}
