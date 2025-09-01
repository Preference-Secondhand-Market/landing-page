export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900">
                취향 기반 중고거래 앱
              </h1>
              <p className="text-sm text-gray-500">곧 출시 예정</p>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#features" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                기능
              </a>
              <a href="#screenshots" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                미리보기
              </a>
              <a href="/privacy" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                개인정보처리방침
              </a>
              <a href="/terms" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                이용약관
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}