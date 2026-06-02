const clowCards = [
  ["光", "THE LIGHT", "光_the_light.jpeg", "掌管光与明亮能量，是与「暗」成对的属性牌；它象征照亮、显现、信任与正向魔力的核心。"],
  ["暗", "THE DARK", "暗_the_dark.jpeg", "掌管黑暗与遮蔽，是与「光」成对的属性牌；它象征未知、静默、隐藏处与需要被承认的阴影。"],
  ["火", "THE FIREY", "火_the_firey.jpeg", "四大元素牌之一，能制造并操纵火焰与高温；它象征爆发、热量、行动力和具有破坏性的强能量。"],
  ["地", "THE EARTHY", "地_the_earthy.jpeg", "四大元素牌之一，能操纵土地、岩石与地形震动；它象征根基、重量、现实结构和不可忽视的稳定力量。"],
  ["风", "THE WINDY", "风_the_windy.jpeg", "四大元素牌之一，能操纵风、气流与束缚；它象征流动、传递、柔性控制和看不见却能改变局面的力量。"],
  ["水", "THE WATERY", "水_the_watery.jpeg", "四大元素牌之一，能制造和操纵水流；它象征情绪、包覆、冲刷、关系流向和强大的适应力。"],
  ["翔", "THE FLY", "翔_the_fly.jpeg", "能赋予飞行能力，让使用者或物体离开地面；它象征视野抬升、自由移动和从限制中脱离。"],
  ["影", "THE SHADOW", "影_the_shadow.jpeg", "能操纵影子、藏身于阴影或让影子实体化；它象征潜意识、投射、隐秘动机和不易直视的部分。"],
  ["树", "THE WOOD", "树_the_wood.jpeg", "能操纵树木、藤蔓和植物生长；它象征生命力、扎根、缓慢扩展与需要耐心照料的关系。"],
  ["雨", "THE RAIN", "雨_the_rain.jpeg", "能召来降雨并改变湿润程度；它象征清洗、释放、情绪落下和柔和但持续的滋养。"],
  ["跳", "THE JUMP", "跳_the_jump.jpeg", "能让使用者大幅跳跃并安全落地；它象征弹性、突破、轻盈尝试和越过眼前阻碍。"],
  ["幻", "THE ILLUSION", "幻_the_illusion.jpeg", "能制造依观看者内心而变化的幻象；它象征误认、想象、愿望投射和辨认真假的必要。"],
  ["静", "THE SILENT", "静_the_silent.jpeg", "能制造绝对安静，排除打破沉默的人或声音；它象征噤声、边界、暂停表达和被迫安静的空间。"],
  ["雷", "THE THUNDER", "雷_the_thunder.jpeg", "能操纵雷电并释放强烈电击；它象征突发冲击、惊醒、压力释放和快速改变局面的力量。"],
  ["剑", "THE SWORD", "剑_the_sword.jpeg", "能把魔杖化为剑并增强切断与战斗能力；它象征决断、边界、斩断混乱和直接面对。"],
  ["花", "THE FLOWER", "花_the_flower.jpeg", "能创造大量花朵和花瓣，常与庆祝氛围相连；它象征祝福、魅力、自然绽放与情感表达。"],
  ["盾", "THE SHIELD", "盾_the_shield.jpeg", "能制造防护屏障，保护人、物或重要空间；它象征守护、防御、安全感和需要被保全的核心。"],
  ["时", "THE TIME", "时_the_time.jpeg", "能干预时间流动，如停止、倒回或拖慢局部时间；它象征时机、周期、延迟和对节奏的掌控。"],
  ["力", "THE POWER", "力_the_power.jpeg", "能赋予或展现巨大的物理力量；它象征体力、意志、较量、坚持和直接推动局面的能量。"],
  ["雾", "THE MIST", "雾_the_mist.jpeg", "能制造具有侵蚀性的雾气，使事物朦胧甚至被腐蚀；它象征模糊边界、过渡、侵蚀和看不清的风险。"],
  ["岚", "THE STORM", "岚_the_storm.jpeg", "能制造风暴、强风和剧烈天气；它象征动荡、清场、混乱中的能量释放和不可拖延的变化。"],
  ["浮", "THE FLOAT", "浮_the_float.jpeg", "能让人或物体漂浮升起；它象征松手、轻量化、脱离惯性和暂时离开重力般的压力。"],
  ["消", "THE ERASE", "消_the_erase.jpeg", "能让人或物从现场消失，像被暂时抹去；它象征清除、遗忘、缺席和被移出视野的问题。"],
  ["灯", "THE GLOW", "灯_the_glow.jpeg", "能制造微小柔和的光点；它象征微光、提示、温柔照明和黑暗中不刺眼的线索。"],
  ["移", "THE MOVE", "移_the_move.jpeg", "能移动或短距离转移物体，尤其是小物件；它象征位置变化、路径调整和看似微小却关键的转移。"],
  ["斗", "THE FIGHT", "斗_the_fight.jpeg", "拥有强烈战斗本能和武术能力；它象征竞争、正面对抗、自我证明和需要分出胜负的张力。"],
  ["轮", "THE LOOP", "轮_the_loop.jpeg", "能制造循环空间，让人反复回到原点；它象征重复模式、困局、未完成课题和需要找到出口的循环。"],
  ["眠", "THE SLEEP", "眠_the_sleep.jpeg", "能让目标陷入睡眠；它象征休息、停机、回避清醒状态和身体或心智的恢复需求。"],
  ["歌", "THE SONG", "歌_the_song.jpeg", "能模仿并再现听过的歌声；它象征声音、共鸣、表达、模仿与情绪通过旋律被传达。"],
  ["小", "THE LITTLE", "小_the_little.jpeg", "能让人或物缩小；它象征细节、轻量、退回小尺度和用柔软方式处理问题。"],
  ["镜", "THE MIRROR", "镜_the_mirror.jpeg", "能复制他人的外貌并呈现映照；它象征反射、替身、自我确认和关系中的投射。"],
  ["迷", "THE MAZE", "迷_the_maze.jpeg", "能创造复杂迷宫，让人困在难以辨认的路径中；它象征绕路、选择过载、探索和寻找出口。"],
  ["回", "THE RETURN", "回_the_return.jpeg", "能让人回到过去的时间点或重返旧场景；它象征回溯、复盘、旧事重现和重新理解过去。"],
  ["击", "THE SHOT", "击_the_shot.jpeg", "能发射会追踪目标的魔法弹；它象征精准、锁定、快速出手和目标导向的攻击性。"],
  ["甘", "THE SWEET", "甘_the_sweet.jpeg", "能让食物或环境变甜、使甜味扩散；它象征安抚、甜意、诱惑和让紧张变柔和的力量。"],
  ["驱", "THE DASH", "驱_the_dash.jpeg", "能赋予高速奔跑和快速移动能力；它象征速度、冲刺、逃离或抢先一步的行动。"],
  ["大", "THE BIG", "大_the_big.jpeg", "能让人或物变大；它象征放大、扩张、影响力增加和问题规模被看见。"],
  ["创", "THE CREATE", "创_the_create.jpeg", "以书本形态出现，能让写下的内容成真；它象征创造、叙事成形、想象落地和言语的生成力。"],
  ["替", "THE CHANGE", "替_the_change.jpeg", "能交换两个人的意识或身体状态；它象征互换立场、身份变化、角色错位和从对方角度理解。"],
  ["冻", "THE FREEZE", "冻_the_freeze.jpeg", "能制造冰冻并封住目标行动；它象征停滞、冷却、保存现状和情绪或局面的冻结。"],
  ["矢", "THE ARROW", "矢_the_arrow.jpeg", "能连续射出大量箭矢；它象征方向、瞄准、直线推进和集中火力。"],
  ["泡", "THE BUBBLES", "泡_the_bubbles.jpeg", "能制造泡泡，常用于清洁或包覆；它象征净化、轻盈、玩心和以柔软方式处理污浊。"],
  ["波", "THE WAVE", "波_the_wave.jpeg", "能制造波浪和水面起伏；它象征起落、传播、顺势而动和情绪波动。"],
  ["秤", "THE LIBRA", "秤_the_libra.jpeg", "能判断对方是否说谎；它象征诚实、公平、称量真伪和看清话语背后的可信度。"],
  ["拔", "THE THROUGH", "拔_the_through.jpeg", "能让使用者穿过墙壁或物体；它象征穿越阻隔、越界、通行和不按常规路径通过。"],
  ["雪", "THE SNOW", "雪_the_snow.jpeg", "能制造降雪与寒冷环境；它象征覆盖、降温、纯净、静置和柔和掩埋。"],
  ["声", "THE VOICE", "声_the_voice.jpeg", "能夺取或保存他人的声音；它象征表达权、被听见、声音的归属和沟通中的缺席。"],
  ["锁", "THE LOCK", "锁_the_lock.jpeg", "能锁住房间、门或空间入口；它象征封闭、限制、钥匙、隐私和暂时不能进入的领域。"],
  ["云", "THE CLOUD", "云_the_cloud.jpeg", "能操纵云层和云状形态；它象征未定形、遮蔽、漂浮变化和局势尚未凝结。"],
  ["梦", "THE DREAM", "梦_the_dream.jpeg", "能影响梦境并显现预兆性的梦；它象征潜意识、愿景、预感和睡梦中的讯息。"],
  ["砂", "THE SAND", "砂_the_sand.jpeg", "能操纵沙子并改变沙的流动形态；它象征流逝、细小积累、松散结构和难以握紧的事物。"],
  ["双", "THE TWIN", "双_the_twin.jpeg", "以成对形式行动，强调同步、复制与双重力量；它象征对应关系、伙伴、镜像行动和双倍影响。"],
  ["无", "THE NOTHING", "无_the_nothing.jpeg", "为平衡其他库洛牌的正向魔力而存在，拥有抹消与归零的负向力量；它象征空无、失去、归零和被清空后的巨大空间。"]
];

const deck = clowCards.map(([name, symbol, file, baseMeaning], id) => ({
  id,
  name,
  symbol,
  image: `assets/cards/${file}`,
  baseMeaning,
  upright: baseMeaning,
  reversedMeaning: `「${name}」的基础力量处在受阻、过量或偏移的状态。解读时请先参考它的牌面能力：${baseMeaning}`,
}));

const deepSeekConfig = {
  endpoint: "https://api.deepseek.com/chat/completions",
  model: "deepseek-chat",
  temperature: 0.72,
  maxTokens: 980
};

const roles = {
  single: [""]
};

const state = {
  spread: "single",
  ritualStage: "idle",
  hands: null,
  cameraController: null,
  cameraReady: false,
  tableauCards: [],
  selectedIndex: 0,
  selectedIndices: [],
  pendingCards: [],
  pendingReading: null,
  question: "",
  drawnAt: "",
  isReadingLoading: false,
  questionFadeTimer: null,
  orbitFrame: null,
  orbitLastTick: 0,
  orbitOffset: 0,
  orbitRadiusX: 420,
  orbitRadiusY: 92,
  orbitLift: 92,
  reduceMotion: false,
  orbitStopped: false,
  orbitStoppedAt: 0,
  orbitCards: [],
  smoothedPalm: null,
  waveStart: null,
  prevFingertipsY: null,
  stableOpenFrames: 0,
  stableFistFrames: 0,
  openSeenAt: 0,
  fistSeenAt: 0,
  lastStageAt: 0,
  lastGestureAt: 0,
  _enhancedLift: 0,
  history: JSON.parse(localStorage.getItem("clowTarotHistory") || "[]")
};

const els = {
  draw: document.querySelector("#drawButton"),
  camera: document.querySelector("#cameraButton"),
  video: document.querySelector("#cameraVideo"),
  canvas: document.querySelector("#handCanvas"),
  meter: document.querySelector("#motionMeter"),
  status: document.querySelector("#gestureStatus"),
  portal: document.querySelector(".portal-ring"),
  deck: document.querySelector("#deck"),
  deckZone: document.querySelector("#deckZone"),
  tableau: document.querySelector("#tableau"),
  selection: document.querySelector("#selectionFrame"),
  drawnStage: document.querySelector("#drawnCardsStage"),
  deckHint: document.querySelector("#deckHint"),
  interpretation: document.querySelector("#interpretation"),
  title: document.querySelector("#readingTitle"),
  copy: document.querySelector("#copyButton"),
  magicCircle: document.querySelector("#magicCircle"),
  bubbleText: document.querySelector("#bubbleText"),
  questionForm: document.querySelector("#questionForm"),
  questionInput: document.querySelector("#questionInput"),
  apiModal: document.querySelector("#apiModal"),
  apiForm: document.querySelector("#apiForm"),
  apiKeyInput: document.querySelector("#apiKeyInput"),
  apiSkip: document.querySelector("#apiSkip"),
};

els.draw.addEventListener("click", () => {
  if (state.ritualStage === "revealed") resetRitual();
  else advanceFallbackRitual();
});
els.deck.addEventListener("click", advanceFallbackRitual);
els.deck.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    advanceFallbackRitual();
  }
});
els.camera.addEventListener("click", toggleCamera);
els.copy.addEventListener("click", copyReading);
els.questionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sealQuestion();
});
els.apiForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveDeepSeekApiKey();
});
els.apiSkip.addEventListener("click", hideDeepSeekModal);
els.tableau.addEventListener("pointermove", handlePointerSelect);
els.tableau.addEventListener("click", () => {
  if (state.ritualStage === "spread") stopOrbit("点击停牌：再次点击增强这张牌");
});
els.drawnStage.addEventListener("click", () => {
  if (state.ritualStage === "drawn") revealPendingReading("card");
});

resetRitual();
initDeepSeekModal();

async function toggleCamera() {
  if (state.cameraController) {
    stopCamera();
    return;
  }

  if (!window.Hands || !window.Camera) {
    els.status.textContent = "手势识别库还没加载完成，请稍后再试";
    return;
  }

  try {
    state.hands = new Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
    });
    state.hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.72,
      minTrackingConfidence: 0.7
    });
    state.hands.onResults(handleHandResults);

    state.cameraController = new Camera(els.video, {
      onFrame: async () => {
        await state.hands.send({ image: els.video });
      },
      width: 960,
      height: 720
    });

    await state.cameraController.start();
    state.cameraReady = true;
    els.camera.textContent = "关闭手势";
    els.status.textContent = "伸出五指，牌堆会切换到俯视视角";
    els.deckHint.textContent = getCameraHint();
  } catch (error) {
    els.status.textContent = "摄像头或识别库不可用，请用牌堆点击兜底操作";
    state.cameraReady = false;
  }
}

function stopCamera() {
  if (state.cameraController) state.cameraController.stop();
  if (els.video.srcObject) {
    els.video.srcObject.getTracks().forEach((track) => track.stop());
  }
  state.cameraController = null;
  state.hands = null;
  state.cameraReady = false;
  els.camera.textContent = "开启手势";
  els.status.textContent = "开启手势后，先伸出五指";
  els.deckHint.textContent = getFallbackHint();
  els.meter.style.width = "0%";
  clearHandCanvas();
}

function handleHandResults(results) {
  drawHandOverlay(results);
  const hand = results.multiHandLandmarks?.[0];
  if (!hand) {
    els.meter.style.width = "0%";
    state.stableOpenFrames = 0;
    state.stableFistFrames = 0;
    state.waveStart = null;
    state.prevFingertipsY = null;
    state.smoothedPalm = null;
    return;
  }

  const gesture = inferGesture(hand);
  els.meter.style.width = `${Math.min(100, gesture.extendedCount * 20)}%`;
  processGesture(gesture);
}

function inferGesture(points) {
  const now = Date.now();
  const rawPalm = mirrorPoint(points[9]);
  const palm = smoothPalm(rawPalm);
  const handScale = Math.max(distance(points[0], points[9]), 0.08);
  const fingers = [
    isFingerExtended(points, 8, 6, handScale),
    isFingerExtended(points, 12, 10, handScale),
    isFingerExtended(points, 16, 14, handScale),
    isFingerExtended(points, 20, 18, handScale)
  ];
  const thumbOpen = distance(points[4], points[17]) > distance(points[2], points[17]) + handScale * 0.18;
  const extendedCount = fingers.filter(Boolean).length + (thumbOpen ? 1 : 0);
  const isOpen = extendedCount >= 4;
  const isFist = extendedCount <= 1;

  state.stableOpenFrames = isOpen ? state.stableOpenFrames + 1 : 0;
  state.stableFistFrames = isFist ? state.stableFistFrames + 1 : 0;

  // Fingertip-based wave-down: average Y of index/middle/ring/pinky tips
  const fingertipsY = (points[8].y + points[12].y + points[16].y + points[20].y) / 4;
  const fingertipsVelocityY = state.prevFingertipsY != null ? (fingertipsY - state.prevFingertipsY) : 0;
  state.prevFingertipsY = fingertipsY;

  // Wave-down: capture start when fingertips accelerate downward
  if (fingertipsVelocityY > 0.0008 && !state.waveStart) {
    state.waveStart = { time: now, y: fingertipsY };
  }
  // Reset if fingertips move back up or time out
  if (state.waveStart && (fingertipsVelocityY < -0.00015 || now - state.waveStart.time > 760)) {
    state.waveStart = null;
  }

  let waveDown = false;
  if (state.waveStart) {
    const waveDy = fingertipsY - state.waveStart.y;
    const waveElapsed = now - state.waveStart.time;
    waveDown = waveDy > 0.5 && waveElapsed > 120 && waveElapsed < 760;
  }

  return {
    palm,
    extendedCount,
    isOpen,
    isStableOpen: state.stableOpenFrames >= 5,
    isFist,
    isStableFist: state.stableFistFrames >= 4,
    waveDown
  };
}

function smoothPalm(point) {
  if (!state.smoothedPalm) {
    state.smoothedPalm = point;
    return point;
  }
  const alpha = 0.42;
  state.smoothedPalm = {
    x: state.smoothedPalm.x * (1 - alpha) + point.x * alpha,
    y: state.smoothedPalm.y * (1 - alpha) + point.y * alpha
  };
  return state.smoothedPalm;
}

function isFingerExtended(points, tip, pip, handScale) {
  return points[pip].y - points[tip].y > handScale * 0.28;
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));
}

function mirrorPoint(point) {
  return {
    x: 1 - point.x,
    y: point.y
  };
}

function processGesture(gesture) {
  const now = Date.now();
  if (now - state.lastStageAt < 760 || now - state.lastGestureAt < 500) return;

  if (state.ritualStage === "idle" && gesture.isStableOpen) {
    if (!state.openSeenAt) state.openSeenAt = now;
    if (now - state.openSeenAt > 220) spreadTableau("五指张开：库洛牌环开始旋转");
    return;
  }
  if (!gesture.isOpen) state.openSeenAt = 0;

  if (state.ritualStage === "spread") {
    if (gesture.isStableFist) {
      if (!state.fistSeenAt) state.fistSeenAt = now;
      if (now - state.fistSeenAt > 180) stopOrbit("握拳停牌：张开手掌增强这张牌");
    } else if (!gesture.isFist) {
      state.fistSeenAt = 0;
    }
    return;
  }

  if (state.ritualStage === "stopped" && gesture.isStableOpen) {
    if (!state.openSeenAt) state.openSeenAt = now;
    if (now - state.openSeenAt > 180) enhanceCard("张开手掌：卡牌增强，手掌下按抽出");
    return;
  }

  if (state.ritualStage === "highlighted" && gesture.isStableFist) {
    if (!state.fistSeenAt) state.fistSeenAt = now;
    if (now - state.fistSeenAt > 180) extractSelection("gesture");
    return;
  }
  if (!gesture.isFist && state.ritualStage === "highlighted") state.fistSeenAt = 0;

  if (state.ritualStage === "drawn" && gesture.isStableOpen) {
    if (!state.openSeenAt) state.openSeenAt = now;
    if (now - state.openSeenAt > 180) revealPendingReading("gesture");
    return;
  }
  if (!gesture.isOpen && state.ritualStage === "drawn") state.openSeenAt = 0;
}

function getCameraHint() {
  const hints = {
    idle: "五指张开，启动库洛牌环",
    spread: "握拳选择库洛牌",
    stopped: "张开手掌，抽出库洛牌",
    highlighted: "握拳，封印解除！",
    drawn: "张开手掌，牌意显现",
    revealed: "点击立即占卜，开始下一轮"
  };
  return hints[state.ritualStage] || hints.idle;
}

function getFallbackHint() {
  const hints = {
    idle: "点击立即占卜或开启手势，启动库洛牌环",
    spread: "点击牌环，选择库洛牌",
    stopped: "点击抽出这张库洛牌",
    highlighted: "点击库洛牌，封印解除！",
    drawn: "点击库洛牌，牌意显现",
    revealed: "点击立即占卜，开始下一轮"
  };
  return hints[state.ritualStage] || hints.idle;
}

function resetRitual() {
  if (state.questionFadeTimer) {
    window.clearTimeout(state.questionFadeTimer);
    state.questionFadeTimer = null;
  }
  state.ritualStage = "idle";
  state.selectedIndex = 0;
  state.pendingCards = [];
  state.pendingReading = null;
  state.question = "";
  state.drawnAt = "";
  state.isReadingLoading = false;
  state.tableauCards = createTableau();
  state.orbitStopped = false;
  state.smoothedPalm = null;
  state.stableOpenFrames = 0;
  state.stableFistFrames = 0;
  state.openSeenAt = 0;
  state.fistSeenAt = 0;
  state.lastStageAt = Date.now();
  els.deckZone.className = "deck-zone idle";
  els.deckHint.textContent = state.cameraReady ? getCameraHint() : getFallbackHint();
  els.drawnStage.innerHTML = "";
  if (els.bubbleText) els.bubbleText.textContent = "";
  if (els.questionInput) els.questionInput.value = "";
  document.body.classList.remove("reading-visible", "question-fading");
  document.body.classList.add("question-visible");
  renderTableau();
  stopOrbitAnimation();
  hideSelection();
}

function initDeepSeekModal() {
  if (!els.apiModal || getDeepSeekApiKey()) return;
  window.setTimeout(() => {
    document.body.classList.add("api-modal-visible");
    els.apiModal.setAttribute("aria-hidden", "false");
    els.apiKeyInput?.focus();
  }, 220);
}

function saveDeepSeekApiKey() {
  const apiKey = els.apiKeyInput?.value.trim() || "";
  if (!apiKey) {
    els.apiKeyInput?.focus();
    return;
  }
  localStorage.setItem("clowTarotDeepSeekApiKey", apiKey);
  hideDeepSeekModal();
}

function hideDeepSeekModal() {
  document.body.classList.remove("api-modal-visible");
  els.apiModal?.setAttribute("aria-hidden", "true");
}

function sealQuestion() {
  const rawQuestion = els.questionInput?.value.trim() || "";
  state.question = rawQuestion || "此刻我需要看见什么讯息？";
  document.body.classList.add("question-fading");
  document.body.classList.remove("question-visible");
  if (state.questionFadeTimer) window.clearTimeout(state.questionFadeTimer);
  state.questionFadeTimer = window.setTimeout(() => {
    document.body.classList.remove("question-fading");
    state.questionFadeTimer = null;
  }, 1000);
  renderQuestionBubble();
  return state.question;
}

function spreadTableau(message) {
  sealQuestion();
  state.ritualStage = "spread";
  state.selectedIndices = [];
  state.orbitStopped = false;
  markStageChange();
  els.deckZone.className = "deck-zone spread";
  els.deckHint.textContent = state.cameraReady ? getCameraHint() : getFallbackHint();
  els.status.textContent = message;
  renderTableau();
  startOrbit();
  pulsePortal();
}

function extractSelection(source) {
  let isOrbitDraw = state.ritualStage === "stopped" || state.ritualStage === "highlighted" || state.orbitStopped;
  if (state.ritualStage === "spread") {
    stopOrbit();
    isOrbitDraw = true;
  }

  const cards = cardsFromSelection();
  state.pendingCards = cards;
  state.drawnAt = new Date().toLocaleString("zh-CN", { hour12: false });
  state.pendingReading = buildReading(cards, state.question, source, state.drawnAt);
  state.ritualStage = "drawn";
  markStageChange();
  els.deckZone.className = "deck-zone drawn";
  els.deckHint.textContent = state.cameraReady ? getCameraHint() : getFallbackHint();
  els.status.textContent = "库洛牌已抽出：点击卡牌查看牌意";
  animateChosenCard();
  renderCards(cards);
  els.title.textContent = "牌已抽出，等待解读手势";
  els.interpretation.innerHTML = `<p>牌已经离开牌环。等它翻到正面后，点击卡牌，牌意会在这里显现。</p>`;
  document.body.classList.remove("reading-visible");
  pulsePortal();
}

async function revealPendingReading(source) {
  if (!state.pendingCards.length || !state.pendingReading || state.isReadingLoading) return;
  state.isReadingLoading = true;
  renderQuestionBubble();
  els.title.textContent = "牌意已显现";
  document.body.classList.add("reading-visible");
  renderInterpretation([{ title: "DeepSeek 解读生成中", text: "库洛牌讯息已经显现，正在把问题、牌面、正逆位与抽卡时间交给 DeepSeek 整理成固定模板。" }]);
  els.status.textContent = source === "gesture" ? "握拳再张开：牌意解读完成" : "点击兜底：牌意解读完成";
  try {
    const aiText = await requestDeepSeekReading(state.pendingCards, state.question, source, state.drawnAt);
    if (aiText) {
      state.pendingReading = textToReading(aiText);
    }
  } catch (error) {
    state.pendingReading = [
      { title: "DeepSeek 暂不可用", text: "未能连接到 DeepSeek 或尚未配置 API Key。本次先使用本地固定模板完成解读。" },
      ...buildReading(state.pendingCards, state.question, source, state.drawnAt)
    ];
  } finally {
    renderInterpretation(state.pendingReading);
    saveHistory(state.pendingCards, state.pendingReading);
    saveMarkdownRecord(state.question, state.pendingReading);
    state.isReadingLoading = false;
    state.ritualStage = "revealed";
    markStageChange();
    els.deckZone.className = "deck-zone drawn revealed";
    els.deckHint.textContent = state.cameraReady ? getCameraHint() : getFallbackHint();
    pulsePortal();
  }
}

function renderQuestionBubble() {
  if (!els.bubbleText) return;
  els.bubbleText.textContent = state.question || "此刻我需要看见什么讯息？";
}

function advanceFallbackRitual() {
  if (state.ritualStage === "idle") spreadTableau("库洛牌环开始旋转");
  else if (state.ritualStage === "spread") stopOrbit("点击停牌：再次点击增强这张牌");
  else if (state.ritualStage === "stopped") enhanceCard();
  else if (state.ritualStage === "highlighted") extractSelection("deck");
  else if (state.ritualStage === "drawn") revealPendingReading("deck");
  else if (state.ritualStage === "revealed") resetRitual();
}

function saveHistory(cards, reading) {
  state.history.unshift({
    id: crypto.randomUUID(),
    time: state.drawnAt || new Date().toLocaleString("zh-CN", { hour12: false }),
    question: state.question || "此刻我需要看见什么讯息？",
    cards,
    text: reading.map((item) => item.text).join("\n")
  });
  state.history = state.history.slice(0, 8);
  localStorage.setItem("clowTarotHistory", JSON.stringify(state.history));
  renderHistory();
}

function drawCards(count) {
  const pool = [...deck];
  return Array.from({ length: count }, (_, index) => {
    const randomIndex = Math.floor(Math.random() * pool.length);
    const card = pool.splice(randomIndex, 1)[0];
    return {
      ...card,
      role: roles[state.spread][index],
      reversed: Math.random() > 0.72
    };
  });
}

function createTableau() {
  const pool = [...deck];
  const orbitCount = Math.min(35, pool.length);
  return Array.from({ length: orbitCount }, (_, index) => {
    const randomIndex = Math.floor(Math.random() * pool.length);
    const card = pool.splice(randomIndex, 1)[0];
    return {
      ...card,
      tableauIndex: index,
      reversed: Math.random() > 0.72
    };
  });
}

function cardsFromSelection() {
  return [{
    ...state.tableauCards[state.selectedIndex],
    role: roles.single[0]
  }];
}

function buildReading(cards, question, source, drawnAt = new Date().toLocaleString("zh-CN", { hour12: false })) {
  const details = cards.map((card) => {
    const meaning = card.reversed ? card.reversedMeaning : card.upright;
    const orientation = card.reversed ? "逆位" : "正位";
    return {
      title: card.role ? `${card.role}：${card.symbol} · ${card.name} ${orientation}` : `${card.symbol} · ${card.name} ${orientation}`,
      text: card.role ? `「${card.name}」以${orientation}的姿态出现在${card.role}位置。${meaning}` : `「${card.name}」以${orientation}的姿态出现。${meaning}`
    };
  });

  const card = cards[0];
  const orient = card.reversed ? "逆位" : "正位";
  const synthesis = `你抽到的这张「${card.name}」以${orient}出现，是此刻最靠近你的库洛牌讯息。它不是一个简单的"好"或"坏"的判决，而像收牌前那一瞬间的直觉：先看见能量的形状，再决定怎么回应。\n\n${card.reversed ? "逆位提示这张牌的力量可能被压住、过量或偏移" : "正位提示这张牌的基础力量正在较直接地显现"}。`;

  const sourceLine = source === "gesture"
    ? "这次抽牌由手势触发，像一次轻轻挥下的魔杖：身体比头脑更早碰到了答案。"
    : "这次抽牌由你主动确认，适合拿来做清醒的自我校准：意识参与的选择总是更有分量。";

  return [
    { title: "问题", text: question || "此刻我需要看见什么讯息？" },
    { title: "抽卡时间", text: drawnAt },
    { title: "触发方式", text: sourceLine },
    ...details,
    { title: "综合解读", text: synthesis }
  ];
}

function getDeepSeekApiKey() {
  return (window.CLOWTAROT_DEEPSEEK_API_KEY
    || localStorage.getItem("clowTarotDeepSeekApiKey")
    || "").trim();
}

async function requestDeepSeekReading(cards, question, source, drawnAt) {
  const apiKey = getDeepSeekApiKey();
  if (!apiKey) throw new Error("Missing DeepSeek API key");

  const card = cards[0];
  const orientation = card.reversed ? "逆位" : "正位";
  const meaning = card.reversed ? card.reversedMeaning : card.upright;
  const sourceLabel = source === "gesture" ? "手势抽卡" : "点击抽卡";
  const prompt = [
    "你是一个温柔、清醒、固定格式输出的库洛牌解读助手。",
    "请严格按以下固定模板输出中文，不要添加模板外的标题，不要使用 Markdown 列表符号：",
    "【问题回声】用 1-2 句复述提问者真正关心的焦点。",
    "【牌面讯息】结合库洛牌牌名、英文牌名与牌面基础含义解释当前能量。",
    "【方位提示】明确说明正位或逆位如何改变这张牌的表达。",
    "【时间印记】结合抽卡时间给出一句当下时机感，但不要编造星座、节气或现实事件。",
    "【综合解读】给出 4-5 句完整判断，避免绝对化预言，注意情绪陪伴。",
    "【行动提示】给出 2 条具体、可执行、温柔但不空泛的建议。",
    "",
    `问题：${question || "此刻我需要看见什么讯息？"}`,
    `抽卡方式：${sourceLabel}`,
    `抽卡时间：${drawnAt}`,
    `卡牌：${card.name} / ${card.symbol}`,
    `正逆位：${orientation}`,
    `牌面基础含义：${card.baseMeaning}`,
    `当前牌位表达：${meaning}`
  ].join("\n");

  const response = await fetch(deepSeekConfig.endpoint, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: deepSeekConfig.model,
      temperature: deepSeekConfig.temperature,
      max_tokens: deepSeekConfig.maxTokens,
      messages: [
        { role: "system", content: "你只输出用户要求的固定中文解读模板。" },
        { role: "user", content: prompt }
      ]
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DeepSeek request failed: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || "";
}

function textToReading(text) {
  const chunks = text
    .split(/(?=【[^】]+】)/g)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  if (!chunks.length) return [{ title: "DeepSeek 解读", text }];

  return chunks.map((chunk) => {
    const match = chunk.match(/^【([^】]+)】\s*([\s\S]*)$/);
    return match
      ? { title: match[1].trim(), text: match[2].trim() }
      : { title: "DeepSeek 解读", text: chunk };
  });
}

function renderCards(cards) {
  els.drawnStage.innerHTML = cards
    .map(
      (card) => `
        <article class="tarot-card ${card.reversed ? "reversed" : ""}">
          <div class="card-image-wrap">
            <img class="card-image" src="${card.image}" alt="${card.name}" />
          </div>
          <div class="card-bottom">
            <span class="card-name">${card.name}</span>
            <span class="card-orientation">${card.reversed ? "逆位" : "正位"}</span>
          </div>
        </article>
      `
    )
    .join("");
}

function markStageChange() {
  state.lastStageAt = Date.now();
  state.lastGestureAt = Date.now();
  state.waveStart = null;
  state.prevFingertipsY = null;
  state.stableOpenFrames = 0;
  state.stableFistFrames = 0;
  state.openSeenAt = 0;
  state._enhancedLift = 0;
  lastHighlightedIndex = -1;
  lastPointerIndex = -1;
}

function renderTableau() {
  els.tableau.querySelectorAll(".gesture-card").forEach((node) => node.remove());
  state.tableauCards.forEach((card, index) => {
    const button = document.createElement("button");
    button.className = "gesture-card";
    button.type = "button";
    button.dataset.index = String(index);
    button.style.setProperty("--i", index);
    button.innerHTML = `
      <span class="gesture-card-face" style="background-image: url('${card.image}')"></span>
      <span class="gesture-card-back"></span>
      <span class="card-pointer"></span>
    `;
    button.addEventListener("pointerenter", () => {
      if (state.ritualStage === "spread") highlightCard(index);
    });
    button.addEventListener("focus", () => {
      if (state.ritualStage === "spread") highlightCard(index);
    });
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (state.ritualStage === "spread") {
        state.selectedIndex = index;
        stopOrbit("点击停牌：再次点击增强这张牌");
      } else if (state.ritualStage === "stopped" && index === state.selectedIndex) {
        enhanceCard();
      } else if (state.ritualStage === "highlighted" && index === state.selectedIndex) {
        extractSelection("deck");
      }
    });
    els.tableau.appendChild(button);
  });
  state.orbitCards = Array.from(els.tableau.querySelectorAll(".gesture-card"));
  updateOrbitCards();
}

function startOrbit() {
  stopOrbitAnimation();
  measureOrbit();
  state.orbitStopped = false;
  state.orbitLastTick = performance.now();
  state.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  updateOrbitCards();
  const tick = (time) => {
    const delta = Math.min(50, time - state.orbitLastTick);
    state.orbitLastTick = time;
    if (state.ritualStage === "spread" && !state.orbitStopped) {
      state.orbitOffset += delta * 0.0048;
      updateOrbitCards();
      state.orbitFrame = requestAnimationFrame(tick);
    }
  };
  state.orbitFrame = requestAnimationFrame(tick);
}

function stopOrbit(message = "牌环已停下：再次点击抽出这张牌") {
  state.orbitStopped = true;
  stopOrbitAnimation();
  measureOrbit();
  state.selectedIndex = findFrontCardIndex();
  state.selectedIndices = [state.selectedIndex];
  state.ritualStage = "stopped";
  state.orbitStoppedAt = Date.now();
  markStageChange();
  els.deckZone.className = "deck-zone spread stopped";
  els.deckHint.textContent = state.cameraReady ? getCameraHint() : getFallbackHint();
  els.status.textContent = message;
  smoothStopToCard(state.selectedIndex);
  highlightCard(state.selectedIndex);
  pulsePortal();
}

function smoothStopToCard(targetIndex) {
  const count = Math.max(1, state.tableauCards.length);
  const rawTarget = normalizeAngle(-(targetIndex / count) * Math.PI * 2);
  const targetOffset = state.reduceMotion ? rawTarget / 0.18 : rawTarget;

  let delta = targetOffset - state.orbitOffset;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  while (delta < -Math.PI) delta += 2 * Math.PI;

  const startOffset = state.orbitOffset;
  const startTime = performance.now();
  const duration = 520;

  const decelerate = (time) => {
    const elapsed = time - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    state.orbitOffset = startOffset + delta * eased;
    updateOrbitCards();
    if (progress < 1) {
      state.orbitFrame = requestAnimationFrame(decelerate);
    }
  };
  state.orbitFrame = requestAnimationFrame(decelerate);
}

function enhanceCard(message = "牌已增强：再次点击抽出这张牌") {
  state.ritualStage = "highlighted";
  markStageChange();
  els.deckZone.className = "deck-zone spread stopped highlighted";
  els.deckHint.textContent = state.cameraReady ? getCameraHint() : getFallbackHint();
  els.status.textContent = message;
  updateOrbitCards();
  pulsePortal();
  animateEnhancedLift();
}

function animateEnhancedLift() {
  const target = -24;
  const start = state._enhancedLift;
  const startTime = performance.now();
  const duration = 700;

  const tick = (time) => {
    const elapsed = time - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    state._enhancedLift = start + (target - start) * eased;
    updateOrbitCards();
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };
  requestAnimationFrame(tick);
}

function stopOrbitAnimation() {
  if (state.orbitFrame) cancelAnimationFrame(state.orbitFrame);
  state.orbitFrame = null;
}

function animateChosenCard() {
  const chosen = els.tableau.querySelector(`[data-index="${state.selectedIndex}"]`);
  if (!chosen) return;
  chosen.classList.remove("show-back");
  chosen.classList.add("chosen");
}

function measureOrbit() {
  const rect = els.tableau.getBoundingClientRect();
  state.orbitRadiusX = Math.min(rect.width * 0.48, 500);
  state.orbitRadiusY = Math.min(rect.height * 0.2, 92);
  state.orbitLift = Math.min(rect.height * 0.2, 98);
}

function updateOrbitCards() {
  const cards = state.orbitCards;
  if (!cards.length) return;
  const count = cards.length;
  const offset = state.reduceMotion ? state.orbitOffset * 0.18 : state.orbitOffset;
  cards.forEach((card) => {
    const index = Number(card.dataset.index);
    const angle = ((index / count) * Math.PI * 2 + offset) % (Math.PI * 2);
    const normalized = normalizeAngle(angle);
    const depth = Math.cos(normalized);
    const frontAmount = Math.max(0, depth);
    const rawX = Math.sin(normalized);
    const exponent = 1.0 - frontAmount * 0.22;
    const x = Math.sign(rawX) * Math.pow(Math.abs(rawX), exponent);
    const y = depth;
    const visualDepth = (depth + 1) / 2;
    const scale = 0.55 + visualDepth * visualDepth * 0.45;
    const opacity = 1;
    const pitch = -2 + frontAmount * 3;
    const isSelected = index === state.selectedIndex && state.orbitStopped;
    const isEnhanced = index === state.selectedIndex && state.ritualStage === "highlighted";
    const baseLift = isSelected ? -state.orbitLift * 0.2 : 0;
    const enhancedLift = isEnhanced ? state._enhancedLift : 0;
    const lift = baseLift + enhancedLift;
    card.style.setProperty("--orbit-x", `${x * state.orbitRadiusX}px`);
    card.style.setProperty("--orbit-y", `${y * state.orbitRadiusY + lift}px`);
    card.style.setProperty("--orbit-scale", scale.toFixed(3));
    card.style.setProperty("--orbit-pitch", `${pitch.toFixed(2)}deg`);
    const yaw = Math.max(-55, Math.min(55, Math.sin(normalized) * 68));
    card.style.setProperty("--orbit-yaw", `${yaw.toFixed(2)}deg`);
    card.style.zIndex = String(isSelected || isEnhanced ? 5000 : Math.round(visualDepth * 1000));
    card.style.opacity = opacity.toFixed(3);
    card.classList.toggle("selected", isSelected && !isEnhanced);
    card.classList.toggle("enhanced", isEnhanced);
    card.classList.toggle("show-back", depth > 0.12);
    card.classList.toggle("orbit-back", depth < -0.38);
  });

  // Position magic circle behind enhanced card
  const enhancedCard = cards.find((c) => Number(c.dataset.index) === state.selectedIndex && state.ritualStage === "highlighted");
  if (enhancedCard) {
    const mc = els.magicCircle;
    mc.style.setProperty("--orbit-x", enhancedCard.style.getPropertyValue("--orbit-x"));
    mc.style.setProperty("--orbit-y", enhancedCard.style.getPropertyValue("--orbit-y"));
    mc.classList.add("visible");
  } else {
    els.magicCircle.classList.remove("visible");
  }
}

function findFrontCardIndex() {
  let frontIndex = state.selectedIndex;
  let bestDistance = Infinity;
  const count = Math.max(1, state.tableauCards.length);
  const offset = state.reduceMotion ? state.orbitOffset * 0.18 : state.orbitOffset;
  for (let index = 0; index < count; index += 1) {
    const angle = normalizeAngle((index / count) * Math.PI * 2 + offset);
    const distance = Math.abs(angle);
    if (distance < bestDistance) {
      bestDistance = distance;
      frontIndex = index;
    }
  }
  return frontIndex;
}

function normalizeAngle(angle) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

let lastHighlightedIndex = -1;
let lastPointerIndex = -1;
function updateSelectionFromPoint(point, showPointer = false) {
  if (state.ritualStage !== "spread") return;
  const rect = els.tableau.getBoundingClientRect();
  const x = rect.left + point.x * rect.width;
  const y = rect.top + point.y * rect.height;
  let closest = 0;
  let closestDistance = Infinity;
  els.tableau.querySelectorAll(".gesture-card").forEach((card) => {
    const cardRect = card.getBoundingClientRect();
    const centerX = cardRect.left + cardRect.width / 2;
    const centerY = cardRect.top + cardRect.height / 2;
    const distance = Math.hypot(centerX - x, centerY - y);
    if (distance < closestDistance) {
      closest = Number(card.dataset.index);
      closestDistance = distance;
    }
  });

  if (closest !== lastHighlightedIndex) {
    lastHighlightedIndex = closest;
    highlightCard(closest);
  }
  moveSelectionFrame(x, y);

  if (showPointer && closest !== lastPointerIndex) {
    lastPointerIndex = closest;
    els.tableau.querySelectorAll(".gesture-card").forEach((card) => {
      card.classList.toggle("pointer-visible", Number(card.dataset.index) === closest);
    });
  } else if (!showPointer) {
    lastPointerIndex = -1;
    els.tableau.querySelectorAll(".gesture-card").forEach((card) => {
      card.classList.remove("pointer-visible");
    });
  }
}

function handlePointerSelect(event) {
  if (state.cameraReady || state.ritualStage !== "spread") return;
  const rect = els.tableau.getBoundingClientRect();
  updateSelectionFromPoint({
    x: (event.clientX - rect.left) / rect.width,
    y: (event.clientY - rect.top) / rect.height
  });
}

function highlightCard(index) {
  state.selectedIndex = Math.max(0, Math.min(state.tableauCards.length - 1, index));

  els.tableau.querySelectorAll(".gesture-card").forEach((card) => {
    const i = Number(card.dataset.index);
    card.classList.toggle("hovered", i === state.selectedIndex && !state.selectedIndices.includes(i));
  });

  const target = els.tableau.querySelector(`[data-index="${state.selectedIndex}"]`);
  if (!target) return;
  const rect = target.getBoundingClientRect();
  moveSelectionFrame(rect.left + rect.width / 2, rect.top + rect.height / 2, rect.width, rect.height);
}

function moveSelectionFrame(centerX, centerY, width = 90, height = 132) {
  const rect = els.tableau.getBoundingClientRect();
  els.selection.style.opacity = "1";
  els.selection.style.width = `${width + 16}px`;
  els.selection.style.height = `${height + 16}px`;
  els.selection.style.transform = `translate(${centerX - rect.left - (width + 16) / 2}px, ${centerY - rect.top - (height + 16) / 2}px)`;
}

function hideSelection() {
  els.selection.style.opacity = "0";
}

function renderInterpretation(reading) {
  els.interpretation.innerHTML = reading
    .map(
      (item) => `
        <p><strong>${escapeHTML(item.title)}</strong></p><p class="reading-text">${escapeHTML(item.text)}</p>
      `
    )
    .join("");
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function drawHandOverlay(results) {
  const canvas = els.canvas;
  const context = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  context.clearRect(0, 0, width, height);
  const points = results.multiHandLandmarks?.[0];
  if (!points) return;
  context.fillStyle = "rgba(230, 185, 93, 0.88)";
  context.strokeStyle = "rgba(116, 192, 167, 0.7)";
  context.lineWidth = 2;
  const connections = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [17, 18], [18, 19], [19, 20],
    [0, 17]
  ];
  connections.forEach(([from, to]) => {
    const a = mirrorPoint(points[from]);
    const b = mirrorPoint(points[to]);
    context.beginPath();
    context.moveTo(a.x * width, a.y * height);
    context.lineTo(b.x * width, b.y * height);
    context.stroke();
  });
  points.forEach((point) => {
    const p = mirrorPoint(point);
    context.beginPath();
    context.arc(p.x * width, p.y * height, 4, 0, Math.PI * 2);
    context.fill();
  });
}

function clearHandCanvas() {
  const context = els.canvas.getContext("2d");
  context.clearRect(0, 0, els.canvas.width, els.canvas.height);
}

function pulsePortal() {
  els.portal.classList.remove("active");
  void els.portal.offsetWidth;
  els.portal.classList.add("active");
}

function renderHistory() {
  if (!els.history) return;
  if (!state.history.length) {
    els.history.innerHTML = `<p class="card-orientation">暂无记录</p>`;
    return;
  }

  els.history.innerHTML = state.history
    .map((item) => {
      const names = item.cards.map((card) => `${card.name}${card.reversed ? "逆" : "正"}`).join(" / ");
      return `
        <article class="history-item">
          <button type="button" data-history-id="${item.id}">
            ${item.question || "未命名提问"}
            <small>${names} · ${item.time}</small>
          </button>
        </article>
      `;
    })
    .join("");

  els.history.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => restoreHistory(button.dataset.historyId));
  });
}

function restoreHistory(id) {
  const item = state.history.find((entry) => entry.id === id);
  if (!item) return;
  if (els.question) els.question.value = item.question;
  renderCards(item.cards);
  els.interpretation.innerHTML = item.text
    .split("\n")
    .map((line) => `<p>${escapeHTML(line)}</p>`)
    .join("");
  els.title.textContent = "已载入历史解读";
  document.body.classList.add("reading-visible");
}

async function saveMarkdownRecord(question, reading) {
  const fileName = `clowtarot-${formatFileTimestamp(new Date())}.md`;
  const markdown = [
    "# ClowTarot 占卜记录",
    "",
    "## 提问",
    "",
    question || "此刻我需要看见什么讯息？",
    "",
    "## 解析",
    "",
    readingToMarkdown(reading)
  ].join("\n");

  if (window.clowTarotRecords?.saveMarkdownRecord) {
    try {
      await window.clowTarotRecords.saveMarkdownRecord({ fileName, markdown });
      return;
    } catch (error) {
      console.warn("Failed to save markdown record in app, falling back to download.", error);
    }
  }

  downloadMarkdownRecord(fileName, markdown);
}

function downloadMarkdownRecord(fileName, markdown) {
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function readingToMarkdown(reading) {
  return reading
    .map((item) => `### ${item.title}\n\n${item.text}`)
    .join("\n\n");
}

function formatFileTimestamp(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate())
  ].join("") + "-" + [
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds())
  ].join("");
}

async function copyReading() {
  const text = `${els.title.textContent}\n${els.interpretation.innerText}`.trim();
  if (!text) return;
  await navigator.clipboard.writeText(text);
  els.copy.textContent = "✓";
  window.setTimeout(() => {
    els.copy.innerHTML = `<span aria-hidden="true">⧉</span>`;
  }, 900);
}
