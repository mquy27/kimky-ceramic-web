import { defineField, defineType } from "sanity";
import { blockSpacingField } from '../shared/blockSpacing'


export default defineType({
    name: 'faqBlock',
    title: 'Hỏi & Đáp (GEO Focus)',
    type: 'object',
    fields: [
        blockSpacingField,
        defineField({
            name: 'title',
            title: 'Tiêu đề khối FAQ',
            type: 'string',
            initialValue: 'Các câu hỏi thường gặp',
        }),
        defineField({
            name: 'description',
            title: 'Mô tả ngắn (Optional)',
            type: 'text',
        }),
        defineField({
            name: 'faqs',
            title: 'Danh sách câu hỏi',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'question', title: 'Câu hỏi', type: 'string' },
                        { name: 'answer', title: 'Câu trả lời trực tiếp (dành cho AI đọc)', type: 'text' }
                    ],
                    preview: {
                        select: {
                            title: 'question',
                            subtitle: 'answer'
                        }
                    }
                }
            ]
        })
    ],
    preview: {
        select: {
            title: 'title',
        },
        prepare(selection) {
            return {
                title: selection.title,
                subtitle: 'Khối dữ liệu hỏi đáp cấu trúc cho GEO'
            }
        }
    }
});
