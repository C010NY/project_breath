
/*const supabaseClient = window.supabase.createClient(
    "https://gvqsyscxqocnswxrfbif.supabase.co",
    "sb_publishable_wEK-1CWE2Lcmr570BOLb7w_VCggTgGd"
  )*/

  let defaultBreath = [2,4];
  let experimentBreath = [4];
  let scoreContener = [3];
  let cup = [3];

  let score = 0;
  let count = 0;
  const TRIALS = 5;//一度のテストで何回やるか
  const TEST= 3;//何度テストを行うか
  let mode = "baseline";
  let trial = 0, times = [], baseAvg = null, breathType = "", breathDesc = "", timer = null, breathCountdown = null, trialTimer = null, startTime = 0, waiting = false, correctCount = 0, mistakeCount = 0, falseStartCount = 0, reverse = false;
  let baseAccuracy = null, baseMistakes = 0, baseFalseStarts = 0;
  let participantCode = "",age = "";

  let timerId = 0;

  let timer_b = null;
  let breathCountdown_b = null;


  function show(id) { document.querySelectorAll(".screen").forEach(x => x.classList.remove("active")); document.getElementById(id).classList.add("active") }
  function avg(a) { return a.reduce((x, y) => x + y, 0) / a.length }
  //function showNamespace(){show("namespace");}
  /*function checkInformation(){
    let code = document.getElementById("NSC").value.trim();
    let number = document.getElementById("age").value;
    if(code.length > 0 && code.length < 30 && age === "")
    {
      participantCode = code;
      age = number;
      show("reverse");
    }
    else
    {
      if(number == "")alert("年齢を選択してください(答えたくない方は『未解答』を選択してください)");
      if(!code)alert("ニックネームを入力してください");
      if(code.length >= 30)alert("ニックネームは30文字以内で入力してください");
      return;
    }
  }
  */
  function startBaseline() {

    document.querySelectorAll(".option").forEach(x =>
      x.classList.remove("selected")
    );

    document.getElementById("breathDesc").textContent =
      "呼吸法を選択してください。";

    document.getElementById("introTitle").textContent = "基準測定";
    document.getElementById("introText").textContent =
      "普段どおりに呼吸しながら、同じ選択反応課題を5回行います。";
    show("namespace");
    //show("reverse");
    //show("measureIntro");
  }
  /*function start() {
    reverse = false;
    show("measureIntro");
  }
  function start_r() {
    reverse = true;
    show("breathSelect");
  }
  */
  function reset() {
    //mode = "baseline";
    score = 0;
    count = 0;
    times = [];
    baseAvg = null;
    breathType = "";
    breathDesc = "";

    clearInterval(timer);
    clearInterval(breathCountdown);
    clearTimeout(trialTimer);

    clearInterval(timer_b);
    clearInterval(breathCountdown_b);

    //resetCup();

    timer = null;
    breathCountdown = null;
    document.getElementById("breathStart").disabled = false;

    timer_b = null;
    breathCountdown_b = null;
  }
  function beginTrials() {
    trial = 0; times = []; correctCount = 0; mistakeCount = 0; falseStartCount = 0;
    //resetCup();
    show("playing");
  }
  function updateProgress() { document.getElementById("trialLabel").textContent = `${trial + 1} / ${TRIALS}`; document.getElementById("bar").style.width = (trial / TRIALS * 100) + "%" }
  function shuffleAnswerButtons() {
    const box = document.getElementById("answerButtons");
    const buttons = [...box.querySelectorAll(".answer")];
    for (let i = buttons.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [buttons[i], buttons[j]] = [buttons[j], buttons[i]];
    }
    buttons.forEach(b => box.appendChild(b));
  }

  function resetTarget() {
    //let t = document.getElementById("target");
    //t.className = ""; t.textContent = "準備";
    //document.getElementById("measureMessage").textContent = "2秒後に次の試行が始まります";
    document.querySelectorAll(".answer").forEach(b => b.disabled = true);
    document.getElementById("answerButtons").classList.add("hidden");
  }

  function registerFalseStart() {
    if (!waiting) return;
    clearTimeout(trialTimer);
    waiting = false; startTime = 0;
    falseStartCount++;
    trial++;
    document.getElementById("target").className = "ready";
    //document.getElementById("target").textContent = "フライング！";
    document.getElementById("measureMessage").textContent = "色が出る前のタップをフライングとしてカウントしました。";
    document.querySelectorAll(".answer").forEach(b => b.disabled = true);
    document.getElementById("answerButtons").classList.add("hidden");
    document.getElementById("bar").style.width = (trial / TRIALS * 100) + "%";
    nextTrial();
  }

  document.getElementById("target").addEventListener("pointerdown", registerFalseStart);

  function startTrial() {
    //document.getElementById("startButton").disabled = true;
    document.querySelectorAll(".answer").forEach(b => b.disabled = true);
    document.getElementById("answerButtons").classList.add("hidden");
    waiting = true; early = false;
    let t = document.getElementById("target");
    //t.className = "ready"; t.textContent = "待って…";
    //document.getElementById("measureMessage").textContent = "色が出るまで待って！";
    let delay = 1000 + Math.random() * 3000;//待ち時間の変更
    setTimeout(() => {
      document.getElementById("enemyscreen").classList.add("exclamation");
      trialTimer = setTimeout(() => showColor(), delay);
    },3000);

  }

  function showColor() {
    document.getElementById("enemyscreen").classList.remove("exclamation");
    waiting = false;
    const colors = [["red", "赤"], ["blue", "青"], ["yellow", "黄"]];
    const c = colors[Math.floor(Math.random() * 3)];
    const t = document.getElementById("target");
    t.className = c[0]; 
    //t.textContent = c[1];
    shuffleAnswerButtons();
    document.getElementById("answerButtons").classList.remove("hidden");
    startTime = performance.now();
    //document.getElementById("measureMessage").textContent = "色を確認 → 対応するボタンを探す → 押して！";
    document.querySelectorAll(".answer").forEach(b => b.disabled = false);
    timerId = setTimeout(() => {answer('none');},5000);
  }

  function nextTrial() {
    if (trial < TRIALS) {
      setTimeout(() => {
        //updateProgress();
        resetTarget();
        setTimeout(startTrial, 2000);
      }, 2000);
    } else {
      //document.getElementById("bar").style.width = "100%";
      setTimeout(finishMeasure, 2000);
    }
  }
  function scoreUpdate(){
    document.getElementById("score").textContent = "SCORE " + score;
  }
  function answer(selected){
    clearTimeout(timerId);
    const targetClass = document.getElementById("target").className;
    if(selected == `none`){
      document.querySelectorAll(".answer").forEach(b => b.classList.add("escape"));
      document.querySelectorAll(".answer").forEach(b => b.disabled = true);
      setTimeout(() => {answer_after(selected)},1500);
    }
    else if(selected == targetClass){
      let time = Math.trunc((performance.now() - startTime)/10) * 10;
      clearTimeout(timerId);
      document.querySelector(`[data-color="${selected}"]`).classList.add("cut");
      document.querySelectorAll(".answer").forEach(b => b.disabled = true);
      score += 5000 - time;
      scoreUpdate();
      setTimeout(() => {answer_after(selected)},1500);
    }
    else{
      clearTimeout(timerId);
      document.querySelector(`[data-color="${selected}"]`).classList.add("guard");
      document.querySelectorAll(".answer").forEach(b => b.disabled = true);
      setTimeout(() => {answer_after(selected)},1500);
    }
  }
  async function answer_after(selected) {
    if (startTime === 0) return;

    const ms = performance.now() - startTime;
    const targetClass = document.getElementById("target").className;
    startTime = 0;
    trial++;
    document.getElementById("answerButtons").classList.add("hidden");
    document.getElementById("target").className = "ready";

    if(selected == `none`){
      mistakeCount++;
      document.querySelectorAll(".answer").forEach(b => b.classList.remove("escape"));
      nextTrial();
      return;
    }
    if (selected !== targetClass) {
      mistakeCount++;
      document.querySelector(`[data-color="${selected}"]`).classList.remove("guard");
      //document.getElementById("measureMessage").textContent = "不正解としてカウントしました。";
      nextTrial();
      return;
    }

    correctCount++;
    document.querySelector(`[data-color="${selected}"]`).classList.remove("cut");
    times.push(ms);
    //document.getElementById("measureMessage").textContent = `正解！ ${Math.round(ms)} ms`;
    nextTrial();
  }

  async function finishMeasure() {
    let a = times.length ? Math.round(avg(times)) : null;
    let accuracy = correctCount;
    let speedScore = a ? 1000 / a : 0;
    let composite = Math.round(speedScore * (accuracy / 100) * 100) / 100;

    //if((mode == "baseline" && reverse == false)||(mode != "baseLine" && reverse == true))
    if (count != 2) {
      /*baseAvg = a;
      baseAccuracy = accuracy;
      baseMistakes = mistakeCount;
      baseFalseStarts = falseStartCount;*/
      if(count == 0){
        scoreContener[0] = score;
        defaultBreath[0,0] = a;
        defaultBreath[0,1] = accuracy;
        defaultBreath[0,2] = mistakeCount;
        defaultBreath[0,3] = falseStartCount;
        console.log("A");
        show("choosing");
        count++;
      }
      else if(count == 1){
        scoreContener[1] = score - scoreContener[0];
        experimentBreath[0] = a;
        experimentBreath[1] = accuracy;
        experimentBreath[2] = mistakeCount;
        experimentBreath[3] = falseStartCount;
        show("movie");
        startDefault();
        count++;
      }
      //if (!reverse) show("breathSelect");
      //else show("breathIntro_b");
    } else {
      scoreContener[2] = score - (scoreContener[1] + scoreContener[0]);
      defaultBreath[1,0] = a;
      defaultBreath[1,1] = accuracy;
      defaultBreath[1,2] = mistakeCount;
      defaultBreath[1,3] = falseStartCount;

      let ave_d = Math.trunc(((scoreContener[0] / defaultBreath[0,1]) + (scoreContener[2] / defaultBreath[1,1])) / 2);
      let ave_e = Math.trunc(scoreContener[1] / experimentBreath[1]);
      document.getElementById("allScore").textContent = score;
      if(ave_d > ave_e){
        document.getElementById("method").textContent = "通常の呼吸";
        document.getElementById("changeScore").textContent = ave_d - ave_e;
      }
      else{ 
        if(document.getElementById("breathName").textContent == "4-4-4")document.getElementById("method").textContent = "4-4-4呼吸";
        else if(document.getElementById("breathName").textContent == "4-7-8")document.getElementById("method").textContent = "4-7-8呼吸";
        else document.getElementById("method").textContent = "丹田呼吸";
        document.getElementById("changeScore").textContent = ave_e - ave_d;
      }
      document.getElementById("defaultScore").textContent = ave_d;
      document.getElementById("478Score").textContent = ave_e;

      if(document.getElementById("breathName").textContent == "4-4-4")document.getElementById("methodName").textContent = "4-4-4呼吸 : ";
      else if(document.getElementById("breathName").textContent == "4-7-8")document.getElementById("methodName").textContent = "4-7-8呼吸 : ";
      else document.getElementById("methodName").textContent = "丹田呼吸 : ";

      //document.getElementById("afterLabel").textContent = breathType || "選択した呼吸法";
      /*document.getElementById("defaultBreath").textContent = defaultBreath[0] !== null ? defaultBreath[0] + " ms" : "測定不能";
      document.getElementById("experimentBreath").textContent = experimentBreath[0] !== null ? experimentBreath[0] + " ms" : "測定不能";
    
      const d = (defaultBreath[0] !== null && experimentBreath[0] !== null) ? defaultBreath[0] - experimentBreath[0] : null;
      const pct = (d !== null && defaultBreath[0]) ? d / defaultBreath[0] * 100 : null;
      const { error } = await supabaseClient
        .from("experiment_results")
        .insert({
          participant_code: participantCode,
          age : age,
          breath_method: breathType,
          baseline_ms: defaultBreath[0],
          after_ms: experimentBreath[0],
          baseline_accuracy: defaultBreath[1],
          after_accuracy: experimentBreath[1],
          baseline_mistakes: defaultBreath[2],
          after_mistakes: experimentBreath[2],
          baseline_false_starts: defaultBreath[3],
          after_false_starts: experimentBreath[3],
          reverse_bool: reverse
        });

      if (error) {
        console.error("保存エラー:", error);
        document.getElementById("resultText").textContent =
          "実験結果を表示しましたが、データの保存に失敗しました。もう一度試してください。";
      } else {
        document.getElementById("resultText").textContent +=
          "\nデータベースへの保存が完了しました。";
      }

      document.getElementById("change").textContent =
        d !== null ? ((d >= 0 ? "⚡ " : "") + Math.abs(d) + " ms " + (d >= 0 ? "速くなりました" : "遅くなりました")) : "比較できません";

      document.getElementById("resultText").innerHTML =
        `<b>普通の呼吸法</b>：正解率 ${defaultBreath[1]}% ／ ミス ${defaultBreath[2]}回 ／ フライング ${defaultBreath[3]}回<br>` +
        `<b>${breathType}</b>：正解率 ${experimentBreath[1]}% ／ ミス ${experimentBreath[2]}回 ／ フライング ${experimentBreath[3]}回<br>` +
        `変化率：${pct !== null ? pct.toFixed(1) + "%" : "比較不能"}（プラスは速くなったことを表します）<br>` +
        `逆順：${reverse}（呼吸後の速さ×正解率。科学的な標準指標ではありません）`;*/
        
      clearInterval(breathCountdown);
      show("result");
    }
  }

  function chooseBreath(name, desc) {
    breathType = name;
    breathDesc = desc;
    document.querySelectorAll(".option").forEach(x => x.classList.remove("selected"));
    [...document.querySelectorAll(".option")]
      .find(x => x.textContent.includes(name))?.classList.add("selected");
    document.getElementById("breathDesc").textContent = desc;

    // 選択後はいったん確認画面へ進み、そこで「開始」を1回押す
    document.getElementById("breathIntroName").textContent = name;
    document.getElementById("breathIntroDesc").textContent = desc + " 1分間行ったあと、呼吸後の測定に進みます。";
    show("breathIntro");
  }
  function breathingWindow(breathType){
    if (!breathType) {
      show("choosing");
      return;
    }
    show("breathing");
    document.getElementById("breathName").textContent = breathType;
    document.getElementById("selectBreath").disabled = false;
  }
  function startBreathing() {
    document.getElementById("selectBreath").disabled = true;
    breathType = document.getElementById("breathName").textContent;

    document.getElementById("breathStart").disabled = true;

    clearInterval(timer);
    clearInterval(breathCountdown);
    timer = null;
    breathCountdown = null;

    show("breathing");
    //document.getElementById("breathName").textContent = breathType;
    let phase = 0;
    //const pattern = [{label: "吸う",sec: 4,cls: "inhale"},{label: "止める",sec: 7,cls: "inhale"},{label: "吐く",sec: 8,cls: "exhale"}];
    const pattern = breathType === "4-4-4"
      ? [{ label: "吸う", sec: 4, cls: "inhale" }, { label: "止める", sec: 4, cls: "inhale" }, { label: "吐く", sec: 4, cls: "exhale" }]
      : breathType === "4-7-8"
        ? [{ label: "吸う", sec: 4, cls: "inhale" }, { label: "止める", sec: 7, cls: "inhale" }, { label: "吐く", sec: 8, cls: "exhale8" }]
        : [{ label: "吸う", sec: 4, cls: "inhale" }, { label: "吐く", sec: 8, cls: "exhale8" }];
    const cycle = pattern.reduce((n, p) => n + p.sec, 0);
    /*
    if(breathType == "4-4-4"){document.getElementById("breathCircle").classList.add("yonyonyon");}
    else if(breathType == "4-7-8"){document.getElementById("breathCircle").classList.add("yonnanahati");}
    else {document.getElementById("breathCircle").classList.add("tanden");}*/

    function updateBreath() {
      const pos = phase % cycle;
      let acc = 0, current = pattern[0];
      for (const p of pattern) {
        if (pos < acc + p.sec) { current = p; break; }
        acc += p.sec;
      }
      document.getElementById("breathInstruction").textContent = current.label;
      document.getElementById("breathCircle").className = "breath " + current.cls;
      phase++;
    }

    clearInterval(timer); clearInterval(breathCountdown);
    updateBreath();
    timer = setInterval(updateBreath, 1000);
    let sec = 60;
    document.getElementById("breathCount").textContent = sec;
    breathCountdown = setInterval(() => {
      sec--;
      document.getElementById("breathCount").textContent = Math.max(sec, 0);
      if (sec <= 0) finishBreathing(breathType);
    }, 1000);
  }
  function startDefault() {
    clearInterval(timer_b);
    clearInterval(breathCountdown_b);
    timer_b = null;
    breathCountdown_b = null;
    clearInterval(timer_b); clearInterval(breathCountdown_b);
    let sec = 60;
    document.getElementById("movieSec").textContent = sec;
    breathCountdown_b = setInterval(() => {
      sec--;
      document.getElementById("movieSec").textContent = Math.max(sec, 0);
      if (sec <= 0) finishDefault();
    }, 1000);
  }

  /*function startBreathing_b() {

    clearInterval(timer);
    clearInterval(breathCountdown);

    timer = null;
    breathCountdown = null;

    show("breathing_b");

    let sec_b = 60;

    document.getElementById("breathCount_b").textContent = sec_b;

    breathCountdown = setInterval(() => {
      sec_b--;

      document.getElementById("breathCount_b").textContent = Math.max(sec_b, 0);

      if (sec_b <= 0) finishBreathing();

    }, 1000);
  }*/

  function finishBreathing(breathType) {
    /*if(breathType == "4-4-4")document.getElementById("breathCircle").classList.remove("yonyonyon");
    if(breathType == "4-7-8")document.getElementById("breathCircle").classList.remove("yonnanahati");
    if(breathType == "丹田呼吸法")document.getElementById("breathCircle").classList.remove("tanden");*/
    clearInterval(timer);
    clearInterval(breathCountdown);
    timer = null;
    breathCountdown = null;
    //mode="after";
    /*if (reverse == false) document.getElementById("afterBreathText").textContent =
      `${breathType}を1分間体験しました。これから、呼吸後の「色の認識 → ボタン位置の確認 → タップ」の選択反応課題を5回行います。`;*/
    //show("afterBreathIntro");
    beginTrials(); 
    startTrial();
  }
  function finishDefault() {
    clearInterval(timer_b);
    clearInterval(breathCountdown_b);
    timer_b = null;
    breathCountdown_b = null;
    skipMovie();
  }

  function skipBreathing() { finishBreathing("none") }

  function skipMovie(){
    beginTrials(); 
    startTrial()
  }

  function resetCup(){
    if(cup[0] == 1)document.getElementById("cup").classList.remove("au");
    else if(cup[0] == 2)document.getElementById("cup").classList.remove("ag");
    else if(cup[0] == 3)document.getElementById("cup").classList.remove("cu");

    if(cup[1] == 1)document.getElementById("cup_1").classList.remove("au");
    else if(cup[1] == 2)document.getElementById("cup_1").classList.remove("ag");
    else if(cup[1] == 3)document.getElementById("cup_1").classList.remove("cu");

    if(cup[2] == 1)document.getElementById("cup_2").classList.remove("au");
    else if(cup[2] == 2)document.getElementById("cup_2").classList.remove("ag");
    else if(cup[2] == 3)document.getElementById("cup_2").classList.remove("cu");
  }

  function returnHome(){show("home");}

  function startDebug() { }
