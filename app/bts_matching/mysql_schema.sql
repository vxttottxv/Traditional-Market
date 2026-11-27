-- =====================================================================
-- 이음(IEUM) MySQL 전용 전체 데이터베이스 스키마 (회원 · 가게 · 성향 · 문항)
-- 다른 기기에서 로그인해도 회원 계정과 모든 시장 기록(도장깨기·가계부·일기·찜·BTS 결과)이
-- 초기화되지 않고 영구 유지되도록 member 테이블에 계정 및 동기화 데이터를 저장합니다.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS ieum_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ieum_db;

-- 1. 회원(member) 테이블 (이용자 & 상인 계정 + 기기 간 데이터 동기화 JSON)
CREATE TABLE IF NOT EXISTS member (
  member_id       INT PRIMARY KEY AUTO_INCREMENT,
  login_id        VARCHAR(50) NOT NULL UNIQUE,   -- 로그인 아이디 (중복 불가)
  password_hash   VARCHAR(128) NOT NULL,         -- 암호화(SHA-256)된 비밀번호
  nickname        VARCHAR(50) NOT NULL,          -- 이용자 닉네임 또는 사장님 성함
  role            ENUM('customer','merchant') NOT NULL DEFAULT 'customer',
  store_id        INT DEFAULT NULL,              -- 상인일 경우 본인 가게 store_id
  user_data_json  LONGTEXT,                      -- 찜, 도장깨기, 가계부, 일기장, 기록장, BTS 결과 동기화 데이터
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. 전통시장 상인 가게(store) 테이블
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
  is_hidden    BOOLEAN DEFAULT FALSE
);

-- 3. 8가지 성향 유형 테이블 (초기 데이터 8행)
CREATE TABLE IF NOT EXISTS personality_type (
  type_code      CHAR(3) PRIMARY KEY,
  customer_name  VARCHAR(50) NOT NULL,
  merchant_name  VARCHAR(50) NOT NULL,
  description    TEXT
);

-- 4. 테스트 문항 테이블 (손님용 9 + 상인용 9 = 18행)
CREATE TABLE IF NOT EXISTS test_question (
  question_id  INT PRIMARY KEY AUTO_INCREMENT,
  audience     ENUM('customer','merchant') NOT NULL,
  q_order      INT NOT NULL,
  axis         CHAR(1) NOT NULL,
  question     VARCHAR(200) NOT NULL,
  option_a     VARCHAR(100) NOT NULL,
  option_b     VARCHAR(100) NOT NULL,
  UNIQUE KEY uq_audience_order (audience, q_order)
);

-- 5. 상인 성향 테이블 (가게 1곳당 1행)
CREATE TABLE IF NOT EXISTS merchant_personality (
  store_id     INT PRIMARY KEY,
  type_code    CHAR(3) NOT NULL,
  score_a      TINYINT NOT NULL,
  score_b      TINYINT NOT NULL,
  score_c      TINYINT NOT NULL,
  is_visible   BOOLEAN DEFAULT TRUE,
  tested_at    DATETIME NOT NULL,
  FOREIGN KEY (store_id)  REFERENCES store(store_id),
  FOREIGN KEY (type_code) REFERENCES personality_type(type_code)
);
