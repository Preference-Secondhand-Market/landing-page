export default function Screenshots() {
  return (
    <div id="screenshots" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            앱 미리보기
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            직관적이고 사용하기 쉬운 인터페이스로 
            누구나 쉽게 패션 아이템을 거래할 수 있습니다.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 홈 화면 */}
          <div className="text-center">
            <div className="bg-gray-200 h-96 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <div className="text-gray-500">
                <div className="text-4xl mb-2">🏠</div>
                <p className="text-sm">홈 화면</p>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">메인 피드</h3>
            <p className="text-gray-600">취향 태그별로 정리된 다양한 상품들을 한눈에 확인하세요</p>
          </div>
          
          {/* 채팅 화면 */}
          <div className="text-center">
            <div className="bg-gray-200 h-96 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <div className="text-gray-500">
                <div className="text-4xl mb-2">💬</div>
                <p className="text-sm">채팅 화면</p>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">실시간 채팅</h3>
            <p className="text-gray-600">이미지 전송과 함께 실시간으로 소통하세요</p>
          </div>
          
          {/* 프로필 화면 */}
          <div className="text-center">
            <div className="bg-gray-200 h-96 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <div className="text-gray-500">
                <div className="text-4xl mb-2">👤</div>
                <p className="text-sm">프로필 화면</p>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">마이페이지</h3>
            <p className="text-gray-600">내 상품, 관심상품, 거래내역을 관리하세요</p>
          </div>
        </div>
        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            * 실제 앱 화면과 다를 수 있습니다
          </p>
        </div>
      </div>
    </div>
  )
}