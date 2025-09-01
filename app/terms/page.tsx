import Link from 'next/link'

export const metadata = {
  title: '이용약관 - 중고 패션 거래 앱',
  description: '중고 패션 거래 앱의 이용약관입니다.',
}

export default function Terms() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm">
            ← 홈으로 돌아가기
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">이용약관</h1>
        
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제1조 (목적)</h2>
            <p className="text-gray-700 leading-relaxed">
              이 약관은 중고 패션 거래 앱(이하 "회사")이 제공하는 모바일 애플리케이션 서비스(이하 "서비스")의 
              이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제2조 (정의)</h2>
            <div className="space-y-3">
              <div>
                <span className="font-medium text-gray-900">1. "서비스"</span>
                <p className="text-gray-700 ml-4">
                  회사가 제공하는 중고 패션 아이템 거래 플랫폼 및 관련 서비스를 의미합니다.
                </p>
              </div>
              <div>
                <span className="font-medium text-gray-900">2. "이용자"</span>
                <p className="text-gray-700 ml-4">
                  이 약관에 따라 회사가 제공하는 서비스를 받는 회원 및 비회원을 말합니다.
                </p>
              </div>
              <div>
                <span className="font-medium text-gray-900">3. "회원"</span>
                <p className="text-gray-700 ml-4">
                  서비스에 회원등록을 한 자로서, 계속적으로 서비스를 이용할 수 있는 자를 말합니다.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제3조 (서비스의 제공)</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              회사는 다음과 같은 서비스를 제공합니다:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>중고 패션 아이템 등록 및 판매 서비스</li>
              <li>상품 검색 및 구매 서비스</li>
              <li>실시간 채팅 서비스</li>
              <li>관심상품 저장 및 관리 서비스</li>
              <li>사용자 프로필 및 거래내역 관리 서비스</li>
              <li>기타 회사가 추가 개발하거나 다른 회사와의 제휴계약 등을 통해 제공하는 서비스</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제4조 (회원가입)</h2>
            <div className="space-y-4">
              <div>
                <span className="font-medium text-gray-900">1.</span>
                <p className="text-gray-700 ml-4">
                  이용자는 회사가 정한 가입 양식에 따라 회원정보를 기입한 후 이 약관에 동의한다는 
                  의사표시를 함으로서 회원가입을 신청합니다.
                </p>
              </div>
              <div>
                <span className="font-medium text-gray-900">2.</span>
                <p className="text-gray-700 ml-4">
                  회사는 제1항과 같이 회원으로 가입할 것을 신청한 이용자 중 다음 각 호에 해당하지 
                  않는 한 회원으로 등록합니다.
                </p>
                <ul className="list-disc list-inside text-gray-700 ml-8 mt-2 space-y-1">
                  <li>가입신청자가 이 약관에 의하여 이전에 회원자격을 상실한 적이 있는 경우</li>
                  <li>등록 내용에 허위, 기재누락, 오기가 있는 경우</li>
                  <li>기타 회원으로 등록하는 것이 회사의 기술상 현저히 지장이 있다고 판단되는 경우</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제5조 (거래 규칙)</h2>
            <div className="space-y-4">
              <div>
                <span className="font-medium text-gray-900">1. 판매자의 의무</span>
                <ul className="list-disc list-inside text-gray-700 ml-4 mt-2 space-y-1">
                  <li>상품에 대한 정확하고 상세한 정보를 제공해야 합니다</li>
                  <li>실제 상품과 일치하는 사진을 게시해야 합니다</li>
                  <li>약속된 거래 조건을 준수해야 합니다</li>
                </ul>
              </div>
              <div>
                <span className="font-medium text-gray-900">2. 구매자의 의무</span>
                <ul className="list-disc list-inside text-gray-700 ml-4 mt-2 space-y-1">
                  <li>거래 약속을 성실히 이행해야 합니다</li>
                  <li>상품 수령 후 신속한 거래 완료 처리를 해야 합니다</li>
                  <li>합리적인 이유 없이 거래를 취소하지 않아야 합니다</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제6조 (서비스 이용제한)</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              회사는 다음 각 호의 경우에는 서비스 이용을 제한할 수 있습니다:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>다른 이용자의 서비스 이용을 방해하거나 그 정보를 도용하는 등의 행위</li>
              <li>서비스를 이용하여 법령과 이 약관이 금지하는 행위</li>
              <li>허위 정보를 게시하거나 타인을 기만하는 행위</li>
              <li>음란, 폭력적이거나 기타 공서양속에 위반하는 내용의 정보 등을 공개 또는 게시하는 행위</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제7조 (서비스의 중단)</h2>
            <p className="text-gray-700 leading-relaxed">
              회사는 컴퓨터 등 정보통신설비의 보수점검·교체 및 고장, 통신의 두절 등의 사유가 발생한 
              경우에는 서비스의 제공을 일시적으로 중단할 수 있습니다. 이 경우 회사는 미리 공지사항을 
              통해 이용자에게 통지합니다.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제8조 (면책조항)</h2>
            <div className="space-y-4">
              <div>
                <span className="font-medium text-gray-900">1.</span>
                <p className="text-gray-700 ml-4">
                  회사는 천재지변 또는 이에 준하는 불가항력으로 인하여 서비스를 제공할 수 없는 
                  경우에는 서비스 제공에 관한 책임이 면제됩니다.
                </p>
              </div>
              <div>
                <span className="font-medium text-gray-900">2.</span>
                <p className="text-gray-700 ml-4">
                  회사는 이용자 상호간 또는 이용자와 제3자 상호간에 서비스를 매개로 발생한 분쟁에 
                  대해 개입할 의무가 없으며, 이로 인한 손해를 배상할 책임도 없습니다.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">제9조 (약관의 효력 및 변경)</h2>
            <p className="text-gray-700 leading-relaxed">
              이 약관은 서비스 이용신청자가 약관에 동의하고 회사가 승낙함으로써 효력이 발생합니다. 
              회사는 약관을 변경할 경우 변경된 약관의 적용일자 및 변경사유를 명시하여 현행 약관과 
              함께 적용일자 7일 전부터 공지합니다.
            </p>
            <div className="mt-4 text-sm text-gray-500">
              <p>시행일자: 2024년 9월 1일</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}