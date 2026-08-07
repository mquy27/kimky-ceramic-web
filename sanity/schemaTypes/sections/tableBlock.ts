import { defineField, defineType } from "sanity";
import { blockSpacingField } from '../shared/blockSpacing'
import { ThListIcon } from '@sanity/icons'
import { VisualSelector } from '../../components/VisualSelector'

export default defineType({
    name: 'tableBlock',
    title: 'Bảng (So sánh / Giá)',
    type: 'object',
    fields: [
        blockSpacingField,
        defineField({
            name: 'width',
            title: 'Độ rộng tối đa',
            type: 'string',
            options: {
                list: [
                    { title: 'Hẹp (Dễ đọc)', value: 'max-w-3xl' },
                    { title: 'Vừa (Tiêu chuẩn)', value: 'max-w-5xl' },
                    { title: 'Rộng (Toàn màn hình)', value: 'max-w-7xl' },
                ],
            },
            components: {
                input: VisualSelector
            },
            initialValue: 'max-w-5xl',
        }),
        defineField({
            name: 'title',
            title: 'Tiêu đề bảng (Caption)',
            type: 'string',
            description: 'Tùy chọn: Hiển thị bên trên bảng để giải thích cho AI và người đọc'
        }),
        defineField({
            name: 'tableData',
            title: 'Dữ liệu Bảng',
            type: 'table',
            description: 'Sử dụng thanh công cụ để thêm/bớt hàng và cột trực quan'
        })
    ],
    preview: {
        select: { title: 'title' },
        prepare(selection: any) {
            return {
                title: selection.title,
                subtitle: 'Khối dữ liệu dạng bảng cho GEO',
                icon: ThListIcon
            }
        }
    }
});
