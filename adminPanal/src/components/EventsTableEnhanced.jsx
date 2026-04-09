import React, { useState, useMemo } from 'react';
import BulkActions from './BulkActions';
import ExportButton from './ExportButton';

// SortIcon component moved outside to avoid recreation on render
const SortIcon = ({ column, sortConfig }) => {
  const isSorted = sortConfig.key === column;
  const isAsc = sortConfig.direction === 'asc';
  
  if (!isSorted) {
    return (
      <svg className="w-4 h-4 ml-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4 8V4m0 0L7 8m13 8v12m0 0l4-4m-4 4v-12m0 0l-4 4"></path>
      </svg>
    );
  }
  
  return (
    <svg className={`w-4 h-4 ml-2 flex-shrink-0 transform transition-transform ${isAsc ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4 8V4m0 0L7 8m13 8v12m0 0l4-4m-4 4v-12m0 0l-4 4"></path>
    </svg>
  );
};

const EventsTableEnhanced = ({ data, onRowClick }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  const getStatusBadge = (status) => {
    const statusStyles = {
      'Pending': 'status-indicator status-pending',
      'Approved': 'status-indicator status-approved',
      'Rejected': 'status-indicator status-rejected',
    };
    
    return (
      <span className={statusStyles[status] || 'status-indicator status-pending'}>
        <span className={`w-2 h-2 rounded-full ${
          status === 'Pending' ? 'bg-yellow-500' :
          status === 'Approved' ? 'bg-green-500' :
          status === 'Rejected' ? 'bg-red-500' : 'bg-gray-500'
        }`}></span>
        {status}
      </span>
    );
  };

  // Sorting logic
  const sortedData = useMemo(() => {
    let sortableData = [...data];
    
    if (sortConfig.key) {
      sortableData.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    
    return sortableData;
  }, [data, sortConfig]);

  // Pagination logic
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return sortedData.slice(startIndex, endIndex);
  }, [sortedData, currentPage, pageSize]);

  const totalPages = Math.ceil(sortedData.length / pageSize);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(paginatedData.map(reg => reg.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id, checked) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id]);
    } else {
      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
    }
  };

  const handleBulkApprove = (ids) => {
    ids.forEach(id => {
      window.showNotification(`Registration ${id} approved`, 'success');
    });
    setSelectedIds([]);
  };

  const handleBulkReject = (ids) => {
    ids.forEach(id => {
      window.showNotification(`Registration ${id} rejected`, 'warning');
    });
    setSelectedIds([]);
  };



  return (
    <div className="space-y-4">
      {/* Bulk Actions */}
      <BulkActions
        selectedIds={selectedIds}
        onApprove={handleBulkApprove}
        onReject={handleBulkReject}
        onClearSelection={() => setSelectedIds([])}
      />

      {/* Export Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-gray-400 text-sm">
          Showing {paginatedData.length} of {sortedData.length} registrations
        </div>
        <ExportButton data={sortedData} />
      </div>

      {/* Table */}
      <div className="table-container bg-card rounded-xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto w-full pb-2">
          <table className="table w-full min-w-[800px] whitespace-nowrap">
            <thead>
              <tr>
                <th className="w-12">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === paginatedData.length && paginatedData.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-blue-500 focus:ring-2"
                  />
                </th>
                <th 
                  className="cursor-pointer hover:bg-white/5"
                  onClick={() => handleSort('id')}
                >
                  <div className="flex items-center">
                    Reference ID
                    <SortIcon column="id" sortConfig={sortConfig} />
                  </div>
                </th>
                <th 
                  className="cursor-pointer hover:bg-white/5"
                  onClick={() => handleSort('leaderName')}
                >
                  <div className="flex items-center">
                    Team Leader
                    <SortIcon column="leaderName" sortConfig={sortConfig} />
                  </div>
                </th>
                <th 
                  className="cursor-pointer hover:bg-white/5"
                  onClick={() => handleSort('college')}
                >
                  <div className="flex items-center">
                    College
                    <SortIcon column="college" sortConfig={sortConfig} />
                  </div>
                </th>
                <th 
                  className="cursor-pointer hover:bg-white/5"
                  onClick={() => handleSort('eventName')}
                >
                  <div className="flex items-center">
                    Event
                    <SortIcon column="eventName" sortConfig={sortConfig} />
                  </div>
                </th>
                <th 
                  className="cursor-pointer hover:bg-white/5"
                  onClick={() => handleSort('teamSize')}
                >
                  <div className="flex items-center">
                    Team Size
                    <SortIcon column="teamSize" sortConfig={sortConfig} />
                  </div>
                </th>
                <th 
                  className="cursor-pointer hover:bg-white/5"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center">
                    Status
                    <SortIcon column="status" sortConfig={sortConfig} />
                  </div>
                </th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((registration) => (
                  <tr 
                    key={registration.id} 
                    onClick={() => onRowClick(registration)}
                    className={`hover-lift cursor-pointer ${selectedIds.includes(registration.id) ? 'bg-blue-500/10' : ''}`}
                  >
                    <td className="w-12">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(registration.id)}
                        onChange={(e) => {
                          e.stopPropagation();
                          handleSelectRow(registration.id, e.target.checked);
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="rounded border-gray-600 bg-gray-800 text-blue-500 focus:ring-blue-500 focus:ring-2"
                      />
                    </td>
                    <td className="font-medium text-blue-400">{registration.id}</td>
                    <td>
                      <div>
                        <div className="font-medium">{registration.leaderName}</div>
                        <div className="text-xs text-gray-400">{registration.email}</div>
                      </div>
                    </td>
                    <td>
                      <div className="max-w-64 truncate" title={registration.college}>
                        {registration.college}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-success">{registration.eventName}</span>
                    </td>
                    <td>
                      <span className="text-sm">{registration.teamSize} members</span>
                    </td>
                    <td>
                      {getStatusBadge(registration.status)}
                    </td>
                    <td className="text-right">
                      <button 
                        className="btn btn-primary text-xs px-3 py-1.5"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRowClick(registration);
                        }}
                      >
                        View Details
                        <svg className="w-3 h-3 ml-1.5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-8">
                    <div className="flex flex-col items-center">
                      <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                      </svg>
                      <p className="text-gray-400">No registrations found</p>
                      <p className="text-gray-500 text-sm mt-1">Try adjusting your search or filter criteria</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-gray-400 text-sm">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="btn btn-secondary text-sm px-3 py-1.5"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7 7"></path>
              </svg>
              Previous
            </button>
            
            <div className="flex space-x-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 text-sm rounded ${
                    currentPage === page 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="btn btn-secondary text-sm px-3 py-1.5"
            >
              Next
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsTableEnhanced;
