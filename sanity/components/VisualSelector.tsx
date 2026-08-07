import { useCallback } from 'react'
import { Card, Flex, Text, Box } from '@sanity/ui'
import { set, unset, StringInputProps } from 'sanity'
import { Image as ImageIcon, PlayCircle } from 'lucide-react'

export function VisualSelector(props: StringInputProps) {
    const { value, onChange, schemaType } = props
    const options = (schemaType.options as any)?.list as Array<{title: string, value: string}> || []

    const handleClick = useCallback(
        (newValue: string) => {
            onChange(newValue ? set(newValue) : unset())
        },
        [onChange]
    )

    // Helper function to render visual representation based on value
    const renderVisual = (val: string, isSelected: boolean) => {
        const color = isSelected ? '#2276fc' : '#ced2d9'
        const activeColor = isSelected ? '#2276fc' : '#101112'
        
        switch (val) {
            // textBlock layout
            case 'centered':
                return <Flex direction="column" gap={2} align="center" style={{ width: '40px' }}><div style={{ width: '100%', height: '4px', backgroundColor: activeColor, borderRadius: '2px' }} /><div style={{ width: '80%', height: '4px', backgroundColor: activeColor, borderRadius: '2px' }} /><div style={{ width: '60%', height: '4px', backgroundColor: activeColor, borderRadius: '2px' }} /></Flex>
            case 'leftAligned':
                return <Flex direction="column" gap={2} align="flex-start" style={{ width: '40px' }}><div style={{ width: '100%', height: '4px', backgroundColor: activeColor, borderRadius: '2px' }} /><div style={{ width: '80%', height: '4px', backgroundColor: activeColor, borderRadius: '2px' }} /><div style={{ width: '60%', height: '4px', backgroundColor: activeColor, borderRadius: '2px' }} /></Flex>
            case 'minimal':
                return <Flex direction="column" gap={2} align="center" style={{ width: '40px' }}><div style={{ width: '40%', height: '4px', backgroundColor: activeColor, borderRadius: '2px' }} /></Flex>
            
            // width
            case 'max-w-3xl': return <Box style={{ width: '20px', height: '24px', backgroundColor: color, borderRadius: '4px' }} />
            case 'max-w-5xl': return <Box style={{ width: '32px', height: '24px', backgroundColor: color, borderRadius: '4px' }} />
            case 'max-w-7xl': return <Box style={{ width: '44px', height: '24px', backgroundColor: color, borderRadius: '4px' }} />
            
            // ctaStyle
            case 'arrowLine': return <Text style={{ color: activeColor, fontWeight: 700 }}>Line ➔</Text>
            case 'button': return <Box style={{ padding: '6px 12px', backgroundColor: activeColor, borderRadius: '16px', color: '#fff', fontSize: '11px', fontWeight: 600 }}>Button</Box>
            case 'underline': return <Text style={{ color: activeColor, textDecoration: 'underline', fontWeight: 600 }}>Link</Text>
            
            // mediaType
            case 'image': return <ImageIcon size={24} color={activeColor} />
            case 'video': return <PlayCircle size={24} color={activeColor} />
            
            // heroImage layout
            case 'full': return <Box style={{ width: '44px', height: '24px', backgroundColor: color, borderRadius: '2px' }} />
            case 'half': return <Box style={{ width: '28px', height: '24px', backgroundColor: color, borderRadius: '2px' }} />

            // gallery layouts
            case 'left-big': 
                return <Flex gap={1} style={{ width: '44px', height: '28px' }}>
                    <div style={{ flex: 2, backgroundColor: color, borderRadius: '2px' }} />
                    <Flex direction="column" gap={1} style={{ flex: 1 }}>
                        <div style={{ flex: 1, backgroundColor: color, borderRadius: '2px' }} />
                        <div style={{ flex: 1, backgroundColor: color, borderRadius: '2px' }} />
                    </Flex>
                </Flex>
            case 'right-big':
                return <Flex gap={1} style={{ width: '44px', height: '28px' }}>
                    <Flex direction="column" gap={1} style={{ flex: 1 }}>
                        <div style={{ flex: 1, backgroundColor: color, borderRadius: '2px' }} />
                        <div style={{ flex: 1, backgroundColor: color, borderRadius: '2px' }} />
                    </Flex>
                    <div style={{ flex: 2, backgroundColor: color, borderRadius: '2px' }} />
                </Flex>
            case 'scattered':
                return <Flex wrap="wrap" gap={1} style={{ width: '44px', height: '28px' }}>
                    <div style={{ width: '12px', height: '12px', backgroundColor: color, borderRadius: '2px' }} />
                    <div style={{ width: '16px', height: '8px', backgroundColor: color, alignSelf: 'flex-end', borderRadius: '2px' }} />
                    <div style={{ width: '14px', height: '14px', backgroundColor: color, borderRadius: '2px' }} />
                </Flex>
                
            // singleLayout
            case 'center': return <Flex justify="center" style={{ width: '44px' }}><Box style={{ width: '20px', height: '24px', backgroundColor: color, borderRadius: '2px' }} /></Flex>
            case 'left': return <Flex justify="flex-start" style={{ width: '44px' }}><Box style={{ width: '20px', height: '24px', backgroundColor: color, borderRadius: '2px' }} /></Flex>
            case 'right': return <Flex justify="flex-end" style={{ width: '44px' }}><Box style={{ width: '20px', height: '24px', backgroundColor: color, borderRadius: '2px' }} /></Flex>
            
            // default fallback
            // Spacing options
            case 'none':
                return <Flex direction="column" align="center" style={{ width: '40px', gap: '2px' }}><div style={{ width: '100%', height: '12px', backgroundColor: activeColor, borderRadius: '2px' }} /><div style={{ width: '100%', height: '12px', backgroundColor: activeColor, borderRadius: '2px' }} /></Flex>
            case 'small':
                return <Flex direction="column" align="center" style={{ width: '40px', gap: '8px' }}><div style={{ width: '100%', height: '12px', backgroundColor: activeColor, borderRadius: '2px' }} /><div style={{ width: '100%', height: '12px', backgroundColor: activeColor, borderRadius: '2px' }} /></Flex>
            case 'normal':
                return <Flex direction="column" align="center" style={{ width: '40px', gap: '16px' }}><div style={{ width: '100%', height: '12px', backgroundColor: activeColor, borderRadius: '2px' }} /><div style={{ width: '100%', height: '12px', backgroundColor: activeColor, borderRadius: '2px' }} /></Flex>
            case 'large':
                return <Flex direction="column" align="center" style={{ width: '40px', gap: '24px' }}><div style={{ width: '100%', height: '12px', backgroundColor: activeColor, borderRadius: '2px' }} /><div style={{ width: '100%', height: '12px', backgroundColor: activeColor, borderRadius: '2px' }} /></Flex>
            default:
                return null
        }
    }

    return (
        <Flex gap={3} wrap="wrap">
            {options.map((option) => (
                <Card
                    key={option.value}
                    padding={3}
                    radius={3}
                    shadow={value === option.value ? 2 : 1}
                    tone={value === option.value ? 'primary' : 'default'}
                    style={{
                        cursor: 'pointer',
                        border: value === option.value ? '2px solid #2276fc' : '2px solid transparent',
                        transition: 'all 0.2s ease',
                        flex: 1,
                        minWidth: '120px'
                    }}
                    onClick={() => handleClick(option.value)}
                >
                    <Flex direction="column" align="center" justify="center" gap={3} style={{ minHeight: '60px' }}>
                        {renderVisual(option.value, value === option.value)}
                        <Text size={1} weight={value === option.value ? 'bold' : 'medium'} align="center">
                            {option.title}
                        </Text>
                    </Flex>
                </Card>
            ))}
        </Flex>
    )
}
