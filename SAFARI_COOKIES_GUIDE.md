# Safari Cookies Guide - Luxury BDSM Hotel

## 📱 Как работать с cookies в Safari на мобильных устройствах

### 🔄 Обновление страницы в Safari:

#### **Способ 1: Pull-to-Refresh (Рекомендуется)**

- **Потяните страницу вниз** от верхнего края экрана
- Появится индикатор обновления
- Отпустите палец для обновления

#### **Способ 2: Кнопка обновления**

- Нажмите **круговую стрелку** в адресной строке
- Для принудительного обновления **удерживайте** кнопку

#### **Способ 3: Меню Safari**

- Нажмите кнопку **AA** в адресной строке
- Выберите **Reload Page**

### 🍪 Очистка cookies в Safari:

#### **Полная очистка всех данных:**

1. **Настройки** → **Safari**
2. **Clear History and Website Data**
3. Подтвердите действие

#### **Очистка данных конкретного сайта:**

1. В Safari нажмите кнопку **AA**
2. Выберите **Website Settings**
3. Найдите ваш сайт в списке
4. Нажмите **Clear Website Data**

#### **Очистка через настройки:**

1. **Настройки** → **Safari** → **Advanced**
2. **Website Data**
3. Найдите ваш сайт
4. **Swipe left** → **Delete**

### 🔧 Для разработчиков - встроенная кнопка очистки:

В режиме разработки (`NODE_ENV=development`) в Age Verification появится кнопка:

```
🔧 Developer Tools (только для тестирования)
🗑️ Clear Age Verification
```

Эта кнопка:

- Очищает `localStorage.ageVerified`
- Удаляет все cookies для текущего домена
- Сбрасывает состояние компонента
- Автоматически обновляет страницу

### 📱 Тестирование Age Verification на мобильных:

#### **Без кнопки разработчика:**

1. **Очистите cookies** через настройки Safari
2. **Обновите страницу** (pull-to-refresh)
3. Age Verification должен появиться снова

#### **С кнопкой разработчика:**

1. **Нажмите кнопку** "Clear Age Verification"
2. Страница автоматически обновится
3. Age Verification появится снова

### 🚨 Важные моменты:

#### **В Safari на iOS:**

- **Private Browsing** автоматически очищает cookies при закрытии
- **Website Data** сохраняется между сессиями
- **Pull-to-refresh** не очищает cookies

#### **В Safari на macOS:**

- **Develop** → **Empty Caches** очищает кэш
- **Develop** → **Show Web Inspector** для отладки
- **Storage** tab показывает все cookies и localStorage

### 🧪 Тестирование в разных режимах:

#### **Режим разработки:**

```bash
npm run dev
# Кнопка очистки cookies будет видна
```

#### **Продакшн режим:**

```bash
npm run build
npm run preview
# Кнопка очистки cookies НЕ будет видна
```

### 📋 Чек-лист тестирования cookies:

- [ ] Age Verification появляется при первом входе
- [ ] После подтверждения возраста модальное окно исчезает
- [ ] При обновлении страницы Age Verification НЕ появляется
- [ ] После очистки cookies Age Verification появляется снова
- [ ] Кнопка разработчика работает только в dev режиме

### 🔍 Отладка cookies:

#### **Проверить localStorage:**

```javascript
// В консоли Safari
localStorage.getItem('ageVerified')
```

#### **Проверить cookies:**

```javascript
// В консоли Safari
document.cookie
```

#### **Очистить вручную:**

```javascript
// В консоли Safari
localStorage.removeItem('ageVerified')
location.reload()
```

---

**Примечание**: Все инструкции актуальны для iOS 15+ и Safari 15+. В более старых версиях интерфейс может отличаться.
