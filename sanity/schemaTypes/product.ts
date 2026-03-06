import { defineField, defineType } from "sanity";

export default defineType({
    name: 'product',
    title: 'Sản phẩm',
    type: 'document',
    fields: [
        defineField({
            name: 'language',
            type: 'string',
            readOnly: true,
            hidden: true,
        }),
        //tag - category
        defineField({
            name: 'category',
            title: 'Loại sản phẩm',
            type: 'reference',
            to: [{ type: 'category' }],
            validation: (rule) => rule.required(),
        }),
        //collection
        defineField({
            name: 'collection',
            title: 'Thuộc Bộ sưu tập (Optional)',
            type: 'reference',
            to: [{ type: 'collection' }],
            description: 'Sản phẩm này thuộc chủ đề nào?',
        }),
        //name - title
        defineField({
            name: 'name',
            title: 'Tên sản phẩm',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        //slug - link
        defineField({
            name: 'slug',
            title: 'Đường dẫn (Slug)',
            type: 'slug',
            options: {
                source: 'name',
                maxLength: 96,
            },
            validation: (rule) => rule.required(),
        }),
        //images - gallery
        defineField({
            name: 'images',
            title: 'Gallery sản phẩm',
            description: 'Ảnh đầu tiên sẽ là ảnh đại diện.',
            type: 'array',
            of: [{ type: 'image' }],
            options: { layout: 'grid' },
            validation: (rule) => rule.required().min(1),
        }),
        //description_product - description
        defineField({
            name: 'description_product',
            title: 'Mô tả sản phẩm',
            type: 'array',
            of: [{ type: 'block' }],
        }),
        //bullet points
        defineField({
            name: 'specs',
            title: 'Bullet Points (Thông số sản phẩm)',
            type: 'object',
            fields: [
                defineField({
                    name: 'dimensions',
                    title: 'Kích thước',
                    type: 'string',
                    description: 'VD: Cao 30cm - Rộng 15cm',
                }),
                defineField({
                    name: 'material',
                    title: 'Chất liệu',
                    type: 'string',
                    description: 'VD: Gốm men rạn',
                }),
                defineField({
                    name: 'collection',
                    title: 'Bộ sưu tập',
                    type: 'string',
                    description: 'VD: Ngoài trời, Mùa thu...',
                }),
            ]
        }),
        //isTopSeller
        defineField({
            name: 'isBestSeller',
            title: 'Là sản phẩm Bán Chạy (Best Seller)?',
            type: 'boolean',
            initialValue: false,
            description: 'Bật cái này lên thì sản phẩm sẽ được ưu tiên hiện ở mục "Top Bán Chạy" ngoài trang chủ.',
            options: {
                layout: 'checkbox'
            }
        }),
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'price',
            isBestSeller: 'isBestSeller',
            media: 'images.0'
        },
        prepare({ title, subtitle, isBestSeller, media }) {
            return {
                title: title,
                subtitle: `${isBestSeller ? 'Hot' : ''}${subtitle ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(subtitle) : ''}`,
                media: media
            }
        }
    }
});