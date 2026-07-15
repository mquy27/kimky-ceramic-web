import { useCallback } from 'react'
import { Card, Flex, Text } from '@sanity/ui'
import { set, unset, StringInputProps } from 'sanity'
import { ArrowDown, ArrowRight, Star, Check, Ban } from 'lucide-react'

const IconMap = {
    'none': Ban,
    'arrow-down': ArrowDown,
    'arrow-right': ArrowRight,
    'star': Star,
    'check': Check,
}

export function IconPicker(props: StringInputProps) {
    const { value, onChange } = props

    const options = [
        { title: 'Không có', value: 'none' },
        { title: 'Mũi tên xuống', value: 'arrow-down' },
        { title: 'Mũi tên phải', value: 'arrow-right' },
        { title: 'Ngôi sao', value: 'star' },
        { title: 'Đánh dấu (Check)', value: 'check' }
    ]

    const handleClick = useCallback(
        (newValue: string) => {
            onChange(newValue ? set(newValue) : unset())
        },
        [onChange]
    )

    return (
        <Flex gap={3} wrap="wrap">
            {options.map((option) => {
                const IconComponent = IconMap[option.value as keyof typeof IconMap];
                return (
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
                            <IconComponent size={24} color={value === option.value ? '#2276fc' : '#555'} strokeWidth={value === option.value ? 2.5 : 1.5} />
                            <Text size={1} weight={value === option.value ? 'bold' : 'medium'}>
                                {option.title}
                            </Text>
                        </Flex>
                    </Card>
                )
            })}
        </Flex>
    )
}
