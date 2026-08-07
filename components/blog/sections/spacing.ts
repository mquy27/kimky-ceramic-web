export const getSpacingClass = (spacing?: string, isPadding: boolean = false) => {
    const prefix = isPadding ? 'py' : 'my';
    switch (spacing) {
        case 'none': return `${prefix}-0`;
        case 'small': return isPadding ? 'py-8 md:py-12' : 'my-5 md:my-8';
        case 'large': return isPadding ? 'py-20 md:py-32' : 'my-16 md:my-24';
        case 'xlarge': return isPadding ? 'py-24 md:py-40' : 'my-20 md:my-32';
        case 'normal':
        default: 
            return isPadding ? 'py-16 md:py-24' : 'my-5 md:my-16'; // Restore exact original default (my-5 md:my-16 or py-16 md:py-24)
    }
}
