import { useCallback } from 'react'
import { Card, Flex, Text, Box } from '@sanity/ui'
import { set, unset, StringInputProps } from 'sanity'

export function ImageSizePicker(props: StringInputProps) {
    const { value, onChange } = props

    const options = [
        { title: 'Tiêu chuẩn (4:3)', value: 'standard', aspect: '4/3' },
        { title: 'Dọc / Cao (3:4)', value: 'tall', aspect: '3/4' },
        { title: 'Vuông (1:1)', value: 'square', aspect: '1/1' }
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
                        transition: 'all 0.2s ease'
                    }}
                    onClick={() => handleClick(option.value)}
                >
                    <Flex direction="column" align="center" gap={3}>
                        <Box style={{
                            width: '40px',
                            aspectRatio: option.aspect,
                            backgroundColor: value === option.value ? '#2276fc' : '#ced2d9',
                            borderRadius: '4px',
                            transition: 'background-color 0.2s ease'
                        }} />
                        <Text size={1} weight={value === option.value ? 'bold' : 'medium'}>
                            {option.title}
                        </Text>
                    </Flex>
                </Card>
            ))}
        </Flex>
    )
}
