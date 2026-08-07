import React from 'react';

interface TableData {
    rows: {
        _key: string;
        cells: string[];
    }[];
}

interface TableBlockProps {
    title?: string;
    width?: string;
    tableData?: TableData;
    blockSpacing?: string;
}

import { getSpacingClass } from "./spacing";

export default function TableBlock({ title, tableData, width, blockSpacing }: TableBlockProps) {
    if (!tableData?.rows || tableData.rows.length === 0) return null;

    // By convention in @sanity/table, the first row is often used as the header.
    const headers = tableData.rows[0].cells;
    const bodyRows = tableData.rows.slice(1);

    return (
        <section className={`mx-auto w-full px-4 ${width || 'max-w-5xl'} ${getSpacingClass(blockSpacing)}`}>
            {title && <h3 className="text-2xl font-bold mb-6 text-gray-900">{title}</h3>}
            <div className="rounded-lg border border-gray-300 overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600 min-w-[600px] md:min-w-full">
                    {headers && headers.length > 0 && (
                        <thead className="bg-gray-50 text-gray-700 font-semibold uppercase text-xs tracking-wider border-b border-gray-300">
                            <tr className="divide-x divide-gray-300">
                                {headers.map((header, idx) => (
                                    <th 
                                        key={`header-${idx}`} 
                                        scope="col" 
                                        className="px-6 py-4 whitespace-nowrap"
                                        dangerouslySetInnerHTML={{ __html: header || '' }}
                                    />
                                ))}
                            </tr>
                        </thead>
                    )}
                    <tbody className="bg-white divide-y divide-gray-300">
                        {bodyRows.map((row, rIdx) => (
                            <tr key={row._key || `row-${rIdx}`} className="hover:bg-gray-50 transition-colors divide-x divide-gray-300">
                                {row.cells.map((cell, cIdx) => (
                                    <td 
                                        key={`cell-${rIdx}-${cIdx}`} 
                                        className="px-6 py-4 whitespace-normal"
                                        dangerouslySetInnerHTML={{ __html: cell || '' }}
                                    />
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
