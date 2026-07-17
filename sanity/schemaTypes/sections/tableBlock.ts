import { defineField, defineType } from "sanity";
import { ThListIcon } from '@sanity/icons'

export default defineType({
    name: 'tableBlock',
    title: 'Bảng (So sánh / Giá)',
    type: 'object',
    fields: [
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
