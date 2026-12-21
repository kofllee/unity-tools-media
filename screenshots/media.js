// Первая фотография служит миниатюрой в ленте. Позиции в тексте:
// intro — после введения, steps — после инструкции, code — после кода, result — после проверки.
const media = {
  prefabs: [
    {file:'PrefabVariants_editor_raw.png', width:1691, height:1010, after:'intro', caption:'Три варианта одного префаба в сцене демопроекта Unity.'}
  ],
  input: [
    {file:'InputActions_hires.png', width:1452, height:818, after:'steps', caption:'К одному действию Move привязаны клавиши WASD и левый стик геймпада.'}
  ],
  profiler: [
    {file:'CPUProfiler_raw.png', width:1122, height:778, after:'steps', caption:'В CPU Usage выбран отдельный кадр. Под графиком видна разбивка времени по вызовам.'},
    {file:'FrameDebugger_raw.png', width:1002, height:610, after:'result', caption:'Слева в Frame Debugger — порядок отрисовки, справа — параметры выбранного вызова.'}
  ],
  inspectors: [
    {file:'EnemyStats_hires.png', width:722, height:1032, after:'intro', portrait:true, caption:'Компонент Enemy Stats в стандартном Inspector до подключения плагинов.'}
  ],
  presets: [
    {file:'PresetManager_raw.png', width:1102, height:698, after:'steps', caption:'В Preset Manager для TextureImporter выбран пресет и задан фильтр пути.'}
  ]
}
