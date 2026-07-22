import React from 'react'

export function ColorPreview(props: any) {
    const { title, subtitle, colorValue } = props;
    
    // Safely parse the exact format of Sanity's color-input object or an old string
    const hex = typeof colorValue === 'object' && colorValue?.hex ? colorValue.hex : 
                typeof colorValue === 'string' ? colorValue : null;

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div 
                style={{
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    backgroundColor: hex || '#f3f4f6',
                    border: '1px solid #e5e7eb',
                    flexShrink: 0
                }} 
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '15px', fontWeight: 500, color: '#111827' }}>
                    {title || 'Chưa nhập tên màu'}
                </span>
                <span style={{ fontSize: '13px', color: '#6b7280' }}>
                    {hex || subtitle || 'Chưa chọn mã màu'}
                </span>
            </div>
        </div>
    )
}
