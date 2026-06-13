/**
 * Lumia – Fine Jewellery Website
 * chatbot.js — Chatbot interactive behavior
 */

"use strict";

// Dữ liệu các câu hỏi mặc định và câu trả lời tương ứng
const faqs = {
    "Chất liệu trang sức là gì?": "Trang sức của chúng tôi được chế tác từ Bạc 925, Vàng 18K và Kim cương nhân tạo cao cấp, đảm bảo độ sáng bóng và bền bỉ.",
    "Chính sách bảo hành?": "Chúng tôi hỗ trợ làm sáng miễn phí trọn đời và bảo hành rơi rớt đá trong vòng 12 tháng đối với mọi sản phẩm.",
    "Thời gian giao hàng?": "Thời gian giao hàng tiêu chuẩn là 2-3 ngày làm việc đối với nội thành và 4-5 ngày đối với ngoại thành.",
    "Cách bảo quản trang sức?": "Nên tháo trang sức khi tắm hoặc chơi thể thao. Bảo quản trong hộp kín hoặc túi zip khi không sử dụng để tránh oxy hóa."
};

// Tin nhắn mặc định khi hỏi ngoài luồng có sẵn
const fallbackMessage = "Dạ, hiện tại hệ thống tự động chưa có thông tin cho câu hỏi này. Quý khách vui lòng để lại số điện thoại hoặc liên hệ trực tiếp qua Hotline 0901 234 567, nhân viên tư vấn sẽ liên hệ lại hỗ trợ bạn sớm nhất nhé!";

// Chờ DOM tải xong để tránh lỗi không tìm thấy phần tử
document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatBtn = document.getElementById('close-chat');
    const chatWindow = document.getElementById('chat-window');
    const quickRepliesContainer = document.getElementById('quick-replies');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');

    if (!toggleBtn || !chatbotContainer || !closeChatBtn || !chatWindow || !quickRepliesContainer || !chatInput || !sendBtn) {
        return;
    }

    // Đóng/Mở khung chat
    toggleBtn.addEventListener('click', () => {
        if (chatbotContainer.style.display === 'flex') {
            chatbotContainer.style.display = 'none';
        } else {
            chatbotContainer.style.display = 'flex';
            chatWindow.scrollTop = chatWindow.scrollHeight; // Cuộn xuống dưới cùng khi mở
        }
    });

    closeChatBtn.addEventListener('click', () => {
        chatbotContainer.style.display = 'none';
    });

    // Khởi tạo các nút câu hỏi mặc định
    function initQuickReplies() {
        quickRepliesContainer.innerHTML = ''; // Xóa trắng trước khi chèn
        for (let question in faqs) {
            let btn = document.createElement('button');
            btn.className = 'quick-btn';
            btn.innerText = question;
            btn.onclick = () => handleUserAction(question);
            quickRepliesContainer.appendChild(btn);
        }
    }

    // Thêm tin nhắn vào khung chat
    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;
        msgDiv.innerText = text;
        chatWindow.appendChild(msgDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight; // Tự động cuộn
    }

    // Xử lý khi người dùng chọn câu hỏi hoặc tự gõ hỗ trợ ngoài luồng
    function handleUserAction(text) {
        if (!text.trim()) return;

        // 1. Hiển thị câu hỏi của khách hàng
        appendMessage(text, 'user');
        chatInput.value = ''; 

        // Tạo hiệu ứng trễ phản hồi (0.5s) cho giống thực tế
        setTimeout(() => {
            const normalizedInput = text.trim().toLowerCase();
            let foundAnswer = false;

            // 2. Tìm kiếm câu hỏi trong danh sách mặc định
            for (let question in faqs) {
                if (question.toLowerCase() === normalizedInput) {
                    appendMessage(faqs[question], 'bot');
                    foundAnswer = true;
                    break;
                }
            }

            // 3. Thông báo liên hệ lại sau nếu là câu hỏi ngoài danh sách
            if (!foundAnswer) {
                appendMessage(fallbackMessage, 'bot');
            }
        }, 500);
    }

    // Sự kiện click nút Gửi
    sendBtn.addEventListener('click', () => {
        handleUserAction(chatInput.value);
    });

    // Sự kiện bấm Enter trong ô nhập
    chatInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            handleUserAction(chatInput.value);
        }
    });

    // Chạy khởi tạo danh sách nút bấm mặc định
    initQuickReplies();
});
