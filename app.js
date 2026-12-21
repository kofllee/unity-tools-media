const articles=[["Движок","Prefab Variants вместо копирования объектов","Как создавать вариации игровых объектов и обновлять их из одного префаба.",[{"file":"PrefabVariants_editor_raw.png","width":1691,"height":1010,"after":"intro","caption":"Три варианта одного префаба в сцене демопроекта Unity."}],"Один робот, две версии","У разведчика и охранника одинаковая модель и разные скорости. Если скопировать префаб целиком, новую точку крепления оружия придётся добавлять дважды. Оставим общие детали в Robot, а скорость зададим в каждом варианте.","Добавьте RobotMotor на базовый объект. В окне Project выберите префаб Robot и создайте от него Prefab Variant через меню Create. Назовите вариант Scout и измените только speed. Для Guard повторите те же шаги.","public class RobotMotor : MonoBehaviour\n{\n    [SerializeField] float speed = 3f;\n\n    void Update()\n    {\n        transform.Translate(Vector3.forward\n            * speed * Time.deltaTime);\n    }\n}","Поставьте Scout и Guard рядом на сцене. Добавьте дочерний объект WeaponSocket в Robot и запустите игру. У обоих появится крепление, но Scout со скоростью 6 пройдёт вдвое больше, чем Guard со скоростью 3.","Чтобы вернуть общую скорость, выберите Revert у поля варианта. Apply to Base перенесёт значение в родительский префаб и затронет остальные версии без своего значения.","https://docs.unity3d.com/Manual/PrefabVariants.html","Prefab Variants"],["Практика","Input System для клавиатуры и геймпада","Привязываем два устройства к одному действию движения.",[{"file":"InputActions_hires.png","width":1452,"height":818,"after":"steps","caption":"К одному действию Move привязаны клавиши WASD и левый стик геймпада."}],"Одно действие для двух устройств","Когда код проверяет конкретные клавиши, поддержка геймпада добавляет вторую ветку управления. Вынесем обе привязки в действие Move.","В Input Actions создайте карту Player и действие Move типа Value с ожидаемым значением Vector2. Добавьте 2D Vector для WASD и ещё одну привязку для левого стика.","[SerializeField] UnityEngine.InputSystem.InputActionReference move;\n\nvoid OnEnable() => move.action.Enable();\nvoid OnDisable() => move.action.Disable();\n\nvoid Update()\n{\n    var v = move.action.ReadValue<Vector2>();\n    transform.position += new Vector3(v.x, 0, v.y)\n        * Time.deltaTime;\n}","Перетащите Move в поле компонента. В Play Mode проверьте ход по диагонали, затем слегка наклоните стик. Частичный наклон должен дать меньшую скорость.","Сохраните величину входного вектора, если нужна плавная ходьба. Нормализация в скрипте уберёт разницу между лёгким и полным наклоном.","https://docs.unity3d.com/Packages/com.unity.inputsystem@1.11/manual/Actions.html","Input System"],["Инструменты","Profiler и Frame Debugger: где искать просадки FPS","Отделяем затраты игровых скриптов от лишних проходов отрисовки.",[{"file":"CPUProfiler_raw.png","width":1122,"height":778,"after":"steps","caption":"В CPU Usage выбран отдельный кадр. Под графиком видна разбивка времени по вызовам."},{"file":"FrameDebugger_raw.png","width":1002,"height":610,"after":"result","caption":"Слева в Frame Debugger — порядок отрисовки, справа — параметры выбранного вызова."}],"Что случилось с кадром","При повороте камеры к лесу игра замедляется. Для начала запишем один и тот же поворот на целевом устройстве с подключённым Profiler.","Выберите длинный кадр в CPU Usage. В Timeline раскройте главный поток. Для участка собственного кода добавьте маркер и сравните его длительность на соседних кадрах.","static readonly Unity.Profiling.ProfilerMarker marker =\n    new Unity.Profiling.ProfilerMarker(\"Forest.Visibility\");\n\nvoid LateUpdate()\n{\n    using (marker.Auto())\n    {\n        UpdateVisibleTrees();\n    }\n}","Если расчёт видимости занимает мало времени, проверьте GPU Usage при наличии поддержки. Затем включите Frame Debugger и пройдите по событиям до появления деревьев. Посмотрите, сколько раз кроны рисуются в теневых проходах.","Frame Debugger показывает последовательность команд. Чтобы измерить эффект отключения теней, запишите второй проход в Profiler с той же траекторией камеры.","https://docs.unity3d.com/Manual/FrameDebugger.html","Frame Debugger"],["Плагины","Odin Inspector или NaughtyAttributes?","Сравниваем два способа упростить настройку компонентов.",[{"file":"EnemyStats_hires.png","width":722,"height":1032,"after":"intro","portrait":true,"caption":"Компонент Enemy Stats в стандартном Inspector до подключения плагинов."}],"Какие поля видит дизайнер","Для обычного противника дальность стрельбы не нужна. Покажем настройку только при включённом флаге дальнего боя.","После установки NaughtyAttributes добавьте условие ShowIf. Имя поля передаём через nameof, чтобы редактор кода учитывал связь при переименовании.","public bool ranged;\n\n[NaughtyAttributes.ShowIf(nameof(ranged))]\npublic float attackRange = 8f;","В Odin аналогичная запись выглядит как [Sirenix.OdinInspector.ShowIf(nameof(ranged))]. Попробуйте оба подхода на копии самого сложного компонента проекта. Проверьте также вложенные списки и собственные редакторы.","Для нескольких условий и кнопок удобно начать с бесплатного NaughtyAttributes. Если дизайнер регулярно редактирует таблицы параметров, оцените TableList в Odin на реальных данных.","https://github.com/dbrizov/NaughtyAttributes","NaughtyAttributes"],["Движок","Как сохранить настройки импорта в Preset Manager","Задаём единые параметры для новых текстур интерфейса.",[{"file":"PresetManager_raw.png","width":1102,"height":698,"after":"steps","caption":"В Preset Manager для TextureImporter выбран пресет и задан фильтр пути."}],"Одинаковые настройки для иконок","После каждого экспорта художник вручную меняет тип текстуры. Сохраним удачный набор настроек для всех новых иконок.","Выберите образец в Project, выставьте тип Sprite и сохраните пресет через значок Preset в Inspector. В Project Settings откройте Preset Manager и добавьте пресет для TextureImporter. Ограничьте его фильтром папки интерфейса.","// Вызов из редакторского скрипта\nvar icon = UnityEditor.AssetDatabase.LoadAssetAtPath<Sprite>(\n    \"Assets/UI/Icon.png\");\nDebug.Log(icon != null);","Импортируйте новую Icon.png в Assets/UI и вторую копию за пределами папки. Сравните типы текстур. В примере проверяется, доступен ли первый файл как одиночный спрайт.","Пресет задаёт стартовые параметры. Уже импортированные изображения проверяйте отдельно, особенно если среди них есть исключения.","https://docs.unity3d.com/Manual/class-PresetManager.html","Preset Manager"],["Движок","Как найти объект в сцене по компоненту","Если вы забыли имя игровой камеры или источника света, попробуйте найти объект по типу компонента.",[],"Поиск всех источников света","В сцене сотня объектов, а у всех ламп разные имена. Найдём каждую лампу по компоненту Light и выведем список в Console.","Откройте окно Hierarchy через Window &gt; General &gt; Hierarchy. В строке поиска введите t:Light. Выберите подходящий объект и изучите его настройки в Inspector. Для программного поиска создайте скрипт LightFinder.cs и добавьте его на активный объект сцены.","using UnityEngine;\n\npublic class LightFinder : MonoBehaviour\n{\n    void Start()\n    {\n        var lights = Object.FindObjectsByType<Light>(FindObjectsSortMode.None);\n        foreach (var light in lights)\n            Debug.Log(light.name, light);\n    }\n}","Запустите сцену и откройте Window &gt; General &gt; Console. Сравните имена найденных объектов с результатами поиска в Hierarchy. Учтите, что приведённый вызов пропускает неактивные объекты.","Используйте фильтр для ручной проверки сцены и FindObjectsByType для получения компонентов из кода.","https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Object.FindObjectsByType.html","Object.FindObjectsByType"],["Практика","Как повторно использовать снаряды","При частой стрельбе можно повторно использовать снаряды и сократить расходы на создание и уничтожение объектов.",[],"Повторное использование снарядов через ObjectPool","Пушка выпускает по два снаряда в секунду. Через две секунды каждый снаряд возвращается в пул. Следующий вызов Get заберёт свободный экземпляр или создаст новый.","Создайте скрипт BulletPool.cs. В Hierarchy выберите объект пушки и добавьте компонент через Inspector &gt; Add Component. Перетащите префаб снаряда в поле Prefab. Для демонстрации скрипт каждые полсекунды размещает снаряд у пушки и через две секунды возвращает его в пул.","using System.Collections;\nusing UnityEngine;\nusing UnityEngine.Pool;\n\npublic class BulletPool : MonoBehaviour\n{\n    public GameObject prefab;\n    ObjectPool<GameObject> pool;\n\n    void Start()\n    {\n        pool = new ObjectPool<GameObject>(\n            () => Instantiate(prefab),\n            null,\n            b => b.SetActive(false),\n            b => Destroy(b),\n            maxSize: 10);\n        InvokeRepeating(nameof(Fire), 0f, 0.5f);\n    }\n\n    void Fire()\n    {\n        var b = pool.Get();\n        b.transform.SetPositionAndRotation(transform.position, transform.rotation);\n        b.SetActive(true);\n        StartCoroutine(ReturnBullet(b));\n    }\n\n    IEnumerator ReturnBullet(GameObject b)\n    {\n        yield return new WaitForSeconds(2f);\n        pool.Release(b);\n    }\n}","Запустите сцену и проследите в Hierarchy за повторной активацией экземпляров. При заполненном пуле возвращаемый снаряд уничтожается. Вызывайте методы пула только из основного потока.","Перед повторной выдачей снаряда сбрасывайте состояние, которое осталось от предыдущего выстрела.","https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Pool.ObjectPool_1.html","UnityEngine.Pool.ObjectPool&lt;T&gt;"],["Инструменты","Своя горячая клавиша в редакторе","Часто используемому действию в Unity 6 можно назначить собственную комбинацию клавиш прямо из C#.",[],"Вывод имени выбранного объекта","Выберем объект в Hierarchy и выведем его имя в Console по Shift + F8. Команда будет работать в редакторе без запуска игры.","В окне Project создайте папку Assets/Editor. Сохраните в ней файл SelectionShortcut.cs с приведённым кодом. Дождитесь компиляции и откройте Edit &gt; Shortcuts. Найдите действие Tools/Log Selection. Проверьте назначенное сочетание Shift + F8 и при необходимости выберите свободную комбинацию.","using UnityEditor;\nusing UnityEditor.ShortcutManagement;\nusing UnityEngine;\n\npublic static class SelectionShortcut\n{\n    [Shortcut(\"Tools/Log Selection\", KeyCode.F8, ShortcutModifiers.Shift)]\n    static void LogSelection()\n    {\n        var obj = Selection.activeGameObject;\n        Debug.Log(obj != null ? obj.name : \"Объект не выбран\");\n    }\n}","Выберите камеру в Hierarchy и нажмите Shift + F8. Проверьте имя в Console. Затем снимите выделение и повторите действие. Метод с атрибутом должен быть статическим и принимать максимум один параметр типа ShortcutArguments.","Через ShortcutAttribute удобно назначать клавиши собственным инструментам и менять привязки через настройки редактора.","https://docs.unity3d.com/6000.0/Documentation/ScriptReference/ShortcutManagement.ShortcutAttribute.html","UnityEditor.ShortcutManagement.ShortcutAttribute"],["Инструменты","Как узнать активный профиль сборки","Перед сборкой проекта полезно проверить, какой профиль сейчас выбран в редакторе Unity 6.",[],"Проверка профиля через собственный пункт меню","В проекте есть два профиля сборки, Development и Release. Добавим в меню Tools команду, которая выведет имя активного профиля в Console.","Откройте File &gt; Build Profiles и активируйте нужный профиль в разделе Build Profiles. В окне Project создайте папку Assets/Editor. Сохраните в ней скрипт ActiveProfileTool.cs. После компиляции выберите Tools &gt; Show Active Profile в главном меню редактора.","using UnityEditor;\nusing UnityEditor.Build.Profile;\nusing UnityEngine;\n\npublic static class ActiveProfileTool\n{\n    [MenuItem(\"Tools/Show Active Profile\")]\n    static void ShowProfile()\n    {\n        var profile = BuildProfile.GetActiveBuildProfile();\n        Debug.Log(profile != null\n            ? profile.name\n            : \"Активен профиль платформы\");\n    }\n}","Сравните сообщение в Console с именем выбранного профиля. Затем активируйте профиль из раздела Platforms и повторите проверку. В этом случае GetActiveBuildProfile возвращает null. Учитывайте это поведение при автоматизации сборки.","Проверяйте результат метода перед обращением к свойствам профиля. Значение null допустимо при активном профиле платформы.","https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Build.Profile.BuildProfile.GetActiveBuildProfile.html","BuildProfile.GetActiveBuildProfile"],["Практика","Переход между сценами","Используйте LoadSceneAsync, чтобы загружать следующий уровень в фоне и отслеживать завершение операции.",[],"Загрузка уровня из главного меню","В главном меню есть кнопка запуска игры. По первому нажатию загрузим сцену Level01. Пока идёт загрузка, повторные нажатия пропускаем.","Откройте File &gt; Build Profiles &gt; Scene List и добавьте обе сцены. Сохраните уровень по пути Assets/Scenes/Level01.unity. Создайте скрипт SceneLoader.cs и добавьте его на объект главного меню. В Inspector найдите у кнопки раздел On Click и назначьте метод SceneLoader.LoadLevel.","using System.Collections;\nusing UnityEngine;\nusing UnityEngine.SceneManagement;\n\npublic class SceneLoader : MonoBehaviour\n{\n    bool loading;\n\n    public void LoadLevel()\n    {\n        if (loading) return;\n        loading = true;\n        StartCoroutine(Load());\n    }\n\n    IEnumerator Load()\n    {\n        var operation = SceneManager.LoadSceneAsync(\n            \"Assets/Scenes/Level01.unity\", LoadSceneMode.Single);\n        while (!operation.isDone)\n            yield return null;\n    }\n}","Запустите главное меню и нажмите кнопку. Проверьте в Hierarchy, что открылся Level01. Режим Single выгружает текущие сцены. Ошибочный путь вызывает исключение.","Если в проекте есть одноимённые сцены, передавайте полный путь. При поиске по имени Unity выбирает первое совпадение в списке.","https://docs.unity3d.com/6000.0/Documentation/ScriptReference/SceneManagement.SceneManager.LoadSceneAsync.html","SceneManager.LoadSceneAsync"]],ids=["prefabs","input","profiler","inspector","presets","hierarchy","pool","shortcuts","builds","scenes"],dates=["18 декабря","16 декабря","12 декабря","9 декабря","5 декабря","21 декабря","21 декабря","21 декабря","21 декабря","21 декабря"];
const order=articles.map((_,i)=>i).sort((a,b)=>(b>=5?b:-b)-(a>=5?a:-a));
const $=s=>document.querySelector(s), nav=$('nav'),main=$('main'),dialog=$('dialog'),input=$('input')
const topics=['Плагины','Инструменты','Движок','Практика']

function duration(i){
const a=articles[i]
const words=[2,4,5,6,8,9].map(k=>a[k]).join(' ').split(/\s+/).length
const minutes=Math.ceil(words/185+a[7].split('\n').length/15+(a[3]?.length||0)*.2)
return '<span class="time"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="8"/><path d="M10 5v5l3 2"/></svg>'+minutes+' мин</span>'
}
const meta=i=>'<div class="meta"><b>'+articles[i][0]+'</b><span>'+dates[i]+'</span>'+duration(i)+'</div>'
function card(i){
const [tag,title,lead,photos]=articles[i]
const thumb=photos?.[0]
return '<a class="card c'+i+'" href="#post-'+ids[i]+'">'+(thumb?'<div class="window"><img src="'+photoPath(thumb)+'" alt=""></div>':'')+'<div>'+meta(i)+'<h3>'+title+'</h3><p>'+lead+'</p></div>'+(thumb?'':arrow)+'</a>'
}
function safe(value){
 const el=document.createElement('span')
 el.textContent=value
 return el.innerHTML.replaceAll('"','&quot;')
}
function photoPath(photo){return 'screenshots/'+encodeURIComponent(photo.file)}
function screenshots(i,place){
return (articles[i][3]||[]).filter(photo=>(photo.after||'steps')===place).map(photo=>{const src=photoPath(photo),caption=safe(photo.caption||'');return '<figure class="shot'+(photo.portrait?' portrait':'')+'"><a href="'+src+'" target="_blank" rel="noopener"><img '+(photo.width&&photo.height?'width="'+photo.width+'" height="'+photo.height+'" ':'')+'loading="lazy" src="'+src+'" alt="'+caption+'"></a><figcaption>'+caption+'</figcaption></figure>'}).join('')
}
let stopStar,stopContents
const arrow='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
function hashMode(){return /^#(topic|post)/.test(location.hash)?'inside':'home'}


const art='<div class="sculpture" aria-hidden="true"><div class="halo"></div><div class="orbit"></div><div class="material"><img src="site/form0.webp" alt=""><img src="site/mesh.svg" alt=""><canvas></canvas></div></div>'
function feature(){
const [,title,lead,photos]=articles[0]
const image=photos[0]
const preview=image?'<div class="hero-shot"><img src="'+photoPath(image)+'" alt="'+safe(image.caption)+'"></div>':''
return '<a class="feature '+(image?'illustrated':'')+'" href="#post-prefabs"><div class="intro"><div class="kicker"><i class="spark"></i>Выбор редакции '+duration(0)+'</div><h1>'+safe(title)+'</h1><p>'+safe(lead)+'</p><strong>Читать статью '+arrow+'</strong></div>'+preview+art+'</a>'
}
function render(){
stopContents?.();stopContents=null;stopStar?.();stopStar=null;viewer.close();dialog.close();document.body.className=hashMode()
const hash=location.hash.split('/')[0],topic=topics.find((t,i)=>hash==='#topic'+i)
nav.innerHTML=topics.map((t,i)=>'<a class="'+(t===topic?'active':'')+'" href="#topic'+i+'">'+t+'</a>').join('')
document.title='Unity Tools — '+(topic||'Медиа о разработке игр')
const idx=hash.startsWith("#post-")?ids.indexOf(hash.slice(6)):/^#post[0-4]$/.test(hash)?Number(hash.slice(5)):-1;if(articles[idx]){
const i=idx,[tag,title,lead,pic,h,p,q,code,r,end,url,caption]=articles[i]
document.title=title+' — Unity Tools'
main.innerHTML=`<article><a class="back" href="#">← Все статьи</a>${meta(i)}<h1>${title}</h1><p class="lead">${lead}</p>${screenshots(i,"intro")}
<h2>${h}</h2><p>${p}</p><p>${q}</p>${screenshots(i,"steps")}
<h2>Пример на C#</h2><pre><code></code></pre>${screenshots(i,"code")}

<p>${r}</p>${screenshots(i,"result")}<h2>Выводы</h2><p>${end}</p><h2>Источники</h2>
${sourceList(i,url)}</article>`
$('code').textContent=code

$('pre').insertAdjacentHTML('afterbegin','<div class="copy">C#<button>Копировать</button></div>')
$('.copy button').onclick=async e=>{
const button=e.currentTarget
try{await navigator.clipboard.writeText(code);button.textContent='Скопировано'}
catch{const range=document.createRange();range.selectNodeContents($('code'));getSelection().removeAllRanges();getSelection().addRange(range);button.textContent='Нажмите Ctrl+C'}
setTimeout(()=>button.textContent='Копировать',2300)
}
}else{
main.innerHTML=topic?'<a class="back" href="#">← Все статьи</a><h2>'+topic+'</h2><div class="grid">'+order.map(i=>articles[i][0]===topic?card(i):'').join('')+'</div>':feature()+feedMarkup([...order.filter(i=>i!==0),0].map(card).join(''))

}
if($('article'))stopContents=mountContents(hash)

if($('.library'))mountFeed()
if($('.sculpture'))stopStar=animateStar($('.sculpture'))
trackView();if(!jumpToSection())scrollTo(0,0)
}

function results(){
const query=input.value.trim().toLocaleLowerCase('ru')
const matches=articles.map((a,i)=>[a,i]).filter(([a])=>a.filter((v,k)=>k<10&&k!==3).join(' ').toLowerCase().includes(query))
$('dialog section').innerHTML='<div class="hint">'+(query?'Найдено · '+matches.length:'Все публикации')+'</div>'+(
matches.map(([a,i])=>'<a href="#post-'+ids[i]+'"><span>'+a[1]+'</span>'+duration(i)+'</a>').join('')||'<p>Попробуйте другое слово, например Prefab.</p>')
}
$('#search').onclick=()=>{input.value='';results();dialog.showModal();input.focus()}
input.oninput=results
input.onkeydown=e=>{
const first=$('dialog section a')
if(e.key==='Enter'){e.preventDefault();first?.click()}
if(e.key==='ArrowDown'){e.preventDefault();first?.focus()}
}
dialog.onkeydown=e=>{
if(!e.target.matches('section a'))return
if(e.key==='ArrowDown'){e.preventDefault();e.target.nextElementSibling?.focus()}
if(e.key==='ArrowUp'){e.preventDefault();(e.target.previousElementSibling?.matches('a')?e.target.previousElementSibling:input).focus()}
}
dialog.onclick=e=>{if(e.target.closest('a')||e.target===dialog)dialog.close()}

const viewer=document.querySelector('#viewer')
const enlarged=viewer.querySelector('img')
main.addEventListener('click',e=>{
 const link=e.target.closest('.shot a')
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 enlarged.src=link.href
 enlarged.alt=link.querySelector('img').alt
 viewer.showModal()
})
viewer.onclick=e=>{
 if(e.target!==enlarged){viewer.close();return}
 const area=viewer.querySelector('div')
 const rect=enlarged.getBoundingClientRect()
 const x=(e.clientX-rect.x)/rect.width,y=(e.clientY-rect.y)/rect.height
 if(viewer.classList.toggle('zoom')){
   area.scrollLeft=x*enlarged.width-area.clientWidth/2
   area.scrollTop=y*enlarged.height-area.clientHeight/2
 }
}
viewer.onclose=()=>viewer.classList.remove('zoom')
function jumpToSection(){
 const target=document.getElementById(location.hash.slice(1))
 if(!target||!target.matches('article h2'))return false
 target.scrollIntoView()
 return true
}
window.onhashchange=()=>{
 if($('article')?.dataset.route===location.hash.split('/')[0]&&jumpToSection())return
 render()
}
render()

function sourceList(i,url){
 const links=[[url.startsWith('https')?url:'https://docs.unity3d.com/Manual/'+url+'.html',
 articles[i][11]]]
 if(ids[i]==='inspector')links.push(['https://odininspector.com/attributes/table-list-attribute','Odin Inspector — TableList'])
 if(ids[i]==='profiler')links.unshift(['https://docs.unity3d.com/Manual/Profiler.html','Unity Profiler'])
 return '<ul class="sources">'+links.map(([href,title])=>
 '<li><a target="_blank" rel="noopener" class="reference" href="'+href+'"><span class="ref-icon"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/></svg></span><span>'+title+'<small>'+new URL(href).hostname+'</small></span>'+arrow+'</a></li>').join('')+'</ul>'
}



function trackView(){
if(!window.counter)return
const key=location.pathname+location.search+location.hash.split('/')[0];if(window.lastView===key)return;window.lastView=key;ym(counter,'hit',location.href,{title:document.title})
window.observer?.disconnect()
const end=document.querySelector('.sources')
if(end){const ob=window.observer=new IntersectionObserver(es=>{if(es[0].isIntersecting){ym(counter,'reachGoal','sources_visible');ob.disconnect()}});ob.observe(end)}
}