import { useCallback } from 'react'
import { Card, Flex, Text, Box } from '@sanity/ui'
import { set, unset, BooleanInputProps } from 'sanity'
import { Check, X } from 'lucide-react'

export function BooleanSelector(props: BooleanInputProps) {
    const { value, onChange, schemaType } = props
    // We expect the schema to provide a custom list of options via options.list
    const options = (schemaType.options as any)?.list as Array<{title: string, value: boolean, icon?: string}> || [
        { title: 'Có', value: true, icon: 'check' },
        { title: 'Không', value: false, icon: 'x' }
    ]

    const handleClick = useCallback(
        (newValue: boolean) => {
            onChange(set(newValue))
        },
        [onChange]
    )

    const renderVisual = (icon: string | undefined, isSelected: boolean) => {
        const color = isSelected ? '#2276fc' : '#101112'
        
        switch (icon) {
            case 'check': return <Check size={24} color={color} />
            case 'x': return <X size={24} color={color} />
            case 'layout-reverse':
                return <Flex gap={1} style={{ width: '40px', height: '24px' }}>
                    <div style={{ flex: 1, backgroundColor: color, borderRadius: '2px' }} />
                    <Flex direction="column" gap={1} style={{ flex: 1 }}>
                        <div style={{ flex: 1, backgroundColor: color, opacity: 0.5, borderRadius: '2px' }} />
                        <div style={{ flex: 1, backgroundColor: color, opacity: 0.5, borderRadius: '2px' }} />
                    </Flex>
                </Flex>
            case 'layout-normal':
                return <Flex gap={1} style={{ width: '40px', height: '24px' }}>
                    <Flex direction="column" gap={1} style={{ flex: 1 }}>
                        <div style={{ flex: 1, backgroundColor: color, opacity: 0.5, borderRadius: '2px' }} />
                        <div style={{ flex: 1, backgroundColor: color, opacity: 0.5, borderRadius: '2px' }} />
                    </Flex>
                    <div style={{ flex: 1, backgroundColor: color, borderRadius: '2px' }} />
                </Flex>
            case 'has-cta':
                return <Flex direction="column" gap={1} align="center" style={{ width: '40px' }}>
                    <div style={{ width: '100%', height: '4px', backgroundColor: color, opacity: 0.5, borderRadius: '2px' }} />
                    <div style={{ width: '60%', height: '4px', backgroundColor: color, opacity: 0.5, borderRadius: '2px' }} />
                    <div style={{ width: '20px', height: '8px', backgroundColor: color, borderRadius: '4px', marginTop: '2px' }} />
                </Flex>
            case 'no-cta':
                return <Flex direction="column" gap={1} align="center" style={{ width: '40px' }}>
                    <div style={{ width: '100%', height: '4px', backgroundColor: color, opacity: 0.5, borderRadius: '2px' }} />
                    <div style={{ width: '60%', height: '4px', backgroundColor: color, opacity: 0.5, borderRadius: '2px' }} />
                </Flex>
            case 'card-layout':
                return <Flex gap={0} style={{ width: '40px', height: '24px', borderRadius: '4px', overflow: 'hidden', border: `1px solid ${color}` }}>
                    <Flex direction="column" justify="center" align="flex-start" gap={1} style={{ flex: 1, backgroundColor: color, padding: '4px' }}>
                        <div style={{ width: '100%', height: '2px', backgroundColor: '#fff', borderRadius: '1px' }} />
                        <div style={{ width: '60%', height: '2px', backgroundColor: '#fff', borderRadius: '1px' }} />
                    </Flex>
                    <div style={{ flex: 1, backgroundColor: color, opacity: 0.5 }} />
                </Flex>
            case 'split-layout':
                return <Flex gap={1} style={{ width: '40px', height: '24px' }} align="center">
                    <Flex direction="column" gap={1} style={{ flex: 1 }}>
                        <div style={{ width: '100%', height: '2px', backgroundColor: color, borderRadius: '1px' }} />
                        <div style={{ width: '60%', height: '2px', backgroundColor: color, borderRadius: '1px' }} />
                    </Flex>
                    <div style={{ flex: 1, height: '16px', backgroundColor: color, opacity: 0.5, borderRadius: '3px' }} />
                </Flex>
            default:
                return null
        }
    }

    return (
        <Flex gap={3} wrap="wrap">
            {options.map((option) => {
                const isSelected = value === option.value
                return (
                    <Card
                        key={String(option.value)}
                        padding={3}
                        radius={3}
                        shadow={isSelected ? 2 : 1}
                        tone={isSelected ? 'primary' : 'default'}
                        style={{
                            cursor: 'pointer',
                            border: isSelected ? '2px solid #2276fc' : '2px solid transparent',
                            transition: 'all 0.2s ease',
                            flex: 1,
                            minWidth: '120px'
                        }}
                        onClick={() => handleClick(option.value)}
                    >
                        <Flex direction="column" align="center" gap={3}>
                            {renderVisual(option.icon, isSelected)}
                            <Text size={1} weight="medium" style={{ color: isSelected ? '#2276fc' : 'inherit' }}>
                                {option.title}
                            </Text>
                        </Flex>
                    </Card>
                )
            })}
        </Flex>
    )
}
