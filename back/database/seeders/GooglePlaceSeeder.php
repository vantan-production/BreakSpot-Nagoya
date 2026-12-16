<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class GooglePlaceSeeder extends Seeder
{
    /**
     * サンプルの店舗を、名古屋に実在する支店の Place ID につなぐ。
     */
    public function run(): void
    {
        $placeIds = [
            1 => 'ChIJua9OPgB3A2AREk-XBTarTxM', // コメダ珈琲 名古屋駅前店 → 名駅四丁目店
            2 => 'ChIJeUhI_NNxA2ARSBP5UM663A0', // 味噌カツの矢場とん → 矢場町本店
            3 => 'ChIJBxqgmd12A2ARxMJ-Y9OzyPQ', // スターバックス 名古屋ミッドランド店 → 名駅地下街 サンロード店
            4 => 'ChIJo_LRKtJwA2ARzVQBOurknXQ', // ひつまぶし 備長 → ラシック店
            5 => 'ChIJ_b1H2HV3A2ARM1ZUBuk0Rxw', // コンパル サンロード店
            6 => 'ChIJnSQg-8J3A2ARnoXY0-p9Vec', // ドトールコーヒー 名古屋駅店 → 広小路口店
            7 => 'ChIJ1Ys3D3hxA2ARY2drZL2dNis', // ブルーシール 名古屋店 → 名古屋栄
            8 => 'ChIJ08emzSl3A2AR5frj-Jja_Mg', // カフェ・ド・クリエ 名古屋店 → 広小路伏見店
            9 => 'ChIJe5qk9LB3A2ARJ6-Hk_YkUVo', // エクセルシオール カフェ 名古屋 → 名駅サンロード店
            10 => 'ChIJ3eUSetBwA2AR-7gZAV6Ljws', // カフェ・ベローチェ 名古屋駅前店 → 栄四丁目広小路通店
            11 => 'ChIJpXW21th3A2ARNP9BddEOly4', // いこい珈琲
            12 => 'ChIJKSqedyd3A2ARV5vG9j2C0yo', // ブチョーコーヒー
            13 => 'ChIJpc7C38J2A2ARvw8UyhUnPhU', // ハセ珈琲店
            14 => 'ChIJheS7-tp3A2ARbL4VBE3HZ-w', // 喫茶 ボン・ヴォヤージュ
            15 => 'ChIJ2W9jvdNwA2ARKl9m-368YXU', // 珈琲だけの店 びぎん
            16 => 'ChIJD4edI9RwA2ARr6_AquUJweQ', // 西原珈琲店 栄店
            17 => 'ChIJPbvLSyl3A2ARnGKyZO7YKDw', // 珈琲処カラス
            18 => 'ChIJ75UdoKt3A2AR2s1j5yzSBHc', // 伏見町POPEYE
            19 => 'ChIJe33z4op3A2ARlSYy6vbNDYk', // STILL THINKING COFFEE
            20 => 'ChIJ_QLVaABxA2ARkcVging2NK4', // トワイライトコーヒー 大須
            21 => 'ChIJ__8Pt8twA2ARifRyZa1FHTM', // CAFE TOLAND
            22 => 'ChIJQfta5zJ3A2AR-E8I-LrGBz0', // カンノンコーヒー 大須店
            23 => 'ChIJFfzwENVwA2ARab2ahkdTmkQ', // 天下一品 名古屋店 → 名古屋錦店
            24 => 'ChIJtdC6Sy13A2ARtKXjNDns6Xg', // 一風堂 名古屋店 → 名古屋本店
            25 => 'ChIJq8bRD15xA2AR2Io8zD0-C_k', // おたる政寿司 栄店
            26 => 'ChIJo_LRKtJwA2ARNQkU28mFmHI', // 鳥開 名古屋店 → 栄ラシック店
            27 => 'ChIJaxNKXwB3A2ARgL8Jm6Ghnew', // 世界の山ちゃん 名古屋店 → 伏見名古屋観光ホテル店
            28 => 'ChIJGbVJGuZ2A2ARZ4kQ4Y5X5cQ', // きしめん よしだ 名古屋店 → エスカ店
            29 => 'ChIJg5brhIJ3A2ARAHG5tL_q1pI', // うなぎ 四代目 菊川 名古屋店 → ミッドランドスクエア名古屋本店
            30 => 'ChIJmbAUdQB3A2ARVMWCzkjH8-8', // とんかつ 矢場とん 名古屋店 → 名古屋駅三井ビル北館店
            31 => 'ChIJIYRMprx3A2ARFh53JcMR3fs', // 天下一品 名古屋駅前店 → 名古屋伏見店
            32 => 'ChIJT5O-UedxA2AR1ATmmDx1OPU', // 焼肉 牛角 名古屋店 → 名古屋栄店
            33 => 'ChIJOxA_DARxA2ARcvcvIfSch4g', // 居酒屋 魚民 名古屋店 → 大曽根駅前店
            34 => 'ChIJxQtEmd12A2ARQK62eNO0tZM', // カレー ココイチ 名古屋店 → 名駅サンロード店
            35 => 'ChIJhx3LD5VwA2ARhIFq0_JThR0', // うどん はなまる 名古屋店 → イオンタウン千種店
            36 => 'ChIJKRbW-id3A2ARtulBhUK6NxI', // パスタ サイゼリヤ 名古屋店 → テラッセ納屋橋店
            37 => 'ChIJoZsS6cF3A2ARqNc_h6tFq2E', // 中華料理 バーミヤン 名古屋店 → 水主町店
            38 => 'ChIJ54F_SEJxA2AREV3pI90QWwU', // ステーキ いきなり 名古屋店 → 名古屋大須店
            39 => 'ChIJRVEGXIZ5A2ARc-lBgwr-IZ0', // お好み焼き 千房 名古屋店 → みなとアクルス支店
            40 => 'ChIJeZsgVdVwA2ARqjqofZrto8Q', // 地鶏料理ともつ鍋 一八 栄錦店
        ];

        foreach ($placeIds as $shopId => $placeId) {
            DB::table('shops')->where('id', $shopId)->update(['google_place_id' => $placeId]);
        }
    }
}
