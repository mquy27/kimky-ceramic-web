import { useCallback } from 'react'
import { Card, Flex, Text } from '@sanity/ui'
import { set, unset, StringInputProps } from 'sanity'

export function TitleSizePicker(props: StringInputProps) {
    const { value, onChange } = props

    const options = [
        { title: 'Bình thường', value: 'normal', fontSize: '18px' },
        { title: 'Lớn (Large)', value: 'large', fontSize: '26px' },
        { title: 'Khổng lồ', value: 'huge', fontSize: '40px' }
    ]

    const handleClick = useCallback(
        (newValue: string) => {
            onChange(newValue ? set(newValue) : unset())
        },
        [onChange]
    )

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
                        minWidth: '150px'
                    }}
                    onClick={() => handleClick(option.value)}
                >
                    <Flex direction="column" align="center" justify="center" gap={3} style={{ minHeight: '80px' }}>
                        <span style={{ 
                            fontSize: option.fontSize, 
                            fontWeight: 800, 
                            color: value === option.value ? '#2276fc' : '#101112',
                            lineHeight: 1,
                            letterSpacing: '-0.02em'
                        }}>
                            Aa
                        </span>
                        <Text size={1} weight={value === option.value ? 'bold' : 'medium'}>
                            {option.title}
                        </Text>
                    </Flex>
                </Card>
            ))}
        </Flex>
    )
}
