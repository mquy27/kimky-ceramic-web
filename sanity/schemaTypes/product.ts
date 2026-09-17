import { defineField, defineType } from "sanity";
import { ColorPreview } from "../components/ColorPreview";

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
            options: {
                filter: ({ document }) => {
                    const lang = document?.language || 'vi';
                    return {
                        filter: 'language == $language',
                        params: { language: lang }
                    }
                }
            },
            validation: (rule) => rule.required(),
        }),
        //collection
        defineField({
            name: 'collection',
            title: 'Thuộc Bộ sưu tập (Optional)',
            type: 'reference',
            to: [{ type: 'collection' }],
            options: {
                filter: ({ document }) => {
                    const lang = document?.language || 'vi';
                    return {
                        filter: 'language == $language',
                        params: { language: lang }
                    }
                }
            },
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
            name: 'price',
            title: 'Giá tiền',
            type: 'string',
            description: 'Nhập giá tiền',
        }),
        defineField({
            name: 'coverImage',
            title: 'Ảnh bìa (Thumbnail tuỳ chỉnh)',
            description: 'Sử dụng nếu Gallery bắt đầu bằng 1 khoảng Video (để tránh hiển thị video tĩnh ngoài trang danh sách). Nếu để trống sẽ lấy ảnh/video đầu tiên của Gallery làm bìa.',
            type: 'image',
            options: { hotspot: true },
        }),
        //images - gallery
        defineField({
            name: 'images',
            title: 'Gallery sản phẩm',
            description: 'Ảnh đầu tiên sẽ là ảnh đại diện.',
            type: 'array',
            of: [
                { type: 'image' },
                { type: 'file', title: 'Video', options: { accept: 'video/*' } }
            ],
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
        defineField({
            name: 'mainColor',
            title: 'Màu sắc gốc (Tương ứng Gallery chính)',
            description: 'Hiển thị cục màu đại diện cho bộ ảnh Gallery mặc định ở trên.',
            type: 'object',
            fields: [
                { name: 'name', type: 'string', title: 'Tên màu (vd: Xanh rêu)' },
                { name: 'colorValue', type: 'color', title: 'Chọn màu' },
            ]
        }),
        //colorVariants
        defineField({
            name: 'colorVariants',
            title: 'Các phiên bản màu sắc',
            description: 'Thêm các màu sắc có sẵn của sản phẩm',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'name', type: 'string', title: 'Tên màu (vd: Blue, Xanh Rêu)' },
                        { name: 'colorValue', type: 'color', title: 'Chọn màu' },
                        {
                            name: 'images',
                            type: 'array',
                            title: 'Ảnh sản phẩm cho màu này (Nếu có)',
                            of: [
                                { type: 'image' },
                                { type: 'file', title: 'Video', options: { accept: 'video/*' } }
                            ]
                        }
                    ],
                    preview: {
                        select: { title: 'name', colorValue: 'colorValue' }
                    },
                    components: {
                        preview: ColorPreview
                    }
                }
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
                subtitle: `${isBestSeller ? 'Hot - ' : ''}${subtitle || 'Chưa có giá'}`,
                media: media
            }
        }
    }
});