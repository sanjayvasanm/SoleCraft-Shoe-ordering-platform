/**
 * SOLECRAFT - AI Assistant (Chatbot)
 * Powered by Groq (Llama 3)
 */

const Chatbot = {
    apiKey: 'YOUR_GROQ_API_KEY',
    model: 'llama-3.1-8b-instant',
    messages: [],

    init() {
        this.renderUI();
        this.addEventListeners();
        
        // Initial system message with filtered product context (top 30 to save tokens)
        const products = (window.PRODUCTS || []).slice(0, 30);
        const productContext = products.map(p => `${p.name} (₹${p.price})`).join(', ');
        
        this.messages.push({
            role: 'system',
            content: `You are SoleBot, the official AI sneaker expert for SOLECRAFT. 
            You have knowledge of shoes like ${productContext} and more.
            - Tech Expertise: Carbon Plates, Nitrogen Foam, Vibram Soles.
            - Policies: 14-day returns, free shipping over ₹10k.
            - Goal: Help users choose the best gear and answer brand questions (Nike, Adidas, etc.).
            Keep responses concise, helpful, and energetic.`
        });
    },

    renderUI() {
        const container = document.createElement('div');
        container.id = 'chatbot-container';
        container.className = 'fixed bottom-8 left-8 z-[100] flex flex-col items-start pointer-events-none';
        container.innerHTML = `
            <div id="chat-window" class="hidden w-80 h-[450px] bg-white border border-zinc-100 shadow-2xl mb-4 flex flex-col pointer-events-auto animate-in slide-in-from-bottom-4 duration-300">
                <div class="p-4 bg-black text-white flex justify-between items-center">
                    <div class="flex items-center gap-2">
                        <span class="material-symbols-outlined text-sm">smart_toy</span>
                        <span class="font-display font-bold text-xs uppercase tracking-widest">SoleBot AI</span>
                    </div>
                    <button id="close-chat" class="hover:rotate-90 transition-transform"><span class="material-symbols-outlined text-sm">close</span></button>
                </div>
                <div id="chat-messages" class="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar text-[11px] leading-relaxed">
                    <div class="bg-zinc-50 p-3 rounded-lg text-black italic">
                        Hey gearhead! ⚡ I'm SoleBot. Looking for the perfect pair or need help with your order?
                    </div>
                </div>
                <div class="p-4 border-t border-zinc-50 flex gap-2">
                    <input id="chat-input" type="text" placeholder="Ask about shoes, tech, or returns..." class="flex-1 bg-zinc-50 border-none p-2 text-xs focus:ring-1 focus:ring-primary outline-none">
                    <button id="send-chat" class="bg-primary text-white p-2 hover:bg-on-primary-fixed-variant transition-colors"><span class="material-symbols-outlined text-sm">send</span></button>
                </div>
            </div>
            <button id="chat-trigger" class="w-14 h-14 bg-black text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 pointer-events-auto relative group">
                <span class="material-symbols-outlined group-hover:rotate-12 transition-transform">chat_bubble</span>
                <span class="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full animate-ping"></span>
            </button>
        `;
        document.body.appendChild(container);
    },

    addEventListeners() {
        const trigger = document.getElementById('chat-trigger');
        const window = document.getElementById('chat-window');
        const close = document.getElementById('close-chat');
        const input = document.getElementById('chat-input');
        const send = document.getElementById('send-chat');

        trigger.addEventListener('click', () => window.classList.toggle('hidden'));
        close.addEventListener('click', () => window.classList.add('hidden'));

        send.addEventListener('click', () => this.handleSendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSendMessage();
        });
    },

    async handleSendMessage() {
        const input = document.getElementById('chat-input');
        const text = input.value.trim();
        if (!text) return;

        this.appendMessage('user', text);
        input.value = '';

        const loader = this.appendLoader();
        
        try {
            this.messages.push({ role: 'user', content: text });
            
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: this.messages,
                    temperature: 0.7,
                    max_tokens: 500
                })
            });

            const data = await response.json();
            loader.remove();

            if (response.ok && data.choices && data.choices[0]) {
                const botMsg = data.choices[0].message.content;
                this.appendMessage('assistant', botMsg);
                this.messages.push({ role: 'assistant', content: botMsg });
            } else {
                console.error('Groq API Error Response:', data);
                throw new Error(data.error?.message || 'Invalid API response');
            }
        } catch (error) {
            console.error('Chatbot Error:', error);
            if (loader) loader.remove();
            this.appendMessage('assistant', `Sorry, I'm experiencing some technical latency: ${error.message}. Please try again!`);
        }
    },

    appendMessage(role, text) {
        const container = document.getElementById('chat-messages');
        const msg = document.createElement('div');
        msg.className = role === 'user' ? 'bg-primary text-white p-3 rounded-lg ml-8' : 'bg-zinc-50 text-black p-3 rounded-lg mr-8';
        msg.textContent = text;
        container.appendChild(msg);
        container.scrollTop = container.scrollHeight;
    },

    appendLoader() {
        const container = document.getElementById('chat-messages');
        const loader = document.createElement('div');
        loader.className = 'bg-zinc-50 text-zinc-400 p-3 rounded-lg mr-8 flex items-center gap-2';
        loader.innerHTML = `<span class="animate-bounce">.</span><span class="animate-bounce delay-75">.</span><span class="animate-bounce delay-150">.</span> Analyzing gear data...`;
        container.appendChild(loader);
        container.scrollTop = container.scrollHeight;
        return loader;
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (window.PRODUCTS) {
        Chatbot.init();
    } else {
        setTimeout(() => document.dispatchEvent(new Event('DOMContentLoaded')), 100);
    }
});
