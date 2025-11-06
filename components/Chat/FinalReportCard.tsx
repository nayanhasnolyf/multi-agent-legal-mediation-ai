import React from 'react';
import { Bookmark, Share2, FileDown, Star } from 'lucide-react';
import { FinalReport } from '../../types';
import { useAppContext } from '../../contexts/AppContext';

interface FinalReportCardProps {
  report: FinalReport;
  sessionId: string;
}

const FinalReportCard: React.FC<FinalReportCardProps> = ({ report, sessionId }) => {
  const { dispatch } = useAppContext();

  const handleBookmark = () => {
    const savedReport = {
      id: sessionId,
      title: 'Mediation Report',
      summary: report.summary,
      topOption: report.recommendedOption,
      timestamp: new Date(),
      tags: ['mediation', 'settlement'],
    };
    dispatch({ type: 'SAVE_REPORT', payload: savedReport });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'NayAI Mediation Report',
        text: report.summary,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleExportPDF = () => {
    // PDF export functionality would be implemented here
    console.log('Exporting to PDF...');
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-blue-50 dark:from-amber-900/20 dark:to-blue-900/20 rounded-lg border border-amber-200 dark:border-amber-700 shadow-lg overflow-hidden">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center font-bold text-white">
            J
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Final Mediation Report</h3>
            <p className="text-amber-700 dark:text-amber-300">Recommended Settlement</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Executive Summary */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Executive Summary</h4>
            <p className="text-gray-700 dark:text-gray-300">{report.summary}</p>
          </div>

          {/* Recommended Option */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-amber-200 dark:border-amber-700">
            <div className="flex items-center space-x-2 mb-3">
              <Star className="text-amber-500" size={20} />
              <h4 className="font-semibold text-gray-900 dark:text-white">Recommended Settlement</h4>
            </div>
            
            <h5 className="font-medium text-lg text-gray-900 dark:text-white mb-2">
              {report.recommendedOption.title}
            </h5>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {report.recommendedOption.description}
            </p>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {report.recommendedOption.legalityScore}%
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Legality</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {report.recommendedOption.fairnessScore}%
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Fairness</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {report.recommendedOption.socialAcceptanceScore}%
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Social</div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t dark:border-gray-600">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900 dark:text-white">Overall Score</span>
                <span className="text-xl font-bold text-amber-600 dark:text-amber-400">
                  {report.recommendedOption.compositeScore}%
                </span>
              </div>
            </div>
          </div>

          {/* All Options Comparison */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">All Settlement Options</h4>
            <div className="space-y-3">
              {report.allOptions.map((option) => (
                <div 
                  key={option.id} 
                  className={`p-3 rounded-lg border ${
                    option.id === report.recommendedOption.id 
                      ? 'border-amber-300 bg-amber-50 dark:border-amber-600 dark:bg-amber-900/30' 
                      : 'border-gray-200 bg-gray-50 dark:border-gray-600 dark:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900 dark:text-white">{option.title}</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{option.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="font-bold text-lg text-gray-900 dark:text-white">
                        {option.compositeScore}%
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Score</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Recommended Next Steps</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
              {report.nextSteps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          {/* Legal Disclaimer */}
          <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Legal Disclaimer</h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">{report.legalDisclaimer}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 mt-6">
          <button
            onClick={handleBookmark}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Bookmark size={16} />
            <span>Bookmark</span>
          </button>
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Share2 size={16} />
            <span>Share</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center space-x-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
          >
            <FileDown size={16} />
            <span>Export PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinalReportCard;