export default function Footer() {
  return (
    <footer className="bg-gray-900">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white text-lg font-semibold mb-4">
              중고 패션 거래 앱
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              패션을 더 스마트하게 거래할 수 있는 플랫폼을 준비하고 있습니다.
              20-30대 패션 애호가들을 위한 특별한 거래 경험을 제공합니다.
            </p>
            <div className="flex space-x-4">
              <div className="text-gray-400 text-sm">
                📧 jaewoo0254@gmail.com
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">서비스</h4>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-gray-300 text-sm hover:text-white">
                  주요 기능
                </a>
              </li>
              <li>
                <a href="#screenshots" className="text-gray-300 text-sm hover:text-white">
                  앱 미리보기
                </a>
              </li>
              <li>
                <span className="text-gray-300 text-sm">
                  출시 예정 (2024 Q4)
                </span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">법적 고지</h4>
            <ul className="space-y-2">
              <li>
                <a href="/privacy" className="text-gray-300 text-sm hover:text-white">
                  개인정보처리방침
                </a>
              </li>
              <li>
                <a href="/terms" className="text-gray-300 text-sm hover:text-white">
                  이용약관
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 중고 패션 거래 앱. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}