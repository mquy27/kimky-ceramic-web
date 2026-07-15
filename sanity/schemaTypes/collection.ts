import { defineType, defineField } from "sanity";

export default defineType({
    name: "collection",
    title: "Bộ sưu tập",
    type: "document",
    fields: [
        defineField({
            name: 'language',
            type: 'string',
            readOnly: true,
            hidden: true,
        }),
        defineField({
            name: "title",
            title: "Tên bộ sưu tập",
            type: "string",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "slug",
            title: "Slug (Đường dẫn)",
            type: "slug",
            options: {
                source: "title",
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
            name: "image",
            title: "Ảnh cover",
            type: "image",
            options: {
                hotspot: true,
            },
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'subtitle',
            title: 'Mô tả ngắn',
            type: 'string',
            description: 'Dòng mô tả ngắn dưới tên bộ sưu tập',
        }),
    ],
})