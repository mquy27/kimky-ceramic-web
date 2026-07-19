import React from 'react';

interface TableData {
    rows: {
        _key: string;
        cells: string[];
    }[];
}

interface TableBlockProps {
    title?: string;
    tableData?: TableData;
}

export default function TableBlock({ title, tableData }: TableBlockProps) {
    if (!tableData?.rows || tableData.rows.length === 0) return null;

    // By convention in @sanity/table, the first row is often used as the header.
    const headers = tableData.rows[0].cells;
    const bodyRows = tableData.rows.slice(1);

    return (
        <section className="my-10 w-full overflow-x-auto">
            {title && <h3 className="text-2xl font-bold mb-6 text-gray-900 border-l-4 border-secondary pl-4">{title}</h3>}
            <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
                <table className="w-full text-left text-sm text-gray-600">
                    {headers && headers.length > 0 && (
                        <thead className="bg-gray-50 text-gray-700 font-semibold uppercase text-xs tracking-wider">
                            <tr>
                                {headers.map((header, idx) => (
                                    <th key={`header-${idx}`} scope="col" className="px-6 py-4 border-b border-gray-200 whitespace-nowrap">
                                        {header || ''}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                    )}
                    <tbody className="divide-y divide-gray-200 bg-white">
                        {bodyRows.map((row, rIdx) => (
                            <tr key={row._key || `row-${rIdx}`} className="hover:bg-gray-50 transition-colors">
                                {row.cells.map((cell, cIdx) => (
                                    <td key={`cell-${rIdx}-${cIdx}`} className="px-6 py-4 whitespace-normal">
                                        {cell || ''}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
