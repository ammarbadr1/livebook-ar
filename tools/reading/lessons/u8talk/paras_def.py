"""Per-paragraph data, 八上 Unit 8 Section B (How to Make a Better Conversation)."""
def expand(m):
    out = {}
    for k, v in m.items():
        idx = list(range(v[0], v[1] + 1)) if isinstance(v, tuple) else v
        for i in idx: out[i] = k
    return out
R = lambda a, b: list(range(a, b + 1))
P = {}
# ── 第 2 段：认真听、对别人感兴趣；问对方的爱好，对方会开心地接着说
P['p2'] = dict(no=2, sent=[[0, 7], [8, 22], [23, 38], [39, 62]],
  chunks=[[0], [1, 2], [3, 4, 5], [6, 7], R(8, 13), [14, 15, 16], R(17, 22), R(23, 28), R(29, 31), R(32, 34), R(35, 38), [39, 40], R(41, 46), R(47, 53), R(54, 58), R(59, 62)],
  refs={'bal': [[20], [24], R(26, 28), [29], [44], [48]], 'chopin': [[7], [18, 19], [42], [54]], 'folk': [R(32, 34), [45, 46], [53]]},
  note={'no1': ['1.', '/wʌn/', 'num.', '第一条'], 'listen': ['Listen', '/ˈlɪsn/', 'v.', '听'], 'carefully': ['carefully', '/ˈkeəfəli/', 'adv.', '仔细地、认真地'], 'and1': ['and', '/ænd/', 'conj.', '并且'],
        'show': ['show interest in', '/ʃəʊ ˈɪntrəst ɪn/', 'phr.', '对……表现出兴趣'], 'others': ['others', '/ˈʌðəz/', 'pron.', '别人'],
        'one': ['One of the most important things', '/wʌn əv ðə məʊst ɪmˈpɔːtnt θɪŋz/', 'n.', '最重要的事情之一'], 'is': ['is', '/ɪz/', 'v.', '是'],
        'tolisten': ['to listen to', '/tə ˈlɪsn tuː/', 'v.', '听（不定式作表语）'], 'person': ['the person', '/ðə ˈpɜːsn/', 'n.', '那个人'], 'you1': ['you', '/juː/', 'pron.', '你（泛指）'],
        'speak': ['speak to', '/spiːk tuː/', 'v.', '和……说话'], 'if1': ['If', '/ɪf/', 'conj.', '如果'], 'you2': ['you', '/juː/', 'pron.', '你（泛指）'], 'are': ['are', '/ɑː/', 'v.', '是'],
        'listener': ['a good listener', '/ə ɡʊd ˈlɪsənə/', 'n.', '一个好的倾听者'], 'you3': ['you', '/juː/', 'pron.', '你（泛指）'], 'willfind': ['will find', '/wɪl faɪnd/', 'v.', '会发现（将来时）'],
        'points': ['some good points', '/sʌm ɡʊd pɔɪnts/', 'n.', '一些值得接着问的要点'], 'toask': ['to ask questions about', '/tə ɑːsk ˈkwestʃənz əˈbaʊt/', 'phr.', '可以拿来问问题的'],
        'forex': ['For example', '/fər ɪɡˈzɑːmpl/', 'phr.', '例如'], 'if2': ['if', '/ɪf/', 'conj.', '如果'], 'someone': ['someone', '/ˈsʌmwʌn/', 'pron.', '某人'], 'tells': ['tells', '/telz/', 'v.', '告诉'],
        'you4': ['you', '/juː/', 'pron.', '你（泛指）'], 'hobby': ['their hobby', '/ðeə ˈhɒbi/', 'n.', '那个人的爱好'], 'and2': ['and', '/ænd/', 'conj.', '并且'], 'you5': ['you', '/juː/', 'pron.', '你（泛指）'],
        'can': ['can', '/kæn/', 'v.', '能够'], 'ask': ['ask questions about', '/ɑːsk ˈkwestʃənz əˈbaʊt/', 'phr.', '就……提问'], 'it': ['it', '/ɪt/', 'pron.', '它（那个爱好）'],
        'they': ['they', '/ðeɪ/', 'pron.', '那个人'], 'will': ['will', '/wɪl/', 'v.', '会、将'], 'surely': ['surely', '/ˈʃʊəli/', 'adv.', '一定'],
        'behappy': ['be happy to', '/bi ˈhæpi tuː/', 'phr.', '乐意（做某事）'], 'continue': ['continue the conversation', '/kənˈtɪnjuː ðə ˌkɒnvəˈseɪʃn/', 'v.', '继续谈话']},
  noteOf=expand({'no1': [0], 'listen': [1], 'carefully': [2], 'and1': [3], 'show': (4, 6), 'others': [7], 'one': (8, 13), 'is': [14], 'tolisten': (15, 17), 'person': [18, 19], 'you1': [20], 'speak': [21, 22],
                 'if1': [23], 'you2': [24], 'are': [25], 'listener': (26, 28), 'you3': [29], 'willfind': [30, 31], 'points': (32, 34), 'toask': (35, 38),
                 'forex': [39, 40], 'if2': [41], 'someone': [42], 'tells': [43], 'you4': [44], 'hobby': [45, 46], 'and2': [47], 'you5': [48], 'can': [49], 'ask': (50, 52), 'it': [53],
                 'they': [54], 'will': [55], 'surely': [56], 'behappy': (57, 59), 'continue': (60, 62)}),
  anat={2: [
    {'id': 'if', 'parts': [['If you are a good listener,', 'bal']], 'kind': 'next', 'ref': 'bal', 'q': 'On what condition? 在什么条件下？', 'g': '如果你是一个好的倾听者', 'gl': '条件状语从句（if + 一般现在时）', 'ps': R(23, 28)},
    {'id': 'find', 'parts': [['you will find', 'ink']], 'kind': 'trunk', 'g': '你会发现', 'gl': '主语 + 谓语（will + 动词原形，主句用将来时）', 'ps': R(29, 31)},
    {'id': 'pts', 'parts': [['some good points', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '一些值得接着问的要点', 'gl': '宾语', 'ps': R(32, 34)},
    {'id': 'ask', 'parts': [['to ask questions about.', 'folk']], 'kind': 'mod', 'head': 'pts', 'ref': 'folk', 'q': 'What points? 什么样的点？', 'g': '可以拿来提问的', 'gl': '不定式短语作定语（修饰 points）', 'ps': R(35, 38)}],
        3: [
    {'id': 'forex', 'parts': [['For example,', 'ink']], 'kind': 'next', 'q': 'Why say this? 为什么说这句？', 'g': '例如', 'gl': '插入语，举例说明上一句', 'ps': [39, 40]},
    {'id': 'if2', 'parts': [['if someone tells you ', 'chopin'], ['their hobby', 'folk'], [' and you can ask questions about it,', 'bal']], 'kind': 'next', 'ref': 'chopin', 'q': 'On what condition? 在什么条件下？', 'g': '如果有人告诉你他的爱好、而你能就它提问', 'gl': '条件状语从句（if，and 连接两个条件）', 'ps': R(41, 53)},
    {'id': 'happy', 'parts': [['they will surely be happy', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '那个人一定会很开心', 'gl': '主语 + 谓语 + 表语（主句用将来时 will）', 'ps': R(54, 58)},
    {'id': 'cont', 'parts': [['to continue the conversation.', 'chopin']], 'kind': 'mod', 'head': 'happy', 'ref': 'chopin', 'q': 'Happy to do what? 乐意做什么？', 'g': '乐意把谈话接着进行下去', 'gl': '不定式短语（be happy to do）', 'ps': R(59, 62)}]},
  marks=[[['box', [1]], ['box', [4]]], [], [['box', [23]], ['box', [30]]], [['box', [41]], ['box', [55]]]],
  actors={'bal': ['listener', R(26, 28), 'a good listener'], 'chopin': ['someone', [42], 'someone'], 'folk': ['hobby', [45, 46], 'their hobby']},
  routes={'bal': {1: 'Listen carefully', 2: 'Listen carefully', **{i: 'show interest' for i in R(4, 6)}, **{i: 'a good listener' for i in R(26, 28)}, **{i: 'ask questions' for i in R(50, 52)}},
          'folk': {**{i: 'some good points' for i in R(32, 34)}, 45: 'their hobby', 46: 'their hobby', 53: 'it'},
          'chopin': {42: 'someone', **{i: 'happy to continue' for i in R(57, 60)}}})

# ── 第 1 段：和陌生人说话会紧张？该学点谈话技巧了
P['p1'] = dict(no=1, sent=[[0, 8], [9, 20], [21, 36], [37, 44]],
  chunks=[[0, 1, 2, 3], R(4, 8), R(9, 13), R(14, 17), R(18, 20), R(21, 25), R(26, 28), [29, 30], R(31, 36), R(37, 40), R(41, 44)],
  refs={'bal': [[1], [5], [10], [22], [30]], 'chopin': [[19, 20]]},
  note={'do1': ['Do', '/duː/', 'aux.', '（助动词，构成一般疑问句）'], 'you1': ['you', '/juː/', 'pron.', '你（泛指）'], 'getn': ['get nervous', '/ɡet ˈnɜːvəs/', 'phr.', '变得紧张'],
        'when': ['when', '/wen/', 'conj.', '当……的时候'], 'you2': ['you', '/juː/', 'pron.', '你（泛指）'], 'talkto': ['talk to', '/tɔːk tə/', 'v.', '和……说话'], 'someone': ['someone', '/ˈsʌmwʌn/', 'pron.', '某人'],
        'do2': ['Do', '/duː/', 'aux.', '（助动词，构成一般疑问句）'], 'you3': ['you', '/juː/', 'pron.', '你（泛指）'], 'find': ['find', '/faɪnd/', 'v.', '觉得'], 'it1': ['it', '/ɪt/', 'pron.', '（形式宾语）'], 'hard': ['hard', '/hɑːd/', 'adj.', '困难的'],
        'tohave': ['to have a conversation', '/tə hæv ə ˌkɒnvəˈseɪʃn/', 'phr.', '进行一次谈话'], 'stranger': ['with a stranger', '/wɪð ə ˈstreɪndʒə/', 'phr.', '和一个陌生人'],
        'if': ['If', '/ɪf/', 'conj.', '如果'], 'you4': ['you', '/juː/', 'pron.', '你（泛指）'], 'have': ['have', '/hæv/', 'v.', '有'], 'worries': ['such worries', '/sʌtʃ ˈwʌriz/', 'n.', '这样的担忧'],
        'itis': ['it is time', '/ɪt ɪz taɪm/', 'phr.', '是……的时候了'], 'foryou': ['for you', '/fə juː/', 'phr.', '（该）你'], 'tolearn': ['to learn', '/tə lɜːn/', 'v.', '去学习'],
        'skills': ['some more conversation skills', '/səm mɔː ˌkɒnvəˈseɪʃn skɪlz/', 'n.', '更多的谈话技巧'], 'here': ['Here are', '/hɪər ɑː/', 'phr.', '这里有'], 'tips': ['some tips', '/səm tɪps/', 'n.', '一些建议'],
        'formaking': ['for making', '/fə ˈmeɪkɪŋ/', 'phr.', '为了进行'], 'better': ['better conversations', '/ˈbetə ˌkɒnvəˈseɪʃnz/', 'n.', '更好的谈话']},
  noteOf=expand({'do1': [0], 'you1': [1], 'getn': [2, 3], 'when': [4], 'you2': [5], 'talkto': [6, 7], 'someone': [8], 'do2': [9], 'you3': [10], 'find': [11], 'it1': [12], 'hard': [13], 'tohave': (14, 17), 'stranger': (18, 20),
                 'if': [21], 'you4': [22], 'have': [23], 'worries': [24, 25], 'itis': (26, 28), 'foryou': [29, 30], 'tolearn': [31, 32], 'skills': (33, 36), 'here': [37, 38], 'tips': [39, 40], 'formaking': [41, 42], 'better': [43, 44]}),
  anat={1: [
    {'id': 'find', 'parts': [['Do you find it hard', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '你觉得……很难吗', 'gl': '一般疑问句；it 是形式宾语，hard 是宾语补足语', 'ps': R(9, 13)},
    {'id': 'tohave', 'parts': [['to have a conversation with a stranger?', 'chopin']], 'kind': 'mod', 'head': 'find', 'ref': 'chopin', 'q': 'What is hard? 什么难？', 'g': '和陌生人谈话', 'gl': '不定式短语，真正的宾语（it 指它）', 'ps': R(14, 20)}],
        2: [
    {'id': 'if', 'parts': [['If you have such worries,', 'bal']], 'kind': 'next', 'ref': 'bal', 'q': 'On what condition? 在什么条件下？', 'g': '如果你有这样的担忧', 'gl': '条件状语从句（if）', 'ps': R(21, 25)},
    {'id': 'time', 'parts': [['it is time', 'ink']], 'kind': 'trunk', 'g': '是时候了', 'gl': 'It is time for sb. to do sth. 该某人做某事了', 'ps': R(26, 28)},
    {'id': 'learn', 'parts': [['for you to learn some more conversation skills.', 'bal']], 'kind': 'mod', 'head': 'time', 'ref': 'bal', 'q': 'Time for what? 该做什么了？', 'g': '该你去学更多的谈话技巧了', 'gl': 'for + 人 + 不定式，说明谁该做什么', 'ps': R(29, 36)}]},
  marks=[[['under', [2, 3]]], [['box', [12]]], [['box', [21]]], [['box', [37, 38]]]],
  actors={'bal': ['you1', [1], 'you'], 'chopin': ['stranger', [19, 20], 'a stranger']},
  routes={'bal': {2: 'nervous', 3: 'nervous', 24: 'such worries', 25: 'such worries', **{i: 'conversation skills' for i in R(33, 36)}}, 'chopin': {19: 'a stranger', 20: 'a stranger'}})
# ── 第 3 段：选合适的话题；别问私人信息；不同意也别争，换个话题
P['p3'] = dict(no=3, sent=[[0, 4], [5, 19], [20, 32], [33, 43], [44, 49]],
  chunks=[[0], [1], [2, 3, 4], R(5, 9), [10, 11], [12, 13], [14], [15], [16], [17], [18, 19], [20], R(21, 23), [24, 25], R(26, 28), R(29, 32), [33], R(34, 39), [40, 41], [42, 43], [44], [45, 46], R(47, 49)],
  refs={'bal': [[35]], 'chopin': [[26], [39], [43]], 'folk': [[2, 3, 4], R(5, 9), [12, 13], [14], [15], [16], [17], [19], [48, 49]]},
  note={'no2': ['2.', '/tuː/', 'num.', '第二条'], 'choose': ['Choose', '/tʃuːz/', 'v.', '选择'], 'topic1': ['the right topic', '/ðə raɪt ˈtɒpɪk/', 'n.', '合适的话题'],
        'someof': ['Some of the best topics', '/sʌm əv ðə best ˈtɒpɪks/', 'n.', '最好的话题中的一些'], 'mightbe': ['might be', '/maɪt bi/', 'v.', '可能是'], 'weather': ['the weather', '/ðə ˈweðə/', 'n.', '天气'],
        'sports': ['sports', '/spɔːts/', 'n.', '体育运动'], 'music': ['music', '/ˈmjuːzɪk/', 'n.', '音乐'], 'films': ['films', '/fɪlmz/', 'n.', '电影'], 'food': ['food', '/fuːd/', 'n.', '食物'], 'or1': ['or', '/ɔː/', 'conj.', '或者'], 'travel': ['travel', '/ˈtrævl/', 'n.', '旅行'],
        'however': ['However', '/haʊˈevə/', 'adv.', '然而'], 'itis': ['it is', '/ɪt ɪz/', 'phr.', '（it 是形式主语）'], 'impolite': ['impolite', '/ˌɪmpəˈlaɪt/', 'adj.', '不礼貌的'], 'toask': ['to ask', '/tə ɑːsk/', 'v.', '去问'],
        'age': ['someone’s age', '/ˈsʌmwʌnz eɪdʒ/', 'n.', '别人的年龄'], 'weight': ['weight', '/weɪt/', 'n.', '体重'], 'or2': ['or', '/ɔː/', 'conj.', '或者'], 'info': ['other personal information', '/ˈʌðə ˈpɜːsənl ˌɪnfəˈmeɪʃn/', 'n.', '其他个人信息'],
        'also': ['Also', '/ˈɔːlsəʊ/', 'adv.', '另外'], 'if': ['if', '/ɪf/', 'conj.', '如果'], 'you': ['you', '/juː/', 'pron.', '你（泛指）'], 'dontagree': ['don’t agree with', '/dəʊnt əˈɡriː wɪð/', 'phr.', '不同意'], 'others': ['others', '/ˈʌðəz/', 'pron.', '别人'],
        'dontargue': ['don’t argue with', '/dəʊnt ˈɑːɡjuː wɪð/', 'phr.', '不要和……争论'], 'them': ['them', '/ðəm/', 'pron.', '他们（指 others）'], 'just': ['Just', '/dʒʌst/', 'adv.', '只要、就'],
        'moveon': ['move on to', '/muːv ɒn tə/', 'phr.', '转到（另一个）'], 'another': ['another topic', '/əˈnʌðə ˈtɒpɪk/', 'n.', '另一个话题']},
  noteOf=expand({'no2': [0], 'choose': [1], 'topic1': (2, 4), 'someof': (5, 9), 'mightbe': [10, 11], 'weather': [12, 13], 'sports': [14], 'music': [15], 'films': [16], 'food': [17], 'or1': [18], 'travel': [19],
                 'however': [20], 'itis': [21, 22], 'impolite': [23], 'toask': [24, 25], 'age': [26, 27], 'weight': [28], 'or2': [29], 'info': (30, 32),
                 'also': [33], 'if': [34], 'you': [35], 'dontagree': (36, 38), 'others': [39], 'dontargue': (40, 42), 'them': [43], 'just': [44], 'moveon': (45, 47), 'another': [48, 49]}),
  anat={2: [
    {'id': 'how', 'parts': [['However,', 'ink']], 'kind': 'next', 'q': 'How does it connect? 和上一句什么关系？', 'g': '然而（转折：上面说能聊的，这里说不能问的）', 'gl': '表转折的副词', 'ps': [20]},
    {'id': 'imp', 'parts': [['it is impolite', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '（这）是不礼貌的', 'gl': 'it 是形式主语，impolite 是表语', 'ps': R(21, 23)},
    {'id': 'ask', 'parts': [['to ask someone’s age, weight, or other personal information.', 'chopin']], 'kind': 'mod', 'head': 'imp', 'ref': 'chopin', 'q': 'What is impolite? 什么不礼貌？', 'g': '问别人的年龄、体重或其他个人信息', 'gl': '不定式短语，真正的主语', 'ps': R(24, 32)}],
        3: [
    {'id': 'also', 'parts': [['Also,', 'ink']], 'kind': 'next', 'q': 'How does it connect? 和上一句什么关系？', 'g': '另外（再补充一条）', 'gl': '表递进的副词', 'ps': [33]},
    {'id': 'if', 'parts': [['if you don’t agree with others,', 'chopin']], 'kind': 'next', 'ref': 'chopin', 'q': 'On what condition? 在什么条件下？', 'g': '如果你不同意别人（的看法）', 'gl': '条件状语从句（if）', 'ps': R(34, 39)},
    {'id': 'dont', 'parts': [['don’t argue with them.', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '不要和他们争论', 'gl': '否定祈使句：Don’t + 动词原形', 'ps': R(40, 43)}]},
  marks=[[['box', [1]]], [], [['box', [20]]], [['box', [34]], ['box', [40]]], [['box', [45, 46, 47]]]],
  actors={'folk': ['topic1', [2, 3, 4], 'the right topic'], 'chopin': ['others', [39], 'others'], 'bal': ['you', [35], 'you']},
  routes={'folk': {**{i: 'the right topic' for i in R(2, 4)}, **{i: 'the best topics' for i in R(5, 9)}, 12: 'the weather', 13: 'the weather', 14: 'sports', 15: 'music', 16: 'films', 17: 'food', 19: 'travel', 48: 'another topic', 49: 'another topic'},
          'chopin': {23: 'impolite', 26: 'someone’s age', 27: 'someone’s age', 39: 'others', 43: 'them'}, 'bal': {40: 'don’t argue', 41: 'don’t argue', 42: 'don’t argue'}})
# ── 第 4 段：诚实、真诚；不懂就说不懂；夸对方的长处，但别假装客气
P['p4'] = dict(no=4, sent=[[0, 4], [5, 20], [21, 35], [36, 53]],
  chunks=[[0], R(1, 4), R(5, 9), R(10, 12), [13, 14], R(15, 20), R(21, 23), R(24, 29), R(30, 35), R(36, 39), R(40, 42), [43], R(44, 47), R(48, 53)],
  refs={'bal': [[6], [22], [48]], 'chopin': [R(26, 28), [44]], 'folk': [[11, 12], [20], R(31, 35)]},
  note={'no3': ['3.', '/θriː/', 'num.', '第三条'], 'be': ['Be', '/bi/', 'v.', '要（做到）'], 'honest': ['honest', '/ˈɒnɪst/', 'adj.', '诚实的'], 'and1': ['and', '/ənd/', 'conj.', '并且'], 'sincere': ['sincere', '/sɪnˈsɪə/', 'adj.', '真诚的'],
        'if1': ['If', '/ɪf/', 'conj.', '如果'], 'you1': ['you', '/juː/', 'pron.', '你（泛指）'], 'noidea': ['have no idea', '/hæv nəʊ aɪˈdɪə/', 'phr.', '一点不了解'], 'subject': ['of a subject', '/əv ə ˈsʌbdʒɪkt/', 'phr.', '关于一个话题'],
        'justsay': ['just say', '/dʒʌst seɪ/', 'v.', '就说'], 'quote': ['“I don’t know much about it.”', '/aɪ dəʊnt nəʊ mʌtʃ əˈbaʊt ɪt/', 'sent.', '“我对它不太了解。”'],
        'if2': ['If', '/ɪf/', 'conj.', '如果'], 'you2': ['you', '/juː/', 'pron.', '你（泛指）'], 'want': ['want', '/wɒnt/', 'v.', '想要'], 'make': ['to make', '/tə meɪk/', 'v.', '让、使'], 'person': ['the other person', '/ði ˈʌðə ˈpɜːsn/', 'n.', '对方'],
        'happy': ['happy', '/ˈhæpi/', 'adj.', '开心的'], 'mention': ['mention', '/ˈmenʃn/', 'v.', '提到'], 'strong': ['his or her strong points', '/hɪz ɔː hɜː strɒŋ pɔɪnts/', 'n.', '他或她的长处'],
        'but': ['But', '/bət/', 'conj.', '但是'], 'dontjust': ['don’t just', '/dəʊnt dʒʌst/', 'phr.', '不要只是'], 'pretend': ['pretend', '/prɪˈtend/', 'v.', '假装'], 'nice': ['to be nice', '/tə bi naɪs/', 'phr.', '很友好、客气'],
        'because': ['because', '/bɪˈkɒz/', 'conj.', '因为'], 'people': ['people', '/ˈpiːpl/', 'n.', '人们'], 'findout': ['can find out', '/kən faɪnd aʊt/', 'v.', '能看出来、发现'], 'you3': ['you', '/juː/', 'pron.', '你（泛指）'],
        'arenot': ['are not', '/ɑː nɒt/', 'aux.', '不是（正在）'], 'truth': ['telling the truth', '/ˈtelɪŋ ðə truːθ/', 'phr.', '说实话']},
  noteOf=expand({'no3': [0], 'be': [1], 'honest': [2], 'and1': [3], 'sincere': [4], 'if1': [5], 'you1': [6], 'noidea': (7, 9), 'subject': (10, 12), 'justsay': [13, 14], 'quote': (15, 20),
                 'if2': [21], 'you2': [22], 'want': [23], 'make': [24, 25], 'person': (26, 28), 'happy': [29], 'mention': [30], 'strong': (31, 35),
                 'but': [36], 'dontjust': [37, 38], 'pretend': [39], 'nice': (40, 42), 'because': [43], 'people': [44], 'findout': (45, 47), 'you3': [48], 'arenot': [49, 50], 'truth': (51, 53)}),
  anat={1: [
    {'id': 'if', 'parts': [['If you have no idea of a subject,', 'folk']], 'kind': 'next', 'ref': 'folk', 'q': 'On what condition? 在什么条件下？', 'g': '如果你对一个话题一点不了解', 'gl': '条件状语从句（if）', 'ps': R(5, 12)},
    {'id': 'say', 'parts': [['just say', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '就说', 'gl': '祈使句（省略了主语 you）', 'ps': [13, 14]},
    {'id': 'quote', 'parts': [['“I don’t know much about it.”', 'bal']], 'kind': 'mod', 'head': 'say', 'ref': 'bal', 'q': 'Say what? 说什么？', 'g': '“我对它不太了解。”', 'gl': '直接引语，作 say 的宾语', 'ps': R(15, 20)}],
        3: [
    {'id': 'dont', 'parts': [['But don’t just pretend to be nice,', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '但不要只是假装客气', 'gl': '否定祈使句：Don’t + 动词原形', 'ps': R(36, 42)},
    {'id': 'bec', 'parts': [['because people can find out', 'chopin']], 'kind': 'mod', 'head': 'dont', 'ref': 'chopin', 'q': 'Why? 为什么？', 'g': '因为别人能看出来', 'gl': '原因状语从句（because）', 'ps': R(43, 47)},
    {'id': 'truth', 'parts': [['you are not telling the truth.', 'bal']], 'kind': 'mod', 'head': 'bec', 'ref': 'bal', 'q': 'Find out what? 看出什么？', 'g': '你没说真话', 'gl': '宾语从句（前面省略了 that），现在进行时', 'ps': R(48, 53)}]},
  marks=[[['box', [1]]], [['box', [5]]], [['box', [21]]], [['box', [37]], ['box', [43]]]],
  actors={'bal': ['you1', [6], 'you'], 'chopin': ['person', R(26, 28), 'the other person'], 'folk': ['strong', R(31, 35), 'strong points']},
  routes={'bal': {**{i: 'honest and sincere' for i in R(1, 4)}, **{i: '“I don’t know much about it.”' for i in R(15, 20)}, **{i: 'pretend to be nice' for i in R(39, 42)}},
          'folk': {11: 'a subject', 12: 'a subject', 34: 'strong points', 35: 'strong points'}, 'chopin': {**{i: 'the other person' for i in R(26, 28)}, 46: 'find out', 47: 'find out'}})
# ── 第 5 段：注意肢体语言；别紧张，站直、微笑、做你自己
P['p5'] = dict(no=5, sent=[[0, 6], [7, 15], [16, 18], [19, 30], [31, 43]],
  chunks=[[0], [1, 2, 3], [4, 5, 6], [7], [8, 9], [10, 11, 12], [13, 14, 15], [16, 17, 18], [19, 20, 21], [22], [23, 24, 25], [26, 27, 28], [29, 30], R(31, 36), [37, 38, 39], [40, 41], [42, 43]],
  refs={'bal': [[4, 5, 6], [8], [14, 15], [25], [32], [37]]},
  note={'no4': ['4.', '/fɔː/', 'num.', '第四条'], 'pay': ['Pay attention to', '/peɪ əˈtenʃn tə/', 'phr.', '注意'], 'body': ['your body language', '/jɔː ˈbɒdi ˈlæŋɡwɪdʒ/', 'n.', '你的肢体语言'],
        'sometimes': ['Sometimes', '/ˈsʌmtaɪmz/', 'adv.', '有时'], 'itis': ['it is', '/ɪt ɪz/', 'phr.', '它是（指肢体语言）'], 'asas': ['just as important as', '/dʒʌst əz ɪmˈpɔːtnt əz/', 'phr.', '和……一样重要'],
        'words': ['your words', '/jɔː wɜːdz/', 'n.', '你说的话'], 'dont': ['Don’t be nervous', '/dəʊnt bi ˈnɜːvəs/', 'phr.', '不要紧张'], 'stand': ['Stand up straight', '/stænd ʌp streɪt/', 'phr.', '站直'],
        'smile': ['smile', '/smaɪl/', 'v.', '微笑'], 'and': ['and', '/ənd/', 'conj.', '并且'], 'beyou': ['be yourself', '/bi jɔːˈself/', 'phr.', '做你自己'], 'have': ['you have a lot', '/juː hæv ə lɒt/', 'phr.', '你有很多'],
        'offer': ['to offer', '/tu ˈɒfə/', 'v.', '可以拿出来、贡献的'], 'if': ['If', '/ɪf/', 'conj.', '如果'], 'you1': ['you', '/juː/', 'pron.', '你（泛指）'], 'really': ['really', '/ˈriːəli/', 'adv.', '真正地'],
        'workat': ['work at it', '/wɜːk ət ɪt/', 'phr.', '在改善交谈这件事上下功夫'], 'you2': ['you', '/juː/', 'pron.', '你（泛指）'], 'willfind': ['will find', '/wɪl faɪnd/', 'v.', '会发现'],
        'having': ['having conversations', '/ˈhævɪŋ ˌkɒnvəˈseɪʃnz/', 'n.', '和人谈话'], 'easier': ['much easier', '/mʌtʃ ˈiːziə/', 'adj.', '容易得多']},
  noteOf=expand({'no4': [0], 'pay': (1, 3), 'body': (4, 6), 'sometimes': [7], 'itis': [8, 9], 'asas': (10, 13), 'words': [14, 15], 'dont': (16, 18), 'stand': (19, 21), 'smile': [22], 'and': [23], 'beyou': [24, 25],
                 'have': (26, 28), 'offer': [29, 30], 'if': [31], 'you1': [32], 'really': [33], 'workat': (34, 36), 'you2': [37], 'willfind': [38, 39], 'having': [40, 41], 'easier': [42, 43]}),
  anat={1: [
    {'id': 'some', 'parts': [['Sometimes', 'ink']], 'kind': 'next', 'q': 'How often? 多久一次？', 'g': '有时', 'gl': '频度状语', 'ps': [7]},
    {'id': 'imp', 'parts': [['it is just as important', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '它（肢体语言）同样重要', 'gl': '主语 + 系动词 + 表语；it 指 body language', 'ps': R(8, 12)},
    {'id': 'as', 'parts': [['as your words.', 'bal']], 'kind': 'mod', 'head': 'imp', 'ref': 'bal', 'q': 'As important as what? 和什么一样重要？', 'g': '和你说的话一样', 'gl': 'as + 形容词原级 + as：同级比较', 'ps': R(13, 15)}],
        4: [
    {'id': 'if', 'parts': [['If you really work at it,', 'bal']], 'kind': 'next', 'ref': 'bal', 'q': 'On what condition? 在什么条件下？', 'g': '如果你真的在改善交谈这件事上下功夫', 'gl': '条件状语从句（if + 一般现在时）', 'ps': R(31, 36)},
    {'id': 'find', 'parts': [['you will find having conversations', 'ink']], 'kind': 'trunk', 'g': '你会发现和人谈话', 'gl': '主语 + 谓语（will + 动词原形）+ 宾语（动名词短语）', 'ps': R(37, 41)},
    {'id': 'easy', 'parts': [['much easier.', 'ink']], 'kind': 'mod', 'head': 'find', 'q': 'Find it how? 觉得它怎么样？', 'g': '容易得多', 'gl': '宾语补足语（much + 比较级）', 'ps': [42, 43]}]},
  marks=[[['box', [1, 2, 3]]], [['box', [11]], ['box', [13]]], [['box', [16]]], [['under', [19, 20, 21]], ['under', [22]], ['under', [24, 25]]], [['box', [31]], ['box', [38]]]],
  actors={'bal': ['body', R(4, 6), 'your body language']},
  routes={'bal': {**{i: 'body language' for i in R(4, 6)}, **{i: 'Don’t be nervous' for i in R(16, 18)}, **{i: 'Stand up straight' for i in R(19, 21)}, 22: 'smile', 24: 'be yourself', 25: 'be yourself'}})
P = {k: P[k] for k in ['p1', 'p2', 'p3', 'p4', 'p5']}
