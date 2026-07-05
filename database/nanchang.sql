-- ============================================================
--  Discover Nanchang City - Database Setup Script
--  Course: University Web Development Team Project
--  Database: MySQL 5.7+ / 8.0+
--
--  How to use:
--    1. Open MySQL client / Workbench / command line
--    2. Run:  source nanchang.sql;
--       (or copy-paste the whole file into your MySQL client)
--    3. This will create the database, the two required tables,
--       and insert starter data so the site works immediately.
-- ============================================================

-- 1. Create the database
CREATE DATABASE IF NOT EXISTS nanchang_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE nanchang_db;

-- ------------------------------------------------------------
-- 2. Table: nanchang_scenery
--    Stores information about Nanchang's famous scenic spots.
-- ------------------------------------------------------------
DROP TABLE IF EXISTS nanchang_scenery;
CREATE TABLE nanchang_scenery (
    id            INT AUTO_INCREMENT PRIMARY KEY,          -- unique spot id
    name          VARCHAR(100)  NOT NULL,                  -- scenic spot name
    introduction  TEXT          NOT NULL,                  -- description / history
    address       VARCHAR(200)  NOT NULL,                  -- physical address
    opening_time  VARCHAR(100)  NOT NULL,                  -- e.g. "08:00 - 18:00"
    ticket_price  VARCHAR(50)   NOT NULL,                  -- e.g. "Free" / "¥50"
    image_url     VARCHAR(255)  DEFAULT NULL,               -- picture link
    created_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ------------------------------------------------------------
-- 3. Table: nanchang_food
--    Stores information about Nanchang's local specialty food.
-- ------------------------------------------------------------
DROP TABLE IF EXISTS nanchang_food;
CREATE TABLE nanchang_food (
    id             INT AUTO_INCREMENT PRIMARY KEY,          -- unique food id
    name           VARCHAR(100)  NOT NULL,                  -- dish name
    feature        VARCHAR(200)  NOT NULL,                  -- short highlight/tag
    taste          VARCHAR(100)  NOT NULL,                  -- taste profile e.g. "Spicy, savory"
    introduction   TEXT          NOT NULL,                  -- description / origin story
    recommend_shop VARCHAR(150)  DEFAULT NULL,               -- recommended restaurant
    image_url      VARCHAR(255)  DEFAULT NULL,               -- picture link
    created_at     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ------------------------------------------------------------
-- 4. Seed data: Scenic Spots
-- ------------------------------------------------------------
INSERT INTO nanchang_scenery (name, introduction, address, opening_time, ticket_price, image_url) VALUES
('Tengwang Pavilion (滕王阁)',
 'One of the Three Great Towers of southern China, first built in 653 AD by Li Yuanying, the Prince of Teng. Famous for the classical prose "Preface to the Tengwang Pavilion" by Wang Bo. The current building was rebuilt in 1989 and offers a panoramic view of the Gan River.',
 'No. 58 Fangzhi Road, Xihu District, Nanchang',
 '07:30 - 18:00',
 '¥65',
 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800'),

('Bayi Uprising Memorial Hall (八一起义纪念馆)',
 'A memorial museum commemorating the Nanchang Uprising of August 1, 1927, regarded as the founding event of the Chinese People\'s Liberation Army. Nanchang is therefore known as the "City of Military Founding" (军旗升起的地方).',
 'No. 380 Zhongshan Road, Donghu District, Nanchang',
 '09:00 - 17:00 (Closed on Mondays)',
 'Free',
 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?w=800'),

('Shengjin Pagoda (绳金塔)',
 'A Tang-dynasty Buddhist pagoda originally built in 806 AD, named after four iron ropes, a gold-thread box, and a scroll of sutras found buried beneath the foundation. The surrounding Shengjin Tower Historical & Cultural Block is a lively night-food and shopping street.',
 'Shengjin Tower Street, Xihu District, Nanchang',
 '08:30 - 21:30',
 '¥20 (Pagoda) / Free (Street)',
 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800'),

('Wanshou Palace Historical Block (万寿宫历史文化街区)',
 'A restored Ming-and-Qing-style historic district built around the original Wanshou Palace temple site. Today it is Nanchang\'s trendiest cultural block, combining traditional Gan-style architecture with modern shops, teahouses, and street performances.',
 'Yongshu Road, Donghu District, Nanchang',
 '10:00 - 22:00',
 'Free',
 'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?w=800'),

('Bayi Square (八一广场)',
 'The central square of Nanchang and a symbol of the city, marked by the towering Bayi Nanchang Uprising Memorial Tower. A popular gathering spot for locals, especially in the evening when the fountains and lights are on.',
 'Bayi Avenue, Donghu District, Nanchang',
 '24 hours (open square)',
 'Free',
 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800');

-- ------------------------------------------------------------
-- 5. Seed data: Local Food
-- ------------------------------------------------------------
INSERT INTO nanchang_food (name, feature, taste, introduction, recommend_shop, image_url) VALUES
('Nanchang Mixed Noodles (拌粉)',
 'Nanchang\'s most iconic breakfast dish, eaten daily by locals',
 'Savory, slightly spicy, tangy',
 'Thin rice noodles tossed with soy sauce, chili oil, sesame paste, peanuts, and pickled beans, usually served with a side of soybean soup. Considered the "soul of Nanchang breakfast."',
 'Laoganma Rice Noodle (老干妈瓦罐汤拌粉店)',
 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800'),

('Clay Pot Soup (瓦罐汤)',
 'Slow-simmered in small clay pots over charcoal for hours',
 'Rich, mellow, delicately fragrant',
 'A traditional Nanchang soup slow-cooked in individual clay jars, often with ingredients like pigeon, lotus root, or mushroom. Stacked charcoal stoves lined with dozens of little pots are a familiar street scene in the city.',
 'Zhou Family Clay Pot Soup (周记瓦罐汤)',
 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800'),

('Sugar Cake (糖糕)',
 'A crispy fried street snack, sweet and golden',
 'Sweet, crispy outside, soft inside',
 'A deep-fried glutinous rice cake filled with sweet bean paste or sugar, popular as a street-side snack across old Nanchang neighborhoods.',
 'Shengjin Tower Snack Street stalls',
 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800'),

('Artemisia Fried Bacon (蒿子粑炒腊肉)',
 'A seasonal Jiangxi specialty combining wild herbs and cured pork',
 'Savory, slightly smoky, herbal aroma',
 'Rice cakes made from wild artemisia (mugwort) leaves, stir-fried together with home-cured bacon. A traditional Jiangxi farmhouse dish especially popular in spring.',
 'Jiangxi Farmhouse Restaurant (江西农家菜馆)',
 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800'),

('Nanchang Boiled Skewers (瓦罐煨汤/南昌拌粉配烫菜)',
 'Late-night street food culture, pick-and-choose skewer bar',
 'Spicy, savory, customizable',
 'Skewers of vegetables, meat, and tofu products boiled in a seasoned broth and tossed in chili and sesame sauce — a favorite Nanchang late-night snack found along night-market streets.',
 'Bayi Square Night Market',
 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800');

-- ------------------------------------------------------------
-- Done! Verify with:
--   SELECT * FROM nanchang_scenery;
--   SELECT * FROM nanchang_food;
-- ------------------------------------------------------------
