import React, { useState } from 'react';
import { Loader2, BrainCircuit } from 'lucide-react';

// Hooks
import { useAuth, useVocabulary, useTTS } from '../hooks';

// Components
import {
  Header,
  TextInput,
  WordCard,
  TranslationView,
  StudyReport,
  Quiz,
  VocabCard,
  ViewTabs,
  ExtractEmptyState,
  VocabEmptyState,
} from '../components';

// API utilities
import {
  extractVocabulary,
  generateQuiz,
  generateWordImage as generateImage,
} from '../utils/geminiApi';

const PolyglotApp = () => {
  // Auth & Data
  const { user } = useAuth();
  const { savedVocab, saveWord, deleteWord, isWordSaved } = useVocabulary(user);
  const { playingId, playPronunciation } = useTTS();

  // UI State
  const [activeTab, setActiveTab] = useState('extract');
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState('English');
  const [viewMode, setViewMode] = useState('words');

  // Extraction State
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedWords, setExtractedWords] = useState([]);
  const [sentenceTranslations, setSentenceTranslations] = useState([]);
  const [studyReport, setStudyReport] = useState(null);
  const [error, setError] = useState(null);

  // Quiz State
  const [quiz, setQuiz] = useState(null);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Image Generation State
  const [generatingImageId, setGeneratingImageId] = useState(null);
  const [wordImages, setWordImages] = useState({});

  // Extract and Translate
  const handleExtract = async () => {
    if (!inputText.trim()) return;

    setIsExtracting(true);
    setError(null);
    setStudyReport(null);

    try {
      const result = await extractVocabulary(inputText, language);
      setExtractedWords(result.words || []);
      setSentenceTranslations(result.translation || []);
      setStudyReport(result.report || null);
      setViewMode('words');
    } catch (err) {
      setError('학습 분석 중 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setIsExtracting(false);
    }
  };

  // Generate Quiz
  const handleGenerateQuiz = async () => {
    if (savedVocab.length < 3) return;

    setIsGeneratingQuiz(true);
    setQuiz(null);
    setQuizFinished(false);
    setCurrentQuizIndex(0);
    setQuizScore(0);

    try {
      const result = await generateQuiz(savedVocab, language);
      setQuiz(result.questions);
    } catch (err) {
      console.error('Quiz Error:', err);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  // Quiz Answer Handler
  const handleQuizAnswer = (idx) => {
    if (idx === quiz[currentQuizIndex].correctIndex) {
      setQuizScore((prev) => prev + 1);
    }

    if (currentQuizIndex + 1 < quiz.length) {
      setCurrentQuizIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  // Generate Word Image
  const handleGenerateImage = async (word, meaning, id) => {
    if (wordImages[id]) return;

    setGeneratingImageId(id);

    try {
      const imageUrl = await generateImage(word, meaning, language);
      setWordImages((prev) => ({ ...prev, [id]: imageUrl }));
    } catch (err) {
      console.error('Image Gen Error:', err);
    } finally {
      setGeneratingImageId(null);
    }
  };

  // Save Word Handler
  const handleSaveWord = async (wordObj) => {
    await saveWord(wordObj, language);
  };

  // Play Pronunciation with language context
  const handlePlay = (text, id) => {
    playPronunciation(text, id, language);
  };

  // Play Pronunciation for saved vocab (uses item's language)
  const handleVocabPlay = (text, id, itemLanguage) => {
    playPronunciation(text, id, itemLanguage);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-10">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedVocabCount={savedVocab.length}
      />

      <main className="max-w-7xl mx-auto p-6">
        {activeTab === 'extract' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Panel */}
            <div className="lg:col-span-4 space-y-6">
              <TextInput
                inputText={inputText}
                setInputText={setInputText}
                language={language}
                setLanguage={setLanguage}
                isExtracting={isExtracting}
                onExtract={handleExtract}
              />
            </div>

            {/* Results Panel */}
            <div className="lg:col-span-8 space-y-4">
              {/* View Tabs */}
              {(extractedWords.length > 0 || sentenceTranslations.length > 0) && (
                <ViewTabs
                  viewMode={viewMode}
                  setViewMode={setViewMode}
                  wordsCount={extractedWords.length}
                />
              )}

              {/* Error */}
              {error && (
                <div className="bg-red-50 text-red-600 p-5 rounded-2xl border border-red-100 font-medium">
                  {error}
                </div>
              )}

              {/* Empty State */}
              {extractedWords.length === 0 && !isExtracting && (
                <ExtractEmptyState />
              )}

              {/* Loading State */}
              {isExtracting && (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="bg-white p-8 rounded-3xl animate-pulse h-32"
                    />
                  ))}
                </div>
              )}

              {/* Words View */}
              {!isExtracting && viewMode === 'words' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {extractedWords.map((wordObj, idx) => (
                    <WordCard
                      key={idx}
                      wordObj={wordObj}
                      index={idx}
                      isSaved={isWordSaved(wordObj.word, language)}
                      playingId={playingId}
                      onPlay={handlePlay}
                      onSave={handleSaveWord}
                    />
                  ))}
                </div>
              )}

              {/* Translation View */}
              {!isExtracting && viewMode === 'translation' && (
                <TranslationView
                  translations={sentenceTranslations}
                  playingId={playingId}
                  onPlay={handlePlay}
                />
              )}

              {/* Report View */}
              {!isExtracting && viewMode === 'report' && (
                <StudyReport report={studyReport} />
              )}
            </div>
          </div>
        ) : (
          /* Vocabulary Tab */
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-800">
                  마이 보카 라이브러리
                </h2>
                <p className="text-slate-500 text-sm">
                  AI가 선별하고 저장한 자신만의 지식의 창고
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleGenerateQuiz}
                  disabled={isGeneratingQuiz || savedVocab.length < 3}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-100 transition-all active:scale-95"
                >
                  {isGeneratingQuiz ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    <BrainCircuit size={18} />
                  )}
                  AI 맞춤형 퀴즈 시작
                </button>
              </div>
            </div>

            {/* Quiz Overlay */}
            {quiz && (
              <Quiz
                quiz={quiz}
                currentIndex={currentQuizIndex}
                score={quizScore}
                finished={quizFinished}
                onAnswer={handleQuizAnswer}
                onClose={() => setQuiz(null)}
              />
            )}

            {/* Vocabulary Grid */}
            {savedVocab.length === 0 ? (
              <VocabEmptyState onNavigate={() => setActiveTab('extract')} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedVocab.map((item) => (
                  <VocabCard
                    key={item.id}
                    item={item}
                    playingId={playingId}
                    onPlay={handleVocabPlay}
                    onDelete={deleteWord}
                    wordImage={wordImages[item.id]}
                    generatingImageId={generatingImageId}
                    onGenerateImage={handleGenerateImage}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default PolyglotApp;
