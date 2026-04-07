// ============================================================
// ПОЛНАЯ БАЗА ДАННЫХ РЕЦЕПТОВ Simple Coffee
// Напитки + Еда + Десерты + Выпечка + Каши
// Данные из официальных таблиц КБЖУ
// ============================================================

const recipes = [
    // ==================== НАПИТКИ ====================
    // Эспрессо и кофе
    { id: 1, name: "Эспрессо", category: "drink", imageType: "espresso", ingredients: "Кофе зерновой, вода", recipe: "Пролив 50 мл через 9-10 г кофе", kcal: 1.32, protein: 0, fat: 0.1, carbs: 0, weight: "50 мл" },
    { id: 2, name: "Эспрессо с молоком", category: "drink", imageType: "espresso", ingredients: "Кофе зерновой, вода, молоко 3.2%", recipe: "Эспрессо 50 мл + молоко 50 мл", kcal: 49.32, protein: 2.4, fat: 2.7, carbs: 3.8, weight: "100 мл" },
    { id: 3, name: "Эспрессо со сливками 10%", category: "drink", imageType: "espresso", ingredients: "Кофе зерновой, вода, сливки 10%", recipe: "Эспрессо 50 мл + сливки 50 мл", kcal: 95.72, protein: 2.1, fat: 8.1, carbs: 3.6, weight: "100 мл" },
    { id: 4, name: "Эспрессо Актив", category: "drink", imageType: "espresso", ingredients: "Кофе зерновой, вода, мёд, лимонный сок", recipe: "Эспрессо 50 мл + мёд + лимонный сок", kcal: 40.12, protein: 0.3, fat: 0.1, carbs: 8.6, weight: "60 мл" },
    { id: 5, name: "Эспрессо Кон Панна", category: "drink", imageType: "espresso", ingredients: "Кофе зерновой, вода, взбитые сливки", recipe: "Эспрессо 50 мл + шапка взбитых сливок", kcal: 61.92, protein: 0.3, fat: 5.5, carbs: 2.8, weight: "80 мл" },
    { id: 6, name: "Американо", category: "drink", imageType: "black_coffee", ingredients: "Кофе зерновой, вода", recipe: "Двойной эспрессо 36 мл + 114 мл горячей воды", kcal: 1.32, protein: 0, fat: 0.1, carbs: 0, weight: "150 мл" },
    { id: 7, name: "Большой Американо", category: "drink", imageType: "black_coffee", ingredients: "Кофе зерновой, вода", recipe: "Двойной эспрессо 36 мл + 264 мл горячей воды", kcal: 2.64, protein: 0.1, fat: 0.2, carbs: 0, weight: "300 мл" },
    { id: 8, name: "Аэрокано", category: "drink", imageType: "black_coffee", ingredients: "Вода, кофе зерновой, сахарный сироп", recipe: "Двойной эспрессо + сироп + интенсивная аэрация", kcal: 73.8, protein: 0.1, fat: 0.2, carbs: 18, weight: "300 мл" },
    { id: 9, name: "Фильтр-Кофе", category: "drink", imageType: "black_coffee", ingredients: "Кофе зерновой, вода", recipe: "Кемекс или пуровер: 18 г кофе на 300 мл воды", kcal: 0.99, protein: 0.03, fat: 0.09, carbs: 0.015, weight: "220 мл" },
    { id: 10, name: "Большой Фильтр-Кофе", category: "drink", imageType: "black_coffee", ingredients: "Кофе зерновой, вода", recipe: "Кемекс или пуровер: 30 г кофе на 500 мл воды", kcal: 1.98, protein: 0.06, fat: 0.18, carbs: 0.03, weight: "440 мл" },
    { id: 11, name: "Кофе по-Венски", category: "drink", imageType: "black_coffee", ingredients: "Кофе зерновой, вода, сливки 10%, шоколад, ванильный сахар, апельсиновый сироп, корица, цедра, взбитые сливки", recipe: "Американо + шоколад + сливки + украшения", kcal: 434.82, protein: 5.9, fat: 28.2, carbs: 36.5, weight: "300 мл" },

    // Капучино и производные
    { id: 12, name: "Капучино", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, молоко 3.2%", recipe: "Двойной эспрессо 36 мл + 144 мл вспененного молока", kcal: 108.6, protein: 5.4, fat: 5.8, carbs: 8.5, weight: "180 мл" },
    { id: 13, name: "Большой Капучино", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, молоко 3.2%", recipe: "Двойной эспрессо 36 мл + 324 мл вспененного молока", kcal: 181.3, protein: 9, fat: 9.7, carbs: 14.1, weight: "360 мл" },
    { id: 14, name: "Капучино с сиропом", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, молоко 3.2%, сироп", recipe: "Капучино + 10-15 г сиропа", kcal: 141.32, protein: 5.5, fat: 5.9, carbs: 16.6, weight: "180 мл" },
    { id: 15, name: "Большой Капучино с сиропом", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, молоко 3.2%, сироп", recipe: "Большой капучино + 15-20 г сиропа", kcal: 213.98, protein: 9.1, fat: 9.8, carbs: 22.3, weight: "360 мл" },
    { id: 16, name: "Капучино с банановым молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, банановое молоко", recipe: "Двойной эспрессо + 144 мл бананового молока", kcal: 105.06, protein: 5.4, fat: 3.3, carbs: 13.2, weight: "180 мл" },
    { id: 17, name: "Большой Капучино с банановым молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, банановое молоко", recipe: "Двойной эспрессо + 324 мл бананового молока", kcal: 175.32, protein: 9, fat: 5.5, carbs: 21.9, weight: "360 мл" },
    { id: 18, name: "Капучино с миндальным молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, миндальное молоко", recipe: "Двойной эспрессо + 144 мл миндального молока", kcal: 43.86, protein: 0.9, fat: 2.2, carbs: 4.7, weight: "180 мл" },
    { id: 19, name: "Большой Капучино с миндальным молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, миндальное молоко", recipe: "Двойной эспрессо + 324 мл миндального молока", kcal: 73.32, protein: 1.5, fat: 3.7, carbs: 7.8, weight: "360 мл" },
    { id: 20, name: "Капучино с кокосовым молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, кокосовое молоко", recipe: "Двойной эспрессо + 144 мл кокосового молока", kcal: 60.06, protein: 2.7, fat: 2.6, carbs: 6, weight: "180 мл" },
    { id: 21, name: "Большой Капучино с кокосовым молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, кокосовое молоко", recipe: "Двойной эспрессо + 324 мл кокосового молока", kcal: 100.32, protein: 4.5, fat: 4.3, carbs: 9.9, weight: "360 мл" },
    { id: 22, name: "Капучино с безлактозным молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, безлактозное молоко 3.5%", recipe: "Двойной эспрессо + 144 мл безлактозного молока", kcal: 112.26, protein: 5.4, fat: 6.4, carbs: 8.5, weight: "180 мл" },
    { id: 23, name: "Большой Капучино с безлактозным молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, безлактозное молоко 3.5%", recipe: "Двойной эспрессо + 324 мл безлактозного молока", kcal: 187.32, protein: 9, fat: 10.6, carbs: 14.1, weight: "360 мл" },
    { id: 24, name: "Мокачино", category: "drink", imageType: "mocha", ingredients: "Кофе зерновой, вода, молоко 3.2%, горький шоколад, молочный шоколад", recipe: "Капучино + шоколад", kcal: 163.6, protein: 6.2, fat: 9.6, carbs: 12.6, weight: "180 мл" },
    { id: 25, name: "Большой Мокачино", category: "drink", imageType: "mocha", ingredients: "Кофе зерновой, вода, молоко 3.2%, горький шоколад, молочный шоколад", recipe: "Большой капучино + шоколад", kcal: 291.3, protein: 10.6, fat: 17.2, carbs: 22.3, weight: "360 мл" },

    // Flat White
    { id: 26, name: "Flat White", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, молоко 3.2%", recipe: "Двойной эспрессо 36 мл + 184 мл молока, тонкая микропенка", kcal: 109.3, protein: 5.4, fat: 5.9, carbs: 8.5, weight: "220 мл" },
    { id: 27, name: "Большой Flat White", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, молоко 3.2%", recipe: "Двойной эспрессо 36 мл + 404 мл молока", kcal: 218.64, protein: 10.9, fat: 11.8, carbs: 17, weight: "440 мл" },
    { id: 28, name: "Flat White с банановым молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, банановое молоко", recipe: "Двойной эспрессо + 184 мл бананового молока", kcal: 105.72, protein: 5.4, fat: 3.4, carbs: 13.2, weight: "220 мл" },
    { id: 29, name: "Flat White с миндальным молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, миндальное молоко", recipe: "Двойной эспрессо + 184 мл миндального молока", kcal: 44.52, protein: 0.9, fat: 2.3, carbs: 4.7, weight: "220 мл" },
    { id: 30, name: "Flat White с кокосовым молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, кокосовое молоко", recipe: "Двойной эспрессо + 184 мл кокосового молока", kcal: 60.72, protein: 2.7, fat: 2.6, carbs: 6, weight: "220 мл" },
    { id: 31, name: "Flat White с безлактозным молоком", category: "drink", imageType: "cappuccino", ingredients: "Кофе зерновой, вода, безлактозное молоко 3.5%", recipe: "Двойной эспрессо + 184 мл безлактозного молока", kcal: 112.92, protein: 5.4, fat: 6.4, carbs: 8.5, weight: "220 мл" },

    // Латте
    { id: 32, name: "Латте", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, молоко 3.2%", recipe: "Двойной эспрессо 36 мл + 184 мл молока", kcal: 108.6, protein: 5.4, fat: 5.8, carbs: 8.5, weight: "220 мл" },
    { id: 33, name: "Большой Латте", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, молоко 3.2%", recipe: "Двойной эспрессо + 404 мл молока", kcal: 217.3, protein: 10.8, fat: 11.6, carbs: 16.9, weight: "440 мл" },
    { id: 34, name: "Медовый Латте", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, молоко 3.2%, мёд", recipe: "Латте + 15-20 г мёда", kcal: 160.6, protein: 5, fat: 5.2, carbs: 23.5, weight: "220 мл" },
    { id: 35, name: "Большой Медовый Латте", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, молоко 3.2%, мёд", recipe: "Большой латте + 20-25 г мёда", kcal: 321.3, protein: 10, fat: 10.4, carbs: 47.1, weight: "440 мл" },
    { id: 36, name: "Халвалатте", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, молоко 3.2%, халва", recipe: "Латте + 15-20 г халвы", kcal: 194.6, protein: 7, fat: 11.2, carbs: 16.3, weight: "220 мл" },
    { id: 37, name: "Большой Халвалатте", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, молоко 3.2%, халва", recipe: "Большой латте + 20-25 г халвы", kcal: 389.3, protein: 14, fat: 22.4, carbs: 32.7, weight: "440 мл" },
    { id: 38, name: "Миндальный Латте", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, молоко 3.2%, кокосовый сироп, миндальный сироп, миндальные хлопья", recipe: "Латте + сиропы + миндальные хлопья", kcal: 193.48, protein: 6.1, fat: 7.9, carbs: 24.5, weight: "220 мл" },
    { id: 39, name: "Большой Миндальный Латте", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, молоко 3.2%, кокосовый сироп, миндальный сироп, миндальные хлопья", recipe: "Большой латте + сиропы + миндальные хлопья", kcal: 354.3, protein: 12.1, fat: 15.9, carbs: 40.8, weight: "440 мл" },

    // Раф
    { id: 40, name: "Раф", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, сливки 10%, ванильный концентрат", recipe: "В питчер: сливки + ваниль + эспрессо, взбить", kcal: 221.5, protein: 4.2, fat: 16.1, carbs: 15.1, weight: "220 мл" },
    { id: 41, name: "Большой Раф", category: "drink", imageType: "latte", ingredients: "Кофе зерновой, вода, сливки 10%, молоко 3.2%, ванильный концентрат", recipe: "В питчер: сливки + молоко + ваниль + эспрессо, взбить", kcal: 350, protein: 9, fat: 21.2, carbs: 30.5, weight: "440 мл" },

    // Аффогато
    { id: 42, name: "Аффогато с пломбиром", category: "drink", imageType: "cocktails", ingredients: "Кофе зерновой, вода, мороженое пломбир", recipe: "Эспрессо 50 мл + шарик пломбира", kcal: 115.82, protein: 1.9, fat: 7.7, carbs: 9.7, weight: "100 мл" },
    { id: 43, name: "Аффогато с клубничным мороженым", category: "drink", imageType: "cocktails", ingredients: "Кофе зерновой, вода, мороженое клубничное", recipe: "Эспрессо 50 мл + шарик клубничного мороженого", kcal: 114.32, protein: 1.6, fat: 5.3, carbs: 15.1, weight: "100 мл" },
    { id: 44, name: "Аффогато с шоколадным мороженым", category: "drink", imageType: "cocktails", ingredients: "Кофе зерновой, вода, мороженое шоколадное", recipe: "Эспрессо 50 мл + шарик шоколадного мороженого", kcal: 96.32, protein: 1.5, fat: 5.1, carbs: 10, weight: "100 мл" },
    { id: 45, name: "Гляссе", category: "drink", imageType: "cocktails", ingredients: "Кофе зерновой, вода, мороженое сливочное", recipe: "Эспрессо + шарик мороженого", kcal: 115.8, protein: 1.9, fat: 7.7, carbs: 9.7, weight: "160 мл" },

    // Матча
    { id: 46, name: "Матча латте маленький", category: "drink", imageType: "tea", ingredients: "Японский чай матча, вода, молоко 3.2%", recipe: "2 г матчи + 60 мл воды + 160 мл молока", kcal: 114.24, protein: 5.9, fat: 5.8, carbs: 9.5, weight: "220 мл" },
    { id: 47, name: "Большой матча латте", category: "drink", imageType: "tea", ingredients: "Японский чай матча, вода, молоко 3.2%", recipe: "3 г матчи + 80 мл воды + 360 мл молока", kcal: 228.48, protein: 11.8, fat: 11.5, carbs: 19, weight: "440 мл" },
    { id: 48, name: "Матча аффогато пломбир", category: "drink", imageType: "tea", ingredients: "Японский чай матча, вода, мороженое пломбир", recipe: "Матча 50 мл + шарик пломбира", kcal: 116.3, protein: 1.9, fat: 7.8, carbs: 9.7, weight: "100 мл" },
    { id: 49, name: "Матча аффогато клубника", category: "drink", imageType: "tea", ingredients: "Японский чай матча, вода, мороженое клубничное", recipe: "Матча 50 мл + шарик клубничного мороженого", kcal: 114.8, protein: 1.6, fat: 5.4, carbs: 15.1, weight: "100 мл" },
    { id: 50, name: "Матча аффогато шоколад", category: "drink", imageType: "tea", ingredients: "Японский чай матча, вода, мороженое шоколадное", recipe: "Матча 50 мл + шарик шоколадного мороженого", kcal: 96.8, protein: 1.5, fat: 5.2, carbs: 10, weight: "100 мл" },

    // Какао и горячий шоколад
    { id: 51, name: "Какао", category: "drink", imageType: "cacaovd", ingredients: "Молоко 3.2%, горький шоколад, молочный шоколад, какао-порошок, сахарный сироп", recipe: "Смешать, нагреть до 65°C", kcal: 436.5, protein: 12, fat: 27.5, carbs: 32.5, weight: "360 мл" },
    { id: 52, name: "Какао с Зефирками", category: "drink", imageType: "cacaovd", ingredients: "Молоко 3.2%, горький шоколад, молочный шоколад, какао-порошок, сахарный сироп, зефирки", recipe: "Какао + зефирки сверху", kcal: 470.5, protein: 12.4, fat: 27.5, carbs: 40.6, weight: "360 мл" },
    { id: 53, name: "Какао Банановое", category: "drink", imageType: "cacaovd", ingredients: "Молоко 3.2%, горький шоколад, молочный шоколад, какао-порошок, сахарный сироп, банан, мороженое сливочное", recipe: "Какао + банан + мороженое", kcal: 431, protein: 11.1, fat: 24.2, carbs: 40.5, weight: "360 мл" },
    { id: 54, name: "Горячий Шоколад", category: "drink", imageType: "cacaovd", ingredients: "Сливки 10%, горький шоколад, молочный шоколад", recipe: "Растопить шоколад в сливках", kcal: 335, protein: 5.3, fat: 23.8, carbs: 22.5, weight: "130 мл" },

    // Чай
    { id: 55, name: "Черный Чай", category: "drink", imageType: "tea", ingredients: "Чай листовой, вода", recipe: "Заварить 3-5 минут", kcal: 0.03, protein: 0, fat: 0, carbs: 0, weight: "500 мл" },
    { id: 56, name: "Зеленый Чай", category: "drink", imageType: "tea", ingredients: "Чай листовой, вода", recipe: "Заварить 2-3 минуты при 80°C", kcal: 0.03, protein: 0, fat: 0, carbs: 0, weight: "500 мл" },
    { id: 57, name: "Имбирный Чай", category: "drink", imageType: "tea", ingredients: "Корень имбиря, мёд, лимон, вода", recipe: "Имбирь + вода проварить, добавить мёд и лимон", kcal: 198.8, protein: 1.4, fat: 0.3, carbs: 46.9, weight: "500 мл" },
    { id: 58, name: "Облепиховый Чай", category: "drink", imageType: "tea", ingredients: "Чай черный, облепиха, мёд, апельсиновый сироп, вода", recipe: "Заварить чай, добавить облепиху, мёд, сироп", kcal: 184.31, protein: 0.7, fat: 2.2, carbs: 40.4, weight: "500 мл" },
    { id: 59, name: "Чай Мятная Клюква", category: "drink", imageType: "tea", ingredients: "Чай зеленый, клюква, мята, апельсиновый сироп, сахарный сироп, специи масала, вода", recipe: "Заварить чай с мятой, добавить клюкву и сиропы", kcal: 130.62, protein: 0.4, fat: 0.1, carbs: 33.9, weight: "500 мл" },
    { id: 60, name: "Масала Чай Латте", category: "drink", imageType: "tea", ingredients: "Молоко 3.2%, сахарный сироп, чай чёрный Ассам, вода, мускатный орех, куркума, гвоздика, посыпка", recipe: "Специи + чай + молоко, нагреть", kcal: 269.33, protein: 8.6, fat: 9.3, carbs: 36.5, weight: "440 мл" },

    // Смузи и холодные напитки
    { id: 61, name: "Смузи Клубника-Банан", category: "drink", imageType: "juicess", ingredients: "Клубника замороженная, банан, сок персиковый, сироп клубничный, вода, лёд", recipe: "Всё в блендер до однородности", kcal: 199.05, protein: 1.7, fat: 0.5, carbs: 46.9, weight: "300 мл" },
    { id: 62, name: "Облепиховый Смузи", category: "drink", imageType: "juicess", ingredients: "Банан, облепиха замороженная, сахарный сироп, сок ананасовый, вода, лёд", recipe: "Всё в блендер до однородности", kcal: 218.94, protein: 2, fat: 4.2, carbs: 43.6, weight: "300 мл" },
    { id: 63, name: "Смузи Черника-кокос", category: "drink", imageType: "juicess", ingredients: "Черника замороженная, банан, апельсин, кокосовое молоко, кокосовая стружка", recipe: "Всё в блендер, сверху стружка", kcal: 173.2, protein: 4, fat: 2.5, carbs: 35.1, weight: "300 мл" },
    { id: 64, name: "Фраппе", category: "drink", imageType: "cold", ingredients: "Кофе зерновой, вода, молоко 3.2%, сироп карамельный, лёд, взбитые сливки", recipe: "Всё в блендер со льдом, сверху сливки", kcal: 312.76, protein: 4.7, fat: 10.3, carbs: 49.5, weight: "400 мл" },
    { id: 65, name: "Айс Латте", category: "drink", imageType: "cold", ingredients: "Кофе зерновой, вода, молоко 3.2%, лёд", recipe: "В стакан: лёд → молоко → эспрессо", kcal: 151.32, protein: 7.5, fat: 8.1, carbs: 11.8, weight: "400 мл" },
    { id: 66, name: "Айс Матча латте", category: "drink", imageType: "cold", ingredients: "Японский чай матча, вода, молоко 3.2%, лёд", recipe: "В стакан: лёд → молоко → матча", kcal: 159.36, protein: 8.2, fat: 8, carbs: 13.3, weight: "400 мл" },
    { id: 67, name: "Бамбл", category: "drink", imageType: "cold", ingredients: "Кофе зерновой, апельсиновый сок, сироп карамельный, лёд", recipe: "В стакан: лёд → сок → сироп → эспрессо", kcal: 179.14, protein: 0, fat: 0.1, carbs: 43.8, weight: "400 мл" },

    // Молочные коктейли
    { id: 68, name: "Молочный Коктейль", category: "drink", imageType: "cocktails", ingredients: "Сливки 10%, мороженое сливочное, взбитые сливки", recipe: "В блендер: сливки + мороженое", kcal: 644, protein: 11, fat: 48.2, carbs: 39.9, weight: "400 мл" },
    { id: 69, name: "Молочный Коктейль с бананом", category: "drink", imageType: "cocktails", ingredients: "Сливки 10%, мороженое сливочное, банан, взбитые сливки", recipe: "В блендер: всё + банан", kcal: 615.7, protein: 10.1, fat: 40.8, carbs: 50.8, weight: "400 мл" },
    { id: 70, name: "Молочный Коктейль Клубничный", category: "drink", imageType: "cocktails", ingredients: "Сливки 10%, мороженое клубничное, взбитые сливки", recipe: "В блендер: сливки + мороженое клубничное", kcal: 639.6, protein: 10.1, fat: 41, carbs: 56.1, weight: "400 мл" },
    { id: 71, name: "Молочный Коктейль Шоколадный", category: "drink", imageType: "cocktails", ingredients: "Сливки 10%, мороженое шоколадное, взбитые сливки", recipe: "В блендер: сливки + мороженое шоколадное", kcal: 585.6, protein: 9.9, fat: 40.4, carbs: 40.8, weight: "400 мл" },

    // Сезонные напитки
    { id: 72, name: "Чай Малина-кафрский лайм", category: "drink", imageType: "tea", ingredients: "Пюре малины, концентрат зелёного чая, кордиал лайм, ванильный концентрат, вода, пищевые блёстки, листья кафрского лайма", recipe: "Смешать, подавать горячим", kcal: 127.5, protein: 0, fat: 0, carbs: 57.3, weight: "500 мл" },
    { id: 73, name: "Кофейный глинтвейн", category: "drink", imageType: "black_coffee", ingredients: "Сок вишнёвый, вода, двойной эспрессо, лимонный сок, сахар с бобами тонка, приправа апельсиновый перец, бадьян", recipe: "Смешать, нагреть, не кипятить", kcal: 148.9, protein: 0.2, fat: 0.1, carbs: 2.5, weight: "360 мл" },
    { id: 74, name: "Кофейный цитрусовый раф с сырной пеной", category: "drink", imageType: "latte", ingredients: "Сливки 10%, молоко 3.2%, двойной эспрессо, сахар апельсиновый пломбир, сырная пена, гарнир солёная карамель", recipe: "Раф + сырная пена сверху", kcal: 467.8, protein: 4, fat: 10.9, carbs: 43.8, weight: "440 мл" },
    { id: 75, name: "Чайный цитрусовый раф с сырной пеной", category: "drink", imageType: "tea", ingredients: "Сливки 10%, молоко 3.2%, концентрат зелёного чая, сахар апельсиновый пломбир, сырная пена, гарнир солёная карамель", recipe: "Чайный раф + сырная пена сверху", kcal: 472.8, protein: 3.9, fat: 10.8, carbs: 45.4, weight: "440 мл" },

    // ==================== ЕДА (СЫТНАЯ) ====================
    // Круассаны (кухня - croissantsV2)
    { id: 100, name: "Круассан с Лососем", category: "food", imageType: "croissantsV2", ingredients: "Круассан, творожный сыр, лосось слабосолёный", recipe: "Разрезать круассан, намазать сыр, выложить лосось", kcal: 280, protein: 11.3, fat: 19.2, carbs: 16.3, weight: "90 г" },
    { id: 101, name: "Круассан с Ветчиной", category: "food", imageType: "croissantsV2", ingredients: "Круассан, творожный сыр, ветчина", recipe: "Разрезать круассан, намазать сыр, выложить ветчину", kcal: 333, protein: 8, fat: 25.1, carbs: 17.6, weight: "98 г" },

    // Рапы
    { id: 102, name: "Рап курица терияки", category: "food", imageType: "rapeseed", ingredients: "Тортилья сырная, филе цыпленка, салат айсберг, огурец, соус терияки, майонез, кунжут", recipe: "Собрать в тортилью, свернуть конусом", kcal: 310.8, protein: 17.8, fat: 9.4, carbs: 39.2, weight: "200 г" },
    { id: 103, name: "Рап Цезарь", category: "food", imageType: "rapeseed", ingredients: "Тортилья сырная, филе грудки копчено-вареное, салат айсберг, томат, сыр Чеддер, соус Цезарь", recipe: "Собрать в тортилью, свернуть конусом", kcal: 386.8, protein: 22.4, fat: 16.1, carbs: 37, weight: "220 г" },
    { id: 104, name: "Рап с форелью", category: "food", imageType: "rapeseed", ingredients: "Тортилья сырная, форель малосоленая, творожный сыр, салат айсберг, огурец, майонез", recipe: "Собрать в тортилью, свернуть конусом", kcal: 450.2, protein: 14, fat: 27.4, carbs: 36.8, weight: "200 г" },

    // Сэндвичи
    { id: 105, name: "Сэндвич с бужениной", category: "food", imageType: "sandwiches", ingredients: "Хлеб тостовый злаковый, буженина, огурцы маринованные, капуста пекинская, салат Романо, соус", recipe: "Собрать сэндвич, прогреть на гриле", kcal: 570, protein: 13.3, fat: 34.2, carbs: 51.3, weight: "190 г" },
    { id: 106, name: "Сэндвич с ветчиной и сыром", category: "food", imageType: "sandwiches", ingredients: "Хлеб тостовый злаковый, ветчина, сыр, салат Романо, огурцы", recipe: "Собрать сэндвич, прогреть на гриле", kcal: 590, protein: 17, fat: 38, carbs: 46, weight: "210 г" },
    { id: 107, name: "Сэндвич с курицей и беконом", category: "food", imageType: "sandwiches", ingredients: "Хлеб тостовый пшеничный, филе грудки, бекон, салат Романо, помидоры, соус майонезный", recipe: "Собрать сэндвич, прогреть на гриле", kcal: 530, protein: 11, fat: 35, carbs: 44, weight: "220 г" },
    { id: 108, name: "Сэндвич с лососем", category: "food", imageType: "sandwiches", ingredients: "Хлеб тостовый пшеничный, филе лосося, творожный сыр, огурцы, капуста пекинская, салат Романо", recipe: "Собрать сэндвич", kcal: 490, protein: 11, fat: 30, carbs: 44, weight: "190 г" },
    { id: 109, name: "Сэндвич вегетарианский", category: "food", imageType: "sandwiches", ingredients: "Хлеб тостовый злаковый, баклажаны, кабачки, перец печёный, соус", recipe: "Собрать сэндвич, прогреть", kcal: 352, protein: 6.4, fat: 13.6, carbs: 51.2, weight: "160 г" },

    // Салаты и боулы
    { id: 110, name: "Боул с курицей и киноа", category: "food", imageType: "croissantsV2", ingredients: "Киноа, грудка куриная, салат айсберг, томаты черри, кукуруза, огурец, яйцо перепелиное, соус падтай", recipe: "Выложить слоями в миску", kcal: 143.3, protein: 9.5, fat: 3.9, carbs: 18.2, weight: "160 г" },
    { id: 111, name: "Салат цезарь с курицей", category: "food", imageType: "croissantsV2", ingredients: "Салат айсберг, томаты черри, грудка куриная, соус майонезный, яйца перепелиные, сыр Пармезан, гренки", recipe: "Смешать ингредиенты, заправить соусом", kcal: 162.1, protein: 9.9, fat: 10.8, carbs: 6.1, weight: "145 г" },
    { id: 112, name: "Салат греческий", category: "food", imageType: "croissantsV2", ingredients: "Сыр Фета, салат айсберг, перец сладкий, огурцы, томаты, оливки, маслины, соус песто", recipe: "Смешать ингредиенты, заправить", kcal: 277.4, protein: 4.6, fat: 24.9, carbs: 8.2, weight: "190 г" },

    // ==================== ДЕСЕРТЫ ====================
    // Большие десерты (cake.jpeg)
    { id: 120, name: "Чизкейк", category: "food", imageType: "cheesecakes", ingredients: "Крем кулинарный, сахар, яйцо, мука, маргарин", recipe: "Классический чизкейк, нарезать порционно", kcal: 416.6, protein: 7.3, fat: 25, carbs: 39.5, weight: "100 г" },
    { id: 121, name: "Чизкейк в индивидуальной упаковке", category: "food", imageType: "cheesecakes", ingredients: "Творожный сыр, сливки, сахар, яйцо, мука", recipe: "Чизкейк ручной работы", kcal: 341, protein: 5.4, fat: 24.7, carbs: 24.6, weight: "120 г" },
    { id: 122, name: "Медовик", category: "food", imageType: "cake", ingredients: "Мука, сметана, сахар, творожный сыр, мёд, яйцо", recipe: "Торт из медовых коржей", kcal: 316, protein: 3.7, fat: 17.8, carbs: 36, weight: "100 г" },
    { id: 123, name: "Брусничный пирог", category: "food", imageType: "cake", ingredients: "Брусника, сахар, молоко, мука, белый шоколад", recipe: "Пирог с брусничной начинкой", kcal: 375, protein: 4.4, fat: 21.3, carbs: 42.5, weight: "125 г" },
    { id: 124, name: "Пирожное карамельно-ореховое", category: "food", imageType: "cake", ingredients: "Сахар, маргарин, арахисовая паста, сливки, шоколад", recipe: "Пирожное со сладко-солёными орехами", kcal: 538, protein: 7.5, fat: 33.8, carbs: 50, weight: "125 г" },
    { id: 125, name: "Яблочный пирог", category: "food", imageType: "cake", ingredients: "Яблоки, мука, сахар, маргарин, сливки", recipe: "Песочное тесто + яблочная начинка", kcal: 345, protein: 3.8, fat: 15, carbs: 48, weight: "150 г" },
    { id: 126, name: "Ягодный тарт", category: "food", imageType: "cake", ingredients: "Вишня, творожный сыр, мука, сахар, масло", recipe: "Тарт из песочного теста с вишней", kcal: 217, protein: 3.1, fat: 9.9, carbs: 29.5, weight: "100 г" },
    { id: 127, name: "Пирожное Тоффи", category: "food", imageType: "cake", ingredients: "Сливки, арахис, мука, сахар, шоколад", recipe: "Сливочный крем + арахисово-шоколадная начинка", kcal: 376, protein: 6.5, fat: 26.3, carbs: 27.9, weight: "100 г" },
    { id: 128, name: "Красный бархат", category: "food", imageType: "cake", ingredients: "Творожный сыр, сахар, вишня, сливки, яйцо", recipe: "Торт с вишнёво-сливочным вкусом", kcal: 236.4, protein: 5.4, fat: 13.4, carbs: 24.7, weight: "120 г" },
    { id: 129, name: "Пирожное Зайчик", category: "food", imageType: "cake", ingredients: "Творожный сыр, сахар, сливки, персики, морковь, манго", recipe: "Муссовое пирожное", kcal: 338.4, protein: 3.7, fat: 12.2, carbs: 22.1, weight: "90 г" },
    { id: 130, name: "Малиновый тарт", category: "food", imageType: "cake", ingredients: "Малина, мука, молоко, белый шоколад", recipe: "Тарталетка со сливочным кремом и малиной", kcal: 312, protein: 4.2, fat: 15.6, carbs: 38.4, weight: "120 г" },
    { id: 131, name: "Сырники", category: "food", imageType: "cake", ingredients: "Творог, сахар, мука, яйцо", recipe: "Пара аппетитных сырников", kcal: 407.4, protein: 7.7, fat: 15.5, carbs: 59.4, weight: "140 г" },

    // Маленькие десерты (small_desserts.jpeg)
    { id: 140, name: "Конфета ручной работы", category: "food", imageType: "small_desserts", ingredients: "Сливки 33%, шоколад 33%, какао-порошок", recipe: "Конфета-трюфель", kcal: 103.8, protein: 1.2, fat: 7.5, carbs: 7, weight: "20 г" },
    { id: 141, name: "Макарун Шоколад", category: "food", imageType: "small_desserts", ingredients: "Миндаль, сахар, яичный белок, молочный шоколад", recipe: "Французский десерт", kcal: 84.5, protein: 1.5, fat: 4.2, carbs: 10.3, weight: "25 г" },
    { id: 142, name: "Макарун Соленая карамель", category: "food", imageType: "small_desserts", ingredients: "Миндаль, сахар, яичный белок, белый шоколад, карамель", recipe: "Французский десерт", kcal: 98.5, protein: 1.8, fat: 4.3, carbs: 13.2, weight: "25 г" },
    { id: 143, name: "Макарун Фисташка", category: "food", imageType: "small_desserts", ingredients: "Миндаль, сахар, яичный белок, фисташковая паста", recipe: "Французский десерт", kcal: 84.5, protein: 1.5, fat: 4.1, carbs: 10.3, weight: "25 г" },
    { id: 144, name: "Макарун Клубника", category: "food", imageType: "small_desserts", ingredients: "Миндаль, сахар, яичный белок, клубника", recipe: "Французский десерт", kcal: 59, protein: 1, fat: 1.3, carbs: 10.3, weight: "25 г" },
    { id: 145, name: "Макарун Лаванда", category: "food", imageType: "small_desserts", ingredients: "Миндаль, сахар, яичный белок, масло лаванды", recipe: "Французский десерт", kcal: 84.5, protein: 1.5, fat: 4.3, carbs: 10.3, weight: "25 г" },
    { id: 146, name: "Макарун Ваниль", category: "food", imageType: "small_desserts", ingredients: "Миндаль, сахар, яичный белок, ваниль", recipe: "Французский десерт", kcal: 85.6, protein: 1.5, fat: 4.3, carbs: 10.6, weight: "25 г" },

    // Эклеры
    { id: 150, name: "Эклер Карамель", category: "food", imageType: "small_desserts", ingredients: "Сливки, яйца, творожный сыр, мука, молоко", recipe: "Заварное тесто + карамельный крем", kcal: 214.5, protein: 4.6, fat: 11.7, carbs: 23.4, weight: "65 г" },
    { id: 151, name: "Эклер Малина", category: "food", imageType: "small_desserts", ingredients: "Молоко, яйца, мука, малиновое пюре", recipe: "Заварное тесто + малиновая начинка", kcal: 175.5, protein: 3.9, fat: 8.5, carbs: 21.5, weight: "65 г" },
    { id: 152, name: "Эклер Маракуйя", category: "food", imageType: "small_desserts", ingredients: "Молоко, яйца, мука, пюре маракуйи", recipe: "Заварное тесто + начинка из маракуйи", kcal: 175.5, protein: 3.9, fat: 8.5, carbs: 21.5, weight: "65 г" },
    { id: 153, name: "Эклер Фисташка", category: "food", imageType: "small_desserts", ingredients: "Творожный сыр, яйца, молоко, мука, фисташка", recipe: "Заварное тесто + фисташковая начинка", kcal: 214.5, protein: 4.2, fat: 13, carbs: 20.8, weight: "65 г" },
    { id: 154, name: "Эклер Ваниль", category: "food", imageType: "small_desserts", ingredients: "Молоко, яйца, сливки, мука, ваниль", recipe: "Заварное тесто + ванильная начинка", kcal: 182, protein: 3.9, fat: 9.1, carbs: 21.5, weight: "65 г" },
    { id: 155, name: "Эклер Шоколад", category: "food", imageType: "small_desserts", ingredients: "Молоко, яйца, шоколад, мука, какао", recipe: "Заварное тесто + шоколадная начинка", kcal: 208, protein: 4.6, fat: 11.7, carbs: 21.5, weight: "65 г" },

    // Пончики
    { id: 160, name: "Пончик карамельный", category: "food", imageType: "small_desserts", ingredients: "Мука, карамельная начинка, глазурь", recipe: "Пончик с карамельной начинкой", kcal: 296.1, protein: 3.6, fat: 17.4, carbs: 32.2, weight: "67 г" },
    { id: 161, name: "Пончик клубничный", category: "food", imageType: "small_desserts", ingredients: "Мука, клубничная начинка, красная глазурь", recipe: "Пончик с клубничной начинкой", kcal: 297.5, protein: 3.1, fat: 17.5, carbs: 31.5, weight: "70 г" },
    { id: 162, name: "Пончик малина и лимон", category: "food", imageType: "small_desserts", ingredients: "Мука, малиновая начинка, лимонная начинка", recipe: "Пончик с двумя начинками", kcal: 416, protein: 4.3, fat: 2.3, carbs: 47, weight: "70 г" },
    { id: 163, name: "Пончик малина творожный сыр", category: "food", imageType: "small_desserts", ingredients: "Мука, малиновая начинка, сырная начинка", recipe: "Пончик с малиново-сырной начинкой", kcal: 292.6, protein: 3.2, fat: 17.9, carbs: 29, weight: "69 г" },
    { id: 164, name: "Пончик маршмеллоу", category: "food", imageType: "small_desserts", ingredients: "Мука, пастила, розовое покрытие", recipe: "Пончик с маршмеллоу", kcal: 263, protein: 4.1, fat: 14.5, carbs: 28.1, weight: "61 г" },
    { id: 165, name: "Пончик тройной шоколад", category: "food", imageType: "small_desserts", ingredients: "Мука, шоколадная начинка, какао покрытие", recipe: "Пончик с шоколадной начинкой", kcal: 324, protein: 3.9, fat: 19.3, carbs: 34.5, weight: "69 г" },

    // Мороженое
    { id: 170, name: "Мороженое Ванильное", category: "food", imageType: "small_desserts", ingredients: "Молоко цельное, масло сливочное, сахар, ванилин", recipe: "Шарик ванильного мороженого", kcal: 114, protein: 1.7, fat: 7.6, carbs: 9.7, weight: "50 г" },
    { id: 171, name: "Мороженое Клубничное", category: "food", imageType: "small_desserts", ingredients: "Молоко, масло, сахар, клубника", recipe: "Шарик клубничного мороженого", kcal: 100.5, protein: 1.5, fat: 5.3, carbs: 11.9, weight: "50 г" },
    { id: 172, name: "Мороженое Шоколадное", category: "food", imageType: "small_desserts", ingredients: "Молоко, масло, сахар, какао", recipe: "Шарик шоколадного мороженого", kcal: 137, protein: 1.6, fat: 10, carbs: 10.1, weight: "50 г" },
    { id: 173, name: "Мороженое Ванильное в рожке", category: "food", imageType: "small_desserts", ingredients: "Молоко, масло, сахар, вафельный рожок", recipe: "Ванильное мороженое в рожке", kcal: 187.8, protein: 3.1, fat: 8.4, carbs: 24.9, weight: "68 г" },
    { id: 174, name: "Мороженое Клубничное в рожке", category: "food", imageType: "small_desserts", ingredients: "Молоко, масло, сахар, клубника, вафельный рожок", recipe: "Клубничное мороженое в рожке", kcal: 174.3, protein: 2.9, fat: 6.1, carbs: 27.1, weight: "68 г" },
    { id: 175, name: "Мороженое Шоколадное в рожке", category: "food", imageType: "small_desserts", ingredients: "Молоко, масло, сахар, какао, вафельный рожок", recipe: "Шоколадное мороженое в рожке", kcal: 210.8, protein: 3, fat: 10.8, carbs: 25.3, weight: "68 г" },

    // ==================== ВЫПЕЧКА ====================
    // Круассаны и печенье (croissantsV1)
    { id: 180, name: "Круассан Классический", category: "food", imageType: "croissantsV1", ingredients: "Мука, масло, вода, сахар, дрожжи", recipe: "Классический круассан", kcal: 158.4, protein: 3.2, fat: 9.1, carbs: 15.4, weight: "45 г" },
    { id: 181, name: "Круассан с шоколадом", category: "food", imageType: "croissantsV1", ingredients: "Мука, шоколадная начинка, орехи", recipe: "Круассан с шоколадом и орехами", kcal: 232.2, protein: 4.3, fat: 13.3, carbs: 23.2, weight: "60 г" },
    { id: 182, name: "Круассан с лимонным кремом", category: "food", imageType: "croissantsV1", ingredients: "Мука, лимонный заварной крем", recipe: "Круассан с лимонным кремом", kcal: 284.4, protein: 5.9, fat: 13.3, carbs: 34.5, weight: "80 г" },
    { id: 183, name: "Шоколадное печенье", category: "food", imageType: "croissantsV1", ingredients: "Мука, маргарин, сахар, белый шоколад, какао", recipe: "Печенье с кусочками белого шоколада", kcal: 129, protein: 1.7, fat: 6, carbs: 17.1, weight: "30 г" },
    { id: 184, name: "Овсяное печенье с изюмом", category: "food", imageType: "croissantsV1", ingredients: "Мука, овсяные хлопья, изюм, корица", recipe: "Овсяное печенье", kcal: 120, protein: 1.7, fat: 4.8, carbs: 17.7, weight: "30 г" },

    // ==================== КАШИ ====================
    { id: 190, name: "Овсяная Каша", category: "food", imageType: "croissantsV2", ingredients: "Овсяные хлопья, сливочное масло, молоко, сливки, сахар", recipe: "Фирменная овсяная каша", kcal: 270.8, protein: 8.3, fat: 14.6, carbs: 26.8, weight: "200 г" },
    { id: 191, name: "Рисовая Каша", category: "food", imageType: "croissantsV2", ingredients: "Рис, сливочное масло, молоко, сливки, сахар", recipe: "Фирменная рисовая каша", kcal: 345.5, protein: 8.2, fat: 15.3, carbs: 44, weight: "200 г" }
];

// ============================================================
// МАППИНГ ТИПОВ ФОТО НА РЕАЛЬНЫЕ ФАЙЛЫ
// ============================================================
const imagePathMap = {
    // Напитки
    "espresso": "image/espresso.jpeg",
    "black_coffee": "image/black_coffee.jpeg",
    "cappuccino": "image/cappuccino.jpeg",
    "latte": "image/latte.jpeg",
    "mocha": "image/mocha.jpeg",
    "tea": "image/tea.jpeg",
    "cacaovd": "image/cacaovd.jpeg",
    "juicess": "image/juicess.jpeg",
    "cold": "image/cold.jpeg",
    "cocktails": "image/cocktails.jpeg",
    // Еда
    "croissantsV1": "image/croissantsV1.jpeg",
    "croissantsV2": "image/croissantsV2.jpeg",
    "rapeseed": "image/rapeseed.jpeg",
    "sandwiches": "image/sandwiches.jpeg",
    "cake": "image/cake.jpeg",
    "cheesecakes": "image/cheesecakes.jpeg",
    "small_desserts": "image/small_desserts.jpeg"
};

// Функция получения пути к фото
function getRecipeImage(recipe) {
    const imageType = recipe.imageType || "espresso";
    return imagePathMap[imageType] || "image/espresso.jpeg";
}

// ============================================================
// DOM ЭЛЕМЕНТЫ И РЕНДЕРИНГ
// ============================================================
const searchInput = document.getElementById('searchInput');
const cardsGrid = document.getElementById('cardsGrid');
const resultsCount = document.getElementById('resultsCount');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';
let currentSearch = '';

function renderCards() {
    let filtered = [...recipes];
    
    if (currentFilter !== 'all') {
        filtered = filtered.filter(r => r.category === currentFilter);
    }
    
    if (currentSearch.trim() !== '') {
        const searchLower = currentSearch.toLowerCase();
        filtered = filtered.filter(r => 
            r.name.toLowerCase().includes(searchLower) ||
            r.ingredients.toLowerCase().includes(searchLower)
        );
    }
    
    resultsCount.textContent = filtered.length;
    
    if (filtered.length === 0) {
        cardsGrid.innerHTML = '<div class="loading">😕 Ничего не найдено<br>Попробуйте изменить запрос</div>';
        return;
    }
    
    cardsGrid.innerHTML = filtered.map(recipe => {
        const imagePath = getRecipeImage(recipe);
        return `
            <div class="recipe-card">
                <div class="card-header">
                    <div class="card-icon">
                        <img src="${imagePath}" alt="${recipe.name}" onerror="this.src='image/espresso.jpeg'">
                    </div>
                    <div class="card-title-section">
                        <div class="card-title">${recipe.name}</div>
                        <span class="card-category">${recipe.category === 'drink' ? 'Напиток' : 'Еда'}</span>
                    </div>
                </div>
                <div class="card-content">
                    <div class="ingredients">
                        <div class="ingredients-title">Состав</div>
                        <div class="ingredients-text">${recipe.ingredients}</div>
                    </div>
                    <div class="recipe">
                        <div class="recipe-title">Приготовление</div>
                        <div class="recipe-text">${recipe.recipe}</div>
                    </div>
                    <div class="nutrition">
                    <div class="nutri-item">
                        <img src="icons/calories.svg" alt="Ккал" style="width: 16px; height: 16px;">
                        <span class="nutri-value">${Math.round(recipe.kcal)}</span>
                        <span class="nutri-label">ккал</span>
                    </div>
                    <div class="nutri-item">
                        <img src="icons/protein.svg" alt="Белки" style="width: 16px; height: 16px;">
                        <span class="nutri-value">${recipe.protein}</span>
                        <span class="nutri-label">г</span>
                    </div>
                    <div class="nutri-item">
                        <img src="icons/fats.svg" alt="Жиры" style="width: 16px; height: 16px;">
                        <span class="nutri-value">${recipe.fat}</span>
                        <span class="nutri-label">г</span>
                    </div>
                    <div class="nutri-item">
                        <img src="icons/carbs.svg" alt="Углеводы" style="width: 16px; height: 16px;">
                        <span class="nutri-value">${recipe.carbs}</span>
                        <span class="nutri-label">г</span>
                    </div>
                    <div class="nutri-item">
                        <img src="icons/weight.svg" alt="Вес" style="width: 16px; height: 16px;">
                        <span class="nutri-value">${recipe.weight}</span>
                    </div>
                </div>
                </div>
            </div>
        `;
    }).join('');
}

searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderCards();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        renderCards();
    });
});

renderCards();