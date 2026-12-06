"use strict";
(() => {
  // src/data/dictionary.ts
  var DICTIONARY = {
    abandon: { pos: "v.", zh: "\u653E\u5F03\uFF1B\u629B\u5F03" },
    accomplish: { pos: "v.", zh: "\u5B8C\u6210\uFF1B\u5B9E\u73B0" },
    actually: { pos: "adv.", zh: "\u5B9E\u9645\u4E0A\uFF1B\u786E\u5B9E" },
    admit: { pos: "v.", zh: "\u627F\u8BA4\uFF1B\u51C6\u8BB8\u8FDB\u5165" },
    agree: { pos: "v.", zh: "\u540C\u610F\uFF1B\u4E00\u81F4" },
    air: { pos: "n.", zh: "\u7A7A\u6C14\uFF1B\u6C14\u6C1B" },
    announce: { pos: "v.", zh: "\u5BA3\u5E03\uFF1B\u5BA3\u544A" },
    appear: { pos: "v.", zh: "\u51FA\u73B0\uFF1B\u663E\u5F97" },
    argue: { pos: "v.", zh: "\u4E89\u8BBA\uFF1B\u4E3B\u5F20" },
    argument: { pos: "n.", zh: "\u8BBA\u70B9\uFF1B\u4E89\u8BBA\uFF1B\u8BBA\u8BC1" },
    arrive: { pos: "v.", zh: "\u5230\u8FBE\uFF1B\u62B5\u8FBE" },
    article: { pos: "n.", zh: "\u6587\u7AE0\uFF1B\u62A5\u9053" },
    assume: { pos: "v.", zh: "\u5047\u5B9A\uFF1B\u5047\u8BBE" },
    attention: { pos: "n.", zh: "\u6CE8\u610F\u529B\uFF1B\u5173\u6CE8" },
    away: { pos: "adv.", zh: "\u79BB\u5F00\uFF1B\u8FDC\u79BB" },
    behave: { pos: "v.", zh: "\u8868\u73B0\uFF1B\u4E3E\u6B62" },
    behaviour: { pos: "n.", zh: "\u884C\u4E3A\uFF1B\u8868\u73B0\uFF08\u82F1\u5F0F\u62FC\u5199\uFF09" },
    bend: { pos: "v.", zh: "\u5F2F\u66F2\uFF1B\u4FEF\u8EAB" },
    blow: { pos: "v.", zh: "\u5439\uFF1B\u522E" },
    borrow: { pos: "v.", zh: "\u501F\u7528\uFF1B\u501F\u9274" },
    broken: { pos: "adj.", zh: "\u7834\u788E\u7684\uFF1B\u4E0D\u5B8C\u6574\u7684" },
    build: { pos: "v.", zh: "\u5EFA\u9020\uFF1B\u5EFA\u7ACB" },
    call: { pos: "v.", zh: "\u79F0\u547C\uFF1B\u6253\u7535\u8BDD\uFF1B\u53EB" },
    carry: { pos: "v.", zh: "\u643A\u5E26\uFF1B\u5E26\u8D70" },
    change: { pos: "v./n.", zh: "\u6539\u53D8\uFF1B\u53D8\u5316" },
    choose: { pos: "v.", zh: "\u9009\u62E9" },
    chunk: { pos: "n.", zh: "\u8BED\u5757\uFF1B\u5927\u5757" },
    cloud: { pos: "n.", zh: "\u4E91" },
    coat: { pos: "n.", zh: "\u5916\u5957\uFF1B\u5927\u8863" },
    comprehension: { pos: "n.", zh: "\u7406\u89E3\uFF1B\u7406\u89E3\u529B" },
    consume: { pos: "v.", zh: "\u6D88\u8017\uFF1B\u6D88\u8D39" },
    cost: { pos: "n./v.", zh: "\u4EE3\u4EF7\uFF1B\u82B1\u8D39" },
    count: { pos: "v./n.", zh: "\u6570\uFF1B\u8BA1\u7B97\uFF1B\u91CD\u8981" },
    course: { pos: "n.", zh: "\u8FC7\u7A0B\uFF1B\u8BFE\u7A0B\uFF1Bof course \u5F53\u7136" },
    decide: { pos: "v.", zh: "\u51B3\u5B9A" },
    debt: { pos: "n.", zh: "\u503A\u52A1\uFF1B\u6B20\u8D26" },
    delay: { pos: "v./n.", zh: "\u63A8\u8FDF\uFF1B\u5EF6\u8BEF" },
    difficult: { pos: "adj.", zh: "\u56F0\u96BE\u7684" },
    different: { pos: "adj.", zh: "\u4E0D\u540C\u7684" },
    divisible: { pos: "adj.", zh: "\u53EF\u5206\u5272\u7684\uFF1B\u53EF\u5206\u7684" },
    document: { pos: "n.", zh: "\u6587\u4EF6\uFF1B\u6587\u6863" },
    drop: { pos: "v./n.", zh: "\u4E0B\u964D\uFF1B\u6389\u843D" },
    dust: { pos: "n.", zh: "\u5C18\u571F\uFF1B\u7070\u5C18" },
    economics: { pos: "n.", zh: "\u7ECF\u6D4E\u5B66" },
    elastic: { pos: "adj.", zh: "\u6709\u5F39\u6027\u7684\uFF1B\u53EF\u4F38\u7F29\u7684" },
    end: { pos: "n./v.", zh: "\u7ED3\u5C3E\uFF1B\u7ED3\u675F" },
    enthusiasm: { pos: "n.", zh: "\u70ED\u60C5\uFF1B\u70ED\u5FF1" },
    essay: { pos: "n.", zh: "\u6563\u6587\uFF1B\u8BAE\u8BBA\u6587" },
    evidence: { pos: "n.", zh: "\u8BC1\u636E\uFF1B\u4F9D\u636E" },
    expect: { pos: "v.", zh: "\u9884\u671F\uFF1B\u671F\u5F85" },
    expectation: { pos: "n.", zh: "\u9884\u671F\uFF1B\u671F\u5F85" },
    explain: { pos: "v.", zh: "\u89E3\u91CA\uFF1B\u8BF4\u660E" },
    fall: { pos: "v.", zh: "\u843D\u4E0B\uFF1B\u8DCC\u5012\uFF1Bfall apart \u5D29\u584C" },
    fast: { pos: "adj./adv.", zh: "\u5FEB\u7684\uFF1B\u8FC5\u901F\u5730" },
    feel: { pos: "v.", zh: "\u611F\u89C9\uFF1B\u89C9\u5F97" },
    finish: { pos: "v.", zh: "\u5B8C\u6210\uFF1B\u7ED3\u675F" },
    flap: { pos: "v.", zh: "\u62CD\u6253\uFF1B\u6446\u52A8" },
    fluent: { pos: "adj.", zh: "\u6D41\u5229\u7684\uFF1B\u6D41\u7545\u7684" },
    force: { pos: "n./v.", zh: "\u529B\u91CF\uFF1B\u5F3A\u8FEB" },
    foreign: { pos: "adj.", zh: "\u5916\u56FD\u7684\uFF1B\u5916\u6765\u7684" },
    forty: { pos: "num.", zh: "\u56DB\u5341" },
    four: { pos: "num.", zh: "\u56DB" },
    gentle: { pos: "adj.", zh: "\u6E29\u548C\u7684\uFF1B\u8F7B\u67D4\u7684" },
    give: { pos: "v.", zh: "\u7ED9\uFF1Bgive up \u653E\u5F03" },
    goal: { pos: "n.", zh: "\u76EE\u6807\uFF1B\u76EE\u7684" },
    grammar: { pos: "n.", zh: "\u8BED\u6CD5" },
    grow: { pos: "v.", zh: "\u751F\u957F\uFF1B\u589E\u957F" },
    habit: { pos: "n.", zh: "\u4E60\u60EF" },
    hard: { pos: "adj./adv.", zh: "\u56F0\u96BE\u7684\uFF1B\u7528\u529B\u5730" },
    headline: { pos: "n.", zh: "\u6807\u9898\uFF1B\u65B0\u95FB\u6807\u9898" },
    hold: { pos: "v.", zh: "\u63E1\u4F4F\uFF1B\u4FDD\u6301" },
    hour: { pos: "n.", zh: "\u5C0F\u65F6" },
    idea: { pos: "n.", zh: "\u60F3\u6CD5\uFF1B\u89C2\u5FF5" },
    implication: { pos: "n.", zh: "\u542B\u4E49\uFF1B\u6697\u793A\uFF1B\u5F71\u54CD" },
    important: { pos: "adj.", zh: "\u91CD\u8981\u7684" },
    instead: { pos: "adv.", zh: "\u4EE3\u66FF\uFF1B\u53CD\u800C\uFF08instead of \u800C\u4E0D\u662F\uFF09" },
    invisible: { pos: "adj.", zh: "\u770B\u4E0D\u89C1\u7684\uFF1B\u65E0\u5F62\u7684" },
    invite: { pos: "v.", zh: "\u9080\u8BF7\uFF1B\u62DB\u81F4" },
    item: { pos: "n.", zh: "\u9879\u76EE\uFF1B\u6761\u76EE" },
    jump: { pos: "v.", zh: "\u8DF3\uFF1B\u8DF3\u8DC3" },
    know: { pos: "v.", zh: "\u77E5\u9053\uFF1B\u8BA4\u8BC6" },
    language: { pos: "n.", zh: "\u8BED\u8A00" },
    large: { pos: "adj.", zh: "\u5927\u7684\uFF1B\u5927\u91CF\u7684" },
    less: { pos: "adj./adv.", zh: "\u66F4\u5C11\u7684" },
    list: { pos: "n./v.", zh: "\u6E05\u5355\uFF1B\u5217\u4E3E" },
    long: { pos: "adj.", zh: "\u957F\u7684\uFF1B\u957F\u65F6\u95F4\u7684" },
    luxury: { pos: "n.", zh: "\u5962\u4F88\uFF1B\u5962\u4F88\u54C1" },
    magazine: { pos: "n.", zh: "\u6742\u5FD7" },
    man: { pos: "n.", zh: "\u7537\u4EBA\uFF1B\u4EBA" },
    map: { pos: "n.", zh: "\u5730\u56FE" },
    margin: { pos: "n.", zh: "\u9875\u8FB9\u7A7A\u767D\uFF1B\u8FB9\u7F18\uFF1B\u5229\u6DA6" },
    matter: { pos: "v./n.", zh: "\u8981\u7D27\uFF1B\u4E8B\u60C5" },
    mean: { pos: "v.", zh: "\u610F\u5473\u7740\uFF1B\u610F\u601D\u662F" },
    measure: { pos: "v./n.", zh: "\u8861\u91CF\uFF1B\u63AA\u65BD" },
    memory: { pos: "n.", zh: "\u8BB0\u5FC6\uFF1B\u8BB0\u5FC6\u529B" },
    merely: { pos: "adv.", zh: "\u4EC5\u4EC5\uFF1B\u53EA\u4E0D\u8FC7" },
    metric: { pos: "n.", zh: "\u6307\u6807\uFF1B\u5EA6\u91CF\u6807\u51C6" },
    minute: { pos: "n.", zh: "\u5206\u949F" },
    moral: { pos: "n./adj.", zh: "\u5BD3\u610F\uFF1B\u9053\u5FB7\u7684" },
    move: { pos: "v.", zh: "\u79FB\u52A8\uFF1B\u611F\u52A8" },
    news: { pos: "n.", zh: "\u65B0\u95FB\uFF1B\u6D88\u606F" },
    none: { pos: "pron.", zh: "\u6CA1\u6709\u4E00\u4E2A\uFF1B\u6BEB\u65E0" },
    north: { pos: "n./adj.", zh: "\u5317\u65B9\uFF1B\u5317\u65B9\u7684" },
    nostalgia: { pos: "n.", zh: "\u6000\u65E7\uFF1B\u4E61\u6101" },
    note: { pos: "n./v.", zh: "\u7B14\u8BB0\uFF1B\u6CE8\u610F\u5230" },
    notice: { pos: "v./n.", zh: "\u6CE8\u610F\u5230\uFF1B\u901A\u77E5" },
    number: { pos: "n.", zh: "\u6570\u5B57\uFF1B\u6570\u91CF" },
    often: { pos: "adv.", zh: "\u7ECF\u5E38\uFF1B\u5E38\u5E38" },
    once: { pos: "adv./conj.", zh: "\u4E00\u6B21\uFF1B\u4E00\u65E6" },
    open: { pos: "v./adj.", zh: "\u6253\u5F00\uFF1B\u5F00\u653E\u7684" },
    optimistic: { pos: "adj.", zh: "\u4E50\u89C2\u7684" },
    page: { pos: "n.", zh: "\u9875\uFF1B\u9875\u9762" },
    paper: { pos: "n.", zh: "\u7EB8\uFF1B\u8BBA\u6587\uFF1B\u62A5\u7EB8" },
    paragraph: { pos: "n.", zh: "\u6BB5\u843D" },
    patience: { pos: "n.", zh: "\u8010\u5FC3" },
    persuasion: { pos: "n.", zh: "\u8BF4\u670D\uFF1B\u529D\u8BF4" },
    phrase: { pos: "n.", zh: "\u77ED\u8BED\uFF1B\u8BCD\u7EC4" },
    place: { pos: "n.", zh: "\u5730\u65B9\uFF1B\u4F4D\u7F6E" },
    point: { pos: "n.", zh: "\u89C2\u70B9\uFF1B\u8981\u70B9\uFF1B\u5206\u6570" },
    power: { pos: "n.", zh: "\u529B\u91CF\uFF1B\u6743\u529B" },
    practical: { pos: "adj.", zh: "\u5B9E\u7528\u7684\uFF1B\u5B9E\u9645\u7684" },
    practice: { pos: "n.", zh: "\u5B9E\u8DF5\uFF1B\u7EC3\u4E60" },
    pressure: { pos: "n.", zh: "\u538B\u529B" },
    problem: { pos: "n.", zh: "\u95EE\u9898\uFF1B\u96BE\u9898" },
    process: { pos: "v./n.", zh: "\u5904\u7406\uFF1B\u8FC7\u7A0B" },
    produce: { pos: "v.", zh: "\u4EA7\u751F\uFF1B\u751F\u4EA7" },
    progress: { pos: "n.", zh: "\u8FDB\u6B65\uFF1B\u8FDB\u5C55" },
    property: { pos: "n.", zh: "\u6027\u8D28\uFF1B\u8D22\u4EA7" },
    puzzle: { pos: "n.", zh: "\u8C1C\u9898\uFF1B\u96BE\u9898" },
    question: { pos: "n./v.", zh: "\u95EE\u9898\uFF1B\u8D28\u7591" },
    quick: { pos: "adj.", zh: "\u5FEB\u7684\uFF1B\u8FC5\u901F\u7684" },
    rarely: { pos: "adv.", zh: "\u5F88\u5C11\uFF1B\u7F55\u89C1\u5730" },
    reach: { pos: "v.", zh: "\u5230\u8FBE\uFF1B\u4F38\u624B\u591F\u5230" },
    read: { pos: "v.", zh: "\u9605\u8BFB\uFF1B\u8BFB" },
    remedy: { pos: "n.", zh: "\u8865\u6551\u529E\u6CD5\uFF1B\u6CBB\u7597" },
    remember: { pos: "v.", zh: "\u8BB0\u5F97\uFF1B\u8BB0\u4F4F" },
    research: { pos: "n./v.", zh: "\u7814\u7A76" },
    resource: { pos: "n.", zh: "\u8D44\u6E90" },
    rest: { pos: "v./n.", zh: "\u4F11\u606F\uFF1B\u5176\u4F59\u90E8\u5206" },
    restate: { pos: "v.", zh: "\u91CD\u8FF0\uFF1B\u6362\u4E2A\u8BF4\u6CD5\u8868\u8FBE" },
    return: { pos: "v.", zh: "\u8FD4\u56DE\uFF1B\u5F52\u8FD8" },
    reward: { pos: "v./n.", zh: "\u5956\u52B1\uFF1B\u56DE\u62A5" },
    rise: { pos: "v.", zh: "\u4E0A\u5347\uFF1B\u5347\u8D77" },
    road: { pos: "n.", zh: "\u9053\u8DEF" },
    room: { pos: "n.", zh: "\u623F\u95F4\uFF1B\u7A7A\u95F4" },
    same: { pos: "adj.", zh: "\u76F8\u540C\u7684" },
    scarce: { pos: "adj.", zh: "\u7A00\u7F3A\u7684\uFF1B\u4E0D\u8DB3\u7684" },
    screen: { pos: "n.", zh: "\u5C4F\u5E55" },
    scroll: { pos: "v.", zh: "\u6EDA\u52A8\uFF1B\u5237\uFF08\u5C4F\u5E55\uFF09" },
    sentence: { pos: "n.", zh: "\u53E5\u5B50" },
    separate: { pos: "adj./v.", zh: "\u5206\u5F00\u7684\uFF1B\u5206\u79BB" },
    shade: { pos: "n.", zh: "\u9634\u51C9\u5904\uFF1B\u8272\u5EA6" },
    sharp: { pos: "adj.", zh: "\u6025\u5267\u7684\uFF1B\u950B\u5229\u7684" },
    sharply: { pos: "adv.", zh: "\u6025\u5267\u5730\uFF1B\u9C9C\u660E\u5730" },
    shine: { pos: "v.", zh: "\u7167\u8000\uFF1B\u53D1\u5149" },
    shoulder: { pos: "n.", zh: "\u80A9\u8180" },
    skill: { pos: "n.", zh: "\u6280\u80FD\uFF1B\u6280\u5DE7" },
    skim: { pos: "v.", zh: "\u7565\u8BFB\uFF1B\u6487\u53BB" },
    slip: { pos: "v.", zh: "\u6ED1\u843D\uFF1B\u6E9C\u8D70" },
    slow: { pos: "adj./v.", zh: "\u6162\u7684\uFF1B\u653E\u6162" },
    something: { pos: "pron.", zh: "\u67D0\u7269\uFF1B\u67D0\u4E8B" },
    speed: { pos: "n.", zh: "\u901F\u5EA6" },
    stay: { pos: "v.", zh: "\u505C\u7559\uFF1B\u4FDD\u6301" },
    stop: { pos: "v.", zh: "\u505C\u6B62\uFF1B\u505C\u4E0B" },
    story: { pos: "n.", zh: "\u6545\u4E8B\uFF1B\u62A5\u9053" },
    strange: { pos: "adj.", zh: "\u5947\u602A\u7684\uFF1B\u964C\u751F\u7684" },
    strength: { pos: "n.", zh: "\u529B\u91CF\uFF1B\u957F\u5904" },
    strong: { pos: "adj.", zh: "\u5F3A\u58EE\u7684\uFF1B\u5F3A\u70C8\u7684" },
    student: { pos: "n.", zh: "\u5B66\u751F" },
    suggest: { pos: "v.", zh: "\u8868\u660E\uFF1B\u5EFA\u8BAE" },
    sun: { pos: "n.", zh: "\u592A\u9633" },
    surprise: { pos: "v./n.", zh: "\u4F7F\u60CA\u8BB6\uFF1B\u60CA\u559C" },
    switch: { pos: "v./n.", zh: "\u5207\u6362\uFF1B\u5F00\u5173" },
    tab: { pos: "n.", zh: "\u6807\u7B7E\u9875\uFF1B\u6807\u7B7E" },
    take: { pos: "v.", zh: "\u62FF\uFF1B\u82B1\u8D39\uFF08\u65F6\u95F4\uFF09" },
    test: { pos: "v./n.", zh: "\u6D4B\u8BD5\uFF1B\u68C0\u9A8C" },
    think: { pos: "v.", zh: "\u60F3\uFF1B\u8BA4\u4E3A" },
    tight: { pos: "adj./adv.", zh: "\u7D27\u7684\uFF1B\u7D27\u7D27\u5730" },
    time: { pos: "n.", zh: "\u65F6\u95F4\uFF1B\u6B21\u6570" },
    traveller: { pos: "n.", zh: "\u65C5\u884C\u8005\uFF1B\u8DEF\u4EBA\uFF08\u82F1\u5F0F\u62FC\u5199\uFF09" },
    tree: { pos: "n.", zh: "\u6811" },
    true: { pos: "adj.", zh: "\u771F\u7684\uFF1B\u6B63\u786E\u7684" },
    turn: { pos: "v./n.", zh: "\u8F6C\u52A8\uFF1B\u8F6E\u5230" },
    uncomfortable: { pos: "adj.", zh: "\u4EE4\u4EBA\u4E0D\u5B89\u7684\uFF1B\u4E0D\u8212\u670D\u7684" },
    understand: { pos: "v.", zh: "\u7406\u89E3\uFF1B\u660E\u767D" },
    unit: { pos: "n.", zh: "\u5355\u4F4D\uFF1B\u5355\u5143" },
    unproductive: { pos: "adj.", zh: "\u4F4E\u6548\u7684\uFF1B\u4E0D\u4EA7\u51FA\u7684" },
    usually: { pos: "adv.", zh: "\u901A\u5E38\uFF1B\u4E00\u822C" },
    verb: { pos: "n.", zh: "\u52A8\u8BCD" },
    visible: { pos: "adj.", zh: "\u53EF\u89C1\u7684\uFF1B\u660E\u663E\u7684" },
    vocabulary: { pos: "n.", zh: "\u8BCD\u6C47\uFF1B\u8BCD\u6C47\u91CF" },
    walk: { pos: "v.", zh: "\u8D70\uFF1B\u6B65\u884C" },
    warm: { pos: "adj.", zh: "\u6E29\u6696\u7684" },
    way: { pos: "n.", zh: "\u65B9\u5F0F\uFF1B\u9053\u8DEF" },
    weak: { pos: "adj.", zh: "\u5F31\u7684\uFF1B\u8584\u5F31\u7684" },
    weakest: { pos: "adj.", zh: "\u6700\u5F31\u7684\uFF08weak \u7684\u6700\u9AD8\u7EA7\uFF09" },
    whole: { pos: "adj.", zh: "\u6574\u4E2A\u7684\uFF1B\u5168\u90E8\u7684" },
    wind: { pos: "n.", zh: "\u98CE" },
    word: { pos: "n.", zh: "\u8BCD\uFF1B\u8BDD\u8BED" },
    work: { pos: "v./n.", zh: "\u5DE5\u4F5C\uFF1B\u8D77\u4F5C\u7528\uFF1B\u4F5C\u54C1" },
    worth: { pos: "adj.", zh: "\u503C\u5F97\u7684\uFF1B\u4EF7\u503C" },
    writer: { pos: "n.", zh: "\u4F5C\u8005\uFF1B\u4F5C\u5BB6" },
    whoever: { pos: "pron.", zh: "\u65E0\u8BBA\u8C01" }
  };

  // src/lib/text.ts
  function normalize(raw) {
    return raw.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, "");
  }
  var IRREGULAR = {
    was: "be",
    were: "be",
    been: "be",
    is: "be",
    are: "be",
    am: "be",
    being: "be",
    had: "have",
    has: "have",
    did: "do",
    does: "do",
    done: "do",
    went: "go",
    gone: "go",
    better: "good",
    best: "good",
    worse: "bad",
    worst: "bad",
    children: "child",
    men: "man",
    women: "woman",
    feet: "foot",
    teeth: "tooth",
    saw: "see",
    seen: "see",
    took: "take",
    taken: "take",
    gave: "give",
    given: "give",
    knew: "know",
    known: "know",
    thought: "think",
    told: "tell",
    said: "say",
    made: "make",
    found: "find",
    felt: "feel",
    kept: "keep",
    held: "hold",
    left: "leave",
    lost: "lose",
    met: "meet",
    paid: "pay",
    ran: "run",
    rose: "rise",
    risen: "rise",
    began: "begin",
    begun: "begin",
    brought: "bring",
    bought: "buy",
    caught: "catch",
    taught: "teach",
    understood: "understand",
    wrote: "write",
    written: "write",
    broke: "break",
    spoke: "speak",
    spoken: "speak",
    flew: "fly",
    grown: "grow",
    grew: "grow",
    blew: "blow",
    blown: "blow",
    shone: "shine",
    sat: "sit",
    stood: "stand",
    meant: "mean",
    built: "build",
    spent: "spend",
    sent: "send",
    won: "win"
  };
  function lemmaOf(raw) {
    const w = normalize(raw);
    if (!w) return w;
    if (IRREGULAR[w]) return IRREGULAR[w];
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 4 && /(ses|xes|zes|ches|shes)$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    if (w.length > 5 && w.endsWith("ing")) {
      const base = w.slice(0, -3);
      if (base.length > 2 && base[base.length - 1] === base[base.length - 2]) return base.slice(0, -1);
      return base;
    }
    if (w.length > 4 && w.endsWith("ied")) return `${w.slice(0, -3)}y`;
    if (w.length > 4 && w.endsWith("ed")) {
      const base = w.slice(0, -2);
      if (base.length > 2 && base[base.length - 1] === base[base.length - 2]) return base.slice(0, -1);
      return base;
    }
    if (w.length > 5 && w.endsWith("ly")) {
      const base = w.slice(0, -2);
      if (base.endsWith("i")) return `${base.slice(0, -1)}y`;
      return base;
    }
    return w;
  }
  function lookup(raw) {
    const norm = normalize(raw);
    const lemma = lemmaOf(norm);
    const tries = /* @__PURE__ */ new Set([norm, lemma, `${lemma}e`, `${lemma}le`, lemma.replace(/e$/, "")]);
    for (const candidate of tries) {
      const entry = DICTIONARY[candidate];
      if (entry) return { lemma, entry };
    }
    return { lemma, entry: null };
  }
  function sentenceAt(text, index) {
    const before = text.lastIndexOf(".", index);
    const after = text.indexOf(".", index);
    const start = before === -1 ? 0 : before + 1;
    const end = after === -1 ? text.length : after + 1;
    return text.slice(start, end).trim();
  }

  // src/extension/content.ts
  var HOST_ID = "readmate-assistant-host";
  var ANNOTATION_KEY = "rm_annotations";
  var WORD_KEY = "rm_words";
  var AI_KEY = "rm_ai";
  var DEFAULT_AI = {
    baseUrl: "https://api.deepseek.com",
    model: "deepseek-chat",
    apiKey: ""
  };
  var COLOR_MAP = {
    red: { bg: "#f9d3cd", label: "\u7EA2" },
    yellow: { bg: "#f7e3b0", label: "\u9EC4" },
    green: { bg: "#cfe8d8", label: "\u7EFF" },
    blue: { bg: "#d4e2f7", label: "\u84DD" }
  };
  var shadowRoot = null;
  var hostEl = null;
  var panelEl = null;
  var fabEl = null;
  var popupEl = null;
  var annotations = [];
  var words = [];
  var aiConfig = { ...DEFAULT_AI };
  var pendingSelection = null;
  var fabDragged = false;
  var highlightEls = /* @__PURE__ */ new Map();
  function uid() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== void 0) node.textContent = text;
    return node;
  }
  var toastTimer = 0;
  function toast(message) {
    if (!shadowRoot) return;
    const node = el("div");
    node.textContent = message;
    node.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#1e232a;color:#fff;padding:8px 14px;border-radius:10px;font:12.5px/1.5 -apple-system,"PingFang SC",sans-serif;z-index:2147483003;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);pointer-events:none;';
    shadowRoot.append(node);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => node.remove(), 2200);
  }
  function extensionAlive() {
    try {
      return typeof chrome !== "undefined" && Boolean(chrome.runtime && chrome.runtime.id);
    } catch {
      return false;
    }
  }
  function storageGet(key, fallback) {
    return new Promise((resolve) => {
      try {
        chrome.storage.local.get([key], (items) => {
          const value = items ? items[key] : void 0;
          resolve(value ?? fallback);
        });
      } catch {
        resolve(fallback);
      }
    });
  }
  function storageSet(key, value) {
    return new Promise((resolve) => {
      try {
        chrome.storage.local.set({ [key]: value }, () => resolve());
      } catch {
        resolve();
      }
    });
  }
  var CSS_TEXT = `
:host { all: initial; }
* { box-sizing: border-box; }
.fab {
  position: fixed; right: 18px; top: 38%; width: 46px; height: 46px;
  border-radius: 50%; background: #0f6b5c; color: #fff; font: 700 20px/46px Georgia, serif;
  text-align: center; cursor: grab; box-shadow: 0 8px 24px -8px rgba(0,0,0,.45);
  user-select: none; z-index: 2147483000; border: 2px solid rgba(255,255,255,.55);
}
.fab:active { cursor: grabbing; }
.panel {
  position: fixed; right: 18px; top: 22%; width: 344px; max-height: 66vh;
  display: flex; flex-direction: column; background: #fffdf8; color: #1e232a;
  border: 1px solid #e4ddcf; border-radius: 16px; overflow: hidden;
  box-shadow: 0 24px 60px -20px rgba(0,0,0,.5);
  font: 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  z-index: 2147483001;
}
.panel[hidden] { display: none; }
.panel header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px; background: #0f6b5c; color: #fff;
  cursor: move; touch-action: none; user-select: none;
}
.panel header .brand { font-weight: 700; font-size: 14px; letter-spacing: .01em; }
.panel header .brand em { font-style: normal; font-weight: 400; font-size: 11px; opacity: .8; margin-left: 6px; }
.panel header button {
  background: rgba(255,255,255,.16); color: #fff; border: 0; border-radius: 7px;
  width: 24px; height: 24px; cursor: pointer; margin-left: 6px; font-size: 13px;
}
.panel nav { display: flex; gap: 2px; padding: 8px 8px 0; background: #f6f3ec; border-bottom: 1px solid #e4ddcf; }
.panel nav button {
  flex: 1; border: 0; background: none; padding: 7px 4px; border-radius: 8px 8px 0 0;
  cursor: pointer; color: #6f7681; font-size: 12.5px;
}
.panel nav button.active { background: #fffdf8; color: #0f6b5c; font-weight: 700; }
.panel .body { flex: 1; overflow: auto; padding: 10px 12px 14px; }
.panel ul.list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.panel li {
  position: relative; padding: 9px 10px; border: 1px solid #e4ddcf; border-radius: 10px;
  background: #fffef9;
}
.panel li .w { font: 700 15px/1.3 Georgia, serif; }
.panel li .d { margin-top: 2px; color: #333; }
.panel li .m { margin-top: 4px; color: #8b909a; font: italic 11.5px/1.45 Georgia, serif;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.panel li .del {
  position: absolute; right: 6px; top: 6px; border: 0; background: none; color: #b42318;
  cursor: pointer; font-size: 11px; opacity: .7;
}
.panel li.mark { cursor: pointer; }
.panel li.mark .dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 6px; }
.panel .empty { color: #8b909a; text-align: center; padding: 26px 8px; font-size: 12px; }
.panel .hint { color: #8b909a; font-size: 11.5px; line-height: 1.6; margin: 8px 0 14px; }
.panel label { display: block; margin-bottom: 10px; color: #6f7681; font-size: 11.5px; }
.panel label input {
  display: block; width: 100%; margin-top: 4px; padding: 7px 9px; border: 1px solid #e4ddcf;
  border-radius: 8px; font-size: 12.5px; background: #fffef9; color: #1e232a;
}
.panel button.primary {
  width: 100%; padding: 8px; border: 0; border-radius: 9px; background: #0f6b5c; color: #fff;
  font-weight: 700; cursor: pointer;
}
.panel .row { margin-top: 10px; }
.panel .row button {
  width: 100%; padding: 7px; border: 1px solid #e4ddcf; border-radius: 9px; background: #fffef9;
  cursor: pointer; color: #1e232a; font-size: 12.5px;
}
.popup {
  position: fixed; width: 300px; padding: 12px 14px; background: #fffdf8; color: #1e232a;
  border: 1px solid #e4ddcf; border-radius: 14px; box-shadow: 0 18px 48px -18px rgba(0,0,0,.45);
  font: 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  z-index: 2147483002;
}
.popup .head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
.popup .word { font: 700 19px/1.2 Georgia, serif; }
.popup .lemma { color: #8b909a; font-size: 11px; margin-top: 2px; }
.popup .close { border: 0; background: none; cursor: pointer; color: #8b909a; font-size: 15px; }
.popup .def { margin: 8px 0 0; }
.popup .def.muted { color: #8b909a; font-size: 12px; }
.popup .ctx { margin: 8px 0 0; padding: 6px 8px; border-left: 3px solid #e4ddcf; background: #faf7f0;
  color: #6b7280; font: 12px/1.5 Georgia, serif; border-radius: 0 8px 8px 0;
  max-height: 76px; overflow: auto; }
.popup .tr { margin: 8px 0 0; color: #0f6b5c; font-size: 12.5px; white-space: pre-wrap; }
.popup .actions { display: flex; align-items: center; gap: 6px; margin-top: 10px; flex-wrap: wrap; }
.popup .actions button {
  padding: 5px 10px; border: 1px solid #e4ddcf; border-radius: 8px; background: #fffef9;
  cursor: pointer; font-size: 12px; color: #1e232a;
}
.popup .actions button.primary { background: #0f6b5c; border-color: #0f6b5c; color: #fff; font-weight: 700; }
.popup .actions button:disabled { opacity: .5; cursor: default; }
.popup .swatches { display: inline-flex; gap: 4px; align-items: center; margin-left: 2px; }
.popup .swatch { width: 16px; height: 16px; border-radius: 50%; border: 1px solid rgba(0,0,0,.15); cursor: pointer; }
.rm-hl { border-radius: 3px; padding: 0 1px; cursor: pointer; }
.rm-flash { outline: 2px solid #0f6b5c; outline-offset: 2px; transition: outline .2s ease; }
`;
  function mountStyle(root) {
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS_TEXT);
      root.adoptedStyleSheets = [sheet];
    } catch {
      const style = document.createElement("style");
      style.textContent = CSS_TEXT;
      root.appendChild(style);
    }
  }
  function wrapRange(range, color, id) {
    try {
      const span = document.createElement("span");
      span.className = "rm-hl";
      span.dataset.rmId = id;
      span.style.background = COLOR_MAP[color].bg;
      range.surroundContents(span);
      return span;
    } catch {
      return null;
    }
  }
  function findTextNode(text) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest(`#${HOST_ID}`)) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEXTAREA") {
          return NodeFilter.FILTER_REJECT;
        }
        const value = node.nodeValue;
        if (!value || value.indexOf(text) === -1) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const found = walker.nextNode();
    if (!found || !found.nodeValue) return null;
    return { node: found, index: found.nodeValue.indexOf(text) };
  }
  function restoreHighlights() {
    const currentUrl = location.href;
    for (const annotation of annotations) {
      if (annotation.url !== currentUrl) continue;
      const found = findTextNode(annotation.text);
      if (!found) continue;
      const range = document.createRange();
      range.setStart(found.node, found.index);
      range.setEnd(found.node, found.index + annotation.text.length);
      const span = wrapRange(range, annotation.color, annotation.id);
      if (span) {
        highlightEls.set(annotation.id, span);
        span.addEventListener("click", (event) => {
          event.stopPropagation();
          removeAnnotation(annotation.id);
        });
        span.title = "\u70B9\u51FB\u5220\u9664\u8FD9\u6761\u6807\u6CE8";
      }
    }
  }
  function buildUI() {
    hostEl = document.createElement("div");
    hostEl.id = HOST_ID;
    hostEl.style.all = "initial";
    (document.body ?? document.documentElement).appendChild(hostEl);
    shadowRoot = hostEl.attachShadow({ mode: "open" });
    mountStyle(shadowRoot);
    fabEl = el("div", "fab", "R");
    fabEl.title = "ReadMate \u60AC\u6D6E\u7CBE\u8BFB\uFF08\u53EF\u62D6\u52A8\uFF09";
    panelEl = el("div", "panel");
    panelEl.hidden = true;
    panelEl.innerHTML = `
    <header>
      <span class="brand">ReadMate<em>\u60AC\u6D6E\u7CBE\u8BFB</em></span>
      <span>
        <button data-act="reload" title="\u91CD\u65B0\u8BFB\u53D6\u751F\u8BCD\u4E0E\u6807\u6CE8">\u21BB</button>
        <button data-act="workbench" title="\u6253\u5F00\u5DE5\u4F5C\u53F0\uFF08\u4E0E\u60AC\u6D6E\u52A9\u624B\u5171\u4EAB\u751F\u8BCD\uFF09">\u25A4</button>
        <button data-act="settings" title="\u8BBE\u7F6E">\u2699</button>
        <button data-act="close" title="\u6536\u8D77">\xD7</button>
      </span>
    </header>
    <nav>
      <button data-tab="words" class="active">\u751F\u8BCD <b data-count="words">0</b></button>
      <button data-tab="marks">\u6807\u6CE8 <b data-count="marks">0</b></button>
      <button data-tab="settings">\u8BBE\u7F6E</button>
    </nav>
    <div class="body">
      <div data-pane="words">
        <ul class="list" data-list="words"></ul>
        <p class="empty" data-empty="words">\u8FD8\u6CA1\u6709\u751F\u8BCD\u3002\u5728\u7F51\u9875\u4E0A\u5212\u9009\u5355\u8BCD\u8BD5\u8BD5\u3002</p>
      </div>
      <div data-pane="marks" hidden>
        <ul class="list" data-list="marks"></ul>
        <p class="empty" data-empty="marks">\u8FD8\u6CA1\u6709\u6807\u6CE8\u3002\u5212\u9009\u53E5\u5B50\u540E\u70B9\u300C\u9AD8\u4EAE\u300D\u3002</p>
      </div>
      <div data-pane="settings" hidden>
        <label>API Base URL<input data-field="baseUrl" placeholder="https://api.deepseek.com" /></label>
        <label>\u6A21\u578B<input data-field="model" placeholder="deepseek-chat" /></label>
        <label>API Key<input data-field="apiKey" type="password" placeholder="sk-..." /></label>
        <button class="primary" data-act="save-ai">\u4FDD\u5B58</button>
        <p class="hint">Key \u4EC5\u4FDD\u5B58\u5728\u6269\u5C55\u672C\u5730\u5B58\u50A8\u4E2D\uFF0C\u7528\u4E8E\u300C\u7FFB\u8BD1\u300D\u4E0E\u300CAI \u91CA\u4E49\u300D\u3002\u7559\u7A7A\u5219\u53EA\u7528\u5185\u7F6E\u8BCD\u5E93\u3002</p>
        <div class="row"><button data-act="export">\u5BFC\u51FA\u5168\u90E8\u6570\u636E\uFF08JSON\uFF09</button></div>
      </div>
    </div>
  `;
    shadowRoot.append(fabEl, panelEl);
    fabEl.addEventListener("click", () => {
      if (fabDragged) {
        fabDragged = false;
        return;
      }
      togglePanel();
    });
    bindDrag();
    bindPanel();
    renderLists();
    fillSettings();
  }
  function bindDrag() {
    if (!fabEl) return;
    let startY = 0;
    let startTop = 0;
    let moved = false;
    fabEl.addEventListener("pointerdown", (event) => {
      if (!fabEl) return;
      startY = event.clientY;
      startTop = fabEl.getBoundingClientRect().top;
      moved = false;
      fabDragged = false;
      fabEl.setPointerCapture(event.pointerId);
    });
    fabEl.addEventListener("pointermove", (event) => {
      if (!fabEl || !fabEl.hasPointerCapture(event.pointerId)) return;
      const delta = event.clientY - startY;
      if (Math.abs(delta) > 3) {
        moved = true;
        fabDragged = true;
      }
      const top = Math.min(Math.max(startTop + delta, 60), window.innerHeight - 120);
      fabEl.style.top = `${top}px`;
    });
    fabEl.addEventListener("pointerup", (event) => {
      if (!fabEl) return;
      if (fabEl.hasPointerCapture(event.pointerId)) fabEl.releasePointerCapture(event.pointerId);
      if (moved) event.stopPropagation();
    });
  }
  function bindPanel() {
    if (!panelEl || !shadowRoot) return;
    panelEl.addEventListener("click", async (event) => {
      const target = event.target;
      const act = target.dataset.act;
      if (act === "close") togglePanel(false);
      if (act === "reload") await reloadData();
      if (act === "workbench") openWorkbench();
      if (act === "settings") showTab("settings");
      if (act === "save-ai") await saveAi();
      if (act === "export") exportData();
    });
    panelEl.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => showTab(button.dataset.tab ?? "words"));
    });
    const header = panelEl.querySelector("header");
    if (header) bindPanelDrag(header);
  }
  function bindPanelDrag(header) {
    header.addEventListener("pointerdown", (event) => {
      if (!panelEl) return;
      if (event.target.closest("button")) return;
      const rect = panelEl.getBoundingClientRect();
      panelEl.style.left = `${rect.left}px`;
      panelEl.style.top = `${rect.top}px`;
      panelEl.style.right = "auto";
      const startX = event.clientX;
      const startY = event.clientY;
      header.setPointerCapture(event.pointerId);
      header.style.cursor = "grabbing";
      const move = (moveEvent) => {
        if (!panelEl) return;
        const width = panelEl.offsetWidth;
        const left = Math.min(Math.max(rect.left + moveEvent.clientX - startX, 8), window.innerWidth - width - 8);
        const top = Math.min(Math.max(rect.top + moveEvent.clientY - startY, 8), window.innerHeight - 80);
        panelEl.style.left = `${left}px`;
        panelEl.style.top = `${top}px`;
      };
      const up = () => {
        header.style.cursor = "";
        header.removeEventListener("pointermove", move);
        header.removeEventListener("pointerup", up);
        header.removeEventListener("pointercancel", up);
      };
      header.addEventListener("pointermove", move);
      header.addEventListener("pointerup", up);
      header.addEventListener("pointercancel", up);
    });
  }
  function openWorkbench() {
    if (!extensionAlive()) {
      toast("\u6269\u5C55\u521A\u66F4\u65B0\u8FC7\uFF1A\u8BF7\u6309 F5 \u5237\u65B0\u672C\u9875\u540E\u91CD\u8BD5");
      return;
    }
    try {
      chrome.runtime.sendMessage({ type: "rm:open-workbench" });
    } catch {
      toast("\u65E0\u6CD5\u6253\u5F00\u5DE5\u4F5C\u53F0\uFF0C\u8BF7\u5237\u65B0\u672C\u9875\uFF08F5\uFF09\u540E\u91CD\u8BD5");
    }
  }
  async function reloadData() {
    words = await storageGet(WORD_KEY, []);
    annotations = await storageGet(ANNOTATION_KEY, []);
    renderLists();
    toast(`\u5DF2\u5237\u65B0\uFF1A${words.length} \u4E2A\u751F\u8BCD`);
  }
  function togglePanel(force) {
    if (!panelEl) return;
    const next = force ?? panelEl.hidden;
    panelEl.hidden = !next;
    if (next) renderLists();
  }
  function showTab(name) {
    if (!panelEl) return;
    panelEl.querySelectorAll("[data-tab]").forEach((button) => {
      button.classList.toggle("active", button.dataset.tab === name);
    });
    panelEl.querySelectorAll("[data-pane]").forEach((pane) => {
      pane.hidden = pane.dataset.pane !== name;
    });
  }
  function renderLists() {
    if (!shadowRoot) return;
    const wordList = shadowRoot.querySelector('[data-list="words"]');
    const markList = shadowRoot.querySelector('[data-list="marks"]');
    if (!wordList || !markList) return;
    wordList.textContent = "";
    for (const card of [...words].sort((a, b) => b.createdAt - a.createdAt)) {
      const item = document.createElement("li");
      item.append(el("div", "w", card.word), el("div", "d", card.definition));
      if (card.context) item.append(el("div", "m", card.context));
      const del = el("button", "del", "\u5220\u9664");
      del.addEventListener("click", async (event) => {
        event.stopPropagation();
        words = words.filter((entry) => entry.id !== card.id);
        await storageSet(WORD_KEY, words);
        renderLists();
      });
      item.append(del);
      wordList.append(item);
    }
    const pageAnnotations = annotations.filter((annotation) => annotation.url === location.href);
    markList.textContent = "";
    for (const annotation of [...pageAnnotations].sort((a, b) => b.createdAt - a.createdAt)) {
      const item = document.createElement("li");
      item.className = "mark";
      const dot = el("span", "dot");
      dot.style.background = COLOR_MAP[annotation.color].bg;
      const line = el("div");
      line.append(dot, document.createTextNode(annotation.text.slice(0, 60)));
      item.append(line);
      item.addEventListener("click", () => {
        const target = highlightEls.get(annotation.id);
        if (target) {
          target.scrollIntoView({ block: "center", behavior: "smooth" });
          target.classList.add("rm-flash");
          window.setTimeout(() => target.classList.remove("rm-flash"), 1200);
        }
      });
      const del = el("button", "del", "\u5220\u9664");
      del.addEventListener("click", async (event) => {
        event.stopPropagation();
        await removeAnnotation(annotation.id);
      });
      item.append(del);
      markList.append(item);
    }
    const counts = { words: words.length, marks: pageAnnotations.length };
    for (const [key, value] of Object.entries(counts)) {
      const badge = shadowRoot.querySelector(`[data-count="${key}"]`);
      if (badge) badge.textContent = String(value);
    }
    const emptyWords = shadowRoot.querySelector('[data-empty="words"]');
    if (emptyWords) emptyWords.hidden = words.length > 0;
    const emptyMarks = shadowRoot.querySelector('[data-empty="marks"]');
    if (emptyMarks) emptyMarks.hidden = pageAnnotations.length > 0;
  }
  function fillSettings() {
    if (!shadowRoot) return;
    const set = (field, value) => {
      const input = shadowRoot?.querySelector(`[data-field="${field}"]`);
      if (input) input.value = value;
    };
    set("baseUrl", aiConfig.baseUrl);
    set("model", aiConfig.model);
    set("apiKey", aiConfig.apiKey);
  }
  async function saveAi() {
    if (!shadowRoot) return;
    const read = (field) => shadowRoot?.querySelector(`[data-field="${field}"]`)?.value.trim() ?? "";
    aiConfig = {
      baseUrl: read("baseUrl") || DEFAULT_AI.baseUrl,
      model: read("model") || DEFAULT_AI.model,
      apiKey: read("apiKey")
    };
    await storageSet(AI_KEY, aiConfig);
    const button = shadowRoot.querySelector('[data-act="save-ai"]');
    if (button) {
      button.textContent = "\u5DF2\u4FDD\u5B58";
      window.setTimeout(() => {
        button.textContent = "\u4FDD\u5B58";
      }, 1200);
    }
  }
  function exportData() {
    const payload = JSON.stringify({ exportedAt: (/* @__PURE__ */ new Date()).toISOString(), url: location.href, words, annotations }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "readmate-extension-export.json";
    link.click();
    URL.revokeObjectURL(url);
  }
  function onDocumentMouseDown(event) {
    const path = event.composedPath();
    if (hostEl && path.includes(hostEl)) return;
    hidePopup();
  }
  function onMouseUp(event) {
    const path = event.composedPath();
    if (hostEl && path.includes(hostEl)) return;
    window.setTimeout(() => inspectSelection(), 10);
  }
  function inspectSelection() {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount === 0) return;
    const text = selection.toString().trim().replace(/\s+/g, " ");
    if (!text || text.length > 300) return;
    const range = selection.getRangeAt(0).cloneRange();
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    pendingSelection = { text, range, rect };
    showPopup(text, rect, range);
  }
  function hidePopup() {
    if (popupEl) {
      popupEl.remove();
      popupEl = null;
    }
    pendingSelection = null;
  }
  function contextOf(range) {
    const node = range.startContainer;
    const element = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    const paragraph = element?.closest("p, li, blockquote, article, section, div") ?? element;
    const text = paragraph?.textContent ?? "";
    const offset = Math.min(range.startOffset, text.length);
    return sentenceAt(text, offset).slice(0, 240);
  }
  function showPopup(text, rect, range) {
    if (!shadowRoot) return;
    hidePopup();
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    const surface = normalize(text.split(/\s+/)[0] ?? "");
    const { lemma, entry } = lookup(surface);
    const isWord = wordCount === 1 && surface.length > 0;
    const context = contextOf(range);
    const existing = isWord ? words.find((card) => card.word === lemma) : void 0;
    const popup = el("div", "popup");
    const width = 300;
    const left = Math.min(Math.max(rect.left + rect.width / 2 - width / 2, 10), Math.max(window.innerWidth - width - 10, 10));
    const top = Math.min(rect.bottom + 10, Math.max(window.innerHeight - 240, 10));
    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
    const head = el("div", "head");
    const headText = el("div");
    headText.append(el("div", "word", isWord ? surface : text.slice(0, 40)));
    if (isWord && lemma && lemma !== surface.toLowerCase()) headText.append(el("div", "lemma", `\u539F\u5F62 ${lemma}`));
    const close = el("button", "close", "\xD7");
    close.addEventListener("click", () => hidePopup());
    head.append(headText, close);
    popup.append(head);
    let aiDefinition = "";
    if (isWord) {
      if (entry) {
        popup.append(el("p", "def", `${entry.pos} ${entry.zh}`));
      } else {
        const defLine = el("p", "def muted", "\u5185\u7F6E\u8BCD\u5E93\u672A\u6536\u5F55");
        const aiButton = el("button", "", "AI \u91CA\u4E49");
        aiButton.style.cssText = "margin-left:6px;padding:2px 8px;border:1px solid #e4ddcf;border-radius:7px;background:#fffef9;cursor:pointer;font-size:11.5px;color:#0f6b5c;";
        aiButton.addEventListener("click", async () => {
          aiButton.disabled = true;
          aiButton.textContent = "\u53D6\u91CA\u4E49\u2026";
          try {
            aiDefinition = await explainWord(surface, context);
            defLine.textContent = aiDefinition;
            defLine.className = "def";
          } catch (error) {
            defLine.textContent = error instanceof Error ? error.message : "AI \u91CA\u4E49\u5931\u8D25";
          }
        });
        defLine.append(aiButton);
        popup.append(defLine);
      }
    }
    if (context && context.length > text.length + 4) popup.append(el("p", "ctx", `\u201C${context}\u201D`));
    const actions = el("div", "actions");
    if (isWord) {
      const add = el("button", "primary", existing ? "\u5DF2\u5728\u751F\u8BCD\u672C" : "\uFF0B \u751F\u8BCD\u672C");
      add.disabled = Boolean(existing);
      add.addEventListener("click", async () => {
        if (existing) return;
        let definition = entry ? `${entry.pos} ${entry.zh}` : aiDefinition;
        if (!definition) {
          add.disabled = true;
          add.textContent = "\u53D6\u91CA\u4E49\u2026";
          if (aiConfig.apiKey) {
            try {
              definition = await explainWord(surface, context);
            } catch {
              definition = "";
            }
          }
          if (!definition) {
            const manual = window.prompt(`\u672C\u5730\u8BCD\u5E93\u672A\u6536\u5F55\u300C${surface}\u300D\u3002
\u8BF7\u8F93\u5165\u91CA\u4E49\uFF08\u7559\u7A7A\u5219\u6807\u8BB0\u4E3A\u5F85\u8865\u5145\uFF09\uFF1A`, "");
            definition = (manual ?? "").trim();
          }
          add.disabled = false;
        }
        const card = {
          id: uid(),
          word: lemma,
          surface,
          definition: definition || "\uFF08\u5F85\u8865\u5145\u91CA\u4E49\uFF09",
          context,
          url: location.href,
          createdAt: Date.now()
        };
        words = [card, ...words];
        await storageSet(WORD_KEY, words);
        add.textContent = definition ? "\u5DF2\u52A0\u5165" : "\u5DF2\u52A0\u5165\uFF08\u5F85\u8865\u5145\uFF09";
        add.disabled = true;
        renderLists();
        toast(definition ? "\u5DF2\u52A0\u5165\u751F\u8BCD\u672C" : "\u5DF2\u52A0\u5165\uFF0C\u91CA\u4E49\u53EF\u5728\u5DE5\u4F5C\u53F0\u91CC\u8865");
      });
      actions.append(add);
    }
    const swatches = el("span", "swatches");
    swatches.append(el("span", "", "\u9AD8\u4EAE"));
    Object.keys(COLOR_MAP).forEach((color) => {
      const swatch = el("button", "swatch");
      swatch.style.background = COLOR_MAP[color].bg;
      swatch.title = `\u6807\u8BB0\u4E3A${COLOR_MAP[color].label}\u8272`;
      swatch.addEventListener("click", () => {
        void applyAnnotation(text, range, color);
        hidePopup();
      });
      swatches.append(swatch);
    });
    actions.append(swatches);
    const translateButton = el("button", "", "\u7FFB\u8BD1");
    const result = el("p", "tr");
    translateButton.addEventListener("click", async () => {
      translateButton.disabled = true;
      translateButton.textContent = "\u7FFB\u8BD1\u4E2D\u2026";
      try {
        const translated = await translateText(text);
        result.textContent = translated;
      } catch (error) {
        result.textContent = error instanceof Error ? error.message : "\u7FFB\u8BD1\u5931\u8D25";
      }
      translateButton.disabled = false;
      translateButton.textContent = "\u7FFB\u8BD1";
    });
    actions.append(translateButton);
    if (!isWord) {
      const speakButton = el("button", "", "\u6717\u8BFB");
      speakButton.addEventListener("click", () => speakText(text));
      actions.append(speakButton);
      const analyzeButton = el("button", "", "\u957F\u96BE\u53E5\u89E3\u6790");
      analyzeButton.addEventListener("click", async () => {
        analyzeButton.disabled = true;
        analyzeButton.textContent = "\u89E3\u6790\u4E2D\u2026";
        try {
          result.textContent = await analyzeSentence(text);
        } catch (error) {
          result.textContent = error instanceof Error ? error.message : "\u89E3\u6790\u5931\u8D25";
        }
        analyzeButton.disabled = false;
        analyzeButton.textContent = "\u957F\u96BE\u53E5\u89E3\u6790";
      });
      actions.append(analyzeButton);
    }
    popup.append(actions, result);
    shadowRoot.append(popup);
    popupEl = popup;
  }
  async function applyAnnotation(text, range, color) {
    const id = uid();
    const span = wrapRange(range, color, id);
    if (span) {
      span.dataset.rmId = id;
      span.addEventListener("click", (event) => {
        event.stopPropagation();
        void removeAnnotation(id);
      });
      span.title = "\u70B9\u51FB\u5220\u9664\u8FD9\u6761\u6807\u6CE8";
      highlightEls.set(id, span);
    } else {
      toast("\u8FD9\u6BB5\u9009\u62E9\u8DE8\u4E86\u591A\u4E2A\u5143\u7D20\uFF0C\u5DF2\u8BB0\u5F55\u4F46\u6682\u65F6\u753B\u4E0D\u51FA\u9AD8\u4EAE");
    }
    annotations = [{ id, url: location.href, text, color, createdAt: Date.now() }, ...annotations];
    await storageSet(ANNOTATION_KEY, annotations);
    renderLists();
    if (span) toast("\u5DF2\u6807\u6CE8\uFF0C\u70B9\u51FB\u9AD8\u4EAE\u53EF\u5220\u9664");
  }
  async function removeAnnotation(id) {
    annotations = annotations.filter((annotation) => annotation.id !== id);
    await storageSet(ANNOTATION_KEY, annotations);
    const span = highlightEls.get(id);
    if (span && span.parentNode) {
      const parent = span.parentNode;
      while (span.firstChild) parent.insertBefore(span.firstChild, span);
      parent.removeChild(span);
      parent.normalize?.();
    }
    highlightEls.delete(id);
    renderLists();
  }
  async function callAi(messages) {
    if (!aiConfig.apiKey) throw new Error("\u672A\u914D\u7F6E API Key\uFF1A\u70B9\u53F3\u4E0A\u89D2 \u2699 \u586B\u5199\u540E\u91CD\u8BD5");
    if (!extensionAlive()) {
      throw new Error("\u6269\u5C55\u521A\u66F4\u65B0\u8FC7\uFF0C\u672C\u9875\u811A\u672C\u5DF2\u65AD\u5F00\uFF1A\u8BF7\u6309 F5 \u5237\u65B0\u672C\u9875\u540E\u91CD\u8BD5");
    }
    return new Promise((resolve, reject) => {
      try {
        chrome.runtime.sendMessage({ type: "rm:ai", config: aiConfig, messages }, (response) => {
          if (chrome.runtime.lastError) {
            reject(new Error("\u65E0\u6CD5\u8FDE\u63A5\u6269\u5C55\u540E\u53F0\uFF1A\u6269\u5C55\u53EF\u80FD\u521A\u66F4\u65B0\uFF0C\u8BF7\u6309 F5 \u5237\u65B0\u672C\u9875\u540E\u91CD\u8BD5"));
            return;
          }
          const payload = response;
          if (!payload || !payload.ok) {
            reject(new Error(payload?.error ?? "AI \u8BF7\u6C42\u5931\u8D25"));
            return;
          }
          resolve(payload.text ?? "");
        });
      } catch {
        reject(new Error("\u65E0\u6CD5\u8FDE\u63A5\u6269\u5C55\u540E\u53F0\uFF1A\u6269\u5C55\u53EF\u80FD\u521A\u66F4\u65B0\uFF0C\u8BF7\u6309 F5 \u5237\u65B0\u672C\u9875\u540E\u91CD\u8BD5"));
      }
    });
  }
  async function translateText(text) {
    const result = await callAi([
      { role: "system", content: "\u4F60\u662F\u82F1\u8BD1\u4E2D\u7FFB\u8BD1\u3002\u53EA\u8F93\u51FA\u8BD1\u6587\uFF0C\u4E0D\u8981\u89E3\u91CA\u3001\u4E0D\u8981\u52A0\u5F15\u53F7\u3002" },
      { role: "user", content: text }
    ]);
    return result || "\uFF08\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\uFF09";
  }
  async function explainWord(word, sentence) {
    const result = await callAi([
      { role: "system", content: "\u4F60\u662F\u82F1\u6C49\u8BCD\u5178\u3002\u53EA\u8F93\u51FA\u8BE5\u8BCD\u5728\u7ED9\u5B9A\u53E5\u5B50\u4E2D\u7684\u4E2D\u6587\u91CA\u4E49\uFF0C\u4E0D\u8D85\u8FC7 30 \u5B57\uFF0C\u4E0D\u8981\u4F8B\u53E5\u3001\u4E0D\u8981\u89E3\u91CA\u3002" },
      { role: "user", content: `\u5355\u8BCD\uFF1A${word}
\u53E5\u5B50\uFF1A${sentence || "\uFF08\u65E0\u4E0A\u4E0B\u6587\uFF09"}` }
    ]);
    const trimmed = result.replace(/^["“]|["”]$/g, "").trim();
    if (!trimmed) throw new Error("AI \u6CA1\u6709\u8FD4\u56DE\u91CA\u4E49");
    return trimmed;
  }
  async function analyzeSentence(sentence) {
    return callAi([
      {
        role: "system",
        content: "\u4F60\u662F\u82F1\u8BED\u957F\u96BE\u53E5\u8BB2\u89E3\u8001\u5E08\uFF0C\u9762\u5411\u4E2D\u56FD\u5927\u5B66\u751F\u3002\u4E25\u683C\u6309\u4E0B\u9762\u683C\u5F0F\u8F93\u51FA\u7EAF\u6587\u672C\uFF0C\u6BCF\u90E8\u5206\u4E00\u884C\uFF0C\u4E0D\u8981\u7528 Markdown\uFF1A\n\u4E3B\u5E72\uFF1A<\u6700\u6838\u5FC3\u7684\u4E3B\u8C13\u5BBE>\n\u4ECE\u53E5\u4E0E\u4FEE\u9970\uFF1A<\u9010\u5C42\u8BF4\u660E\u4ECE\u53E5\u3001\u63D2\u5165\u8BED\u3001\u975E\u8C13\u8BED\u5206\u522B\u4FEE\u9970\u8C01>\n\u5173\u952E\u8BCD\u7EC4\uFF1A<2-4 \u4E2A\u5F71\u54CD\u7406\u89E3\u7684\u642D\u914D\u53CA\u4E2D\u6587\u610F\u601D>\n\u53C2\u8003\u8BD1\u6587\uFF1A<\u4E00\u53E5\u901A\u987A\u7684\u4E2D\u6587>"
      },
      { role: "user", content: sentence }
    ]);
  }
  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      toast("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u6717\u8BFB");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }
  async function init() {
    const stale = document.getElementById(HOST_ID);
    if (stale) stale.remove();
    [annotations, words, aiConfig] = await Promise.all([
      storageGet(ANNOTATION_KEY, []),
      storageGet(WORD_KEY, []),
      storageGet(AI_KEY, { ...DEFAULT_AI })
    ]);
    buildUI();
    restoreHighlights();
    document.addEventListener("mouseup", onMouseUp, true);
    document.addEventListener("mousedown", onDocumentMouseDown, true);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") hidePopup();
    });
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "local") return;
      if (changes.rm_words) {
        words = changes.rm_words.newValue ?? [];
        renderLists();
      }
      if (changes.rm_annotations) {
        annotations = changes.rm_annotations.newValue ?? [];
        renderLists();
      }
    });
    chrome.runtime.onMessage.addListener((message) => {
      const type = message?.type;
      if (type === "rm:toggle") togglePanel();
      return false;
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => void init(), { once: true });
  } else {
    void init();
  }
})();
