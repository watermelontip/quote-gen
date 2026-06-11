import { useState, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { themes } from './lib/themes';
import type { QuoteTheme } from './lib/themes';

function App() {
  const [quote, setQuote] = useState('Stay hungry, stay foolish.');
  const [author, setAuthor] = useState('Steve Jobs');
  const [currentTheme, setCurrentTheme] = useState<QuoteTheme>(themes[0]);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = useCallback(async () => {
    if (!cardRef.current) return;
    try {
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(cardRef.current, { scale: 2, useCORS: true });
      const link = document.createElement('a');
      link.download = `quote-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Download failed:', err);
    }
  }, []);

  const handleCopyText = useCallback(async () => {
    const text = author ? '"' + quote + '" — ' + author : '"' + quote + '"';
    try { await navigator.clipboard.writeText(text); } catch {}
  }, [quote, author]);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">引言图片生成器</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">输入文字，选择主题，生成精美的引言卡片</p>
        </div>

        {/* Editor */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-dark-500 dark:text-dark-400 mb-1 block">引言内容</label>
              <textarea value={quote} onChange={(e) => setQuote(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none resize-none text-sm text-dark-800 dark:text-dark-200 transition-all"
                rows={3} />
            </div>
            <div>
              <label className="text-xs text-dark-500 dark:text-dark-400 mb-1 block">作者（可选）</label>
              <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none text-sm text-dark-800 dark:text-dark-200 transition-all"
                placeholder="输入作者名..." />
            </div>
          </div>

          {/* Theme selector */}
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-dark-400 self-center">主题:</span>
            {themes.map(t => (
              <button key={t.id} onClick={() => setCurrentTheme(t)}
                className={`w-8 h-8 rounded-full border-2 transition-all ${currentTheme.id === t.id ? 'border-primary-500 scale-110' : 'border-dark-200 dark:border-dark-700'}`}
                style={{ background: t.bg }}
                title={t.name} />
            ))}
          </div>
        </div>

        {/* Preview card */}
        <div className="flex justify-center mb-6">
          <div ref={cardRef}
            className="w-full max-w-lg aspect-[4/3] rounded-2xl p-8 sm:p-12 flex flex-col justify-center items-center text-center shadow-2xl"
            style={{
              background: currentTheme.bg,
              color: currentTheme.text,
              fontFamily: currentTheme.fontFamily,
            }}>
            <div className="text-6xl mb-6 opacity-30" style={{ color: currentTheme.accent }}>"</div>
            <p className="text-xl sm:text-2xl leading-relaxed mb-6 italic">
              {quote || '在此输入引言...'}
            </p>
            {author && (
              <p className="text-sm opacity-70" style={{ color: currentTheme.accent }}>
                — {author}
              </p>
            )}
            <div className="text-6xl mt-6 opacity-30 rotate-180" style={{ color: currentTheme.accent }}>"</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-center gap-4 mb-8">
          <button onClick={handleDownload}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium hover:shadow-lg transition-all">
            下载图片
          </button>
          <button onClick={handleCopyText}
            className="px-6 py-3 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 font-medium hover:bg-dark-200 dark:hover:bg-dark-700 transition-all">
            复制文字
          </button>
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            QuoteGen — 引言图片生成器 · 数据在浏览器本地处理 ·{' '}
            <a href="https://github.com/watermelontip/quote-gen" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;