import { defineField, defineType } from 'sanity'
import { blockSpacingField } from '../shared/blockSpacing'
import { VisualSelector } from '../../components/VisualSelector'
import { LiveLayoutPreview } from '../../components/LiveLayoutPreview'
import { ImagesIcon } from '@sanity/icons'
import { ContentGalleryPreview } from '../../components/ContentGalleryPreview'

export default defineType({
    name: 'contentGallery',
    title: 'Nội dung & Thư viện ảnh (IKEA)',
    type: 'object',
    fields: [
        blockSpacingField,
        defineField({
            name: 'title',
            title: 'Tiêu đề',
            type: 'string',
        }),
        defineField({
            name: 'enableAnimation',
            title: 'Hiệu ứng chữ',
            type: 'boolean',
            initialValue: true,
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
                            name: 'mediaType',
                            title: 'Loại media',
                            type: 'string',
                            options: { list: [{ title: 'Ảnh', value: 'image' }, { title: 'Video', value: 'video' }] },
                            initialValue: 'image'
                        }),
                        defineField({
                            name: 'image',
                            title: 'Hình ảnh',
                            type: 'image',
                            options: { hotspot: true },
                            hidden: ({ parent }) => parent?.mediaType === 'video',
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả dưới ảnh'
                                }),
                                defineField({
                                    name: 'captionUrl',
                                    type: 'url',
                                    title: 'Đường dẫn liên kết (Credit / Nguồn)',
                                    description: 'Thêm đường dẫn nếu muốn gắn link credit'
                                })
                            ]
                        }),
                        defineField({
                            name: 'video',
                            title: 'Video',
                            type: 'file',
                            options: { accept: 'video/*' },
                            hidden: ({ parent }) => parent?.mediaType !== 'video',
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả dưới video'
                                }),
                                defineField({
                                    name: 'captionUrl',
                                    type: 'url',
                                    title: 'Đường dẫn liên kết (Credit / Nguồn)',
                                    description: 'Thêm đường dẫn nếu muốn gắn link credit'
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
                            name: 'mediaType1',
                            title: 'Loại media 1 (Trái)',
                            type: 'string',
                            options: { list: [{ title: 'Ảnh', value: 'image' }, { title: 'Video', value: 'video' }] },
                            initialValue: 'image'
                        }),
                        defineField({
                            name: 'image1',
                            title: 'Hình ảnh 1 (Trái)',
                            type: 'image',
                            options: { hotspot: true },
                            hidden: ({ parent }) => parent?.mediaType1 === 'video',
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả'
                                }),
                                defineField({
                                    name: 'captionUrl',
                                    type: 'url',
                                    title: 'Đường dẫn liên kết (Credit / Nguồn)',
                                    description: 'Thêm đường dẫn nếu muốn gắn link credit'
                                })
                            ]
                        }),
                        defineField({
                            name: 'video1',
                            title: 'Video 1 (Trái)',
                            type: 'file',
                            options: { accept: 'video/*' },
                            hidden: ({ parent }) => parent?.mediaType1 !== 'video',
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả'
                                }),
                                defineField({
                                    name: 'captionUrl',
                                    type: 'url',
                                    title: 'Đường dẫn liên kết (Credit / Nguồn)',
                                    description: 'Thêm đường dẫn nếu muốn gắn link credit'
                                })
                            ]
                        }),
                        defineField({
                            name: 'mediaType2',
                            title: 'Loại media 2 (Phải)',
                            type: 'string',
                            options: { list: [{ title: 'Ảnh', value: 'image' }, { title: 'Video', value: 'video' }] },
                            initialValue: 'image'
                        }),
                        defineField({
                            name: 'image2',
                            title: 'Hình ảnh 2 (Phải)',
                            type: 'image',
                            options: { hotspot: true },
                            hidden: ({ parent }) => parent?.mediaType2 === 'video',
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả'
                                }),
                                defineField({
                                    name: 'captionUrl',
                                    type: 'url',
                                    title: 'Đường dẫn liên kết (Credit / Nguồn)',
                                    description: 'Thêm đường dẫn nếu muốn gắn link credit'
                                })
                            ]
                        }),
                        defineField({
                            name: 'video2',
                            title: 'Video 2 (Phải)',
                            type: 'file',
                            options: { accept: 'video/*' },
                            hidden: ({ parent }) => parent?.mediaType2 !== 'video',
                            fields: [
                                defineField({
                                    name: 'caption',
                                    type: 'string',
                                    title: 'Mô tả'
                                }),
                                defineField({
                                    name: 'captionUrl',
                                    type: 'url',
                                    title: 'Đường dẫn liên kết (Credit / Nguồn)',
                                    description: 'Thêm đường dẫn nếu muốn gắn link credit'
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
                                        }),
                                        defineField({
                                            name: 'captionUrl',
                                            type: 'url',
                                            title: 'Đường dẫn liên kết (Credit / Nguồn)',
                                            description: 'Thêm đường dẫn nếu muốn gắn link credit'
                                        })
                                    ]
                                },
                                {
                                    type: 'file',
                                    name: 'videoItem',
                                    title: 'Video',
                                    options: { accept: 'video/*' },
                                    fields: [
                                        defineField({
                                            name: 'caption',
                                            type: 'string',
                                            title: 'Mô tả dưới video'
                                        }),
                                        defineField({
                                            name: 'captionUrl',
                                            type: 'url',
                                            title: 'Đường dẫn liên kết (Credit / Nguồn)',
                                            description: 'Thêm đường dẫn nếu muốn gắn link credit'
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
    components: {
        preview: ContentGalleryPreview
    },
    preview: {
        select: {
            title: 'title',
            reverse: 'reverse',
            galleryGroups: 'galleryGroups'
        },
        prepare({ title, reverse, galleryGroups }) {
            let firstMedia = undefined;
            if (galleryGroups && galleryGroups.length > 0) {
                const firstGroup = galleryGroups[0];
                if (firstGroup._type === 'galleryFull' && firstGroup.mediaType !== 'video') {
                    firstMedia = firstGroup.image;
                } else if (firstGroup._type === 'galleryHalf' && firstGroup.mediaType1 !== 'video') {
                    firstMedia = firstGroup.image1;
                } else if (firstGroup._type === 'gallerySlider' && firstGroup.images?.length > 0) {
                    firstMedia = firstGroup.images[0];
                }
            }
            return {
                title: title || 'Nội dung & Thư viện ảnh',
                reverse: reverse,
                media: firstMedia
            }
        }
    }
})
