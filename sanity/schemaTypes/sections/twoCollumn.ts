import React from 'react'
import { defineField, defineType } from 'sanity'
import { blockSpacingField } from '../shared/blockSpacing'
import { Baseline } from 'lucide-react'
import { TwoColumnPreview } from '../../components/TwoColumnPreview'
import { ImageSizePicker } from '../../components/ImageSizePicker'
import { IconPicker } from '../../components/IconPicker'
import { TitleSizePicker } from '../../components/TitleSizePicker'
import { BooleanSelector } from '../../components/BooleanSelector'
import { VisualSelector } from '../../components/VisualSelector'
import { LiveLayoutPreview } from '../../components/LiveLayoutPreview'

export default defineType({
    name: 'twoColumn',
    title: 'Khối 2 Cột (Zig-Zag)',
    type: 'object',
    fieldsets: [
        {
            name: 'colorSettings',
            title: 'Cài đặt Màu sắc',
            options: { columns: 2 }
        }
    ],
    fields: [
        blockSpacingField,
        defineField({
            name: 'enableAnimation',
            title: 'Hiệu ứng chữ',
            type: 'boolean',
            initialValue: true,
        }),
        defineField({
            name: 'title',
            title: 'Tiêu đề (H2)',
            type: 'string',
        }),
        defineField({
            name: 'titleSize',
            title: 'Kích cỡ Tiêu đề',
            type: 'string',
            initialValue: 'normal',
            components: {
                input: TitleSizePicker
            }
        }),
        defineField({
            name: 'content',
            title: 'Nội dung',
            type: 'array',
            of: [
                {
                    type: 'block',
                    marks: {
                        annotations: [
                            {
                                name: 'textColor',
                                type: 'object',
                                title: 'Đổi màu chữ',
                                icon: () => React.createElement(Baseline, { size: 16, strokeWidth: 2 }),
                                options: {
                                    modal: {
                                        type: 'popover',
                                        width: 0
                                    }
                                },
                                fields: [
                                    {
                                        name: 'color',
                                        type: 'color',
                                        title: 'Màu',
                                        options: { disableAlpha: true }
                                    }
                                ],
                                components: {
                                    annotation: (props: any) => React.createElement('span', { style: { color: props.value?.color?.hex } }, props.renderDefault(props))
                                }
                            }
                        ]
                    }
                }
            ]
        }),
        defineField({
            name: 'backgroundColor',
            title: 'Màu nền khối',
            type: 'color',
            fieldset: 'colorSettings',
            options: {
                disableAlpha: true
            }
        }),
        defineField({
            name: 'textColor',
            title: 'Màu chữ (Tổng thể)',
            type: 'color',
            fieldset: 'colorSettings',
            options: {
                disableAlpha: true
            }
        }),
        defineField({
            name: 'icon',
            title: 'Biểu tượng (Icon)',
            type: 'string',
            initialValue: 'none',
            components: {
                input: IconPicker
            }
        }),
        defineField({
            name: 'hasCta',
            title: 'Kèm nút bấm / Link liên kết?',
            type: 'boolean',
            initialValue: false,
            options: {
                list: [
                    { title: 'Không có Nút', value: false, icon: 'no-cta' },
                    { title: 'Có Nút bấm', value: true, icon: 'has-cta' }
                ]
            } as any,
            components: {
                input: BooleanSelector
            }
        }),
        defineField({
            name: 'ctaText',
            title: 'Chữ trên nút (Link Text)',
            type: 'string',
            hidden: ({ parent }) => !parent?.hasCta,
        }),
        defineField({
            name: 'ctaUrl',
            title: 'Đường dẫn (URL)',
            type: 'string',
            hidden: ({ parent }) => !parent?.hasCta,
        }),
        defineField({
            name: 'ctaStyle',
            title: 'Kiểu hiển thị Link',
            type: 'string',
            options: {
                list: [
                    { title: 'Dòng kẻ ngang có mũi tên', value: 'arrowLine' },
                    { title: 'Nút bấm tròn', value: 'button' },
                    { title: 'Chữ gạch chân', value: 'underline' }
                ],
            },
            components: {
                input: VisualSelector
            },
            initialValue: 'arrowLine',
            hidden: ({ parent }) => !parent?.hasCta,
        }),
        defineField({
            name: 'mediaType',
            title: 'Loại Media',
            type: 'string',
            options: {
                list: [
                    { title: 'Hình ảnh', value: 'image' },
                    { title: 'Video', value: 'video' }
                ],
            },
            components: {
                input: VisualSelector
            },
            initialValue: 'image',
        }),
        defineField({
            name: 'image',
            title: 'Hình ảnh',
            type: 'image',
            options: { hotspot: true },
            hidden: ({ parent }) => parent?.mediaType === 'video',
        }),
        defineField({
            name: 'video',
            title: 'Video',
            type: 'file',
            options: { accept: 'video/*' },
            hidden: ({ parent }) => parent?.mediaType !== 'video',
        }),
        defineField({
            name: 'imageSize',
            title: 'Kích thước Ảnh',
            type: 'string',
            initialValue: 'standard',
            components: {
                input: ImageSizePicker
            }
        }),
        defineField({
            name: 'reverse',
            title: 'Bố cục (Vị trí Ảnh)',
            type: 'boolean',
            initialValue: false,
            description: 'Vị trí của hình ảnh so với văn bản.',
            options: {
                list: [
                    { title: 'Ảnh bên Phải', value: false, icon: 'layout-normal' },
                    { title: 'Ảnh bên Trái', value: true, icon: 'layout-reverse' }
                ]
            } as any,
            components: {
                input: BooleanSelector
            }
        }),
        defineField({
            name: 'isCardLayout',
            title: 'Ảnh chiếm nửa khung hình (Giao diện thẻ)',
            type: 'boolean',
            initialValue: false,
            description: 'Bật tuỳ chọn này khi có màu nền để ảnh chiếm đủ chiều cao khối (giống dạng thẻ).',
            options: {
                list: [
                    { title: 'Tiêu chuẩn', value: false, icon: 'split-layout' },
                    { title: 'Ảnh full', value: true, icon: 'card-layout' }
                ]
            } as any,
            components: {
                input: BooleanSelector
            }
        }),
        defineField({
            name: 'layoutPreview',
            title: 'Mô phỏng Giao diện',
            type: 'string',
            components: {
                input: LiveLayoutPreview
            }
        })
    ],
    components: {
        preview: TwoColumnPreview
    },
    preview: {
        select: {
            title: 'title',
            media: 'image',
            reverse: 'reverse',
            backgroundColor: 'backgroundColor',
            textColor: 'textColor'
        }
    }
})