
import React, { useState, useEffect } from 'react';
import Section from './Section';
import { BrainIcon, BarChartIcon, MailIcon, GithubIcon } from './Icons';

// --- Tool 1: Quiz Bowl ---
interface Question {
  course: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

const quizQuestions: Question[] = [
  {
    course: "Business Applications Develop",
    question: "Which software development methodology emphasizes iterative delivery and customer collaboration?",
    options: ["Waterfall", "Agile", "V-Model", "Big Bang"],
    correctAnswer: 1
  },
  {
    course: "Business Communications I",
    question: "In the 'AIDA' model for persuasive messages, what does the 'I' stand for?",
    options: ["Information", "Interest", "Intelligence", "Immediate"],
    correctAnswer: 1
  },
  {
    course: "Business Database Mgmt",
    question: "Which SQL clause is used to filter records?",
    options: ["ORDER BY", "GROUP BY", "WHERE", "SELECT"],
    correctAnswer: 2
  },
  {
    course: "Business Statistics I",
    question: "Which measure of central tendency is most affected by extreme outliers?",
    options: ["Median", "Mode", "Mean", "Range"],
    correctAnswer: 2
  },
  {
    course: "Business Data Communications",
    question: "What is the basic unit of data at the Physical layer of the OSI model?",
    options: ["Packet", "Frame", "Bit", "Segment"],
    correctAnswer: 2
  }
];

const QuizBowl: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleAnswerOptionClick = (index: number) => {
    setSelectedOption(index);
    const correct = index === quizQuestions[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    if (correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setShowScore(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-2xl mx-auto border border-gray-700">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <BrainIcon className="w-6 h-6 text-sky-400" />
        Course Knowledge Quiz
      </h3>
      {showScore ? (
        <div className="text-center py-8">
          <p className="text-2xl font-bold text-white mb-4">You scored {score} out of {quizQuestions.length}</p>
          <button onClick={resetQuiz} className="bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-6 rounded transition-colors">
            Play Again
          </button>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sky-400 text-xs font-bold tracking-wider uppercase">{quizQuestions[currentQuestion].course}</span>
                <span className="text-gray-400 text-sm">Question {currentQuestion + 1}/{quizQuestions.length}</span>
            </div>
            <h4 className="text-lg text-white font-medium mt-2">{quizQuestions[currentQuestion].question}</h4>
          </div>
          <div className="space-y-3">
            {quizQuestions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerOptionClick(index)}
                disabled={selectedOption !== null}
                className={`w-full text-left p-3 rounded border transition-all duration-200 ${
                  selectedOption === null
                    ? 'bg-gray-700 border-gray-600 hover:bg-gray-600 text-gray-300'
                    : index === quizQuestions[currentQuestion].correctAnswer
                    ? 'bg-green-900/50 border-green-500 text-white'
                    : selectedOption === index
                    ? 'bg-red-900/50 border-red-500 text-white'
                    : 'bg-gray-700 border-gray-600 text-gray-500'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          {selectedOption !== null && (
            <div className="mt-6 flex justify-end">
              <button onClick={handleNextQuestion} className="bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-6 rounded transition-colors">
                {currentQuestion === quizQuestions.length - 1 ? 'Finish' : 'Next Question'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

// --- Tool 2: Strategic Business Statistics Analyzer ---
const StatsAnalyzer: React.FC = () => {
  const [dataInput, setDataInput] = useState<string>("4500, 5200, 4800, 6100, 5900, 7200, 6800");
  const [stats, setStats] = useState<{mean: string, median: string, stdDev: string, max: number, min: number, count: number} | null>(null);
  const [dataset, setDataset] = useState<number[]>([]);

  useEffect(() => {
    analyzeData();
  }, []); 

  const analyzeData = () => {
    const numbers = dataInput.split(',')
      .map(str => parseFloat(str.trim()))
      .filter(n => !isNaN(n));

    if (numbers.length === 0) {
      setDataset([]);
      setStats(null);
      return;
    }

    setDataset(numbers);

    // Mean
    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / numbers.length;

    // Median
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 !== 0 
      ? sorted[mid] 
      : (sorted[mid - 1] + sorted[mid]) / 2;

    // Std Dev (Sample) - using (n-1) which is standard for business stats
    let stdDev = 0;
    if (numbers.length > 1) {
      const squareDiffs = numbers.map(value => Math.pow(value - mean, 2));
      const avgSquareDiff = squareDiffs.reduce((a, b) => a + b, 0) / (numbers.length - 1);
      stdDev = Math.sqrt(avgSquareDiff);
    }

    setStats({
      mean: mean.toLocaleString(undefined, {maximumFractionDigits: 2}),
      median: median.toLocaleString(undefined, {maximumFractionDigits: 2}),
      stdDev: stdDev.toLocaleString(undefined, {maximumFractionDigits: 2}),
      max: Math.max(...numbers),
      min: Math.min(...numbers),
      count: numbers.length
    });
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-3xl mx-auto border border-gray-700">
      <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
        <BarChartIcon className="w-6 h-6 text-sky-400" />
        Strategic Data Analyzer
      </h3>
      <p className="text-gray-400 text-sm mb-6">Course: Business Statistics I</p>

      <div className="mb-6">
        <label className="block text-gray-300 text-sm font-bold mb-2">
          Input Dataset (Comma Separated Values)
        </label>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={dataInput} 
            onChange={(e) => setDataInput(e.target.value)}
            className="flex-grow bg-gray-700 border border-gray-600 rounded py-2 px-3 text-white focus:outline-none focus:border-sky-500"
            placeholder="e.g. 10, 20, 30..."
          />
          <button 
            onClick={analyzeData}
            className="bg-sky-600 hover:bg-sky-500 text-white font-bold py-2 px-6 rounded transition-colors"
          >
            Analyze
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">Try entering monthly sales figures or performance metrics.</p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-700/50 p-4 rounded border border-gray-600">
              <p className="text-gray-400 text-xs uppercase">Mean (Average)</p>
              <p className="text-2xl font-bold text-white">{stats.mean}</p>
            </div>
            <div className="bg-gray-700/50 p-4 rounded border border-gray-600">
              <p className="text-gray-400 text-xs uppercase">Median</p>
              <p className="text-2xl font-bold text-white">{stats.median}</p>
            </div>
            <div className="bg-gray-700/50 p-4 rounded border border-gray-600">
              <p className="text-gray-400 text-xs uppercase">Sample Std. Dev</p>
              <p className="text-2xl font-bold text-sky-400">{stats.stdDev}</p>
            </div>
             <div className="bg-gray-700/50 p-4 rounded border border-gray-600">
              <p className="text-gray-400 text-xs uppercase">Sample Size</p>
              <p className="text-2xl font-bold text-white">{stats.count}</p>
            </div>
          </div>

          {/* Visualization */}
          <div className="bg-gray-900 rounded border border-gray-700 p-4 flex items-end justify-between gap-2 h-48">
            {dataset.map((val, idx) => (
              <div key={idx} className="w-full bg-sky-600/20 rounded-t relative group h-full flex items-end">
                 <div 
                    className="w-full bg-sky-500 rounded-t transition-all duration-500 hover:bg-sky-400"
                    style={{ height: `${(val / stats.max) * 100}%` }}
                 ></div>
                 {/* Tooltip */}
                 <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {val}
                 </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// --- Tool 3: AI Newsletter Generator ---
const NewsletterGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Professional');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{subject: string, content: string} | null>(null);

  useEffect(() => {
    let interval: number;
    if (isGenerating) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;

    setIsGenerating(true);
    setResult(null);

    // Simulate AI delay and generation
    setTimeout(() => {
      setIsGenerating(false);
      const generatedSubject = `${topic} Weekly Digest - ${new Date().toLocaleDateString()}`;
      const generatedContent = `Dear Subscriber,\n\nHere are the top stories regarding ${topic} this week:\n\n1. Market Shift: Analysts are seeing a major trend in ${topic} that could redefine the industry.\n2. Innovation Alert: New tools have been released to improve efficiency.\n3. Community Spotlight: See how experts are applying these new strategies.\n\nSummary:\nThe outlook for ${topic} remains strong. We recommend monitoring the upcoming quarterly reports for more details.\n\nBest Regards,\nThe Automated Editor`;
      
      setResult({ subject: generatedSubject, content: generatedContent });
    }, 2500);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-4xl mx-auto border border-gray-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MailIcon className="w-6 h-6 text-sky-400" />
                AI Newsletter Automator
            </h3>
            <p className="text-gray-400 text-sm mt-1">Course: Business Applications Development</p>
        </div>
        <a 
            href="https://github.com/davidswamsidi/ai_newsletter_project.git" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded transition-colors"
        >
            <GithubIcon className="w-4 h-4" />
            View Source Code
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-4">
            <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1">Newsletter Topic</label>
                    <input 
                        type="text" 
                        value={topic} 
                        onChange={(e) => setTopic(e.target.value)} 
                        placeholder="e.g. Artificial Intelligence, Stock Market, Tech Trends"
                        className="w-full bg-gray-700 border border-gray-600 rounded py-2 px-3 text-white focus:outline-none focus:border-sky-500"
                    />
                </div>
                
                <div>
                    <label className="block text-gray-300 text-sm font-medium mb-1">Tone</label>
                    <select 
                        value={tone} 
                        onChange={(e) => setTone(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded py-2 px-3 text-white focus:outline-none focus:border-sky-500"
                    >
                        <option>Professional</option>
                        <option>Casual</option>
                        <option>Enthusiastic</option>
                        <option>Concise</option>
                    </select>
                </div>

                <button 
                    type="submit" 
                    disabled={!topic || isGenerating}
                    className={`w-full py-2 px-4 rounded font-bold text-white transition-colors ${
                        !topic || isGenerating 
                        ? 'bg-gray-600 cursor-not-allowed' 
                        : 'bg-sky-600 hover:bg-sky-500'
                    }`}
                >
                    {isGenerating ? 'Running Automation...' : 'Generate Newsletter'}
                </button>
            </form>

            {/* Simulating Backend Process */}
            {isGenerating && (
                <div className="bg-gray-900 p-4 rounded border border-gray-700 space-y-2">
                    <p className="text-xs text-sky-400 font-mono flex justify-between">
                        <span>Status: Processing...</span>
                        <span>{progress}%</span>
                    </p>
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                        <div className="bg-sky-500 h-1.5 rounded-full transition-all duration-200" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="space-y-1 pt-2">
                        <p className={`text-xs font-mono ${progress > 10 ? 'text-green-400' : 'text-gray-600'}`}>[✓] Connecting to News API...</p>
                        <p className={`text-xs font-mono ${progress > 40 ? 'text-green-400' : 'text-gray-600'}`}>[✓] Aggregating top articles for "{topic}"...</p>
                        <p className={`text-xs font-mono ${progress > 70 ? 'text-green-400' : 'text-gray-600'}`}>[✓] Generating summary with LLM...</p>
                        <p className={`text-xs font-mono ${progress > 90 ? 'text-green-400' : 'text-gray-600'}`}>[✓] Formatting email template...</p>
                    </div>
                </div>
            )}
        </div>

        {/* Output Section */}
        <div className="bg-white rounded-lg p-1 overflow-hidden min-h-[300px] flex flex-col">
            <div className="bg-gray-100 p-2 border-b border-gray-200 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <span className="text-xs text-gray-500 ml-2">Email Preview</span>
            </div>
            <div className="flex-grow p-4 bg-white text-gray-800">
                {result ? (
                    <div className="animate-fade-in-up">
                        <h4 className="font-bold text-lg mb-1 border-b pb-2">{result.subject}</h4>
                        <p className="text-xs text-gray-500 mb-4">To: subscribers@example.com</p>
                        <div className="whitespace-pre-line text-sm leading-relaxed font-serif">
                            {result.content}
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-2">
                        <MailIcon className="w-12 h-12 opacity-20" />
                        <p className="text-sm">Enter a topic to generate a preview</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Tools Component ---
const Tools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'quiz' | 'stats' | 'newsletter'>('quiz');

  return (
    <Section id="tools" title="DS 3850 Tools">
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-gray-800 rounded-lg p-1 border border-gray-700 flex-wrap justify-center gap-2 md:gap-0">
          <button 
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'quiz' ? 'bg-sky-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Course Quiz
          </button>
          <button 
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'stats' ? 'bg-sky-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Stats Analyzer
          </button>
          <button 
            onClick={() => setActiveTab('newsletter')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'newsletter' ? 'bg-sky-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            AI Newsletter
          </button>
        </div>
      </div>
      
      <div className="animate-fade-in-up">
        {activeTab === 'quiz' && <QuizBowl />}
        {activeTab === 'stats' && <StatsAnalyzer />}
        {activeTab === 'newsletter' && <NewsletterGenerator />}
      </div>
    </Section>
  );
};

export default Tools;
