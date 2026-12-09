# Memorall: hồ sơ nộp Unikorn

Viết lại theo blader/humanizer, dựa trên bản 0.5.53 trên Chrome Web Store. Khi 0.5.54 lên store thì thêm "và trò chuyện giọng nói rảnh tay" vào phần Studio. Khi deploy lại bản web thì bỏ cụm "nhưng chưa có MemonOS".

Giới hạn của form: slogan 70 ký tự, mô tả 4.000 ký tự, tối đa 6 ảnh, tối đa 5 tag. Trình soạn thảo không có blockquote và không nhúng được ảnh. Unikorn chuyển mọi ảnh tải lên thành WebP tĩnh nên GIF không chạy trong gallery.

## Tên sản phẩm
Memorall

## Tagline
Cho AI agent một chiếc máy tính ngay trong trình duyệt

## Mô tả ngắn
Agent có desktop riêng trong trình duyệt, tự duyệt web, viết file, chạy lệnh. Bạn ngồi xem và giành lại chuột lúc nào cũng được.

## Mô tả sản phẩm

Memorall là extension Chrome và Edge, mở một màn hình desktop riêng cho AI agent ngay trong trình duyệt. Bạn giao việc rồi ngồi xem agent tự mở web, viết file, chạy lệnh trong Terminal và tick từng đầu việc trong checklist. Thấy nó đi sai hướng thì bấm Tiếp quản, chuột về tay bạn, agent đứng đợi đến khi bạn trả máy.

👉 **[Cài từ Chrome Web Store](https://chromewebstore.google.com/detail/memorall/kcienfpnencfkniagcjlpaehofblfhab)** rồi giao thử một việc bạn đang lười làm.

Miễn phí, mã nguồn mở MIT, không cần tài khoản, có giao diện tiếng Việt. Muốn xem nó chạy thì [đây là một đoạn GIF](https://raw.githubusercontent.com/zrg-team/memorall/main/docs/assets/demo-memonos.gif). Trong GIF mình cho model chạy theo kịch bản để dễ quay, còn cửa sổ, trang web, file và lệnh đều thật.

### 💡 Vài việc có thể giao thử

📰 Yêu cầu trong GIF là lấy 5 tin đầu trang Hacker News, ghi vào ~/news/digest.md. Agent lập checklist bốn mục, đọc trang trong Browser, viết file trong Editor, rồi `cat` lại trong Terminal để kiểm tra.

📄 Đưa nó một link arXiv kiểu /pdf/2610.32253, không có đuôi file, nó vẫn nhận ra đó là PDF, tải về và đọc phần chữ bên trong.

📊 Nhờ thêm một cột tỉ lệ tăng trưởng vào file .xlsx thì agent sửa đúng file bạn đang mở trong Spreadsheet. Với .docx, .pptx, PDF và Whiteboard cũng vậy.

💻 Bảo nó dựng một app Vite nhỏ, nó chạy `npm` trong Terminal, server lên thì app hiện trong một tab Browser. Việc code dài hơi có pi code và fx chạy trong cửa sổ riêng.

### 🎯 Nó giải quyết chuyện gì

Việc của bạn nằm trong các tab, chatbot nằm ở một tab khác, nên cứ copy qua copy lại rồi tự làm nốt. Muốn agent làm thay thì thường phải dựng server hoặc mua thêm một chiếc máy, và nó làm sai chỗ nào bạn chỉ biết khi đã xong.

### 🧰 Bên trong có gì

🖥️ Phần desktop (MemonOS) có Browser, Files, Editor, Tasks, Scheduler và một Terminal có sẵn node, npm, Python, git, ffmpeg. Có thể bắt nó hỏi trước khi gửi form, cài package hay xóa file (máy này không có thùng rác, xóa là mất).

💬 Trên website bạn đang đọc, chuột phải là mở được khung chat, kèm đoạn bôi đen, cả trang hoặc ảnh chụp. Bật Co-agent thì agent đọc trang cùng bạn, cuộn tới đúng chỗ rồi chỉ cho bạn xem, nút nào an toàn nó tự bấm.

🎨 Studio có tạo ảnh, tách nền, OCR cho PDF scan, tạo nhạc và đọc văn bản. Đang xem webinar tiếng Anh thì chuột phải để chép lời cả tab, có bản dịch tiếng Việt chạy song song, xong lấy bản tóm tắt hoặc xuất file. Agent còn dựng được video và xuất MP4.

🧠 Trang web, PDF, Excel, ghi chú bạn đã lưu sẽ thành knowledge graph theo chủ đề, có dẫn nguồn. Mỗi agent còn có file Memory.md, đầu mỗi cuộc chat nó đọc lại.

🤖 Muốn agent của riêng mình thì tả một câu trong wizard là có bản nháp. Có sẵn 256 skill, MCP, agent con, và câu trả lời có thể là biểu đồ, bảng, nút bấm được. Model tùy bạn, chạy trên máy bằng WebLLM, Wllama, Transformers.js, hoặc nối OpenAI, OpenRouter, Ollama, LM Studio.

🔐 Extension xin quyền đọc trang khi cần, mở và gom tab, chép lời tab.

### 👥 Hợp với ai

Nhà nghiên cứu và analyst đọc hàng chục paper cho một đề tài, vài tuần sau vẫn cần hỏi lại thì hợp nhất. Developer có sẵn Terminal, git, coding agent và MCP mà không phải dựng server, còn người làm văn phòng có Excel, Word, slide và bản chép lời các cuộc họp online. Luật sư, kế toán, nhân sự cầm tài liệu nhạy cảm thì chọn model chạy trên máy.

Model chạy trên máy cũng cần RAM và GPU kha khá 😅

### ⚡ Khác gì extension AI khác

Phần lớn extension AI là một khung chat cạnh trang web, còn các agent có máy tính riêng thường chạy trên cloud. Máy của Memorall nằm trong trình duyệt bạn đang mở. Dữ liệu lưu trên máy bạn, chỉ đi ra ngoài khi bạn dùng model qua API hoặc nối dịch vụ khác. Code mở nên ai muốn kiểm tra đều đọc được.

### 🚀 Bắt đầu thế nào

1. Cài từ [Chrome Web Store](https://chromewebstore.google.com/detail/memorall/kcienfpnencfkniagcjlpaehofblfhab), Edge dùng cùng link.
2. Chọn model ở màn hình đầu tiên. OpenRouter miễn phí có hướng dẫn từng bước, hoặc tải một model chạy trên máy, hoặc dán API key sẵn có (mã hóa bằng passkey của bạn).
3. Vào Tác nhân, bật MemonOS Bot, giao luôn việc Hacker News ở trên, rồi mở tab Máy tính để xem nó làm.

[Bản web](https://zrg-team.github.io/memorall/studio/) không cần cài nhưng chưa có MemonOS, còn bản desktop cho Windows, macOS, Linux phải tự build từ [mã nguồn](https://github.com/zrg-team/memorall).

Thử xong thấy dở chỗ nào thì ghi vào Feedback nhé.

## Công nghệ và thẻ
- Công nghệ: React, LangChain, LangGraph, WebAssembly, TypeScript, Tauri
- Thẻ: agent ai, free, local llm, byok, open source
- Màu chủ đạo: cyan

## Liên kết
- Trang chủ: https://zrg-team.github.io/memorall/
- Dùng thử trên web: https://zrg-team.github.io/memorall/studio/
- Chrome Web Store: https://chromewebstore.google.com/detail/memorall/kcienfpnencfkniagcjlpaehofblfhab
- GitHub: https://github.com/zrg-team/memorall
- Chính sách riêng tư: https://zrg-team.github.io/memorall/privacy_policy.html
- Video giới thiệu (YouTube): https://www.youtube.com/watch?v=lpUn5CoNvag
- Demo MemonOS (GIF): https://raw.githubusercontent.com/zrg-team/memorall/main/docs/assets/demo-memonos.gif
