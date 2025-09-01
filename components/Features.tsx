const features = [
  {
    name: '카카오 간편 로그인',
    description: '복잡한 회원가입 없이 카카오 계정으로 간편하게 시작하세요.',
    icon: '🔑',
  },
  {
    name: '실시간 채팅',
    description: '판매자와 구매자가 실시간으로 소통할 수 있는 채팅 시스템을 제공합니다.',
    icon: '💬',
  },
  {
    name: '취향 기반 큐레이션',
    description: '빈티지, 스트릿, 미니멀 등 다양한 취향 태그로 원하는 스타일의 상품을 쉽게 찾아보세요.',
    icon: '🏷️',
  },
  {
    name: '관심상품 저장',
    description: '마음에 드는 상품을 관심상품에 저장하고 가격 변동을 확인하세요.',
    icon: '❤️',
  },
  {
    name: '안전거래 시스템',
    description: '신뢰할 수 있는 거래를 위한 사용자 신고 및 차단 기능을 제공합니다.',
    icon: '🛡️',
  },
  {
    name: '이미지 최적화',
    description: '빠른 로딩과 선명한 화질로 상품 이미지를 최적화하여 제공합니다.',
    icon: '📸',
  },
]

export default function Features() {
  return (
    <div id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            왜 우리 앱을 선택해야 할까요?
          </h2>
          <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto">
            취향에 맞는 상품을 쉽게 찾을 수 있도록 특별히 설계된 기능들로
            더 나은 중고거래 경험을 제공합니다.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.name} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.name}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}