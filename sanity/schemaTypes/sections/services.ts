import { defineField, defineType } from 'sanity'
import { blockSpacingField } from '../shared/blockSpacing'
import { ClipboardIcon } from '@sanity/icons'

export default defineType({
    name: 'services',
    title: 'Dịch vụ & Quy trình',
    type: 'object',
    fields: [
        blockSpacingField,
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
                icon: ClipboardIcon
            }
        },
    },
})