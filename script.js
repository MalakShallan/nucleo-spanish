// القاموس: كلمات مستويات A1 و A2 فقط
const dictionary = [
    { "word": "hola", "translation": "مرحبا", "level": "A1", "example": "¡Hola! ¿Cómo estás?" },
    { "word": "adiós", "translation": "وداعا", "level": "A1", "example": "Dijo adiós y se fue." },
    { "word": "gracias", "translation": "شكرا", "level": "A1", "example": "Gracias por tu ayuda." },
    { "word": "casa", "translation": "منزل", "level": "A1", "example": "Mi casa es grande." },
    { "word": "comer", "translation": "يأكل", "level": "A1", "example": "Me gusta comer pizza." },
    { "word": "beber", "translation": "يشرب", "level": "A1", "example": "Debemos beber agua." },
    { "word": "feliz", "translation": "سعيد", "level": "A1", "example": "Estoy muy feliz hoy." },
    { "word": "difícil", "translation": "صعب", "level": "A2", "example": "Este examen es difícil." },
    { "word": "fácil", "translation": "سهل", "level": "A2", "example": "La tarea es fácil." },
    { "word": "viajar", "translation": "يسافر", "level": "A2", "example": "Me encanta viajar." },
    { "word": "trabajo", "translation": "عمل", "level": "A2", "example": "Mi trabajo es interesante." },
    { "word": "desarrollar", "translation": "يطور", "level": "B2", "example": "Vamos a desarrollar un proyecto." } // مثال لمستوى أعلى للفلترة
];

// معالجة النص: إزالة المسافات وتحويل الحروف لصغيرة وإزالة العلامات (tilde)
function normalizeWord(input) {
    return input.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// بناء خريطة البحث لسرعة الوصول
const dictionaryMap = new Map();
dictionary.forEach(entry => {
    dictionaryMap.set(normalizeWord(entry.word), entry);
});

// العناصر الأساسية في الصفحة
const wordInput = document.getElementById('wordInput');
const translateBtn = document.getElementById('translateBtn');
const resultContent = document.getElementById('resultContent');
const exampleContainer = document.getElementById('exampleContainer');

// دالة الترجمة
function performTranslation() {
    const rawInput = wordInput.value;
    if (!rawInput.trim()) return;

    const normalizedUserWord = normalizeWord(rawInput);
    const entry = dictionaryMap.get(normalizedUserWord);

    if (!entry) {
        showError("Palabra no encontrada", `“${rawInput}” no está en el diccionario.`);
        return;
    }

    const allowedLevels = ['A1', 'A2'];
    if (!allowedLevels.includes(entry.level)) {
        showError("Nivel no permitido", `“${rawInput}” es nivel ${entry.level}. Solo A1/A2.`);
        return;
    }

    showResult(entry);
}

// عرض النتيجة
function showResult(entry) {
    resultContent.innerHTML = `
        <div class="animate-result">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-b pb-4 mb-3">
                <div class="text-left">
                    <span class="text-2xl font-bold text-gray-800">${entry.word}</span>
                    <span class="ml-2 text-xs font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">${entry.level}</span>
                </div>
                <div class="text-right rtl" dir="rtl">
                    <div class="text-3xl font-semibold text-emerald-800">${entry.translation}</div>
                </div>
            </div>
        </div>
    `;
    
    if (entry.example) {
        exampleContainer.classList.remove('hidden');
        exampleContainer.innerHTML = `<p class="italic text-gray-600 text-sm">“${entry.example}”</p>`;
    }
}

// عرض رسالة خطأ
function showError(title, msg) {
    resultContent.innerHTML = `<h3 class="font-bold text-amber-700">${title}</h3><p class="text-sm text-gray-500">${msg}</p>`;
    exampleContainer.classList.add('hidden');
}

// تشغيل عند الضغط أو الزر
translateBtn.addEventListener('click', performTranslation);
wordInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') performTranslation(); });