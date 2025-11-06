import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronRight, BookOpen, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import { searchArticles, getAllArticles } from '../../services/mockApi';
import { Article } from '../../types';

const ArticleExplorer: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [expandedArticle, setExpandedArticle] = useState<string | null>(null);
  const [showFullText, setShowFullText] = useState<string | null>(null);
  const navigate = useNavigate();
  const { dispatch } = useAppContext();

  useEffect(() => {
    // Load all articles initially
    const articles = getAllArticles();
    setFilteredArticles(articles);
    dispatch({ type: 'LOAD_ARTICLES', payload: articles });
  }, [dispatch]);

  useEffect(() => {
    const performSearch = async () => {
      if (!searchQuery.trim()) {
        const articles = getAllArticles();
        setFilteredArticles(articles);
        return;
      }

      try {
        const results = await searchArticles(searchQuery);
        setFilteredArticles(results);
      } catch (error) {
        console.error('Search failed:', error);
      }
    };

    const debounceTimer = setTimeout(performSearch, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const handleAskAboutArticle = (article: Article) => {
    navigate('/', {
      state: {
        prefilledQuery: `Tell me about Article ${article.number} - ${article.title}. How does this apply to dispute resolution?`
      }
    });
  };

  const constitutionStructure = [
    {
      part: "Part I",
      title: "The Union and its Territory",
      articles: "Articles 1-4"
    },
    {
      part: "Part II", 
      title: "Citizenship",
      articles: "Articles 5-11"
    },
    {
      part: "Part III",
      title: "Fundamental Rights",
      articles: "Articles 12-35",
      highlight: true
    },
    {
      part: "Part IV",
      title: "Directive Principles of State Policy", 
      articles: "Articles 36-51"
    },
    {
      part: "Part IVA",
      title: "Fundamental Duties",
      articles: "Article 51A"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Constitutional Article Explorer
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Explore constitutional articles relevant to dispute resolution and mediation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Search and Constitution Structure */}
        <div className="lg:col-span-1 space-y-6">
          {/* Search */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border dark:border-gray-700 shadow-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by number or keyword..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          {/* Constitution Structure */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/30 border-b dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white">Constitution Structure</h3>
            </div>
            <div className="p-4 space-y-3">
              {constitutionStructure.map((section, index) => (
                <div 
                  key={index}
                  className={`p-3 rounded-lg border transition-colors ${
                    section.highlight 
                      ? 'border-blue-200 bg-blue-50 dark:border-blue-700 dark:bg-blue-900/30'
                      : 'border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="font-medium text-gray-900 dark:text-white text-sm">
                    {section.part}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {section.title}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {section.articles}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Articles List */}
        <div className="lg:col-span-3">
          {filteredArticles.length === 0 && searchQuery && (
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center border dark:border-gray-700">
              <Search className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 dark:text-gray-400">
                No articles found matching "{searchQuery}"
              </p>
            </div>
          )}

          <div className="space-y-4">
            {filteredArticles.map((article) => (
              <div key={article.number} className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 shadow-sm overflow-hidden">
                <div 
                  className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => setExpandedArticle(expandedArticle === article.number ? null : article.number)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <span className="font-bold text-blue-700 dark:text-blue-300">
                          {article.number}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Article {article.number}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {article.title}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                          {article.part}
                        </p>
                      </div>
                    </div>
                    {expandedArticle === article.number ? (
                      <ChevronDown className="text-gray-400" size={20} />
                    ) : (
                      <ChevronRight className="text-gray-400" size={20} />
                    )}
                  </div>
                </div>

                {expandedArticle === article.number && (
                  <div className="px-4 pb-4 border-t dark:border-gray-700">
                    <div className="pt-4 space-y-4">
                      {/* Summary */}
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">Plain Language Summary</h4>
                        <p className="text-gray-700 dark:text-gray-300">{article.summary}</p>
                      </div>

                      {/* Full Text Toggle */}
                      <div>
                        <button
                          onClick={() => setShowFullText(showFullText === article.number ? null : article.number)}
                          className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm"
                        >
                          <BookOpen size={16} />
                          <span>
                            {showFullText === article.number ? 'Hide Full Text' : 'Show Full Text'}
                          </span>
                        </button>
                        
                        {showFullText === article.number && (
                          <div className="mt-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <p className="text-gray-800 dark:text-gray-200 italic">
                              {article.fullText}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Related Q&A */}
                      {article.relatedQA && article.relatedQA.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white mb-3">Related Questions</h4>
                          <div className="space-y-3">
                            {article.relatedQA.map((qa, index) => (
                              <div key={index} className="border-l-2 border-blue-200 dark:border-blue-700 pl-4">
                                <p className="font-medium text-sm text-gray-900 dark:text-white">
                                  Q: {qa.question}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                  A: {qa.answer}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Action Button */}
                      <div className="pt-4 border-t dark:border-gray-600">
                        <button
                          onClick={() => handleAskAboutArticle(article)}
                          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <MessageSquare size={16} />
                          <span>Ask about this article</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleExplorer;