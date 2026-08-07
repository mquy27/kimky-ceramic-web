import { defineField, defineType } from 'sanity'
import { blockSpacingField } from '../shared/blockSpacing'
import { FormBlockPreview } from '../../components/FormBlockPreview'
import { ImageSizePicker } from '../../components/ImageSizePicker'
import { LiveLayoutPreview } from '../../components/LiveLayoutPreview'

export default defineType({
    name: 'formBlock',
    title: 'Form Đăng Ký / Liên Hệ',
    type: 'object',
    fields: [
        blockSpacingField,
        defineField({
            name: 'title',
            title: 'Tiêu đề Form',
            type: 'string',
            initialValue: 'Đăng ký ngay',
        }),
        defineField({
            name: 'description',
            title: 'Mô tả ngắn',
            type: 'text',
            rows: 2,
        }),
        defineField({
            name: 'formType',
            title: 'Loại Form',
            type: 'string',
            options: {
                list: [
                    { title: 'Form Liên hệ (Contact)', value: 'contact' },
                    { title: 'Form Đăng ký Workshop (Workshop)', value: 'workshop' },
                    { title: 'Form Đặt hàng theo yêu cầu (Custom Order)', value: 'custom_order' },
                    { title: 'Form Nhận bản tin (Newsletter)', value: 'newsletter' },
                ],
                layout: 'radio',
            },
            initialValue: 'contact',
        }),
        defineField({
            name: 'submitButtonText',
            title: 'Chữ trên nút Gửi',
            type: 'string',
            initialValue: 'Gửi thông tin',
        }),
        defineField({
            name: 'successMessage',
            title: 'Thông báo Thành công',
            type: 'string',
            initialValue: 'Cảm ơn bạn! Chúng tôi đã nhận được thông tin và sẽ liên hệ sớm nhất.',
        }),
        defineField({
            name: 'emailRecipient',
            title: 'Email nhận thông báo (Tùy chọn)',
            type: 'string',
            description: 'Email của bạn để nhận thông báo (sẽ xử lý ở backend sau).',
        }),
        defineField({
            name: 'layout',
            title: 'Bố cục (Layout)',
            type: 'string',
            options: {
                list: [
                    { title: 'Căn giữa (Tối giản)', value: 'centered' },
                    { title: 'Chia 2 cột (Có hình ảnh)', value: 'split' },
                ],
                layout: 'radio',
            },
            initialValue: 'centered',
        }),
        defineField({
            name: 'image',
            title: 'Hình ảnh minh họa',
            type: 'image',
            options: { hotspot: true },
            hidden: ({ parent }) => parent?.layout !== 'split',
        }),
        defineField({
            name: 'imageSize',
            title: 'Kích thước Ảnh',
            type: 'string',
            initialValue: 'standard',
            components: {
                input: ImageSizePicker
            },
            hidden: ({ parent }) => parent?.layout !== 'split',
        }),
        defineField({
            name: 'backgroundColor',
            title: 'Màu nền khối (Tùy chọn)',
            type: 'color',
            options: { disableAlpha: true },
        }),
        defineField({
            name: 'layoutPreview',
            title: 'Mô phỏng Giao diện',
            type: 'string',
            components: {
                input: LiveLayoutPreview
            }
        }),
    ],
    components: {
        preview: FormBlockPreview,
    },
    preview: {
        select: {
            title: 'title',
            formType: 'formType',
            layout: 'layout',
        }
    }
})
