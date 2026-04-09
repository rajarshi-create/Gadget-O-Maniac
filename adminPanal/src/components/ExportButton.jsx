import React, { useState } from 'react';

const ExportButton = ({ data, filename = 'registrations' }) => {
  const [isExporting, setIsExporting] = useState(false);

  const exportToCSV = () => {
    setIsExporting(true);
    
    try {
      // Create CSV content
      const headers = ['Reference ID', 'Team Leader', 'Email', 'College', 'Event', 'Team Size', 'Status'];
      const csvContent = [
        headers.join(','),
        ...data.map(reg => [
          reg.id,
          reg.leaderName,
          reg.email,
          `"${reg.college}"`, // Wrap in quotes to handle commas
          reg.eventName,
          reg.teamSize,
          reg.status
        ].join(','))
      ].join('\n');

      // Create blob and download
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Show success notification
      showNotification('Export successful!', 'success');
    } catch (error) {
      showNotification('Export failed. Please try again.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const exportToPDF = async () => {
    setIsExporting(true);
    
    try {
      // Simple PDF export using window.print
      const printWindow = window.open('', '_blank');
      const tableHTML = createPrintableTable(data);
      
      printWindow.document.write(`
        <html>
          <head>
            <title>Event Registrations</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { color: #333; }
              table { border-collapse: collapse; width: 100%; }
              th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
              th { background-color: #f5f5f5; font-weight: bold; }
              .status-approved { color: #28a745; }
              .status-pending { color: #ffc107; }
              .status-rejected { color: #dc3545; }
            </style>
          </head>
          <body>
            <h1>Event Registrations Report</h1>
            <p>Generated on: ${new Date().toLocaleString()}</p>
            ${tableHTML}
          </body>
        </html>
      `);
      
      printWindow.document.close();
      printWindow.print();
      printWindow.close();
      
      showNotification('PDF export ready for printing', 'success');
    } catch (error) {
      showNotification('PDF export failed. Please try again.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const createPrintableTable = (data) => {
    const rows = data.map(reg => `
      <tr>
        <td>${reg.id}</td>
        <td>${reg.leaderName}</td>
        <td>${reg.email}</td>
        <td>${reg.college}</td>
        <td>${reg.eventName}</td>
        <td>${reg.teamSize}</td>
        <td class="status-${reg.status.toLowerCase()}">${reg.status}</td>
      </tr>
    `).join('');

    return `
      <table>
        <thead>
          <tr>
            <th>Reference ID</th>
            <th>Team Leader</th>
            <th>Email</th>
            <th>College</th>
            <th>Event</th>
            <th>Team Size</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    `;
  };

  const showNotification = (message, type) => {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white font-medium z-50 ${
      type === 'success' ? 'bg-green-500' : 'bg-red-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 3000);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={exportToCSV}
        disabled={isExporting || data.length === 0}
        className="btn btn-secondary text-sm px-4 py-2"
      >
        {isExporting ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            Exporting...
          </>
        ) : (
          <>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            Export CSV
          </>
        )}
      </button>
      
      <button
        onClick={exportToPDF}
        disabled={isExporting || data.length === 0}
        className="btn btn-secondary text-sm px-4 py-2"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
        </svg>
        Export PDF
      </button>
    </div>
  );
};

export default ExportButton;
