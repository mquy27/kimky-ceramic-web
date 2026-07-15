import { defineField, defineType } from 'sanity'
import { VisualSelector } from '../../components/VisualSelector'
import { LiveLayoutPreview } from '../../components/LiveLayoutPreview'

export default defineType({
    name: 'contentGallery',
    title: 'Nội dung & Thư viện ảnh (IKEA)',
    type: 'object',
    fields: [
        defineField({
            name: 'title',
            title: 'Tiêu đề',
            type: 'string',
        }),
        defineField({
            name: 'content',
            title: 'Nội dung (Bên trái)',
            type: 'array',
            of: [{ type: 'block' }]
        }),
        defineField({
            name: 'reverse',
            title: 'Đảo ngược vị trí? (Ảnh trái, Chữ phải)',
            type: 'boolean',
            initialValue: false
        }),
        defineField({
            name: 'galleryGroups',
            title: 'Các khối ảnh (Bên phải)',
            type: 'array',
            of: [
                {
                    type: 'object',
                    name: 'galleryFull',
                    title: 'Ảnh To (Chiếm trọn 1 dòng)',
                    fields: [
                        defineField({
                            name: 'image',
                            title: 'Hình ảnh',
                            type: 'image',
                            options: { hotspot: true },
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả dưới ảnh'
                                })
                            ]
                        })
                    ],
                    preview: {
                        select: {
                            media: 'image'
                        },
                        prepare({ media }) {
                            return {
                                title: 'Ảnh To',
                                media
                            }
                        }
                    }
                },
                {
                    type: 'object',
                    name: 'galleryHalf',
                    title: '2 Ảnh Ngang (Chia 1-1)',
                    fields: [
                        defineField({
                            name: 'image1',
                            title: 'Hình ảnh 1 (Trái)',
                            type: 'image',
                            options: { hotspot: true },
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả'
                                })
                            ]
                        }),
                        defineField({
                            name: 'image2',
                            title: 'Hình ảnh 2 (Phải)',
                            type: 'image',
                            options: { hotspot: true },
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả'
                                })
                            ]
                        })
                    ],
                    preview: {
                        select: {
                            media: 'image1'
                        },
                        prepare({ media }) {
                            return {
                                title: '2 Ảnh Ngang',
                                media
                            }
                        }
                    }
                },
                {
                    type: 'object',
                    name: 'gallerySlider',
                    title: 'Slider Trượt (Nhiều ảnh)',
                    fields: [
                        defineField({
                            name: 'images',
                            title: 'Danh sách ảnh',
                            type: 'array',
                            of: [
                                {
                                    type: 'image',
                                    options: { hotspot: true },
                                    fields: [
                                        defineField({
                                            name: 'caption',
                                            type: 'string',
                                            title: 'Mô tả dưới ảnh'
                                        })
                                    ]
                                }
                            ]
                        })
                    ],
                    preview: {
                        select: {
                            images: 'images'
                        },
                        prepare({ images }) {
                            const count = images ? images.length : 0;
                            return {
                                title: `Slider (${count} ảnh)`,
                                media: images?.[0]
                            }
                        }
                    }
                }
            ]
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
    preview: {
        select: {
            title: 'title',
        },
        prepare({ title }) {
            return {
                title: title || 'Nội dung & Thư viện ảnh',
                subtitle: 'Giao diện IKEA (Cuộn dính)'
            }
        }
    }
})
