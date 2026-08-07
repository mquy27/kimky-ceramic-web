import { defineField } from 'sanity';
import { VisualSelector } from '../../components/VisualSelector';

export const blockSpacingField = defineField({
    name: 'blockSpacing',
    title: 'Khoảng cách trên dưới (Spacing)',
    type: 'string',
    options: {
        list: [
            { title: 'Gắn chặt (0px)', value: 'none' },
            { title: 'Gần (Mobile: 20px, Desktop: 32px)', value: 'small' },
            { title: 'Tiêu chuẩn (Mobile: 40px, Desktop: 64px)', value: 'normal' },
            { title: 'Thoáng (Mobile: 64px, Desktop: 96px)', value: 'large' },
        ],
    },
    components: {
        input: VisualSelector
    },
    initialValue: 'normal',
});
