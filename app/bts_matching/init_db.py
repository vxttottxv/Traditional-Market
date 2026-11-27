# -*- coding: utf-8 -*-
"""
이음(IEUM) 데이터베이스 어댑터 및 초기화 모듈 (MySQL & 영구 DB 겸용)
- MySQL 서버(MYSQL_HOST 환경변수 또는 localhost:3306)가 켜져 있으면 PyMySQL로 MySQL에 연결합니다.
- 로컬에 MySQL 데몬이 없을 때는 동일한 SQL 테이블 구조의 서버 영구 DB 파일(ieum_bts.db)을 사용합니다.
- 중요: 기존에 가입한 회원(member), 등록된 가게(store), 상인 성향(merchant_personality) 데이터를
  절대 삭제하거나 덮어쓰지 않으며(초기화가 되지 않음), 테이블이 비어 있을 때만 기본 시드 데이터를 넣습니다.
"""

import hashlib
import os
import sqlite3

try:
    import pymysql
    import pymysql.cursors
    HAS_PYMYSQL = True
except ImportError:
    HAS_PYMYSQL = False

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "ieum_bts.db")
SCHEMA_PATH = os.path.join(BASE_DIR, "schema.sql")

# MySQL 연결 설정 (환경변수로 팀 MySQL 서버 정보를 지정할 수 있습니다)
MYSQL_CONFIG = {
    "host": os.environ.get("MYSQL_HOST", "127.0.0.1"),
    "port": int(os.environ.get("MYSQL_PORT", "3306")),
    "user": os.environ.get("MYSQL_USER", "root"),
    "password": os.environ.get("MYSQL_PASSWORD", ""),
    "database": os.environ.get("MYSQL_DB", "ieum_db"),
    "charset": "utf8mb4",
}


def hash_password(raw_pw):
    """비밀번호를 SHA-256 해시로 안전하게 변환합니다."""
    return hashlib.sha256(str(raw_pw).encode("utf-8")).hexdigest()


def is_mysql_available():
    """MySQL 서버에 실제로 접속 가능한지 확인합니다."""
    if not HAS_PYMYSQL:
        return False
    # 환경변수 MYSQL_HOST가 명시되었거나 로컬 3306 포트가 열려 있을 때 연결 시도
    try:
        conn = pymysql.connect(
            host=MYSQL_CONFIG["host"],
            port=MYSQL_CONFIG["port"],
            user=MYSQL_CONFIG["user"],
            password=MYSQL_CONFIG["password"],
            charset="utf8mb4",
            connect_timeout=1,
        )
        cur = conn.cursor()
        cur.execute(f"CREATE DATABASE IF NOT EXISTS `{MYSQL_CONFIG['database']}` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;")
        conn.commit()
        conn.close()
        return True
    except Exception:
        return False


USE_MYSQL = is_mysql_available()


class DBConnectionWrapper:
    """
    MySQL(PyMySQL)과 SQLite3의 파라미터 문법(? vs %s) 차이를 자동으로 맞춰주는 래퍼 클래스입니다.
    대학교 1학년 팀원들이 SQL 쿼리 하나만 작성해도 MySQL과 로컬 영구 DB에서 모두 그대로 동작합니다.
    """
    def __init__(self, raw_conn, is_mysql=False):
        self.raw_conn = raw_conn
        self.is_mysql = is_mysql

    def _adapt_sql(self, sql):
        if self.is_mysql:
            return sql.replace("?", "%s").replace("INSERT OR IGNORE", "INSERT IGNORE")
        return sql

    def execute(self, sql, params=()):
        cur = self.raw_conn.cursor()
        cur.execute(self._adapt_sql(sql), params)
        return cur

    def commit(self):
        self.raw_conn.commit()

    def close(self):
        self.raw_conn.close()


def get_db_connection():
    """현재 활성화된 DB(MySQL 또는 서버 영구 DB) 연결 객체를 반환합니다."""
    if USE_MYSQL:
        raw = pymysql.connect(
            host=MYSQL_CONFIG["host"],
            port=MYSQL_CONFIG["port"],
            user=MYSQL_CONFIG["user"],
            password=MYSQL_CONFIG["password"],
            database=MYSQL_CONFIG["database"],
            charset="utf8mb4",
            cursorclass=pymysql.cursors.DictCursor,
        )
        return DBConnectionWrapper(raw, is_mysql=True)

    raw = sqlite3.connect(DB_PATH)
    raw.row_factory = sqlite3.Row
    return DBConnectionWrapper(raw, is_mysql=False)


def init_database():
    """
    서버 시작 시 필요한 테이블 5개(member, store, personality_type, test_question, merchant_personality)를 생성합니다.
    이미 데이터가 존재하면 절대 덮어쓰거나 초기화하지 않고 그대로 보존합니다!
    """
    conn = get_db_connection()

    if conn.is_mysql:
        # MySQL 테이블 생성
        conn.execute("""
        CREATE TABLE IF NOT EXISTS member (
          member_id       INT PRIMARY KEY AUTO_INCREMENT,
          login_id        VARCHAR(50) NOT NULL UNIQUE,
          password_hash   VARCHAR(128) NOT NULL,
          nickname        VARCHAR(50) NOT NULL,
          role            VARCHAR(16) NOT NULL DEFAULT 'customer',
          store_id        INT DEFAULT NULL,
          user_data_json  LONGTEXT,
          created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
        """)
        conn.execute("""
        CREATE TABLE IF NOT EXISTS store (
          store_id     INT PRIMARY KEY AUTO_INCREMENT,
          store_name   VARCHAR(40) NOT NULL,
          market_id    VARCHAR(40) NOT NULL,
          market_name  VARCHAR(50) NOT NULL,
          menus        VARCHAR(200) NOT NULL,
          intro        VARCHAR(100),
          photo_url    VARCHAR(200) DEFAULT 'assets/bg.jpg',
          emoji        VARCHAR(16) DEFAULT '🏪',
          avatar_bg    VARCHAR(40) DEFAULT '#F3D6CE',
          lat          DOUBLE DEFAULT 37.5700,
          lng          DOUBLE DEFAULT 126.9990,
          is_hidden    BOOLEAN DEFAULT 0
        )
        """)
        conn.execute("""
        CREATE TABLE IF NOT EXISTS personality_type (
          type_code      CHAR(3) PRIMARY KEY,
          customer_name  VARCHAR(50) NOT NULL,
          merchant_name  VARCHAR(50) NOT NULL,
          description    TEXT
        )
        """)
        conn.execute("""
        CREATE TABLE IF NOT EXISTS test_question (
          question_id  INT PRIMARY KEY AUTO_INCREMENT,
          audience     VARCHAR(16) NOT NULL,
          q_order      INT NOT NULL,
          axis         CHAR(1) NOT NULL,
          question     VARCHAR(200) NOT NULL,
          option_a     VARCHAR(100) NOT NULL,
          option_b     VARCHAR(100) NOT NULL
        )
        """)
        conn.execute("""
        CREATE TABLE IF NOT EXISTS merchant_personality (
          store_id     INT PRIMARY KEY,
          type_code    CHAR(3) NOT NULL,
          score_a      TINYINT NOT NULL,
          score_b      TINYINT NOT NULL,
          score_c      TINYINT NOT NULL,
          is_visible   BOOLEAN DEFAULT 1,
          tested_at    DATETIME NOT NULL
        )
        """)
    else:
        # SQLite 영구 파일 DB 테이블 생성
        conn.execute("""
        CREATE TABLE IF NOT EXISTS member (
          member_id       INTEGER PRIMARY KEY AUTOINCREMENT,
          login_id        VARCHAR(50) NOT NULL UNIQUE,
          password_hash   VARCHAR(128) NOT NULL,
          nickname        VARCHAR(50) NOT NULL,
          role            VARCHAR(16) NOT NULL DEFAULT 'customer',
          store_id        INTEGER DEFAULT NULL,
          user_data_json  TEXT,
          created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
        """)
        conn.execute("""
        CREATE TABLE IF NOT EXISTS store (
          store_id     INTEGER PRIMARY KEY AUTOINCREMENT,
          store_name   VARCHAR(40) NOT NULL,
          market_id    VARCHAR(40) NOT NULL,
          market_name  VARCHAR(50) NOT NULL,
          menus        VARCHAR(200) NOT NULL,
          intro        VARCHAR(100),
          photo_url    VARCHAR(200) DEFAULT 'assets/bg.jpg',
          emoji        VARCHAR(16) DEFAULT '🏪',
          avatar_bg    VARCHAR(40) DEFAULT '#F3D6CE',
          lat          DOUBLE DEFAULT 37.5700,
          lng          DOUBLE DEFAULT 126.9990,
          is_hidden    BOOLEAN DEFAULT 0
        )
        """)
        conn.execute("""
        CREATE TABLE IF NOT EXISTS personality_type (
          type_code      CHAR(3) PRIMARY KEY,
          customer_name  VARCHAR(50) NOT NULL,
          merchant_name  VARCHAR(50) NOT NULL,
          description    TEXT
        )
        """)
        conn.execute("""
        CREATE TABLE IF NOT EXISTS test_question (
          question_id  INTEGER PRIMARY KEY AUTOINCREMENT,
          audience     VARCHAR(16) NOT NULL,
          q_order      INT NOT NULL,
          axis         CHAR(1) NOT NULL,
          question     VARCHAR(200) NOT NULL,
          option_a     VARCHAR(100) NOT NULL,
          option_b     VARCHAR(100) NOT NULL
        )
        """)
        conn.execute("""
        CREATE TABLE IF NOT EXISTS merchant_personality (
          store_id     INT PRIMARY KEY,
          type_code    CHAR(3) NOT NULL,
          score_a      TINYINT NOT NULL,
          score_b      TINYINT NOT NULL,
          score_c      TINYINT NOT NULL,
          is_visible   BOOLEAN DEFAULT 1,
          tested_at    DATETIME NOT NULL
        )
        """)

    # 1) 성향 유형 8행이 비어 있을 때만 초기 데이터 삽입
    row_t = conn.execute("SELECT COUNT(*) AS cnt FROM personality_type").fetchone()
    t_cnt = row_t["cnt"] if isinstance(row_t, dict) else row_t[0]
    if t_cnt == 0:
        types_seed = [
            ('TCV', '정 많은 단골손님', '덤 퍼주는 인심 사장님', '사장님과 따뜻한 대화를 나누며 정을 쌓고, 전통의 맛을 푸짐하게 즐기는 스타일이에요.'),
            ('TCP', '단골 맛집 감정사', '고집 있는 장인 사장님', '사장님과의 정겨운 소통을 좋아하면서도, 대대로 내려온 전통 레시피와 최상급 재료의 깊은 맛을 알아보는 미식 감정사예요.'),
            ('TNV', '시장 탐험가', '수다스러운 신메뉴 사장님', '상인분들과 유쾌하게 수다 떨며 시장 골목에 새로 나온 이색 메뉴를 푸짐하고 가성비 있게 도장깨기하는 활기찬 탐험가예요.'),
            ('TNP', '트렌드 미식가', '감각파 스타 사장님', '사장님의 특별한 철학이 담긴 신메뉴와 감각적인 프리미엄 먹거리를 찾아다니며, 이야기와 품질을 모두 놓치지 않는 트렌드세터예요.'),
            ('QCV', '알뜰 장보기형', '빠르고 푸짐한 노포', '군더더기 없이 빠르고 간편하게 주문하면서도, 오랜 세월 검증된 전통 먹거리를 양 많고 알뜰하게 챙기는 실속파예요.'),
            ('QCP', '정통파 미식가', '묵묵한 전통 장인', '말보다 맛으로 승부하는 전통 노포를 선호해요. 조용하고 깔끔한 응대 속에서 좋은 재료로 정직하게 만든 진짜 전통의 맛을 찾습니다.'),
            ('QNV', '가성비 사냥꾼', '효율파 신메뉴 사장님', '빠른 픽업과 깔끔한 동선을 선호하며, 시장에서 새롭게 떠오르는 가성비 만점 신메뉴를 누구보다 빠르게 찾아내는 스마트 쇼퍼예요.'),
            ('QNP', '도시형 미식가', '세련된 프리미엄 가게', '깔끔한 포장과 신속한 결제, 그리고 엄선된 고급 재료로 만든 세련된 퓨전·프리미엄 시장 먹거리를 선호하는 모던 미식가예요.'),
        ]
        for tp in types_seed:
            conn.execute("INSERT OR IGNORE INTO personality_type (type_code, customer_name, merchant_name, description) VALUES (?, ?, ?, ?)", tp)

    # 2) 문항 18행이 비어 있을 때만 초기 데이터 삽입
    row_q = conn.execute("SELECT COUNT(*) AS cnt FROM test_question").fetchone()
    q_cnt = row_q["cnt"] if isinstance(row_q, dict) else row_q[0]
    if q_cnt == 0:
        questions_seed = [
            ('customer', 1, 'A', '시장에서 사장님이 말을 걸면?', '반갑게 수다를 떤다', '간단히 인사만 한다'),
            ('customer', 2, 'A', '"하나 더 줄게"라며 덤을 주신다면?', '정이 느껴져서 정말 좋다', '조금 부담스럽게 느껴진다'),
            ('customer', 3, 'A', '시장에서 결제할 때 선호하는 방식은?', '사장님과 이야기하며 천천히 결제', '앱 선결제로 기다림 없이 바로 픽업'),
            ('customer', 4, 'B', '처음 가는 시장 가게에서 고르는 메뉴는?', '오래 사랑받은 대표 간판 메뉴', '호기심을 자극하는 특별한 신메뉴'),
            ('customer', 5, 'B', '가게 앞 간판에서 더 끌리는 문구는?', '"3대째 이어온 전통 운영"', '"시장에 처음 나온 새로운 맛"'),
            ('customer', 6, 'B', '전통시장에서 간식을 고른다면?', '약과·식혜 같은 정통 간식', '트렌디한 퓨전 디저트'),
            ('customer', 7, 'C', '같은 가격이라면 어떤 쪽을 고르나요?', '양이 푸짐하고 많은 쪽', '양은 적당해도 재료가 좋은 쪽'),
            ('customer', 8, 'C', '전통시장 장보기 예산 스타일은?', '예산 안에서 최대한 알뜰하게 아끼기', '품질이 좋으면 예산을 더 써서라도 구매'),
            ('customer', 9, 'C', '음식이나 물건 포장 상태는?', '맛과 양만 좋으면 포장은 상관없음', '선물처럼 깔끔하고 정갈한 포장이 좋음'),
            ('merchant', 1, 'A', '가게에 손님이 오면 어떻게 맞이하나요?', '반갑게 안부부터 물어본다', '기다리지 않게 주문부터 빠르게 받는다'),
            ('merchant', 2, 'A', '손님에게 덤은 어떻게 챙겨주시나요?', '인심 좋게 자주 더 챙겨준다', '정량대로 정확하게 정해진 양만 드린다'),
            ('merchant', 3, 'A', '손님이 몰리는 바쁜 시간대에는?', '바빠도 단골손님과 한마디씩 대화를 나눈다', '대기 줄을 빠르게 줄이는 것이 최우선이다'),
            ('merchant', 4, 'B', '우리 가게의 주력 메뉴 운영 방식은?', '수십 년 지켜온 전통 레시피 그대로 유지', '계절이나 트렌드에 맞춰 때때로 새롭게 변경'),
            ('merchant', 5, 'B', '손님에게 가장 자랑하고 싶은 우리 가게의 강점은?', '오랜 세월 쌓아온 전통과 역사', '다른 곳에 없는 새로운 아이디어와 특별함'),
            ('merchant', 6, 'B', 'SNS나 요즘 유행하는 메뉴에 대한 생각은?', '유행을 따라가지 않고 우리만의 맛을 지킨다', '좋은 유행 메뉴는 적극적으로 연구해 도입한다'),
            ('merchant', 7, 'C', '우리 가게의 가격과 양 전략은?', '누구나 부담 없게 싸고 푸짐하게 드리기', '제값을 받더라도 최상급 품질로 제대로 드리기'),
            ('merchant', 8, 'C', '가게에서 쓰는 재료를 고르는 기준은?', '대량 구매로 단가를 낮춰 저렴하게 제공', '소량이라도 가장 좋은 고급 재료를 엄선'),
            ('merchant', 9, 'C', '손님에게 가장 듣고 싶은 칭찬 한마디는?', '"사장님, 양이 진짜 많고 푸짐해요!"', '"사장님, 재료가 좋아서 정말 맛있어요!"'),
        ]
        for q in questions_seed:
            conn.execute("INSERT INTO test_question (audience, q_order, axis, question, option_a, option_b) VALUES (?, ?, ?, ?, ?, ?)", q)

    # 3) 가게(store) 테이블이 비어 있을 때만 초기 대표 상인 8곳 시드 삽입 (기존 변경사항 절대 덮어쓰지 않음!)
    row_s = conn.execute("SELECT COUNT(*) AS cnt FROM store").fetchone()
    s_cnt = row_s["cnt"] if isinstance(row_s, dict) else row_s[0]
    if s_cnt == 0:
        sample_stores = [
            (1, "순자네 원조 맷돌빈대떡", "gwangjang", "광장시장", "녹두빈대떡,고기완자,마약김밥",
             "45년째 매일 아침 맷돌로 녹두를 갈아 지글지글 부쳐내요", "assets/bg.jpg", "🥞", "#F4D1AE", 37.5701, 126.9997, 0,
             "TCV", 3, 3, 3, 1, "2026-11-22 10:00:00"),
            (2, "한라산할망 수제오메기떡", "dongmun", "동문재래시장", "해쑥오메기떡,우도땅콩떡,착즙주스",
             "제주 해풍 맞은 해쑥과 통팥으로 34년째 떡을 빚어요", "assets/bg.jpg", "🍊", "#FAD9C1", 33.5129, 126.5282, 0,
             "TCP", 1, 3, -1, 1, "2026-11-22 10:15:00"),
            (3, "정수네 실크스카프 (C동)", "namdaemun", "남대문시장", "실크스카프,전통머플러,캐시미어숄",
             "3초 만에 얼굴빛 살리는 스카프 코디와 유쾌한 수다!", "assets/bg.jpg", "🧣", "#F3D6CE", 37.5592, 126.9776, 0,
             "TNV", 3, -1, 1, 1, "2026-11-22 10:30:00"),
            (4, "풍남문 달빛다방 (청년몰)", "jeonju_nambu", "전주남부시장", "전주배에이드,수제약과,수제과일청",
             "1층 할머니 과일로 청년 사장이 만드는 힙한 전통 디저트", "assets/bg.jpg", "🍹", "#E2D5F0", 35.8123, 127.1476, 0,
             "TNP", 1, -3, -3, 1, "2026-11-22 11:00:00"),
            (5, "복순이네 손칼제비·납작만두", "seomun", "대구서문시장", "손칼제비,납작만두,잔치국수",
             "주문 즉시 빠르게 말아내는 푸짐한 대구 서문시장 소울푸드", "assets/bg.jpg", "🍜", "#E8D7F1", 35.8691, 128.5812, 0,
             "QCV", -1, 3, 3, 1, "2026-11-22 11:20:00"),
            (6, "원조 깡통 유부주머니·어묵", "bupyeong", "부평깡통시장", "유부주머니전골,수제어묵,비빔당면",
             "새벽 멸치육수와 미나리 끈으로 묵묵히 지켜온 38년 부산의 맛", "assets/bg.jpg", "🍢", "#F6E2B3", 35.1018, 129.0259, 0,
             "QCP", -1, 3, -1, 1, "2026-11-22 11:40:00"),
            (7, "동해 가마솥 닭강정", "sokcho", "속초관광수산시장", "명태닭강정,마늘닭강정,오징어순대",
             "선결제 바로 픽업! 식어도 바삭한 조청 특제소스 닭강정", "assets/bg.jpg", "🍗", "#D9E8D8", 38.2043, 128.5908, 0,
             "QNV", -3, -1, 1, 1, "2026-11-22 12:00:00"),
            (8, "영일만 프리미엄 대게·물회", "jukdo", "포항죽도시장", "포항특선물회,박달대게찜,과메기세트",
             "새벽 경매장 1등급 활어와 박달대게만 깔끔하게 포장해 드려요", "assets/bg.jpg", "🦀", "#D4E7F7", 36.0365, 129.3655, 0,
             "QNP", -1, -1, -3, 1, "2026-11-22 12:20:00"),
        ]
        for s in sample_stores:
            conn.execute("""
            INSERT OR IGNORE INTO store
              (store_id, store_name, market_id, market_name, menus, intro, photo_url, emoji, avatar_bg, lat, lng, is_hidden)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, s[:12])
            conn.execute("""
            INSERT OR IGNORE INTO merchant_personality
              (store_id, type_code, score_a, score_b, score_c, is_visible, tested_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (s[0], s[12], s[13], s[14], s[15], s[16], s[17]))

    conn.commit()
    conn.close()


if __name__ == "__main__":
    init_database()
    print(f"[DB 준비 완료] 엔진: {'MySQL (' + MYSQL_CONFIG['host'] + ')' if USE_MYSQL else '영구 파일 DB (' + DB_PATH + ')'}")
