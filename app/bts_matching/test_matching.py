# -*- coding: utf-8 -*-
"""
이음(IEUM) BTS TEST 상인 성향 매칭 — 공식 검증 테스트 코드
명세서 3-4 예시(TCP)와 5-2 예시(78%)가 정확히 나오는지 검증합니다.
"""

import unittest
from matching_logic import calculate_personality, calculate_match_percent, rank_candidate_merchants


class TestBtsMatching(unittest.TestCase):
    def test_merchant_example_tcp(self):
        """
        [명세서 3-4 예시 검증]
        상인이 A축 A,A,B / B축 A,A,A / C축 B,A,B를 고르면
        점수는 (+1, +3, -1), 유형 코드는 'TCP'가 나와야 한다.
        """
        answers = ["A", "A", "B", "A", "A", "A", "B", "A", "B"]
        result = calculate_personality(answers)

        self.assertEqual(result['typeCode'], 'TCP')
        self.assertEqual(result['scores'], {'A': 1, 'B': 3, 'C': -1})
        print(f"[통과] 3-4 점수 계산 예시: {answers} -> 유형 {result['typeCode']}, 점수 {result['scores']}")

    def test_match_percent_example_78(self):
        """
        [명세서 5-2 예시 검증]
        손님 TCV(+3, +1, +3), 상인 TCP(+1, +3, -1)
        -> sameAxis = 2, diff = 2 + 2 + 4 = 8
        -> 40 + 30 + (10 / 18 * 15) = 78.33... -> 반올림 78%가 나와야 한다.
        """
        customer_scores = {'A': 3, 'B': 1, 'C': 3}   # TCV
        merchant_scores = {'A': 1, 'B': 3, 'C': -1}  # TCP

        res = calculate_match_percent(customer_scores, merchant_scores)

        self.assertEqual(res['customerType'], 'TCV')
        self.assertEqual(res['merchantType'], 'TCP')
        self.assertEqual(res['sameAxis'], 2)
        self.assertEqual(res['diff'], 8)
        self.assertEqual(res['matchPercent'], 78)
        self.assertFalse(res['perfectMatch'])
        print(f"[통과] 5-2 일치도 계산 예시: 손님 TCV(+3,+1,+3) vs 상인 TCP(+1,+3,-1) -> {res['matchPercent']}%")

    def test_perfect_match_and_visibility_filter(self):
        """
        [명세서 8. 완료 기준 검증]
        - 손님과 유형이 같은 상인이 맨 위에 나오고 perfectMatch(찰떡 궁합)가 True인지 확인
        - 추천 노출(isVisible=False)을 끈 상인이 추천 목록에서 빠지는지 확인
        """
        customer_scores = {'A': 3, 'B': 1, 'C': 3}  # TCV
        candidates = [
            {
                'storeId': 1, 'storeName': '고집 장인가게', 'marketId': 'dongmun',
                'menus': ['오메기떡'], 'typeCode': 'TCP',
                'scores': {'A': 1, 'B': 3, 'C': -1}, 'isVisible': True, 'isHidden': False
            },
            {
                'storeId': 2, 'storeName': '인심 떡집', 'marketId': 'gwangjang',
                'menus': ['빈대떡'], 'typeCode': 'TCV',
                'scores': {'A': 3, 'B': 3, 'C': 3}, 'isVisible': True, 'isHidden': False
            },
            {
                'storeId': 3, 'storeName': '휴업중인 가게', 'marketId': 'gwangjang',
                'menus': ['식혜'], 'typeCode': 'TCV',
                'scores': {'A': 3, 'B': 1, 'C': 3}, 'isVisible': False, 'isHidden': False
            }
        ]

        ranked = rank_candidate_merchants(customer_scores, candidates)
        # 노출 끈 3번 가게는 제외되어 2명만 남아야 함
        self.assertEqual(len(ranked), 2)
        # 1위는 같은 유형(TCV)인 2번 가게이고 perfectMatch가 True여야 함
        self.assertEqual(ranked[0]['storeId'], 2)
        self.assertTrue(ranked[0]['perfectMatch'])
        # 2위는 TCP인 1번 가게(78%)여야 함
        self.assertEqual(ranked[1]['storeId'], 1)
        self.assertEqual(ranked[1]['matchPercent'], 78)
        print(f"[통과] 추천 정렬 및 노출 필터 검증: 1위={ranked[0]['storeName']}({ranked[0]['matchPercent']}%, 찰떡궁합={ranked[0]['perfectMatch']})")


if __name__ == "__main__":
    unittest.main(verbosity=2)
