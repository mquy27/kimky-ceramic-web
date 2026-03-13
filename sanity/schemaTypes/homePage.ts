import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'homePage',
    title: 'Cấu hình Trang Chủ (Home)',
    type: 'document',
    fields: [
        defineField({
            name: 'language',
            type: 'string',
            readOnly: true,
            hidden: true,
        }),
        defineField({
            name: 'title',
            title: 'Tên Trang Cấu Hình (Dành cho Admin)',
            type: 'string',
            initialValue: 'Trang Chủ Kim Kỳ',
            readOnly: true,
        }),
        defineField({
            name: 'sections',
            title: 'Các Khối Trang Chủ (Page Builder)',
            description: 'Kéo thả để sắp xếp các khối giao diện hiển thị ngoài trang chủ',
            type: 'array',
            of: [
                { type: 'homeHero' },
                { type: 'homeBanner' },
                { type: 'homeMagazine' },
                { type: 'homeSplitBanner' },
            ]
        })
    ]
})
