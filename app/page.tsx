import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-8 pb-20 sm:p-20">
      {/* 动态背景装饰 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen gap-16">
        <main className="flex flex-col gap-8 row-start-2 items-center text-center">
          {/* Logo 区域 */}
          <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/30">
            <Image
              className="mb-4 filter drop-shadow-lg"
              src="/next.svg"
              alt="Next.js logo"
              width={180}
              height={38}
              priority
            />
            <div className="w-full h-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full"></div>
          </div>

          {/* 欢迎文字 */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
                欢迎来到
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                彩色世界！
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              这是一个充满活力和色彩的 Next.js 应用程序
            </p>
          </div>

          {/* 特性卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="text-xl font-bold text-white mb-2">快速开发</h3>
              <p className="text-white/90">使用 Next.js 15 最新特性，快速构建现代化应用</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-400 to-blue-500 p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl mb-3">🎨</div>
              <h3 className="text-xl font-bold text-white mb-2">美观设计</h3>
              <p className="text-white/90">采用 Tailwind CSS 创造视觉震撼的用户界面</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-400 to-red-500 p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-xl font-bold text-white mb-2">极速性能</h3>
              <p className="text-white/90">优化的构建流程，带来极致的用户体验</p>
            </div>
            
            <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl mb-3">🌟</div>
              <h3 className="text-xl font-bold text-white mb-2">现代化</h3>
              <p className="text-white/90">支持最新的 Web 标准和最佳实践</p>
            </div>
          </div>

          {/* 按钮组 */}
          <div className="flex gap-4 items-center flex-col sm:flex-row">
            <a
              className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/vercel.svg"
                alt="Vercel logomark"
                width={20}
                height={20}
                className="filter invert"
              />
              立即部署
            </a>
            <a
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              查看文档
            </a>
          </div>
        </main>

        {/* 彩色底部链接 */}
        <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
          <a
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
            href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
            学习
          </a>
          <a
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
            href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-red-500 rounded-full"></div>
            示例
          </a>
          <a
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
            href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
            官网 →
          </a>
        </footer>
      </div>
    </div>
  );
}
