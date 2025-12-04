"use client"
import React, { useState } from 'react';
import { MessageCircle, Smile, Frown, Loader2, Sparkles, TrendingUp, TrendingDown } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function SentimentAnalysis() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    sentiment: string;
  } | null>(null);
  const [error, setError] = useState('');

  const validateInput = (): boolean => {
    const trimmedText = text.trim();
    
    if (!trimmedText) {
      setError('الرجاء إدخال نص للتحليل');
      return false;
    }
    
    if (trimmedText.length < 3) {
      setError('النص قصير جداً. الرجاء إدخال نص أطول');
      return false;
    }

    return true;
  };

  const handleAnalyze = async () => {
    setError('');
    setResult(null);

    if (!validateInput()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`https://sentimentanalysisbackend-production-62ee.up.railway.app/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: text.trim() }),
      });

      if (!response.ok) {
        throw new Error('فشل في الاتصال بالخادم');
      }

      const data = await response.json() as { sentiment: string };
      setResult(data);
    } catch (err) {
      setError('حدث خطأ أثناء تحليل النص. تأكد من تشغيل الخادم.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey && !loading) {
      void handleAnalyze();
    }
  };

  const isPositive = result?.sentiment === 'positive';
  const charCount = text.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full mb-4 shadow-2xl animate-pulse-slow">
            <MessageCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-300">
            محلل المشاعر
          </h1>
          <p className="text-purple-200 text-lg">
            اكتشف المشاعر الكامنة في النصوص باستخدام الذكاء الاصطناعي
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
          {/* Input Section */}
          <div className="space-y-4 mb-6">
            <div className="relative">
              <textarea
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setError('');
                }}
                onKeyPress={handleKeyPress}
                placeholder="اكتب نصك هنا... (مثال: أنا سعيد جداً بهذا المنتج الرائع!)"
                rows={6}
                className="w-full p-4 bg-white/20 border-2 border-purple-300/30 rounded-2xl text-white placeholder-purple-200 focus:outline-none focus:border-purple-400 transition-all resize-none text-right"
                dir="auto"
              />
              <div className="absolute left-4 bottom-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-300" />
                <span className="text-purple-300 text-sm">
                  {charCount} حرف
                </span>
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading || !text.trim()}
              className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-2xl transition-all transform hover:scale-105 active:scale-95 disabled:scale-100 shadow-lg flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  جاري التحليل...
                </>
              ) : (
                <>
                  <MessageCircle className="w-5 h-5" />
                  تحليل المشاعر
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <Alert className="mb-6 bg-red-500/20 border-red-400 animate-shake">
              <Frown className="h-4 w-4 text-red-300" />
              <AlertDescription className="text-red-200 text-right">
                {error}
              </AlertDescription>
            </Alert>
          )}

          {/* Result Section */}
          {result && (
            <div className="animate-slide-up">
              <div className={`p-8 rounded-3xl relative overflow-hidden ${
                isPositive 
                  ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-2 border-green-400/50' 
                  : 'bg-gradient-to-br from-red-500/20 to-pink-500/20 border-2 border-red-400/50'
              }`}>
                {/* Background Animation */}
                <div className={`absolute inset-0 ${
                  isPositive ? 'bg-green-400/5' : 'bg-red-400/5'
                } animate-pulse-slow`} />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-center gap-4 mb-6">
                    {isPositive ? (
                      <div className="animate-bounce-slow">
                        <Smile className="w-20 h-20 text-green-400" />
                      </div>
                    ) : (
                      <div className="animate-bounce-slow">
                        <Frown className="w-20 h-20 text-red-400" />
                      </div>
                    )}
                  </div>

                  <div className="text-center space-y-4">
                    <h3 className={`text-4xl font-bold ${
                      isPositive ? 'text-green-300' : 'text-red-300'
                    }`}>
                      {isPositive ? 'إيجابي 😊' : 'سلبي 😔'}
                    </h3>

                    <p className="text-purple-100 text-lg">
                      {isPositive 
                        ? 'النص يحمل مشاعر إيجابية وسعيدة' 
                        : 'النص يحمل مشاعر سلبية أو حزينة'
                      }
                    </p>

                    {/* Sentiment Indicator */}
                    <div className="flex items-center justify-center gap-3 pt-4">
                      {isPositive ? (
                        <>
                          <TrendingUp className="w-6 h-6 text-green-400" />
                          <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div
                                key={i}
                                className="w-3 h-8 bg-green-400 rounded-full animate-grow"
                                style={{ animationDelay: `${i * 0.1}s` }}
                              />
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <TrendingDown className="w-6 h-6 text-red-400" />
                          <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div
                                key={i}
                                className="w-3 h-8 bg-red-400 rounded-full animate-grow"
                                style={{ animationDelay: `${i * 0.1}s` }}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Text Preview */}
                  <div className="mt-6 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <p className="text-purple-100 text-sm text-center line-clamp-3" dir="auto">
                      &quot;{text}&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        @keyframes grow {
          from {
            transform: scaleY(0);
            opacity: 0;
          }
          to {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.5s ease-out;
        }

        .animate-shake {
          animation: shake 0.5s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-grow {
          animation: grow 0.6s ease-out forwards;
          transform-origin: bottom;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}