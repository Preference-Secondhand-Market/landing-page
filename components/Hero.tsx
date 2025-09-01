export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            취향에 맞는 중고거래를
            <br />
            더 쉽게
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            취향 기반 큐레이션으로 원하는 상품을 쉽게 찾을 수 있는 중고거래 플랫폼이 곧 출시됩니다.
            실시간 채팅, 태그 기반 검색, 관심상품 기능으로 
            더 나은 거래 경험을 제공합니다.
          </p>
          <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              출시 알림 받기
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              더 알아보기
            </button>
          </div>
          <div className="mt-12 text-blue-100">
            <p className="text-sm">🎉 2024년 4분기 출시 예정</p>
          </div>
        </div>
      </div>
    </div>
  )
}