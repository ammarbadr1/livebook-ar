"""Teaching data for u2home (Going Home for the Spring Festival), paragraphs 1-6."""
def expand(m):          # {'a': [0, 1], ...} or ranges 'a': (3, 7) -> {index: key}
    out = {}
    for k, v in m.items():
        idx = list(range(v[0], v[1] + 1)) if isinstance(v, tuple) else v
        for i in idx: out[i] = k
    return out
R = lambda a, b: list(range(a, b + 1))
P = {}
# ── 第 1 段：想去海南，爸爸说回妈妈的老家
P['p1'] = dict(no=1, sent=[[0, 4], [5, 13], [14, 21], [22, 27]],
  chunks=[[0, 1], [2, 3, 4], [5, 6, 7], [8, 9], [10, 11, 12, 13], [14, 15, 16], [17, 18], [19, 20, 21], [22, 23, 24], [25, 26, 27]],
  refs={'chopin': [[5, 6]], 'bal': [[13], [17, 18], [25, 26]], 'folk': [[2, 3, 4], [27]]},
  note={'its': ['It’s almost', '/ɪts ˈɔːlməʊst/', 'phr.', '快要……了'], 'sf': ['the Spring Festival', '/ðə sprɪŋ ˈfestɪvl/', 'n.', '春节'], 'can': ['Can we', '/kæn wiː/', 'phr.', '我们可以……吗？（礼貌请求）'],
        'go': ['go to Hainan', '/ɡəʊ tə/ Hǎinán', 'phr.', '去海南'], 'holiday': ['for the holiday', '/fə ðə ˈhɒlədeɪ/', 'phr.', '去度假'], 'dad': ['Dad', '/dæd/', 'n.', '爸爸'],
        'not': ['Not this time', '/nɒt ðɪs taɪm/', 'phr.', '这次不行'], 'dadans': ['Dad answered', '/dæd ˈɑːnsəd/', 'v.', '爸爸回答（answer 的过去式）'], 'smile': ['with a smile', '/wɪð ə smaɪl/', 'phr.', '面带微笑'],
        'going': ['We’re going to', '/wɪə ˈɡəʊɪŋ tə/', 'phr.', '我们要去（go 的现在进行时，表示行程安排）'], 'hometown': ['your mum’s hometown', '/jɔː mʌmz ˈhəʊmtaʊn/', 'n.', '你妈妈的老家']},
  noteOf=expand({'its': [0, 1], 'sf': [2, 3, 4], 'can': [5, 6], 'go': [7, 8, 9], 'holiday': [10, 11, 12], 'dad': [13], 'not': [14, 15, 16], 'dadans': [17, 18], 'smile': [19, 20, 21], 'going': [22, 23, 24], 'hometown': [25, 26, 27]}),
  anat={1: [
    {'id': 'can', 'parts': [['Can we', 'chopin'], [' go', 'ink']], 'kind': 'trunk', 'ref': 'chopin', 'g': '我们可以去……吗', 'gl': 'Can + 主语 + 动词原形（礼貌请求）', 'ps': [5, 6, 7]},
    {'id': 'where', 'parts': [['to Hainan', 'ink']], 'kind': 'mod', 'head': 'can', 'q': 'Where? 去哪儿？', 'g': '去海南', 'gl': '地点', 'ps': [8, 9]},
    {'id': 'for', 'parts': [['for the holiday,', 'ink']], 'kind': 'mod', 'head': 'can', 'q': 'For what? 为了什么？', 'g': '去过假期', 'gl': '目的', 'ps': [10, 11, 12]},
    {'id': 'dad', 'parts': [['Dad?”', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '爸爸？', 'gl': '称呼语', 'ps': [13]}],
   3: [
    {'id': 'we', 'parts': [['We', 'chopin'], ['’re going ', 'ink']], 'kind': 'trunk', 'ref': 'chopin', 'g': '我们打算去', 'gl': 'go 的现在进行时，表示已安排的行程', 'ps': [22, 23]},
    {'id': 'place', 'parts': [['to your mum’s hometown!”', 'folk']], 'kind': 'mod', 'head': 'we', 'ref': 'folk', 'q': 'Where? 去哪儿？', 'g': '你妈妈的老家', 'gl': 'to + 地点（方向状语）', 'ps': [24, 25, 26, 27]}]},
  marks=[[], [['box', [5, 6]], ['under', [7]]], [['under', [18]]], [['box', [22, 23, 24]]]],
  actors={'chopin': ['can', [5, 6], 'I (Wenwen)'], 'bal': ['dad', [13], 'Dad'], 'folk': ['hometown', [25, 26, 27], 'hometown']},
  routes={'chopin': {5: 'Can we go…?', 6: 'Can we go…?'}, 'bal': {13: 'Dad', 17: 'Dad', 19: 'with a smile', 20: 'with a smile', 21: 'with a smile'}, 'folk': {25: 'mum’s hometown', 26: 'mum’s hometown', 27: 'hometown'}})
# ── 第 2 段：坐火车、换汽车，在路的尽头看到外公和表弟
P['p2'] = dict(no=2, sent=[[0, 7], [8, 19], [20, 43], [44, 64], [65, 70]],
  chunks=[[0, 1, 2], R(3, 7), [8, 9, 10], [11, 12], [13, 14, 15], R(16, 19), R(20, 23), R(24, 27), [28, 29, 30], R(31, 34), [35, 36, 37], [38, 39, 40], [41, 42, 43], R(44, 49), [50, 51], R(52, 56), R(57, 61), [62, 63, 64], [65, 66, 67], [68, 69, 70]],
  refs={'chopin': [[8], [30], [50], [65]], 'bal': [[52], [54, 55, 56], [70]], 'folk': [[5, 6], [38, 39, 40]]},
  note={'soon': ['Soon', '/suːn/', 'adv.', '不久'], 'day': ['the day of our family trip', '/ðə deɪ əv ˈaʊə ˈfæməli trɪp/', 'n.', '我们全家出行的那一天'], 'came': ['came', '/keɪm/', 'v.', '到来（come 的过去式）'],
        'we': ['we', '/wiː/', 'pron.', '我们（我和爸爸妈妈）'], 'gotup': ['got up', '/ɡɒt ʌp/', 'v.', '起床（get up 的过去式）'], 'early': ['very early', '/ˈveri ˈɜːli/', 'adv.', '很早'],
        'morning': ['in the morning', '/ɪn ðə ˈmɔːnɪŋ/', 'phr.', '在早上'], 'catch': ['to catch the train', '/tə kætʃ ðə treɪn/', 'phr.', '为了赶上火车'], 'journey': ['The train journey', '/ðə treɪn ˈdʒɜːni/', 'n.', '火车旅程'],
        'took': ['took more than five hours', '/tʊk mɔː ðən faɪv ˈaʊəz/', 'v.', '花了五个多小时（take 的过去式）'], 'andthen': ['and then', '/ænd ðen/', 'conj.', '然后，接着'], 'changed': ['changed to a bus', '/tʃeɪndʒd tə ə bʌs/', 'v.', '换乘公共汽车'],
        'toget': ['to get to', '/tə ɡet tə/', 'phr.', '为了到达'], 'village': ['my grandparents’ village', '/maɪ ˈɡrænpeərənts ˈvɪlɪdʒ/', 'n.', '我外公外婆的村子'], 'afternoon': ['in the afternoon', '/ɪn ði ˌɑːftəˈnuːn/', 'phr.', '在下午'],
        'atend': ['At the end of the road', '/ət ði end əv ðə rəʊd/', 'phr.', '在路的尽头'], 'i': ['I', '/aɪ/', 'pron.', '我（文文）'], 'saw': ['saw', '/sɔː/', 'v.', '看见（see 的过去式）'], 'grandpa': ['Grandpa', '/ˈɡrænpɑː/', 'n.', '外公'],
        'and2': ['and', '/ænd/', 'conj.', '和'], 'cousin': ['my little cousin', '/maɪ ˈlɪtl ˈkʌzn/', 'n.', '我年幼的表弟（妹）'], 'standing': ['standing in the cold wind', '/ˈstændɪŋ ɪn ðə kəʊld wɪnd/', 'v.', '站在寒风里'],
        'waiting': ['waiting for', '/ˈweɪtɪŋ fɔː/', 'v.', '等待'], 'us': ['us', '/ʌs/', 'pron.', '我们（we 的宾格）'], 'walked': ['walked quickly', '/wɔːkt ˈkwɪkli/', 'v.', '快步走（walk 的过去式）'],
        'greet': ['to greet', '/tə ɡriːt/', 'phr.', '为了迎接'], 'them': ['them', '/ðem/', 'pron.', '他们（外公和小表亲）']},
  noteOf=expand({'soon': [0], 'day': (1, 6), 'came': [7], 'we': [8, 30, 65], 'gotup': [9, 10], 'early': [11, 12], 'morning': (13, 15), 'catch': (16, 19), 'journey': (20, 22), 'took': (23, 27), 'andthen': [28, 29], 'changed': (31, 34),
                 'toget': (35, 37), 'village': (38, 40), 'afternoon': (41, 43), 'atend': (44, 49), 'i': [50], 'saw': [51], 'grandpa': [52], 'and2': [53], 'cousin': (54, 56), 'standing': (57, 61), 'waiting': [62, 63], 'us': [64], 'walked': [66, 67], 'greet': [68, 69], 'them': [70]}),
  anat={2: [
    {'id': 'journey', 'parts': [['The train journey took more than five hours,', 'ink']], 'kind': 'trunk', 'g': '火车旅程花了五个多小时', 'gl': '主语 + took + 时间（一般过去时）', 'ps': R(20, 27)},
    {'id': 'then', 'parts': [['and then ', 'ink'], ['we', 'chopin'], [' changed to a bus', 'ink']], 'kind': 'trunk', 'ref': 'chopin', 'g': '然后我们换乘了公共汽车', 'gl': '并列句 · 一般过去时', 'ps': R(28, 34)},
    {'id': 'toget', 'parts': [['to get to my grandparents’ village', 'folk']], 'kind': 'mod', 'head': 'then', 'ref': 'folk', 'q': 'Why? 为了什么？', 'g': '为了到外公外婆的村子', 'gl': '不定式表目的', 'ps': R(35, 40)},
    {'id': 'when', 'parts': [['in the afternoon.', 'ink']], 'kind': 'mod', 'head': 'then', 'q': 'When? 什么时候？', 'g': '在下午', 'gl': '时间状语', 'ps': R(41, 43)}],
   3: [
    {'id': 'at', 'parts': [['At the end of the road,', 'ink']], 'kind': 'next', 'g': '在路的尽头', 'gl': '地点状语', 'q': 'Where? 在哪儿？', 'ps': R(44, 49)},
    {'id': 'saw', 'parts': [['I', 'chopin'], [' saw ', 'ink']], 'kind': 'trunk', 'ref': 'chopin', 'g': '我看见', 'gl': '主语 + 谓语（see 的过去式）', 'ps': [50, 51]},
    {'id': 'obj', 'parts': [['Grandpa and my little cousin', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '外公和我的小表弟（妹）', 'gl': '宾语', 'ps': R(52, 56)},
    {'id': 'standing', 'parts': [['standing in the cold wind', 'ink']], 'kind': 'mod', 'head': 'obj', 'q': 'Doing what? 在做什么？', 'g': '站在寒风里', 'gl': 'see sb. doing（现在分词作宾补）', 'ps': R(57, 61)},
    {'id': 'waiting', 'parts': [['waiting for us.', 'bal']], 'kind': 'mod', 'head': 'obj', 'ref': 'bal', 'q': 'Doing what else? 还在做什么？', 'g': '等着我们', 'gl': '现在分词（继续补充）', 'ps': R(62, 64)}]},
  marks=[[['under', [7]]], [['under', [9, 10]], ['box', [16, 17]]], [['under', [23]], ['under', [31]], ['box', [35, 36]]], [['under', [51]], ['box', [57]], ['box', [62]]], [['under', [66]], ['box', [68, 69]]]],
  actors={'chopin': ['i', [50], 'I (Wenwen)'], 'bal': ['grandpa', [52], 'Grandpa'], 'folk': ['village', [38, 39, 40], 'grandparents’ village']},
  routes={'chopin': {8: 'We', 30: 'we', 50: 'I', 65: 'We'}, 'bal': {52: 'Grandpa', 55: 'my little cousin', 56: 'my little cousin', 70: 'them'}, 'folk': {5: 'family trip', 6: 'family trip', 39: 'grandparents’ village', 40: 'grandparents’ village'}})
# ── 第 3 段：外公帮忙拉行李，大家高兴，爸妈去厨房帮忙
P['p3'] = dict(no=3, sent=[[0, 9], [10, 20], [21, 33], [34, 40], [41, 52]],
  chunks=[[0, 1, 2], R(3, 6), [7, 8, 9], [10, 11, 12], [13, 14], R(15, 20), [21, 22, 23], [24, 25, 26], R(27, 30), [31, 32, 33], R(34, 37), [38, 39, 40], R(41, 44), [45, 46, 47], [48, 49, 50], [51, 52]],
  refs={'chopin': [[2], [40]], 'bal': [[0], [14], R(21, 26), [34], [45, 46]], 'folk': [[11, 12], [32, 33]]},
  note={'grandpa': ['Grandpa', '/ˈɡrænpɑː/', 'n.', '外公'], 'helped': ['helped', '/helpt/', 'v.', '帮助（help 的过去式）'], 'us': ['us', '/ʌs/', 'pron.', '我们（我和爸爸妈妈）'], 'pull': ['pull', '/pʊl/', 'v.', '拉'],
        'luggage': ['the heavy luggage', '/ðə ˈhevi ˈlʌɡɪdʒ/', 'n.', '沉重的行李'], 'into': ['into the house', '/ˈɪntə ðə haʊs/', 'phr.', '拉进屋里'], 'ah': ['Ah, home again', '/ɑː həʊm əˈɡen/', 'phr.', '啊，又到家了'],
        'said': ['said Mum', '/sed mʌm/', 'v.', '妈妈说（say 的过去式）'], 'smile': ['with a smile on her face', '/wɪð ə smaɪl ɒn hɜː feɪs/', 'phr.', '脸上带着微笑'], 'grandma': ['Grandma', '/ˈɡrænmɑː/', 'n.', '外婆'],
        'aunt': ['my aunt', '/maɪ ɑːnt/', 'n.', '我的姨妈'], 'and1': ['and', '/ænd/', 'conj.', '和'], 'uncle': ['my uncle', '/maɪ ˈʌŋkl/', 'n.', '我的舅舅'], 'busy': ['were busy cooking', '/wɜː ˈbɪzi ˈkʊkɪŋ/', 'phr.', '正忙着做饭'],
        'inkit': ['in the kitchen', '/ɪn ðə ˈkɪtʃɪn/', 'phr.', '在厨房里'], 'they': ['They', '/ðeɪ/', 'pron.', '他们（外婆、姨妈、舅舅）'], 'happy': ['were very happy', '/wɜː ˈveri ˈhæpi/', 'phr.', '非常高兴'], 'see': ['to see', '/tə siː/', 'phr.', '见到（而高兴）'],
        'after': ['After a little while', '/ˈɑːftər ə ˈlɪtl waɪl/', 'phr.', '过了一会儿'], 'parents': ['my parents', '/maɪ ˈpeərənts/', 'n.', '我的爸爸妈妈'], 'went': ['went', '/went/', 'v.', '去了（go 的过去式）'], 'tokit': ['to the kitchen', '/tə ðə ˈkɪtʃɪn/', 'phr.', '到厨房去'],
        'help': ['to help', '/tə help/', 'phr.', '去帮忙']},
  noteOf=expand({'grandpa': [0], 'helped': [1], 'us': [2, 40], 'pull': [3], 'luggage': (4, 6), 'into': (7, 9), 'ah': (10, 12), 'said': [13, 14], 'smile': (15, 20), 'grandma': [21], 'aunt': [22, 23], 'and1': [24], 'uncle': [25, 26], 'busy': (27, 30),
                 'inkit': (31, 33), 'they': [34], 'happy': (35, 37), 'see': [38, 39], 'after': (41, 44), 'parents': [45, 46], 'went': [47], 'tokit': (48, 50), 'help': [51, 52]}),
  anat={0: [
    {'id': 'grandpa', 'parts': [['Grandpa', 'bal'], [' helped ', 'ink']], 'kind': 'trunk', 'ref': 'bal', 'g': '外公帮', 'gl': '主语 + help（过去式）', 'ps': [0, 1]},
    {'id': 'obj', 'parts': [['us', 'chopin'], [' pull ', 'ink'], ['the heavy luggage', 'ink']], 'kind': 'trunk', 'ref': 'chopin', 'g': '我们拉那些沉重的行李', 'gl': 'help sb. (to) do sth.（宾语 + 动词原形）', 'ps': R(2, 6)},
    {'id': 'into', 'parts': [['into the house.', 'folk']], 'kind': 'mod', 'head': 'obj', 'ref': 'folk', 'q': 'Where to? 拉到哪儿？', 'g': '拉进屋里', 'gl': '方向', 'ps': R(7, 9)}],
   4: [
    {'id': 'after', 'parts': [['After a little while,', 'ink']], 'kind': 'next', 'g': '过了一会儿', 'gl': '时间状语', 'q': 'When? 什么时候？', 'ps': R(41, 44)},
    {'id': 'went', 'parts': [['my parents', 'bal'], [' went to the kitchen', 'ink']], 'kind': 'trunk', 'ref': 'bal', 'g': '我的爸爸妈妈去了厨房', 'gl': '主语 + 谓语（go 的过去式）', 'ps': R(45, 50)},
    {'id': 'help', 'parts': [['to help.', 'folk']], 'kind': 'mod', 'head': 'went', 'ref': 'folk', 'q': 'Why? 为什么去？', 'g': '去帮忙', 'gl': '不定式表目的', 'ps': [51, 52]}]},
  marks=[[['under', [1]], ['box', [3]]], [], [['box', [27, 28, 29]]], [], [['under', [47]], ['box', [51]]]],
  actors={'chopin': ['us', [2], 'us (Wenwen’s family)'], 'bal': ['grandpa', [0], 'Grandpa'], 'folk': ['ah', [10, 11, 12], 'home again']},
  routes={'chopin': {2: 'us', 40: 'us'}, 'bal': {0: 'Grandpa', 14: 'Mum', 21: 'Grandma', 23: 'my aunt', 26: 'my uncle', 46: 'my parents'}, 'folk': {11: 'home again', 12: 'home again', 33: 'the kitchen'}})
# ── 第 4 段：分享零食、讲学校的事，开饭前问“我能帮忙吗”
P['p4'] = dict(no=4, sent=[[0, 9], [10, 21], [22, 32], [33, 41]],
  chunks=[[0, 1, 2], R(3, 6), [7, 8, 9], R(10, 13), [14, 15, 16], [17, 18, 19], [20, 21], [22, 23, 24], [25, 26], R(27, 30), [31, 32], R(33, 36), [37, 38], [39, 40, 41]],
  refs={'chopin': [[3, 4], [10], [27], [37], [40]], 'bal': [[1], [7], [9], [15, 16], [19], [22]], 'folk': [[5, 6], [12, 13]]},
  note={'could': ['Could', '/kʊd/', 'aux.', '能否……（更客气的请求）'], 'you': ['you', '/juː/', 'pron.', '你（外公）'], 'bring': ['bring', '/brɪŋ/', 'v.', '带来'], 'wenwen': ['Wenwen', 'Wenwen（拼音）', 'n.', '文文'],
        'her': ['her', '/hɜː/', 'pron.', '她的（文文的）'], 'snacks1': ['favourite snacks', '/ˈfeɪvərɪt snæks/', 'n.', '最喜欢的零食'], 'grandma': ['Grandma', '/ˈɡrænmɑː/', 'n.', '外婆'],
        'asked': ['asked', '/ɑːskt/', 'v.', '请求；问（ask 的过去式）'], 'grandpa': ['Grandpa', '/ˈɡrænpɑː/', 'n.', '外公'], 'i': ['I', '/aɪ/', 'pron.', '我（文文）'], 'shared': ['shared', '/ʃeəd/', 'v.', '分享（share 的过去式）'],
        'snacks2': ['the snacks', '/ðə snæks/', 'n.', '那些零食'], 'cousin': ['with my cousin', '/wɪð maɪ ˈkʌzn/', 'phr.', '和我的表弟（妹）'], 'and': ['and', '/ænd/', 'conj.', '并且'], 'told': ['told', '/təʊld/', 'v.', '告诉（tell 的过去式）'],
        'grandpa2': ['Grandpa', '/ˈɡrænpɑː/', 'n.', '外公'], 'aboutsch': ['about school', '/əˈbaʊt skuːl/', 'phr.', '关于学校的事'], 'he': ['He', '/hiː/', 'pron.', '他（外公）'], 'happy': ['was happy', '/wɒz ˈhæpi/', 'phr.', '很高兴'],
        'hear': ['to hear', '/tə hɪə/', 'phr.', '听到（而高兴）'], 'doing': ['was doing well', '/wɒz ˈduːɪŋ wel/', 'v.', '（学习）表现得好'], 'atsch': ['at school', '/ət skuːl/', 'phr.', '在学校'], 'when': ['When', '/wen/', 'conj.', '当……的时候'],
        'ready': ['dinner was ready', '/ˈdɪnə wɒz ˈredi/', 'phr.', '晚饭准备好了'], 'can': ['Can I', '/kæn aɪ/', 'phr.', '我可以……吗？（主动提出帮忙）'], 'help': ['help', '/help/', 'v.', '帮忙']},
  noteOf=expand({'could': [0], 'you': [1], 'bring': [2], 'wenwen': [3], 'her': [4], 'snacks1': [5, 6], 'grandma': [7], 'asked': [8, 38], 'grandpa': [9], 'i': [10, 27, 37], 'shared': [11], 'snacks2': [12, 13], 'cousin': (14, 16), 'and': [17], 'told': [18],
                 'grandpa2': [19], 'aboutsch': [20, 21], 'he': [22], 'happy': [23, 24], 'hear': [25, 26], 'doing': (28, 30), 'atsch': [31, 32], 'when': [33], 'ready': (34, 36), 'can': [39, 40], 'help': [41]}),
  anat={0: [
    {'id': 'could', 'parts': [['Could you', 'bal'], [' bring', 'ink']], 'kind': 'trunk', 'ref': 'bal', 'g': '你能带……吗', 'gl': 'Could + 主语 + 动词原形（礼貌请求）', 'ps': [0, 1, 2]},
    {'id': 'who', 'parts': [['Wenwen', 'chopin']], 'kind': 'mod', 'head': 'could', 'ref': 'chopin', 'q': 'To whom? 给谁？', 'g': '给文文', 'gl': '间接宾语', 'ps': [3]},
    {'id': 'what', 'parts': [['her favourite snacks?”', 'folk']], 'kind': 'mod', 'head': 'could', 'ref': 'folk', 'q': 'What? 带什么？', 'g': '她最喜欢的零食', 'gl': '直接宾语', 'ps': R(4, 6)},
    {'id': 'ask', 'parts': [['Grandma asked Grandpa.', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '外婆问外公', 'gl': '主语 + asked + 对象（引述）', 'ps': R(7, 9)}],
   3: [
    {'id': 'when', 'parts': [['When dinner was ready,', 'ink']], 'kind': 'next', 'ref': 'folk', 'g': '晚饭准备好的时候', 'gl': '时间状语从句（一般过去时）', 'q': 'When? 什么时候？', 'ps': R(33, 36)},
    {'id': 'asked', 'parts': [['I', 'chopin'], [' asked,', 'ink']], 'kind': 'trunk', 'ref': 'chopin', 'g': '我问', 'gl': '主语 + 谓语（ask 的过去式）', 'ps': [37, 38]},
    {'id': 'quote', 'parts': [['“Can I help?”', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '“我可以帮忙吗？”', 'gl': 'Can I …? 主动提出帮忙、询问许可', 'ps': R(39, 41)}]},
  marks=[[['box', [0, 1]], ['under', [2]]], [['under', [11]], ['under', [18]]], [['under', [23]], ['box', [25, 26]]], [['under', [35]], ['under', [38]], ['box', [39, 40]]]],
  actors={'chopin': ['i', [10], 'I (Wenwen)'], 'bal': ['grandma', [7], 'Grandma'], 'folk': ['snacks1', [5, 6], 'favourite snacks']},
  routes={'chopin': {3: 'Wenwen', 10: 'I', 37: 'I', 39: 'Can I help?', 40: 'Can I help?', 41: 'Can I help?'}, 'bal': {0: 'Could you…?', 1: 'Could you…?', 7: 'Grandma', 9: 'Grandpa', 16: 'my cousin', 19: 'Grandpa'}, 'folk': {5: 'favourite snacks', 6: 'favourite snacks', 13: 'the snacks'}})
# ── 第 5 段：摆桌子、吃饭、“家的味道”
P['p5'] = dict(no=5, sent=[[0, 6], [7, 13], [14, 21], [22, 36]],
  chunks=[R(0, 4), [5, 6], [7, 8, 9], R(10, 13), R(14, 17), [18, 19], [20, 21], [22, 23, 24], R(25, 28), [29, 30, 31], R(32, 36)],
  refs={'chopin': [[0], [7], [28], [32]], 'bal': [[5], [20, 21], [25, 26]], 'folk': [[12, 13], R(15, 19)]},
  note={'you': ['You', '/juː/', 'pron.', '你（文文）'], 'can': ['can', '/kæn/', 'aux.', '可以（表示允许）'], 'set': ['set the table', '/set ðə ˈteɪbl/', 'phr.', '摆餐具'], 'dadsaid': ['Dad said', '/dæd sed/', 'v.', '爸爸说（say 的过去式）'],
        'we': ['we', '/wiː/', 'pron.', '我们（一家人）'], 'then': ['then', '/ðen/', 'adv.', '然后'], 'enjoyed': ['enjoyed', '/ɪnˈdʒɔɪd/', 'v.', '享用（enjoy 的过去式）'], 'food': ['all the delicious food', '/ɔːl ðə dɪˈlɪʃəs fuːd/', 'n.', '所有美味的食物'],
        'mm': ['Mm', '/m/', 'interj.', '嗯（满足的语气）'], 'taste': ['the familiar taste of home', '/ðə fəˈmɪliə teɪst əv həʊm/', 'n.', '家的熟悉味道'], 'mumsaid': ['said Mum', '/sed mʌm/', 'v.', '妈妈说（say 的过去式）'],
        'during': ['During the dinner', '/ˈdjʊərɪŋ ðə ˈdɪnə/', 'phr.', '在晚饭期间'], 'uncle': ['my uncle', '/maɪ ˈʌŋkl/', 'n.', '我的舅舅'], 'told': ['told', '/təʊld/', 'v.', '讲给……听（tell 的过去式）'], 'us': ['us', '/ʌs/', 'pron.', '我们（we 的宾格）'],
        'jokes': ['some jokes', '/sʌm dʒəʊks/', 'n.', '一些笑话'], 'and': ['and', '/ænd/', 'conj.', '并且'], 'had': ['had a good laugh', '/hæd ə ɡʊd lɑːf/', 'phr.', '痛痛快快笑了一场']},
  noteOf=expand({'you': [0], 'can': [1], 'set': (2, 4), 'dadsaid': [5, 6], 'we': [7, 32], 'then': [8], 'enjoyed': [9], 'food': (10, 13), 'mm': [14], 'taste': (15, 19), 'mumsaid': [20, 21], 'during': (22, 24), 'uncle': [25, 26], 'told': [27], 'us': [28],
                 'jokes': [29, 30], 'and': [31], 'had': (33, 36)}),
  anat={0: [
    {'id': 'can', 'parts': [['“You', 'chopin'], [' can set the table,”', 'ink']], 'kind': 'trunk', 'ref': 'chopin', 'g': '“你可以摆餐具。”', 'gl': 'can 表示允许（回应 Can I help?）', 'ps': R(0, 4)},
    {'id': 'dadsaid', 'parts': [['Dad said.', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '爸爸说', 'gl': '主语 + said（过去式）', 'ps': [5, 6]}],
   3: [
    {'id': 'during', 'parts': [['During the dinner,', 'ink']], 'kind': 'next', 'g': '在晚饭期间', 'gl': '时间状语', 'q': 'When? 什么时候？', 'ps': R(22, 24)},
    {'id': 'told', 'parts': [['my uncle', 'bal'], [' told ', 'ink'], ['us', 'chopin'], [' some jokes', 'folk']], 'kind': 'trunk', 'ref': 'bal', 'g': '舅舅给我们讲了些笑话', 'gl': 'tell sb. sth.（双宾语 · 一般过去时）', 'ps': R(25, 30)},
    {'id': 'and', 'parts': [['and we had a good laugh.', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '我们痛痛快快笑了一场', 'gl': '并列句 · have a good laugh', 'ps': R(31, 36)}]},
  marks=[[['box', [1]], ['under', [2]]], [['under', [9]]], [], [['under', [27]], ['under', [33]]]],
  actors={'chopin': ['we', [7], 'We'], 'bal': ['dadsaid', [5, 6], 'Dad'], 'folk': ['taste', R(15, 19), 'the taste of home']},
  routes={'chopin': {0: 'You', 7: 'We', 28: 'us', 32: 'we'}, 'bal': {5: 'Dad', 21: 'Mum', 25: 'my uncle', 26: 'my uncle'}, 'folk': {12: 'delicious food', 13: 'delicious food', 17: 'taste of home', 19: 'taste of home'}})
# ── 第 6 段：离开时外婆问“你们会常回家吗”，妈妈含泪点头
P['p6'] = dict(no=6, sent=[[0, 19], [20, 26]],
  chunks=[[0, 1, 2], R(3, 6), [7, 8], [9, 10], [11, 12, 13], [14, 15], [16, 17], [18, 19], [20, 21], R(22, 26)],
  refs={'chopin': [[4], [9, 10], [13]], 'bal': [[7], [15], [20, 21], [25]], 'folk': [[16, 17], R(23, 26)]},
  note={'later': ['Several days later', '/ˈsevrəl deɪz ˈleɪtə/', 'phr.', '几天之后'], 'when': ['when', '/wen/', 'conj.', '当……的时候'], 'we': ['we', '/wiː/', 'pron.', '我们（我和爸爸妈妈）'], 'leaving': ['were leaving', '/wɜː ˈliːvɪŋ/', 'v.', '正要离开（过去进行时）'],
        'grandma': ['Grandma', '/ˈɡrænmɑː/', 'n.', '外婆'], 'held': ['held', '/held/', 'v.', '握住（hold 的过去式）'], 'hands': ['my hands', '/maɪ hændz/', 'n.', '我的双手'], 'and': ['and', '/ænd/', 'conj.', '并且'],
        'asked': ['asked', '/ɑːskt/', 'v.', '问（ask 的过去式）'], 'us': ['us', '/ʌs/', 'pron.', '我们（we 的宾格）'], 'will': ['Will', '/wɪl/', 'aux.', '会……吗？（询问意愿）'], 'you': ['you', '/juː/', 'pron.', '你们（我们一家）'],
        'come': ['come home', '/kʌm həʊm/', 'phr.', '回家'], 'often': ['more often', '/mɔːr ˈɒfn/', 'adv.', '更经常'], 'mum': ['Mum', '/mʌm/', 'n.', '妈妈'], 'nodded': ['nodded', '/ˈnɒdɪd/', 'v.', '点头（nod 的过去式）'],
        'tears': ['with tears in her eyes', '/wɪð tɪəz ɪn hɜː aɪz/', 'phr.', '眼里含着泪水']},
  noteOf=expand({'later': (0, 2), 'when': [3], 'we': [4], 'leaving': [5, 6], 'grandma': [7], 'held': [8], 'hands': [9, 10], 'and': [11], 'asked': [12], 'us': [13], 'will': [14], 'you': [15], 'come': [16, 17], 'often': [18, 19], 'mum': [20], 'nodded': [21], 'tears': (22, 26)}),
  anat={0: [
    {'id': 'when', 'parts': [['Several days later when we were leaving,', 'ink']], 'kind': 'next', 'ref': 'chopin', 'g': '几天后我们要走的时候', 'gl': '时间状语 + when 从句（过去进行时）', 'q': 'When? 什么时候？', 'ps': R(0, 6)},
    {'id': 'held', 'parts': [['Grandma', 'bal'], [' held ', 'ink'], ['my hands', 'chopin']], 'kind': 'trunk', 'ref': 'bal', 'g': '外婆握住了我的手', 'gl': '主语 + 谓语 + 宾语（一般过去时）', 'ps': R(7, 10)},
    {'id': 'asked', 'parts': [['and asked us,', 'ink']], 'kind': 'trunk', 'g': '并问我们', 'gl': '并列谓语 · asked', 'ps': R(11, 13)},
    {'id': 'quote', 'parts': [['“Will you come home more often?”', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '“你们能常回家吗？”', 'gl': 'Will you …? 询问、请求', 'ps': R(14, 19)}],
   1: [
    {'id': 'mum', 'parts': [['Mum nodded,', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '妈妈点了点头', 'gl': '主语 + 谓语（nod 的过去式）', 'ps': [20, 21]},
    {'id': 'with', 'parts': [['with tears in her eyes.', 'folk']], 'kind': 'mod', 'head': 'mum', 'ref': 'folk', 'q': 'How? 怎样点头的？', 'g': '眼里含着泪', 'gl': 'with + 名词 + 介词短语（伴随状语）', 'ps': R(22, 26)}]},
  marks=[[['under', [8]], ['under', [12]], ['box', [14, 15]]], [['under', [21]], ['box', [22, 23]]]],
  actors={'chopin': ['we', [4], 'we (Wenwen’s family)'], 'bal': ['grandma', [7], 'Grandma'], 'folk': ['come', [16, 17], 'come home']},
  routes={'chopin': {4: 'we', 9: 'my hands', 10: 'my hands', 13: 'us'}, 'bal': {7: 'Grandma', 15: 'you', 20: 'Mum'}, 'folk': {16: 'come home', 17: 'come home', 23: 'tears in her eyes', 24: 'tears in her eyes', 25: 'tears in her eyes', 26: 'tears in her eyes'}})
