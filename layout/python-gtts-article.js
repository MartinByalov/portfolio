// Blog article: Модули и изкуствен интелект - Текст в говор с gTTS + Flappy Bird Deep Learning
import { snippet, section, summary, block, callout } from './game-article-parts.js';

let pgAbortController = null;
let pgTimerIds = [];
let pgAnimId = null;
let pgDlAnimId = null;
let pgActiveAudio = null;
let pgActiveSpeakBtn = null;
let pgActiveWave = null;
let pgSpeechToken = 0;

function stopSpeech() {
  pgSpeechToken++;
  if (pgActiveAudio) {
    try {
      pgActiveAudio.pause();
      pgActiveAudio.removeAttribute('src');
      pgActiveAudio.load();
    } catch (_) {}
    pgActiveAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
  if (pgActiveWave) {
    pgActiveWave.classList.remove('on');
    pgActiveWave = null;
  }
  if (pgActiveSpeakBtn) {
    pgActiveSpeakBtn.classList.remove('is-speaking');
    pgActiveSpeakBtn.removeAttribute('aria-busy');
    pgActiveSpeakBtn = null;
  }
}

function setPgInterval(fn, ms) {
  const id = window.setInterval(fn, ms);
  pgTimerIds.push({ type: 'interval', id });
  return id;
}

function setPgTimeout(fn, ms) {
  const id = window.setTimeout(fn, ms);
  pgTimerIds.push({ type: 'timeout', id });
  return id;
}

export function cleanupPythonGttsArticle() {
  if (pgAbortController) {
    pgAbortController.abort();
    pgAbortController = null;
  }
  pgTimerIds.forEach((t) => {
    if (t.type === 'interval') window.clearInterval(t.id);
    else window.clearTimeout(t.id);
  });
  pgTimerIds = [];
  if (pgAnimId !== null) {
    window.cancelAnimationFrame(pgAnimId);
    pgAnimId = null;
  }
  if (pgDlAnimId !== null) {
    window.cancelAnimationFrame(pgDlAnimId);
    pgDlAnimId = null;
  }
  stopSpeech();
}

export function renderPythonGttsArticle() {
  return `
    <div class="tutorial-view-container game-article python-gtts-article">
      <div class="tutorial-top-bar">
        <a href="#/blog" class="tutorial-back-btn">
          <i class="fa-solid fa-arrow-left"></i> Обратно
        </a>
      </div>

      <header class="tut-header tut-header-split theme-python-gtts">
        <div class="tut-header-inner">
          <div class="tut-header-left">
            <img class="tut-header-avatar-large gp-header-image gp-header-image-wide" src="materials/python-gtts/python-ai-hero.svg" width="900" height="600" alt="Невронна мрежа и звукови вълни за синтез на реч с Python и gTTS.">
          </div>
          <div class="tut-header-right">
            <div class="tut-header-meta">PYTHON // GTTS &amp; PYGAME // DEEP LEARNING (NEAT)</div>
            <h1>Модули и изкуствен интелект: Текст в говор с gTTS</h1>
            <p>Приложение на ИИ в програмирането: модули, pip, синтез на реч с gTTS и pygame, интерактивни Python задачи и игра Flappy Bird с невронна мрежа.</p>
            <div class="tut-header-nav" aria-label="Раздели на публикацията">
              <a href="#pg-theory" class="tut-header-pill">1. Модули и gTTS</a>
              <a href="#pg-recall" class="tut-header-pill">2. Функции</a>
              <a href="#pg-demo" class="tut-header-pill">3. Говорител</a>
              <a href="#pg-tasks" class="tut-header-pill">4. Упражнения</a>
              <a href="#pg-flappy" class="tut-header-pill">5. Flappy Bird</a>
              <a href="#pg-dl" class="tut-header-pill">6. Deep Learning</a>
              <a href="https://martinbyalov.github.io/python/pycharm.html" target="_blank" rel="noopener" class="tut-header-pill">⚙ PyCharm</a>
            </div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        ${section('pg-theory', 1, 'Какво е модул, как го импортираме и как работи gTTS()?', [
          block('Основни понятия', `<div class="overview">
              <div class="ov-card"><div class="icon">📦</div><h3>Модул / Библиотека</h3><p>Готови функции, написани от други хора, които можем да използваме в нашата програма.</p></div>
              <div class="ov-card"><div class="icon">🔑</div><h3>import</h3><p>Командата за зареждане на модул:<br><code>import turtle</code><br><code>from turtle import *</code></p></div>
              <div class="ov-card"><div class="icon">⬇️</div><h3>pip install</h3><p>Инсталира библиотека от интернет:<br><code>pip install gtts</code><br><code>pip install pygame</code></p></div>
              <div class="ov-card"><div class="icon">🎙️</div><h3>gTTS</h3><p>Google Text-To-Speech - трансформира текст в говор, използвайки ИИ на Google.</p></div>
            </div>`),
          block('Параметри на функцията gTTS()', `<div class="pg-table-wrap">
              <table>
                <thead><tr><th>ПАРАМЕТЪР</th><th>КАКВО ПРАВИ</th><th>ПРИМЕР</th></tr></thead>
                <tbody>
                  <tr><td>text</td><td>Текстът, който трансформираме в говор</td><td><code>'Hello from Bulgaria'</code></td></tr>
                  <tr><td>lang=</td><td>Езикът на говора (по подразбиране: английски)</td><td><code>'bg'</code> · <code>'en'</code> · <code>'de'</code></td></tr>
                  <tr><td>slow=False</td><td>Нормална скорост на говора</td><td><code>slow=False</code></td></tr>
                  <tr><td>slow=True</td><td>Забавена скорост на говора</td><td><code>slow=True</code></td></tr>
                </tbody>
              </table>
            </div>`)
        ].join('\n'))}

        ${section('pg-recall', 2, 'Да си припомним: Функции в Python', [
          block('Функции с print и return', `<div class="pg-recall-grid">
              <div>
                <p><strong>Функция с <code>print</code></strong> - отпечатва по-голямото от две числа:</p>
                ${snippet('pg-recall-print', 'bigger_print.py', "def bigger(a, b):\n    if a > b:\n        print(a, 'е по-голямо')\n    else:\n        print(b, 'е по-голямо')")}
              </div>
              <div>
                <p><strong>Функция с <code>return</code></strong> - връща стойността без да я печата:</p>
                ${snippet('pg-recall-return', 'bigger_return.py', "def bigger2(a, b):\n    if a > b:\n        return a\n    return b\n\nprint(bigger2(32, 45))\nx = bigger2(12, -25)\nprint(x)")}
              </div>
            </div>`)
        ].join('\n'))}

        ${section('pg-demo', 3, 'Интерактивен говорител (Live TTS Демо)', [
          block('Напишете текст и го чуйте веднага', `<p>Въведете текст, изберете език и натиснете <strong>Изговори</strong>. Ако текстът е на различен от избрания език - той ще бъде преведен автоматично.</p>
            <div class="pg-tts-row">
              <div class="pg-tts-field" style="flex:2;">
                <label class="pg-lbl" for="pg-demo-text">ТЕКСТ</label>
                <input type="text" id="pg-demo-text" value="Здравейте! Аз съм говорящ компютър.">
              </div>
              <div class="pg-tts-field" style="flex:0 0 155px;">
                <label class="pg-lbl" for="pg-demo-lang">ЕЗИК</label>
                <select id="pg-demo-lang">
                  <option value="bg">🇧🇬 Български</option>
                  <option value="en">🇬🇧 English</option>
                  <option value="de">🇩🇪 Deutsch</option>
                  <option value="fr">🇫🇷 Français</option>
                  <option value="es">🇪🇸 Español</option>
                </select>
              </div>
              <div>
                <label class="pg-lbl">&nbsp;</label>
                <button type="button" class="pg-btn pg-btn-speak" id="pg-demo-btn">
                  <span class="pg-speak-icon-slot" aria-hidden="true"><span class="pg-speaker-icon">🔊</span><span class="pg-wave" id="pg-demo-wave"><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span></span></span><span>Изговори</span>
                </button>
              </div>
              <div>
                <label class="pg-lbl">&nbsp;</label>
                <button type="button" class="pg-btn pg-btn-dl" id="pg-demo-dl" disabled>⬇ .mp3</button>
              </div>
            </div>
            <div class="pg-toggle-row">
              <label class="pg-toggle"><input type="checkbox" id="pg-demo-slow"><span class="pg-tslider"></span></label>
              <span>Забавен говор (<code>slow=True</code>)</span>
            </div>
            <div class="pg-trans-box" id="pg-trans-box">
              <div class="pg-trans-label">ПРЕВОД</div>
              <div class="pg-trans-text" id="pg-trans-text"></div>
            </div>
            <div class="pg-demo-status" id="pg-demo-status" hidden></div>`)
        ].join('\n'))}

        <!-- ЗАДАЧИ -->
        <section class="tut-section gp-section" id="pg-tasks">
          <div class="sh"><span class="sh-badge bg-green">Стъпка 4</span><h2>Упражнения с Python и gTTS</h2><div class="line"></div></div>

        <!-- ЗАДАЧА 1 -->
        <div class="pg-task" id="pg-task1">
          <div class="pg-task-header">
            <span class="pg-task-title">Първа програма с gTTS</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Разгледайте кода и <strong>допишете липсващите части</strong> в маркираните полета. После натиснете ▶ Изпълни и 🔊 Изговори.</p>
            <ul class="pg-steps">
              <li>На ред 1 импортираме библиотеката - напишете <code>gtts</code></li>
              <li>На ред 2 извикваме функцията - напишете текста <code>'Hello from Bulgaria'</code></li>
              <li>На ред 3 запазваме файла - напишете <code>'hello.mp3'</code></li>
              <li class="green">Натиснете ▶ Изпълни, после 🔊 Изговори и ⬇ .mp3</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-h1">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-h1">import gtts
output = gtts.gTTS('Hello from Bulgaria')
output.save('hello.mp3')</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">hello.py</div></div>
              <textarea class="pg-editor" id="pg-c1">import ___
output = gtts.gTTS(___)
output.save(___)</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" data-run="pg-c1:pg-o1">▶ Изпълни</button>
              <button type="button" class="pg-btn pg-btn-speak" id="pg-btn1" data-speak="pg-c1:pg-btn1:pg-w1"><span class="pg-speak-icon-slot" aria-hidden="true"><span class="pg-speaker-icon">🔊</span><span class="pg-wave" id="pg-w1"><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span></span></span><span>Изговори</span></button>
              <button type="button" class="pg-btn pg-btn-dl" id="pg-dl1" data-dl="pg-c1:pg-dl1" disabled>⬇ .mp3</button>
              <button type="button" class="pg-btn pg-btn-clear" data-clear="pg-c1:pg-o1:pg-dl1">✕ Изчисти</button>
            </div>
            <div class="pg-out-label">ИЗХОД</div>
            <div class="pg-outbox empty" id="pg-o1">Натиснете ▶ Изпълни...</div>
            <div class="pg-callout pg-c-green" style="margin-top:12px;"><strong>Очакван резултат:</strong> Съобщение за записан файл. При 🔊 Изговори чувате „Hello from Bulgaria". При ⬇ .mp3 изтегляте аудиофайла.</div>
          </div>
        </div>

        <!-- ЗАДАЧА 2 -->
        <div class="pg-task" id="pg-task2">
          <div class="pg-task-header">
            <span class="pg-task-title">Функцията bigger() - припомняне</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Кодът е почти готов. Допишете <strong>условието</strong> и <strong>return реда</strong> в bigger2().</p>
            <ul class="pg-steps">
              <li>В <code>bigger()</code> - допишете условието: <code>if a ___ b:</code></li>
              <li>В <code>bigger2()</code> - допишете: <code>return ___</code> (кое число връщаме?)</li>
              <li class="purple">Натиснете ▶ Изпълни и проверете изхода</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-h2">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-h2">if a > b:          # условие за по-голямо
    print(a, 'е по-голямо')

return a           # bigger2 връща по-голямото</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">bigger.py</div></div>
              <textarea class="pg-editor" id="pg-c2">def bigger(a, b):
    if a ___ b:
        print(a, 'е по-голямо')
    else:
        print(b, 'е по-голямо')

bigger(32, 45)
bigger(12, -25)

def bigger2(a, b):
    if a > b:
        return ___
    return b

print(bigger2(32, 45))
x = bigger2(12, -25)
print(x)</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" data-run="pg-c2:pg-o2">▶ Изпълни</button>
              <button type="button" class="pg-btn pg-btn-clear" data-clear="pg-c2:pg-o2:">✕ Изчисти</button>
            </div>
            <div class="pg-out-label">ИЗХОД</div>
            <div class="pg-outbox empty" id="pg-o2">Натиснете ▶ Изпълни...</div>
          </div>
        </div>

        <!-- ЗАДАЧА 3 -->
        <div class="pg-task" id="pg-task3">
          <div class="pg-task-header">
            <span class="pg-task-title">Различни езици и параметри</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Допишете <strong>езиковите кодове</strong> и <strong>стойностите на slow</strong>. После изговорете и изтеглете.</p>
            <ul class="pg-steps">
              <li>Ред 4 - допишете езиковия код за <strong>английски</strong>: <code>lang='___'</code></li>
              <li>Ред 9 - допишете езиковия код за <strong>български</strong>: <code>lang='___'</code></li>
              <li class="purple">Ред 14 - допишете <code>slow=___</code> за забавен говор (True или False?)</li>
              <li class="purple">Натиснете 🔊 Изговори - разкоментирайте различни редове и сравнете</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-h3">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-h3">lang='en'   # английски
lang='bg'   # български
lang='de'   # немски
lang='fr'   # френски

slow=False  # нормална скорост
slow=True   # забавена скорост</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">task3.py</div></div>
              <textarea class="pg-editor" id="pg-c3">import gtts

# Английски, нормална скорост
output = gtts.gTTS('Hello from Bulgaria', lang='___', slow=False)
output.save('english.mp3')
print('Записан: english.mp3')

# Български, нормална скорост
output = gtts.gTTS('Здравейте от България', lang='___', slow=False)
output.save('bulgarian.mp3')
print('Записан: bulgarian.mp3')

# Английски, ЗАБАВЕНА скорост
output = gtts.gTTS('This is slow speech', lang='en', slow=___)
output.save('slow.mp3')
print('Записан: slow.mp3')</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" data-run="pg-c3:pg-o3">▶ Изпълни</button>
              <button type="button" class="pg-btn pg-btn-speak" id="pg-btn3" data-speak="pg-c3:pg-btn3:pg-w3"><span class="pg-speak-icon-slot" aria-hidden="true"><span class="pg-speaker-icon">🔊</span><span class="pg-wave" id="pg-w3"><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span></span></span><span>Изговори</span></button>
              <button type="button" class="pg-btn pg-btn-dl" id="pg-dl3" data-dl="pg-c3:pg-dl3" disabled>⬇ .mp3</button>
              <button type="button" class="pg-btn pg-btn-clear" data-clear="pg-c3:pg-o3:pg-dl3">✕ Изчисти</button>
            </div>
            <div class="pg-out-label">ИЗХОД</div>
            <div class="pg-outbox empty" id="pg-o3">Натиснете ▶ Изпълни...</div>
          </div>
        </div>

        <!-- ЗАДАЧА 4 -->
        <div class="pg-task" id="pg-task4">
          <div class="pg-task-header">
            <span class="pg-task-title">Код с pygame - говор без запис на файл</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Допишете <strong>текста и езика</strong> в началото, и <strong>метода за запис</strong> в паметта.</p>
            <ul class="pg-steps">
              <li>Ред 5 - допишете текста: <code>text = "___"</code></li>
              <li>Ред 6 - допишете езика: <code>language = "___"</code></li>
              <li class="orange">Ред 13 - допишете метода за запис: <code>output.___(file)</code></li>
              <li class="orange">Натиснете ▶ Изпълни и 🔊 Изговори</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-h4">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-h4">text = "Аз пиша на Пайтън"   # текстът
language = "bg"               # езикът

output.write_to_fp(file)      # записва аудиото в BytesIO обекта</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">task4_pygame.py</div></div>
              <textarea class="pg-editor" id="pg-c4">from gtts import *
from io import BytesIO
import pygame

text = "___"
language = "___"

pygame.init()
output = gTTS(text, lang=language)

# Създаване на празен файл в паметта
file = BytesIO()
output.___(file)
file.seek(0)

# Зареждане и възпроизвеждане
pygame.mixer.music.load(file, "mp3")
pygame.mixer.music.play()

# Изчакване на края на говора
while pygame.mixer.music.get_busy():
    pygame.time.Clock().tick(10)

print('Изговорено:', text)</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" data-run="pg-c4:pg-o4">▶ Изпълни</button>
              <button type="button" class="pg-btn pg-btn-speak" id="pg-btn4" data-speak="pg-c4:pg-btn4:pg-w4"><span class="pg-speak-icon-slot" aria-hidden="true"><span class="pg-speaker-icon">🔊</span><span class="pg-wave" id="pg-w4"><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span></span></span><span>Изговори</span></button>
              <button type="button" class="pg-btn pg-btn-dl" id="pg-dl4" data-dl="pg-c4:pg-dl4" disabled>⬇ .mp3</button>
              <button type="button" class="pg-btn pg-btn-clear" data-clear="pg-c4:pg-o4:pg-dl4">✕ Изчисти</button>
            </div>
            <div class="pg-out-label">ИЗХОД</div>
            <div class="pg-outbox empty" id="pg-o4">Натиснете ▶ Изпълни...</div>
            <div class="pg-callout pg-c-blue" style="margin-top:12px;"><strong>💡 BytesIO</strong> е виртуален файл в паметта · <strong>write_to_fp()</strong> записва аудиото в него · <strong>get_busy()</strong> изчаква говорът да свърши</div>
          </div>
        </div>

        <!-- ЗАДАЧА 5 -->
        <div class="pg-task" id="pg-task5">
          <div class="pg-task-header">
            <span class="pg-task-title">Функция say(текст, език)</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Допишете <strong>дефиницията на функцията</strong> и нейните <strong>параметри</strong>. После я извикайте с различни текстове.</p>
            <ul class="pg-steps">
              <li>Ред 5 - допишете: <code>def ___(tekst, ezik='bg'):</code></li>
              <li>Ред 7 - допишете: <code>output = gTTS(___, lang=___)</code></li>
              <li class="green">Ред 17 - извикайте функцията: <code>say("___")</code></li>
              <li class="green">Ред 18 - извикайте с английски: <code>say("___", '___')</code></li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-h5">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-h5">def say(tekst, ezik='bg'):      # дефиниция
    output = gTTS(tekst, lang=ezik) # използваме параметрите

say("Аз пиша на Пайтън")           # извикване
say("I am writing on Python", 'en') # с английски</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">say_function.py</div></div>
              <textarea class="pg-editor" id="pg-c5">from gtts import gTTS
from io import BytesIO
import pygame

def ___(tekst, ezik='bg'):
    pygame.init()
    output = gTTS(___, lang=___)
    file = BytesIO()
    output.write_to_fp(file)
    file.seek(0)
    pygame.mixer.music.load(file, "mp3")
    pygame.mixer.music.play()
    while pygame.mixer.music.get_busy():
        pygame.time.Clock().tick(10)
    print('[say] Изговорено:', tekst, '| Език:', ezik)

say("___")
say("___", '___')</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" data-run="pg-c5:pg-o5">▶ Изпълни</button>
              <button type="button" class="pg-btn pg-btn-speak" id="pg-btn5" data-speak="pg-c5:pg-btn5:pg-w5"><span class="pg-speak-icon-slot" aria-hidden="true"><span class="pg-speaker-icon">🔊</span><span class="pg-wave" id="pg-w5"><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span></span></span><span>Изговори</span></button>
              <button type="button" class="pg-btn pg-btn-dl" id="pg-dl5" data-dl="pg-c5:pg-dl5" disabled>⬇ .mp3</button>
              <button type="button" class="pg-btn pg-btn-clear" data-clear="pg-c5:pg-o5:pg-dl5">✕ Изчисти</button>
            </div>
            <div class="pg-out-label">ИЗХОД</div>
            <div class="pg-outbox empty" id="pg-o5">Натиснете ▶ Изпълни...</div>
          </div>
        </div>

        <!-- ЗАДАЧА 6 -->
        <div class="pg-task" id="pg-task6">
          <div class="pg-task-header">
            <span class="pg-task-title">Приложения на say() - говор вместо print()</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Заменете всички <code>print()</code> с <code>say()</code>. Допишете липсващите извиквания.</p>

            <p style="font-size:13px;font-weight:800;color:var(--pg-blue);margin:0 0 10px;">Пример А - Говорящ поздрав</p>
            <ul class="pg-steps">
              <li>Ред 17 - заменете: вместо <code>print("Здравей, " + ime)</code> извикайте <code>say(...)</code> с поздрава</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-h6a">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-h6a">say("Здравей, " + ime)   # извикваме say() вместо print()</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">primer_a.py</div></div>
              <textarea class="pg-editor" id="pg-c6a">from gtts import gTTS
from io import BytesIO
import pygame

def say(tekst, ezik='bg'):
    pygame.init()
    output = gTTS(tekst, lang=ezik)
    file = BytesIO()
    output.write_to_fp(file)
    file.seek(0)
    pygame.mixer.music.load(file, "mp3")
    pygame.mixer.music.play()
    while pygame.mixer.music.get_busy():
        pygame.time.Clock().tick(10)

ime = "Мария"
___(___)</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" data-run="pg-c6a:pg-o6a">▶ Изпълни</button>
              <button type="button" class="pg-btn pg-btn-speak" id="pg-btn6a" data-speak="pg-c6a:pg-btn6a:pg-w6a"><span class="pg-speak-icon-slot" aria-hidden="true"><span class="pg-speaker-icon">🔊</span><span class="pg-wave" id="pg-w6a"><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span></span></span><span>Изговори</span></button>
              <button type="button" class="pg-btn pg-btn-dl" id="pg-dl6a" data-dl="pg-c6a:pg-dl6a" disabled>⬇ .mp3</button>
              <button type="button" class="pg-btn pg-btn-clear" data-clear="pg-c6a:pg-o6a:pg-dl6a">✕ Изчисти</button>
            </div>
            <div class="pg-out-label">ИЗХОД</div>
            <div class="pg-outbox empty" id="pg-o6a">Натиснете ▶ Изпълни...</div>

            <div class="pg-divider"></div>

            <p style="font-size:13px;font-weight:800;color:var(--pg-purple);margin:0 0 10px;">Пример Б - Говорящ математически тест</p>
            <ul class="pg-steps">
              <li>Ред 19 - допишете: <code>say(f"Колко е {a} плюс {b}?")</code></li>
              <li class="purple">Редове 24-26 - заменете print() с say() за всеки отговор</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-h6b">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-h6b">say(f"Колко е {a} плюс {b}?")        # задава въпроса гласово
say("Браво! Верен отговор!")          # при верен отговор
say(f"Грешка. Правилният отговор е {a + b}.")  # при грешен</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">primer_b.py</div></div>
              <textarea class="pg-editor" id="pg-c6b">from gtts import gTTS
from io import BytesIO
import pygame
import random

def say(tekst, ezik='bg'):
    pygame.init()
    output = gTTS(tekst, lang=ezik)
    file = BytesIO()
    output.write_to_fp(file)
    file.seek(0)
    pygame.mixer.music.load(file, "mp3")
    pygame.mixer.music.play()
    while pygame.mixer.music.get_busy():
        pygame.time.Clock().tick(10)

a = random.randint(1, 10)
b = random.randint(1, 10)
___(f"Колко е {a} плюс {b}?")

otgovor = int(input("Твоят отговор: "))

if otgovor == a + b:
    ___(___)
else:
    ___(___)</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" data-run="pg-c6b:pg-o6b">▶ Изпълни</button>
              <button type="button" class="pg-btn pg-btn-speak" id="pg-btn6b" data-speak="pg-c6b:pg-btn6b:pg-w6b"><span class="pg-speak-icon-slot" aria-hidden="true"><span class="pg-speaker-icon">🔊</span><span class="pg-wave" id="pg-w6b"><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span><span class="pg-wb"></span></span></span><span>Изговори</span></button>
              <button type="button" class="pg-btn pg-btn-dl" id="pg-dl6b" data-dl="pg-c6b:pg-dl6b" disabled>⬇ .mp3</button>
              <button type="button" class="pg-btn pg-btn-clear" data-clear="pg-c6b:pg-o6b:pg-dl6b">✕ Изчисти</button>
            </div>
            <div class="pg-out-label">ИЗХОД</div>
            <div class="pg-outbox empty" id="pg-o6b">Натиснете ▶ Изпълни...</div>
          </div>
        </div>

        </section>

        <!-- ══ ЗАДАЧА 7: FLAPPY BIRD ══ -->
        <section class="tut-section gp-section" id="pg-flappy">
          <div class="sh"><span class="sh-badge bg-orange">Стъпка 5</span><h2>🐦 Flappy Bird - Програмиране на игра</h2><div class="line"></div></div>

          ${callout(2, '<strong>📖 Как работи?</strong> Кодът на играта е почти готов. Вашата задача е да разберете как работи и да попълните липсващите части. Всяка промяна се вижда <strong>веднага в играта</strong>!')}

        <!-- GAME + CONCEPTS -->
        <div class="pg-game-layout">
          <div class="pg-game-card">
            <div class="pg-game-topbar">
              <span style="color:#fff;font-weight:800;font-size:13px;">🐦 Flappy Bird</span>
              <small style="color:rgba(255,255,255,.8);font-size:11px;font-family:'JetBrains Mono',monospace;">SPACE / ТАП за скок</small>
            </div>
            <canvas id="pg-gameCanvas" width="340" height="480" tabindex="0" style="display:block;width:100%;cursor:pointer;background:#87CEEB;outline:none;"></canvas>
            <div class="pg-game-controls">
              <button type="button" class="pg-btn pg-btn-clear" id="pg-resetBtn">↺ Рестарт</button>
              <span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--pg-muted);">Резултат: <strong id="pg-scoreDisplay">0</strong></span>
              <span id="pg-dlGenDisplay" style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--pg-purple);display:none;">Gen <strong id="pg-dlGen">0</strong> · Alive: <strong id="pg-dlAlive">0</strong></span>
              <button type="button" class="pg-btn pg-btn-deep" id="pg-dlBtn">🧠 Deep Learning</button>
              <button type="button" class="pg-btn pg-btn-clear" id="pg-resetAIBtn" title="Изтрива запазената мрежа и започва отначало">🗑 Reset AI</button>
            </div>
          </div>

          <div class="pg-concepts-col">
            <div class="pg-concept-card">
              <div class="pg-concept-head">
                <div class="pg-concept-num" style="background:var(--pg-blue);">1</div>
                <strong style="font-size:13px;">Променливи - позиция на птицата</strong>
              </div>
              <div class="pg-concept-body">Птицата има <strong style="color:var(--pg-text);">birdY</strong> координата. Тя пада от <strong style="color:var(--pg-text);">гравитация</strong> и скача при натискане на Space.</div>
            </div>
            <div class="pg-concept-card">
              <div class="pg-concept-head">
                <div class="pg-concept-num" style="background:var(--pg-purple);">2</div>
                <strong style="font-size:13px;">Условия - проверка за сблъсък</strong>
              </div>
              <div class="pg-concept-body">Използваме <code>if</code> за да проверим дали птицата <strong style="color:var(--pg-text);">докосва тръба</strong> или излиза от екрана.</div>
            </div>
            <div class="pg-concept-card">
              <div class="pg-concept-head">
                <div class="pg-concept-num" style="background:var(--pg-green);">3</div>
                <strong style="font-size:13px;">Цикъл - game loop</strong>
              </div>
              <div class="pg-concept-body">Играта се обновява 60 пъти/сек. Всяко кадърче <strong style="color:var(--pg-text);">изчертава сцената</strong> и <strong style="color:var(--pg-text);">движи обектите</strong>.</div>
            </div>
            <div class="pg-concept-card">
              <div class="pg-concept-head">
                <div class="pg-concept-num" style="background:var(--pg-orange);">4</div>
                <strong style="font-size:13px;">Функции - организация на кода</strong>
              </div>
              <div class="pg-concept-body"><code>drawBird()</code>, <code>checkCollision()</code> - всяка функция прави <strong style="color:var(--pg-text);">едно нещо</strong>. Точно като <code>say()</code> от по-горе!</div>
            </div>
          </div>
        </div>

        <!-- ЗАДАЧА 7.1 -->
        <div class="pg-task" id="pg-t71">
          <div class="pg-task-header">
            <span class="pg-task-title">Гравитацията и скокът - променливи</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Допишете стойностите на <strong>gravity</strong> и <strong>jumpForce</strong>. Промяната веднага се усеща в играта.</p>
            <ul class="pg-steps">
              <li>Допишете: <code>let gravity = ___</code> - число между <strong>0.3 и 0.8</strong></li>
              <li>Допишете: <code>let jumpForce = ___</code> - трябва да е <strong>отрицателно</strong> (птицата скача нагоре)</li>
              <li class="green">Натиснете ▶ Приложи и стартирайте играта - усетете разликата!</li>
            </ul>
            <div class="pg-callout pg-c-blue"><strong>💡 Защо отрицателно?</strong> В компютърната графика Y=0 е <strong>горе</strong>, Y нараства <strong>надолу</strong>. Отрицателна скорост = движение нагоре.</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">task71.js</div></div>
              <textarea class="pg-editor" id="pg-g71">// Попълнете стойностите:
let gravity   = ___;   // сила на гравитацията (0.3 до 0.8)
let jumpForce = ___;   // сила на скока (отрицателно число, -6 до -12)</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" id="pg-apply71">▶ Приложи</button>
              <button type="button" class="pg-btn pg-btn-clear" id="pg-reset71">↺ Нулиране</button>
            </div>
            <div class="pg-out-label">РЕЗУЛТАТ</div>
            <div class="pg-outbox empty" id="pg-og71">Попълнете и натиснете ▶ Приложи</div>
          </div>
        </div>

        <!-- ЗАДАЧА 7.2 -->
        <div class="pg-task" id="pg-t72">
          <div class="pg-task-header">
            <span class="pg-task-title">Движение на птицата - физика</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Допишете двата реда, които движат птицата всяко кадърче.</p>
            <ul class="pg-steps">
              <li>Допишете: <code>velocity += ___</code> - гравитацията увеличава скоростта</li>
              <li class="purple">Допишете: <code>birdY += ___</code> - птицата се мести с текущата скорост</li>
              <li class="purple">Натиснете ▶ Приложи и стартирайте</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-hg72">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-hg72">velocity += gravity;   // скоростта нараства
birdY    += velocity;  // позицията се мества</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">task72.js</div></div>
              <textarea class="pg-editor" id="pg-g72">velocity += ___;   // гравитацията увеличава скоростта
birdY    += ___;   // птицата се мести с текущата скорост</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" id="pg-apply72">▶ Приложи</button>
              <button type="button" class="pg-btn pg-btn-clear" id="pg-reset72">↺ Нулиране</button>
            </div>
            <div class="pg-out-label">РЕЗУЛТАТ</div>
            <div class="pg-outbox empty" id="pg-og72">Попълнете и натиснете ▶ Приложи</div>
          </div>
        </div>

        <!-- ЗАДАЧА 7.3 -->
        <div class="pg-task" id="pg-t73">
          <div class="pg-task-header">
            <span class="pg-task-title">Проверка за сблъсък с пода и тавана</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Допишете граничните стойности в условието за излизане от екрана.</p>
            <ul class="pg-steps">
              <li>Платното е <strong>480px</strong> високо - Y=0 е горе, Y=480 е долу</li>
              <li>Допишете: <code>if (birdY &lt; ___ || birdY &gt; ___)</code></li>
              <li class="orange">Натиснете ▶ Приложи - проверете дали играта свършва при падане</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-hg73">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-hg73">if (birdY < 0 || birdY > 480) return true;</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">task73.js</div></div>
              <textarea class="pg-editor" id="pg-g73">// Платното е 480px. Y=0 е горе, Y=480 е долу.
if (birdY < ___ || birdY > ___) return true;</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" id="pg-apply73">▶ Приложи</button>
              <button type="button" class="pg-btn pg-btn-clear" id="pg-reset73">↺ Нулиране</button>
            </div>
            <div class="pg-out-label">РЕЗУЛТАТ</div>
            <div class="pg-outbox empty" id="pg-og73">Попълнете и натиснете ▶ Приложи</div>
          </div>
        </div>

        <!-- ЗАДАЧА 7.4 -->
        <div class="pg-task" id="pg-t74">
          <div class="pg-task-header">
            <span class="pg-task-title">Цвят и размер на птицата</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead">Допишете <strong>цветовете</strong> и <strong>радиуса</strong> на птицата. Промяната се вижда веднага.</p>
            <ul class="pg-steps">
              <li>Допишете цвят на тялото: <code>ctx.fillStyle = "___"</code> (напр. <code>"#FFD700"</code> за жълто)</li>
              <li>Допишете радиуса: <code>ctx.arc(birdX, birdY, ___, ...)</code> (препоръчително: 18)</li>
              <li class="green">Допишете цвят на окото: бяло (<code>"white"</code>) и зеница (<code>"black"</code>)</li>
              <li class="green">Натиснете ▶ Приложи и стартирайте играта</li>
            </ul>
            <button type="button" class="pg-hint-toggle" data-toggle-hint="pg-hg74">💡 Покажи подсказка</button>
            <div class="pg-hint-box" id="pg-hg74">ctx.fillStyle = "#FFD700";          // жълто тяло
ctx.arc(birdX, birdY, 18, 0, Math.PI * 2);

ctx.fillStyle = "white";            // бяло на окото
ctx.arc(birdX+7, birdY-5, 6, 0, Math.PI*2);

ctx.fillStyle = "black";            // зеница
ctx.arc(birdX+9, birdY-5, 3, 0, Math.PI*2);</div>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">task74.js</div></div>
              <textarea class="pg-editor pg-editor-tall" id="pg-g74">// 1. Тяло
ctx.fillStyle = "___";
ctx.beginPath();
ctx.arc(birdX, birdY, ___, 0, Math.PI * 2);
ctx.fill();

// 2. Бяло на окото
ctx.fillStyle = "___";
ctx.beginPath();
ctx.arc(birdX + 7, birdY - 5, 6, 0, Math.PI * 2);
ctx.fill();

// 3. Зеница
ctx.fillStyle = "___";
ctx.beginPath();
ctx.arc(birdX + 9, birdY - 5, 3, 0, Math.PI * 2);
ctx.fill();</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" id="pg-apply74">▶ Приложи</button>
              <button type="button" class="pg-btn pg-btn-clear" id="pg-reset74">↺ Нулиране</button>
            </div>
            <div class="pg-out-label">РЕЗУЛТАТ</div>
            <div class="pg-outbox empty" id="pg-og74">Попълнете и натиснете ▶ Приложи</div>
          </div>
        </div>

        <!-- ЗАДАЧА 7.5 -->
        <div class="pg-task" id="pg-t75">
          <div class="pg-task-header">
            <span class="pg-task-title">Трудност - разстоянието между тръбите</span>
          </div>
          <div class="pg-task-body">
            <p class="pg-task-lead"><code>gap</code> е разстоянието между горната и долната тръба. По-малко = по-трудно. Изберете стойност и обяснете.</p>
            <ul class="pg-steps">
              <li>Опитайте <code>gap = 200</code> - лесно ли е?</li>
              <li>Опитайте <code>gap = 100</code> - каква е разликата?</li>
              <li class="green">Изберете стойност и напишете защо в коментара</li>
            </ul>
            <div class="pg-editor-wrap">
              <div class="pg-editor-topbar"><div class="pg-ed-dots"><div class="pg-ed-dot pg-d-r"></div><div class="pg-ed-dot pg-d-y"></div><div class="pg-ed-dot pg-d-g"></div></div><div class="pg-ed-fname">task75.js</div></div>
              <textarea class="pg-editor" id="pg-g75">let gap = ___;   // число между 80 и 220

// Защо избрахте тази стойност?
// Отговор: _______________________________________________</textarea>
            </div>
            <div class="pg-btn-row">
              <button type="button" class="pg-btn pg-btn-run" id="pg-apply75">▶ Приложи</button>
              <button type="button" class="pg-btn pg-btn-clear" id="pg-reset75">↺ Нулиране</button>
            </div>
            <div class="pg-out-label">РЕЗУЛТАТ</div>
            <div class="pg-outbox empty" id="pg-og75">Попълнете и натиснете ▶ Приложи</div>
          </div>
        </div>

        </section>

        <!-- ══ DL PANEL ══ -->
        <section class="tut-section gp-section" id="pg-dl">
          <div class="sh"><span class="sh-badge bg-purple">Стъпка 6</span><h2>Deep Learning - Невронна мрежа и NEAT</h2><div class="line"></div></div>

          <div id="pg-dlPanel" style="display:none;margin-bottom:18px;">
            <div class="pg-dl-grid">
              <div class="pg-panel-box">
                <div class="pg-panel-label">НЕВРОННА МРЕЖА - НАЙ-ДОБРАТА ПТИЦА</div>
                <canvas id="pg-nnCanvas" width="360" height="260" style="width:100%;border-radius:8px;background:#0f172a;display:block;"></canvas>
              </div>
              <div class="pg-panel-box">
                <div class="pg-panel-label">УСПЕВАЕМОСТ ПО ПОКОЛЕНИЯ</div>
                <canvas id="pg-statsCanvas" width="420" height="280" style="width:100%;border-radius:8px;background:#0f172a;display:block;"></canvas>
              </div>
            </div>
            <div class="pg-panel-box">
              <div class="pg-panel-label">СТАТИСТИКА</div>
              <div class="pg-dl-stats" id="pg-dlStats">
                <div class="pg-stat-box" style="background:var(--pg-purple-bg);border:1px solid var(--pg-purple-bd);">
                  <div class="pg-stat-val" style="color:var(--pg-purple);" id="pg-statGen">0</div>
                  <div class="pg-stat-lbl">Поколения</div>
                </div>
                <div class="pg-stat-box" style="background:var(--pg-green-bg);border:1px solid var(--pg-green-bd);">
                  <div class="pg-stat-val" style="color:var(--pg-green);" id="pg-statBest">0</div>
                  <div class="pg-stat-lbl">Най-добър резултат</div>
                </div>
                <div class="pg-stat-box" style="background:var(--pg-blue-bg);border:1px solid var(--pg-blue-bd);">
                  <div class="pg-stat-val" style="color:var(--pg-blue);" id="pg-statAvg">0</div>
                  <div class="pg-stat-lbl">Среден резултат</div>
                </div>
                <div class="pg-stat-box" style="background:var(--pg-orange-bg);border:1px solid var(--pg-orange-bd);">
                  <div class="pg-stat-val" style="color:var(--pg-orange);" id="pg-statPop">20</div>
                  <div class="pg-stat-lbl">Популация</div>
                </div>
              </div>
            </div>
          </div>

          ${block('Какво е невронна мрежа и как работи тук?', `<div class="overview">
              <div class="ov-card"><div class="icon">🧬</div><h3>Невронна мрежа</h3><p>Математически модел, вдъхновен от мозъка. Получава данни (входове), обработва ги в скрит слой и дава решение (изход). Тук: <strong>5 входа → 6 скрити неврона → 1 изход</strong>.</p></div>
              <div class="ov-card"><div class="icon">🔄</div><h3>NEAT алгоритъм</h3><p>20 птици летят паралелно с различни мрежи. Слабите умират, <strong>силните се кръстосват и мутират</strong> - като еволюция в природата. Всяко поколение е по-добро.</p></div>
              <div class="ov-card"><div class="icon">📊</div><h3>Как се учи?</h3><p>Оценката (fitness) = <strong>преминати колони × 1000 + кадри жив</strong>. Колоните са главната цел. Птиците, преминали повече колони, предават гените си на следващото поколение.</p></div>
              <div class="ov-card"><div class="icon">⬆️</div><h3>Защо отрицателна скорост?</h3><p>В компютърната графика <strong>Y=0 е горе</strong>, Y нараства надолу. Скок = <code>velocity = -9</code> → птицата се движи нагоре (Y намалява). Гравитацията добавя +0.5 всеки кадър.</p></div>
            </div>
            ${callout(3, '<strong>Входовете на мрежата:</strong> позиция на птицата (горе/долу) · скорост (пада/се издига) · разстояние до тръбата · разстояние до горния отвор · разстояние до долния отвор. Ако изходът &gt; 0.5 → птицата <strong>скача</strong>. След ~15 поколения птицата лети безкрайно.')}`)}

          ${block('Изтеглете целия код на Flappy Bird', `<div class="pg-download-banner" style="margin-top:0;">
              <div style="font-size:40px;">💾</div>
              <div style="flex:1;min-width:220px;">
                <div style="font-size:15px;font-weight:800;margin-bottom:4px;">Самостоятелен HTML файл</div>
                <div style="font-size:13px;color:var(--pg-muted);">HTML файл с пълния код на играта - Canvas, физика, Deep Learning и визуализации</div>
              </div>
              <button type="button" class="pg-btn pg-btn-run" id="pg-downloadGameBtn" style="flex-shrink:0;padding:12px 22px;font-size:13px;">⬇ Изтегли .html</button>
            </div>`)}
        </section>

        ${summary('Какво научихте?', '<p>Вече знаете как да импортирате модули в Python, как да преобразувате текст в говор с <strong>gTTS</strong> и <strong>pygame</strong>, как работят променливите, условията и циклите в <strong>Flappy Bird</strong> и как еволюционната невронна мрежа (<strong>NEAT</strong>) се научава да играе сама.</p>')}
      </main>
    </div>
  `;
}

export function initPythonGttsArticle() {
  cleanupPythonGttsArticle();
  pgAbortController = new AbortController();
  const { signal } = pgAbortController;

  const root = document.querySelector('.python-gtts-article');
  if (!root) return;

  /* ════════════════════════════════════════════════
     FLAPPY BIRD + NEAT DEEP LEARNING ENGINE
  ════════════════════════════════════════════════ */
  const CW = 340, CH = 480;
  const BIRD_X = 80, BIRD_R = 16;
  const PIPE_W = 52, PIPE_SPEED = 2.8;
  const GAP_DEFAULT = 160;
  const POP_SIZE = 20;

  const canvas = root.querySelector('#pg-gameCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = CW;
  canvas.height = CH;

  let birdY = CH / 2, velocity = 0;
  let gravity = 0.5, jumpForce = -9;
  let customTopBound = null, customBottomBound = null;
  let score = 0, gameRunning = false;
  let pipes = [], gap = GAP_DEFAULT, frameCount = 0;
  let customDrawBird = null;

  class NeuralNet {
    constructor(weights) {
      this.w1 = weights.slice(0, 30);
      this.bh = weights.slice(30, 36);
      this.w2 = weights.slice(36, 42);
      this.bo = weights.slice(42, 43);
    }

    forward(inputs) {
      const h = [];
      for (let j = 0; j < 6; j++) {
        let s = this.bh[j];
        for (let i = 0; i < 5; i++) s += inputs[i] * this.w1[i * 6 + j];
        h.push(Math.max(0, s));
      }
      let o = this.bo[0];
      for (let j = 0; j < 6; j++) o += h[j] * this.w2[j];
      const out = 1 / (1 + Math.exp(-o));
      return { out, h };
    }

    static random() {
      const w = [];
      const scale = Math.sqrt(2 / 5);
      for (let i = 0; i < 43; i++) w.push((Math.random() * 2 - 1) * scale);
      return new NeuralNet(w);
    }

    mutate(rate = 0.15, strength = 0.4) {
      const w = this.allWeights();
      for (let i = 0; i < w.length; i++) {
        if (Math.random() < rate) {
          const gauss = (Math.random() + Math.random() + Math.random() - 1.5) * 0.667;
          w[i] = Math.max(-4, Math.min(4, w[i] + gauss * strength));
        }
      }
      return new NeuralNet(w);
    }

    crossover(other) {
      const a = this.allWeights();
      const b = other.allWeights();
      const cut = Math.floor(Math.random() * a.length);
      return new NeuralNet(a.map((v, i) => (i < cut ? v : b[i])));
    }

    allWeights() {
      return [...this.w1, ...this.bh, ...this.w2, ...this.bo];
    }
  }

  let dlMode = false;
  let generation = 0;
  let population = [];
  let dlPipes = [], dlFrame = 0;
  let dlPipeIdCounter = 0;
  let generationHistory = [];
  let bestNet = null, bestScore = 0, bestFitness = 0;
  let lastNNState = null;

  const LS_KEY = 'flappy_best_net_v2';
  function saveBestNet() {
    try {
      if (!bestNet) return;
      localStorage.setItem(LS_KEY, JSON.stringify({
        w: bestNet.allWeights(),
        score: bestScore,
        fitness: bestFitness
      }));
    } catch (_) {}
  }

  function loadBestNet() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      const obj = JSON.parse(raw);
      if (Array.isArray(obj.w) && obj.w.length === 43) {
        bestNet = new NeuralNet(obj.w);
        bestScore = typeof obj.score === 'number' ? obj.score : 0;
        bestFitness = typeof obj.fitness === 'number' ? obj.fitness : 0;
      }
    } catch (_) {}
  }

  function resetBestNet() {
    try { localStorage.removeItem(LS_KEY); } catch (_) {}
    bestNet = null;
    bestScore = 0;
    bestFitness = 0;
    generationHistory = [];
    lastNNState = null;
    const statBest = root.querySelector('#pg-statBest');
    const statGen = root.querySelector('#pg-statGen');
    const statAvg = root.querySelector('#pg-statAvg');
    if (statBest) statBest.textContent = '0';
    if (statGen) statGen.textContent = '0';
    if (statAvg) statAvg.textContent = '0';
    if (dlMode) {
      generation = 0;
      dlFrame = 0;
      dlPipes = [];
      initPopulation();
      spawnPipe(dlPipes);
    }
    drawNNViz();
    drawStatsChart();
  }
  loadBestNet();

  function spawnPipe(pipeArr) {
    const minTop = 60;
    const maxTop = Math.max(minTop + 20, CH - gap - 120);
    const top = minTop + Math.random() * (maxTop - minTop);
    pipeArr.push({ id: dlPipeIdCounter++, x: CW + 10, top, passed: false });
  }

  function checkCol(by, pipeArr) {
    const topLimit = customTopBound !== null ? customTopBound : BIRD_R;
    const bottomLimit = customBottomBound !== null ? customBottomBound : CH - BIRD_R;
    if (by < topLimit || by > bottomLimit) return true;
    for (const p of pipeArr) {
      if (BIRD_X + BIRD_R > p.x && BIRD_X - BIRD_R < p.x + PIPE_W) {
        if (by - BIRD_R < p.top || by + BIRD_R > p.top + gap) return true;
      }
    }
    return false;
  }

  function getInputs(by, vel, pipeArr) {
    const np = pipeArr.find((p) => p.x + PIPE_W > BIRD_X - BIRD_R)
      || { x: CW, top: CH / 2 - gap / 2 };
    return [
      (by - CH / 2) / (CH / 2),
      vel / 12,
      (np.x - BIRD_X) / CW,
      (by - np.top) / CH,
      (by - (np.top + gap)) / CH
    ];
  }

  function drawCloud(x, y, r) {
    const cx = ((x % (CW + 100)) + (CW + 100)) % (CW + 100);
    ctx.beginPath();
    ctx.arc(cx, y, r, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.7, y - r * 0.3, r * 0.7, 0, Math.PI * 2);
    ctx.arc(cx + r * 1.3, y, r * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBG(fc) {
    const sky = ctx.createLinearGradient(0, 0, 0, CH);
    sky.addColorStop(0, '#87CEEB');
    sky.addColorStop(1, '#d4eeff');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, CW, CH);
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    drawCloud(50 - (fc * 0.25) % (CW + 100), 65, 44);
    drawCloud(195 - (fc * 0.18) % (CW + 100), 95, 34);
    drawCloud(300 - (fc * 0.22) % (CW + 100), 52, 30);
    ctx.fillStyle = '#8BC34A';
    ctx.fillRect(0, CH - 18, CW, 18);
    ctx.fillStyle = '#558B2F';
    ctx.fillRect(0, CH - 8, CW, 8);
  }

  function drawPipeSet(pipeArr) {
    pipeArr.forEach((p) => {
      const g = ctx.createLinearGradient(p.x, 0, p.x + PIPE_W, 0);
      g.addColorStop(0, '#2d9e4f');
      g.addColorStop(0.45, '#4ecb71');
      g.addColorStop(1, '#1a7a38');
      ctx.fillStyle = g;
      ctx.fillRect(p.x, 0, PIPE_W, p.top);
      ctx.fillRect(p.x - 5, p.top - 22, PIPE_W + 10, 22);
      const bot = p.top + gap;
      ctx.fillRect(p.x, bot, PIPE_W, CH - bot);
      ctx.fillRect(p.x - 5, bot, PIPE_W + 10, 22);
      ctx.fillStyle = 'rgba(255,255,255,0.13)';
      ctx.fillRect(p.x + 7, 0, 9, p.top);
      ctx.fillRect(p.x + 7, bot, 9, CH - bot);
    });
  }

  function drawBirdAt(by, color = '#FFD700', alpha = 1) {
    if (customDrawBird && !dlMode) {
      ctx.save();
      ctx.globalAlpha = alpha;
      customDrawBird(ctx, BIRD_X, by);
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(BIRD_X, by);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, BIRD_R, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath();
    ctx.ellipse(-4, 6, 10, 5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(6, -4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(7.5, -4, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF6B00';
    ctx.beginPath();
    ctx.moveTo(13, -2);
    ctx.lineTo(21, 0);
    ctx.lineTo(13, 3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawScoreBox(txt, sub = '') {
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.roundRect(CW / 2 - 64, 8, 128, sub ? 42 : 30, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19px Nunito,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(txt, CW / 2, 28);
    if (sub) {
      ctx.font = '11px JetBrains Mono,monospace';
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.fillText(sub, CW / 2, 43);
    }
    const sd = root.querySelector('#pg-scoreDisplay');
    if (sd) sd.textContent = typeof txt === 'number' ? String(txt) : String(score);
  }

  /* ════════════════════════════════════════════════
     MANUAL GAME
  ════════════════════════════════════════════════ */
  function jump() {
    if (gameRunning && !dlMode) velocity = jumpForce;
  }

  function gameLoop() {
    if (!gameRunning || dlMode) {
      pgAnimId = null;
      return;
    }
    frameCount++;
    velocity += gravity;
    birdY += velocity;
    if (frameCount % 88 === 0) spawnPipe(pipes);
    pipes.forEach((p) => { p.x -= PIPE_SPEED; });
    pipes = pipes.filter((p) => p.x > -PIPE_W - 10);
    pipes.forEach((p) => {
      if (!p.passed && p.x + PIPE_W < BIRD_X) {
        p.passed = true;
        score++;
      }
    });
    if (checkCol(birdY, pipes)) {
      endGame();
      return;
    }
    drawBG(frameCount);
    drawPipeSet(pipes);
    drawBirdAt(birdY);
    drawScoreBox(score);
    pgAnimId = window.requestAnimationFrame(gameLoop);
  }

  function startGame() {
    if (gameRunning || dlMode) return;
    if (pgAnimId !== null) window.cancelAnimationFrame(pgAnimId);
    gameRunning = true;
    birdY = CH / 2;
    velocity = 0;
    pipes = [];
    score = 0;
    frameCount = 0;
    spawnPipe(pipes);
    pgAnimId = window.requestAnimationFrame(gameLoop);
  }

  function endGame() {
    gameRunning = false;
    if (pgAnimId !== null) {
      window.cancelAnimationFrame(pgAnimId);
      pgAnimId = null;
    }
    drawBG(frameCount);
    drawPipeSet(pipes);
    drawBirdAt(birdY);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, CW, CH);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px Nunito,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Край!', CW / 2, CH / 2 - 30);
    ctx.font = '16px Nunito,sans-serif';
    ctx.fillText('Резултат: ' + score, CW / 2, CH / 2 + 5);
    ctx.font = '13px Nunito,sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fillText('Натиснете ↺ Рестарт', CW / 2, CH / 2 + 32);
  }

  function resetGame() {
    if (dlMode) stopDL(false);
    gameRunning = false;
    if (pgAnimId !== null) {
      window.cancelAnimationFrame(pgAnimId);
      pgAnimId = null;
    }
    birdY = CH / 2;
    velocity = 0;
    pipes = [];
    score = 0;
    frameCount = 0;
    drawBG(0);
    drawBirdAt(birdY);
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.fillRect(0, 0, CW, CH);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Nunito,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🐦 Flappy Bird', CW / 2, CH / 2 - 24);
    ctx.font = '15px Nunito,sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText('Кликнете тук за скок', CW / 2, CH / 2 + 10);
    ctx.font = '12px JetBrains Mono,monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillText('или SPACE', CW / 2, CH / 2 + 32);
    const sd = root.querySelector('#pg-scoreDisplay');
    if (sd) sd.textContent = '0';
  }

  canvas.addEventListener('click', () => {
    if (dlMode) return;
    if (!gameRunning) startGame();
    else jump();
  }, { signal });

  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space') return;
    const active = document.activeElement;
    if (active && (
      active.tagName === 'INPUT' ||
      active.tagName === 'TEXTAREA' ||
      active.tagName === 'SELECT' ||
      active.isContentEditable
    )) {
      return;
    }
    if (!dlMode && (gameRunning || active === canvas)) {
      e.preventDefault();
      if (!gameRunning) startGame();
      else jump();
    }
  }, { signal });

  resetGame();

  /* ════════════════════════════════════════════════
     DEEP LEARNING - NEAT АЛГОРИТЪМ
  ════════════════════════════════════════════════ */
  function initPopulation() {
    population = [];
    for (let i = 0; i < POP_SIZE; i++) {
      let net;
      if (bestNet) {
        if (i === 0) net = new NeuralNet(bestNet.allWeights());
        else if (i <= 5) net = bestNet.mutate(0.08, 0.18);
        else if (i <= 14) net = bestNet.mutate(0.25, 0.5);
        else net = NeuralNet.random();
      } else {
        net = NeuralNet.random();
      }
      population.push({
        net,
        birdY: CH / 2 + (Math.random() - 0.5) * 40,
        vel: 0,
        alive: true,
        pipes: 0,
        frames: 0,
        fitness: 0,
        seenPipes: new Set(),
        color: `hsl(${(i / POP_SIZE) * 300},80%,60%)`
      });
    }
  }

  function dlLoop() {
    if (!dlMode) {
      pgDlAnimId = null;
      return;
    }
    dlFrame++;

    if (dlFrame % 88 === 0) spawnPipe(dlPipes);
    dlPipes.forEach((p) => { p.x -= PIPE_SPEED; });
    dlPipes = dlPipes.filter((p) => p.x > -PIPE_W - 10);

    dlPipes.forEach((p) => {
      if (!p.passed && p.x + PIPE_W < BIRD_X) p.passed = true;
    });

    let aliveCount = 0;
    let bestThisFrame = null;

    population.forEach((b) => {
      if (!b.alive) return;
      aliveCount++;
      b.frames++;

      dlPipes.forEach((p) => {
        if (p.passed && !b.seenPipes.has(p.id)) {
          b.seenPipes.add(p.id);
          b.pipes++;
        }
      });

      b.fitness = b.pipes * 1000 + b.frames;

      if (b.pipes > bestScore || (b.pipes === bestScore && b.fitness > bestFitness)) {
        bestScore = b.pipes;
        bestFitness = b.fitness;
        bestNet = b.net;
        const statBest = root.querySelector('#pg-statBest');
        if (statBest) statBest.textContent = String(bestScore);
        saveBestNet();
      }

      const inputs = getInputs(b.birdY, b.vel, dlPipes);
      const { out, h } = b.net.forward(inputs);

      if (!bestThisFrame || b.fitness > bestThisFrame.fitness) {
        bestThisFrame = b;
        lastNNState = { inputs, hidden: h, output: out, net: b.net };
      }

      if (out > 0.5) b.vel = jumpForce;
      b.vel += gravity;
      b.birdY += b.vel;

      if (checkCol(b.birdY, dlPipes)) {
        b.alive = false;
      }
    });

    drawBG(dlFrame);
    drawPipeSet(dlPipes);
    population.filter((b) => !b.alive).forEach((b) => drawBirdAt(b.birdY, '#aaa', 0.15));
    population.filter((b) => b.alive).forEach((b) => drawBirdAt(b.birdY, b.color, 0.85));
    if (bestThisFrame) drawBirdAt(bestThisFrame.birdY, '#FFD700', 1);

    const topPipes = Math.max(...population.map((b) => b.pipes));
    drawScoreBox(topPipes, `Поколение ${generation} · ${aliveCount}/${POP_SIZE} живи`);

    const dlGen = root.querySelector('#pg-dlGen');
    const dlAlive = root.querySelector('#pg-dlAlive');
    const dlGenDisp = root.querySelector('#pg-dlGenDisplay');
    if (dlGen) dlGen.textContent = String(generation);
    if (dlAlive) dlAlive.textContent = String(aliveCount);
    if (dlGenDisp) dlGenDisp.style.display = 'inline';

    if (aliveCount === 0) {
      evolve();
      return;
    }

    pgDlAnimId = window.requestAnimationFrame(dlLoop);
  }

  function evolve() {
    population.sort((a, b) => b.fitness - a.fitness);

    if (population[0] && (population[0].pipes > bestScore || (population[0].pipes === bestScore && population[0].fitness > bestFitness))) {
      bestScore = population[0].pipes;
      bestFitness = population[0].fitness;
      bestNet = population[0].net;
      saveBestNet();
    }

    const best = population[0].pipes;
    const avg = Number((population.reduce((s, b) => s + b.pipes, 0) / POP_SIZE).toFixed(1));
    generationHistory.push({ gen: generation, best, avg });

    const statGen = root.querySelector('#pg-statGen');
    const statBest = root.querySelector('#pg-statBest');
    const statAvg = root.querySelector('#pg-statAvg');
    if (statGen) statGen.textContent = String(generation);
    if (statBest) statBest.textContent = String(bestScore);
    if (statAvg) statAvg.textContent = String(avg);

    const dlPanel = root.querySelector('#pg-dlPanel');
    if (dlPanel && dlPanel.style.display !== 'none') {
      drawNNViz();
      drawStatsChart();
    }

    generation++;

    const recentGens = generationHistory.slice(-5);
    const isStuck = recentGens.length >= 5 &&
      Math.max(...recentGens.map((g) => g.best)) - Math.min(...recentGens.map((g) => g.best)) <= 1;
    const mutRate = isStuck ? 0.30 : 0.18;
    const mutStrength = isStuck ? 0.7 : 0.4;

    const newPop = [];
    const elite = population.slice(0, 4);
    if (bestNet) {
      newPop.push({
        net: new NeuralNet(bestNet.allWeights()),
        birdY: CH / 2 + (Math.random() - 0.5) * 30,
        vel: 0, alive: true, pipes: 0, frames: 0, fitness: 0, seenPipes: new Set(),
        color: '#FFD700'
      });
    }

    elite.slice(0, bestNet ? 3 : 4).forEach((e) => newPop.push({
      net: e.net,
      birdY: CH / 2 + (Math.random() - 0.5) * 30,
      vel: 0, alive: true, pipes: 0, frames: 0, fitness: 0, seenPipes: new Set(),
      color: e.color
    }));

    for (let i = 0; i < 2; i++) {
      newPop.push({
        net: elite[i % 2].net.mutate(0.08, 0.15),
        birdY: CH / 2 + (Math.random() - 0.5) * 30,
        vel: 0, alive: true, pipes: 0, frames: 0, fitness: 0, seenPipes: new Set(),
        color: elite[i % 2].color
      });
    }

    const freshCount = isStuck ? 4 : 1;
    for (let i = 0; i < freshCount; i++) {
      newPop.push({
        net: NeuralNet.random(),
        birdY: CH / 2 + (Math.random() - 0.5) * 60,
        vel: 0, alive: true, pipes: 0, frames: 0, fitness: 0, seenPipes: new Set(),
        color: `hsl(${Math.random() * 360},80%,65%)`
      });
    }

    const totalFitness = population.reduce((s, b) => s + Math.max(b.fitness, 1), 0);
    const weightedPick = () => {
      let r = Math.random() * totalFitness;
      for (const b of population) {
        r -= Math.max(b.fitness, 1);
        if (r <= 0) return b;
      }
      return population[0];
    };

    while (newPop.length < POP_SIZE) {
      const useTournament = Math.random() < 0.6;
      const pick = useTournament
        ? (() => {
            const candidates = Array.from({ length: 4 }, () =>
              population[Math.floor(Math.random() * population.length)]
            );
            return candidates.reduce((bestItem, c) => (c.fitness > bestItem.fitness ? c : bestItem));
          })()
        : weightedPick();

      const parent2 = (() => {
        const candidates = Array.from({ length: 3 }, () =>
          population[Math.floor(Math.random() * population.length)]
        );
        return candidates.reduce((bestItem, c) => (c.fitness > bestItem.fitness ? c : bestItem));
      })();

      const child = pick.net.crossover(parent2.net).mutate(mutRate, mutStrength);
      newPop.push({
        net: child,
        birdY: CH / 2 + (Math.random() - 0.5) * 60,
        vel: 0, alive: true, pipes: 0, frames: 0, fitness: 0, seenPipes: new Set(),
        color: `hsl(${Math.random() * 300},78%,58%)`
      });
    }

    population = newPop;
    dlPipes = [];
    dlFrame = 0;
    spawnPipe(dlPipes);

    if (dlMode) {
      pgDlAnimId = window.requestAnimationFrame(dlLoop);
    }
  }

  function startDL() {
    if (pgAnimId !== null) {
      window.cancelAnimationFrame(pgAnimId);
      pgAnimId = null;
    }
    if (pgDlAnimId !== null) {
      window.cancelAnimationFrame(pgDlAnimId);
      pgDlAnimId = null;
    }
    gameRunning = false;
    dlMode = true;
    generation = 0;
    dlFrame = 0;
    dlPipes = [];
    dlPipeIdCounter = 0;
    generationHistory = [];
    if (!bestNet) loadBestNet();

    const dlBtn = root.querySelector('#pg-dlBtn');
    const dlPanel = root.querySelector('#pg-dlPanel');
    const dlGenDisp = root.querySelector('#pg-dlGenDisplay');
    const statBest = root.querySelector('#pg-statBest');
    if (dlBtn) {
      dlBtn.textContent = '⏹ Стоп DL';
      dlBtn.classList.add('is-running');
    }
    if (dlPanel) dlPanel.style.display = 'block';
    if (dlGenDisp) dlGenDisp.style.display = 'inline';
    if (statBest) statBest.textContent = String(bestScore);

    initPopulation();
    spawnPipe(dlPipes);
    setPgTimeout(() => {
      drawNNViz();
      drawStatsChart();
    }, 60);
    pgDlAnimId = window.requestAnimationFrame(dlLoop);
  }

  function stopDL(shouldReset = true) {
    dlMode = false;
    if (pgDlAnimId !== null) {
      window.cancelAnimationFrame(pgDlAnimId);
      pgDlAnimId = null;
    }
    const dlBtn = root.querySelector('#pg-dlBtn');
    const dlGenDisp = root.querySelector('#pg-dlGenDisplay');
    const dlPanel = root.querySelector('#pg-dlPanel');
    const statGen = root.querySelector('#pg-statGen');
    const statBest = root.querySelector('#pg-statBest');
    const statPop = root.querySelector('#pg-statPop');

    if (dlBtn) {
      dlBtn.textContent = '🧠 Deep Learning';
      dlBtn.classList.remove('is-running');
    }
    if (dlGenDisp) dlGenDisp.style.display = 'none';
    if (dlPanel) dlPanel.style.display = 'block';
    if (statGen) statGen.textContent = String(generation);
    if (statBest) statBest.textContent = String(bestScore);
    if (statPop) statPop.textContent = String(POP_SIZE);

    setPgTimeout(() => {
      drawNNViz();
      drawStatsChart();
    }, 80);
    if (shouldReset) resetGame();
  }

  function drawNNViz() {
    const c = root.querySelector('#pg-nnCanvas');
    if (!c) return;
    const x = c.getContext('2d');
    const W = c.width, H = c.height;

    x.fillStyle = '#0d1117';
    x.fillRect(0, 0, W, H);

    if (!lastNNState && !bestNet) {
      x.fillStyle = 'rgba(255,255,255,0.55)';
      x.font = 'bold 13px Nunito,sans-serif';
      x.textAlign = 'center';
      x.fillText('Стартирайте Deep Learning', W / 2, H / 2 - 8);
      x.font = '11px Nunito,sans-serif';
      x.fillStyle = 'rgba(255,255,255,0.35)';
      x.fillText('за да видите невронната мрежа', W / 2, H / 2 + 12);
      return;
    }

    const ins = lastNNState ? lastNNState.inputs : new Array(5).fill(0);
    const hids = lastNNState ? lastNNState.hidden : new Array(6).fill(0);
    const oact = lastNNState ? lastNNState.output : 0.5;
    const hMax = Math.max(...hids, 1);
    const hNorm = hids.map((v) => v / hMax);

    const IN_LABELS = ['Позиция', 'Скорост', 'Разст.', 'Горе', 'Долу'];
    const layerColors = ['#3b82f6', '#a78bfa', '#f59e0b'];
    const layerTitles = ['ВХОД', 'СКРИТ', 'ИЗХОД'];
    const layers = [5, 6, 1];

    const TITLE_H = 18;
    const LABEL_W = 56;
    const OUT_W = 62;
    const BAR_H = 24;
    const LEG_H = 16;
    const PAD = 6;

    const netX0 = PAD + LABEL_W;
    const netX1 = W - PAD - OUT_W;
    const netW = netX1 - netX0;
    const netY0 = PAD + TITLE_H + 4;
    const netY1 = H - BAR_H - LEG_H - 8;
    const netH = netY1 - netY0;

    const NODE_R = Math.min(13, Math.floor((netH / 6) * 0.42));
    const LAYER_X = [netX0 + netW * 0.12, netX0 + netW * 0.50, netX0 + netW * 0.88];

    const nodePos = layers.map((n, li) => {
      const spacing = netH / (n + 1);
      return Array.from({ length: n }, (_, ni) => ({
        x: LAYER_X[li],
        y: netY0 + spacing * (ni + 1)
      }));
    });

    layerTitles.forEach((t, i) => {
      x.fillStyle = layerColors[i];
      x.font = 'bold 8px JetBrains Mono,monospace';
      x.textAlign = 'center';
      x.fillText(t, LAYER_X[i], PAD + TITLE_H - 3);
    });

    const net = (lastNNState && lastNNState.net) || bestNet || NeuralNet.random();
    for (let li = 0; li < 2; li++) {
      const wArr = li === 0 ? net.w1 : net.w2;
      for (let i = 0; i < layers[li]; i++) {
        for (let j = 0; j < layers[li + 1]; j++) {
          const w = wArr[i * layers[li + 1] + j] || 0;
          const strength = Math.min(Math.abs(w) / 1.5, 1);
          const alpha = 0.07 + strength * 0.5;
          x.beginPath();
          x.moveTo(nodePos[li][i].x + NODE_R, nodePos[li][i].y);
          x.lineTo(nodePos[li + 1][j].x - NODE_R, nodePos[li + 1][j].y);
          x.strokeStyle = w > 0 ? `rgba(52,211,153,${alpha})` : `rgba(248,113,113,${alpha})`;
          x.lineWidth = 0.5 + strength * 2;
          x.stroke();
        }
      }
    }

    const rawActs = [ins, hids, [oact]];
    const normActs = [ins.map((v) => Math.min(1, Math.abs(v))), hNorm, [oact]];

    layers.forEach((n, li) => {
      nodePos[li].forEach((p, ni) => {
        const visualAct = Math.max(0, Math.min(1, normActs[li][ni] || 0));
        const rawVal = rawActs[li][ni] ?? 0;

        if (visualAct > 0.55) {
          x.beginPath();
          x.arc(p.x, p.y, NODE_R + 5, 0, Math.PI * 2);
          const glowAlpha = Math.round(visualAct * 35).toString(16).padStart(2, '0');
          x.fillStyle = layerColors[li] + glowAlpha;
          x.fill();
        }

        const grd = x.createRadialGradient(p.x - NODE_R * 0.3, p.y - NODE_R * 0.3, 1, p.x, p.y, NODE_R);
        grd.addColorStop(0, layerColors[li] + 'ff');
        grd.addColorStop(1, layerColors[li] + '33');
        x.beginPath();
        x.arc(p.x, p.y, NODE_R, 0, Math.PI * 2);
        x.fillStyle = grd;
        x.globalAlpha = 0.25 + visualAct * 0.75;
        x.fill();
        x.globalAlpha = 1;

        x.beginPath();
        x.arc(p.x, p.y, NODE_R, 0, Math.PI * 2);
        x.strokeStyle = layerColors[li] + 'bb';
        x.lineWidth = 1.5;
        x.stroke();

        x.fillStyle = '#ffffff';
        x.font = `bold ${NODE_R >= 12 ? 9 : 8}px JetBrains Mono,monospace`;
        x.textAlign = 'center';
        x.fillText(rawVal.toFixed(2), p.x, p.y + 3.5);

        if (li === 0) {
          x.textAlign = 'right';
          x.fillStyle = '#ffffff';
          x.font = 'bold 9px Nunito,sans-serif';
          x.fillText(IN_LABELS[ni], p.x - NODE_R - 5, p.y + 3);
        } else if (li === 1) {
          x.textAlign = 'left';
          x.fillStyle = 'rgba(200,180,255,0.9)';
          x.font = 'bold 8px JetBrains Mono,monospace';
          x.fillText('H' + (ni + 1), p.x + NODE_R + 4, p.y + 3);
        } else {
          x.textAlign = 'left';
          x.fillStyle = oact > 0.5 ? '#fbbf24' : '#93c5fd';
          x.font = 'bold 10px Nunito,sans-serif';
          x.fillText(oact > 0.5 ? 'СКОК ↑' : 'не скача', p.x + NODE_R + 5, p.y + 3);
        }
      });
    });

    const ly = H - BAR_H - LEG_H + 2;
    x.fillStyle = 'rgba(52,211,153,0.85)';
    x.fillRect(PAD, ly, 18, 4);
    x.fillStyle = '#ffffff';
    x.font = '8px Nunito,sans-serif';
    x.textAlign = 'left';
    x.fillText('+ връзка', PAD + 22, ly + 4);
    x.fillStyle = 'rgba(248,113,113,0.85)';
    x.fillRect(PAD + 72, ly, 18, 4);
    x.fillStyle = '#ffffff';
    x.fillText('− връзка', PAD + 94, ly + 4);

    const barY = H - BAR_H + 4;
    const barW = W - PAD * 2, barH = 10;
    x.fillStyle = 'rgba(255,255,255,0.08)';
    x.fillRect(PAD, barY, barW, barH);
    x.fillStyle = oact > 0.5 ? '#fbbf24' : '#3b82f6';
    x.fillRect(PAD, barY, barW * oact, barH);
    x.fillStyle = '#ffffff';
    x.font = 'bold 8px JetBrains Mono,monospace';
    x.textAlign = 'center';
    x.fillText(`изход = ${oact.toFixed(3)}   ${oact > 0.5 ? '→ СКОК' : '→ не скача'}`, W / 2, barY - 2);
  }

  function drawStatsChart() {
    const c = root.querySelector('#pg-statsCanvas');
    if (!c) return;
    const x = c.getContext('2d');
    const W = c.width, H = c.height;
    x.fillStyle = '#0d1117';
    x.fillRect(0, 0, W, H);

    if (generationHistory.length < 2) {
      x.fillStyle = 'rgba(255,255,255,0.35)';
      x.font = '13px Nunito,sans-serif';
      x.textAlign = 'center';
      x.fillText('Нужни са поне 2 поколения', W / 2, H / 2 - 8);
      x.font = '11px Nunito,sans-serif';
      x.fillStyle = 'rgba(255,255,255,0.2)';
      x.fillText('продължете Deep Learning...', W / 2, H / 2 + 12);
      return;
    }

    const PAD = { t: 28, r: 16, b: 38, l: 42 };
    const cW = W - PAD.l - PAD.r, cH = H - PAD.t - PAD.b;
    const maxVal = Math.max(...generationHistory.map((d) => d.best), 1);
    const minGen = generationHistory[0].gen;
    const maxGen = generationHistory[generationHistory.length - 1].gen;

    const toX = (g) => PAD.l + ((g - minGen) / Math.max(maxGen - minGen, 1)) * cW;
    const toY = (v) => PAD.t + cH - (v / maxVal) * cH;

    for (let i = 0; i <= 4; i++) {
      const y2 = PAD.t + (i / 4) * cH;
      x.strokeStyle = 'rgba(255,255,255,0.06)';
      x.lineWidth = 1;
      x.beginPath();
      x.moveTo(PAD.l, y2);
      x.lineTo(PAD.l + cW, y2);
      x.stroke();
      x.fillStyle = 'rgba(255,255,255,0.35)';
      x.font = '9px JetBrains Mono,monospace';
      x.textAlign = 'right';
      x.fillText(String(Math.round(maxVal * (1 - i / 4))), PAD.l - 6, y2 + 3);
    }

    x.strokeStyle = 'rgba(255,255,255,0.15)';
    x.lineWidth = 1;
    x.beginPath();
    x.moveTo(PAD.l, PAD.t + cH);
    x.lineTo(PAD.l + cW, PAD.t + cH);
    x.stroke();

    x.save();
    x.translate(12, PAD.t + cH / 2);
    x.rotate(-Math.PI / 2);
    x.fillStyle = 'rgba(255,255,255,0.35)';
    x.font = '9px JetBrains Mono,monospace';
    x.textAlign = 'center';
    x.fillText('ПРЕМИНАТИ КОЛОНИ', 0, 0);
    x.restore();

    x.beginPath();
    generationHistory.forEach((d, i) => (i === 0 ? x.moveTo(toX(d.gen), toY(d.avg)) : x.lineTo(toX(d.gen), toY(d.avg))));
    x.lineTo(toX(maxGen), PAD.t + cH);
    x.lineTo(PAD.l, PAD.t + cH);
    x.closePath();
    x.fillStyle = 'rgba(99,102,241,0.15)';
    x.fill();

    x.beginPath();
    generationHistory.forEach((d, i) => (i === 0 ? x.moveTo(toX(d.gen), toY(d.avg)) : x.lineTo(toX(d.gen), toY(d.avg))));
    x.strokeStyle = 'rgba(139,92,246,0.7)';
    x.lineWidth = 1.5;
    x.stroke();

    x.beginPath();
    generationHistory.forEach((d, i) => (i === 0 ? x.moveTo(toX(d.gen), toY(d.best)) : x.lineTo(toX(d.gen), toY(d.best))));
    x.lineTo(toX(maxGen), PAD.t + cH);
    x.lineTo(PAD.l, PAD.t + cH);
    x.closePath();
    x.fillStyle = 'rgba(52,211,153,0.12)';
    x.fill();

    x.beginPath();
    generationHistory.forEach((d, i) => (i === 0 ? x.moveTo(toX(d.gen), toY(d.best)) : x.lineTo(toX(d.gen), toY(d.best))));
    x.strokeStyle = '#34d399';
    x.lineWidth = 2.2;
    x.stroke();

    generationHistory.forEach((d) => {
      x.beginPath();
      x.arc(toX(d.gen), toY(d.best), 3.5, 0, Math.PI * 2);
      x.fillStyle = '#34d399';
      x.fill();
      if (d.best > 0) {
        x.fillStyle = 'rgba(52,211,153,0.75)';
        x.font = '8px JetBrains Mono,monospace';
        x.textAlign = 'center';
        x.fillText(String(d.best), toX(d.gen), toY(d.best) - 6);
      }
    });

    const step = Math.max(1, Math.floor(generationHistory.length / 6));
    generationHistory.filter((_, i) => i % step === 0).forEach((d) => {
      x.fillStyle = 'rgba(255,255,255,0.35)';
      x.font = '9px JetBrains Mono,monospace';
      x.textAlign = 'center';
      x.fillText('G' + d.gen, toX(d.gen), H - PAD.b + 12);
    });

    x.font = 'bold 9px JetBrains Mono,monospace';
    x.textAlign = 'left';
    x.fillStyle = '#34d399';
    x.fillRect(PAD.l, 10, 14, 7);
    x.fillStyle = 'rgba(255,255,255,0.65)';
    x.fillText('НАЙ-ДОБЪР резултат', PAD.l + 18, 17);
    x.fillStyle = 'rgba(139,92,246,0.7)';
    x.fillRect(PAD.l + 145, 10, 14, 7);
    x.fillStyle = 'rgba(255,255,255,0.65)';
    x.fillText('СРЕДЕН', PAD.l + 163, 17);
  }

  setPgInterval(() => {
    const dlPanel = root.querySelector('#pg-dlPanel');
    if (dlMode && dlPanel && dlPanel.style.display !== 'none') {
      drawNNViz();
      if (generationHistory.length >= 2) drawStatsChart();
    }
  }, 800);

  root.querySelector('#pg-resetBtn')?.addEventListener('click', resetGame, { signal });
  root.querySelector('#pg-dlBtn')?.addEventListener('click', () => (dlMode ? stopDL(true) : startDL()), { signal });
  root.querySelector('#pg-resetAIBtn')?.addEventListener('click', resetBestNet, { signal });

  /* ════════════════════════════════════════════════
     STUDENT TASKS 7.1 - 7.5
  ════════════════════════════════════════════════ */
  function setTaskOut(outId, msg, isErr = false) {
    const out = root.querySelector('#' + outId);
    if (!out) return;
    out.className = 'pg-outbox' + (isErr ? ' err' : '');
    out.textContent = msg;
  }

  function resetTaskBox(edId, outId, defaultMsg = 'Попълнете и натиснете ▶ Приложи') {
    const ta = root.querySelector('#' + edId);
    const out = root.querySelector('#' + outId);
    if (typeof resetFillEditor === 'function') resetFillEditor(edId);
    else if (ta) ta.value = ta.defaultValue;
    if (out) {
      out.className = 'pg-outbox empty';
      out.textContent = defaultMsg;
    }
  }

  root.querySelector('#pg-apply71')?.addEventListener('click', () => {
    const code = root.querySelector('#pg-g71')?.value || '';
    const mg = code.match(/gravity\s*=\s*(-?\d+(?:\.\d+)?)/);
    const mj = code.match(/jumpForce\s*=\s*(-?\d+(?:\.\d+)?)/);
    if (!mg || !mj) {
      setTaskOut('pg-og71', '❌ Попълнете числови стойности за gravity и jumpForce в празните полета.', true);
      return;
    }
    const gVal = parseFloat(mg[1]);
    const jVal = parseFloat(mj[1]);
    if (gVal <= 0 || gVal > 2) {
      setTaskOut('pg-og71', '❌ gravity трябва да е положително число (напр. 0.3 - 0.8).', true);
      return;
    }
    if (jVal >= 0 || jVal < -20) {
      setTaskOut('pg-og71', '❌ jumpForce трябва да е отрицателно число (напр. -6 до -12), за да скача птицата нагоре.', true);
      return;
    }
    gravity = gVal;
    jumpForce = jVal;
    setTaskOut('pg-og71', `✅ Приложено! gravity = ${gravity}, jumpForce = ${jumpForce}. Кликнете върху играта, за да тествате.`);
  }, { signal });

  root.querySelector('#pg-reset71')?.addEventListener('click', () => {
    gravity = 0.5;
    jumpForce = -9;
    resetTaskBox('pg-g71', 'pg-og71');
  }, { signal });

  root.querySelector('#pg-apply72')?.addEventListener('click', () => {
    const code = root.querySelector('#pg-g72')?.value || '';
    const okVel = /velocity\s*\+=\s*gravity\b/.test(code);
    const okPos = /birdY\s*\+=\s*velocity\b/.test(code);
    if (!okVel || !okPos) {
      setTaskOut('pg-og72', '❌ Проверете двата реда: velocity += gravity и birdY += velocity.', true);
      return;
    }
    setTaskOut('pg-og72', '✅ Отлично! Физиката на падането е вярна: гравитацията променя скоростта, а скоростта променя birdY.');
  }, { signal });

  root.querySelector('#pg-reset72')?.addEventListener('click', () => {
    resetTaskBox('pg-g72', 'pg-og72');
  }, { signal });

  root.querySelector('#pg-apply73')?.addEventListener('click', () => {
    const code = root.querySelector('#pg-g73')?.value || '';
    const m = code.match(/birdY\s*<\s*(-?\d+(?:\.\d+)?)\s*\|\|\s*birdY\s*>\s*(-?\d+(?:\.\d+)?)/);
    if (!m) {
      setTaskOut('pg-og73', '❌ Попълнете граничните числа в условието: if (birdY < 0 || birdY > 480) return true;', true);
      return;
    }
    const topB = parseFloat(m[1]);
    const botB = parseFloat(m[2]);
    if (topB < 0 || botB > 480 || topB >= botB) {
      setTaskOut('pg-og73', '❌ Границите трябва да са в интервала от 0 до 480 (напр. 0 и 480).', true);
      return;
    }
    customTopBound = Math.max(BIRD_R, topB);
    customBottomBound = Math.min(CH - BIRD_R, botB);
    setTaskOut('pg-og73', `✅ Границите за сблъсък са зададени: горе = ${topB}px, долу = ${botB}px.`);
  }, { signal });

  root.querySelector('#pg-reset73')?.addEventListener('click', () => {
    customTopBound = null;
    customBottomBound = null;
    resetTaskBox('pg-g73', 'pg-og73');
  }, { signal });

  root.querySelector('#pg-apply74')?.addEventListener('click', () => {
    const code = root.querySelector('#pg-g74')?.value || '';
    const fills = [...code.matchAll(/ctx\.fillStyle\s*=\s*["']([^"']+)["']/g)].map((m) => m[1].trim());
    const radMatch = code.match(/ctx\.arc\(\s*birdX\s*,\s*birdY\s*,\s*(\d+(?:\.\d+)?)/);
    if (fills.length < 3 || fills.some((f) => f === '___') || !radMatch) {
      setTaskOut('pg-og74', '❌ Попълнете трите цвята (тяло, око, зеница) и радиуса (число) в празните полета.', true);
      return;
    }
    const bodyColor = fills[0];
    const eyeWhite = fills[1];
    const pupilColor = fills[2];
    const radius = Math.max(8, Math.min(30, parseFloat(radMatch[1])));

    customDrawBird = (c, bx, by) => {
      c.fillStyle = bodyColor;
      c.beginPath();
      c.arc(bx, by, radius, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = eyeWhite;
      c.beginPath();
      c.arc(bx + 7, by - 5, 6, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = pupilColor;
      c.beginPath();
      c.arc(bx + 9, by - 5, 3, 0, Math.PI * 2);
      c.fill();
    };
    if (!gameRunning && !dlMode) {
      resetGame();
    }
    setTaskOut('pg-og74', `✅ Персонализираната птица е приложена! Цвят: ${bodyColor}, радиус: ${radius}px.`);
  }, { signal });

  root.querySelector('#pg-reset74')?.addEventListener('click', () => {
    customDrawBird = null;
    resetGame();
    resetTaskBox('pg-g74', 'pg-og74');
  }, { signal });

  root.querySelector('#pg-apply75')?.addEventListener('click', () => {
    const code = root.querySelector('#pg-g75')?.value || '';
    const m = code.match(/let\s+gap\s*=\s*(\d+(?:\.\d+)?)/);
    if (!m) {
      setTaskOut('pg-og75', '❌ Попълнете числова стойност за gap (между 80 и 220).', true);
      return;
    }
    const val = parseFloat(m[1]);
    if (val < 80 || val > 220) {
      setTaskOut('pg-og75', '❌ Стойността на gap трябва да е между 80 и 220.', true);
      return;
    }
    gap = val;
    pipes = [];
    dlPipes = [];
    if (gameRunning) spawnPipe(pipes);
    if (dlMode) spawnPipe(dlPipes);
    setTaskOut('pg-og75', `✅ Приложено! Разстоянието между тръбите вече е ${gap}px.`);
  }, { signal });

  root.querySelector('#pg-reset75')?.addEventListener('click', () => {
    gap = GAP_DEFAULT;
    pipes = [];
    dlPipes = [];
    if (gameRunning) spawnPipe(pipes);
    if (dlMode) spawnPipe(dlPipes);
    resetTaskBox('pg-g75', 'pg-og75');
  }, { signal });

  /* ════════════════════════════════════════════════
     DOWNLOAD SELF-CONTAINED FLAPPY BIRD HTML
  ════════════════════════════════════════════════ */
  root.querySelector('#pg-downloadGameBtn')?.addEventListener('click', () => {
    const html = `<!DOCTYPE html>
<html lang="bg">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Flappy Bird + Deep Learning (NEAT)</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0d1117;color:#fff;font-family:system-ui,-apple-system,sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:24px 16px}
h1{font-size:22px;font-weight:900;margin-bottom:4px}
.sub{color:rgba(255,255,255,.55);font-size:13px;margin-bottom:18px;font-family:monospace}
.game-wrap{background:#1e2535;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.6);margin-bottom:18px}
canvas#gameCanvas{display:block;width:340px;height:480px;cursor:pointer}
.ctrl{display:flex;gap:8px;align-items:center;padding:12px 14px;background:#2a3245;flex-wrap:wrap}
.btn{font-family:monospace;font-size:12px;font-weight:700;padding:8px 14px;border-radius:8px;border:none;cursor:pointer}
.b-reset{background:#374151;color:#e5e7eb}
.b-dl{background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff}
#scoreDisplay{font-family:monospace;font-size:12px;color:rgba(255,255,255,.75)}
.info{font-family:monospace;font-size:11px;color:rgba(255,255,255,.4);margin-top:8px;text-align:center}
</style>
</head>
<body>
<h1>🐦 Flappy Bird + Deep Learning</h1>
<div class="sub">NEAT алгоритъм · невронна мрежа · еволюция</div>
<div class="game-wrap">
  <canvas id="gameCanvas" width="340" height="480"></canvas>
  <div class="ctrl">
    <button class="btn b-reset" onclick="resetGame()">↺ Рестарт</button>
    <span id="scoreDisplay">Резултат: 0</span>
    <button class="btn b-dl" id="dlBtn" onclick="toggleDL()">🧠 Deep Learning</button>
  </div>
</div>
<div class="info">SPACE / клик = скок при ръчна игра · Deep Learning = AI учи сам</div>
<script>
const CW=340,CH=480,BIRD_X=80,BIRD_R=16,PIPE_W=52,PIPE_SPEED=2.8,GAP=160,POP=20;
const canvas=document.getElementById('gameCanvas'),ctx=canvas.getContext('2d');
let birdY=CH/2,vel=0,gravity=0.5,jumpForce=-9,score=0,running=false,dlMode=false,pipes=[],frame=0,gen=0,pop=[],bestNet=null,bestScore=0,bestFit=0,anim=null;
class Net{
  constructor(w){this.w=w;}
  forward(inp){
    const h=[];for(let j=0;j<6;j++){let s=this.w[30+j];for(let i=0;i<5;i++)s+=inp[i]*this.w[i*6+j];h.push(Math.max(0,s));}
    let o=this.w[42];for(let j=0;j<6;j++)o+=h[j]*this.w[36+j];
    return 1/(1+Math.exp(-o));
  }
  static random(){const s=Math.sqrt(2/5);return new Net(Array.from({length:43},()=>(Math.random()*2-1)*s));}
  mutate(r=0.2,s=0.45){return new Net(this.w.map(v=>Math.random()<r?Math.max(-4,Math.min(4,v+(Math.random()*2-1)*s)):v));}
  crossover(o){const c=Math.floor(Math.random()*43);return new Net(this.w.map((v,i)=>i<c?v:o.w[i]));}
}
function spawn(){pipes.push({x:CW+10,top:60+Math.random()*(CH-GAP-120),passed:false,seen:new Set()});}
function hit(y){if(y<BIRD_R||y>CH-BIRD_R)return true;for(const p of pipes)if(BIRD_X+BIRD_R>p.x&&BIRD_X-BIRD_R<p.x+PIPE_W&&(y-BIRD_R<p.top||y+BIRD_R>p.top+GAP))return true;return false;}
function draw(y,c='#FFD700',a=1){ctx.save();ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();ctx.arc(BIRD_X,y,BIRD_R,0,Math.PI*2);ctx.fill();ctx.restore();}
function drawScene(){ctx.fillStyle='#87CEEB';ctx.fillRect(0,0,CW,CH);ctx.fillStyle='#2d9e4f';pipes.forEach(p=>{ctx.fillRect(p.x,0,PIPE_W,p.top);ctx.fillRect(p.x,p.top+GAP,PIPE_W,CH-p.top-GAP);});}
function loop(){
  frame++;if(frame%88===0)spawn();pipes.forEach(p=>p.x-=PIPE_SPEED);pipes=pipes.filter(p=>p.x>-PIPE_W-10);
  pipes.forEach(p=>{if(!p.passed&&p.x+PIPE_W<BIRD_X){p.passed=true;if(!dlMode)score++;}});
  if(!dlMode){vel+=gravity;birdY+=vel;if(hit(birdY)){running=false;return;}drawScene();draw(birdY);document.getElementById('scoreDisplay').textContent='Резултат: '+score;anim=requestAnimationFrame(loop);return;}
  let alive=0;
  pop.forEach((b)=>{if(!b.alive)return;alive++;b.f++;pipes.forEach((p)=>{if(p.passed&&!b.seen.has(p)){b.seen.add(p);b.p++;}});b.fit=b.p*1000+b.f;if(b.p>bestScore||(b.p===bestScore&&b.fit>bestFit)){bestScore=b.p;bestFit=b.fit;bestNet=b.net;}
    const np=pipes.find(p=>p.x+PIPE_W>BIRD_X-BIRD_R)||{x:CW,top:CH/2-GAP/2};
    if(b.net.forward([(b.y-CH/2)/(CH/2),b.v/12,(np.x-BIRD_X)/CW,(b.y-np.top)/CH,(b.y-np.top-GAP)/CH])>0.5)b.v=jumpForce;
    b.v+=gravity;b.y+=b.v;if(hit(b.y))b.alive=false;
  });
  drawScene();pop.filter(b=>b.alive).forEach(b=>draw(b.y,'#FFD700',0.85));
  document.getElementById('scoreDisplay').textContent='Gen '+gen+' | Best: '+bestScore+' | Alive: '+alive;
  if(alive===0){gen++;pop.sort((a,b)=>b.fit-a.fit);const next=[{net:bestNet?new Net([...bestNet.w]):pop[0].net,y:CH/2,v:0,alive:true,p:0,f:0,fit:0,seen:new Set()}];while(next.length<POP)next.push({net:pop[0].net.crossover(pop[1].net).mutate(),y:CH/2,v:0,alive:true,p:0,f:0,fit:0,seen:new Set()});pop=next;pipes=[];frame=0;spawn();}
  anim=requestAnimationFrame(loop);
}
function resetGame(){cancelAnimationFrame(anim);dlMode=false;running=false;pipes=[];score=0;birdY=CH/2;vel=0;drawScene();draw(birdY);document.getElementById('dlBtn').textContent='🧠 Deep Learning';}
function toggleDL(){if(dlMode){resetGame();return;}cancelAnimationFrame(anim);dlMode=true;running=false;gen=0;frame=0;pipes=[];spawn();pop=Array.from({length:POP},(_,i)=>({net:bestNet?(i===0?new Net([...bestNet.w]):bestNet.mutate()):Net.random(),y:CH/2,v:0,alive:true,p:0,f:0,fit:0,seen:new Set()}));document.getElementById('dlBtn').textContent='⏹ Стоп DL';anim=requestAnimationFrame(loop);}
canvas.addEventListener('click',()=>{if(dlMode)return;if(!running){running=true;pipes=[];frame=0;score=0;birdY=CH/2;vel=0;spawn();anim=requestAnimationFrame(loop);}else vel=jumpForce;});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!dlMode){e.preventDefault();if(!running){running=true;pipes=[];frame=0;score=0;birdY=CH/2;vel=0;spawn();anim=requestAnimationFrame(loop);}else vel=jumpForce;}});
resetGame();
<\/script>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'flappy_bird_deep_learning.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setPgTimeout(() => URL.revokeObjectURL(url), 5000);
  }, { signal });

  /* ════════════════════════════════════════════════
     SKULPT LOADER & RUNNER
  ════════════════════════════════════════════════ */
  const SKULPT_CDNS = [
    { min: 'https://unpkg.com/skulpt@1.2.0/dist/skulpt.min.js', std: 'https://unpkg.com/skulpt@1.2.0/dist/skulpt-stdlib.js' },
    { min: 'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js', std: 'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js' },
    { min: 'https://skulpt.org/js/skulpt.min.js', std: 'https://skulpt.org/js/skulpt-stdlib.js' }
  ];

  let skulptReady = typeof window.Sk !== 'undefined';

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) { resolve(); return; }
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function loadSkulpt() {
    if (skulptReady && typeof window.Sk !== 'undefined') return;
    for (const cdn of SKULPT_CDNS) {
      try {
        await loadScript(cdn.min);
        await loadScript(cdn.std);
        skulptReady = true;
        return;
      } catch (_) {}
    }
  }
  loadSkulpt();

  const STUB = `
import random

_PG_SPOKEN = []

class _GTTSObj:
    def __init__(self, text, lang='en', slow=False):
        self._text = str(text)
        self._lang = str(lang)
        self._slow = bool(slow)
    def save(self, filename):
        _PG_SPOKEN.append([self._text, self._lang, self._slow])
        print("[gtts] Файлът '" + str(filename) + "' е записан.")
    def write_to_fp(self, fp):
        fp._gtts = self

def gTTS(text='', lang='en', slow=False):
    return _GTTSObj(str(text), str(lang), bool(slow))

class BytesIO:
    def __init__(self):
        self._gtts = None
    def write(self, d): pass
    def seek(self, n): pass

class _Music:
    def __init__(self):
        self._current = None
    def load(self, f, fmt=None):
        self._current = getattr(f, '_gtts', None)
    def play(self):
        if self._current is not None:
            _PG_SPOKEN.append([self._current._text, self._current._lang, self._current._slow])
            print('[pygame] 🔊 Изговаря: "' + self._current._text + '" [lang=' + self._current._lang + ']')
    def get_busy(self): return False

class _Clock:
    def tick(self, n): pass

class _Time:
    def Clock(self): return _Clock()

class _Mixer:
    def __init__(self):
        self.music = _Music()
    def init(self): pass

class _Pygame:
    def __init__(self):
        self.mixer = _Mixer()
        self.time  = _Time()
    def init(self): pass

pygame = _Pygame()

def say(tekst, ezik='bg'):
    _PG_SPOKEN.append([str(tekst), str(ezik), False])
    print('[say] Изговаря: "' + str(tekst) + '" [lang=' + str(ezik) + ']')
`;

  const lastRunSpeech = new Map();

  function convertFStrings(code) {
    return code.replace(/\bf(["'])((?:\\.|(?!\1).)*)\1/g, (_, quote, body) => {
      const args = [];
      const templ = body.replace(/\{([^{}]+)\}/g, (__, expr) => {
        args.push(expr.trim());
        return '{}';
      });
      if (!args.length) return quote + body + quote;
      return `${quote}${templ}${quote}.format(${args.join(', ')})`;
    });
  }

  function prepareCode(raw) {
    return convertFStrings(
      raw
        .replace(/^from gtts import \*.*$/gm, '# gtts loaded')
        .replace(/^from gtts import gTTS.*$/gm, '# gtts loaded')
        .replace(/^import gtts.*$/gm, '# gtts loaded')
        .replace(/^import pygame.*$/gm, '# pygame loaded')
        .replace(/^from io import BytesIO.*$/gm, '# io loaded')
        .replace(/^from io import \*.*$/gm, '# io loaded')
        .replace(/gtts\.gTTS\(/g, 'gTTS(')
    );
  }

  function runCode(cid, oid) {
    const ed = root.querySelector('#' + cid);
    const out = root.querySelector('#' + oid);
    if (!ed || !out) return;
    const rawCode = ed.value.trim();
    out.className = 'pg-outbox';
    out.textContent = '';

    if (!rawCode) {
      out.className = 'pg-outbox empty';
      out.textContent = 'Редакторът е празен.';
      return;
    }

    if (!skulptReady || typeof window.Sk === 'undefined') {
      out.className = 'pg-outbox err';
      out.textContent = '⚠️ Python интерпретаторът не е зареден.\nПрезаредете страницата или проверете интернет връзката.';
      return;
    }

    const finalCode = STUB + '\n' + prepareCode(rawCode);
    function outf(t) { out.textContent += t; }
    function builtinRead(x) {
      if (window.Sk.builtinFiles && window.Sk.builtinFiles.files[x]) {
        return window.Sk.builtinFiles.files[x];
      }
      throw new Error("Файлът не е намерен: '" + x + "'");
    }

    window.Sk.configure({
      output: outf,
      read: builtinRead,
      inputfun: (promptText) => {
        const spokenMatches = [...out.textContent.matchAll(/\[pygame\] 🔊 Изговаря: "([^"]+)"/g)];
        const latestSpoken = spokenMatches.length ? spokenMatches[spokenMatches.length - 1][1] : '';
        const fullPrompt = latestSpoken ? `${latestSpoken}\n\n${promptText || 'Въведете стойност:'}` : (promptText || 'Въведете стойност:');
        const val = window.prompt(fullPrompt);
        if (val === null) {
          throw new Error('__PG_INPUT_CANCELLED__');
        }
        return val;
      },
      inputfunTakesPrompt: true,
      __future__: window.Sk.python3
    });

    window.Sk.misceval.asyncToPromise(() =>
      window.Sk.importMainWithBody('<stdin>', false, finalCode, true)
    ).then((mod) => {
      try {
        const rawList = mod?.$d?._PG_SPOKEN;
        if (rawList && window.Sk?.ffi?.remapToJs) {
          const jsList = window.Sk.ffi.remapToJs(rawList);
          if (Array.isArray(jsList) && jsList.length) {
            lastRunSpeech.set(cid, {
              code: rawCode,
              items: jsList.map((entry) => ({
                text: String(entry[0] || ''),
                lang: String(entry[1] || 'bg'),
                slow: Boolean(entry[2])
              })).filter((item) => item.text)
            });
          }
        }
      } catch (_) {}

      if (!out.textContent.trim()) {
        out.className = 'pg-outbox empty';
        out.textContent = '✓ Изпълнено без изход.';
      }
      const dlId = cid.replace('pg-c', 'pg-dl');
      const dlBtn = root.querySelector('#' + dlId);
      if (dlBtn) dlBtn.disabled = false;
    }).catch((e) => {
      const msg = e.toString();
      if (msg.includes('__PG_INPUT_CANCELLED__')) {
        out.className = 'pg-outbox empty';
        out.textContent += (out.textContent ? '\n' : '') + '⏹ Въвеждането беше отменено.';
        return;
      }
      out.className = 'pg-outbox err';
      out.textContent = '❌ Грешка:\n' + msg;
    });
  }

  /* ════════════════════════════════════════════════
     REAL TTS AUDIO + EXTRACT QUEUE + TRANSLATION
  ════════════════════════════════════════════════ */
  const LANG_MAP = { bg: 'bg-BG', en: 'en-US', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', ru: 'ru-RU' };

  function buildVarTable(code) {
    const vars = {};
    for (const ln of code.split('\n')) {
      const l = ln.trim();
      if (!l || l.startsWith('#') || l.includes('___')) continue;
      const ms = l.match(/^([a-zA-Z_]\w*)\s*=\s*["']([^"']*)["']$/);
      if (ms) { vars[ms[1]] = ms[2]; continue; }
      const mn = l.match(/^([a-zA-Z_]\w*)\s*=\s*(-?\d+(?:\.\d+)?)$/);
      if (mn) { vars[mn[1]] = Number(mn[2]); continue; }
      const mr = l.match(/^([a-zA-Z_]\w*)\s*=\s*random\.randint\(\s*(\d+)\s*,\s*(\d+)\s*\)$/);
      if (mr) {
        const lo = Number(mr[2]), hi = Number(mr[3]);
        vars[mr[1]] = Math.floor(Math.random() * (hi - lo + 1)) + lo;
      }
    }
    return vars;
  }

  function resolveVars(tmpl, vars) {
    return tmpl.replace(/\{([^{}]+)\}/g, (_, expr) => {
      const e = expr.trim();
      if (Object.prototype.hasOwnProperty.call(vars, e)) return String(vars[e]);
      const addM = e.match(/^([a-zA-Z_]\w*)\s*([+\-*])\s*([a-zA-Z_]\w*|\d+)$/);
      if (addM) {
        const left = Number(vars[addM[1]]);
        const right = Object.prototype.hasOwnProperty.call(vars, addM[3]) ? Number(vars[addM[3]]) : Number(addM[3]);
        if (!Number.isNaN(left) && !Number.isNaN(right)) {
          if (addM[2] === '+') return String(left + right);
          if (addM[2] === '-') return String(left - right);
          if (addM[2] === '*') return String(left * right);
        }
      }
      return e;
    });
  }

  function extractSpeechQueue(code) {
    const vars = buildVarTable(code);
    const items = [];
    let hasPlaceholders = false;

    for (const ln of code.split('\n')) {
      const l = ln.trim();
      if (!l || l.startsWith('#') || l.startsWith('def ')) continue;
      if (l.includes('___')) {
        hasPlaceholders = true;
        continue;
      }

      const mg = l.match(/gTTS\(\s*(?:(f?)["']([^"']+)["']|([a-zA-Z_]\w*))\s*(?:,\s*lang\s*=\s*(?:["']([a-z]+)["']|([a-zA-Z_]\w*)))?\s*(?:,\s*slow\s*=\s*(True|False))?\s*\)/);
      if (mg) {
        let text = mg[2] !== undefined ? mg[2] : (vars[mg[3]] !== undefined ? String(vars[mg[3]]) : '');
        const lang = mg[4] || (mg[5] && typeof vars[mg[5]] === 'string' ? vars[mg[5]] : 'en');
        const slow = mg[6] === 'True';
        if (text) {
          text = resolveVars(text, vars);
          items.push({ text, lang, slow });
        }
        continue;
      }

      const ms = l.match(/^say\(\s*(f?)["']([^"']+)["']\s*(?:,\s*["']([a-z]+)["'])?\s*\)/);
      if (ms) {
        const text = resolveVars(ms[2], vars);
        const lang = ms[3] || 'bg';
        if (text) items.push({ text, lang, slow: false });
        continue;
      }

      const mc = l.match(/^say\(\s*["']([^"']*)["']\s*\+\s*([a-zA-Z_]\w*)(?:\s*,\s*["']([a-z]+)["'])?\s*\)/);
      if (mc) {
        const rhs = vars[mc[2]] !== undefined ? String(vars[mc[2]]) : mc[2];
        const text = mc[1] + rhs;
        const lang = mc[3] || 'bg';
        if (text) items.push({ text, lang, slow: false });
      }
    }
    return { items, hasPlaceholders };
  }

  function splitTtsChunks(text, maxLen = 180) {
    const clean = String(text || '').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const chunks = [];
    let rest = clean;
    while (rest.length > maxLen) {
      let cut = rest.lastIndexOf('. ', maxLen);
      if (cut < 40) cut = rest.lastIndexOf(' ', maxLen);
      if (cut < 40) cut = maxLen;
      chunks.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1).trim();
    }
    if (rest) chunks.push(rest);
    return chunks;
  }

  function isLocalOrigin() {
    const h = window.location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]';
  }

  function buildDirectTtsUrl(text, lang, slow) {
    const speed = slow ? 0.3 : 1;
    return 'https://translate.google.com/translate_tts?ie=UTF-8' +
      '&q=' + encodeURIComponent(text) +
      '&tl=' + encodeURIComponent(lang) +
      '&ttsspeed=' + speed +
      '&client=tw-ob';
  }

  function buildLocalTtsUrl(text, lang, slow, download = false) {
    return `/api/tts?q=${encodeURIComponent(text)}&tl=${encodeURIComponent(lang)}&slow=${slow ? '1' : '0'}${download ? '&download=1' : ''}`;
  }

  function playAudioUrl(url, token) {
    return new Promise((resolve, reject) => {
      if (token !== pgSpeechToken) { resolve(); return; }
      const audio = new Audio(url);
      pgActiveAudio = audio;
      let settled = false;
      const done = (ok, err) => {
        if (settled) return;
        settled = true;
        audio.onended = null;
        audio.onerror = null;
        if (pgActiveAudio === audio) pgActiveAudio = null;
        if (ok) resolve();
        else reject(err || new Error('Audio playback failed'));
      };
      audio.onended = () => done(true);
      audio.onerror = () => done(false, new Error('Audio load error'));
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.catch((err) => done(false, err));
      }
    });
  }

  function speakWithSynthesis(text, lang, slow, token) {
    return new Promise((resolve, reject) => {
      if (token !== pgSpeechToken) { resolve(); return; }
      if (!('speechSynthesis' in window)) {
        reject(new Error('speechSynthesis unavailable'));
        return;
      }
      try { window.speechSynthesis.cancel(); } catch (_) {}
      setPgTimeout(() => {
        if (token !== pgSpeechToken) { resolve(); return; }
        const u = new SpeechSynthesisUtterance(text);
        const targetLang = LANG_MAP[lang] || lang;
        u.lang = targetLang;
        u.rate = slow ? 0.65 : 0.92;
        const voices = window.speechSynthesis.getVoices();
        const prefix = lang.toLowerCase();
        const match = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
                      voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
        if (match) u.voice = match;
        u.onend = () => resolve();
        u.onerror = () => reject(new Error('speechSynthesis error'));
        window.speechSynthesis.speak(u);
      }, 40);
    });
  }

  function showSpeakFeedback(msg, outId) {
    if (outId) {
      const ob = root.querySelector('#' + outId);
      if (ob) {
        ob.className = 'pg-outbox err';
        ob.textContent = msg;
        return;
      }
    }
    const status = root.querySelector('#pg-demo-status');
    if (status) {
      status.textContent = msg;
      status.hidden = false;
    }
  }

  function clearDemoStatus() {
    const status = root.querySelector('#pg-demo-status');
    if (status) {
      status.textContent = '';
      status.hidden = true;
    }
  }

  async function speakQueue(items, btnId, waveId, outId = '') {
    const btn = root.querySelector('#' + btnId);
    const wave = root.querySelector('#' + waveId);
    if (btn && btn.classList.contains('is-speaking')) {
      stopSpeech();
      return;
    }
    stopSpeech();
    clearDemoStatus();
    if (!items || !items.length) return;

    const token = pgSpeechToken;
    pgActiveSpeakBtn = btn;
    pgActiveWave = wave;
    if (btn) {
      btn.classList.add('is-speaking');
      btn.setAttribute('aria-busy', 'true');
    }
    if (wave) wave.classList.add('on');

    let anyFailed = false;
    try {
      for (const item of items) {
        if (token !== pgSpeechToken) break;
        const chunks = splitTtsChunks(item.text, 180);
        for (const chunk of chunks) {
          if (token !== pgSpeechToken) break;
          let played = false;
          if (isLocalOrigin()) {
            try {
              await playAudioUrl(buildLocalTtsUrl(chunk, item.lang, item.slow), token);
              played = true;
            } catch (_) {}
          }
          if (!played && token === pgSpeechToken) {
            try {
              await playAudioUrl(buildDirectTtsUrl(chunk, item.lang, item.slow), token);
              played = true;
            } catch (_) {}
          }
          if (!played && token === pgSpeechToken) {
            try {
              await speakWithSynthesis(chunk, item.lang, item.slow, token);
              played = true;
            } catch (_) {}
          }
          if (!played && token === pgSpeechToken) {
            anyFailed = true;
          }
        }
      }
    } finally {
      if (token === pgSpeechToken) {
        if (wave) wave.classList.remove('on');
        if (btn) {
          btn.classList.remove('is-speaking');
          btn.removeAttribute('aria-busy');
        }
        pgActiveWave = null;
        pgActiveSpeakBtn = null;
        pgActiveAudio = null;
        if (anyFailed) {
          showSpeakFeedback('⚠️ Звукът не можа да се възпроизведе. Проверете звука в браузъра или интернет връзката.', outId);
        }
      }
    }
  }

  async function translateText(text, targetLang) {
    const hasCyrillic = /[а-яА-ЯёЁ]/.test(text);
    const srcLang = hasCyrillic ? 'bg' : 'en';
    if (srcLang === targetLang) return null;
    const timeoutCtrl = new AbortController();
    const timer = setPgTimeout(() => timeoutCtrl.abort(), 5000);
    const onAbort = () => timeoutCtrl.abort();
    signal.addEventListener('abort', onAbort, { once: true });
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${srcLang}|${targetLang}`;
      const res = await fetch(url, { signal: timeoutCtrl.signal });
      const data = await res.json();
      if (data.responseStatus === 200) return data.responseData.translatedText;
    } catch (_) {}
    finally {
      window.clearTimeout(timer);
      signal.removeEventListener('abort', onAbort);
    }
    return null;
  }

  function openTtsMp3(text, lang, slow, btnId) {
    const chunk = splitTtsChunks(text, 180)[0] || text;
    if (isLocalOrigin()) {
      const a = document.createElement('a');
      a.href = buildLocalTtsUrl(chunk, lang, slow, true);
      a.download = `speech_${lang}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      window.open(buildDirectTtsUrl(chunk, lang, slow), '_blank', 'noopener');
    }

    const btn = root.querySelector('#' + btnId);
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = '✅ Изтеглено';
      setPgTimeout(() => {
        btn.textContent = orig;
        btn.disabled = false;
      }, 2000);
    }
  }

  /* ════════════════════════════════════════════════
     EVENT BINDINGS (Hints, Demo, Editors)
  ════════════════════════════════════════════════ */
  root.querySelectorAll('[data-toggle-hint]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const el = root.querySelector('#' + btn.dataset.toggleHint);
      if (el) el.classList.add('show');
      btn.hidden = true;
    }, { signal });
  });

  root.querySelectorAll('[data-run]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [cid, oid] = btn.dataset.run.split(':');
      runCode(cid, oid);
    }, { signal });
  });

  root.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [cid, btnId, waveId] = btn.dataset.speak.split(':');
      const ed = root.querySelector('#' + cid);
      if (!ed || !ed.value.trim()) return;
      const outId = cid.replace('pg-c', 'pg-o');
      const cached = lastRunSpeech.get(cid);
      let items = [];
      if (cached && cached.code === ed.value.trim() && cached.items.length) {
        items = cached.items;
      } else {
        const parsed = extractSpeechQueue(ed.value);
        if (!parsed.items.length) {
          showSpeakFeedback(
            parsed.hasPlaceholders
              ? '⚠️ Първо попълнете празните полета в кода.'
              : '⚠️ Няма разпозната команда gTTS() или say() за изговаряне.',
            outId
          );
          return;
        }
        items = parsed.items;
      }
      speakQueue(items, btnId, waveId, outId);
      const dlBtn = root.querySelector('#' + cid.replace('pg-c', 'pg-dl'));
      if (dlBtn) dlBtn.disabled = false;
    }, { signal });
  });

  root.querySelectorAll('[data-dl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [cid, btnId] = btn.dataset.dl.split(':');
      const ed = root.querySelector('#' + cid);
      if (!ed || !ed.value.trim()) return;
      const outId = cid.replace('pg-c', 'pg-o');
      const cached = lastRunSpeech.get(cid);
      const item = (cached && cached.code === ed.value.trim() && cached.items.length)
        ? cached.items[0]
        : extractSpeechQueue(ed.value).items[0];
      if (!item) {
        showSpeakFeedback('⚠️ Първо попълнете празните полета в кода.', outId);
        return;
      }
      openTtsMp3(item.text, item.lang, item.slow, btnId);
    }, { signal });
  });

  root.querySelectorAll('[data-clear]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [cid, oid, dlid] = btn.dataset.clear.split(':');
      const ta = root.querySelector('#' + cid);
      const out = root.querySelector('#' + oid);
      lastRunSpeech.delete(cid);
      resetFillEditor(cid);
      if (out) {
        out.textContent = 'Натиснете ▶ Изпълни...';
        out.className = 'pg-outbox empty';
      }
      if (dlid) {
        const dlBtn = root.querySelector('#' + dlid);
        if (dlBtn) dlBtn.disabled = true;
      }
    }, { signal });
  });

  root.querySelector('#pg-demo-lang')?.addEventListener('change', () => {
    const transBox = root.querySelector('#pg-trans-box');
    const dlBtn = root.querySelector('#pg-demo-dl');
    if (transBox) transBox.style.display = 'none';
    if (dlBtn) dlBtn.disabled = true;
    clearDemoStatus();
  }, { signal });

  root.querySelector('#pg-demo-btn')?.addEventListener('click', async () => {
    const btn = root.querySelector('#pg-demo-btn');
    if (btn && btn.classList.contains('is-speaking')) {
      stopSpeech();
      return;
    }
    const input = root.querySelector('#pg-demo-text');
    const langSel = root.querySelector('#pg-demo-lang');
    const slowChk = root.querySelector('#pg-demo-slow');
    const transBox = root.querySelector('#pg-trans-box');
    const transText = root.querySelector('#pg-trans-text');
    const dlBtn = root.querySelector('#pg-demo-dl');
    if (!input || !langSel) return;

    const rawText = input.value.trim();
    const lang = langSel.value;
    const slow = Boolean(slowChk?.checked);
    if (!rawText) return;

    clearDemoStatus();
    if (transBox) transBox.style.display = 'none';
    const translated = await translateText(rawText, lang);
    let finalText = rawText;

    if (translated && translated.toLowerCase() !== rawText.toLowerCase()) {
      finalText = translated;
      if (transText) transText.textContent = translated;
      if (transBox) transBox.style.display = 'block';
    }

    if (dlBtn) dlBtn.disabled = false;
    speakQueue([{ text: finalText, lang, slow }], 'pg-demo-btn', 'pg-demo-wave');
  }, { signal });

  root.querySelector('#pg-demo-dl')?.addEventListener('click', async () => {
    const input = root.querySelector('#pg-demo-text');
    const langSel = root.querySelector('#pg-demo-lang');
    const slowChk = root.querySelector('#pg-demo-slow');
    if (!input || !langSel) return;
    const rawText = input.value.trim();
    const lang = langSel.value;
    const slow = Boolean(slowChk?.checked);
    const translated = await translateText(rawText, lang);
    const finalText = (translated && translated.toLowerCase() !== rawText.toLowerCase()) ? translated : rawText;
    openTtsMp3(finalText, lang, slow, 'pg-demo-dl');
  }, { signal });

  const fillEditors = new Map();

  function resetFillEditor(edId) {
    const entry = fillEditors.get(edId);
    const ta = root.querySelector('#' + edId);
    if (ta) ta.value = ta.defaultValue;
    if (!entry) return;
    entry.inputs.forEach(({ inp, minCh }) => {
      inp.value = '';
      inp.classList.remove('filled');
      inp.style.width = `${minCh}ch`;
    });
    entry.fillEl.hidden = false;
    entry.ta.hidden = true;
    entry.modeBtn.textContent = '✎ Пълен код';
  }

  function initFillEditors() {
    root.querySelectorAll('textarea.pg-editor').forEach((ta) => {
      if (ta.hasAttribute('readonly')) return;
      const tpl = ta.defaultValue;
      const parts = tpl.split(/_{3,}/g);
      const matches = tpl.match(/_{3,}/g);
      if (!matches || !matches.length) return;

      const wrap = ta.closest('.pg-editor-wrap');
      const topbar = wrap?.querySelector('.pg-editor-topbar');
      const fname = topbar?.querySelector('.pg-ed-fname');

      const fillEl = document.createElement('div');
      fillEl.className = 'pg-code-fill';
      fillEl.dataset.fillFor = ta.id;

      const inputs = [];
      let blankIdx = 0;
      const lines = tpl.split('\n');

      lines.forEach((line, lineIdx) => {
        const lineEl = document.createElement('span');
        lineEl.className = 'pg-code-line';
        const lnEl = document.createElement('span');
        lnEl.className = 'pg-ln';
        lnEl.textContent = String(lineIdx + 1);
        lineEl.appendChild(lnEl);

        const segs = line.split(/(_{3,})/g);
        segs.forEach((seg) => {
          if (/^_{3,}$/.test(seg)) {
            const minCh = seg.length > 10 ? 28 : 6;
            const inp = document.createElement('input');
            inp.type = 'text';
            inp.className = 'pg-blank';
            inp.autocomplete = 'off';
            inp.spellcheck = false;
            inp.placeholder = seg.length > 10 ? 'Напишете отговор...' : '...';
            inp.style.width = `${minCh}ch`;
            inp.setAttribute('aria-label', `Поле ${blankIdx + 1}`);
            inputs.push({ inp, minCh });
            blankIdx++;
            lineEl.appendChild(inp);
          } else if (seg) {
            lineEl.appendChild(document.createTextNode(seg));
          }
        });
        fillEl.appendChild(lineEl);
      });

      const syncToTextarea = () => {
        let code = parts[0];
        inputs.forEach(({ inp }, idx) => {
          code += (inp.value || '___') + parts[idx + 1];
        });
        ta.value = code;
        lastRunSpeech.delete(ta.id);
      };

      inputs.forEach(({ inp, minCh }, idx) => {
        inp.addEventListener('input', () => {
          inp.style.width = `${Math.max(minCh, inp.value.length + 2)}ch`;
          inp.classList.toggle('filled', inp.value.length > 0);
          syncToTextarea();
        }, { signal });
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            const next = inputs[idx + 1];
            if (next) next.inp.focus();
          }
        }, { signal });
      });

      fillEl.addEventListener('click', (e) => {
        if (e.target.classList.contains('pg-blank')) return;
        const target = inputs.find((item) => !item.inp.value)?.inp || inputs[0]?.inp;
        if (target) target.focus();
      }, { signal });

      const modeBtn = document.createElement('button');
      modeBtn.type = 'button';
      modeBtn.className = 'pg-ed-mode-btn';
      modeBtn.textContent = '✎ Пълен код';
      if (topbar && fname) {
        const right = document.createElement('div');
        right.className = 'pg-ed-right';
        right.appendChild(fname);
        right.appendChild(modeBtn);
        topbar.appendChild(right);
      }

      modeBtn.addEventListener('click', () => {
        const showingRaw = !ta.hidden;
        if (showingRaw) {
          ta.hidden = true;
          fillEl.hidden = false;
          modeBtn.textContent = '✎ Пълен код';
        } else {
          syncToTextarea();
          fillEl.hidden = true;
          ta.hidden = false;
          modeBtn.textContent = '☐ Полета';
          ta.focus();
        }
      }, { signal });

      ta.hidden = true;
      ta.parentNode.insertBefore(fillEl, ta);
      fillEditors.set(ta.id, { fillEl, ta, inputs, modeBtn });
    });
  }
  initFillEditors();

  root.querySelectorAll('textarea.pg-editor').forEach((ta) => {
    if (ta.hasAttribute('readonly')) return;
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = ta.selectionStart, end = ta.selectionEnd;
        ta.value = ta.value.substring(0, s) + '    ' + ta.value.substring(end);
        ta.selectionStart = ta.selectionEnd = s + 4;
      }
    }, { signal });
  });
}
