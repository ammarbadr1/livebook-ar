"""Per-paragraph data, 七上 Unit 3 Section B (Peter's reply to Flora: My School)."""
def expand(m):
    out = {}
    for k, v in m.items():
        idx = list(range(v[0], v[1] + 1)) if isinstance(v, tuple) else v
        for i in idx: out[i] = k
    return out
R = lambda a, b: list(range(a, b + 1))
P = {}
# ── 第 1 段：谢谢来信；我的新学校很棒、很美，有许多现代的楼
P['p1'] = dict(no=1, sent=[[0, 3], [4, 12], [13, 15], [16, 20]],
  chunks=[[0, 1], [2, 3], [4, 5], [6, 7], [8, 9, 10], [11, 12], [13, 14, 15], [16, 17], [18, 19, 20]],
  refs={'chopin': [R(8, 10), [13]], 'folk': [R(18, 20)]},
  note={'thanks': ['Thanks for', '/θæŋks fə/', 'phr.', '谢谢……、为……感谢'], 'email': ['your email', '/jɔːr ˈiːmeɪl/', 'n.', '你的电子邮件'],
        'toanswer': ['To answer', '/tu ˈɑːnsə/', 'v.', '为了回答（不定式）'], 'question': ['your question', '/jɔː ˈkwestʃən/', 'n.', '你的问题'],
        'school': ['my new school', '/maɪ njuː skuːl/', 'n.', '我的新学校'], 'is': ['is', '/ɪz/', 'v.', '是'], 'great': ['great', '/ɡreɪt/', 'adj.', '很棒的'],
        'its': ['It’s', '/ɪts/', 'phr.', '它是（it is）'], 'beautiful': ['very beautiful', '/ˈveri ˈbjuːtɪfl/', 'adj.', '非常美丽的'],
        'thereare': ['There are', '/ðeər ɑː/', 'phr.', '有（there be）'], 'buildings': ['many modern buildings', '/ˈmeni ˈmɒdn ˈbɪldɪŋz/', 'n.', '许多现代的楼']},
  noteOf=expand({'thanks': [0, 1], 'email': [2, 3], 'toanswer': [4, 5], 'question': [6, 7], 'school': (8, 10), 'is': [11], 'great': [12], 'its': [13], 'beautiful': [14, 15], 'thereare': [16, 17], 'buildings': (18, 20)}),
  marks=[[], [['box', [4, 5]]], [], [['box', [16, 17]]]],
  actors={'chopin': ['school', R(8, 10), 'my new school'], 'folk': ['buildings', R(18, 20), 'many modern buildings']},
  routes={'bal': {i: 'Thanks for your email' for i in R(0, 3)}, 'chopin': {i: 'my new school' for i in R(8, 10)},
          'folk': {14: 'very beautiful', 15: 'very beautiful', **{i: 'many modern buildings' for i in R(18, 20)}}})
# ── 第 2 段：操场——紧挨着教师楼；早上一起做操；每周一升旗
P['p2'] = dict(no=2, sent=[[0, 9], [10, 21], [22, 23], [24, 30], [31, 38]],
  chunks=[[0, 1], [2, 3, 4], [5, 6], [7, 8, 9], [10, 11, 12], [13, 14], [15, 16, 17], [18], [19, 20, 21], [22, 23], [24, 25], [26, 27], [28, 29, 30], [31, 32], [33, 34], [35, 36], [37, 38]],
  refs={'chopin': [[2, 3, 4], [14], [30]], 'bal': [R(10, 12), [26]], 'folk': [[7, 8, 9], [28, 29]]},
  note={'theres': ['There’s', '/ðeəz/', 'phr.', '有（there is）'], 'field': ['a large sports field', '/ə lɑːdʒ spɔːts fiːld/', 'n.', '一个大操场'],
        'nextto': ['next to', '/nekst tə/', 'prep.', '紧挨着、在……旁边'], 'tch': ['the teachers’ building', '/ðə ˈtiːtʃəz ˈbɪldɪŋ/', 'n.', '教师楼'],
        'students': ['All the students', '/ɔːl ðə ˈstjuːdnts/', 'n.', '所有的学生'], 'go': ['go', '/ɡəʊ/', 'v.', '去'], 'there1': ['there', '/ðeə/', 'adv.', '那里（操场）'],
        'and': ['and', '/ænd/', 'conj.', '并且'], 'doex': ['do exercises', '/duː ˈeksəsaɪzɪz/', 'phr.', '做操、锻炼'], 'together': ['together', '/təˈɡeðə/', 'adv.', '一起'],
        'morning': ['in the morning', '/ɪn ðə ˈmɔːnɪŋ/', 'phr.', '在早上'], 'its1': ['It’s', '/ɪts/', 'phr.', '那真是（it is）'], 'amazing': ['amazing', '/əˈmeɪzɪŋ/', 'adj.', '令人惊叹的'],
        'monday': ['Every Monday', '/ˈevri ˈmʌndeɪ/', 'phr.', '每个星期一'], 'we': ['we', '/wiː/', 'pron.', '我们（全校学生）'], 'raise': ['raise the flag', '/reɪz ðə flæɡ/', 'phr.', '升旗'],
        'there2': ['there', '/ðeə/', 'adv.', '在那里（操场）'], 'its2': ['It’s', '/ɪts/', 'phr.', '这是（it is）'], 'way': ['a special way', '/ə ˈspeʃl weɪ/', 'n.', '一种特别的方式'],
        'start': ['to start the week', '/tə stɑːt ðə wiːk/', 'phr.', '开始一周']},
  noteOf=expand({'theres': [0], 'field': (1, 4), 'nextto': [5, 6], 'tch': (7, 9), 'students': (10, 12), 'go': [13], 'there1': [14], 'and': [15], 'doex': [16, 17], 'together': [18],
                 'morning': (19, 21), 'its1': [22], 'amazing': [23], 'monday': [24, 25], 'we': [26], 'raise': (27, 29), 'there2': [30], 'its2': [31], 'way': (32, 34), 'start': (35, 38)}),
  anat={0: [
    {'id': 'theres', 'parts': [['There’s a large sports field', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '有一个大操场', 'gl': 'there be 句型：There’s = There is', 'ps': R(0, 4)},
    {'id': 'next', 'parts': [['next to the teachers’ building.', 'folk']], 'kind': 'mod', 'head': 'theres', 'ref': 'folk', 'q': 'Where? 在哪儿？', 'g': '紧挨着教师楼', 'gl': '地点状语（介词短语 next to …）', 'ps': R(5, 9)}],
        1: [
    {'id': 'stu', 'parts': [['All the students', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '所有的学生', 'gl': '主语', 'ps': R(10, 12)},
    {'id': 'go', 'parts': [['go there and do exercises', 'ink']], 'kind': 'trunk', 'g': '去那里做操', 'gl': '两个并列的谓语（and 连接）', 'ps': R(13, 17)},
    {'id': 'tog', 'parts': [['together', 'ink']], 'kind': 'mod', 'head': 'go', 'q': 'How? 怎样？', 'g': '一起', 'gl': '方式状语', 'ps': [18]},
    {'id': 'morn', 'parts': [['in the morning.', 'chopin']], 'kind': 'mod', 'head': 'go', 'ref': 'chopin', 'q': 'When? 什么时候？', 'g': '在早上', 'gl': '时间状语（介词短语 in the morning）', 'ps': R(19, 21)}]},
  marks=[[['box', [5, 6]]], [['under', R(19, 21)]], [], [['under', [24, 25]]], []],
  actors={'chopin': ['field', R(2, 4), 'a large sports field'], 'bal': ['students', R(10, 12), 'All the students'], 'folk': ['tch', R(7, 9), 'the teachers’ building']},
  routes={'chopin': {**{i: 'a large sports field' for i in R(1, 4)}, **{i: 'in the morning' for i in R(19, 21)}},
          'bal': {**{i: 'All the students' for i in R(10, 12)}, 16: 'do exercises together', 17: 'do exercises together', 18: 'do exercises together'},
          'folk': {**{i: 'next to the teachers’ building' for i in R(5, 9)}, **{i: 'raise the flag' for i in R(27, 29)}}})
# ── 第 3 段：教学楼在操场后面；教室又大又干净；每周换座位，这周坐在 Han Lin 旁边
P['p3'] = dict(no=3, sent=[[0, 7], [8, 16], [17, 20], [21, 25], [26, 36]],
  chunks=[[0, 1, 2], [3, 4], R(5, 7), [8, 9], R(10, 13), R(14, 16), R(17, 20), [21, 22], R(23, 25), [26, 27], [28, 29], [30, 31], R(32, 34), [35, 36]],
  refs={'folk': [R(1, 2)], 'chopin': [R(6, 7)], 'bal': [[8], [23], [28], R(35, 36)]},
  note={'cbl': ['The classroom building', '/ðə ˈklɑːsruːm ˈbɪldɪŋ/', 'n.', '教学楼'], 'is': ['is', '/ɪz/', 'v.', '是、在'], 'behind': ['behind', '/bɪˈhaɪnd/', 'prep.', '在……后面'],
        'field': ['the sports field', '/ðə spɔːts fiːld/', 'n.', '操场'], 'we1': ['We', '/wiː/', 'pron.', '我们（全班同学）'], 'spend': ['spend', '/spend/', 'v.', '度过、花（时间）'],
        'most': ['most of the time', '/məʊst əv ðə taɪm/', 'phr.', '大部分时间'], 'inc': ['in our classroom', '/ɪn ˈaʊə ˈklɑːsruːm/', 'phr.', '在我们的教室里'],
        'its': ['It’s', '/ɪts/', 'phr.', '它是（it is）'], 'bigclean': ['big and clean', '/bɪɡ ənd kliːn/', 'adj.', '又大又干净'],
        'everyweek': ['Every week', '/ˈevri wiːk/', 'phr.', '每周'], 'we2': ['we', '/wiː/', 'pron.', '我们'], 'change': ['change seats', '/tʃeɪndʒ siːts/', 'phr.', '换座位'],
        'thisweek': ['This week', '/ðɪs wiːk/', 'phr.', '这周'], 'i': ['I', '/aɪ/', 'pron.', '我（Peter）'], 'sit': ['sit', '/sɪt/', 'v.', '坐'], 'nextto': ['next to', '/nekst tə/', 'prep.', '紧挨着'],
        'friend': ['my best friend', '/maɪ best frend/', 'n.', '我最好的朋友'], 'han': ['Han Lin', '/hɑːn lɪn/', 'n.', 'Han Lin（人名）']},
  noteOf=expand({'cbl': (0, 2), 'is': [3], 'behind': [4], 'field': (5, 7), 'we1': [8], 'spend': [9], 'most': (10, 13), 'inc': (14, 16), 'its': [17], 'bigclean': (18, 20),
                 'everyweek': [21, 22], 'we2': [23], 'change': [24, 25], 'thisweek': [26, 27], 'i': [28], 'sit': [29], 'nextto': [30, 31], 'friend': (32, 34), 'han': [35, 36]}),
  marks=[[['box', [4]]], [], [], [['under', [21, 22]]], [['under', [26, 27]], ['box', [30, 31]]]],
  actors={'folk': ['cbl', R(0, 2), 'The classroom building'], 'chopin': ['field', R(5, 7), 'the sports field'], 'bal': ['i', [28], 'I']},
  routes={'folk': {i: 'behind the sports field' for i in R(4, 7)}, 'chopin': {**{i: 'in our classroom' for i in R(14, 16)}, **{i: 'big and clean' for i in R(18, 20)}},
          'bal': {24: 'change seats', 25: 'change seats', **{i: 'next to my best friend' for i in R(30, 34)}}})
# ── 第 4 段：食堂在操场对面；最喜欢的地方，因为吃的种类多；饺子；问 Flora
P['p4'] = dict(no=4, sent=[[0, 8], [9, 19], [20, 25], [26, 29], [30, 33]],
  chunks=[[0, 1, 2], [3, 4, 5], R(6, 8), R(9, 12), [13, 14, 15], R(16, 19), [20, 21], R(22, 25), [26, 27], [28, 29], R(30, 33)],
  refs={'folk': [R(1, 2)], 'chopin': [R(7, 8), R(10, 12)], 'bal': [[20]]},
  note={'dh': ['The dining hall', '/ðə ˈdaɪnɪŋ hɔːl/', 'n.', '食堂'], 'is': ['is', '/ɪz/', 'v.', '是、在'], 'across': ['across from', '/əˈkrɒs frəm/', 'prep.', '在……对面'],
        'field': ['the sports field', '/ðə spɔːts fiːld/', 'n.', '操场'], 'its': ['It’s', '/ɪts/', 'phr.', '它是（it is）'], 'place': ['my favourite place', '/maɪ ˈfeɪvərɪt pleɪs/', 'n.', '我最喜欢的地方'],
        'because': ['because', '/bɪˈkɒz/', 'conj.', '因为'], 'thereare': ['there are', '/ðeər ɑː/', 'phr.', '有（there be）'], 'kinds': ['many kinds of food', '/ˈmeni kaɪndz əv fuːd/', 'n.', '许多种食物'],
        'i': ['I', '/aɪ/', 'pron.', '我（Peter）'], 'love': ['love', '/lʌv/', 'v.', '喜爱'], 'chinese': ['the Chinese food', '/ðə ˌtʃaɪˈniːz fuːd/', 'n.', '中餐'], 'there': ['there', '/ðeə/', 'adv.', '那里（食堂）'],
        'they': ['They', '/ðeɪ/', 'pron.', '他们（食堂的师傅）'], 'make': ['make', '/meɪk/', 'v.', '做'], 'jiaozi': ['delicious jiaozi', '/dɪˈlɪʃəs/ jiǎozi', 'n.', '美味的饺子'],
        'howabout': ['How about your school?', '/haʊ əˈbaʊt jɔː skuːl/', 'phr.', '你的学校怎么样？']},
  noteOf=expand({'dh': (0, 2), 'is': [3], 'across': [4, 5], 'field': (6, 8), 'its': [9], 'place': (10, 12), 'because': [13], 'thereare': [14, 15], 'kinds': (16, 19),
                 'i': [20], 'love': [21], 'chinese': (22, 24), 'there': [25], 'they': [26], 'make': [27], 'jiaozi': [28, 29], 'howabout': (30, 33)}),
  anat={1: [
    {'id': 'its', 'parts': [['It’s my favourite place', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '它是我最喜欢的地方', 'gl': '主语 + 系动词 + 表语（It 指食堂）', 'ps': R(9, 12)},
    {'id': 'bec', 'parts': [['because there are many kinds of food.', 'folk']], 'kind': 'mod', 'head': 'its', 'ref': 'folk', 'q': 'Why? 为什么？', 'g': '因为那里有许多种食物', 'gl': '原因状语从句（because 引导；从句是 there be 句型）', 'ps': R(13, 19)}]},
  marks=[[['box', [4, 5]]], [['under', [13]]], [], [], []],
  actors={'folk': ['dh', R(0, 2), 'The dining hall'], 'chopin': ['place', R(10, 12), 'my favourite place'], 'bal': ['i', [20], 'I']},
  routes={'folk': {**{i: 'across from the sports field' for i in R(4, 8)}, 28: 'delicious jiaozi', 29: 'delicious jiaozi'},
          'chopin': {**{i: 'my favourite place' for i in R(10, 12)}, **{i: 'many kinds of food' for i in R(16, 19)}}, 'bal': {i: 'How about your school?' for i in R(30, 33)}})
