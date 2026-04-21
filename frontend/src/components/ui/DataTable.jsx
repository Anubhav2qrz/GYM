import { useState, useCallback } from 'react';
import { Search, ChevronUp, ChevronDown, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import EmptyState from './EmptyState';
import { SkeletonTable } from './Skeleton';
import { Inbox } from 'lucide-react';
const DataTable = ({
  columns = [],
  data = [],
  loading = false,
  searchable = true,
  onSearch,
  searchValue = '',
  totalItems = 0,
  page = 1,
  limit = 10,
  onPageChange,
  onSort,
  sortBy,
  sortOrder,
  onExport,
  emptyTitle = 'No data yet',
  emptyDescription = 'Nothing to show here.',
  emptyAction,
  emptyActionLabel,
  filters,
  actions,
}) => {
  const totalPages = Math.ceil(totalItems / limit);
  const handleSort = (key) => {
    if (!onSort || !key) return;
    onSort(key, sortBy === key && sortOrder === 'asc' ? 'desc' : 'asc');
  };
  const SortIcon = ({ col }) => {
    if (!col.sortable) return null;
    if (sortBy === col.key) {
      return sortOrder === 'asc'
        ? <ChevronUp className="w-3 h-3 text-lime-400" />
        : <ChevronDown className="w-3 h-3 text-lime-400" />;
    }
    return <ChevronUp className="w-3 h-3 text-gray-600" />;
  };
  if (loading) return <SkeletonTable rows={6} cols={columns.length} />;
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-3 items-center flex-1 flex-wrap">
          {searchable && (
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchValue}
                onChange={(e) => onSearch?.(e.target.value)}
                className="input pl-9 py-2 text-sm"
              />
            </div>
          )}
          {filters}
        </div>
        <div className="flex items-center gap-2">
          {actions}
          {onExport && (
            <button onClick={onExport} className="btn-ghost border border-dark-400 text-xs gap-1.5">
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          )}
        </div>
      </div>
      <div className="table-wrapper">
        {data.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title={emptyTitle}
            description={emptyDescription}
            actionLabel={emptyActionLabel}
            onAction={emptyAction}
          />
        ) : (
          <table className="table">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => col.sortable && handleSort(col.key)}
                    className={col.sortable ? 'cursor-pointer hover:text-lime-400 select-none' : ''}
                  >
                    <span className="flex items-center gap-1">
                      {col.label}
                      <SortIcon col={col} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={row._id || i} className="group">
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(row[col.key], row) : (row[col.key] ?? '—')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            Showing {Math.min((page - 1) * limit + 1, totalItems)}–{Math.min(page * limit, totalItems)} of {totalItems}
          </span>
          <div className="flex items-center gap-1">
            <button
              disabled={page <= 1}
              onClick={() => onPageChange?.(page - 1)}
              className="btn-icon disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const p = totalPages <= 5 ? i + 1 : Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
              return (
                <button
                  key={p}
                  onClick={() => onPageChange?.(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                    p === page ? 'bg-lime-400 text-dark-900' : 'btn-icon'
                  }`}
                >
                  {p}
                </button>
              );
            })}
            <button
              disabled={page >= totalPages}
              onClick={() => onPageChange?.(page + 1)}
              className="btn-icon disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default DataTable;
