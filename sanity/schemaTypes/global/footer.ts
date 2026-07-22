import { defineType, defineField } from "sanity";

export default defineType({
    name: 'footerSettings',
    title: 'Cấu hình Footer (Chân trang)',
    type: 'document',
    groups: [
        { name: 'general', title: 'Thông tin chung' },
        { name: 'contact', title: 'Thông tin liên hệ' },
        { name: 'social', title: 'Mạng xã hội' },
    ],
    fields: [
        defineField({
            name: 'language',
            type: 'string',
            readOnly: true,
            hidden: true,
        }),
        defineField({
            name: 'title',
            title: 'Tên trang (Dành cho Admin)',
            type: 'string',
            initialValue: 'Cấu hình Footer',
            readOnly: true,
            group: 'general',
        }),
        defineField({
            name: 'logo',
            title: 'Logo',
            type: 'image',
            group: 'general',
        }),
        defineField({
            name: 'backgroundImage',
            title: 'Hình nền (Pattern)',
            type: 'image',
            group: 'general',
        }),
        defineField({
            name: 'slogan',
            title: 'Slogan',
            type: 'string',
            group: 'general',
            initialValue: 'Nghệ thuật - Ứng dụng - Phong cách',
        }),
        defineField({
            name: 'companyName',
            title: 'Tên công ty',
            type: 'string',
            group: 'general',
            initialValue: 'Công ty TNHH Gốm Nghệ thuật Kim Kỳ',
        }),
        defineField({
            name: 'phones',
            title: 'Số điện thoại',
            type: 'array',
            of: [{ type: 'string' }],
            group: 'contact',
        }),
        defineField({
            name: 'email',
            title: 'Email',
            type: 'string',
            group: 'contact',
        }),
        defineField({
            name: 'officeAddress',
            title: 'Địa chỉ văn phòng',
            type: 'text',
            group: 'contact',
        }),
        defineField({
            name: 'officeLink',
            title: 'Link Google Maps (Văn phòng)',
            type: 'url',
            group: 'contact',
        }),
        defineField({
            name: 'factoryAddress',
            title: 'Địa chỉ xưởng sản xuất',
            type: 'text',
            group: 'contact',
        }),
        defineField({
            name: 'factoryLink',
            title: 'Link Google Maps (Xưởng)',
            type: 'url',
            group: 'contact',
        }),
        defineField({
            name: 'workshopAddress',
            title: 'Địa chỉ showroom',
            type: 'text',
            group: 'contact',
        }),
        defineField({
            name: 'workshopLink',
            title: 'Link Google Maps (Showroom)',
            type: 'url',
            group: 'contact',
        }),
        defineField({
            name: 'facebook',
            title: 'Link Facebook',
            type: 'url',
            group: 'social',
        }),
        defineField({
            name: 'instagram',
            title: 'Link Instagram',
            type: 'url',
            group: 'social',
        }),
        defineField({
            name: 'tiktok',
            title: 'Link Tiktok',
            type: 'url',
            group: 'social',
        }),
        defineField({
            name: 'zalo',
            title: 'Link Zalo',
            type: 'url',
            group: 'social',
        }),
        defineField({
            name: 'whatsapp',
            title: 'Link Whatsapp',
            type: 'url',
            group: 'social',
        }),
        defineField({
            name: 'copyright',
            title: 'Dòng Copyright',
            type: 'string',
            group: 'general',
            initialValue: '© 2026 Kim Kỳ Ceramic. All rights reserved.',
        }),
    ],
    preview: {
        select: {
            title: 'title',
        },
        prepare({ title }) {
            return {
                title: title || 'Cấu hình Footer',
                subtitle: 'Footer Settings Component',
            }
        }
    }
});
