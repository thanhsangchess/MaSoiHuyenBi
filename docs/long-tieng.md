# Lồng tiếng người quản trò

File MP3 nằm trong `public/assets/long-tieng/`, mã phát tiếng ở `public/long-tieng.js`.
Muốn thay giọng, chỉ cần thu lại đúng câu và ghi đè file cùng tên.

| File | Lời đọc |
| --- | --- |
| bat-dau | Trò chơi bắt đầu. Hãy xem thẻ của bạn, và giữ thật kín bí mật này. |
| dem-1 | Đêm buông xuống. Cả làng, hãy nhắm mắt lại. |
| dem-2 | Màn đêm lại bao trùm ngôi làng. Mọi người, hãy đi ngủ. |
| goi-cupid | Cupid ơi, dậy đi. Hãy ghép đôi hai người. |
| goi-guard | Bảo vệ ơi, dậy đi. Đêm nay bạn sẽ che chở cho ai? |
| goi-wolf | Ma Sói ơi, dậy đi. Hãy chọn con mồi của đêm nay. |
| goi-seer | Tiên tri ơi, dậy đi. Bạn muốn soi ai? |
| goi-hunter | Thợ săn ơi, dậy đi. Hãy chọn mục tiêu cho phát súng cuối cùng. |
| goi-witch | Phù thủy ơi, dậy đi. Bạn sẽ cứu người, hay dùng thuốc độc? |
| goi-hypnotist | Thôi miên ơi, dậy đi. Ai sẽ rơi vào cơn mê đêm nay? |
| sang-co-nguoi-mat | Trời sáng rồi. Đêm qua, có người đã không qua khỏi. Cả làng hãy cùng thảo luận. |
| sang-binh-yen | Trời sáng rồi. Đêm qua là một đêm bình yên. Cả làng hãy cùng thảo luận. |
| bo-phieu | Đã đến giờ bỏ phiếu. Bạn nghi ngờ ai là Sói? |
| khong-xet-xu | Không ai bị đưa ra xét xử. |
| xet-xu | Phiên xét xử bắt đầu. Giết, hay không giết? |
| duoc-tha | Dân làng đã tha cho người bị xét xử. |
| bi-treo-co | Dân làng đã quyết định. Một người phải rời khỏi ngôi làng. |
| thang-village | Bình minh đã trở lại. Phe Làng chiến thắng! |
| thang-wolf | Bóng tối nuốt chửng ngôi làng. Phe Sói chiến thắng! |
| thang-fool | Cả làng đã mắc lừa. Thằng Ngố chiến thắng! |
| thang-hypnotist | Tất cả đã chìm vào cơn mê. Thôi Miên chiến thắng! |

Câu `goi-*` chỉ phát trên máy của người giữ vai đó. Game không báo cho cả phòng biết đang đến lượt vai nào,
nên đọc to cho mọi người sẽ làm lộ vai nào đã bị loại.

Giọng đọc tạo bằng MiniMax speech-2.8-hd, giọng `English_expressive_narrator`, `language_boost` là Vietnamese, tốc độ 0.95 (riêng `dem-1` là 0.9).
