import { defineField, defineType } from "sanity";

export default defineType({
    name: 'product',
    title: 'Sản phẩm gốm',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Tên sản phẩm',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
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
        defineField({
            name: 'images',
            title: 'Hình ảnh',
            type: 'array',
            of: [{ type: 'image' }],
        }),
        defineField({
            name: 'category',
            title: 'Loại men',
            type: 'string',
            options: {
                list: [
                    { title: 'Men Lam', value: 'men-lam' }
                ]
            }
        }),
        defineField({
            name: 'description',
            title: 'Mô tả',
            type: 'text',
        }),
    ],
});