import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <div className="h-full">
      {/* Demo page content */}
      <div className="min-h-full flex flex-col items-center justify-center p-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-zinc-500 bg-zinc-100 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            AI 客服已就绪
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4">
            智能客服助手
          </h1>
          <p className="text-lg text-zinc-500 mb-8 max-w-md mx-auto leading-relaxed">
            基于 DeepSeek 大模型的 AI 客服系统，支持中英双语自动回复。
            <br />
            点击右下角按钮开始体验。
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <div className="px-5 py-3 bg-white border border-zinc-200 rounded-2xl text-left">
              <div className="text-xs text-zinc-400 mb-0.5">语言支持</div>
              <div className="text-sm font-medium text-zinc-800">
                中文 · English
              </div>
            </div>
            <div className="px-5 py-3 bg-white border border-zinc-200 rounded-2xl text-left">
              <div className="text-xs text-zinc-400 mb-0.5">响应速度</div>
              <div className="text-sm font-medium text-zinc-800">&lt; 3 秒</div>
            </div>
            <div className="px-5 py-3 bg-white border border-zinc-200 rounded-2xl text-left">
              <div className="text-xs text-zinc-400 mb-0.5">AI 模型</div>
              <div className="text-sm font-medium text-zinc-800">DeepSeek</div>
            </div>
          </div>
        </div>
      </div>

      <ChatWidget />
    </div>
  );
}
