# -*- coding: utf-8 -*-
"""
이음(IEUM) BTS TEST 상인 성향 매칭 — 점수 계산(3-4) 및 일치도 계산(5-2) 모듈
대학교 1학년 팀 프로젝트용: 외부 라이브러리 없이 순수 파이썬으로 작성되었습니다.
"""

import random

# 각 문항 번호(1~9)가 어느 축(A, B, C)에 해당하는지 정의합니다.
# 1~3번: A축(소통), 4~6번: B축(취향), 7~9번: C축(가치)
QUESTION_AXES = ['A', 'A', 'A', 'B', 'B', 'B', 'C', 'C', 'C']


def calculate_personality(answers):
    """
    [명세서 3-4. 점수 계산 규칙]
    9개의 응답 리스트(예: ["A","A","B","A","A","A","B","A","B"])를 받아
    축별 점수(A, B, C)와 3글자 유형 코드(예: "TCP")를 계산합니다.

    규칙:
    1. 축별 점수는 0에서 시작하며, 'A'를 고르면 +1, 'B'를 고르면 -1을 더합니다.
    2. 축마다 3문항이므로 점수는 반드시 -3, -1, +1, +3 중 하나가 됩니다 (0점은 나올 수 없음).
    3. 점수가 양수(+)이면 왼쪽 글자(T, C, V), 음수(-)이면 오른쪽 글자(Q, N, P)를 부여합니다.
    """
    if not isinstance(answers, list) or len(answers) != 9:
        raise ValueError("답변(answers)은 반드시 9개의 'A' 또는 'B' 리스트여야 합니다.")

    scores = {'A': 0, 'B': 0, 'C': 0}

    for idx, ans in enumerate(answers):
        choice = str(ans).strip().upper()
        if choice not in ('A', 'B'):
            raise ValueError(f"{idx + 1}번 문항의 답변이 올바르지 않습니다: {ans}")

        axis = QUESTION_AXES[idx]
        if choice == 'A':
            scores[axis] += 1
        else:
            scores[axis] -= 1

    # 점수가 양수(+)면 왼쪽 글자(T/C/V), 음수(-)면 오른쪽 글자(Q/N/P)
    letter_a = 'T' if scores['A'] > 0 else 'Q'
    letter_b = 'C' if scores['B'] > 0 else 'N'
    letter_c = 'V' if scores['C'] > 0 else 'P'

    type_code = letter_a + letter_b + letter_c

    return {
        'typeCode': type_code,
        'scores': scores
    }


def type_code_from_scores(score_a, score_b, score_c):
    """축별 점수(score_a, score_b, score_c)로부터 3글자 유형 코드를 만듭니다."""
    la = 'T' if score_a > 0 else 'Q'
    lb = 'C' if score_b > 0 else 'N'
    lc = 'V' if score_c > 0 else 'P'
    return la + lb + lc


def calculate_match_percent(customer_scores, merchant_scores):
    """
    [명세서 5-2. 일치도 계산]
    손님 점수(cA, cB, cC)와 상인 점수(mA, mB, mC)를 비교해 일치도(40~100%)를 계산합니다.

    공식:
    1. sameAxis = 글자가 같은 축의 개수 (0 ~ 3)
    2. diff = |cA - mA| + |cB - mB| + |cC - mC| (0 ~ 18)
    3. 일치도 = 40 + sameAxis * 15 + (18 - diff) / 18 * 15 (소수 첫째 자리에서 반올림해 정수 %)
    """
    c_a, c_b, c_c = int(customer_scores['A']), int(customer_scores['B']), int(customer_scores['C'])
    m_a, m_b, m_c = int(merchant_scores['A']), int(merchant_scores['B']), int(merchant_scores['C'])

    c_type = type_code_from_scores(c_a, c_b, c_c)
    m_type = type_code_from_scores(m_a, m_b, m_c)

    # 1. 글자가 같은 축의 개수 (0~3)
    same_axis = sum(1 for i in range(3) if c_type[i] == m_type[i])

    # 2. 세 축의 점수 차이 합 (0~18)
    diff = abs(c_a - m_a) + abs(c_b - m_b) + abs(c_c - m_c)

    # 3. 명세서 공식 그대로 계산 후 사사오입 반올림
    raw_score = 40.0 + (same_axis * 15.0) + ((18.0 - diff) / 18.0) * 15.0
    match_percent = int(raw_score + 0.5)

    return {
        'matchPercent': match_percent,
        'perfectMatch': (c_type == m_type),
        'sameAxis': same_axis,
        'diff': diff,
        'customerType': c_type,
        'merchantType': m_type
    }


def rank_candidate_merchants(customer_scores, candidates, market_id=None, limit=3):
    """
    [명세서 5-1, 5-3. 추천 대상 거르기 및 정렬]
    - 조건(성향 테스트 완료, 필수 프로필 완료, 노출 ON, 관리자 숨김 아님)을 만족하는 상인 중
    - 일치도가 높은 순서로 정렬하고, 동점이면 무작위로 섞어 최대 3명을 반환합니다.
    """
    valid = []
    for m in candidates:
        # 5-1 필터링
        if not m.get('typeCode'):
            continue
        if not m.get('storeName') or not m.get('marketId') or not m.get('menus'):
            continue
        if not m.get('isVisible', True):
            continue
        if m.get('isHidden', False):
            continue

        res = calculate_match_percent(customer_scores, m['scores'])
        item = dict(m)
        item['matchPercent'] = res['matchPercent']
        item['perfectMatch'] = res['perfectMatch']
        item['sameAxis'] = res['sameAxis']
        valid.append(item)

    # 동점일 때 무작위 순서를 보장하기 위해 먼저 섞은 뒤 일치도 내림차순 정렬
    random.shuffle(valid)
    valid.sort(key=lambda x: x['matchPercent'], reverse=True)

    # (선택) 특정 시장을 고른 상태라면 해당 시장 상인을 우선 배치하고, 3명 미만이면 타 시장 상인으로 채움
    if market_id:
        in_market = [x for x in valid if x.get('marketId') == market_id]
        out_market = [x for x in valid if x.get('marketId') != market_id]
        combined = in_market + out_market
        return combined[:limit]

    return valid[:limit]
