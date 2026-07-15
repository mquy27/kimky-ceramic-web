import { defineField, defineType } from "sanity";

export default defineType({
    name: 'category',
    title: 'Danh mục sản phẩm',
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
            title: 'Tên danh mục',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug (Đường dẫn)',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
                isUnique: async (slug, context) => {
                    const { document, getClient } = context;
                    const client = getClient({ apiVersion: '2023-01-01' });
                    const id = document?._id.replace(/^drafts\./, '');
                    const type = document?._type;
                    const language = document?.language;

                    const query = `count(*[_type == $type && slug.current == $slug && language == $language && !(_id in [$id, "drafts." + $id])])`;
                    const params = { type, slug, language, id };
                    const count = await client.fetch(query, params);
                    return count === 0;
                }
            },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'image',
            title: 'Ảnh danh mục',
            type: 'image',
            description: 'Ảnh đại diện cho danh mục',
            options: {
                hotspot: true,
            },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Mô tả danh mục',
            type: 'text',
            description: 'Mô tả ngắn gọn về danh mục',
            rows: 2,
        }),
    ],
})