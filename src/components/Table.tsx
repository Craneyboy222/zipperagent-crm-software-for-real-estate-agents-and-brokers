import React from 'react';

interface TableProps {
  columns: string[];
  data: { [key: string]: any }[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white">
      <thead className="bg-gray-800 text-white">
        <tr>
          {columns.map((col) => (
            <th key={col} className="w-auto py-2 px-4 text-left uppercase font-medium text-sm">{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index} className="border-b">
            {columns.map((col) => (
              <td key={col} className="py-2 px-4 text-sm text-gray-700">{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Table;