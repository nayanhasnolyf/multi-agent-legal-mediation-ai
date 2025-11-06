import React, { useState } from 'react';
import { format } from 'date-fns';
import { FileDown, Share2, Trash2, Edit3, Tag, Star } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

const SavedReports: React.FC = () => {
  const { state } = useAppContext();
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  const handleExportPDF = (reportId: string) => {
    // PDF export functionality would be implemented here
    console.log('Exporting report to PDF:', reportId);
  };

  const handleShare = (report: any) => {
    if (navigator.share) {
      navigator.share({
        title: `NayAI Report: ${report.title}`,
        text: report.summary,
        url: window.location.href,
      });
    } else {
      const shareText = `NayAI Mediation Report\n\n${report.summary}\n\nGenerated on ${format(report.timestamp, 'PPP')}`;
      navigator.clipboard.writeText(shareText);
      // Could show a toast notification here
    }
  };

  const handleDelete = (reportId: string) => {
    if (confirm('Are you sure you want to delete this saved report?')) {
      // Delete functionality would be implemented here
      console.log('Deleting report:', reportId);
    }
  };

  const handleEditNotes = (reportId: string, currentNotes?: string) => {
    setEditingNotes(reportId);
    setNoteText(currentNotes || '');
  };

  const handleSaveNotes = (reportId: string) => {
    // Save notes functionality would be implemented here
    console.log('Saving notes for report:', reportId, noteText);
    setEditingNotes(null);
    setNoteText('');
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  if (state.savedReports.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileDown className="text-gray-400" size={32} />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No Saved Reports
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Your mediation reports will appear here once you bookmark them from the chat interface.
            </p>
            <button
              onClick={() => window.history.back()}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start a Mediation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Saved Reports
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          View, manage, and export your saved mediation reports
        </p>
      </div>

      <div className="grid gap-6">
        {state.savedReports.map((report) => (
          <div key={report.id} className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {report.title}
                    </h3>
                    <Star className="text-amber-500" size={20} />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Saved on {format(report.timestamp, 'PPP')} at {format(report.timestamp, 'pp')}
                  </p>
                </div>
                
                {/* Action buttons */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleExportPDF(report.id)}
                    className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                    title="Export to PDF"
                  >
                    <FileDown size={18} />
                  </button>
                  <button
                    onClick={() => handleShare(report)}
                    className="p-2 text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 transition-colors"
                    title="Share report"
                  >
                    <Share2 size={18} />
                  </button>
                  <button
                    onClick={() => handleEditNotes(report.id, report.notes)}
                    className="p-2 text-gray-500 hover:text-yellow-600 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors"
                    title="Edit notes"
                  >
                    <Edit3 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(report.id)}
                    className="p-2 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
                    title="Delete report"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Summary */}
              <div className="mb-4">
                <p className="text-gray-700 dark:text-gray-300">
                  {report.summary}
                </p>
              </div>

              {/* Top Settlement Option */}
              <div className="bg-gradient-to-r from-amber-50 to-blue-50 dark:from-amber-900/20 dark:to-blue-900/20 rounded-lg p-4 mb-4 border border-amber-200 dark:border-amber-700">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Recommended Settlement
                </h4>
                <h5 className="font-medium text-lg text-gray-900 dark:text-white mb-2">
                  {report.topOption.title}
                </h5>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  {report.topOption.description}
                </p>
                
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div>
                    <div className={`text-lg font-bold ${getScoreColor(report.topOption.legalityScore)}`}>
                      {report.topOption.legalityScore}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Legality</div>
                  </div>
                  <div>
                    <div className={`text-lg font-bold ${getScoreColor(report.topOption.fairnessScore)}`}>
                      {report.topOption.fairnessScore}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Fairness</div>
                  </div>
                  <div>
                    <div className={`text-lg font-bold ${getScoreColor(report.topOption.socialAcceptanceScore)}`}>
                      {report.topOption.socialAcceptanceScore}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Social</div>
                  </div>
                  <div>
                    <div className={`text-lg font-bold ${getScoreColor(report.topOption.compositeScore)}`}>
                      {report.topOption.compositeScore}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Overall</div>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex items-center space-x-2 mb-4">
                <Tag className="text-gray-400" size={16} />
                <div className="flex flex-wrap gap-2">
                  {report.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Notes Section */}
              {editingNotes === report.id ? (
                <div className="border-t dark:border-gray-700 pt-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Personal Notes
                  </label>
                  <textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add your personal notes about this mediation..."
                    className="w-full h-24 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                  />
                  <div className="flex justify-end space-x-2 mt-2">
                    <button
                      onClick={() => setEditingNotes(null)}
                      className="px-3 py-1 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveNotes(report.id)}
                      className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                    >
                      Save Notes
                    </button>
                  </div>
                </div>
              ) : report.notes ? (
                <div className="border-t dark:border-gray-700 pt-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Personal Notes:</p>
                  <p className="text-gray-700 dark:text-gray-300">{report.notes}</p>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedReports;