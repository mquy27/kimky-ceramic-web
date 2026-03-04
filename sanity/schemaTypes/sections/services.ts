import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'services',
    title: 'Dịch vụ & Quy trình',
    type: 'object',
    fields: [
        defineField({
            name: 'serviceName',
            title: 'Tên dịch vụ',
            type: 'string',
            description: 'VD: Workshop làm gốm cơ bản hoặc Gốm theo yêu cầu',
        }),
        defineField({
            name: 'description',
            title: 'Mô tả dịch vụ',
            type: 'text',
            rows: 3,
        }),
        defineField({
            name: 'pricing',
            title: 'Thông tin giá cả',
            type: 'object',
            fields: [
                defineField({
                    name: 'price',
                    title: 'Giá tiền',
                    type: 'number',
                }),
                defineField({
                    name: 'unit',
                    title: 'Đơn vị tính',
                    type: 'string',
                    description: 'VD: /người, /buổi, /tác phẩm',
                }),
                defineField({
                    name: 'priceNote',
                    title: 'Ghi chú giá (nếu có)',
                    type: 'string',
                    description: 'VD: Đã bao gồm nguyên liệu và nước uống',
                }),
            ],
        }),
        defineField({
            name: 'workflow',
            title: 'Quy trình thực hiện (Timeline)',
            type: 'array',
            description: 'Các bước cụ thể trong quy trình hoặc nội dung buổi học',
            of: [{ type: 'timeLine' }],
        }),
        defineField({
            name: 'ctaText',
            title: 'Chữ trên nút hành động',
            type: 'string',
            initialValue: 'Đặt chỗ ngay',
        }),
    ],
    preview: {
        select: {
            title: 'serviceName',
            subtitle: 'pricing.price',
        },
        prepare({ title, subtitle }) {
            return {
                title: title,
                subtitle: subtitle ? `${subtitle.toLocaleString()} VNĐ` : 'Chưa để giá',
            }
        },
    },
})