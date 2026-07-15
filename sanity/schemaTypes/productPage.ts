import { defineField, defineType } from "sanity";
export default defineType({
    name: 'productPage',
    title: 'Cài đặt trang sản phẩm',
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
            title: 'Tiêu đề trang',
            type: 'string',
            description: 'VD: Sản phẩm của chúng tôi, Danh mục sản phẩm,...',
            initialValue: 'Sản phẩm của chúng tôi',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'bannerImage',
            title: 'Ảnh banner',
            type: 'image',
            description: 'Ảnh banner hiển thị ở đầu trang sản phẩm',
            options: {
                hotspot: true,
            },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'bottomBannerImg',
            title: 'Ảnh banner dưới',
            type: 'image',
            description: 'Ảnh banner hiển thị ở cuối trang sản phẩm',
            options: {
                hotspot: true,
            },
        })
    ]
})