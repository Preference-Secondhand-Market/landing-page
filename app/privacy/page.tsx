import Link from 'next/link'

export const metadata = {
  title: '개인정보처리방침 - 중고 패션 거래 앱',
  description: '중고 패션 거래 앱의 개인정보처리방침입니다.',
}

export default function Privacy() {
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">개인정보처리방침</h1>
        
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">1. 개인정보의 처리목적</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              중고 패션 거래 앱(이하 "회사")은 다음의 목적을 위하여 개인정보를 처리합니다:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>회원가입 및 관리</li>
              <li>상품 등록 및 거래 서비스 제공</li>
              <li>실시간 채팅 서비스 제공</li>
              <li>고객상담 및 민원처리</li>
              <li>서비스 개선 및 개발</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">2. 개인정보의 처리 및 보유기간</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 
              동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>회원 정보:</strong> 회원 탈퇴 후 3개월<br />
                <strong>거래 정보:</strong> 거래 완료 후 5년<br />
                <strong>채팅 기록:</strong> 6개월
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">3. 처리하는 개인정보의 항목</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">필수항목</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>카카오 계정 정보 (닉네임, 프로필 이미지)</li>
                  <li>휴대폰 번호</li>
                  <li>거주지역</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">선택항목</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>관심 태그</li>
                  <li>프로필 사진</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">4. 개인정보의 제3자 제공</h2>
            <p className="text-gray-700 leading-relaxed">
              회사는 정보주체의 개인정보를 개인정보의 처리목적에서 명시한 범위 내에서만 처리하며, 
              정보주체의 동의, 법률의 특별한 규정 등 개인정보보호법 제17조에 해당하는 경우에만 
              개인정보를 제3자에게 제공합니다.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">5. 개인정보 처리의 위탁</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              회사는 원활한 개인정보 업무처리를 위하여 다음과 같이 개인정보 처리업무를 위탁하고 있습니다:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>위탁업체:</strong> AWS, Cloudinary<br />
                <strong>위탁업무:</strong> 서버 호스팅, 이미지 저장 및 제공
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">6. 정보주체의 권리</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              정보주체는 다음과 같은 권리를 행사할 수 있습니다:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>개인정보 처리현황 통지 요구</li>
              <li>개인정보 열람 요구</li>
              <li>개인정보 정정·삭제 요구</li>
              <li>개인정보 처리정지 요구</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">7. 개인정보보호책임자</h2>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>담당자:</strong> 개인정보보호책임자<br />
                <strong>연락처:</strong> privacy@example.com<br />
                <strong>처리시간:</strong> 평일 09:00 ~ 18:00
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">8. 개인정보처리방침 변경</h2>
            <p className="text-gray-700 leading-relaxed">
              이 개인정보처리방침은 2024년 9월 1일부터 적용되며, 법령·정책 또는 보안기술의 변경에 
              따라 내용의 추가·삭제 및 수정이 있을 시에는 변경사항의 시행 7일 전부터 공지사항을 
              통하여 고지할 것입니다.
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