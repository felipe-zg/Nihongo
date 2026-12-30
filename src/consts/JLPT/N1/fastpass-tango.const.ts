
export const JLPT_N1_FASTPASS_TANGO: Record<string, TangoEntry> = {
  '出' : {
    meaning: "Out・Start",
    words: [
      {
        id: 1,
        wordRuby: "出{しゅつ}現{げん}",
        connector: "する",
        meaning: "Appearance",
        components: [
          { kanji: "出", meaning: "Out" },
          { kanji: "現", meaning: "Present" }
        ],
        example: "未確認の生物がこの地域に突然{出現する}[*226*なんてない]と思っていたが、実際に複数の住民が<目撃した>[*274*となると]、単なる見間違いでは<片づけ>られない。",
        exampleMeaning: "I never thought [there was any way] an unidentified creature could suddenly {appear} in this area, but given that several residents actually <witnessed> it, it can’t simply <be dismissed> as a case of mistaken identity.",
        extraVocabulary: [
          { wordRuby: "目{もく}撃{げき}する", meaning: "To witness" },
          { wordRuby: "片{かた}づける", meaning: "To put in order・To tidy up・To deal with・To resolve something" },
        ],
      },
      {
        id: 2,
        wordRuby: "出{で}来{き}",
        meaning: "Quality・Result・Outcome",
        info: "This is the noun form related to 出来る \n出来がいい to be well-made / turn out well\n\nIt can also be read as 出来（しゅったい）meaning occurrence・completion\nThis is a more formal/literary reading.\n事件が出来する （しゅったいする） an incident occurs",
        components: [
          { kanji: "出", meaning: "Out" },
          { kanji: "来", meaning: "Come" }
        ],
        example: "新商品の{出来}[*204*については]、<期待以上>の<仕上がり>だったという声が多いが、[*227*どちらかというと]、<斬新さ>よりも<従来>の製品にはない<完成度>の高さが<評価>されているようだ。",
        exampleMeaning: "[As for the] {quality} of the new product, many people say it turned out <better than expected>. [If I had to put it one way], though, it seems that what’s being praised is less its <originality> and more its <high level of refinement>, which the <previous products> lacked.",
        extraVocabulary: [
          { wordRuby: "期{き}待{たい}以{い}上{じょう}", meaning: "Better than expected・Beyond expectations" },
          { wordRuby: "仕{し}上{あ}がり", meaning: "Finish・Completion・Finished result・how something turned out" },
          { wordRuby: "斬{ざん}新{しん}な", meaning: "Novel・Original・Innovative" },
          { wordRuby: "従{じゅう}来{らい}", meaning: "Traditional・Conventional・Previously existing" },
          { wordRuby: "完{かん}成{せい}度{ど}", meaning: "Degree of perfection・Level of completion・Quality" },
          { wordRuby: "評{ひょう}価{か}", meaning: "Evaluation・Assessment・Appraisal・Rating" },
        ]
      },
      {
        id: 3,
        wordRuby: "出{で}来{き}栄{ば}え",
        meaning: "Quality・Result・Finish・How well something turned out",
        components: [
          { kanji: "出来", meaning: "Result" },
          { kanji: "栄える", meaning: "Shine" }
        ],
        example: "長年[*37*にわたり]<伝統技法>を守り続けてきた<職人>[*225*ならでは]の<緻密な>仕事ぶりが<随所>に表れており、今回の作品の{出来栄え}はまさに<圧巻>の一言に<尽きる>。",
        exampleMeaning: "The <meticulous> <craftsmanship>, [unique to] an artisan who has spent [many] years preserving <traditional techniques>, is evident <throughout> the work, and the <quality> of this piece is nothing short of <breathtaking>.",
        extraVocabulary: [
          { wordRuby: "伝{でん}統{とう}技{ぎ}法{ほう}", meaning: "Traditional techniques" },
          { wordRuby: "職{しょく}人{にん}", meaning: "Artisan・Craftsman" },
          { wordRuby: "緻{ち}密{みつ}な", meaning: "Meticulous・Precise" },
          { wordRuby: "随{ずい}所{しょ}", meaning: "Everywhere・Throughout・various places" },
          { wordRuby: "圧{あっ}巻{かん}", meaning: "Highlight・Climax・Breathtaking・The most impressive part" },
          { wordRuby: "尽{つ}きる", meaning: "To be exhausted・To run out・To be limited・To come to an end" },
        ]
      },
      {
        id: 4,
        wordRuby: "抽{ちゅう}出{しゅつ}",
        meaning: "Extraction・Selection・filtering out",
        connector: "する",
        info: "The core idea is taking out specific things from a larger group or set.",
        components: [
          { kanji: "抽", meaning: "Pull out" },
          { kanji: "出", meaning: "Out" }
        ],
        example: "必要な情報を{抽出}[*228*しようがしまいが]、<最終的な>判断は現場の担当者に<委ねら>れるため、システム側で結果の正確性を<保証する>ことはできない。",
        exampleMeaning: "[Whether] the necessary information is {extracted} [or not], the <final> decision will <be left to> the person in charge on site, so the system cannot guarantee the accuracy of the results.",
        extraVocabulary: [
          { wordRuby: "最{さい}終{しゅう}的{てき}な", meaning: "Final・Ultimate" },
          { wordRuby: "委{ゆだ}ねる", meaning: "To entrust・To leave to someone else" },
          { wordRuby: "保{ほ}証{しょう}する", meaning: "To guarantee・To ensure" },
        ],
        important: true,
      },
      {
        id: 5,
        wordRuby: "流{りゅう}出{しゅつ}",
        meaning: "Flow out・Leak",
        components: [
          { kanji: "流", meaning: "Flow" },
          { kanji: "出", meaning: "Out" }
        ],
        example: "<機密>情報が{流出}[*228*しようがしまいが]、一度インターネット上に公開されてしまえば、完全に<削除する>ことは<事実上>不可能だ。",
        exampleMeaning: "[Whether] <confidential> information gets {leaked} [or not], once it has been made public on the internet, it is <virtually> impossible to <remove> it completely.",
        extraVocabulary: [
          { wordRuby: "機{き}密{みつ}", meaning: "Confidential・Secret" },
          { wordRuby: "削{さく}除{じょ}する", meaning: "To delete・To remove・To erase" },
          { wordRuby: "事{じ}実{じつ}上{じょう}", meaning: "In practice・Virtually・In reality・Effectively" },
        ],
        important: true,
      },
      {
        id: 6,
        wordRuby: "はみ出{だ}す",
        meaning: "Stick out・Protrude",
        components: [
          { kanji: "出す", meaning: "Out" }
        ],
        example: "会議の時間が予定を<大幅に>{はみ出した}[*230*とはいえ]、参加者全員が納得できるまで<議論>を<尽くした>ことには<意義>がある。",
        exampleMeaning: "[Although] the meeting went <well> {beyond} the scheduled time, there was <value> in <discussing> the matter <thoroughly> until everyone involved was satisfied.",
        extraVocabulary: [
          { wordRuby: "大{おお}幅{はば}に", meaning: "Significantly・Substantially・Considerably ( It is used when something changes by a large degree or amount )" },
          { wordRuby: "議{ぎ}論{ろん}", meaning: "Discussion・Debate" },
          { wordRuby: "尽{つ}くす", meaning: "To exhaust・To do something to the fullest・To devote oneself to" },
          { wordRuby: "意{い}義{ぎ}", meaning: "Meaning・Significance・Value" },
        ]
      },
      {
        id: 7,
        wordRuby: "考{かんが}え出{だ}す",
        meaning: "To start thinking about something・To come up with an idea",
        components: [
          { kanji: "考える", meaning: "Think" },
          { kanji: "出す", meaning: "Out" }
        ],
        example: "新たな<解決策>を{考え出さ}[*258*んがため]、研究チームは<既存>の理論を一から<検証し>直すことにした。",
        exampleMeaning: "[In order to] {come up with} a new <solution>, the research team decided to re-<examine> <existing> theories from the ground up.",
        extraVocabulary: [
          { wordRuby: "解{かい}決{けつ}策{さく}", meaning: "Solution・Measure・Way to solve a problem・Remedy" },
          { wordRuby: "既{き}存{ぞん}", meaning: "Existing・Pre-existing" },
          { wordRuby: "検{けん}証{しょう}する", meaning: "To verify・To examine・To check" },
        ]
      },
      {
        id: 8,
        wordRuby: "差{さ}し出{だ}す",
        meaning: "to hand/give something to someone・to hold something out・to submit・To Offer/sacrifice something",
        components: [
          { kanji: "差す", meaning: "Extend" },
          { kanji: "出す", meaning: "Out" }
        ],
        example: "周囲からの<批判>[*269*をものともせず]、彼は<被災者>に<救援物資>を{差し出し}続けた。",
        exampleMeaning: "[Undeterred by] <criticism> from those around him, he continued {offering} <relief supplies> to the <disaster victims>.",
        extraVocabulary: [
          { wordRuby: "批{ひ}判{はん}", meaning: "Criticism・Judgment・Comment" },
          { wordRuby: "被{ひ}災{さい}者{しゃ}", meaning: "Disaster victim" },
          { wordRuby: "救{きゅう}援{えん}物{ぶっ}資{し}", meaning: "Relief supplies・Aid supplies" },
        ]
      },
      {
        id: 9,
        wordRuby: "乗{の}り出{だ}す",
        meaning: "To start taking action・To get involved",
        components: [
          { kanji: "乗る", meaning: "Get on" },
          { kanji: "出す", meaning: "start" }
        ],
        example: "大学で研究を続ける[*262*かたわら]、彼は地域の<環境><保全>活動にも{乗り出した}。",
        exampleMeaning: "[While] continuing his research at the university, he also {became involved} in local <environmental> <conservation> efforts.",
        extraVocabulary: [
          { wordRuby: "環{かん}境{きょう}", meaning: "Environment" },
          { wordRuby: "保{ほ}全{ぜん}", meaning: "Conservation・Preservation" },
        ]
      },
    ]
  },
  '実' : {
    meaning: "Actual",
    words: [
      {
        id: 10,
        wordRuby: "実{じつ}に",
        meaning: "Truly・Really・Indeed",
        components: [
        { kanji: "実", meaning: "Actual" }
        ],
        example: "今回の<改修>にかかった期間は、{実に}三年[*272*といったところ]で、<決して>短期間で<成し遂げら>れたものではない。",
        exampleMeaning: "The <renovation> {indeed} took [roughly] three years, so it <certainly wasn't> something {accomplished} in a short period.",
        extraVocabulary: [
          { wordRuby: "改{かい}修{しゅう}", meaning: "Renovation・Repair・Remodeling" },
          { wordRuby: "決{けっ}して", meaning: "Never・By no means・Not at all ( mainly used with a negative expression to strongly emphasize that something will not happen / is not true under any circumstances )" },
          { wordRuby: "成{なし}遂{とげ}る", meaning: "To accomplish・To achieve・To complete" },
        ]
      },
      {
        id: 11,
        wordRuby: "実{じつ}在{ざい}",
        meaning: "Real existence・Existence in reality",
        connector: "する",
        components: [
          { kanji: "実", meaning: "Actual" },
          { kanji: "在", meaning: "Exist" }
        ],
        example: "これほど<精巧な><偽物>が存在する[*246*とは]、{実在する}<人物>の<肖像画>だと信じて疑わなかった。",
        exampleMeaning: "[I can't believe] such a <sophisticated> <fake> exists. I was convinced without a doubt that it was a <portrait> of a {real} <person>.",
        extraVocabulary: [
          { wordRuby: "精{せい}巧{こう}な", meaning: "Exquisite・Elaborate・Sophisticated" },
          { wordRuby: "人{じん}物{ぶつ}", meaning: "Person・Individual・Character・Personality" },
          { wordRuby: "偽{にせ}者{もの}", meaning: "Fake・Imitation・Counterfeit" },
          { wordRuby: "肖{しょう}像{ぞう}画{が}", meaning: "Portrait・Portrait painting" },
        ]
      },
      {
        id: 12,
        wordRuby: "実{じつ}情{じょう}",
        meaning: "The facts・The real situation・The truth of the matter",
        components: [
          { kanji: "実", meaning: "Actual" },
          { kanji: "情", meaning: "Situation" }
        ],
        example: "現場の{実情}[*268*をよそに]、<経営陣>は<さらなる>人員<削減>を決定した。",
        exampleMeaning: "[Ignoring] the {actual situation} on the ground, <management> decided to make <further> staff <cuts>.",
        extraVocabulary: [
          { wordRuby: "経{けい}営{えい}陣{じん}", meaning: "Management team・Executives" },
          { wordRuby: "更{さら}なる", meaning: "Further・Additional・Even more" },
          { wordRuby: "人{じん}員{いん}", meaning: "Staff・Personnel" },
          { wordRuby: "削{さく}減{げん}", meaning: "Reduction・Cutting・Decrease" }
        ]
      },
      {
        id: 13,
        wordRuby: "実{じっ}体{たい}",
        meaning: "actual entity・true nature・concrete reality・The real thing",
        components: [
          { kanji: "実", meaning: "Actual" },
          { kanji: "体", meaning: "Body" }
        ],
        example: "製品の{実体}を<隠した>まま販売を続ける[*246*とは]、企業[*240*としてあるまじき]<行為>だ。",
        exampleMeaning: "Continuing to sell the product while <concealing> its {true nature} [is absolutely unacceptable for] a company.",
        extraVocabulary: [
          { wordRuby: "隠{かく}す", meaning: "To hide・To conceal・To cover up" },
          { wordRuby: "行{こう}為{い}", meaning: "Action・Behavior・Conduct" }
        ]
      },
      {
        id: 14,
        wordRuby: "実{じっ}態{たい}",
        meaning: "actual situation・actual state・reality・true state of affairs",
        components: [
          { kanji: "実", meaning: "Actual" },
          { kanji: "態", meaning: "State" }
        ],
        example: "会社全体の{実態}も<深刻>だが、海外支社[*251*に至っては]、半年間ほとんど<業務>が<機能>していなかった。",
        exampleMeaning: "The {situation} throughout the company is <serious>, [but when it comes to] the overseas branch, <operations> had barely <functioned> for six months.",
        extraVocabulary: [
          { wordRuby: "深{しん}刻{こく}な", meaning: "Serious・Severe・Critical" },
          { wordRuby: "業{ぎょう}務{む}", meaning: "Business・Operations・Work" },
          { wordRuby: "機{き}能{のう}", meaning: "Function・Ability・Capability" }
        ]
      },
      {
        id: 15,
        wordRuby: "実{じっ}費{ぴ}",
        meaning: "actual costs・real expenses・out-of-pocket costs",
        components: [
          { kanji: "実", meaning: "Actual" },
          { kanji: "費", meaning: "Expense" }
        ],
        example: "今回の<研修>にかかる<交通費>は、<領収書>の提出[*250*をもって]{実費}<精算>とする。",
        exampleMeaning: "Transportation expenses for this training will be reimbursed at actual cost upon submission of the receipts.",
        extraVocabulary: [
          { wordRuby: "研{けん}修{しゅう}", meaning: "Training・Study" },
          { wordRuby: "交{こう}通{つう}費{ひ}", meaning: "Transportation expenses・Travel expenses" },
          { wordRuby: "領{りょう}収{しゅう}書{しょ}", meaning: "Receipt" },
          { wordRuby: "精{せい}算{さん}", meaning: "Settlement・Reimbursement・Adjustment" }
        ]
      },
      {
        id: 16,
        wordRuby: "真{しん}実{じつ}",
        meaning: "the truth・reality・facts",
        components: [
          { kanji: "真", meaning: "True" },
          { kanji: "実", meaning: "Actual" }
        ],
        example: "たとえ不都合な{真実}[*85*であっても]、<一片>[*236*たりとも]<隠す>ことなく<公表>しなければならない。",
        exampleMeaning: "Even if it is an inconvenient truth, not even the slightest bit of it should be concealed; it must be made public.",
        extraVocabulary: [
          { wordRuby: "一{いっ}片{ぺん}", meaning: "A piece・A bit・A fragment・A slice" },
          { wordRuby: "隠{かく}す", meaning: "To hide・To conceal・To cover up・To keep secret" },
          { wordRuby: "公{こう}表{ひょう}する", meaning: "To make public・To announce" }
        ]
      },
      {
        id: 17,
        wordRuby: "誠{せい}実{じつ}な",
        meaning: "Sincere・Honest・Truthful",
        components: [
          { kanji: "誠", meaning: "Sincerity" },
          { kanji: "実", meaning: "Actual" }
        ],
        example: "この複雑な<案件>を任せられる人材[*239*をおいて他にない]と判断し、彼に<交渉>を<一任>した。",
        exampleMeaning: "We determined that there was [no one other than him] we could entrust with this complicated <matter>, so we left the <negotiations> entirely to him.",
        extraVocabulary: [
          { wordRuby: "案{あん}件{けん}", meaning: "Matter・Case・Project・Business deal" },
          { wordRuby: "交{こう}渉{しょう}", meaning: "Negotiation・Bargaining" },
          { wordRuby: "一{いち}任{にん}する", meaning: "To entrust entirely・To leave entirely to someone else・To give someone full authority" }
        ]
      },
      {
        id: 18,
        wordRuby: "如{にょ}実{じつ}に",
        meaning: "vividly・clearly・faithfully・exactly as it really is・Just as it is",
        components: [
          { kanji: "如", meaning: "As・like" },
          { kanji: "実", meaning: "Actual" }
        ],
        example: "売上の<落ち込み>が{如実に}表れている<旧店舗>[*241*にひきかえ]、<新店舗>は開業以来、<客足>が<途切れる>ことがない。",
        exampleMeaning: "[In contrast to] the old store, where the decline in sales is clearly evident, the new store has had a steady stream of customers since opening.",
        extraVocabulary: [
          { wordRuby: "落{お}ち込{こ}む", meaning: "To fall into a slump・To decline・To be depressed" },
          { wordRuby: "旧{きゅう}店{てん}舗{ぽ}", meaning: "Old store location・Former store" },
          { wordRuby: "新{しん}店{てん}舗{ぽ}", meaning: "New store location・New store" },
          { wordRuby: "客{きゃく}足{あし}", meaning: "Customer traffic・Number of customers coming to a store" },
          { wordRuby: "途{と}切{ぎ}れる", meaning: "To be interrupted・To be cut off・To stop temporarily" }
        ]
      },
    ],
  },
  '合' : {
    meaning: "Match・Fit・Join",
    words: [
      {
        id: 19,
        wordRuby: "合{がっ}致{ち}",
        meaning: "Match・Correspond・Coincide・Be in agreement",
        connector: "する",
        info: "Two things fit or agree with each other.",
        components: [
          { kanji: "合", meaning: "Match" },
          { kanji: "致", meaning: "Reach" }
        ],
        example: "<双方>の<主張>が完全に{合致}[*234*すればこそ]、今回の<合意>に<至る>ことができたのである。",
        exampleMeaning: "It was [precisely because] <both sides>' <positions> were completely {in agreement} that they were able to <reach> this <agreement>.",
        extraVocabulary: [
          { wordRuby: "双{そう}方{ほう}", meaning: "Both sides・Both parties" },
          { wordRuby: "主{しゅ}張{ちょう}", meaning: "Claim・Assertion・Argument・Position" },
          { wordRuby: "合{ごう}意{い}", meaning: "Agreement・Consensus・Mutual agreement" },
          { wordRuby: "至{いた}る", meaning: "To reach・To arrive at・To lead to・To result in" }
        ]
      },
      {
        id: 20,
        wordRuby: "合{がっ}併{ぺい}",
        meaning: "Merger・Consolidation",
        connector: "する",
        info: "Two or more separate organizations, companies, municipalities, etc. become one.",
        components: [
          { kanji: "合", meaning: "Match" },
          { kanji: "併", meaning: "Combine" }
        ],
        example: "両社が{合併する}[*265*とあっては]、<従業員>の<配置>や<待遇>についても大幅な見直しが必要になるだろう。",
        exampleMeaning: "[Given that] the two companies are {merging}, there will likely need to be major revisions to <employee> <assignments> and <working conditions>.",
        extraVocabulary: [
          { wordRuby: "従{じゅう}業{ぎょう}員{いん}", meaning: "Employee・Staff member" },
          { wordRuby: "配{はい}置{ち}", meaning: "Assignment・Deployment・Placement ( The act of putting people or things in particular positions/locations )" },
          { wordRuby: "待{たい}遇{ぐう}", meaning: "Treatment・Working conditions・Salary and benefits・Employment conditions・Benefits" }
        ]
      },
      {
        id: 21,
        wordRuby: "合{ごう}理{り}的{てき}な",
        meaning: "rational・logical・reasonable・efficient",
        components: [
          { kanji: "合理", meaning: "rationality" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "その判断が{合理的}[*230*とはいえ]、長年現場を支えてきた<職員>の意見を<無視して>よいこと[にはならない]。",
        exampleMeaning: "[Although] the decision may be {rational}, that doesn't mean the opinions of <employees> who have supported the workplace for years can simply be <ignored>.",
        extraVocabulary: [
          { wordRuby: "判{はん}断{だん}", meaning: "Decision・Judgment" },
          { wordRuby: "職{しょく}員{いん}", meaning: "Employee・Staff member" },
          { wordRuby: "無{む}視{し}する", meaning: "To ignore・To disregard・To overlook" }
        ]
      },
      {
        id: 22,
        wordRuby: "結{けつ}合{ごう}",
        meaning: "Combination・Joining・Connection・Bonding",
        connector: "する",
        info: "Two or more things that were separate become connected or joined together.",
        components: [
          { kanji: "結", meaning: "Bind" },
          { kanji: "合", meaning: "Match" }
        ],
        example: "<複数>のデータベースの{結合}[*263*なくして]、このシステムの<一元><管理>を<実現する>ことはできない。",
        exampleMeaning: "[Without] {combining} the <multiple> databases, it would be impossible to <achieve> <centralized> <management> of this system.",
        extraVocabulary: [
          { wordRuby: "複{ふく}数{すう}", meaning: "Multiple・Plural" },
          { wordRuby: "一{いち}元{げん}", meaning: "Centralized・Unified・One source" },
          { wordRuby: "管{かん}理{り}", meaning: "Management・Administration" },
          { wordRuby: "一{いち}元{げん}管{かん}理{り}", meaning: "Centralized management" },
          { wordRuby: "実{じつ}現{げん}する", meaning: "To realize・To implement・To achieve" }
        ]
      },
      {
        id: 23,
        wordRuby: "競{きょう}合{ごう}",
        meaning: "Competition with another company/product・Contest・Rivalry",
        connector: "する",
        components: [
          { kanji: "競", meaning: "Compete" },
          { kanji: "合", meaning: "Match" }
        ],
        example: "<大手>企業と{競合}[*255*しようものなら]、価格<競争>に<巻き込まれる>だけでなく、<経営><基盤>そのものが<揺らぎ>[*96*かねない]。",
        exampleMeaning: "[If we were to] {compete} with a major corporation, we could not only get dragged into a price war, but our very business foundation could be put at risk.",
        extraVocabulary: [
          { wordRuby: "大{おお}手{て}", meaning: "Major company・Leading company" },
          { wordRuby: "競{きょう}争{そう}", meaning: "Competition ( as a general activity/situation )・Contest・Rivalry" },
          { wordRuby: "巻{ま}き込{こ}む", meaning: "To involve someone・To drag someone into something・To get caught up in" },
          { wordRuby: "経{けい}営{えい}", meaning: "Management・Administration・Running a business/company" },
          { wordRuby: "基{き}盤{ばん}", meaning: "Foundation・Basis・Infrastructure" },
          { wordRuby: "揺{ゆ}らぐ", meaning: "To shake・To sway・To waver・To be unstable・To be shaken" }
        ]
      },
      {
        id: 24,
        wordRuby: "総{そう}合{ごう}的{てき}な",
        meaning: "As a whole・Overall・General・Comprehensive",
        components: [
          { kanji: "総", meaning: "Overall" },
          { kanji: "合", meaning: "Match" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "今後の対応は、調査結果[*266*いかん]によっては、{総合的な}事業計画その[*253*ものを]見直す必要がある。",
        exampleMeaning: "[Depending on] the investigation results, we may have to reconsider the {overall} business plan itself."
      },
      {
        id: 25,
        wordRuby: "かみ合{あ}う",
        meaning: "To fit together・To match perfectly",
        components: [
          { kanji: "かむ", meaning: "Bite" },
          { kanji: "合う", meaning: "Match" }
        ],
        example: "<双方>の意見が{かみ合う}[*259*や否や]、長時間に<及んだ><交渉>は一気に<妥結>へと向かった。",
        exampleMeaning: "[The moment] the <two sides>' positions finally {aligned}, the <negotiations>, which had <dragged on> for hours, suddenly moved toward an <agreement>.",
        extraVocabulary: [
          { wordRuby: "双{そう}方{ほう}", meaning: "Both sides・Both parties" },
          { wordRuby: "及{およ}ぶ", meaning: "To reach・To extend・To go as far as" },
          { wordRuby: "交{こう}渉{しょう}", meaning: "Negotiation・Bargaining" },
          { wordRuby: "妥{だ}結{けつ}", meaning: "Agreement・Settlement・Compromise・Successful conclusion of negotiations" }
        ]
      },
      {
        id: 26,
        wordRuby: "向{む}き合{あ}う",
        meaning: "To face each other・To confront・To deal with",
        components: [
          { kanji: "向く", meaning: "Turn toward" },
          { kanji: "合う", meaning: "Match" }
        ],
        example: "自らの<過ち>と{向き合う}[*264*ことなしに]、同じ失敗を<繰り返さ>ないための<教訓>を<得る>ことはできない。",
        exampleMeaning: "[Without] {confronting} one's own mistakes, it is impossible to learn lessons that will prevent the same failures from recurring.",
        extraVocabulary: [
          { wordRuby: "過{あやま}ち", meaning: "Mistake・Error・Fault・Wrongdoing" },
          { wordRuby: "繰{く}り返{かえ}す", meaning: "To repeat・To do something over again" },
          { wordRuby: "教{きょう}訓{くん}", meaning: "Lesson・Moral・Learned lesson ( A lesson learned from an experience, mistake, failure, or event, especially something that can guide future behavior )" },
          { wordRuby: "得{え}る", meaning: "To obtain・To gain・To acquire" }
        ]
      },
      {
        id: 27,
        wordRuby: "張{は}り合{あ}う",
        meaning: "To compete with each other・To strive against each other・To try to outdo each other",
        components: [
          { kanji: "張る", meaning: "Strech" },
          { kanji: "合う", meaning: "Match" }
        ],
        example: "互いに{張り合う}<姿勢>[*238*もさることながら]、<切磋琢磨>しながら成長[*1*しようとする]<姿勢>こそ<評価>すべきだ。",
        exampleMeaning: "Their competitive <attitude> [is certainly noteworthy, but] what deserves recognition is their determination to grow while <pushing each other to improve>.",
        extraVocabulary: [
          { wordRuby: "姿{し}勢{せい}", meaning: "Attitude・Posture" },
          { wordRuby: "切{せっ}磋{さ}琢{たく}磨{ま}", meaning: "To improve oneself through friendly rivalry・To learn from each other・Polishing and improving oneself through interaction with others" },
          { wordRuby: "評{ひょう}価{か}", meaning: "Evaluation・Assessment・Appraisal" }
        ]
      },
    ],
  },
  '人' : {
    meaning: "Person・Human",
    words: [
      {
        id:28,
        wordRuby: "人{ひと}手{て}",
        meaning: "Manpower・Human resources・Personnel・Workforce",
        components: [
        { kanji: "人", meaning: "Person" },
        { kanji: "手", meaning: "Hand" }
        ],
        example: "{人手}を増や[*231*そうにも]、<予算>に<余裕>がなく、<現状>の人員だけで対応せ[*48*ざるを得ない]。",
        exampleMeaning: "[Even though we'd like to] increase the workforce, there's no <room> in the <budget>, so [we have no choice but] to manage with the <current> staff.",
        extraVocabulary: [
          { wordRuby: "予{よ}算{さん}", meaning: "Budget・Estimate" },
          { wordRuby: "余{よ}裕{ゆう}", meaning: "Leeway・Room・Margin・Allowance" },
          { wordRuby: "現{げん}状{じょう}", meaning: "Current situation・Present condition・Status quo" },
        ]
      },
      {
        id: 29,
        wordRuby: "人{ひと}柄{がら}",
        meaning: "Character・Personality・Nature",
        components: [
          { kanji: "人", meaning: "Human" },
          { kanji: "柄", meaning: "Pattern" }
        ],
        example: "彼の{人柄}[*274*ともなると]、<初対面>の相手[*67*でさえ]自然と心を開いてしまうほどの<親しみ>やすさがある。",
        exampleMeaning: "[When it comes to] his personality, he is so <approachable> that [even] people meeting him for the first time naturally open up to him.",
        extraVocabulary: [
          { wordRuby: "初{しょ}対{たい}面{めん}", meaning: "First meeting・First encounter" },
          { wordRuby: "親{した}しみ", meaning: "Friendliness・Familiarity・Affection" }
        ]
      },
      {
        id: 30,
        wordRuby: "人{じん}格{かく}",
        meaning: "Personality・Character",
        components: [
          { kanji: "人", meaning: "Human" },
          { kanji: "格", meaning: "Form" }
        ],
        example: "{人格}を<否定する>ような発言を<公の場>でするとは、あまりにも<無神経>[*243*極まりない]。",
        exampleMeaning: "Making remarks in public that attack someone's {character} is [utterly] <insensitive>.",
        extraVocabulary: [
          { wordRuby: "否{ひ}定{てい}する", meaning: "To deny・To negate・To reject" },
          { wordRuby: "公{おおやけ}の場{ば}", meaning: "Public place・In public" },
          { wordRuby: "無{む}神{しん}経{けい}", meaning: "Insensitive・Thoughtless・Inconsiderate" }
        ]
      },
      {
        id: 31,
        wordRuby: "人{じん}員{いん}",
        meaning: "Personnel・Staff",
        components: [
          { kanji: "人", meaning: "Person" },
          { kanji: "員", meaning: "Member" }
        ],
        example: "{人員}<削減>によって現場の<負担>がさらに増すことを考えると、<経営陣>の判断には<懸念>[*245*を禁じ得ない]。",
        exampleMeaning: "Considering that the staff <cuts> will further increase the <burden> on those working on the ground, [I cannot help but feel] <concerned> about <management>'s decision.",
        extraVocabulary: [
          { wordRuby: "削{さく}減{げん}", meaning: "Reduction・Cutting・Decrease" },
          { wordRuby: "負{ふ}担{たん}", meaning: "Burden・Responsibility・Load" },
          { wordRuby: "経{けい}営{えい}陣{じん}", meaning: "Management team・Executives" },
          { wordRuby: "懸{け}念{ねん}", meaning: "Concern・Worry・Anxiety" }
        ]
      },
      {
        id: 32,
        wordRuby: "人{じん}類{るい}",
        meaning: "Humanity・Mankind",
        components: [
          { kanji: "人", meaning: "Human" },
          { kanji: "類", meaning: "Category" }
        ],
        example: "{人類}が<月面>に<定住する>[*271*までも]いかなくても、将来的には長期滞在が現実的になるかもしれない。",
        exampleMeaning: "[Even if] humanity [doesn't go so far as] to establish <permanent settlements> on <the Moon>, long-term stays may become realistic in the future.",
        extraVocabulary: [
          { wordRuby: "月{げつ}面{めん}", meaning: "Moon's surface・Lunar surface" },
          { wordRuby: "定{てい}住{じゅう}する", meaning: "To settle down・To establish a permanent residence" },
        ]
      },
      {
        id: 33,
        wordRuby: "人{じん}事{じ}",
        meaning: "Human resources・Personnel affairs",
        components: [
          { kanji: "人", meaning: "Person" },
          { kanji: "事", meaning: "Matter" }
        ],
        example: "今さら{人事}を見直した[*233*ところで]、すでに<退職>を<決意した>社員を<引き留める>ことは難しいだろう。",
        exampleMeaning: "[Even if] we revise the {personnel} decisions now, it probably won't help us <retain> employees who have already <decided> to <resign>.",
        extraVocabulary: [
          { wordRuby: "退{たい}職{しょく}", meaning: "Resignation・Retirement" },
          { wordRuby: "決{けつ}意{い}", meaning: "Firm decision・Determination・Make up one’s mind" },
          { wordRuby: "引{ひ}き留{と}める", meaning: "To retain・To keep someone from leaving・To persuade someone to stay・To dissuade someone from resigning" }
        ]
      },
      {
        id: 34,
        wordRuby: "人{にん}間{げん}性{せい}",
        meaning: "Humanity・Human nature",
        components: [
          { kanji: "人間", meaning: "Human" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "企業として<利益>を<追求する>のは当然だが、{人間性}を<犠牲>に[*248*してまで]<競争>に勝とうとする姿勢には、強い疑問を感じ[*48*ざるを得ない]。",
        exampleMeaning: "While it is only natural for a company to <pursue> <profits>, [I cannot help] seriously questioning an attitude that [goes so far as to] <sacrifice> its {humanity} [in order to] win the <competition>.",
        extraVocabulary: [
          { wordRuby: "利{り}益{えき}", meaning: "Profit・Gain・Benefit" },
          { wordRuby: "追{つい}求{きゅう}する", meaning: "To pursue・To seek・To chase after" },
          { wordRuby: "犠{ぎ}牲{せい}", meaning: "Sacrifice・Victim" },
          { wordRuby: "競{きょう}争{そう}", meaning: "Competition ( as a general activity/situation )・Contest・Rivalry" }
        ]
      },
      {
        id: 35,
        wordRuby: "知{ち}人{じん}",
        meaning: "Acquaintance・Someone you know",
        info: "acquaintance — someone you know, but aren't necessarily close to",
        components: [
          { kanji: "知", meaning: "Know" },
          { kanji: "人", meaning: "Person" }
        ],
        example: "{知人}[*254*ではあるまいし]、<初対面>の相手にそこまで個人的な<事情>を話す必要はない。",
        exampleMeaning: "[It's not as if] they're even an {acquaintance}, so there's no need to tell someone you've just met that much about your personal <circumstances>.",
        extraVocabulary: [
          { wordRuby: "初{しょ}対{たい}面{めん}", meaning: "First meeting・First encounter" },
          { wordRuby: "事{じ}情{じょう}", meaning: "Circumstances・Situation・Conditions" }
        ]
      },
      {
        id: 36,
        wordRuby: "職{しょく}人{にん}",
        meaning: "Craftsman・Skilled worker",
        info: "Someone who has specialized skills and expertise in a particular craft or trade, often developed through years of practice.",
        components: [
          { kanji: "職", meaning: "Job" },
          { kanji: "人", meaning: "Person" }
        ],
        example: "<伝統><工芸>の{職人}として<技>を<磨く>[*262*かたわら]、<後進>の<育成>にも力を<注いで>いる。",
        exampleMeaning: "[While] <honing> his <skills> as a <traditional> {craftsman}, [he also] <devotes> himself to <training> the <next generation>.",
        extraVocabulary: [
          { wordRuby: "伝{でん}統{とう}", meaning: "Tradition・Traditional" },
          { wordRuby: "工{こう}芸{げい}", meaning: "Craft・Artisan work・Handicraft" },
          { wordRuby: "技{わざ}", meaning: "Skill・Technique・Art" },
          { wordRuby: "磨{みが}く", meaning: "To polish・To refine・To improve・To perfect・To hone" },
          { wordRuby: "後{こう}進{しん}", meaning: "Next generation・Younger generation・Successors・Those who come after・Junior people in the same field" },
          { wordRuby: "育{いく}成{せい}", meaning: "Training・Development・Fostering" },
          { wordRuby: "注{そそ}ぐ", meaning: "To pour (into)・To devote (oneself to)" }
        ]
      },
    ],
  },
  '見' : {
    meaning: "Look・See",
    words: [
      {
        id: 37,
        wordRuby: "見{み}なす",
        meaning: "To regard as・Consider・Treat as",
        info: "The idea is deciding that something should be considered to be something else, even if it isn't literally that thing.\nAをBと見なす -> regard A as B",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "なす", meaning: "To do" }
        ],
        example: "<契約書>の<文言>が曖昧[*235*ゆえに]<誤解>が生じたが、<双方>はトラブルを<回避す>[*153*べく]、この<合意>を<正式な>決定と{見なす}ことにした。",
        exampleMeaning: "[Because] the <wording> of the <contract> was ambiguous, a <misunderstanding> arose, but [in order to] <avoid> trouble, <both parties> decided to regard this <agreement> as the <official> decision.",
        extraVocabulary: [
          { wordRuby: "契{けい}約{やく}書{しょ}", meaning: "Contract・Agreement document" },
          { wordRuby: "文{もん}言{ごん}", meaning: "Wording・Phrasing・Terms" },
          { wordRuby: "誤{ご}解{かい}", meaning: "Misunderstanding・Misinterpretation・Misconception" },
          { wordRuby: "双{そう}方{ほう}", meaning: "Both sides・Both parties involved" },
          { wordRuby: "回{かい}避{ひ}する", meaning: "To avoid・To evade・To prevent" },
          { wordRuby: "合{ごう}意{い}", meaning: "Agreement・Consensus・Mutual agreement" },
          { wordRuby: "正{せい}式{しき}な", meaning: "Formal・Official・Proper" }
        ]
      },
      {
        id: 38,
        wordRuby: "見{み}返{かえ}り",
        meaning: "something given in return・compensation・return・reward",
        info: "The basic idea is getting something back in exchange for what you gave or did.\nAの見返りにB -> B in return for A\nIt can imply that you're doing something because you expect to get something back, especially when talking about relationships or favors.",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "返る", meaning: "Return" }
        ],
        example: "何の{見返り}も求めずに地域の<復興>に<尽力>した彼の姿勢に、私は敬意を表して[*244*やまない]。",
        exampleMeaning: "I have the [deepest] respect for his dedication to the community's recovery without seeking anything {in return}.",
        extraVocabulary: [
          { wordRuby: "復{ふっ}興{こう}", meaning: "Revival・Reconstruction・Recovery・Restoration" },
          { wordRuby: "尽{じん}力{りょく}", meaning: "Make every effort・Endeavor・Devote oneself・Dedication" }
        ]
      },
      {
        id: 39,
        wordRuby: "見{み}込{こ}む",
        meaning: "To expect・To anticipate",
        info: "You can use it when making a prediction about an expected amount.\nexpect something based on an estimate, calculation, potential, or prospects\nIt can also mean to see potential / have high hopes for someone. This usage has the nuance of: 'I think you're capable of this'",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "ご<多忙>の[*260*ところ]<恐縮>ですが、今回の<新規>事業には十分な<需要>が{見込まれる}ため、ぜひ<前向き>にご<検討>いただきたいです。",
        exampleMeaning: "I <apologize for troubling> you while you're <busy>, but since sufficient <demand> is {expected} for this <new> business, I would greatly appreciate your <favorable> <consideration>.",
        extraVocabulary: [
          { wordRuby: "多{た}忙{ぼう}", meaning: "Extremely busy・Occupied with a lot of work・Hectic" },
          { wordRuby: "恐{きょう}縮{しゅく}", meaning: "I feel indebted・I’m very grateful ( in a formal/polite way )・Feeling grateful・Feeling sorry for troubling someone" },
          { wordRuby: "新{しん}規{き}", meaning: "New・Fresh・new/existing for the first time" },
          { wordRuby: "需{じゅ}要{よう}", meaning: "Demand (in economics) (Usually refers to how much people want or need a product/service, especially economically.)" },
          { wordRuby: "前{まえ}向{む}き", meaning: "Positive・Forward-looking・Optimistic・Proactive" },
          { wordRuby: "検{けん}討{とう}する", meaning: "To consider・To discuss・To examine" }
        ]
      },
      {
        id: 40,
        wordRuby: "見{み}抜{ぬ}く",
        meaning: "To see through・To see the truth behind something",
        info: "The idea is looking beyond the surface and correctly recognizing what is really going on.\n嘘を見抜く -> see through a lie / detect a lie",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "抜く", meaning: "Pull out" }
        ],
        example: "もっと早く彼の言葉の裏にある<意図>を{見抜いて}いれば、あのような<事態>にはならなかった[*253*ものを]。",
        exampleMeaning: "[If only] I had {seen through} the <intention> behind his words earlier, things wouldn't have turned out that way.",
        extraVocabulary: [
          { wordRuby: "意{い}図{と}", meaning: "Intention・Purpose・Motive・what someone intends to do" },
          { wordRuby: "事{じ}態{たい}", meaning: "Situation・State of affairs・Circumstances・Situation that has developed" }
        ]
      },
      {
        id: 41,
        wordRuby: "見{み}出{だ}す",
        meaning: "To discover・To find out・To identify・To recognize",
        info: "The core idea is finding something that wasn't obvious before, especially something valuable, important, or meaningful.\n価値を見出す -> find/recognize value",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "出す", meaning: "To bring out" }
        ],
        example: "同じデータでも、<分析し>[*267*ようによっては]、これまで{見出せなかった}<新たな><傾向>が<明らか>になる可能性がある。",
        exampleMeaning: "Even with the same data, [depending on how] it is <analyzed>, <new> <trends> that could not previously be {identified} may become <apparent>.",
        extraVocabulary: [
          { wordRuby: "分{ぶん}析{せき}する", meaning: "To analyze・To examine・To study" },
          { wordRuby: "新{あら}たな", meaning: "New・Fresh・Novel・Newly emerging" },
          { wordRuby: "傾{けい}向{こう}", meaning: "Trend・Tendency・Inclination・Orientation" },
          { wordRuby: "明{あき}らか", meaning: "Clear・Obvious・Evident・Apparent" }
        ]
      },
      {
        id: 42,
        wordRuby: "見{み}かける",
        meaning: "To see (something) occasionally・To happen to see",
        info: "The nuance is that you happen to see or notice someone/something, rather than deliberately looking for it.\n駅でよく彼を見かける -> I often see him at the station",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "かける", meaning: "To hang" }
        ],
        example: "<高級><住宅街>[*232*かと思いきや]、<路地裏>では<身なり>の<貧しい>人々を<ちょくちょく>{見かける}。",
        exampleMeaning: "[Just when I thought] it was a <luxury residential area>, I <frequently> {happen to see} <poorly> <dressed> people in the <back alleys>.",
        extraVocabulary: [
          { wordRuby: "高{こう}級{きゅう}", meaning: "Luxury・Upscale" },
          { wordRuby: "住{じゅう}宅{たく}街{がい}", meaning: "Residential area・Neighborhood" },
          { wordRuby: "路{ろ}地{じ}裏{うら}", meaning: "Back alley・Back street・Alleyway・Side street behind the main street" },
          { wordRuby: "身{み}なり", meaning: "Appearance・Dress・Attire・How someone is dressed" },
          { wordRuby: "貧{まず}しい", meaning: "Poor・Needy・Impoverished" },
          { wordRuby: "ちょくちょく", meaning: "Frequently・Fairly often・Occasionally・Now and then" }
        ]
      },
      {
        id: 43,
        wordRuby: "見{み}せかけ",
        meaning: "Superficial・appearance・outward show・pretense・facade",
        info: "The idea is something that looks a certain way on the surface, but isn't necessarily that way in reality.\n見せかけだけの親切 -> kindness that's only for show",
        components: [
          { kanji: "見せる", meaning: "To show" },
          { kanji: "かける", meaning: "To hang" }
        ],
        example: "表面的な{見せかけ}の親切などではなく、長年の<信頼>関係[*225*ならではの]温かい<思いやり>を感じた。",
        exampleMeaning: "Rather than {superficial}, for-show kindness, I felt a warm <thoughtfulness> [unique to] a long-standing relationship of <trust>.",
        extraVocabulary: [
          { wordRuby: "信{しん}頼{らい}", meaning: "Trust・Reliance・Confidence" },
          { wordRuby: "思{おも}いやり", meaning: "Consideration for others・Thoughtfulness・Compassion" }
        ]
      },
      {
        id: 44,
        wordRuby: "見{み}慣{な}れる",
        meaning: "Familiar・To become accustomed to seeing something・To become familiar with the sight of something",
        info: "Careful: 見慣れる specifically concerns what you see, not what you hear or experience in general. It means that you've seen something often enough that it no longer surprises or shocks you.",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "慣れる", meaning: "Accustomed" }
        ],
        example: "この街に引っ越して来て[*249*からというもの]、毎朝の通勤ラッシュで<混雑>する駅の<光景>もすっかり{見慣れた}。",
        exampleMeaning: "[Ever since] I moved to this city, I have {become} completely {accustomed} to the <sight> of the station <crowded> during the morning rush hour.",
        extraVocabulary: [
          { wordRuby: "混{こん}雑{ざつ}", meaning: "Crowded・Congested・Busy・Jammed" },
          { wordRuby: "光{こう}景{けい}", meaning: "Scene・View・Sight・A scene one witnesses" }
        ]
      },
      {
        id: 45,
        wordRuby: "見{み}合{あ}わせる",
        meaning: "Postpone・Suspend・To Look at each other",
        info: "It has two important meanings, depending on context.\nPostpone・suspend (often temporarily): extremely common in news, announcements, and formal Japanese\n計画を見合わせる -> Postpone/suspend the plan\nLook at each other: It can also literally mean look at each other\n彼らは顔を見合わせて笑った -> They looked at each other and laughed",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "合わせる", meaning: "Match" }
        ],
        example: "<悪天候>のため本日の<野外>イベントの<開催>は{見合わせたく}<存じます>ので、<何卒>ご<容赦>[*182*お願えます]でしょうか。",
        exampleMeaning: "Due to <bad weather>, we intend to postpone today's <outdoor> event, so [we kindly ask for] your understanding.",
        extraVocabulary: [
          { wordRuby: "悪{あく}天{てん}候{こう}", meaning: "Bad weather・Inclement weather・Adverse weather conditions" },
          { wordRuby: "野{や}外{がい}", meaning: "Outdoors・Outside・Open air" },
          { wordRuby: "開{かい}催{さい}", meaning: "Holding (an event)・Hosting・Conducting an event" },
          { wordRuby: "存{ぞん}じる", meaning: "To know・To be aware of・To think (humble/formal version of 思います)" },
          { wordRuby: "何{なに}卒{とぞ}", meaning: "Please・Kindly・By all means・I sincerely ask that you (This is a very formal/polite expression used when making a request or asking for understanding/cooperation.)" },
          { wordRuby: "容{よう}赦{しゃ}", meaning: "Forgiveness・Pardon・Understanding・Tolerance・Mercy" }
        ]
      },
    ],
  },
  '行' : {
    meaning: "Go・Conduct",
    words: [
      {
        id: 46,
        wordRuby: "行{おこな}い",
        meaning: "Action・Conduct・behavior・deed",
        components: [
          { kanji: "行", meaning: "Go" }
        ],
        example: "どんなに<立派な><抱負>を語ろうとも、日々の{行い}が<伴わ>なけれ[*257*ばそれまでだ]。",
        exampleMeaning: "No matter how <noble> an <ambition> you talk about, [if] your daily {conduct} doesn't <match> it, all your words are [in vain].",
        extraVocabulary: [
          { wordRuby: "立{りっ}派{ぱ}な", meaning: "Splendid・Fine・Excellent・Admirable・Respectable" },
          { wordRuby: "抱{ほう}負{ふ}", meaning: "Ambition・Aspiration・Resolution・Goals" },
          { wordRuby: "伴{ともな}う", meaning: "To accompany・To go hand in hand with・To be accompanied by" }
        ]
      },
      {
        id: 47,
        wordRuby: "行{い・ゆ}き交{か}う",
        meaning: "To come and go・Pass each other・Move back and forth",
        info: "The image is of people, vehicles, etc. moving in opposite or different directions and passing one another.",
        components: [
          { kanji: "行く", meaning: "Go" },
          { kanji: "交う", meaning: "Mingle" }
        ],
        example: "お祭りの夜に街を{行き交う}人々の楽しそうな表情の素晴らしさ[*242*といったったらなかった]。",
        exampleMeaning: "[Words cannot describe how] wonderful the joyful expressions of the people {coming and going} through the streets on the night of the festival were."
      },
      {
        id: 48,
        wordRuby: "行{い・ゆ}き届{とど}く",
        meaning: "To reach every part・To be thorough・To be attentive・To be well taken care of",
        info: "The core idea is that something reaches all the places or details that need attention.",
        components: [
          { kanji: "行く", meaning: "Go" },
          { kanji: "届く", meaning: "Reach" }
        ],
        example: "<一流>ホテルのように<隅々>まで{行き届いた}サービスとまではいか[*271*ないまでも]、心のこもった<接客>であることは言う[*270*までもない]。",
        exampleMeaning: "[Although it may not reach] the level of {flawless} service {delivered} to <every detail> like a <top-tier hotel>, [it goes] [without saying] that their <customer service> is heartfelt.",
        extraVocabulary: [
          { wordRuby: "一{いち}流{りゅう}", meaning: "First-class・Top-notch・High-quality・Excellent" },
          { wordRuby: "隅{すみ}々{ずみ}", meaning: "Every corner・Every nook and cranny・All parts・All areas・Every detail" },
          { wordRuby: "接{せっ}客{きゃく}", meaning: "Customer service・Reception・Serving customers" }
        ]
      },
      {
        id: 49,
        wordRuby: "行{い・ゆ}き着{つ}く",
        meaning: "To arrive at・To reach・Eventually end up at",
        info: "The core idea is going somewhere and finally reaching the destination, often after some process or journey. It emphasizes finally reaching somewhere, often after difficulty or a long journey.\nThe diffence between 行き着く and 着く is that 行き着く emphasizes the process of getting there, while 着く is more neutral and simply means to arrive.",
        components: [
          { kanji: "行く", meaning: "Go" },
          { kanji: "着く", meaning: "Arrive" }
        ],
        example: "どんなに厳しい<批判>を<浴び>[*229*ようが]、諦めずに<試行錯誤>を<重ねた>者だけが<真の>成功に{行き着く}のだ。",
        exampleMeaning: "[No matter how] harsh the <criticism> one <receives>, only those who <persevere> through <trial and error> without giving up will ultimately {arrive at} <true> success.",
        extraVocabulary: [
          { wordRuby: "批{ひ}判{はん}", meaning: "Criticism・Judgment・Commentary" },
          { wordRuby: "浴{あ}びる", meaning: "To bathe in (light, water, etc.)・To be showered with (praise, criticism, etc.)・To be exposed to" },
          { wordRuby: "～を浴{あ}びる", meaning: "To receive a large amount of something directed at you, especially criticism, praise, attention, etc." },
          { wordRuby: "試{し}行{こう}錯{さく}誤{ご}", meaning: "Trial and error・Experimentation・Trying different approaches" },
          { wordRuby: "重{かさ}ねる", meaning: "To pile up・To repeat・To do something repeatedly" },
          { wordRuby: "真{しん}の～", meaning: "True・Genuine・Real" }
        ]
      },
      {
        id: 50,
        wordRuby: "通{つう}行{こう}",
        meaning: "Passage・Traffic・Passing through",
        info: "It is mainly used for people or vehicles moving along or through a road, street, passage, etc.",
        connector: "する",
        components: [
          { kanji: "通", meaning: "Through" },
          { kanji: "行", meaning: "Go" }
        ],
        example: "この<狭い>山道は<夜間>に{通行}を<誤って>足を<踏み外した>[*256*が最後]、<谷底>へ<落下>の危険を<免れない>。",
        exampleMeaning: "On this <narrow> mountain path, [once you] <misstep> while {passing through} <at night>, [you] cannot <escape> the danger of <falling into> the <bottom of the ravine>.",
        extraVocabulary: [
          { wordRuby: "狭{せま}い", meaning: "Narrow・Cramped・Tight" },
          { wordRuby: "夜{や}間{かん}", meaning: "Nighttime・During the night・Night hours" },
          { wordRuby: "誤{あやま}る", meaning: "To make a mistake・To err・To be mistaken" },
          { wordRuby: "踏{ふ}み外{はず}す", meaning: "To misstep・To slip・To lose one's footing" },
          { wordRuby: "谷{たに}底{ぞこ}", meaning: "Bottom of a valley・Valley floor・Bottom of a ravine" },
          { wordRuby: "落{らっ}下{か}", meaning: "Fall・Drop・Plunge・Descent" },
          { wordRuby: "免{まぬか}れる", meaning: "To escape・To avoid・To be spared from something undesirable" }
        ]
      },
      {
        id: 51,
        wordRuby: "並{へい}行{こう}",
        meaning: "To run parallel to・To proceed side by side・at the same time",
        connector: "する",
        info: "This is extremely common in business and everyday Japanese.\n二つのプロジェクトを並行して進める -> Work on two projects in parallel\nCommon expression: ～と並行して\n仕事と並行して日本語を勉強している -> I'm studying Japanese while working / alongside my work",
        components: [
          { kanji: "並", meaning: "Row" },
          { kanji: "行", meaning: "Go" }
        ],
        example: "<新規>事業の<立ち上げ>と<既存>業務の<改善>を{並行して>進める中で、新人も彼[*273*なりに]全力を<尽くして>いる。",
        exampleMeaning: "While pushing forward with <launch> of the <new> business {in parallel with} <improving> <existing> tasks, the newcomer is <doing his absolute best> [in his own way].",
        extraVocabulary: [
          { wordRuby: "新{しん}規{き}", meaning: "New・Newly created・new/existing for the first time" },
          { wordRuby: "立{た}ち上{あ}げ", meaning: "Launch (of a business, project, etc.)・Start up・Set up" },
          { wordRuby: "既{き}存{そん}", meaning: "Existing・Already established・Pre-existing" },
          { wordRuby: "改{かい}善{ぜん}", meaning: "Improvement・Betterment・Enhancement" },
          { wordRuby: "尽{つ}くす", meaning: "To devote oneself to・To do one's best・To exhaust (one's energy, resources, etc.)" }
        ]
      },
      {
        id: 52,
        wordRuby: "修{しゅ}行{ぎょう}",
        meaning: "Training・Practice・Discipline",
        connector: "する",
        info: "The idea is devoting yourself to long-term training and discipline to master a skill or improve yourself.\n料理の修行をする -> Train/study to become a skilled cook",
        components: [
          { kanji: "修", meaning: "Repair" },
          { kanji: "行", meaning: "Go" }
        ],
        example: "厳しい<職人>の世界では、長年の{修行}を<経なけ>れば<一人前>の作業[*237*はおろか]、<道具>に<触る>こと[*66*すら]許されない。",
        exampleMeaning: "In the strict world of <craftsman>ship, unless you <undergo> years of {training}, you [aren't even] allowed to <touch> the <tools>, [let alone] perform <standard> work on your own.",
        extraVocabulary: [
          { wordRuby: "職{しょく}人{にん}", meaning: "Craftsman・Skilled worker" },
          { wordRuby: "経{へ}る", meaning: "To pass through・To go through・To undergo" },
          { wordRuby: "一{いち}人{にん}前{まえ}", meaning: "Fully qualified・Fully competent・A proper professional・Independent adult・Mature" },
          { wordRuby: "道{どう}具{ぐ}", meaning: "Tool・Equipment・Utensil" },
          { wordRuby: "触{さわ}る", meaning: "To touch・To feel・To handle" }
        ]
      },
      {
        id: 53,
        wordRuby: "流{は}行{や}る",
        meaning: "To be popular・To be in fashion",
        components: [
          { kanji: "流", meaning: "Flow" },
          { kanji: "行", meaning: "Go" }
        ],
        example: "最近若者の間でこのファッションが{流行って}いる[*276*っていうか]、単にレトロブームの<再燃>に過ぎない気がする。",
        exampleMeaning: "This fashion is {trending} among young people these days, [or rather, I mean], I feel like it's simply a <resurgence> of the retro boom.",
        extraVocabulary: [
          { wordRuby: "再{さい}燃{ねん}", meaning: "Reignition・Resurgence・Rekindling・Reawakening" }
        ]
      },
      {
        id: 54,
        wordRuby: "奥{おく}行{ゆ}き",
        meaning: "Depth・Distance from front to back",
        info: "It describes how deep something is, especially a room, building, box, piece of furniture, etc.",
        components: [
          { kanji: "奥", meaning: "Depth" },
          { kanji: "行", meaning: "Go" }
        ],
        example: "この<古典>小説が持つ<味わい深い>{奥行き}は、<到底>一言では表現する[*247*にたえず]、<改めて>その<魅力>を<熱弁>[*275*させていただく]。",
        exampleMeaning: "The <deep nuances> and {depth} held by this <classic> novel [are far too] profound [to] express in a single word, so [allow me to] <passionately present> its <appeal> <once again>.",
        extraVocabulary: [
          { wordRuby: "古{こ}典{てん}", meaning: "Classic (literature, music, etc.)" },
          { wordRuby: "味{あじ}わい深{ぶか}い", meaning: "Deeply enjoyable・Rich in character・Profound・Deeply moving・Full of charm" },
          { wordRuby: "到{とう}底{てい}～ない", meaning: "Absolutely cannot・By no means can・Simply impossible" },
          { wordRuby: "改{あらた}めて", meaning: "Once again・Anew・Freshly・From the beginning" },
          { wordRuby: "魅{み}力{りょく}", meaning: "Charm・Attraction・Fascination" },
          { wordRuby: "熱{ねつ}弁{べん}する", meaning: "To speak passionately・To give a passionate speech" }
        ]
      },
    ],
  },
  '取': {
    meaning: "Take・Fetch",
    words: [
      {
        id: 55,
        wordRuby: "取{しゅ}得{とく}",
        meaning: "To obtain・To acquire",
        connector: "する",
        components: [
          { kanji: "取", meaning: "Take" },
          { kanji: "得", meaning: "Gain" }
        ],
        example: "{取得}が難しいとされるこの<国家>資格は、<一流>ホテル[*225*ならではの]<徹底した>実務<研修>があってこそ初めて合格できる。",
        exampleMeaning: "This <national> certification, which is said to be difficult to {acquire}, can only be passed thanks to the <thorough> practical <training> [characteristic of] a <top-tier> hotel.",
        extraVocabulary: [
          { wordRuby: "国{こっ}家{か}", meaning: "National・Nation・Country as a political entity" },
          { wordRuby: "一{いち}流{りゅう}", meaning: "First-class・Top-notch・High-quality・Excellent" },
          { wordRuby: "徹{てっ}底{てい}する", meaning: "Carry out thoroughly・Do something completely・Enforce strictly・Make sure something is fully implemented" },
          { wordRuby: "研{けん}修{しゅう}", meaning: "Training・Practical training・On-the-job training" }
        ]
      },
      {
        id: 56,
        wordRuby: "取{と}り戻{もど}す",
        meaning: "To regain・To recover・To take back",
        components: [
          { kanji: "取る", meaning: "Take" },
          { kanji: "戻す", meaning: "Return" }
        ],
        example: "長年の付き合いがある[*279*手前]、失われた信用を今さら{取り戻す}のは不可能だと諦める[*47*わけにはいかない]。",
        exampleMeaning: "[Given that] we have had a relationship for many years, [I cannot simply] give up and say it is impossible to {regain} the lost trust now."
      },
      {
        id: 57,
        wordRuby: "取{と}り次{つ}ぐ",
        meaning: "To put someone through・Connect someone to another person・Pass along a message・To act as an intermediary",
        components: [
          { kanji: "取る", meaning: "Take" },
          { kanji: "次ぐ", meaning: "Come after" }
        ],
        example: "新人の電話対応の遅さには<頭を痛める>[*277*といえども]、ベテランの社員がすべてを{取り次ぐ}[*47*わけにもいかない]。",
        exampleMeaning: "[Even though] we are <troubled by> the new employee's slowness in answering calls, a veteran staff member [cannot] {put through} every single call for them.",
        extraVocabulary: [
          { wordRuby: "頭{あたま}を痛{いた}める", meaning: "To be troubled・To be worried・To have a headache over something" }
        ]
      },
      {
        id: 58,
        wordRuby: "取{と}り引{ひ}き",
        meaning: "To pull someone in・To bring someone in (for a deal)・To negotiate・To make a deal",
        connector: "する",
        components: [
          { kanji: "取る", meaning: "Take" },
          { kanji: "引く", meaning: "Pull" }
        ],
        example: "今回の<交渉>が<決裂した>場合は、他の<事業体>と新たに{取引}を始める[*283*までのことだ]。",
        exampleMeaning: "If the current <negotiations> <fall through>, [I'll just have to] start {making deals} with another <business entity>.",
        extraVocabulary: [
          { wordRuby: "交{こう}渉{しょう}", meaning: "Negotiation・Bargaining・Discussion" },
          { wordRuby: "決{けつ}裂{れつ}する", meaning: "To break down・To collapse・To fail (negotiations, talks, etc.)" },
          { wordRuby: "事{じ}業{ぎょう}体{たい}", meaning: "Business entity・Business organization・Company" }
        ]
      },
      {
        id: 59,
        wordRuby: "取{とり}引{ひき}先{さき}",
        meaning: "Business partner・Trading partner・Client・Customer",
        components: [
          { kanji: "取引", meaning: "Business transaction" },
          { kanji: "先", meaning: "Destination" }
        ],
        example: "<創業>以来の重要な{取引先}からの<依頼>[*278*こととて]、できる限りのご<要望>にはお応えしたいと考えております。",
        exampleMeaning: "[Given that] this is a <request> from an important {client} since our <founding>, we would like to accommodate your <requests> as much as possible.",
        extraVocabulary: [
          { wordRuby: "創{そう}業{ぎょう}", meaning: "Founding a business・Establishing a company" },
          { wordRuby: "依{い}頼{らい}", meaning: "Request・Commission・Entrustment・Asking someone to do something" },
          { wordRuby: "要{よう}望{ぼう}", meaning: "Request・Demand・Wish・Desire・Request for a change or improvement" }
        ]
      },
      {
        id: 60,
        wordRuby: "取{と}り立{た}てる",
        meaning: "Particularly・Single out・make special mention of",
        info: "取り立てて～ない -> not particularly ~ / nothing special about ~\n取り立てて～する -> to single out / make special mention of ~",
        components: [
          { kanji: "取る", meaning: "Take" },
          { kanji: "立てる", meaning: "Stand" }
        ],
        example: "経営状態が<悪化して>いる今、{取り立てて}<強調す>べき<朗報>は[*280*ただ]<一筋>の希望[*280*のみ]である。",
        exampleMeaning: "Now that the financial and operational situation is <deteriorating>, the <good news> worth {singling out} is [nothing but] a <single ray of> hope.",
        extraVocabulary: [
          { wordRuby: "経{けい}営{えい}状{じょう}態{たい}", meaning: "Business condition・State of management・financial and operational conditions" },
          { wordRuby: "悪{あっ}化{か}", meaning: "Deterioration・Worsening・Decline" },
          { wordRuby: "強{きょう}調{ちょう}する", meaning: "To emphasize・To stress・To highlight" },
          { wordRuby: "朗{ろう}報{ほう}", meaning: "Good news・Glad tidings" },
          { wordRuby: "一{ひと}筋{すじ}", meaning: "A single line・A single thread・A single ray (of hope, light, etc.)" }
        ]
      },
      {
        id: 61,
        wordRuby: "取{と}り決{き}める",
        meaning: "To decide on・To resolve・To agree upon",
        info: "取り決める means to formally decide or agree on something, especially rules, conditions, procedures, or arrangements between people or organizations. So the literal image is roughly “take something and settle/decide it.”",
        components: [
          { kanji: "取る", meaning: "Take" },
          { kanji: "決める", meaning: "Decide" }
        ],
        example: "<法律家>[*284*すら]<頭を悩ませる>複雑な問題だが、<両国間>で新たな基準を{取り決める}必要がある。",
        exampleMeaning: "It is a complex issue that [even] <legal experts> <struggle with>, but it is necessary to {agree upon} new standards <between both countries>.",
        extraVocabulary: [
          { wordRuby: "法{ほう}律{りつ}家{か}", meaning: "Legal expert・Lawyer・Person specializing in law・Jurist" },
          { wordRuby: "頭{あたま}を悩{なや}ませる", meaning: "To be troubled by something・To struggle with a problem・To rack one's brains over something" },
          { wordRuby: "両{りょう}国{こく}間{かん}", meaning: "Between two countries・Bilateral・Relations or interactions between two nations" },
        ]
      },
      {
        id: 62,
        wordRuby: "取{と}り締{し}まる",
        meaning: "To enforce・To implement・To carry out・To crack down on",
        components: [
          { kanji: "取る", meaning: "Take" },
          { kanji: "締まる", meaning: "Tighten" }
        ],
        example: "<違法な><取引>を<徹底的に>{取り締まる}体制が<崩壊する>事態など、想像する[*281*だに]<恐ろしい>。",
        exampleMeaning: "A situation where the system to <thoroughly> {crack down on} <illegal> <transactions> <collapses> is <terrifying> [even to imagine].",
        extraVocabulary: [
          { wordRuby: "違{い}法{ほう}な", meaning: "Illegal・Unlawful・Against the law" },
          { wordRuby: "取{とり}引{ひき}", meaning: "Transaction・Deal・Business deal" },
          { wordRuby: "徹{てっ}底{てい}的{てき}に", meaning: "Thoroughly・Completely・Exhaustively・Down to the last detail" },
          { wordRuby: "崩{ほう}壊{かい}する", meaning: "To collapse・To break down・To crumble・To fall apart" },
          { wordRuby: "恐{おそ}ろしい", meaning: "Terrifying・Frightening・Dreadful" }
        ]
      },
      {
        id: 63,
        wordRuby: "摂{せっ}取{しゅ}",
        meaning: "To ingest・To take in・To absorb・To consume",
        connector: "する",
        components: [
          { kanji: "摂", meaning: "Take in" },
          { kanji: "取", meaning: "Take" }
        ],
        example: "<多忙>を<極める>現代社会[*63*において]、必要な<栄養>をバランスよく{摂取}すること[*284*すら]<容易>ではない。",
        exampleMeaning: "[In] modern society, which is <extremely busy>, [even] {ingesting} necessary <nutrients> in a balanced way is not <easy>.",
        extraVocabulary: [
          { wordRuby: "多{た}忙{ぼう}", meaning: "Being very busy・Extremely occupied・Having a lot of work to do・Hectic" },
          { wordRuby: "極{きわ}める", meaning: "To reach the extreme・To go to the utmost limit・To achieve/pursue something to the highest level" },
          { wordRuby: "栄{えい}養{よう}", meaning: "Nutrition・Nourishment・Nutrients" },
          { wordRuby: "容{よう}易{い}な", meaning: "Easy・Simple・Effortless" }
        ]
      },
    ]
  },
  '分' : {
    meaning: "Divide・Part・Portion",
    words: [
      {
        id: 64,
        wordRuby: "分{ぶん}割{かつ}",
        meaning: "To divide・To split・To partition",
        connector: "する",
        components: [
          { kanji: "分", meaning: "Divide" },
          { kanji: "割", meaning: "Split" }
        ],
        example: "担当者としての立場[*279*手前]、<大規模な>プロジェクトを安全に{分割}して<進行>させる義務がある。",
        exampleMeaning: "[Given my] position as the person in charge, I have an obligation to safely {divide} and <proceed with> the <large-scale> project.",
        extraVocabulary: [
          { wordRuby: "大{だい}規{き}模{ぼ}な", meaning: "Large-scale・On a grand scale・Extensive・Massive" },
          { wordRuby: "進{しん}行{こう}する", meaning: "To proceed・To advance・To progress・To advance" },
        ]
      },
      {
        id: 65,
        wordRuby: "分{ぶん}配{ぱい}",
        meaning: "To distribute・To allocate・To assign",
        connector: "する",
        components: [
          { kanji: "分", meaning: "Divide" },
          { kanji: "配", meaning: "Distribute" }
        ],
        example: "<予算>の<引き下げ>が決まった[*278*こととて]、<限られた><資源>を<各部署>にどう{分配}すべきか<再検討>をお願いいたします。",
        exampleMeaning: "[Since] the <budget> <reduction> has been decided, please <reconsider> how we should {allocate} the <limited> <resources> to <each department>.",
        extraVocabulary: [
          { wordRuby: "予{よ}算{さん}", meaning: "Budget・Planned expenditure・Amount of money allocated for a purpose" },
          { wordRuby: "引{ひ}き下{さ}げる", meaning: "To lower・To reduce・To decrease・To cut/bring something down" },
          { wordRuby: "限{かぎ}られる", meaning: "Be limited・Be restricted・Be confined to・Be available only to a certain extent" },
          { wordRuby: "資{し}源{げん}", meaning: "Resources・Means・Source・Available assets or materials" },
          { wordRuby: "各{かく}部{ぶ}署{しょ}", meaning: "Each department・Every division・All sections・The respective departments" },
          { wordRuby: "再{さい}検{けん}討{とう}", meaning: "Reconsideration・Reexamination・Reviewing something again before deciding" }
        ]
      },
      {
        id: 66,
        wordRuby: "分{ぶん}業{ぎょう}",
        meaning: "To divide work・To split up tasks・Division of labor",
        connector: "する",
        components: [
          { kanji: "分", meaning: "Divide" },
          { kanji: "業", meaning: "Work" }
        ],
        example: "大企業[*277*といえども]、<効率的な>{分業}体制が<構築>されていなければ<生産性>は<向上>しない。",
        exampleMeaning: "[Even though] it is a large corporation, <productivity> will not <improve> unless an <efficient> {division of labor} system is <built>.",
        extraVocabulary: [
          { wordRuby: "効{こう}率{りつ}的{てき}な", meaning: "Efficient・Effective・Productive" },
          { wordRuby: "構{こう}築{ちく}", meaning: "Construction・Building・Establishment・Building up a system or framework" },
          { wordRuby: "生{せい}産{さん}性{せい}", meaning: "Productivity・Efficiency in production・The ability to produce results relative to the resources used" },
          { wordRuby: "向{こう}上{じょう}", meaning: "Improvement・Enhancement・increase・Advancement to a higher level" }
        ]
      },
      {
        id: 67,
        wordRuby: "処{しょ}分{ぶん}",
        meaning: "To dispose of",
        connector: "する",
        components: [
          { kanji: "処", meaning: "Deal with" },
          { kanji: "分", meaning: "Divide" }
        ],
        example: "長年<愛用した>研究用<機材>を{処分}しなければならない日が来よう[*246*とは]、当時は想像する[*281*だに]しなかった。",
        exampleMeaning: "Back then, I didn't [even] imagine that the day would come when I would have to {dispose of} the research <equipment> I had <cherished> for many years.",
        extraVocabulary: [
          { wordRuby: "愛{あい}用{よう}する", meaning: "To cherish・To use regularly and with affection・To be fond of using・Use something as one's favorite" },
          { wordRuby: "研{けん}究{きゅう}用{よう}", meaning: "For research purposes・Used for research" },
          { wordRuby: "機{き}材{ざい}", meaning: "Equipment・Machinery and materials used for a specific purpose" }
        ]
      },
      {
        id: 68,
        wordRuby: "手{て}分{わ}けする",
        meaning: "To divide up the work・To split up (tasks)・To share the work",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "分ける", meaning: "Divide" }
        ],
        example: "<人手不足>の状況[*278*こととて]、スタッフ全員で{手分けして}作業を進める以外に方法はございません。",
        exampleMeaning: "[Given the circumstance of] a <staff shortage>, there is no other way than for all staff members to {divide up the work} and proceed.",
        extraVocabulary: [
          { wordRuby: "人{ひと}手{で}不{ぶ}足{そく}", meaning: "Labor shortage・Insufficient workforce" },
        ]
      },
      {
        id: 69,
        wordRuby: "使{つか}い分{わ}ける",
        meaning: "To use (something) for different purposes・To allocate (resources) for different uses",
        components: [
          { kanji: "使う", meaning: "Use" },
          { kanji: "分ける", meaning: "Divide" }
        ],
        example: "プロの翻訳者[*284*すら]<文脈>に応じて<類語>を{使い分ける}ことには苦労する場合がある。",
        exampleMeaning: "[Even] professional translators sometimes struggle to {use} <synonyms> {differently} depending on the <context>.",
        extraVocabulary: [
          { wordRuby: "文{ぶん}脈{みゃく}", meaning: "Textual context・Context of conversation・The surrounding text or situation that gives meaning to a word or phrase" },
          { wordRuby: "類{るい}語{ご}", meaning: "Synonym・Word with similar meaning・Related vocabulary" }
        ]
      },
      {
        id: 70,
        wordRuby: "分{ぶん}厚{あつ}い",
        meaning: "Thick (in terms of a portion or amount)",
        components: [
          { kanji: "分", meaning: "Portion" },
          { kanji: "厚", meaning: "Thick" }
        ],
        example: "これほど{分厚い}専門書を一日で読み切るなど、<優秀な>研究者[*284*すら]不可能な話だ。",
        exampleMeaning: "Reading through such a {thick} specialized book in a single day is impossible [even for] an <excellent> researcher.",
        extraVocabulary: [
          { wordRuby: "読{よ}み切{き}る", meaning: "To read through completely・To finish reading" },
          { wordRuby: "優{ゆう}秀{しゅう}な", meaning: "Excellent・Outstanding・Of superior quality・Highly capable" }
        ]
      },
      {
        id: 71,
        wordRuby: "水{すい}分{ぶん}",
        meaning: "Moisture・Water content",
        components: [
          { kanji: "水", meaning: "Water" },
          { kanji: "分", meaning: "Portion" },
        ],
        example: "<猛暑>の中での<野外>作業[*278*こととて]、<こまめに>{水分}を<補給する>ようご<留意>ください。",
        exampleMeaning: "[Given that] this is <outdoor> work in <extreme heat>, please <be careful> to <frequently> <replenish> your {moisture} levels.",
        extraVocabulary: [
          { wordRuby: "猛{もう}暑{しょ}", meaning: "Extreme heat・Scorching heat・Intense summer heat" },
          { wordRuby: "野{や}外{がい}", meaning: "Outdoors・Open air・Outside" },
          { wordRuby: "こまめに", meaning: "Frequently・Diligently・Regularly・In small, repeated actions・At frequent intervals" },
          { wordRuby: "補{ほ}給{きゅう}する", meaning: "To replenish depleted resources・To resupply・To provide what is needed" },
          { wordRuby: "留{りゅう}意{い}", meaning: "Attention・Caution・Keeping something in mind・Being mindful of something・Paying particular attention to a point" }
        ]
      },
      {
        id: 72,
        wordRuby: "言{い}い分{ぶん}",
        meaning: "one's side of the story・excuse・justification",
        components: [
          { kanji: "言う", meaning: "Speak" },
          { kanji: "分", meaning: "Portion" }
        ],
        example: "相手にも<相応>の{言い分}がある[*277*といえども]、今回の<契約><違反>を<不問に付す>ことはできない。",
        exampleMeaning: "[Even though] the other party has <their own> {side of the story}, we cannot <overlook> this <breach> of <contract>.",
        extraVocabulary: [
          { wordRuby: "相{そう}応{おう}", meaning: "Appropriate・Suitable・Corresponding to the situation・Matching" },
          { wordRuby: "契{けい}約{やく}", meaning: "Contract・Agreement・Legal agreement between parties" },
          { wordRuby: "違{い}反{はん}", meaning: "Violation・Breach・Contravention of rules or laws" },
          { wordRuby: "不{ふ}問{もん}", meaning: "No questions asked・Not questioning・Leaving something unexamined・Not holding someone accountable for something" },
          { wordRuby: "付{ふ}す", meaning: "To attach・To append・To add to・To submit or refer something for consideration・To impose or assign (depending on the expression)" },
          { wordRuby: "不{ふ}問{もん}に付{ふ}す", meaning: "To overlook・To disregard・To let something pass・To refrain from holding someone accountable for something" }
        ]
      },
    ],
  },
  '說' : {
    meaning: "Explain",
    words: [
      {
        id: 73,
        wordRuby: "説{せつ}",
        meaning: "Theory・Hypothesis",
        components: [
          { kanji: "説", meaning: "Explain" }
        ],
        example: "<従来><提示>されてきた有名な{説}が<覆される>事態など、<かつて>は考える[*281*だに]しなかったことだ。",
        exampleMeaning: "A situation where a famous, <conventionally> <presented> {theory} is <overturned> is something that was <previously> unthought of [even for a moment].",
        extraVocabulary: [
          { wordRuby: "従{じゅう}来{らい}", meaning: "Conventional・Traditional・Existing・Previously・Up to now" },
          { wordRuby: "提{てい}示{じ}", meaning: "Presentation・Showing or providing information・Offering or putting something forward" },
          { wordRuby: "覆{くつがえ}す", meaning: "To overturn・To overthrow・To reverse" },
          { wordRuby: "かつて", meaning: "Once・Formerly・At one time・In the past" }
        ]
      },
      {
        id: 74,
        wordRuby: "説{と}く",
        meaning: "To explain",
        components: [
          { kanji: "説", meaning: "Explain" }
        ],
        example: "<自ら>がリーダーである[*279*手前]、<組織><改革>の必要性を社員の前で<熱心>に{説か}なければならない。",
        exampleMeaning: "[Given that] I am the leader, I must <passionately> {advocate} the necessity of <organizational> <reform> in front of the employees.",
        extraVocabulary: [
          { wordRuby: "自{みずか}ら", meaning: "Oneself・Personally・By oneself・On one's own initiative" },
          { wordRuby: "組{そ}織{しき}", meaning: "Organization・Organized group・Organizational structure・System・Tissue (in biology)" },
          { wordRuby: "改{かい}革{かく}", meaning: "Reform・Restructuring・Improvement・Change for the better・Making significant changes to an existing system" },
          { wordRuby: "熱{ねっ}心{しん}", meaning: "Enthusiasm・Zeal・Passion・Deeply committed" }
        ]
      },
      {
        id: 75,
        wordRuby: "説{せっ}教{きょう}",
        meaning: "Sermon・Preaching・Lecture・Reprimand",
        connector: "する",
        components: [
          { kanji: "説", meaning: "Explain" },
          { kanji: "教", meaning: "Teach" }
        ],
        example: "失敗した部下に<延々と>{説教}を続けた[*233*ところで]、不満が<募る>[*280*ただ]それ[*280*のみ]である。",
        exampleMeaning: "<Continuously> {reprimanding} a failed subordinate [will result] in [nothing but] <growing> dissatisfaction.",
        extraVocabulary: [
          { wordRuby: "延{えん}々{えん}と", meaning: "Endlessly・Continuously・on and on・Without end・For a very long time" },
          { wordRuby: "募{つの}る", meaning: "To grow stronger・To increase・To intensify・To become more severe" }
        ]
      },
      {
        id: 76,
        wordRuby: "説{せっ}得{とく}",
        meaning: "Persuasion・Convincing・To persuade・To convince",
        components: [
          { kanji: "説", meaning: "Explain" },
          { kanji: "得", meaning: "Gain" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 77,
        wordRuby: "説{せっ}得{とく}力{りょく}",
        meaning: "Persuasive power・Influence・Ability to convince・Power of persuasion",
        components: [
          { kanji: "説得", meaning: "Persuasion" },
          { kanji: "力", meaning: "Power" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 78,
        wordRuby: "仮{か}説{せつ}",
        meaning: "Hypothesis",
        components: [
          { kanji: "仮", meaning: "Temporary" },
          { kanji: "説", meaning: "Explain" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 79,
        wordRuby: "演{えん}説{ぜつ}",
        meaning: "Speech・Oration・Address・Public speaking",
        connector: "する",
        components: [
          { kanji: "演", meaning: "Perform" },
          { kanji: "説", meaning: "Explain" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 80,
        wordRuby: "解{かい}説{せつ}",
        meaning: "Explanation・Interpretation・Commentary",
        connector: "する",
        components: [
          { kanji: "解", meaning: "Break into parts" },
          { kanji: "説", meaning: "Explain" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 81,
        wordRuby: "解{かい}説{せつ}者{しゃ}",
        meaning: "Commentator・Interpreter・Explanator",
        components: [
          { kanji: "解説", meaning: "Explanation" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  '大' : {
    meaning: "Big・Large",
    words: [
      {
        id: 82,
        wordRuby: "大{だい}臣{じん}",
        meaning: "Minister・Secretary of state",
        components: [
          { kanji: "大", meaning: "Big" },
          { kanji: "臣", meaning: "Retainer" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 83,
        wordRuby: "大{たい}気{き}",
        meaning: "Air・Atmosphere・Spirit・Mood",
        components: [
          { kanji: "大", meaning: "Big" },
          { kanji: "気", meaning: "Air" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 84,
        wordRuby: "大{おお}いに",
        meaning: "Greatly・Very much・Extremely",
        components: [
          { kanji: "大", meaning: "Big" },
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 85,
        wordRuby: "大{たい}して〜ない",
        meaning: "Not very much・Not particularly",
        components: [
          { kanji: "大した", meaning: "Great" },
          { kanji: "～ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 86,
        wordRuby: "盛{せい}大{だい}な",
        meaning: "Magnificent・Splendid・Grand・Lavish",
        components: [
          { kanji: "盛", meaning: "Prosper" },
          { kanji: "大", meaning: "Big" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 87,
        wordRuby: "巨{きょ}大{だい}な",
        meaning: "Huge・Enormous・Gigantic",
        components: [
          { kanji: "巨", meaning: "Large" },
          { kanji: "大", meaning: "Big" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 88,
        wordRuby: "壮{そう}大{だい}な",
        meaning: "Mighty・Epic・Grand",
        components: [
          { kanji: "壮", meaning: "Robust" },
          { kanji: "大", meaning: "Big" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 89,
        wordRuby: "ばく大{だい}な",
        meaning: "Tremendous・Enormous・Colossal",
        components: [
          { kanji: "ばく", meaning: "Vast" },
          { kanji: "大", meaning: "Big" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  '体' : {
    meaning: "Body・Form",
    words: [
      {
        id: 90,
        wordRuby: "体{たい}制{せい}",
        meaning: "System",
        components: [
          { kanji: "体", meaning: "Body" },
          { kanji: "制", meaning: "System" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 91,
        wordRuby: "体{たい}質{しつ}",
        meaning: "Physical constitution・Body type/nature",
        components: [
          { kanji: "体", meaning: "Body" },
          { kanji: "質", meaning: "Quality" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 92,
        wordRuby: "体{たい}格{かく}",
        meaning: "Body build・Physique",
        components: [
          { kanji: "体", meaning: "Body" },
          { kanji: "格", meaning: "Form" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 93,
        wordRuby: "天{てん}体{たい}",
        meaning: "Celestial body・Astronomical object",
        components: [
          { kanji: "天", meaning: "Heaven" },
          { kanji: "体", meaning: "Body" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 94,
        wordRuby: "肉{にく}体{たい}",
        meaning: "Body・Physical form",
        components: [
          { kanji: "肉", meaning: "Meat" },
          { kanji: "体", meaning: "Body" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 95,
        wordRuby: "身{しん}体{たい}",
        meaning: "Body",
        components: [
          { kanji: "身", meaning: "Body" },
          { kanji: "体", meaning: "Body" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 96,
        wordRuby: "身{しん}体{たい}的{てき}な",
        meaning: "Physical",
        components: [
          { kanji: "身体", meaning: "Body" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 97,
        wordRuby: "立{りっ}体{たい}的{てき}な",
        meaning: "Three-dimensional",
        components: [
          { kanji: "立", meaning: "Stand" },
          { kanji: "体", meaning: "Body" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  '手': {
    meaning: "Hand",
    words: [
      {
        id: 98,
        wordRuby: "手{て}順{じゅん}",
        meaning: "Procedure・Sequence・Order of steps",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "順", meaning: "Order" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 99,
        wordRuby: "手{て}際{ぎわ}",
        meaning: "Dexterity",
        info: "The ability to perform a difficult action quickly and skillfully with the hands, or to think and act with mental cleverness and quickness",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "際", meaning: "Occasion" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 100,
        wordRuby: "手{しゅ}腕{わん}",
        meaning: "Dexterity・Skill",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "腕", meaning: "Arm" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 101,
        wordRuby: "手{て}書{が}き",
        meaning: "Handwriting・Written by hand",
        connector: "する",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "書き", meaning: "Write" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 102,
        wordRuby: "手{て}厚{あつ}い",
        meaning: "Warm (treatment)・Thoughtful・Considerate・Generous",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "厚い", meaning: "Thick" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 103,
        wordRuby: "手{て}のひら",
        meaning: "Palm of the hand",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "ひら", meaning: "Flat" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 104,
        wordRuby: "手{て}がける",
        meaning: "To be involved in・To handle・To take care of",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "かける", meaning: "Hang" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 105,
        wordRuby: "厚{あつ}手{で}",
        meaning: "Thick・made of thick material",
        info: "厚手 describes something, especially clothing, fabric, paper, towels, etc., that is thicker than usual.",
        components: [
          { kanji: "厚", meaning: "Thick" },
          { kanji: "手", meaning: "Hand" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '目': {
    meaning: "Eyes",
    words: [
      {
        id: 106,
        wordRuby: "目{め}線{せん}",
        meaning: "Viewpoint/ perspective・eye level・line of sight",
        info: "The exact meaning depends on context. The core idea is where someone is looking from, or the perspective from which they see something.",
        components: [
          { kanji: "目", meaning: "Eyes" },
          { kanji: "線", meaning: "Line" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 107,
        wordRuby: "目{め}先{さき}",
        meaning: "Short-term future・what is immediately ahead・short-term concern",
        info: "The core idea is something very close at hand, especially something that matters in the immediate future.",
        components: [
          { kanji: "目", meaning: "Eyes" },
          { kanji: "先", meaning: "Ahead" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 108,
        wordRuby: "目{もっ}下{か}",
        meaning: "currently・at present・for now・at the moment",
        info: "目下 is mainly used in formal or written Japanese to mean “at present / currently.”",
        components: [
          { kanji: "目", meaning: "Eyes" },
          { kanji: "下", meaning: "Down" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 109,
        wordRuby: "目{め}当{あ}て",
        meaning: "purpose・objective・goal・target・what you are looking for / what you are after",
        components: [
          { kanji: "目", meaning: "Eyes" },
          { kanji: "当てる", meaning: "Hit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 110,
        wordRuby: "目{め}を通{とお}す",
        meaning: "look through・read through・glance over・skim/read something quickly to get the general idea",
        info: "It means reading or looking over something from beginning to end, usually without studying every detail carefully.",
        components: [
          { kanji: "目", meaning: "Eyes" },
          { kanji: "通す", meaning: "Through" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 111,
        wordRuby: "目{め}をつぶる",
        meaning: "to close one's eyes・to turn a blind eye to something / overlook something・ignore or tolerate a fault/problem",
        info: "Literal: close your eyes\nFigurative: overlook / turn a blind eye",
        components: [
          { kanji: "目", meaning: "Eyes" },
          { kanji: "つぶる", meaning: "To close eyes" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 112,
        wordRuby: "着{ちゃく}目{もく}",
        meaning: "Focus on・Pay attention to・Take notice of・Place emphasis on a particular point",
        connector: "する",
        info: "The core idea is directing your attention to a particular point or aspect that seems important.",
        components: [
          { kanji: "着", meaning: "Attach" },
          { kanji: "目", meaning: "Eyes" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 113,
        wordRuby: "項{こう}目{もく}",
        meaning: "Item・Category・Point・Entry・Article",
        info: "The core idea is one individual item or category within a list, document, form, set of requirements, etc.",
        components: [
          { kanji: "項", meaning: "Item" },
          { kanji: "目", meaning: "Eyes" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  '入' : {
    meaning: "Enter・Insert・Put in",
    words: [
      {
        id: 114,
        wordRuby: "入{にゅう}手{しゅ}",
        meaning: "To obtain・To acquire",
        connector: "する",
        components: [
          { kanji: "入", meaning: "Enter" },
          { kanji: "手", meaning: "Hand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 115,
        wordRuby: "入{にゅう}浴{よく}",
        meaning: "Bathe・To take a bath",
        connector: "する",
        components: [
          { kanji: "入", meaning: "Enter" },
          { kanji: "浴", meaning: "Bathe" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 116,
        wordRuby: "導{どう}入{にゅう}",
        meaning: "introduction・implementation・adoption・installation・bringing something into use",
        connector: "する",
        info: "The core idea is bringing something new into an existing environment and starting to use it.",
        components: [
          { kanji: "導", meaning: "Guide" },
          { kanji: "入", meaning: "Enter" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 117,
        wordRuby: "介{かい}入{にゅう}",
        meaning: "Intervention・Involvement・Interference・Stepping into a situation",
        connector: "する",
        info: "The core idea is entering into a situation or process and influencing what happens, often when you were not originally directly involved.",
        components: [
          { kanji: "介", meaning: "Mediate" },
          { kanji: "入", meaning: "Enter" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 118,
        wordRuby: "先{せん}入{にゅう}観{かん}",
        meaning: "Preconception・Prejudgment・Preconceived notion・Prejudiced view",
        components: [
          { kanji: "先", meaning: "Before" },
          { kanji: "入", meaning: "Enter" },
          { kanji: "観", meaning: "See" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 119,
        wordRuby: "入{い}れ替{か}える",
        meaning: "To exchange・To replace・To swap",
        components: [
          { kanji: "入れる", meaning: "Put in" },
          { kanji: "替える", meaning: "Swap" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 120,
        wordRuby: "仕{し}入{い}れる",
        meaning: "To purchase for resale・To stock up on・To buy in bulk",
        components: [
          { kanji: "仕", meaning: "Work" },
          { kanji: "入れる", meaning: "Put in" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 121,
        wordRuby: "手{て}に入{い}れる",
        meaning: "To obtain・To acquire・To get hold of・obtain something you wanted or needed",
        info: "The core idea is successfully getting something into your possession.",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "入れる", meaning: "Put in" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  '要': {
    meaning: "Essential・Necessary",
    words: [
      {
        id: 122,
        wordRuby: "要{よう}は",
        meaning: "The point is・in short・in brief・the main point is",
        components: [
          { kanji: "要", meaning: "Essential" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 123,
        wordRuby: "要{よう}約{やく}",
        meaning: "Summary・Abstract・Concise description",
        connector: "する",
        components: [
          { kanji: "要", meaning: "Essential" },
          { kanji: "約", meaning: "Shorten" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 124,
        wordRuby: "要{よう}項{こう}",
        meaning: "Requirements・Essential point",
        components: [
          { kanji: "要", meaning: "Essential" },
          { kanji: "項", meaning: "Item" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 125,
        wordRuby: "要{よう}点{てん}",
        meaning: "Key point・Main point",
        components: [
          { kanji: "要", meaning: "Essential" },
          { kanji: "点", meaning: "Point" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 126,
        wordRuby: "要{よう}因{いん}",
        meaning: "Key factor・Essential cause・Main reason",
        components: [
          { kanji: "要", meaning: "Essential" },
          { kanji: "因", meaning: "Cause" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 127,
        wordRuby: "要{よう}領{りょう}",
        meaning: "knack・know-how",
        info: "The core idea is the essential way or method of doing something efficiently.",
        components: [
          { kanji: "要", meaning: "Essential" },
          { kanji: "領", meaning: "Territory" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 128,
        wordRuby: "要{よう}望{ぼう}",
        meaning: "Request・Demand・Wish・Desire",
        info: "The core idea is something someone wants or hopes another person/organization will do or provide.",
        components: [
          { kanji: "要", meaning: "Necessary" },
          { kanji: "望", meaning: "Hope" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 129,
        wordRuby: "要{よう}請{せい}",
        meaning: "Request・Demand",
        connector: "する",
        info: "The core idea is asking another person, organization, or authority to take a specific action, usually in a more formal or official way.",
        components: [
          { kanji: "要", meaning: "Necessary" },
          { kanji: "請", meaning: "Request" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '不': {
    meaning: "Not・Un-",
    words: [
      {
        id: 130,
        wordRuby: "不{ふ}可{か}",
        meaning: "Not allowed・Not permitted・Unacceptable",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "可", meaning: "Allow" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 131,
        wordRuby: "不{ふ}正{せい}",
        meaning: "Wrongdoing・Improper・Unauthorized・Illicit・Dishonest・Fraudulent",
        info: "The core idea is doing something in a way that violates rules, laws, or proper procedures.",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "正", meaning: "Correct" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 132,
        wordRuby: "不{ふ}況{きょう}",
        meaning: "Economic downturn・Recession",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "況", meaning: "Situation" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 133,
        wordRuby: "不{ふ}明{めい}な",
        meaning: "Unknown・Unclear・Uncertain",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "明", meaning: "Clear" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 134,
        wordRuby: "不{ふ}幸{こう}な",
        meaning: "Unhappy・Unfortunate・Unfortunate circumstance/event",
        info: "The meaning depends on context, but the core idea is lacking happiness or experiencing bad/unfortunate circumstances.",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "幸", meaning: "Happy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 135,
        wordRuby: "不{ふ}用{よう}品{ひん}",
        meaning: "Useless item・Discardable item・Unwanted item",
        components: [
          { kanji: "不用", meaning: "Unwanted" },
          { kanji: "品", meaning: "Item" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 136,
        wordRuby: "不{ふ}向{む}きな",
        meaning: "Unsuitable・Inappropriate for a particular purpose or situation",
        info: "The core idea is something or someone is not a good match for a particular purpose, task, or situation.",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "向", meaning: "Toward" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 137,
        wordRuby: "不{ふ}愉{ゆ}快{かい}な",
        meaning: "Unpleasant・Uncomfortable",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "愉快", meaning: "Pleasant" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  '成': {
    meaning: "Become・Achieve・Accomplish",
    words: [
      {
        id: 138,
        wordRuby: "成{な}り立{た}つ",
        meaning: "to be established・to hold true・to make sense",
        info: "The exact meaning depends on context. The core idea is something being able to exist, work, or be valid based on certain conditions or relationships.",
        components: [
          { kanji: "成る", meaning: "Become" },
          { kanji: "立つ", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 139,
        wordRuby: "成{な}り行{ゆ}き",
        meaning: "Course of events・How things unfold・The way things develop or progress",
        info: "The core idea is how a situation develops naturally, without necessarily being deliberately planned or controlled.",
        components: [
          { kanji: "成る", meaning: "Become" },
          { kanji: "行く", meaning: "Go" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 140,
        wordRuby: "結成{けっせい}",
        meaning: "Formation・Establishment",
        connector: "する",
        info: "The core idea is bringing people together to create a group with a shared purpose.",
        components: [
          { kanji: "結", meaning: "Tie together" },
          { kanji: "成", meaning: "Become" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 141,
        wordRuby: "育{いく}成{せい}",
        meaning: "Development・Nurturing・Cultivation",
        connector: "する",
        info: "The core idea is helping a person, group, or organism grow and develop their abilities over time.",
        components: [
          { kanji: "育", meaning: "Raise" },
          { kanji: "成", meaning: "Become" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 142,
        wordRuby: "形{けい}成{せい}",
        meaning: "Shape・Formation・Molding",
        connector: "する",
        info: "The core idea is gradually forming or shaping something into a particular state, structure, or condition.",
        components: [
          { kanji: "形", meaning: "Form" },
          { kanji: "成", meaning: "Become" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 143,
        wordRuby: "熟{じゅく}成{せい}",
        meaning: "Maturation・Aging・Ripening",
        connector: "する",
        info: "The core idea is something gradually developing or improving over time, often through a natural process.",
        components: [
          { kanji: "熟", meaning: "Mature" },
          { kanji: "成", meaning: "Become" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 144,
        wordRuby: "助{じょ}成{せい}",
        meaning: "Subsidy・Funding・Financial assistance",
        connector: "する",
        info: "The core idea is providing money or other support to help an activity, project, research, or organization succeed.",
        components: [
          { kanji: "助", meaning: "Help" },
          { kanji: "成", meaning: "Become" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 145,
        wordRuby: "助{じょ}成{せい}金{きん}",
        meaning: "Subsidy・Grant money・Financial aid",
        info: "助成金 is money provided by a government, foundation, or other organization to support a particular activity, project, research, or business.",
        components: [
          { kanji: "助成", meaning: "Subsidize" },
          { kanji: "金", meaning: "Money" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  '心': {
    meaning: "Heart",
    words: [
      {
        id: 146,
        wordRuby: "心{しん}理{り}",
        meaning: "Mental state・Psychology",
        components: [
          { kanji: "心", meaning: "Heart" },
          { kanji: "理", meaning: "Reason" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 147,
        wordRuby: "心{こころ}強{づよ}い",
        meaning: "Reassuring・Heartfelt・Genuine・Encouraging",
        components: [
          { kanji: "心", meaning: "Heart" },
          { kanji: "強い", meaning: "Strong" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 148,
        wordRuby: "心{こころ}得{え}る",
        meaning: "To understand or realize something deeply・To be well-informed・To be knowledgeable・To have a good grasp of something",
        info: "means to understand something well enough to know how to act, especially when it involves rules, responsibilities, skills, or proper behavior.",
        components: [
          { kanji: "心", meaning: "Heart" },
          { kanji: "得る", meaning: "To gain" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 149,
        wordRuby: "心{こころ}遣{づか}い",
        meaning: "Thoughtfulness・Consideration・Kindness・consideration for others' feelings or needs",
        info: "It means being thoughtful about another person's feelings or situation and doing something considerate for them.",
        components: [
          { kanji: "心", meaning: "Heart" },
          { kanji: "遣い", meaning: "Usage" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 150,
        wordRuby: "心{こころ}がける",
        meaning: "keep in mind・make an effort to・be mindful of",
        info: "It means to consciously make an effort to do something or maintain a particular attitude or habit.",
        components: [
          { kanji: "心", meaning: "Heart" },
          { kanji: "かける", meaning: "Hang" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 151,
        wordRuby: "心{ここ}地{ち}よい",
        meaning: "Comfortable・Pleasant・Agreeable`",
        components: [
          { kanji: "心", meaning: "Heart" },
          { kanji: "地", meaning: "Ground" },
          { kanji: "よい", meaning: "Good" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 152,
        wordRuby: "肝{かん}心{じん}な",
        meaning: "Essential・Crucial・Very important・Of vital importance",
        info: "肝心な + noun means something is particularly important or essential to the success of something.",
        components: [
          { kanji: "肝", meaning: "Liver" },
          { kanji: "心", meaning: "Heart" },
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 153,
        wordRuby: "好{こう}奇{き}心{しん}",
        meaning: "Curiosity・Interest・Inquisitiveness・Desire to learn or discover something",
        info: "The core idea is a strong desire to know, learn, or experience something new, having an interest in things that are unfamiliar or unusual.",
        components: [
          { kanji: "好", meaning: "Like" },
          { kanji: "奇", meaning: "Strange" },
          { kanji: "心", meaning: "Heart" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '業': {
    meaning: "Work・Business・Industry",
    words: [
      {
        id: 154,
        wordRuby: "業{ぎょう}者{しゃ}",
        meaning: "Contractor・Business operator・Professional",
        info: "refers to a person or company that conducts a particular type of business or provides a specific service.",
        components: [
          { kanji: "業", meaning: "Work" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 155,
        wordRuby: "業{ぎょう}績{せき}",
        meaning: "Business performance・Work achievements",
        info: "Refers to the results or accomplishments of a business or individual's work.",
        components: [
          { kanji: "業", meaning: "Work" },
          { kanji: "績", meaning: "Achievement" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 156,
        wordRuby: "起{き}業{ぎょう}",
        meaning: "Starting a business・Entrepreneurship",
        connector: "する",
        components: [
          { kanji: "起", meaning: "Happen" },
          { kanji: "業", meaning: "Business" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 157,
        wordRuby: "漁{ぎょ}業{ぎょう}",
        meaning: "Fishing industry・Fishing business",
        components: [
          { kanji: "漁", meaning: "Fishing" },
          { kanji: "業", meaning: "Business" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 158,
        wordRuby: "家{か}業{ぎょう}",
        meaning: "Family business・Hereditary profession",
        components: [
          { kanji: "家", meaning: "House" },
          { kanji: "業", meaning: "Business" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 159,
        wordRuby: "従{じゅう}業{ぎょう}員{いん}",
        meaning: "Employee・Staff member",
        components: [
          { kanji: "従", meaning: "Follow" },
          { kanji: "業", meaning: "Work" },
          { kanji: "員", meaning: "Member" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 160,
        wordRuby: "観{かん}光{こう}業{ぎょう}",
        meaning: "Tourism industry",
        components: [
          { kanji: "観光", meaning: "Tourism" },
          { kanji: "業", meaning: "Business" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '一': {
    meaning: "One",
    words: [
      {
        id: 161,
        wordRuby: "一{いっ}切{さい}",
        meaning: "Not at all・Absolutely・Entirely・Without exception",
        info: "一切 has two main uses: it can mean “not at all” with a negative expression, or “everything / entirely” depending on context.\n一切～ない = not at all / absolutely not\n一切～ = everything / entirely",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "切", meaning: "Cut" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 162,
        wordRuby: "一{いっ}種{しゅ}",
        meaning: "A kind of・A type of",
        info: "refers to one particular type or category of something.",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "種", meaning: "Kind" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 163,
        wordRuby: "一{いっ}瞬{しゅん}",
        meaning: "A moment・An instant",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "瞬", meaning: "Moment" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 164,
        wordRuby: "一{いっ}層{そう}",
        meaning: "Even more・Still more・All the more・Further・To a greater degree",
        info: "The image is of adding another layer, so something becomes greater or more intense.",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "層", meaning: "Layer" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 165,
        wordRuby: "一{いっ}帯{たい}",
        meaning: "The entire region・The entire area",
        info: "It refers to an entire area or region, including the surrounding area.",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "帯", meaning: "Belt" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 166,
        wordRuby: "一{いっ}見{けん}",
        meaning: "At first glance・At first sight",
        connector: "する",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "見", meaning: "Look" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 167,
        wordRuby: "一{いち}覧{らん}",
        meaning: "List・Catalog・Overview・Summary",
        connector: "する",
        info: "It refers to a collection of items displayed or organized together so you can see and check them at a glance.",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "覧", meaning: "Look" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '度': {
    meaning: "Level・Degree・Occasion",
    words: [
      {
        id: 168,
        wordRuby: "度{ど}合{ど}い",
        meaning: "Degree of something・Extent・Level・Amount",
        info: "refers to the degree or intensity of a quality, condition, or state. It emphasizes how much or how strongly something is present.",
        components: [
          { kanji: "度", meaning: "Level" },
          { kanji: "合う", meaning: "Fit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 169,
        wordRuby: "角{かく}度{ど}",
        meaning: "Angle",
        info: "Refers to the angle between two lines or surfaces. It can also be used figuratively to mean a perspective or approach to a situation.",
        components: [
          { kanji: "角", meaning: "Angle" },
          { kanji: "度", meaning: "Level" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 170,
        wordRuby: "速{そく}度{ど}",
        meaning: "Speed",
        components: [
          { kanji: "速", meaning: "Fast" },
          { kanji: "度", meaning: "Level" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 171,
        wordRuby: "密{みつ}度{ど}",
        meaning: "Density・Concentration・Amount of something within a given space or area",
        info: "describes how much of something exists within a certain space or volume. So, 密度 means density / degree of compactness.",
        components: [
          { kanji: "密", meaning: "Dense" },
          { kanji: "度", meaning: "Level" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 172,
        wordRuby: "頻{ひん}度{ど}",
        meaning: "Frequency・How often something happens・Rate of occurrence",
        info: "Refers to how often something happens, occurs or is repeated within a certain period of time.",
        components: [
          { kanji: "頻", meaning: "Frequent" },
          { kanji: "度", meaning: "Level" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 173,
        wordRuby: "再{さい}度{ど}",
        meaning: "Again・Once more・A second time",
        components: [
          { kanji: "再", meaning: "Again" },
          { kanji: "度", meaning: "Occasion" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 174,
        wordRuby: "都{つ}度{ど}",
        meaning: "Every time・Each time・Whenever something happens",
        info: "means doing something each time a particular event or situation occurs. It is common in business, instructions, and IT documentation.",
        components: [
          { kanji: "都", meaning: "Each" },
          { kanji: "度", meaning: "Occasion" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
    ]
  },
  '視': {
    meaning: "Look",
    words: [
      {
        id: 175,
        wordRuby: "視{し}線{せん}",
        meaning: "Line of sight・Gaze・Where someone is looking",
        info: "refers to the direction in which someone is looking, or the act of looking at someone or something.",
        components: [
          { kanji: "視", meaning: "Look" },
          { kanji: "線", meaning: "Line" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 176,
        wordRuby: "視{し}野{や}",
        meaning: "Field of view・Range of vision・Perspective・Breadth of one's thinking",
        info: "視野 has two main meanings: the area you can physically see and the range of things you can consider or understand.",
        components: [
          { kanji: "視", meaning: "Look" },
          { kanji: "野", meaning: "Field" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 177,
        wordRuby: "視{し}聴{ちょう}",
        meaning: "Watching and listening・Visual and auditory perception・The act of seeing and hearing",
        connector: "する",
        components: [
          { kanji: "視", meaning: "Look" },
          { kanji: "聴", meaning: "Listen" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 178,
        wordRuby: "視{し}聴{ちょう}者{しゃ}",
        meaning: "Viewer・Audience",
        components: [
          { kanji: "視聴", meaning: "watch and listen" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 179,
        wordRuby: "監{かん}視{し}",
        meaning: "Surveillance・Monitoring・Keeping watch",
        connector: "する",
        info: "The core idea is continuously watching a person, system, or situation to detect changes, problems, or suspicious activity.",
        components: [
          { kanji: "監", meaning: "Supervise" },
          { kanji: "視", meaning: "Look" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 180,
        wordRuby: "無{む}視{し}",
        meaning: "Ignore・Disregard・Pay no attention to・Take no notice of",
        connector: "する",
        info: "The core idea is choosing not to pay attention to something or treating it as if it does not exist.",
        components: [
          { kanji: "無", meaning: "No" },
          { kanji: "視", meaning: "Look" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 181,
        wordRuby: "可{か}視{し}化{か}",
        meaning: "Visualization・Making something visible・Visual representation",
        info: "In IT, 可視化 means representing data, information, or processes in a way that makes them easier to understand, often using graphs, charts, dashboards, or diagrams. So, 可視化 literally means “making something able to be seen.”",
        components: [
          { kanji: "可", meaning: "Allow" },
          { kanji: "視", meaning: "Look" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '立': {
    meaning: "Stand",
    words: [
      {
        id: 182,
        wordRuby: "対{たい}立{りつ}",
        meaning: "Conflict・Confrontation・Disagreement between opposing sides",
        connector: "する",
        info: "The core idea is two people, groups, or opinions standing against each other because they have different positions, interests, or beliefs.",
        components: [
          { kanji: "対", meaning: "Versus" },
          { kanji: "立", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 183,
        wordRuby: "独{どく}立{りつ}",
        meaning: "Independence・Self-reliance・Being free from control or influence of others",
        info: "The core idea is being separate from others and not depending on them, or operating on your own.",
        connector: "する",
        components: [
          { kanji: "独", meaning: "Alone" },
          { kanji: "立", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 184,
        wordRuby: "孤{こ}立{りつ}",
        meaning: "Isolation・Being alone・Lacking support or connection・Being cut off from others",
        connector: "する",
        info: "The core idea is being separated from others and having little or no connection or support from them.",
        components: [
          { kanji: "孤", meaning: "Lonely" },
          { kanji: "立", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 185,
        wordRuby: "確{かく}立{りつ}",
        meaning: "Establishment・Foundation・Setting up",
        connector: "する",
        info: "The core idea is making something solid, reliable, and well-established so that it can function or be relied on.",
        components: [
          { kanji: "確", meaning: "Certain" },
          { kanji: "立", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 186,
        wordRuby: "自{じ}立{りつ}",
        meaning: "Independence・Self-reliance・Be independent",
        connector: "する",
        components: [
          { kanji: "自", meaning: "Self" },
          { kanji: "立", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 187,
        wordRuby: "設{せつ}立{りつ}",
        meaning: "Establishment・Foundation・Setting up an organization or institution",
        connector: "する",
        info: "The core idea is creating a new organization, company, institution, or formal body.",
        components: [
          { kanji: "設", meaning: "Establish" },
          { kanji: "立", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 188,
        wordRuby: "埋{う}め立{た}てる",
        meaning: "To reclaim land・To fill in an area of water with earth・To fill in a space with soil or other material to create new land",
        info: "It means to fill an area such as a sea, lake, or marsh with soil or other materials to create usable land.",
        components: [
          { kanji: "埋める", meaning: "Fill in" },
          { kanji: "立てる", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '作': {
    meaning: "Make・Create",
    words: [
      {
        id: 189,
        wordRuby: "作{さく}戦{せん}",
        meaning: "Tactic・Strategy・Plan of action",
        components: [
          { kanji: "作", meaning: "Make" },
          { kanji: "戦", meaning: "Fight" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 190,
        wordRuby: "作{さ}用{よう}",
        meaning: "Effect・Influence・Action・The way something works or produces a result",
        connector: "する",
        info: "The core idea is something acting on another thing and producing a change or influence.",
        components: [
          { kanji: "作", meaning: "Make" },
          { kanji: "用", meaning: "Use" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 191,
        wordRuby: "作{つく}り上{あ}げる",
        meaning: "To complete・Develop something from start to finish・Accomplish something through effort",
        info: "It emphasizes putting effort into creating something until it is complete.",
        components: [
          { kanji: "作る", meaning: "Make" },
          { kanji: "上げる", meaning: "Done" },
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 192,
        wordRuby: "物{もの}作{づく}り",
        meaning: "Making things・Manufacturing・Craftsmanship・Creating physical products",
        info: "refers to the process of making or manufacturing things, often emphasizing the skill, care, and techniques involved in creating high-quality products.",
        components: [
          { kanji: "物", meaning: "Thing" },
          { kanji: "作る", meaning: "Make" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 193,
        wordRuby: "新{しん}作{さく}",
        meaning: "New creation・New release・Newly released product or work",
        components: [
          { kanji: "新", meaning: "New" },
          { kanji: "作", meaning: "Make" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 194,
        wordRuby: "試{し}作{さく}",
        meaning: "Prototype・Mock-up・Pre-production model",
        connector: "する",
        components: [
          { kanji: "試", meaning: "Try" },
          { kanji: "作", meaning: "Make" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 195,
        wordRuby: "試{し}作{さく}品{ひん}",
        meaning: "Prototype・Mock-up・Pre-production model",
        components: [
          { kanji: "試作", meaning: "Prototype" },
          { kanji: "品", meaning: "Goods" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '感': {
    meaning: "Feeling・Emotion・Sensation",
    words: [
      {
        id: 196,
        wordRuby: "感{かん}性{せい}",
        meaning: "sensibility・Sensitivity・Ability to perceive and appreciate things",
        info: "refers to the ability to sense, feel, and appreciate things in an individual way, especially beauty, art, design, emotions, and subtle impressions.",
        components: [
          { kanji: "感", meaning: "Feeling" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 197,
        wordRuby: "感{かん}染{せん}",
        meaning: "Infection・Contamination・Becoming infected・Infecting someone or something",
        connector: "する",
        info: "The core idea is a virus, bacterium, or other infectious agent entering and spreading within a living organism. In IT, it can also refer to a computer becoming infected with malware.",
        components: [
          { kanji: "感", meaning: "Feeling" },
          { kanji: "染", meaning: "Dye" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 198,
        wordRuby: "直{ちょっ}感{かん}",
        meaning: "Intuition・Instinct・Intuitive judgment・Instant understanding",
        info: "直感 is the ability to understand, judge, or sense something immediately, without consciously reasoning through it.",
        components: [
          { kanji: "直", meaning: "Direct" },
          { kanji: "感", meaning: "Feeling" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 199,
        wordRuby: "共{きょう}感{かん}",
        meaning: "Empathy・Mutual understanding",
        connector: "する",
        components: [
          { kanji: "共", meaning: "Together" },
          { kanji: "感", meaning: "Feeling" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 200,
        wordRuby: "充{じゅう}実{じつ}感{かん}",
        meaning: "Satisfaction・Contentment・Feeling of fulfillment",
        components: [
          { kanji: "充実", meaning: "Fullfilment" },
          { kanji: "感", meaning: "Feeling" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 201,
        wordRuby: "不{ふ}信{しん}感{かん}",
        meaning: "Distrust・Suspicion・Lack of trust or confidence in someone or something",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "信", meaning: "Believe" },
          { kanji: "感", meaning: "Feeling" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '気': {
    meaning: "Feeling・Spirit・Energy",
    words: [
      {
        id: 202,
        wordRuby: "気{き}ままな",
        meaning: "Freely・Doing as one pleases・Doing whatever one wants",
        info: "気ままな + noun describes someone or something that acts or proceeds according to its own wishes, without being restricted by rules, schedules, or other people's expectations.",
        components: [
          { kanji: "気", meaning: "Feeling" },
          { kanji: "まま", meaning: "As it is" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 203,
        wordRuby: "気{き}まぐれな",
        meaning: "Capricious・Unpredictable・Changeable・Changing one's mind or mood frequently",
        info: "気まぐれな + noun describes someone or something whose behavior, decisions, or mood changes unpredictably, often depending on the momentary mood or impulse.",
        components: [
          { kanji: "気", meaning: "Feeling" },
          { kanji: "まぐれ", meaning: "By accident" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 204,
        wordRuby: "気{き}がかりな",
        meaning: "Worrying・Causing concern・Making one anxious",
        info: "気がかりな + noun describes something that makes you feel worried or uneasy because you don't know how it will turn out. The image is something that stays on your mind and makes you feel concerned.",
        components: [
          { kanji: "気", meaning: "Feeling" },
          { kanji: "かかる", meaning: "Hang" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 205,
        wordRuby: "何{なに}気{げ}ない",
        meaning: "Casual・Unconcerned・Not taking it seriously・Without any particular intention",
        info: "何気ない + noun describes something done or said casually, without a particular intention or without seeming especially important.",
        components: [
          { kanji: "何", meaning: "What" },
          { kanji: "気", meaning: "Feeling" },
          { kanji: "ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 206,
        wordRuby: "意{い}気{き}込{ご}む",
        meaning: "Be eager to do something・To become enthusiastic・To get excited about something",
        info: "It describes being full of enthusiasm and determination when preparing to do something or take on a challenge.",
        components: [
          { kanji: "意", meaning: "Thought" },
          { kanji: "気", meaning: "Feeling" },
          { kanji: "込む", meaning: "To get into" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 207,
        wordRuby: "無{む}邪{じゃ}気{き}な",
        meaning: "Innocent・Naive・Simple-minded",
        info: "無邪気な + noun describes someone or something that is innocent, straightforward, and free from malicious intentions.",
        components: [
          { kanji: "無", meaning: "No" },
          { kanji: "邪", meaning: "Evil" },
          { kanji: "気", meaning: "Feeling" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '学': {
    meaning: "Study・Learning・Knowledge",
    words: [
      {
        id: 208,
        wordRuby: "学{がく}者{しゃ}",
        meaning: "Scholar・Academician・Expert in a particular field of study",
        components: [
          { kanji: "学", meaning: "Study" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 209,
        wordRuby: "学{がく}内{ない}",
        meaning: "Within the school or academic institution・Inside the campus",
        components: [
          { kanji: "学", meaning: "Study" },
          { kanji: "内", meaning: "Inside" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 210,
        wordRuby: "在学{ざいがく}",
        meaning: "Being enrolled at・Being a student at・Currently attending an educational institution",
        connector: "する",
        components: [
          { kanji: "在", meaning: "Exist" },
          { kanji: "学", meaning: "Study" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 211,
        wordRuby: "教{きょう}育{いく}学{がく}",
        meaning: "Pedagogy・The study of education・Educational science",
        components: [
          { kanji: "教育", meaning: "Education" },
          { kanji: "学", meaning: "Study" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 212,
        wordRuby: "心{しん}理{り}学{がく}",
        meaning: "Psychology・The study of the human mind and behavior",
        components: [
          { kanji: "心理", meaning: "Psychology" },
          { kanji: "学", meaning: "Study" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 213,
        wordRuby: "脳{のう}科{か}学{がく}",
        meaning: "Neuroscience・The study of the nervous system and the brain",
        components: [
          { kanji: "脳", meaning: "Brain" },
          { kanji: "科学", meaning: "Science" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  '存': {
    meaning: "Exist・Preserve・Maintain",
    words: [
      {
        id: 214,
        wordRuby: "存{ぞん}じる",
        meaning: "To know (humble form)・To think (humble form)",
        components: [
          { kanji: "存", meaning: "Exist" },
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 215,
        wordRuby: "存{そん}続{ぞく}",
        meaning: "Continuation・Survival・Maintaining existence",
        connector: "する",
        info: "The core idea is something continuing to exist or remain in operation over time, even when it faces difficulties or changes. So, 存続 means 'continuing to exist'.",
        components: [
          { kanji: "存", meaning: "Exist" },
          { kanji: "続", meaning: "Continue" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 216,
        wordRuby: "依{い}存{ぞん}",
        meaning: "To depend on or rely on something or someone・Dependence・Reliance",
        connector: "する",
        components: [
          { kanji: "依", meaning: "Lean on" },
          { kanji: "存", meaning: "Exist" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 217,
        wordRuby: "既{き}存{そん}",
        meaning: "Existing・Already established・Pre-existing",
        info: "Refers to something that already exists, rather than something new or newly created.",
        components: [
          { kanji: "既", meaning: "Already" },
          { kanji: "存", meaning: "Exist" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 218,
        wordRuby: "生{せい}存{ぞん}",
        connector: "する",
        meaning: "To live・To survive・Existence・Survival・Being alive",
        info: "Refers to the state of being alive, especially when discussing survival after danger, accidents, disasters, or difficult conditions.",
        components: [
          { kanji: "生", meaning: "Live" },
          { kanji: "存", meaning: "Exist" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 219,
        wordRuby: "共{きょう}存{ぞん}",
        connector: "する",
        meaning: "Co-existence・To exist together・Living together peacefully",
        info: "Refers to two or more people, groups, organisms, or things existing together in the same environment without necessarily eliminating one another.",
        components: [
          { kanji: "共", meaning: "Together" },
          { kanji: "存", meaning: "Exist" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "生": {
    meaning: "Life・Birth・Raw",
    words: [
      {
        id: 220,
        wordRuby: "生{しょう}涯{がい}",
        meaning: "Life span・Lifetime・One's whole life・The period of time from birth to death",
        components: [
          { kanji: "生", meaning: "Life" },
          { kanji: "涯", meaning: "Edge" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 221,
        wordRuby: "生{せい}態{たい}",
        meaning: "Ecology・Living conditions・Way of life of an organism",
        info: "Refers to the way living organisms live, behave, interact with their environment, and maintain their existence.",
        components: [
          { kanji: "生", meaning: "Life" },
          { kanji: "態", meaning: "State" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 222,
        wordRuby: "生{せい}態{たい}系{けい}",
        meaning: "Ecosystem・The community of living organisms and their environment",
        info: "A community of living organisms (animals, plants, microorganisms, etc.) interacting with one another and with their surrounding environment.",
        components: [
          { kanji: "生態", meaning: "Ecology" },
          { kanji: "系", meaning: "System" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 223,
        wordRuby: "共{きょう}生{せい}",
        connector: "する",
        meaning: "Symbiosis・Coexistence・Living together",
        info: "Refers to different organisms living together, often in a mutually beneficial or dependent relationship. It can also describe different people or groups coexisting in society.",
        components: [
          { kanji: "共", meaning: "Together" },
          { kanji: "生", meaning: "Live" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 224,
        wordRuby: "野{や}生{せい}",
        meaning: "Wild・Wildlife・Living in the wild",
        info: "Refers to animals or plants that live naturally in the wild rather than being raised, cultivated, or domesticated by humans.",
        components: [
          { kanji: "野", meaning: "Field" },
          { kanji: "生", meaning: "Live" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 225,
        wordRuby: "人{じん}生{せい}観{かん}",
        meaning: "View of life・Outlook on life・Philosophy of life",
        info: "Refers to a person's beliefs, values, and perspective regarding life, including what they consider important, how they want to live, and what gives life meaning.",
        components: [
          { kanji: "人生", meaning: "Life" },
          { kanji: "観", meaning: "View" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "事": {
    meaning: "Thing・Matter・Event",
    words: [
      {
        id: 226,
        wordRuby: "事{じ}態{たい}",
        meaning: "Situation・Condition・Circumstances・State of affairs",
        info: "Refers to the current state of a situation, especially when it is serious, unexpected, or requires attention. Often used when discussing problems or developments.",
        components: [
          { kanji: "事", meaning: "Thing" },
          { kanji: "態", meaning: "State" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 227,
        wordRuby: "事{じ}象{しょう}",
        meaning: "Phenomenon・Event",
        info: "Refers to an event or phenomenon that happens or can be observed. Common in science, technical documentation, mathematics, and IT.",
        components: [
          { kanji: "事", meaning: "Thing" },
          { kanji: "象", meaning: "Image" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 228,
        wordRuby: "事{じ}項{こう}",
        meaning: "Item・Matter・Particular・Point",
        info: "Refers to a specific matter, item, or point that needs to be considered, discussed, recorded, or addressed.",
        components: [
          { kanji: "事", meaning: "Thing" },
          { kanji: "項", meaning: "Item" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 229,
        wordRuby: "事{じ}例{れい}",
        meaning: "Case・Example・Instance・Illustration of a situation",
        info: "Refers to a concrete example or actual case that illustrates a particular situation, problem, or phenomenon.",
        components: [
          { kanji: "事", meaning: "Thing" },
          { kanji: "例", meaning: "Example" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 230,
        wordRuby: "見{け}事{ごと}な",
        meaning: "Splendid・Magnificent・Brilliant・Impressive",
        info: "Describes something exceptionally good, beautiful, skillful, or impressive. It can refer to achievements, performances, results, or appearances.",
        components: [
          { kanji: "見", meaning: "Look" },
          { kanji: "事", meaning: "Thing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 231,
        wordRuby: "当{とう}事{じ}者{しゃ}",
        meaning: "Person concerned・Party involved・Person directly involved",
        info: "Refers to a person or group directly involved in a particular matter, event, dispute, or situation.",
        components: [
          { kanji: "当", meaning: "Hit" },
          { kanji: "事", meaning: "Thing" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "間": {
    meaning: "Between・Interval・Space",
    words: [
      {
        id: 232,
        wordRuby: "間{あいだ}柄{がら}",
        meaning: "Relationship・Personal relationship・Connection between people",
        info: "Refers to the nature or degree of a relationship between two or more people, especially their social or personal connection.",
        components: [
          { kanji: "間", meaning: "Between" },
          { kanji: "柄", meaning: "Pattern" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 233,
        wordRuby: "間{ま}際{ぎわ}",
        meaning: "Just before・On the verge of・At the last moment",
        info: "Refers to the moment immediately before something happens or just before a deadline or event.",
        components: [
          { kanji: "間", meaning: "Between" },
          { kanji: "際", meaning: "Occasion" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 234,
        wordRuby: "間{ま}違{ちが}いない",
        meaning: "There is no doubt・Certainly・Definitely・It's undoubtedly true",
        components: [
          { kanji: "間違い", meaning: "Error" },
          { kanji: "ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 235,
        wordRuby: "瞬{しゅん}間{かん}",
        meaning: "Moment・Instant・A very short period of time",
        components: [
          { kanji: "瞬", meaning: "Instant" },
          { kanji: "間", meaning: "Between" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 236,
        wordRuby: "隙{すき}間{ま}",
        meaning: "Gap・Opening・Space・Opportunity・A small space or interval between things",
        info: "Refers to an empty space or opening between two objects, surfaces, or things. It can also describe free time between activities.",
        components: [
          { kanji: "隙", meaning: "Space" },
          { kanji: "間", meaning: "Between" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 237,
        wordRuby: "あっという間{ま}",
        meaning: "In the blink of an eye・In no time at all",
        components: [
          { kanji: "あっ", meaning: "Oh!" },
          { kanji: "という", meaning: "That is called" },
          { kanji: "間", meaning: "Between" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "本": {
    meaning: "Book・Origin・Original・Main",
    words: [
      {
        id: 238,
        wordRuby: "本{ほん}場{ば}",
        meaning: "Authentic place of origin・Home of something・Real deal",
        info: "Refers to the place where something originally comes from or is particularly famous for being produced or practiced. Also used to emphasize authentic, genuine versions of things.",
        components: [
          { kanji: "本", meaning: "Original" },
          { kanji: "場", meaning: "Place" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 239,
        wordRuby: "本{ほん}音{ね}",
        meaning: "True feelings・Real intentions・What someone really thinks or feels",
        info: "Refers to someone's genuine thoughts or feelings, as opposed to what they say publicly or what they feel they should say.",
        components: [
          { kanji: "本", meaning: "Original" },
          { kanji: "音", meaning: "Sound" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 240,
        wordRuby: "本{ほん}質{しつ}",
        meaning: "Essence・Fundamental nature・Core",
        info: "Refers to the most fundamental characteristics of something: what it truly is, beyond its appearance or superficial characteristics.",
        components: [
          { kanji: "本", meaning: "Original" },
          { kanji: "質", meaning: "Quality" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 241,
        wordRuby: "本{ほん}質{しつ}的{てき}な",
        meaning: "Essential・Fundamental・Intrinsic・Substantive",
        info: "Describes something related to the fundamental nature or essence of something, rather than superficial details.",
        components: [
          { kanji: "本質", meaning: "Essence" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 242,
        wordRuby: "本{ほん}格{かく}的{てき}な",
        meaning: "Full-scale・Proper・Authentic・Serious・Professional-level",
        components: [
          { kanji: "本", meaning: "Original" },
          { kanji: "格", meaning: "Form" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 243,
        wordRuby: "台{だい}本{ほん}",
        meaning: "Script・Screenplay・Written script",
        info: "A written text containing dialogue, narration, and sometimes stage directions for a movie, TV program, play, or other production.",
        components: [
          { kanji: "台", meaning: "platform" },
          { kanji: "本", meaning: "Book" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "地": {
    meaning: "Ground・Earth・Land",
    words: [
      {
        id: 244,
        wordRuby: "地{ち}区{く}",
        meaning: "District・Area",
        components: [
          { kanji: "地", meaning: "Ground" },
          { kanji: "区", meaning: "Divide" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 245,
        wordRuby: "地{ち}形{けい}",
        meaning: "Terrain・Landform・Topography",
        info: "Refers to the physical shape and features of the Earth's surface, such as mountains, valleys, plains, hills, and plateaus.",
        components: [
          { kanji: "地", meaning: "Ground" },
          { kanji: "形", meaning: "Form" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 246,
        wordRuby: "地{じ}盤{ばん}",
        meaning: "Ground・Ground conditions・Foundation・Geological base",
        info: "Refers to the physical ground or soil beneath a place. It can also mean the foundation or basis of something.",
        components: [
          { kanji: "地", meaning: "Ground" },
          { kanji: "盤", meaning: "Base" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 247,
        wordRuby: "地{ち}球{きゅう}温{おん}暖{だん}化{か}",
        meaning: "Global warming・Climate change",
        components: [
          { kanji: "地球", meaning: "Earth" },
          { kanji: "温暖", meaning: "Warm" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 248,
        wordRuby: "余{よ}地{ち}",
        meaning: "Room・Scope・Possibility・Leeway",
        info: "Refers to available room or opportunity for something to happen, be changed, improved, or considered. Often used in abstract contexts.",
        components: [
          { kanji: "余", meaning: "Extra" },
          { kanji: "地", meaning: "Ground" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 249,
        wordRuby: "生{き}地{じ}",
        meaning: "Fabric・Cloth・Dough・Material",
        info: "The meaning depends on the context:\n・Fabric / cloth: material used to make clothes.\n・Dough: uncooked mixture used to make bread, cakes, cookies, etc.\n・Base material: the original or unprocessed material of something.",
        components: [
          { kanji: "生", meaning: "Live" },
          { kanji: "地", meaning: "Ground" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "引": {
    meaning: "Pull・Draw・Attract",
    words: [
      {
        id: 250,
        wordRuby: "引{ひ}き上{あ}げる",
        meaning: "To pull up・To raise・To increase・To withdraw",
        info: "Refers to physically pulling something upward, raising prices, rates, or standards, or leaving/withdrawing from a place (such as troops or finishing up work for the day).",
        components: [
          { kanji: "引く", meaning: "Pull" },
          { kanji: "上げる", meaning: "Raise" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 251,
        wordRuby: "引{ひ}き起{お}こす",
        meaning: "To cause・To induce・To bring about・To provoke",
        info: "Refers to causing something ( usually an event, problem, illness, or strong reaction ) to happen, often with a nuance of triggering an undesirable or serious outcome.",
        components: [
          { kanji: "引く", meaning: "Pull" },
          { kanji: "起こす", meaning: "Cause" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 252,
        wordRuby: "引{ひ}きずる",
        meaning: "To drag・To trail・To prolong・To dwell on",
        info: "Refers to physically pulling something heavy along the ground, wearing clothes that touch the floor, or figuratively dragging out an issue, decision, or past emotion (such as heartbreak or regret) without letting it go.",
        components: [
          { kanji: "引く", meaning: "Pull" },
          { kanji: "する", meaning: "Drag" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 253,
        wordRuby: "引{ひ}き続{つづ}き",
        meaning: "Continuously・In succession・Without a break・Further",
        info: "Refers to an action, state, or event continuing directly from what came before, often used as an adverb in formal announcements, business emails, or ongoing situations.\nIt functions primarily as an adverb meaning 'continuously' or 'moving right along into the next part'\n続き alone is a noun meaning 'continuation,' 'sequel,' or 'the rest of something'",
        components: [
          { kanji: "引く", meaning: "Pull" },
          { kanji: "続く", meaning: "Continue" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 254,
        wordRuby: "引{ひ}き渡{わた}す",
        meaning: "To hand over・To transfer・To surrender・To extradite",
        info: "Refers to formally transferring possession, responsibility, or custody of something or someone (such as property, keys, a suspect, or authority) from one party to another.\n引き渡す carries a heavier, more official or legal nuance. The 引き- prefix adds the sense of completing a formal transfer of control, ownership, or custody (such as handing over a newly built house to a buyer, transferring a suspect to the police, or passing the baton in a relay race).\n渡す alone is the broad, everyday verb for handing something over to someone (e.g., passing a pen, giving a ticket, or handing over cash at a register).",
        components: [
          { kanji: "引く", meaning: "Pull" },
          { kanji: "渡す", meaning: "Hand over" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 255,
        wordRuby: "長{なが}引{び}く",
        meaning: "To be prolonged・To drag on・To take longer than expected",
        info: "Refers to an undesirable situation, illness, meeting, or negotiation continuing for much longer than planned or hoped.",
        components: [
          { kanji: "長い", meaning: "Long" },
          { kanji: "引く", meaning: "Pull" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "発": {
    meaning: "Out・Departure・Emit・Start",
    words: [
      {
        id: 256,
        wordRuby: "発{はっ}信{しん}",
        meaning: "To transmit・To send out・To dispatch・To broadcast",
        connector: "する",
        info: "Refers to sending out signals, messages, information, or posts from a source such as a phone, transmitter, organization, or social media account.",
        components: [
          { kanji: "発", meaning: "Emit" },
          { kanji: "信", meaning: "Signal" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 257,
        wordRuby: "発{はっ}覚{かく}",
        meaning: "To come to light・To be exposed・To be discovered",
        connector: "する",
        info: "Refers to a hidden fact, crime, scandal, mistake, or secret becoming known or uncovered, usually unintentionally.",
        components: [
          { kanji: "発", meaning: "Emit" },
          { kanji: "覚", meaning: "Awareness" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 258,
        wordRuby: "発{はっ}掘{くつ}",
        meaning: "Excavation・Unearthing・Discovery・Uncovering",
        connector: "する",
        info: "Refers to digging up historical artifacts or remains from the ground, or discovering hidden talent, material, or resources.",
        components: [
          { kanji: "発", meaning: "Out" },
          { kanji: "掘", meaning: "Dig" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 259,
        wordRuby: "発{はっ}酵{こう}",
        meaning: "Fermentation・Leavening",
        connector: "する",
        info: "Refers to a chemical change caused by microorganisms such as yeast or bacteria that produces substances like alcohol, acid, or gas, used in making foods and drinks like bread, miso, sake, or yogurt.",
        components: [
          { kanji: "発", meaning: "Out" },
          { kanji: "酵", meaning: "Ferment" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 260,
        wordRuby: "反{はん}発{ぱつ}",
        meaning: "Resistance・Opposition・Rebellion・Rebound・Repulsion",
        connector: "する",
        info: "Refers to strongly pushing back or reacting negatively against an idea, authority, or attitude, as well as physical repulsion (like magnets) or a sudden rebound in stock prices.",
        components: [
          { kanji: "反", meaning: "Oppose" },
          { kanji: "発", meaning: "Emit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 261,
        wordRuby: "触{しょく}発{はつ}",
        meaning: "Instigation・Triggering・Provocation・Stimulation・Detonation by contact",
        connector: "する",
        info: "Refers to something acting as a spark or stimulus that sets off an event, emotion, reaction, or explosion on contact.",
        components: [
          { kanji: "触", meaning: "Touch" },
          { kanji: "発", meaning: "Out" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "配": {
    meaning: "Distribute・Deliver・Arrange",
    words: [
      {
        id: 262,
        wordRuby: "配{はい}布{ふ}",
        meaning: "Distribution・Handing out・Delivery",
        connector: "する",
        info: "Refers to distributing printed materials, documents, samples, or items to a group of people.",
        components: [
          { kanji: "配", meaning: "Distribute" },
          { kanji: "布", meaning: "Cloth" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 263,
        wordRuby: "配{はい}置{ち}",
        meaning: "Layout・Arrangement・Placement・Deployment・Stationing",
        connector: "する",
        info: "Refers to placing furniture, equipment, or personnel in specific positions according to a plan or purpose.",
        components: [
          { kanji: "配", meaning: "Distribute" },
          { kanji: "置", meaning: "Put" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 264,
        wordRuby: "配{はい}給{きゅう}",
        meaning: "Distribution of supplies・Rationing・Distribution・Supply",
        connector: "する",
        info: "Refers to distributing essential goods, food, or supplies under a controlled system, as well as the distribution of films to movie theaters.",
        components: [
          { kanji: "配", meaning: "Distribute" },
          { kanji: "給", meaning: "Provide" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 265,
        wordRuby: "配{はい}慮{りょ}",
        meaning: "Consideration・Concern・Thoughtfulness・Care",
        connector: "する",
        info: "Refers to carefully thinking about other people's feelings, circumstances, or needs and taking appropriate care in one's actions or words.",
        components: [
          { kanji: "配", meaning: "Distribute" },
          { kanji: "慮", meaning: "Consider" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 266,
        wordRuby: "手{て}配{はい}",
        meaning: "Arrangement・Preparation・Making arrangements・Police search",
        connector: "する",
        info: "Refers to arranging necessary preparations, tickets, or personnel in advance, or issuing an official order to search for and arrest a suspect.",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "配", meaning: "Distribute" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 267,
        wordRuby: "年{ねん}配{ぱい}",
        meaning: "Elderly・Middle-aged and older・Seniority",
        info: "Refers to people who are middle-aged or older, often used politely to describe someone of advanced years.",
        components: [
          { kanji: "年", meaning: "Year" },
          { kanji: "配", meaning: "Distribute" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "新": {
    meaning: "New・Fresh・Novel",
    words: [
      {
        id: 268,
        wordRuby: "新{しん}規{き}",
        meaning: "New・Fresh・Newly established",
        info: "Refers to something being created, registered, started, or opened for the first time, often used in business, contracts, or system registrations.",
        components: [
          { kanji: "新", meaning: "New" },
          { kanji: "規", meaning: "Standard" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 269,
        wordRuby: "新{しん}刊{かん}",
        meaning: "New publication・Newly published book・Latest work・Newly released edition",
        info: "Refers to a book, magazine, or other printed work that has just been published and released to the public.",
        components: [
          { kanji: "新", meaning: "New" },
          { kanji: "刊", meaning: "Publish" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 270,
        wordRuby: "新{しん}築{ちく}",
        meaning: "New construction・Newly built building",
        connector: "する",
        info: "Refers to constructing a brand new house or building, or a property that has been newly built and never previously occupied.",
        components: [
          { kanji: "新", meaning: "New" },
          { kanji: "築", meaning: "Construct" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 271,
        wordRuby: "新{しん}奇{き}な",
        meaning: "Novel・Original・Unusual・Innovative",
        info: "Refers to an idea, design, or phenomenon that feels fresh, unusual, and not seen before, carrying a nuance of curiosity or originality.",
        components: [
          { kanji: "新", meaning: "New" },
          { kanji: "奇", meaning: "Strange" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 272,
        wordRuby: "革{かく}新{しん}",
        meaning: "Reform・Innovation・Renewal",
        info: "Refers to fundamentally changing and modernizing existing systems, ideas, technologies, or organizations for the better.",
        components: [
          { kanji: "革", meaning: "Reform" },
          { kanji: "新", meaning: "New" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "言": {
    meaning: "Speak・Say・Word・Speech",
    words: [
      {
        id: 273,
        wordRuby: "言{げん}動{どう}",
        meaning: "Words and actions・Speech and behavior",
        info: "Refers to both what a person says and how they act, often used when judging someone's character, attitude, or consistency.",
        components: [
          { kanji: "言", meaning: "Speak" },
          { kanji: "動", meaning: "Move" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 274,
        wordRuby: "言{い}い換{か}える",
        meaning: "To rephrase・To put into other words・To paraphrase",
        info: "Refers to expressing the same idea or meaning using different, often clearer or simpler words.",
        components: [
          { kanji: "言う", meaning: "Speak" },
          { kanji: "換える", meaning: "Change" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 275,
        wordRuby: "一{ひと}言{こと}",
        meaning: "A single word・A brief remark・A few words",
        info: "Refers to a short comment, message, or expression, often used when asking someone to say a few words or summarizing something briefly. (Can also be read いちごん in formal contexts.)",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "言", meaning: "Speak" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 276,
        wordRuby: "予{よ}言{げん}",
        meaning: "Prediction・Prophecy・Forecast",
        connector: "する",
        info: "Refers to stating beforehand what will happen in the future, either through intuition, supernatural foresight, or bold estimation.",
        components: [
          { kanji: "予", meaning: "Beforehand" },
          { kanji: "言", meaning: "Speak" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 277,
        wordRuby: "過{か}言{ごん}ではない",
        meaning: "It is no exaggeration to say・Not an overstatement",
        info: "A set expression used to emphasize that a strong statement or praise is completely accurate and justified.",
        components: [
          { kanji: "過", meaning: "Exceed" },
          { kanji: "言", meaning: "Speak" },
          { kanji: "ではない", meaning: "Is not" },
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "書": {
    meaning: "Write・Book・Document",
    words: [
      {
        id: 278,
        wordRuby: "書{しょ}籍{せき}",
        meaning: "Books・Publications・Literature",
        info: "A formal term referring to bound books and published volumes, commonly used in bookstores, libraries, publishing, and academic contexts.",
        components: [
          { kanji: "書", meaning: "Write" },
          { kanji: "籍", meaning: "Register" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 279,
        wordRuby: "書{か}き込{こ}む",
        meaning: "To write in・To fill in・To post online",
        info: "Refers to writing notes or information directly into a notebook, form, or margin, as well as posting a comment or message on an online forum or bulletin board.",
        components: [
          { kanji: "書く", meaning: "Write" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
      id: 280,
      wordRuby: "書{か}き上{あ}げる",
      meaning: "To finish writing・To complete writing",
      info: "Refers to completing a piece of writing, such as a report, manuscript, essay, or novel, from start to finish.",
      components: [
        { kanji: "書く", meaning: "Write" },
        { kanji: "上げる", meaning: "Done" }
      ],
      example: "",
      exampleMeaning: ""
    },
    {
      id: 281,
      wordRuby: "書{か}き進{すす}める",
      meaning: "To proceed with writing・To keep writing",
      info: "Refers to making steady progress while writing a document, story, or article step by step.",
      components: [
        { kanji: "書く", meaning: "Write" },
        { kanji: "進める", meaning: "Advance" }
      ],
      example: "",
      exampleMeaning: ""
    },
    {
      id: 282,
      wordRuby: "誓{せい}約{やく}書{しょ}",
      meaning: "Written pledge・Written oath・Covenant",
      info: "A formal signed document in which a person promises to abide by specific rules, conditions, or obligations, often submitted to an employer, school, or organization.",
      components: [
        { kanji: "誓", meaning: "Vow" },
        { kanji: "約", meaning: "Promise" },
        { kanji: "書", meaning: "Write" }
      ],
      example: "",
      exampleMeaning: ""
    }
    ],
  },
  "品": {
    meaning: "Goods・Article・Quality",
    words: [
      {
        id: 283,
        wordRuby: "品{ひん}質{しつ}",
        meaning: "Quality of a product or service",
        info: "Refers to the standard, grade, or level of excellence of a product, material, or service.",
        components: [
          { kanji: "品", meaning: "Goods" },
          { kanji: "質", meaning: "Quality" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 284,
        wordRuby: "出{しゅっ}品{ぴん}",
        meaning: "Exhibiting・Listing for sale・Putting up for sale",
        connector: "する",
        info: "Refers to putting an item up for sale on an auction or flea market platform, or submitting a work to an exhibition or contest.",
        components: [
          { kanji: "出", meaning: "Out" },
          { kanji: "品", meaning: "Goods" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 285,
        wordRuby: "備{び}品{ひん}",
        meaning: "Supplies・Fixtures・Equipment・Furnishings",
        info: "Refers to durable equipment, furniture, or shared supplies kept on hand for regular use in an office, school, hotel, or facility.",
        components: [
          { kanji: "備", meaning: "Prepare" },
          { kanji: "品", meaning: "Goods" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 286,
        wordRuby: "商{しょう}品{ひん}化{か}",
        meaning: "Commercialization・Merchandising",
        connector: "する",
        info: "Refers to developing an idea, technology, prototype, or character into a finished product ready to be sold on the market.",
        components: [
          { kanji: "商品", meaning: "Product" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 287,
        wordRuby: "必{ひつ}需{じゅ}品{ひん}",
        meaning: "Necessities・Essentials・Essential goods",
        info: "Refers to items that are indispensable for daily life or specific activities, such as food, water, medicine, or basic household goods.",
        components: [
          { kanji: "必", meaning: "Must" },
          { kanji: "需", meaning: "Demand" },
          { kanji: "品", meaning: "Goods" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "者": {
    meaning: "Person・Someone・Individual",
    words: [
      {
        id: 288,
        wordRuby: "後{こう}者{しゃ}",
        meaning: "The latter",
        info: "Refers to the second of two people, things, or options previously mentioned, often contrasted with 前者 (the former).",
        components: [
          { kanji: "後", meaning: "After" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 289,
        wordRuby: "記{き}者{しゃ}",
        meaning: "Reporter・Journalist・Correspondent",
        info: "Refers to a person who gathers information, conducts interviews, and writes or reports news stories for newspapers, magazines, television, or online media.",
        components: [
          { kanji: "記", meaning: "Record" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 290,
        wordRuby: "両{りょう}者{しゃ}",
        meaning: "Both parties・Both sides・Both people",
        info: "Refers to two people, groups, or sides involved in a situation, comparison, agreement, or dispute.",
        components: [
          { kanji: "両", meaning: "Both" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 291,
        wordRuby: "第{だい}三{さん}者{しゃ}",
        meaning: "Third party・Outsider・Bystander",
        info: "Refers to a person or organization not directly involved in a particular transaction, relationship, or dispute, often used in legal, business, or objective contexts.",
        components: [
          { kanji: "第", meaning: "Sequence counter" },
          { kanji: "三", meaning: "Three" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 292,
        wordRuby: "配{はい}偶{ぐう}者{しゃ}",
        meaning: "Spouse・Husband or wife",
        info: "A formal and legal term referring to a person's husband or wife, frequently used on official documents, tax forms, and insurance applications.",
        components: [
          { kanji: "配", meaning: "Distribute" },
          { kanji: "偶", meaning: "Couple" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "論": {
    meaning: "Theory・Argument・Discussion",
    words: [
      {
        id: 293,
        wordRuby: "論{ろん}点{てん}",
        meaning: "Point of argument・Issue・Point at issue",
        info: "Refers to the central point, main question, or core issue being debated or discussed in an argument, meeting, or essay.",
        components: [
          { kanji: "論", meaning: "Argument" },
          { kanji: "点", meaning: "Point" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 294,
        wordRuby: "論{ろん}じる",
        meaning: "To argue・To discuss・To debate",
        info: "Refers to formally discussing, analyzing, or debating a topic, issue, or theory in depth, often in writing or academic contexts.",
        components: [
          { kanji: "論", meaning: "Theory" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 295,
        wordRuby: "反{はん}論{ろん}",
        meaning: "Counterargument・Objection・Rebuttal・Refutation",
        connector: "する",
        info: "Refers to stating an opposing opinion or arguing back against someone's claim, proposal, or criticism.",
        components: [
          { kanji: "反", meaning: "Oppose" },
          { kanji: "論", meaning: "Theory" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 296,
        wordRuby: "評{ひょう}論{ろん}",
        meaning: "Criticism・Critique・Commentary・Review",
        connector: "する",
        info: "Refers to analyzing, evaluating, and expressing critical opinions on literature, art, film, politics, or social issues.",
        components: [
          { kanji: "評", meaning: "Evaluate" },
          { kanji: "論", meaning: "Theory" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 297,
        wordRuby: "評{ひょう}論{ろん}家{か}",
        meaning: "Critic・Commentator・Reviewer",
        info: "Refers to a specialist or writer who professionally analyzes, critiques, and comments on fields such as literature, movies, music, food, or politics.",
        components: [
          { kanji: "評論", meaning: "Criticize" },
          { kanji: "家", meaning: "Professional" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "念": {
    meaning: "Thought・Idea・Feeling・Sense",
    words: [
      {
        id: 298,
        wordRuby: "念{ねん}のため",
        meaning: "Just in case・To be sure・As a precaution",
        info: "An adverbial phrase used when taking an extra step or checking something again to prevent mistakes or unexpected problems.",
        components: [
          { kanji: "念", meaning: "Thought" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 299,
        wordRuby: "念{ねん}願{がん}",
        meaning: "Heart's desire・Long-cherished wish・Earnest wish",
        info: "Refers to a goal, dream, or wish that someone has strongly hoped for and worked toward over a long period of time.",
        components: [
          { kanji: "念", meaning: "Thought" },
          { kanji: "願", meaning: "Wish" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 300,
        wordRuby: "観{かん}念{ねん}",
        meaning: "Idea・Notion・Conception・Resignation",
        info: "Refers to a way of thinking, mental concept, or sense of awareness (such as a sense of time or duty), as well as giving up and accepting one's fate.",
        components: [
          { kanji: "観", meaning: "See" },
          { kanji: "念", meaning: "Thought" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 301,
        wordRuby: "懸{け}念{ねん}",
        meaning: "Concern・Worry・Anxiety・Apprehension",
        connector: "する",
        info: "A formal term referring to lingering worry or unease about a potential risk, problem, or future outcome, often used in business and news.",
        components: [
          { kanji: "懸", meaning: "Hang" },
          { kanji: "念", meaning: "Thought" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 302,
        wordRuby: "概{がい}念{ねん}",
        meaning: "Concept・General idea・Notion",
        info: "Refers to a general, abstract understanding or mental framework formed by grouping the common characteristics of things or ideas.",
        components: [
          { kanji: "概", meaning: "Outline" },
          { kanji: "念", meaning: "Thought" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "面": {
    meaning: "Face・Surface・Aspect",
    words: [
      {
        id: 303,
        wordRuby: "面{めん}談{だん}",
        meaning: "Interview・Face-to-face talk・Consultation・Meeting",
        connector: "する",
        info: "Refers to meeting and speaking directly in person, often used for consultations with teachers, counselors, supervisors, or business clients.",
        components: [
          { kanji: "面", meaning: "Face" },
          { kanji: "談", meaning: "Discuss" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 304,
        wordRuby: "局{きょく}面{めん}",
        meaning: "Aspect・Phase・Situation・Stage",
        info: "Refers to a specific stage, phase, or aspect of a situation, negotiation, game, or event as it unfolds.",
        components: [
          { kanji: "局", meaning: "Situation" },
          { kanji: "面", meaning: "Face" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 305,
        wordRuby: "書{しょ}面{めん}",
        meaning: "Written document・Written form・In writing",
        info: "Refers to official written documents or formal communication on paper, often contrasted with verbal agreements or spoken communication.",
        components: [
          { kanji: "書", meaning: "Write" },
          { kanji: "面", meaning: "Face" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 306,
        wordRuby: "紙{し}面{めん}",
        meaning: "Space on a page・Newspaper page・Printed page",
        info: "Refers to the printed surface or available space of a newspaper, magazine, or sheet of paper, as well as the content published on it.",
        components: [
          { kanji: "紙", meaning: "Paper" },
          { kanji: "面", meaning: "Face" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 307,
        wordRuby: "斜{しゃ}面{めん}",
        meaning: "Slope・Slant・Incline・Hillside",
        info: "Refers to a slanted or inclined surface, such as a hillside, ski slope, or angled ramp.",
        components: [
          { kanji: "斜", meaning: "Slanted" },
          { kanji: "面", meaning: "Face" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "定": {
    meaning: "Set・Fix・Determine・Decide",
    words: [
      {
        id: 308,
        wordRuby: "定{てい}番{ばん}",
        meaning: "Classic・Standard・Staple・Regular item",
        info: "Refers to a product, song, dish, or choice that is consistently popular, reliable, and widely accepted as a standard over time.",
        components: [
          { kanji: "定", meaning: "Determine" },
          { kanji: "番", meaning: "Number" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 309,
        wordRuby: "定{てい}義{ぎ}",
        meaning: "Definition",
        connector: "する",
        info: "Refers to an exact statement or explanation of the meaning, boundaries, or nature of a word, concept, or term.",
        components: [
          { kanji: "定", meaning: "Set" },
          { kanji: "義", meaning: "Righteousness" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 310,
        wordRuby: "判{はん}定{てい}",
        meaning: "Judgment・Decision・Ruling・Verdict",
        connector: "する",
        info: "Refers to officially evaluating and deciding a result, score, pass or fail status, or rule call in sports, exams, tests, or competitions.",
        components: [
          { kanji: "判", meaning: "Judge" },
          { kanji: "定", meaning: "Set" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 311,
        wordRuby: "所{しょ}定{てい}",
        meaning: "Designated・Prescribed・Specified・Fixed",
        info: "A formal term referring to rules, times, places, fees, or procedures that have been officially decided and set in advance.",
        components: [
          { kanji: "所", meaning: "Place" },
          { kanji: "定", meaning: "Set" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 312,
        wordRuby: "肯{こう}定{てい}的{てき}な",
        meaning: "Affirmative・Positive・Supportive",
        info: "Describes an attitude, answer, or perspective that agrees with, approves of, or views something favorably, contrasted with 否定的 (negative).",
        components: [
          { kanji: "肯", meaning: "Agree" },
          { kanji: "定", meaning: "Set" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "特": {
    meaning: "Special・Unique・Particular",
    words: [
      {
        id: 313,
        wordRuby: "特{とっ}化{か}",
        meaning: "Specialization・Focusing exclusively on",
        connector: "する",
        info: "Refers to concentrating resources, skills, or functions on one specific field, purpose, or niche rather than covering many areas.",
        components: [
          { kanji: "特", meaning: "Special" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 314,
        wordRuby: "特{とく}集{しゅう}",
        meaning: "Special feature・Special issue・Special report",
        connector: "する",
        info: "Refers to a dedicated segment, article, or broadcast in a magazine, newspaper, or TV program that explores a single topic in depth.",
        components: [
          { kanji: "特", meaning: "Special" },
          { kanji: "集", meaning: "Gather" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 315,
        wordRuby: "特{とく}色{しょく}",
        meaning: "Characteristic・Distinctive feature・Unique trait",
        info: "Refers to a notable quality or unique appeal that distinguishes a region, school, organization, or product from others.",
        components: [
          { kanji: "特", meaning: "Special" },
          { kanji: "色", meaning: "Color" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 316,
        wordRuby: "特{とく}典{てん}",
        meaning: "Special privilege・Perk・Benefit・Bonus・Special favor",
        info: "Refers to extra benefits, discounts, bonuses, or exclusive rights given to members, early buyers, or specific participants.",
        components: [
          { kanji: "特", meaning: "Special" },
          { kanji: "典", meaning: "Code" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 317,
        wordRuby: "特{とく}有{ゆう}",
        meaning: "Unique to・Characteristic of・Peculiar to",
        info: "Refers to a trait, habit, symptom, or quality that belongs exclusively or distinctively to a specific person, group, region, or thing.",
        components: [
          { kanji: "特", meaning: "Special" },
          { kanji: "有", meaning: "Have" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "制": {
    meaning: "System・Control・Regulation",
    words: [
      {
        id: 318,
        wordRuby: "制{せい}御{ぎょ}",
        meaning: "Control・Regulation・Management",
        connector: "する",
        info: "Refers to controlling and adjusting the operation, speed, or behavior of a machine, system, vehicle, or emotion so it functions properly.",
        components: [
          { kanji: "制", meaning: "System" },
          { kanji: "御", meaning: "Control" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 319,
        wordRuby: "規{き}制{せい}",
        meaning: "Regulation・Restriction・Control",
        connector: "する",
        info: "Refers to official rules, laws, or limits imposed by authorities to restrict certain actions, traffic, businesses, or activities.",
        components: [
          { kanji: "規", meaning: "Standard" },
          { kanji: "制", meaning: "System" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 320,
        wordRuby: "抑{よく}制{せい}",
        meaning: "Suppression・Restraint・Control・Inhibition",
        connector: "する",
        info: "Refers to holding back, curbing, or keeping something in check, such as emotions, inflation, appetite, or the spread of disease.",
        components: [
          { kanji: "抑", meaning: "Repress" },
          { kanji: "制", meaning: "System" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 321,
        wordRuby: "強{きょう}制{せい}",
        meaning: "Force・Compulsion・Coercion・Enforcement",
        connector: "する",
        info: "Refers to forcing someone to do something against their will through authority, rules, or pressure.",
        components: [
          { kanji: "強", meaning: "Strong" },
          { kanji: "制", meaning: "System" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 322,
        wordRuby: "強{きょう}制{せい}的{てき}な",
        meaning: "Compulsory・Mandatory・Forced",
        info: "Describes an action, rule, or measure that is imposed by force or strict obligation, leaving no room for personal choice.",
        components: [
          { kanji: "強制", meaning: "Force" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "時": {
    meaning: "Time・Hour・Moment",
    words: [
      {
        id: 323,
        wordRuby: "時{とき}に",
        meaning: "At times・Occasionally・Sometimes・By the way",
        info: "Used in formal or written language to mean sometimes or on occasion, as well as to abruptly change the subject in conversation (meaning by the way).",
        components: [
          { kanji: "時", meaning: "Time" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 324,
        wordRuby: "一{いち}時{じ}",
        meaning: "For a moment・Temporarily・At one time",
        info: "Refers to a short, temporary period of time or a point in the past.\nCan also be read いっとき with the nuance of a brief moment or passing phase.",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "時", meaning: "Time" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 325,
        wordRuby: "一{いち}時{じ}的{てき}な",
        meaning: "Temporary・Provisional・Short-term",
        info: "Describes a state, measure, or phenomenon that lasts only for a limited time rather than permanently.",
        components: [
          { kanji: "一時", meaning: "One time" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 326,
        wordRuby: "常{じょう}時{じ}",
        meaning: "Always・At all times・Constantly",
        info: "A formal term indicating that something is continuously operating, available, or in effect without interruption.",
        components: [
          { kanji: "常", meaning: "Usual" },
          { kanji: "時", meaning: "Time" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 327,
        wordRuby: "所{しょ}要{よう}時{じ}間{かん}",
        meaning: "Required time・Time needed・Duration",
        info: "Refers to the amount of time necessary to complete a journey, task, process, or procedure.",
        components: [
          { kanji: "所", meaning: "Place" },
          { kanji: "要", meaning: "Necessary" },
          { kanji: "時間", meaning: "Time" },
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "社": {
    meaning: "Company・Society・Shrine",
    words: [
      {
        id: 328,
        wordRuby: "社{しゃ}外{がい}",
        meaning: "Outside the company・External",
        info: "Refers to people, organizations, or environments outside one's own company, such as clients, business partners, or the general public.",
        components: [
          { kanji: "社", meaning: "Company" },
          { kanji: "外", meaning: "Outside" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 329,
        wordRuby: "社{しゃ}会{かい}的{てき}な",
        meaning: "Social・Societal",
        info: "Describes matters, issues, responsibilities, or statuses connected to society as a whole rather than private individuals.",
        components: [
          { kanji: "社会", meaning: "Society" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 330,
        wordRuby: "弊{へい}社{しゃ}",
        meaning: "Our company (humble)",
        info: "A humble business term used in spoken and written Japanese when referring to one's own company while speaking or writing to clients or external parties.",
        components: [
          { kanji: "弊", meaning: "My" },
          { kanji: "社", meaning: "Company" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 331,
        wordRuby: "御{おん}社{しゃ}",
        meaning: "Your company (honorific)",
        info: "An honorific business term used in spoken Japanese, such as during job interviews or meetings, when politely referring to the listener's company (written counterpart is 貴社).",
        components: [
          { kanji: "御", meaning: "Honorable" },
          { kanji: "社", meaning: "Company" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 332,
        wordRuby: "支{し}社{しゃ}",
        meaning: "Branch office・Branch",
        info: "Refers to a regional or local office of a company that operates under the direction of the main headquarters (本社).",
        components: [
          { kanji: "支", meaning: "Support" },
          { kanji: "社", meaning: "Company" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "除": {
    meaning: "Remove・Exclude・Except",
    words: [
      {
        id: 333,
        wordRuby: "除{のぞ}く",
        meaning: "To remove・To exclude・To leave out・Except",
        info: "Refers to removing something unwanted, such as dirt or obstacles, as well as excluding a specific item, person, or case from a group or rule.",
        components: [
          { kanji: "除", meaning: "Remove" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 334,
        wordRuby: "除{じょ}去{きょ}",
        meaning: "Removal・Elimination・Clearing away",
        connector: "する",
        info: "A formal term referring to completely removing or eliminating dirt, stains, obstacles, snow, or unwanted elements.",
        components: [
          { kanji: "除", meaning: "Remove" },
          { kanji: "去", meaning: "Leave" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 335,
        wordRuby: "排{はい}除{じょ}",
        meaning: "Exclusion・Elimination・Removal・Ousting",
        connector: "する",
        info: "Refers to forcefully or deliberately eliminating obstacles, risks, unfair practices, or unwanted people from a group or system.",
        components: [
          { kanji: "排", meaning: "Push aside" },
          { kanji: "除", meaning: "Remove" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 336,
        wordRuby: "免{めん}除{じょ}",
        meaning: "Waive・Exemption・Exoneration・Discharge",
        connector: "する",
        info: "Refers to being officially excused or released from an obligation, fee, tax, penalty, or responsibility.",
        components: [
          { kanji: "免", meaning: "Escape" },
          { kanji: "除", meaning: "Remove" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 337,
        wordRuby: "駆{く}除{じょ}",
        meaning: "Extermination・Eradication・Pest control",
        connector: "する",
        info: "Refers to driving away or exterminating pests, insects, vermin, or computer viruses.",
        components: [
          { kanji: "駆", meaning: "Drive" },
          { kanji: "除", meaning: "Remove" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "風": {
    meaning: "Wind・Style・Manner",
    words: [
      {
        id: 338,
        wordRuby: "風{ふう}土{ど}",
        meaning: "Local climate and culture・Natural features",
        info: "Refers to the natural environment, climate, and terrain of a region, as well as the distinctive local customs and culture shaped by them.",
        components: [
          { kanji: "風", meaning: "Wind" },
          { kanji: "土", meaning: "Soil" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 339,
        wordRuby: "風{ふう}習{しゅう}",
        meaning: "Traditional customs・Tradition・Manners・Practice",
        info: "Refers to traditional customs, habits, and social practices that have been passed down and maintained within a community or society.",
        components: [
          { kanji: "風", meaning: "Wind" },
          { kanji: "習", meaning: "Learn" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 340,
        wordRuby: "風{ふう}潮{ちょう}",
        meaning: "Trend・Tendency・Current・Drift",
        info: "Refers to the general mood, prevailing opinion, or social trend moving through society or a specific era.",
        components: [
          { kanji: "風", meaning: "Wind" },
          { kanji: "潮", meaning: "Tide" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 341,
        wordRuby: "風{かざ}当{あ}たり",
        meaning: "Criticism・Opposition・Harsh treatment",
        info: "Literally the force of the wind blowing against something, commonly used figuratively to describe severe public criticism, backlash, or harsh treatment from others.",
        components: [
          { kanji: "風", meaning: "Wind" },
          { kanji: "当", meaning: "Hit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 342,
        wordRuby: "洋{よう}風{ふう}",
        meaning: "Western style",
        info: "Refers to designs, architecture, food, clothing, or lifestyles modeled after Western countries, contrasted with 和風 (Japanese style).",
        components: [
          { kanji: "洋", meaning: "Western" },
          { kanji: "風", meaning: "Wind" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "当": {
    meaning: "Hit・Appropriate・This",
    words: [
      {
        id: 343,
        wordRuby: "当{とう}～",
        meaning: "This・The said・In question・Current",
        info: "A formal prefix attached to nouns (such as 当社, 当店, 当日) to refer to the specific organization, place, day, or matter currently being addressed.",
        components: [
          { kanji: "当", meaning: "Hit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 344,
        wordRuby: "当{とう}初{しょ}",
        meaning: "At first・Initially・Original・Beginning",
        info: "Refers to the very beginning or initial stage of a plan, project, event, or period of time.",
        components: [
          { kanji: "当", meaning: "Hit" },
          { kanji: "初", meaning: "Beginning" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 345,
        wordRuby: "正{せい}当{とう}な",
        meaning: "Fair・Justifiable・Legitimate・Valid・Proper",
        info: "Describes a reason, right, claim, or action that is morally right, legally valid, fair, and reasonable.",
        components: [
          { kanji: "正", meaning: "Correct" },
          { kanji: "当", meaning: "Hit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 346,
        wordRuby: "相{そう}当{とう}な",
        meaning: "Considerable・Quite・Equivalent・Corresponding",
        info: "Used as an adverb or na-adjective meaning considerably or quite a lot, as well as a noun or verb suffix meaning equivalent to a certain value, rank, or level.",
        components: [
          { kanji: "相", meaning: "Mutual" },
          { kanji: "当", meaning: "Hit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 347,
        wordRuby: "該{がい}当{とう}",
        meaning: "Corresponding・Applicable・Falling under",
        connector: "する",
        info: "A formal term used when a person, item, or case meets specific conditions, rules, categories, or criteria.",
        components: [
          { kanji: "該", meaning: "Correspond" },
          { kanji: "当", meaning: "Hit" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "絶": {
    meaning: "Cut off・Discontinue",
    words: [
      {
        id: 348,
        wordRuby: "絶{た}つ",
        meaning: "To cut off・To abstain from・To eradicate",
        info: "Refers to completely cutting off a connection, supply, communication, or bad habit, or putting a decisive end to something.",
        components: [
          { kanji: "絶", meaning: "Cut off" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 349,
        wordRuby: "絶{ぜっ}叫{きょう}",
        meaning: "Scream・Shriek・Exclamation",
        connector: "する",
        info: "Refers to letting out a loud, piercing scream or shout out of extreme fear, pain, shock, or thrill (such as on a roller coaster).",
        components: [
          { kanji: "絶", meaning: "Cut off" },
          { kanji: "叫", meaning: "Shout" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 350,
        wordRuby: "絶{ぜつ}滅{めつ}",
        meaning: "Extinction・Extermination・To go extinct",
        connector: "する",
        info: "Refers to the complete disappearance or dying out of a species, family line, or group of living organisms.",
        components: [
          { kanji: "絶", meaning: "Cut off" },
          { kanji: "滅", meaning: "Perish" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 351,
        wordRuby: "絶{ぜつ}大{だい}な",
        meaning: "Immense・Enormous・Tremendous・Absolute",
        info: "Describes an exceptionally large degree of influence, trust, support, popularity, or power that surpasses ordinary levels.",
        components: [
          { kanji: "絶", meaning: "Cut off" },
          { kanji: "大", meaning: "Big" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 352,
        wordRuby: "絶{ぜっ}対{たい}的{てき}な",
        meaning: "Absolute・Unconditional・Complete・Total",
        info: "Describes something that holds true without exception, conditions, or comparison, such as absolute trust, majority, or authority.",
        components: [
          { kanji: "絶対", meaning: "Absolutely" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "強": {
    meaning: "Strong・Powerful・Forceful",
    words: [
      {
        id: 353,
        wordRuby: "強{つよ}み",
        meaning: "Strength・Strong point・Advantage・Asset",
        info: "Refers to an advantageous quality, skill, or characteristic that gives a person, company, or product an edge over others, contrasted with 弱み (weakness).",
        components: [
          { kanji: "強", meaning: "Strong" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 354,
        wordRuby: "強{つよ}まる",
        meaning: "To get stronger・To intensify・To gain strength",
        info: "An intransitive verb describing wind, rain, feelings, trends, or influences naturally becoming stronger or more intense.",
        components: [
          { kanji: "強", meaning: "Strong" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 355,
        wordRuby: "強{し}いる",
        meaning: "To force・To compel・To coerce・To impose",
        info: "A formal verb meaning to force someone to endure hardship, obey a rule, or do something against their will.",
        components: [
          { kanji: "強", meaning: "Strong" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 356,
        wordRuby: "強{ごう}引{いん}な",
        meaning: "Forceful・Pushy・Overbearing・High-handed",
        info: "Describes pushing ahead with one's own plans, methods, or demands aggressively while ignoring opposition or others' circumstances.",
        components: [
          { kanji: "強", meaning: "Strong" },
          { kanji: "引", meaning: "Pull" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 357,
        wordRuby: "粘{ねば}り強{づよ}い",
        meaning: "Tenacious・Persistent・Persevering・Resilient",
        info: "Describes refusing to give up easily and continuing to put in steady effort despite difficulties, setbacks, or long challenges.",
        components: [
          { kanji: "粘る", meaning: "Persist" },
          { kanji: "強い", meaning: "Strong" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "回": {
    meaning: "Turn・Go around・Times・Revolve",
    words: [
      {
        id: 358,
        wordRuby: "回{かい}路{ろ}",
        meaning: "Circuit・Loop",
        info: "Refers to a closed path through which electric current flows, as well as neural pathways or cyclical routes.",
        components: [
          { kanji: "回", meaning: "Turn" },
          { kanji: "路", meaning: "Road" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 359,
        wordRuby: "上{うわ}回{まわ}る",
        meaning: "To exceed・To surpass・To top・To be higher than",
        info: "Refers to numbers, figures, results, or performance rising above a previous record, expectation, or standard, contrasted with 下回る (to fall below).",
        components: [
          { kanji: "上", meaning: "Above" },
          { kanji: "回る", meaning: "Go around" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 360,
        wordRuby: "後{あと}回{まわ}し",
        meaning: "Postponing・Putting off・Leaving until later",
        info: "Refers to delaying a task, decision, or issue and giving lower priority to it compared to other immediate matters.",
        components: [
          { kanji: "後", meaning: "After" },
          { kanji: "回す", meaning: "Go around" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 361,
        wordRuby: "振{ふ}り回{まわ}す",
        meaning: "To swing・To wave around・To order around・To manipulate",
        info: "Literally means swinging or waving an object around, and figuratively describes tossing someone around emotionally or making others run around at one's whim.",
        components: [
          { kanji: "振る", meaning: "Wave" },
          { kanji: "回す", meaning: "Go around" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 362,
        wordRuby: "動{うご}き回{まわ}る",
        meaning: "To move around・To run about・To bustle around",
        info: "Describes moving actively and busily from place to place without staying still.",
        components: [
          { kanji: "動く", meaning: "Move" },
          { kanji: "回る", meaning: "Go around" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "費": {
    meaning: "Expense・Cost・Spend",
    words: [
      {
        id: 363,
        wordRuby: "費{つい}やす",
        meaning: "To spend・To expend・To devote・To consume",
        info: "Refers to spending money, time, effort, or energy toward a specific goal, activity, or period of preparation.",
        components: [
          { kanji: "費", meaning: "Expense" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 364,
        wordRuby: "出{しゅっ}費{ぴ}",
        meaning: "Expense・Expenditure・Outlay・Spending",
        info: "Refers to money paid out for living costs, events, purchases, or business operations, often emphasizing unexpected or extra spending.",
        components: [
          { kanji: "出", meaning: "Out" },
          { kanji: "費", meaning: "Spend" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 365,
        wordRuby: "浪{ろう}費{ひ}",
        meaning: "Waste・Extravagance・Squandering",
        connector: "する",
        info: "Refers to spending money, time, or resources carelessly and unnecessarily without getting meaningful value in return.",
        components: [
          { kanji: "浪", meaning: "Waste" },
          { kanji: "費", meaning: "Spend" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 366,
        wordRuby: "維{い}持{じ}費{ひ}",
        meaning: "Maintenance cost・Upkeep expense・Running cost",
        info: "Refers to ongoing expenses required to keep equipment, vehicles, buildings, systems, or memberships operating in good condition.",
        components: [
          { kanji: "維持", meaning: "Maintain" },
          { kanji: "費", meaning: "Expense" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "進": {
    meaning: "Advance・Proceed・Promote",
    words: [
      {
        id: 367,
        wordRuby: "進{しん}化{か}",
        meaning: "Evolution・Development・Progress",
        connector: "する",
        info: "Refers to biological evolution over generations, as well as significant advancement or upgrading in technology, systems, skills, or products.",
        components: [
          { kanji: "進", meaning: "Advance" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 368,
        wordRuby: "進{しん}呈{てい}",
        meaning: "Giving away・Gifting",
        connector: "する",
        info: "A formal business or promotional term referring to presenting a gift, prize, voucher, or complimentary item to someone.",
        components: [
          { kanji: "進", meaning: "Advance" },
          { kanji: "呈", meaning: "Present" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 369,
        wordRuby: "推{すい}進{しん}",
        meaning: "Push forward・Driving forward",
        connector: "する",
        info: "Refers to actively pushing forward a plan, project, policy, or reform toward completion, as well as physical forward thrust in vehicles or rockets.",
        components: [
          { kanji: "推", meaning: "Push" },
          { kanji: "進", meaning: "Advance" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 370,
        wordRuby: "促{そく}進{しん}",
        meaning: "Promotion・Acceleration・Encouragement・Facilitation",
        connector: "する",
        info: "Refers to actively stimulating, speeding up, or encouraging the growth, sales, digestion, or progress of something.",
        components: [
          { kanji: "促", meaning: "Urge" },
          { kanji: "進", meaning: "Advance" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "推": {
    meaning: "Push・Recommend・Guess",
    words: [
      {
        id: 371,
        wordRuby: "推{すい}測{そく}",
        meaning: "Estimate・Guess・Speculation",
        connector: "する",
        info: "Refers to forming a guess or hypothesis about something unknown based on available clues, circumstances, or intuition.",
        components: [
          { kanji: "推", meaning: "Push" },
          { kanji: "測", meaning: "Measure" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 372,
        wordRuby: "推{すい}定{てい}",
        meaning: "Estimation・Presumption・Inference",
        connector: "する",
        info: "Refers to estimating a value, age, time, or fact based on data, evidence, or legal standards, carrying a more objective basis than 推測.",
        components: [
          { kanji: "推", meaning: "Push" },
          { kanji: "定", meaning: "Determine" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 373,
        wordRuby: "推{すい}移{い}",
        meaning: "Transition・Changes over time",
        connector: "する",
        info: "Refers to how numbers, situations, trends, or conditions gradually change and shift over time, often shown in graphs or reports.",
        components: [
          { kanji: "推", meaning: "Push" },
          { kanji: "移", meaning: "Shift" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 374,
        wordRuby: "推{すい}薦{せん}",
        meaning: "Recommendation・Endorsement・Nomination",
        connector: "する",
        info: "Refers to formally recommending a person, book, product, or candidate as worthy or suitable.",
        components: [
          { kanji: "推", meaning: "Push" },
          { kanji: "薦", meaning: "Recommend" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "止": {
    meaning: "Stop・Cease・Halt",
    words: [
      {
        id: 375,
        wordRuby: "足{あし}止{ど}め",
        meaning: "Being stuck・Being stranded・Being held up・Confinement",
        connector: "する",
        info: "Refers to being prevented from leaving or moving forward due to bad weather, transport delays, crowds, or orders to stay put.",
        components: [
          { kanji: "足", meaning: "Step" },
          { kanji: "止", meaning: "Stop" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 376,
        wordRuby: "受{う}け止{と}める",
        meaning: "To accept・To catch・To stop・To take seriously",
        info: "Literally means catching a thrown object or absorbing an impact, and figuratively means taking criticism, news, or someone's feelings seriously and accepting them.",
        components: [
          { kanji: "受ける", meaning: "Receive" },
          { kanji: "止める", meaning: "Stop" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 377,
        wordRuby: "食{く}い止{と}める",
        meaning: "To stop・To hold back・To stem・To check・To prevent",
        info: "Refers to stopping the spread, worsening, or advance of something undesirable, such as a fire, disease, decline, or enemy.",
        components: [
          { kanji: "食う", meaning: "Eat" },
          { kanji: "止める", meaning: "Stop" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 378,
        wordRuby: "日{ひ}焼{や}け止{ど}めクリーム",
        meaning: "Sunscreen cream・Sunblock cream",
        info: "A cream applied to the skin to protect against ultraviolet rays and prevent sunburn or tanning, combining 日焼け止め (sunscreen) with クリーム (cream).",
        components: [
          { kanji: "日焼け", meaning: "Sunburn" },
          { kanji: "止める", meaning: "Stop" },
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "証": {
    meaning: "Evidence・Proof・Certificate",
    words: [
      {
        id: 379,
        wordRuby: "証{あか}し",
        meaning: "Proof・Evidence・Token・Testimony",
        info: "Refers to tangible proof, a sign, or a token demonstrating love, friendship, loyalty, existence, or effort, often written simply as 証.",
        components: [
          { kanji: "証", meaning: "Proof" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 380,
        wordRuby: "証{しょう}言{げん}",
        meaning: "Testimony・Witness statement・Evidence",
        connector: "する",
        info: "Refers to a formal statement given by a witness in court or an account provided by someone who directly saw or experienced an event.",
        components: [
          { kanji: "証", meaning: "Proof" },
          { kanji: "言", meaning: "Say" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 381,
        wordRuby: "実{じっ}証{しょう}",
        meaning: "Demonstration・Verification",
        connector: "する",
        info: "Refers to proving a theory, hypothesis, or effectiveness through concrete facts, data, or actual experiments.",
        components: [
          { kanji: "実", meaning: "Actual" },
          { kanji: "証", meaning: "Proof" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 382,
        wordRuby: "検{けん}証{しょう}",
        meaning: "Verification・Inspection・Validation・Investigation",
        connector: "する",
        info: "Refers to carefully examining and testing data, hypotheses, systems, or past events to confirm accuracy, safety, or cause.",
        components: [
          { kanji: "検", meaning: "Investigate" },
          { kanji: "証", meaning: "Proof" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "集": {
    meaning: "Gather・Collect・Assemble",
    words: [
      {
        id: 383,
        wordRuby: "集{しゅう}客{きゃく}",
        meaning: "Attracting customers・Drawing crowds",
        connector: "する",
        info: "A business and marketing term referring to bringing customers, visitors, or audiences to a store, event, or website.",
        components: [
          { kanji: "集", meaning: "Gather" },
          { kanji: "客", meaning: "Guest" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 384,
        wordRuby: "集{しゅう}約{やく}",
        meaning: "Sum up・Consolidation・Aggregation・Integration・Summarization",
        connector: "する",
        info: "Refers to bringing scattered information, opinions, facilities, or operations together into one unified place or concise form.",
        components: [
          { kanji: "集", meaning: "Gather" },
          { kanji: "約", meaning: "Shorten" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 385,
        wordRuby: "収{しゅう}集{しゅう}",
        meaning: "Collection・Gathering・Accumulation",
        connector: "する",
        info: "Refers to systematically collecting items, data, information, or waste, such as stamp collecting, data gathering, or garbage collection.",
        components: [
          { kanji: "収", meaning: "Obtain" },
          { kanji: "集", meaning: "Gather" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 386,
        wordRuby: "かき集{あつ}める",
        meaning: "To scrape together・To rake up・To gather up",
        info: "Refers to gathering scattered things, money, information, or people from various sources with great effort, often in a hurry.",
        components: [
          { kanji: "かく", meaning: "Scratch" },
          { kanji: "集める", meaning: "Gather" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "明": {
    meaning: "Clear・Bright・Light",
    words: [
      {
        id: 387,
        wordRuby: "発{はつ}明{めい}",
        meaning: "Invention",
        connector: "する",
        info: "Refers to creating a new device, method, technology, or process that did not exist before, contrasted with 発見 (discovery).",
        components: [
          { kanji: "発", meaning: "Out" },
          { kanji: "明", meaning: "Clear" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 388,
        wordRuby: "判{はん}明{めい}",
        meaning: "Becoming clear・Confirmation・Identification",
        connector: "する",
        info: "Refers to a previously unknown fact, cause, or identity becoming clear through investigation, testing, or new evidence.",
        components: [
          { kanji: "判", meaning: "Judge" },
          { kanji: "明", meaning: "Clear" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 389,
        wordRuby: "表{ひょう}明{めい}",
        meaning: "Announcement・Declaration・Expression・Statement",
        connector: "する",
        info: "Refers to publicly and clearly stating one's intention, stance, opinion, or decision, such as announcing candidacy or expressing gratitude.",
        components: [
          { kanji: "表", meaning: "Surface" },
          { kanji: "明", meaning: "Clear" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 390,
        wordRuby: "解{かい}明{めい}",
        meaning: "Clarification・Elucidation・Solving・Unraveling",
        connector: "する",
        info: "Refers to thoroughly investigating and explaining the underlying mechanism, cause, or mystery behind a phenomenon or problem.",
        components: [
          { kanji: "解", meaning: "Break into parts" },
          { kanji: "明", meaning: "Clear" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "同": {
    meaning: "Same・Identical・Equal",
    words: [
      {
        id: 391,
        wordRuby: "同{おな}じく",
        meaning: "Similarly・Likewise・In the same way",
        info: "Used as an adverb or conjunction meaning in the same manner or likewise, often when introducing another item sharing the same status or attribute.",
        components: [
          { kanji: "同", meaning: "Same" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 392,
        wordRuby: "同{どう}封{ふう}",
        meaning: "Enclosure・Enclosing in the same envelope",
        connector: "する",
        info: "A formal correspondence term referring to placing an additional document, brochure, or item inside the same envelope or package.",
        components: [
          { kanji: "同", meaning: "Same" },
          { kanji: "封", meaning: "Seal" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 393,
        wordRuby: "同{どう}様{よう}な",
        meaning: "Similar・Identical・Of the same kind",
        info: "A formal adjective describing something that is the same as or very similar to a previously mentioned case, method, or condition.",
        components: [
          { kanji: "同", meaning: "Same" },
          { kanji: "様", meaning: "Condition" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 394,
        wordRuby: "賛{さん}同{どう}",
        meaning: "Approval・Agreement・Endorsement・Support",
        connector: "する",
        info: "Refers to agreeing with and supporting someone else's opinion, proposal, policy, or cause.",
        components: [
          { kanji: "賛", meaning: "Agree" },
          { kanji: "同", meaning: "Same" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "数": {
    meaning: "Number・Count・Several",
    words: [
      {
        id: 395,
        wordRuby: "数{かず}々{かず}",
        meaning: "Many・Numerous・A great number of",
        info: "A formal expression emphasizing a large quantity or variety of achievements, memories, difficulties, or items, often followed by の.",
        components: [
          { kanji: "数", meaning: "Number" },
          { kanji: "々", meaning: "Iteration mark" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 396,
        wordRuby: "数{すう}値{ち}",
        meaning: "Numerical value・Figure・Reading",
        info: "Refers to a specific number obtained through measurement, testing, or calculation, such as blood test results, statistics, or data values.",
        components: [
          { kanji: "数", meaning: "Number" },
          { kanji: "値", meaning: "Value" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 397,
        wordRuby: "口{くち}数{かず}",
        meaning: "Talkativeness",
        info: "Refers to how much someone talks, commonly used in expressions like 口数が少ない (taciturn, quiet) or 口数が多い (talkative).",
        components: [
          { kanji: "口", meaning: "Mouth" },
          { kanji: "数", meaning: "Number" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 398,
        wordRuby: "手{て}数{すう}",
        meaning: "Trouble・Bother・Effort・Inconvenience",
        info: "Note: Read as てすう (distinct from てかず, number of moves), it refers to the time, labor, and trouble required to do something, commonly heard in polite expressions like お手数をおかけします (Sorry to trouble you).",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "数", meaning: "Number" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "極": {
    meaning: "Extreme・Ultimate・Pole",
    words: [
      {
        id: 399,
        wordRuby: "極{きわ}める",
        meaning: "To master・To reach the peak・To carry to extremes",
        info: "Refers to mastering an art, skill, or field completely, or reaching the utmost limit of a state such as luxury, confusion, or difficulty.",
        components: [
          { kanji: "極", meaning: "Extreme" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 400,
        wordRuby: "極{きわ}めて",
        meaning: "Extremely・Exceedingly・Very",
        info: "A formal adverb used in writing and speeches to emphasize an exceptionally high degree, equivalent to 非常に.",
        components: [
          { kanji: "極", meaning: "Extreme" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 401,
        wordRuby: "極{きょく}端{たん}な",
        meaning: "Extreme・Excessive・Radical・Polarized",
        info: "Describes opinions, behavior, examples, or differences that go far beyond normal limits toward one end or the other.",
        components: [
          { kanji: "極", meaning: "Extreme" },
          { kanji: "端", meaning: "Edge" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 402,
        wordRuby: "見{み}極{きわ}める",
        meaning: "To judge accurately・To ascertain・To see through",
        info: "Refers to carefully observing and assessing the true nature, timing, safety, or future prospects of something before making a decision.",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "極める", meaning: "Master" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "量": {
    meaning: "Amount・Quantity・Volume",
    words: [
      {
        id: 403,
        wordRuby: "交{こう}通{つう}量{りょう}",
        meaning: "Traffic volume・Amount of traffic",
        info: "Refers to the number of vehicles or pedestrians passing through a road, intersection, or route within a given period of time.",
        components: [
          { kanji: "交通", meaning: "Traffic" },
          { kanji: "量", meaning: "Amount" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 404,
        wordRuby: "情{じょう}報{ほう}量{りょう}",
        meaning: "Amount of information・Data volume",
        info: "Refers to the quantity or density of knowledge, facts, or digital data contained in a message, book, broadcast, or system.",
        components: [
          { kanji: "情報", meaning: "Information" },
          { kanji: "量", meaning: "Amount" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 405,
        wordRuby: "降{こう}水{すい}量{りょう}",
        meaning: "Precipitation・Rainfall・Amount of rainfall",
        info: "A meteorological term referring to the total amount of rain, snow, hail, or sleet falling over a specific area during a set period, typically measured in millimeters.",
        components: [
          { kanji: "降", meaning: "Descend" },
          { kanji: "水", meaning: "Water" },
          { kanji: "量", meaning: "Amount" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 406,
        wordRuby: "漁{ぎょ}獲{かく}量{りょう}",
        meaning: "Amount of fish caught",
        info: "Refers to the total weight or quantity of fish and marine products caught by fisheries over a specific period or in a specific region.",
        components: [
          { kanji: "漁", meaning: "Fishing" },
          { kanji: "獲", meaning: "Catch" },
          { kanji: "量", meaning: "Amount" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "放": {
    meaning: "Release・Emit・Let go",
    words: [
      {
        id: 407,
        wordRuby: "放{ほう}置{ち}",
        meaning: "Neglect・Leave unattended・Leaving as is・Abandonment",
        connector: "する",
        info: "Refers to leaving an object, problem, illness, or situation unattended without taking necessary care, action, or cleanup, such as illegally parked bicycles (放置自転車).",
        components: [
          { kanji: "放", meaning: "Release" },
          { kanji: "置", meaning: "Put" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 408,
        wordRuby: "放{ほう}り出{だ}す",
        meaning: "To throw out・To toss out・To abandon・To quit halfway・To give up",
        info: "Literally means tossing something outside, and figuratively means abandoning a job, responsibility, or task midway or expelling someone.",
        components: [
          { kanji: "放る", meaning: "Release" },
          { kanji: "出す", meaning: "Out" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 409,
        wordRuby: "放{ほお}っておく",
        meaning: "To leave alone・To leave as is・To ignore",
        info: "Often pronounced ほっとく in casual speech, meaning to leave someone or something undisturbed without interfering or taking action.",
        components: [
          { kanji: "放る", meaning: "Release" },
          { kanji: "おく", meaning: "Put" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 410,
        wordRuby: "奔{ほん}放{ぽう}な",
        meaning: "Uninhibited・Free-spirited・Wild・Extravagant",
        info: "Describes acting freely according to one's own impulses and desires without being bound by conventions or others' opinions, often seen in 自由奔放 (free and uninhibited).",
        components: [
          { kanji: "奔", meaning: "Run" },
          { kanji: "放", meaning: "Release" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "前": {
    meaning: "Before・In front・Previous",
    words: [
      {
        id: 411,
        wordRuby: "前{まえ}もって",
        meaning: "In advance・Beforehand・Ahead of time",
        info: "Refers to preparing, notifying, or arranging something prior to an event or deadline, similar to あらかじめ.",
        components: [
          { kanji: "前", meaning: "Before" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 412,
        wordRuby: "前{ぜん}者{しゃ}",
        meaning: "The former",
        info: "Refers to the first-mentioned person, group, or option out of two previously stated items, contrasted with 後者 (the latter).",
        components: [
          { kanji: "前", meaning: "Before" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 413,
        wordRuby: "前{まえ}置{お}き",
        meaning: "Introduction・Introductory remarks・Prelude",
        connector: "する",
        info: "Refers to preliminary remarks or explanations given before getting to the main topic, request, or point of a speech or piece of writing.",
        components: [
          { kanji: "前", meaning: "Before" },
          { kanji: "置く", meaning: "Place" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 414,
        wordRuby: "腕{うで}前{まえ}",
        meaning: "Skill・Ability・Proficiency・Craftsmanship",
        info: "Refers to practical skill or mastery in hands-on or technical areas such as cooking, sports, crafts, or professional work.",
        components: [
          { kanji: "腕", meaning: "Arm" },
          { kanji: "前", meaning: "Before" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "継": {
    meaning: "Continue・Inherit・Succession",
    words: [
      {
        id: 415,
        wordRuby: "継{つ}ぐ",
        meaning: "To inherit・To succeed・To take over・To carry on",
        info: "Refers to taking over a family business, throne, position, estate, or tradition from a predecessor, or adding fuel/material to keep something going.",
        components: [
          { kanji: "継", meaning: "Continue" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 416,
        wordRuby: "継{けい}続{ぞく}",
        meaning: "Continuation・Continuity・Persisting",
        connector: "する",
        info: "Refers to continuing an action, contract, effort, or state without interruption.",
        components: [
          { kanji: "継", meaning: "Continue" },
          { kanji: "続", meaning: "Continue" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 417,
        wordRuby: "引{ひ}き継{つ}ぐ",
        meaning: "To take over・To hand over・To succeed to",
        info: "A workplace and organizational term referring to taking over duties, projects, roles, or responsibilities from a predecessor, or passing them along to a successor.",
        components: [
          { kanji: "引く", meaning: "Pull" },
          { kanji: "継ぐ", meaning: "Continue" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 418,
        wordRuby: "受{う}け継{つ}ぐ",
        meaning: "To pass down・To carry on",
        info: "Refers to receiving and preserving traditions, spirit, techniques, culture, or traits passed down from earlier generations.",
        components: [
          { kanji: "受ける", meaning: "Receive" },
          { kanji: "継ぐ", meaning: "Continue" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "快": {
    meaning: "Pleasant・Comfort・Cheerful",
    words: [
      {
        id: 419,
        wordRuby: "快{こころよ}い",
        meaning: "Pleasant・Agreeable・Refreshing・Willing",
        info: "Describes something that feels refreshing and comfortable to the senses or mind, such as a pleasant breeze, or willingly accepting a request.",
        components: [
          { kanji: "快", meaning: "Pleasant" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 420,
        wordRuby: "快{かい}挙{きょ}",
        meaning: "Brilliant achievement・Great feat・Triumph",
        info: "Refers to an impressive, historic, or widely celebrated accomplishment, such as setting a new record or winning a major championship.",
        components: [
          { kanji: "快", meaning: "Pleasant" },
          { kanji: "挙", meaning: "Raise up" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 421,
        wordRuby: "愉{ゆ}快{かい}な",
        meaning: "Pleasant・Delightful・Enjoyable・Amusing",
        info: "Describes a cheerful, entertaining, and enjoyable mood, conversation, person, or experience.",
        components: [
          { kanji: "愉", meaning: "Delightful" },
          { kanji: "快", meaning: "Pleasant" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 422,
        wordRuby: "軽{けい}快{かい}な",
        meaning: "Upbeat・Light・Nimble・Rhythmic・Brisk",
        info: "Describes lively, effortless, and upbeat movement, footsteps, music, speech, or system performance.",
        components: [
          { kanji: "軽", meaning: "Light" },
          { kanji: "快", meaning: "Pleasant" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "害": {
    meaning: "Harm・Damage・Injury",
    words: [
      {
        id: 423,
        wordRuby: "害{がい}する",
        meaning: "To harm・To hurt・To injure・To spoil",
        info: "Refers to causing damage to one's health, mood, reputation, or safety, commonly used in phrases like 健康を害する (to harm one's health) or 気分を害する (to offend someone).",
        components: [
          { kanji: "害", meaning: "Harm" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 424,
        wordRuby: "弊{へい}害{がい}",
        meaning: "Harmful effect・Evil・Drawback・Abuse",
        info: "Refers to negative side effects, systemic flaws, or harmful consequences caused by a particular practice, system, or habit.",
        components: [
          { kanji: "弊", meaning: "Evil" },
          { kanji: "害", meaning: "Harm" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 425,
        wordRuby: "妨{ぼう}害{がい}",
        meaning: "Disruption・Obstruction・Interference・Hindrance・Sabotage",
        connector: "する",
        info: "Refers to intentionally or actively blocking, disrupting, or interfering with someone else's work, traffic, business, or progress.",
        components: [
          { kanji: "妨", meaning: "Obstruct" },
          { kanji: "害", meaning: "Harm" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 426,
        wordRuby: "障{しょう}害{がい}",
        meaning: "Obstacle・Hindrance・Disorder・Disability",
        info: "Refers to a barrier blocking progress, a technical failure or malfunction in a system, or a physical, mental, or developmental disability.",
        components: [
          { kanji: "障", meaning: "Obstacle" },
          { kanji: "害", meaning: "Harm" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "独": {
    meaning: "Alone・Single・Independent",
    words: [
      {
        id: 427,
        wordRuby: "独{どく}自{じ}",
        meaning: "Unique・Original・Independent・Proprietary",
        info: "Describes methods, technologies, styles, or perspectives developed independently and distinct from others, commonly used with の.",
        components: [
          { kanji: "独", meaning: "Alone" },
          { kanji: "自", meaning: "Self" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 428,
        wordRuby: "独{どく}創{そう}的{てき}な",
        meaning: "Original・Creative・Inventive・Innovative",
        info: "Describes ideas, designs, artworks, or approaches born from one's own imagination rather than imitation.",
        components: [
          { kanji: "独", meaning: "Alone" },
          { kanji: "創", meaning: "Create" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 429,
        wordRuby: "単{たん}独{どく}",
        meaning: "Alone・Solo・Single・Independent・Unaccompanied",
        info: "Refers to acting alone without partners, allies, or accompaniment, such as a solo flight, solo exhibition, or independent action.",
        components: [
          { kanji: "単", meaning: "Single" },
          { kanji: "独", meaning: "Alone" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 430,
        wordRuby: "孤{こ}独{どく}な",
        meaning: "Lonely・Solitary・Isolated",
        info: "Describes being alone without companions or emotional support, carrying a sense of isolation or solitude.",
        components: [
          { kanji: "孤", meaning: "Orphan" },
          { kanji: "独", meaning: "Alone" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "求": {
    meaning: "Seek・Request・Demand",
    words: [
      {
        id: 431,
        wordRuby: "探{たん}求{きゅう}",
        meaning: "Seek・Quest・Pursuit・Search・Inquiry",
        connector: "する",
        info: "Refers to deeply searching for truth, knowledge, meaning, or the essence of a subject through sustained effort.",
        components: [
          { kanji: "探", meaning: "Search" },
          { kanji: "求", meaning: "Seek" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 432,
        wordRuby: "追{つい}求{きゅう}",
        meaning: "Pursuit・Seeking・Chasing",
        connector: "する",
        info: "Refers to striving continuously to achieve or obtain something desirable, such as profit, ideals, quality, or happiness.",
        components: [
          { kanji: "追", meaning: "Chase" },
          { kanji: "求", meaning: "Seek" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 433,
        wordRuby: "要{よう}求{きゅう}",
        meaning: "Demand・Request・Requirement・Claim",
        connector: "する",
        info: "Refers to strongly asking or demanding that someone do, provide, or accept something, such as wage demands or system requirements.",
        components: [
          { kanji: "要", meaning: "Need" },
          { kanji: "求", meaning: "Seek" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 434,
        wordRuby: "欲{よっ}求{きゅう}",
        meaning: "Desire・Craving・Urge・Need",
        info: "Refers to a strong internal psychological or physiological urge or need, such as the desire for approval (承認欲求) or sleep.",
        components: [
          { kanji: "欲", meaning: "Desire" },
          { kanji: "求", meaning: "Seek" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "保": {
    meaning: "Keep・Protect・Preserve・Maintain",
    words: [
      {
        id: 435,
        wordRuby: "保{ほ}持{じ}",
        meaning: "Retention・Maintenance・Preservation・Holding",
        connector: "する",
        info: "Refers to keeping and maintaining a state, record, qualification, temperature, or possession without letting it drop or be lost.",
        components: [
          { kanji: "保", meaning: "Keep" },
          { kanji: "持", meaning: "Hold" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 436,
        wordRuby: "保{ほ}管{かん}",
        meaning: "Storage・Custody・Safekeeping・Keeping",
        connector: "する",
        info: "Refers to storing documents, luggage, goods, or data safely and responsibly so they do not get lost or damaged.",
        components: [
          { kanji: "保", meaning: "Keep" },
          { kanji: "管", meaning: "Manage" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 437,
        wordRuby: "保{ほ}障{しょう}",
        meaning: "Ensure・Security・Guarantee・Protection・Safeguard",
        connector: "する",
        info: "Refers to protecting rights, safety, livelihood, or freedom against harm or loss, as in social security (社会保障) or national security (安全保障).",
        components: [
          { kanji: "保", meaning: "Keep" },
          { kanji: "障", meaning: "Obstacle" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 438,
        wordRuby: "保{ほ}証{しょう}",
        meaning: "Guarantee・Warranty・Assurance・Certification",
        connector: "する",
        info: "Refers to taking responsibility for the quality, truth, repayment, or reliability of something or someone, such as a product warranty (保証書) or guarantor (保証人).",
        components: [
          { kanji: "保", meaning: "Keep" },
          { kanji: "証", meaning: "Proof" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "等": {
    meaning: "Equal・Class・Etc.",
    words: [
      {
        id: 439,
        wordRuby: "等{とう}々{とう}",
        meaning: "Etc.・And so on・Et cetera・And the like",
        info: "A formal expression placed after listing multiple examples to indicate that there are other similar items or reasons.",
        components: [
          { kanji: "等", meaning: "Equal" },
          { kanji: "々", meaning: "Iteration mark" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 440,
        wordRuby: "～等{とう}",
        meaning: "Etc.・And so forth・Such as",
        info: "A formal suffix attached to nouns or lists in writing, contracts, and official announcements, pronounced とう in formal contexts and など in everyday speech.",
        components: [
          { kanji: "等", meaning: "Equal" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 441,
        wordRuby: "均{きん}等{とう}な",
        meaning: "Equal・Even・Uniform",
        info: "Describes dividing or distributing something into equal portions, opportunities, or intervals without bias or unevenness.",
        components: [
          { kanji: "均", meaning: "Even" },
          { kanji: "等", meaning: "Equal" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 442,
        wordRuby: "対{たい}等{とう}な",
        meaning: "Equal・On equal terms・Even",
        info: "Describes two people, organizations, or nations having the same rank, power, rights, or standing when interacting or negotiating.",
        components: [
          { kanji: "対", meaning: "Opposite" },
          { kanji: "等", meaning: "Equal" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "悪": {
    meaning: "Bad・Evil・Wicked",
    words: [
      {
        id: 443,
        wordRuby: "悪{あく}",
        meaning: "Evil・Vice・Wickedness・Wrongdoing",
        info: "Refers to moral evil, wrongdoing, crime, or harmful forces, often contrasted with 善 (good/virtue).",
        components: [
          { kanji: "悪", meaning: "Bad" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 444,
        wordRuby: "悪{あく}意{い}",
        meaning: "Malice・Ill will・Bad faith・Spite",
        info: "Refers to hostile intent or a desire to harm or deceive someone, as well as a legal term meaning knowledge of a particular fact.",
        components: [
          { kanji: "悪", meaning: "Bad" },
          { kanji: "意", meaning: "Thought" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 445,
        wordRuby: "悪{あっ}化{か}",
        meaning: "Worsening・Deterioration・Aggravation",
        connector: "する",
        info: "Refers to a condition, illness, relationship, weather, or economic situation becoming progressively worse.",
        components: [
          { kanji: "悪", meaning: "Bad" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 446,
        wordRuby: "嫌{けん}悪{お}",
        meaning: "Disgust・Loathing・Aversion・Hatred",
        connector: "する",
        info: "Refers to a strong feeling of revulsion, dislike, or hatred toward something or someone, often seen in 自己嫌悪 (self-loathing).",
        components: [
          { kanji: "嫌", meaning: "Dislike" },
          { kanji: "悪", meaning: "Bad" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "和": {
    meaning: "Peace・Harmony・Japanese style",
    words: [
      {
        id: 447,
        wordRuby: "和{やわ}らぐ",
        meaning: "To ease・To soften・To calm down・To subside",
        info: "An intransitive verb describing pain, tension, cold weather, wind, or a stern expression becoming milder, gentler, or less intense.",
        components: [
          { kanji: "和", meaning: "Harmony" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 448,
        wordRuby: "和{やわ}らげる",
        meaning: "To ease・To soften・To relieve・To soothe",
        info: "A transitive verb meaning to actively reduce or soothe pain, tension, shock, or a harsh atmosphere.",
        components: [
          { kanji: "和", meaning: "Harmony" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 449,
        wordRuby: "調{ちょう}和{わ}",
        meaning: "Harmony・Accord・Balance",
        connector: "する",
        info: "Refers to elements, colors, sounds, or people blending well together in a balanced, peaceful, and pleasing state.",
        components: [
          { kanji: "調", meaning: "Harmony" },
          { kanji: "和", meaning: "Harmony" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 450,
        wordRuby: "緩{かん}和{わ}",
        meaning: "Relief・Relaxation・Easing・Mitigation・Alleviation",
        connector: "する",
        info: "Refers to loosening strict rules or restrictions (deregulation), or reducing tension, pain, congestion, or hardship.",
        components: [
          { kanji: "緩", meaning: "Loosen" },
          { kanji: "和", meaning: "Harmony" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "露": {
    meaning: "Expose・Dew・Reveal",
    words: [
      {
        id: 451,
        wordRuby: "露{ろ}出{しゅつ}",
        meaning: "Exposure・Revelation・Showing",
        connector: "する",
        info: "Refers to becoming visible or uncovered, such as skin being exposed to sun or wind, secrets coming to light, or media exposure.",
        components: [
          { kanji: "露", meaning: "Expose" },
          { kanji: "出", meaning: "Out" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 452,
        wordRuby: "露{ろ}骨{こつ}な",
        meaning: "Obvious・Frank・Outspoken・Crude",
        info: "Describes behavior, expressions, remarks, or desires that are overly direct, unashamed, or obvious without any attempt to hide them.",
        components: [
          { kanji: "露", meaning: "Expose" },
          { kanji: "骨", meaning: "Bone" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 453,
        wordRuby: "暴{ばく}露{ろ}",
        meaning: "Exposé・Exposure・Revelation・Disclosure",
        connector: "する",
        info: "Refers to bringing hidden scandals, secrets, crimes, or misconduct into public view.",
        components: [
          { kanji: "暴", meaning: "Violent" },
          { kanji: "露", meaning: "Expose" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 454,
        wordRuby: "披{ひ}露{ろう}",
        meaning: "Performance・Announcement・Presentation・Display・Introduction",
        connector: "する",
        info: "Refers to publicly presenting or showing a new work, skill, performance, wedding reception, or achievement to others.",
        components: [
          { kanji: "披", meaning: "Open" },
          { kanji: "露", meaning: "Expose" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "率": {
    meaning: "Lead・Rate・Ratio・Proportion",
    words: [
      {
        id: 455,
        wordRuby: "率{ひき}いる",
        meaning: "To lead・To command・To head",
        info: "Refers to guiding, commanding, or leading a group, team, army, delegation, or expedition.",
        components: [
          { kanji: "率", meaning: "Lead" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 456,
        wordRuby: "率{そっ}直{ちょく}な",
        meaning: "Frank・Candid・Outspoken・Honest",
        info: "Describes speaking or acting openly, sincerely, and without hiding one's real thoughts or feelings.",
        components: [
          { kanji: "率", meaning: "Lead" },
          { kanji: "直", meaning: "Straight" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 457,
        wordRuby: "軽{けい}率{そつ}な",
        meaning: "Careless・Thoughtless・Rash・Hasty",
        info: "Describes acting or speaking without sufficient reflection or care for the consequences.",
        components: [
          { kanji: "軽", meaning: "Light" },
          { kanji: "率", meaning: "Lead" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 458,
        wordRuby: "確{かく}率{りつ}",
        meaning: "Probability・Likelihood・Odds・Chance",
        info: "Refers to the mathematical or practical likelihood that a specific event or outcome will occur.",
        components: [
          { kanji: "確", meaning: "Certain" },
          { kanji: "率", meaning: "Rate" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "然": {
    meaning: "State of ~・Nature・Sort",
    words: [
      {
        id: 459,
        wordRuby: "天{てん}然{ねん}",
        meaning: "Natural・Unprocessed・Airheaded",
        info: "Refers to things existing in nature without human processing, such as natural gas or natural pearls, and colloquially describes an airheaded or naively charming person.",
        components: [
          { kanji: "天", meaning: "Sky" },
          { kanji: "然", meaning: "State of ~" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 460,
        wordRuby: "断{だん}然{ぜん}",
        meaning: "By far・Decisively・Definitely・Altogether",
        info: "An adverb used to emphasize a clear, decisive superiority, difference, or strong determination compared to other options.",
        components: [
          { kanji: "断", meaning: "Cut off" },
          { kanji: "然", meaning: "State of ~" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 461,
        wordRuby: "歴{れき}然{ぜん}",
        meaning: "Obvious・Clear・Distinct・Unmistakable",
        connector: "と",
        info: "A formal adjective (used as 歴然たる or 歴然とした) describing a fact, difference, or evidence that is undeniably clear to everyone.",
        components: [
          { kanji: "歴", meaning: "History" },
          { kanji: "然", meaning: "State of ~" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 462,
        wordRuby: "騒{そう}然{ぜん}",
        meaning: "Noisy・Uproarious・Turbulent・In commotion",
        connector: "と",
        info: "Describes a scene, crowd, or society thrown into noisy confusion, agitation, or uproar following an incident or shocking news.",
        components: [
          { kanji: "騒", meaning: "Make noise" },
          { kanji: "然", meaning: "State of ~" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "効": {
    meaning: "Effect・Efficacy・Efficiency",
    words: [
      {
        id: 463,
        wordRuby: "効{こう}用{よう}",
        meaning: "Usefulness・Utility・Effect・Benefit",
        info: "Refers to the practical usefulness, effectiveness, or satisfaction derived from using a product, medicine, resource, or system.",
        components: [
          { kanji: "効", meaning: "Effect" },
          { kanji: "用", meaning: "Use" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 464,
        wordRuby: "効{こう}率{りつ}",
        meaning: "Efficiency",
        info: "Refers to the ratio of useful output or results achieved relative to the time, effort, energy, or resources invested.",
        components: [
          { kanji: "効", meaning: "Effect" },
          { kanji: "率", meaning: "Rate" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 465,
        wordRuby: "効{こう}率{りつ}化{か}",
        meaning: "Streamlining・Increasing efficiency・Optimization",
        connector: "する",
        info: "Refers to improving workflows, systems, or operations to reduce waste and achieve better results with less time or cost.",
        components: [
          { kanji: "効率", meaning: "Efficiency" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 466,
        wordRuby: "効{こう}率{りつ}的{てき}な",
        meaning: "Efficient・Effective",
        info: "Describes a method, schedule, or process that accomplishes goals smoothly without wasting time, energy, or resources.",
        components: [
          { kanji: "効率", meaning: "Efficiency" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "動": {
    meaning: "Move・Motion・Change",
    words: [
      {
        id: 467,
        wordRuby: "動{どう}機{き}",
        meaning: "Motive・Motivation・Incentive",
        info: "Refers to the inner reason, drive, or purpose that prompts someone to take action or commit an act.",
        components: [
          { kanji: "動", meaning: "Move" },
          { kanji: "機", meaning: "Mechanism" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 468,
        wordRuby: "連{れん}動{どう}",
        meaning: "Being synchronized・Interlocking・Linking・Synchronization",
        connector: "する",
        info: "Refers to two or more mechanisms, systems, prices, or actions moving or operating together in direct connection with one another.",
        components: [
          { kanji: "連", meaning: "Connect" },
          { kanji: "動", meaning: "Move" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 469,
        wordRuby: "自{じ}動{どう}化{か}",
        meaning: "Automation・Mechanization",
        connector: "する",
        info: "Refers to making processes, factories, or software tasks operate automatically without direct human intervention.",
        components: [
          { kanji: "自動", meaning: "Automatic" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 470,
        wordRuby: "能{のう}動{どう}的{てき}な",
        meaning: "Active・Proactive・Voluntary",
        info: "Describes taking initiative and acting of one's own accord rather than passively waiting for instructions, contrasted with 受動的な (passive).",
        components: [
          { kanji: "能動", meaning: "Ability" },
          { kanji: "動", meaning: "Move" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "圧": {
    meaning: "Pressure・Stress・Oppression",
    words: [
      {
        id: 471,
        wordRuby: "圧{あつ}力{りょく}",
        meaning: "Pressure・Stress・Coercion",
        info: "Refers to physical force applied to a surface, atmospheric pressure, or social, psychological, and political force exerted on people or organizations.",
        components: [
          { kanji: "圧", meaning: "Pressure" },
          { kanji: "力", meaning: "Power" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 472,
        wordRuby: "圧{あっ}倒{とう}",
        meaning: "Overwhelming・Overpowering・Crushing",
        connector: "する",
        info: "Refers to completely surpassing, overpowering, or leaving others speechless through superior strength, scale, performance, or presence.",
        components: [
          { kanji: "圧", meaning: "Pressure" },
          { kanji: "倒", meaning: "Knock over" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 473,
        wordRuby: "圧{あっ}倒{とう}的{てき}な",
        meaning: "Overwhelming・Decisive・Unrivaled",
        info: "Describes a victory, majority, talent, or scale so dominant that no rival or alternative comes close.",
        components: [
          { kanji: "圧倒", meaning: "Overwhelming" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 474,
        wordRuby: "抑{よく}圧{あつ}",
        meaning: "Oppression・Suppression・Repression",
        connector: "する",
        info: "Refers to forcibly holding down freedom, rights, dissent, or emotions through authority, power, or psychological restraint.",
        components: [
          { kanji: "抑", meaning: "Repress" },
          { kanji: "圧", meaning: "Pressure" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "攻": {
    meaning: "Attack・Assault・Offense",
    words: [
      {
        id: 475,
        wordRuby: "攻{せ}める",
        meaning: "To attack・To assault・To assail・To criticize",
        info: "Refers to launching an offensive in military action, sports, or games, pressing an advantage, or sharply criticizing someone's flaws or actions.",
        components: [
          { kanji: "攻", meaning: "Attack" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 476,
        wordRuby: "攻{こう}撃{げき}",
        meaning: "Attack・Assault・Offensive・Criticism",
        connector: "する",
        info: "Refers to a physical or military attack, an offensive move in sports or games, or verbal/online criticism aimed at another party.",
        components: [
          { kanji: "攻", meaning: "Attack" },
          { kanji: "撃", meaning: "Strike" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 477,
        wordRuby: "攻{こう}撃{げき}的{てき}な",
        meaning: "Aggressive・Offensive・Combative",
        info: "Describes a hostile or confrontational attitude, an attacking style in sports or business strategy, or outspoken criticism.",
        components: [
          { kanji: "攻撃", meaning: "Attack" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 478,
        wordRuby: "専{せん}攻{こう}",
        meaning: "Major・Specialization・Field of study",
        connector: "する",
        info: "Refers to a student's primary academic discipline or main subject of study at a university or college.",
        components: [
          { kanji: "専", meaning: "Exclusive" },
          { kanji: "攻", meaning: "Attack" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "負": {
    meaning: "Lose・Defeat・Bear・Negative",
    words: [
      {
        id: 479,
        wordRuby: "負{ふ}",
        meaning: "Negative",
        components: [
          { kanji: "負", meaning: "Lose" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 480,
        wordRuby: "勝{しょう}負{ぶ}",
        meaning: "Match・Contest・Victory or defeat・Outcome",
        connector: "する",
        info: "Refers to a game, bout, or competition deciding a winner and loser, or the result of winning versus losing.",
        components: [
          { kanji: "勝", meaning: "Win" },
          { kanji: "負", meaning: "Lose" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 481,
        wordRuby: "負{ふ}傷{しょう}",
        meaning: "Injury・Wound・Casualty",
        connector: "する",
        info: "Refers to suffering physical injury or wounds in an accident, battle, disaster, or sports match.",
        components: [
          { kanji: "負", meaning: "Lose" },
          { kanji: "傷", meaning: "Wound" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 482,
        wordRuby: "請{う}け負{お}う",
        meaning: "To undertake・To contract for・To take responsibility for",
        info: "Refers to formally accepting work, construction, tasks, or responsibility under a contract or agreement.",
        components: [
          { kanji: "請ける", meaning: "undertake" },
          { kanji: "負う", meaning: "Bear" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "交": {
    meaning: "Exchange・Mix・Mingle・Intersect",
    words: [
      {
        id: 483,
        wordRuby: "交{か}わす",
        meaning: "To exchange・To greet・To cross",
        info: "Refers to exchanging greetings, words, glances, handshakes, promises, or contracts between two parties.",
        components: [
          { kanji: "交", meaning: "Exchange" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 484,
        wordRuby: "交{こう}際{さい}",
        meaning: "Being in a relationship with・Association・Socializing・Dating・Relationship",
        connector: "する",
        info: "Refers to maintaining social or diplomatic relations with people or countries, as well as romantic dating.",
        components: [
          { kanji: "交", meaning: "Exchange" },
          { kanji: "際", meaning: "Occasion" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 485,
        wordRuby: "交{こう}代{たい}",
        meaning: "Alternation・Change・Relief・Shift",
        connector: "する",
        info: "Refers to taking turns, replacing someone in a role or work shift, or substituting a player in sports.",
        components: [
          { kanji: "交", meaning: "Exchange" },
          { kanji: "代", meaning: "Replace" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 486,
        wordRuby: "交{こう}付{ふ}",
        meaning: "Issuance・Granting・Delivery・Handing over",
        connector: "する",
        info: "An official administrative term referring to formally issuing documents, licenses, certificates, passports, or subsidies.",
        components: [
          { kanji: "交", meaning: "Exchange" },
          { kanji: "付", meaning: "Attach" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "物": {
    meaning: "Thing・Object・Stuff・Creature",
    words: [
      {
        id: 487,
        wordRuby: "獲{え}物{もの}",
        meaning: "Prey・Game・Catch・Spoils・Trophy",
        info: "Refers to animals, fish, or birds caught in hunting or fishing, as well as plunder, prizes, or targets pursued.",
        components: [
          { kanji: "獲", meaning: "Catch" },
          { kanji: "物", meaning: "Thing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 488,
        wordRuby: "名{めい}物{ぶつ}",
        meaning: "Local specialty・Famous product・Attraction",
        info: "Refers to a regional food, craft, landmark, or distinctive personality that a particular area or place is famous for.",
        components: [
          { kanji: "名", meaning: "Outstanding" },
          { kanji: "物", meaning: "Thing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 489,
        wordRuby: "作{さく}物{もつ}",
        meaning: "Crops・Agricultural produce",
        info: "Refers to plants and grains cultivated on farms for food or commercial harvest, such as rice, wheat, and vegetables.",
        components: [
          { kanji: "作", meaning: "Make" },
          { kanji: "物", meaning: "Thing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 490,
        wordRuby: "書{しょ}物{もつ}",
        meaning: "Books・Publications・Literature",
        info: "A formal or literary term referring to bound books, texts, or written works in general.",
        components: [
          { kanji: "書", meaning: "Write" },
          { kanji: "物", meaning: "Thing" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "込": {
    meaning: "Into・Crowded・Included",
    words: [
      {
        id: 491,
        wordRuby: "追{お}い込{こ}む",
        meaning: "To corner・To drive into・To push to the limit",
        info: "Refers to forcing an opponent, prey, or oneself into a tight spot, a final stage, or intense effort, such as cramming right before an exam or deadline.",
        components: [
          { kanji: "追う", meaning: "Chase" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 492,
        wordRuby: "ずれ込{こ}む",
        meaning: "To slip into・To carry over・To be delayed into",
        info: "Refers to a schedule, event, payment, or deadline getting pushed back and overlapping into a later time period, day, or month.",
        components: [
          { kanji: "ずれる", meaning: "Slip off" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 493,
        wordRuby: "絞{しぼ}り込{こ}む",
        meaning: "To narrow down・To refine・To focus on",
        info: "Refers to reducing a large number of candidates, options, search results, or topics down to the essential few.",
        components: [
          { kanji: "絞る", meaning: "Squeeze" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 494,
        wordRuby: "呼{よ}び込{こ}む",
        meaning: "To attract・To call in・To invite in・To bring in",
        info: "Refers to calling someone inside, or attracting customers, tourists, luck, or investment into a store, region, or project.",
        components: [
          { kanji: "呼ぶ", meaning: "Call" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "会": {
    meaning: "Meeting・Association・Gathering・Society",
    words: [
      {
        id: 495,
        wordRuby: "会{かい}見{けん}",
        meaning: "Press conference・Interview・Meeting",
        connector: "する",
        info: "Refers to a formal meeting or interview, especially a press conference (記者会見) held by politicians, executives, or public figures.",
        components: [
          { kanji: "会", meaning: "Meeting" },
          { kanji: "見", meaning: "Look" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 496,
        wordRuby: "再{さい}会{かい}",
        meaning: "Reunion・Meeting again",
        connector: "する",
        info: "Refers to meeting someone again after a long separation or interval, such as reuniting with old friends or family.",
        components: [
          { kanji: "再", meaning: "Again" },
          { kanji: "会", meaning: "Meeting" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 497,
        wordRuby: "議{ぎ}会{かい}",
        meaning: "Parliament・Congress・Diet・Council・Assembly",
        info: "Refers to a legislative body or assembly at the national or local level where elected representatives debate and pass laws or budgets.",
        components: [
          { kanji: "議", meaning: "Deliberate" },
          { kanji: "会", meaning: "Meeting" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 498,
        wordRuby: "座{ざ}談{だん}会{かい}",
        meaning: "Round-table discussion・Symposium・Panel discussion",
        info: "Refers to a gathering where several participants sit together and freely discuss a shared theme, often published in magazines or journals.",
        components: [
          { kanji: "座", meaning: "Position" },
          { kanji: "談", meaning: "Discuss" },
          { kanji: "会", meaning: "Meeting" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "方": {
    meaning: "Direction・Way・Method・Person",
    words: [
      {
        id: 499,
        wordRuby: "方{ほう}策{さく}",
        meaning: "Strategy・Measure・Policy・Plan・Expedient",
        info: "Refers to a specific plan, method, or course of action devised to solve a problem or achieve a goal.",
        components: [
          { kanji: "方", meaning: "Direction" },
          { kanji: "策", meaning: "Strategy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 500,
        wordRuby: "先{せん}方{ぽう}",
        meaning: "The other party・They・Their side",
        info: "A polite business term referring to the counterpart, client, or opposite side in a negotiation, transaction, or correspondence.",
        components: [
          { kanji: "先", meaning: "Ahead" },
          { kanji: "方", meaning: "Direction" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 501,
        wordRuby: "後{こう}方{ほう}",
        meaning: "Rear・Back・Behind",
        info: "Refers to the area, position, or direction behind someone or something, such as the rear of a vehicle, formation, or frontline.",
        components: [
          { kanji: "後", meaning: "Back" },
          { kanji: "方", meaning: "Direction" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 502,
        wordRuby: "双{そう}方{ほう}",
        meaning: "Both sides・Both parties・Mutual",
        info: "Refers to the two sides, parties, or individuals involved in an agreement, dispute, conversation, or relationship.",
        components: [
          { kanji: "双", meaning: "Pair" },
          { kanji: "方", meaning: "Direction" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "経": {
    meaning: "Pass through・Manage・Experience・Scripture",
    words: [
      {
        id: 503,
        wordRuby: "経{けい}緯{い}",
        meaning: "How things happen・Circumstances・Sequence of events・Background・Details",
        info: "Refers to the sequence of events and background circumstances leading up to a current situation (read けいい), or longitude and latitude (read けいい).",
        components: [
          { kanji: "経", meaning: "Pass" },
          { kanji: "緯", meaning: "Horizontal thread" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 504,
        wordRuby: "経{けい}過{か}",
        meaning: "Passage・Elapsing・Progress・Course",
        connector: "する",
        info: "Refers to the passing of time, or the ongoing progress and developments of an illness, project, or event.",
        components: [
          { kanji: "経", meaning: "Pass" },
          { kanji: "過", meaning: "Pass" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 505,
        wordRuby: "経{けい}費{ひ}",
        meaning: "Expenses・Operating costs・Expenditure",
        info: "Refers to money spent on operating a business, project, or event, such as travel, supplies, and administrative costs.",
        components: [
          { kanji: "経", meaning: "Pass" },
          { kanji: "費", meaning: "Spend" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 506,
        wordRuby: "経{けい}路{ろ}",
        meaning: "Route・Path・Course・Channel",
        info: "Refers to the physical route taken by a vehicle, storm, or traveler, as well as the transmission path of an infection, signal, or information.",
        components: [
          { kanji: "経", meaning: "Pass" },
          { kanji: "路", meaning: "Route" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "返": {
    meaning: "Return・Repay・Answer",
    words: [
      {
        id: 507,
        wordRuby: "返{へん}金{きん}",
        meaning: "Refund・Repayment・Reimbursement",
        connector: "する",
        info: "Refers to returning money paid for a canceled purchase, defective product, deposit, or overpayment.",
        components: [
          { kanji: "返", meaning: "Return" },
          { kanji: "金", meaning: "Money" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 508,
        wordRuby: "返{へん}上{じょう}",
        meaning: "Giving up・Returning・Declining・Relinquishing",
        connector: "する",
        info: "Refers to returning a title, honor, award, or privilege, or figuratively giving up a bad reputation or holiday to work, as in 汚名返上 (clearing one's bad name).",
        components: [
          { kanji: "返", meaning: "Return" },
          { kanji: "上", meaning: "Above" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 509,
        wordRuby: "返{へん}済{さい}",
        meaning: "Repayment・Paying back・Reimbursement",
        connector: "する",
        info: "Refers to paying back borrowed money, loans, scholarships, or debts according to agreed terms.",
        components: [
          { kanji: "返", meaning: "Return" },
          { kanji: "済", meaning: "Done" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 510,
        wordRuby: "読{よ}み返{かえ}す",
        meaning: "To reread・To read again・To read over",
        info: "Refers to reading a book, email, contract, or draft again to review it, check for errors, or enjoy it once more.",
        components: [
          { kanji: "読", meaning: "Read" },
          { kanji: "返", meaning: "Return" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "表": {
    meaning: "Surface・Data table・Chart・Express・Represent",
    words: [
      {
        id: 511,
        wordRuby: "表{ひょう}示{じ}",
        meaning: "Display・Indication・Labeling・Showing",
        connector: "する",
        info: "Refers to showing text, prices, icons, or data on a screen, sign, or product label, such as nutritional or ingredient labeling.",
        components: [
          { kanji: "表", meaning: "Surface" },
          { kanji: "示", meaning: "Show" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 512,
        wordRuby: "図{ず}表{ひょう}",
        meaning: "Chart・Graph・Diagram・Figure and table",
        info: "Refers collectively to visual charts, graphs, diagrams, and tables used in reports, articles, or presentations to organize data.",
        components: [
          { kanji: "図", meaning: "Diagram" },
          { kanji: "表", meaning: "Table" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 513,
        wordRuby: "一{いち}覧{らん}表{ひょう}",
        meaning: "List・Summary table・Schedule・Chart",
        info: "Refers to a consolidated table or chart that lays out items, prices, dates, or specifications so everything can be scanned at a glance.",
        components: [
          { kanji: "一覧", meaning: "List" },
          { kanji: "表", meaning: "Table" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "覚": {
    meaning: "Awareness・Perception・Remember・Wake up",
    words: [
      {
        id: 514,
        wordRuby: "味{み}覚{かく}",
        meaning: "Sense of taste・Palate・Taste",
        info: "Refers to the physiological sense of perceiving flavors such as sweet, salty, sour, bitter, and umami, as well as seasonal culinary tastes.",
        components: [
          { kanji: "味", meaning: "Flavor" },
          { kanji: "覚", meaning: "Aware" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 515,
        wordRuby: "自{じ}覚{かく}",
        meaning: "Self-awareness・Consciousness・Realization",
        connector: "する",
        info: "Refers to being aware of one's own condition, symptoms, responsibilities, or role, as in 自覚症状 (subjective symptoms).",
        components: [
          { kanji: "自", meaning: "Self" },
          { kanji: "覚", meaning: "Aware" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 516,
        wordRuby: "錯{さっ}覚{かく}",
        meaning: "Optical illusion・Hallucination・Delusion・Misconception",
        connector: "する",
        info: "Refers to a perceptual illusion where the senses misinterpret reality, or mistakenly believing something false to be true.",
        components: [
          { kanji: "錯", meaning: "Confused" },
          { kanji: "覚", meaning: "Aware" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "在": {
    meaning: "Exist・Be present・Reside",
    words: [
      {
        id: 517,
        wordRuby: "在{ざい}住{じゅう}",
        meaning: "Residing・Living in・Resident",
        connector: "する",
        info: "Attaches to a city, prefecture, or country name to indicate where someone currently lives, such as 日本在住 (residing in Japan).",
        components: [
          { kanji: "在", meaning: "Exist" },
          { kanji: "住", meaning: "Reside" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 518,
        wordRuby: "在{ざい}庫{こ}",
        meaning: "Inventory・Stock・Goods on hand",
        info: "Refers to merchandise, materials, or products stored in a warehouse or shop ready for sale or use.",
        components: [
          { kanji: "在", meaning: "Exist" },
          { kanji: "庫", meaning: "Storage" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 519,
        wordRuby: "介{かい}在{ざい}",
        meaning: "Intervention・Interposition・Involvement・Existence between",
        connector: "する",
        info: "Refers to a person, factor, or condition standing or acting between two parties or events, often influencing the outcome.",
        components: [
          { kanji: "介", meaning: "Mediate" },
          { kanji: "在", meaning: "Exist" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "広": {
    meaning: "Wide・Spacious・Broad",
    words: [
      {
        id: 520,
        wordRuby: "広{ひろ}める",
        meaning: "To spread・To popularize・To propagate・To broaden",
        info: "A transitive verb meaning to make information, ideas, customs, reputation, or knowledge reach a wider audience.",
        components: [
          { kanji: "広", meaning: "Wide" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 521,
        wordRuby: "広{こう}報{ほう}",
        meaning: "Public relations・PR・Publicity・Public information",
        info: "Refers to activities by a company, organization, or municipality to share news, policies, and announcements with the public and media.",
        components: [
          { kanji: "広", meaning: "Wide" },
          { kanji: "報", meaning: "Notify" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 522,
        wordRuby: "広{こう}報{ほう}誌{し}",
        meaning: "Newsletter・Public relations magazine・Municipal bulletin",
        info: "Refers to a periodical publication issued by a local government, company, or university to inform residents, customers, or members.",
        components: [
          { kanji: "広報", meaning: "Public relations" },
          { kanji: "誌", meaning: "Magazine" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "式": {
    meaning: "System・Style・Ceremony・Formula",
    words: [
      {
        id: 523,
        wordRuby: "公{こう}式{しき}",
        meaning: "Official・Formal・Formula",
        info: "Refers to something authorized by an organization or government, such as an official website or announcement, as well as a mathematical or chemical formula.",
        components: [
          { kanji: "公", meaning: "Public" },
          { kanji: "式", meaning: "System" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 524,
        wordRuby: "様{よう}式{しき}",
        meaning: "Format・Style・Form・Mode",
        info: "Refers to a prescribed form or template for official documents, or a distinctive architectural, artistic, or behavioral style.",
        components: [
          { kanji: "様", meaning: "Condition" },
          { kanji: "式", meaning: "System" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 525,
        wordRuby: "生{せい}活{かつ}様{よう}式{しき}",
        meaning: "Lifestyle・Way of life・Mode of living",
        info: "Refers to the overall pattern of daily habits, housing, diet, work, and customs practiced by an individual or society.",
        components: [
          { kanji: "生活", meaning: "Lifestyle" },
          { kanji: "様式", meaning: "Format" },
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "道": {
    meaning: "Way・Path・Road・Moral principles",
    words: [
      {
        id: 526,
        wordRuby: "道{みち}筋{すじ}",
        meaning: "Path・Course・Process・Logical thread",
        info: "Refers to a physical route or road, as well as the logical sequence of steps, reasoning, or process leading to a conclusion or goal.",
        components: [
          { kanji: "道", meaning: "Road" },
          { kanji: "筋", meaning: "Muscle" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 527,
        wordRuby: "筋{すじ}道{みち}",
        meaning: "Logic・Reasoning・Coherence・Reason",
        info: "Refers to coherent, logical order in an argument, explanation, or action, commonly used in phrases like 筋道を立てて話す (to speak logically).",
        components: [
          { kanji: "筋", meaning: "Muscle" },
          { kanji: "道", meaning: "Road" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 528,
        wordRuby: "坂{さか}道{みち}",
        meaning: "Slope・Hill road・Incline",
        info: "Refers to a road or path that slopes upward or downward on a hill or mountain.",
        components: [
          { kanji: "坂", meaning: "Slope" },
          { kanji: "道", meaning: "Way" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "減": {
    meaning: "Decrease・Reduce",
    words: [
      {
        id: 529,
        wordRuby: "半{はん}減{げん}",
        meaning: "Halving・Reduction by half・Sharp drop",
        connector: "する",
        info: "Refers to a quantity, number, sales figure, or effect being reduced by half or dropping dramatically.",
        components: [
          { kanji: "半", meaning: "Half" },
          { kanji: "減", meaning: "Decrease" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 530,
        wordRuby: "軽{けい}減{げん}",
        meaning: "Reduction・Alleviation・Mitigation・Relief",
        connector: "する",
        info: "Refers to lightening or reducing a burden, pain, stress, risk, or tax load.",
        components: [
          { kanji: "軽", meaning: "Light" },
          { kanji: "減", meaning: "Decrease" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 531,
        wordRuby: "削{さく}減{げん}",
        meaning: "Cut down・Reduction・Curtailment・Slashing",
        connector: "する",
        info: "Refers to trimming or cutting down budgets, expenses, personnel, waste, or emissions to reduce volume or cost.",
        components: [
          { kanji: "削", meaning: "Shave" },
          { kanji: "減", meaning: "Dwindle" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ]
  },
  "達": {
    meaning: "Reach・Attain・Accomplish・Plural suffix",
    words: [
      {
        id: 532,
        wordRuby: "達{たっ}する",
        meaning: "To reach・To attain・To arrive at・To amount to",
        info: "Refers to reaching a destination, goal, age, standard, or numerical level, such as 目標に達する (to reach a goal).",
        components: [
          { kanji: "達", meaning: "Reach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 533,
        wordRuby: "伝{でん}達{たつ}",
        meaning: "Conveyance・Transmission・Communication・Delivery",
        connector: "する",
        info: "Refers to passing along information, instructions, decisions, or nerve signals from one person or part to another.",
        components: [
          { kanji: "伝", meaning: "Convey" },
          { kanji: "達", meaning: "Reach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 534,
        wordRuby: "調{ちょう}達{たつ}",
        meaning: "Procurement・Supply・Raising funds",
        connector: "する",
        info: "Refers to sourcing and obtaining necessary funds, materials, equipment, or supplies, such as 資金調達 (fundraising).",
        components: [
          { kanji: "調", meaning: "Harmony" },
          { kanji: "達", meaning: "Reach" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "類": {
    meaning: "Category・Type・Kind・Genus",
    words: [
      {
        id: 535,
        wordRuby: "類{るい}似{じ}",
        meaning: "Similarity・Resemblance・Analogy",
        connector: "する",
        info: "Refers to two or more things sharing common features, patterns, or characteristics without being identical.",
        components: [
          { kanji: "類", meaning: "Category" },
          { kanji: "似", meaning: "Resemble" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 536,
        wordRuby: "は虫{ちゅう}類{るい}",
        meaning: "Reptile・Reptilia",
        info: "A biological classification of cold-blooded, scale-covered vertebrates such as snakes, lizards, turtles, and crocodiles, also written 爬虫類.",
        components: [
          { kanji: "は", meaning: "Crawl" },
          { kanji: "虫", meaning: "Bug" },
          { kanji: "類", meaning: "Category" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 537,
        wordRuby: "哺{ほ}乳{にゅう}類{るい}",
        meaning: "Mammals・Mammalia",
        info: "A biological classification of warm-blooded vertebrates that nurse their young with milk and typically have hair or fur.",
        components: [
          { kanji: "哺", meaning: "Nurse" },
          { kanji: "乳", meaning: "Milk" },
          { kanji: "類", meaning: "Category" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "恐": {
    meaning: "Fear・Awe・Trepidation",
    words: [
      {
        id: 538,
        wordRuby: "恐{きょう}怖{ふ}",
        meaning: "Fear・Dread・Terror・Horror",
        connector: "する",
        info: "Refers to a strong emotion of fright, dread, or panic triggered by danger, threat, or the unknown, as in 恐怖心 (sense of fear).",
        components: [
          { kanji: "恐", meaning: "Fear" },
          { kanji: "怖", meaning: "Fear" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 539,
        wordRuby: "恐{きょう}竜{りゅう}",
        meaning: "Dinosaur",
        info: "Refers to prehistoric reptiles that lived during the Mesozoic Era, literally meaning 'fearsome dragon.'",
        components: [
          { kanji: "恐", meaning: "Fear" },
          { kanji: "竜", meaning: "Dragon" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 540,
        wordRuby: "恐{おそ}れ入{い}る",
        meaning: "To beg someone's pardon・To be grateful・To be sorry・To be humbled・To be amazed",
        info: "A polite expression used to convey deep gratitude, apology for causing trouble, or genuine awe and admiration, often heard in business settings as 恐れ入りますが (excuse me, but).",
        components: [
          { kanji: "恐れる", meaning: "Fear" },
          { kanji: "入る", meaning: "Enter" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "必": {
    meaning: "Must・Certain・Inevitable",
    words: [
      {
        id: 541,
        wordRuby: "必{ひっ}須{す}",
        meaning: "Indispensable・Essential・Required・Mandatory",
        info: "Describes something absolutely necessary or compulsory, such as required qualifications, skills, or university courses (必修科目 vs 必須条件).",
        components: [
          { kanji: "必", meaning: "Must" },
          { kanji: "須", meaning: "Necessity" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 542,
        wordRuby: "必{ひつ}然{ぜん}",
        meaning: "Inevitability・Necessity・Certainty",
        info: "Refers to an outcome or event that is bound to happen by logical or natural law rather than by mere chance, often contrasted with 偶然 (coincidence).",
        components: [
          { kanji: "必", meaning: "Must" },
          { kanji: "然", meaning: "State of ~" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 543,
        wordRuby: "必{ひつ}然{ぜん}的{てき}な",
        meaning: "Inevitable・Necessary・Inescapable",
        info: "Describes a consequence or development that follows naturally and unavoidably from given causes or conditions.",
        components: [
          { kanji: "必然", meaning: "Inevitability" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "空": {
    meaning: "Empty・Sky・Vacant・Void",
    words: [
      {
        id: 544,
        wordRuby: "空{くう}洞{どう}化{か}",
        meaning: "Hollowing out・Deindustrialization・Depopulation",
        connector: "する",
        info: "Refers to the draining of core substance or vitality from a sector or area, such as manufacturing moving overseas (産業の空洞化) or city centers losing residents.",
        components: [
          { kanji: "空", meaning: "Empty" },
          { kanji: "洞", meaning: "Cave" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 545,
        wordRuby: "星{ほし}空{ぞら}",
        meaning: "Starry sky・Starlit sky",
        info: "Refers to the night sky filled with visible stars.",
        components: [
          { kanji: "星", meaning: "Star" },
          { kanji: "空", meaning: "Empty" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 546,
        wordRuby: "架{か}空{くう}",
        meaning: "Fictitious・Imaginary・Fabricated・Aerial",
        info: "Refers to something invented in the imagination without basis in reality, such as a fictional story or fraudulent billing (架空請求), as well as overhead cables.",
        components: [
          { kanji: "架", meaning: "Bridge" },
          { kanji: "空", meaning: "Empty" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "少": {
    meaning: "Few・Little・Less・Young",
    words: [
      {
        id: 547,
        wordRuby: "少{しょう}女{じょ}",
        meaning: "Young girl・Maiden・Adolescent girl",
        info: "Refers to a female child or young woman, typically from elementary school age through adolescence.",
        components: [
          { kanji: "少", meaning: "Few" },
          { kanji: "女", meaning: "Woman" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 548,
        wordRuby: "少{しょう}子{し}高{こう}齢{れい}化{か}",
        meaning: "Declining birthrate and aging population",
        info: "Refers to the demographic shift in which the number of children decreases while the proportion of elderly citizens increases.",
        components: [
          { kanji: "少子", meaning: "Few children" },
          { kanji: "高齢", meaning: "Old age" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 549,
        wordRuby: "希{き}少{しょう}な",
        meaning: "Rare・Scarce・Uncommon",
        info: "Describes species, resources, metals, or items that exist in very small numbers and are difficult to obtain, as in 希少価値 (scarcity value).",
        components: [
          { kanji: "希", meaning: "Rare" },
          { kanji: "少", meaning: "Few" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "早": {
    meaning: "Early・Fast・Quick・Soon",
    words: [
      {
        id: 550,
        wordRuby: "早{そう}朝{ちょう}",
        meaning: "Early morning",
        info: "Refers to the hours right around or shortly after dawn.",
        components: [
          { kanji: "早", meaning: "Early" },
          { kanji: "朝", meaning: "Morning" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 551,
        wordRuby: "早{さっ}急{きゅう}な",
        meaning: "Urgent・Immediate・Prompt・Swift",
        info: "Describes a matter requiring immediate attention or rapid action.\nTraditionally read さっきゅうな though そうきゅうな is also widely used.",
        components: [
          { kanji: "早", meaning: "Early" },
          { kanji: "急", meaning: "Hurry" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 552,
        wordRuby: "素{す}早{ばや}い",
        meaning: "Quick・Nimble・Agile・Prompt",
        info: "Describes fast, agile physical movement or quick, decisive reaction and judgment.",
        components: [
          { kanji: "素", meaning: "Simple" },
          { kanji: "早", meaning: "Early" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "収": {
    meaning: "Obtain・Collect・Income",
    words: [
      {
        id: 553,
        wordRuby: "収{しゅう}容{よう}",
        meaning: "Accommodation・Housing・Detention・Capacity",
        connector: "する",
        info: "Refers to taking people or things into a facility, venue, shelter, hospital, or detention center, as in 収容人数 (seating capacity).",
        components: [
          { kanji: "収", meaning: "Obtain" },
          { kanji: "容", meaning: "Take in" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 554,
        wordRuby: "押{おう}収{しゅう}",
        meaning: "Seizure・Confiscation・Impoundment",
        connector: "する",
        info: "A legal and law enforcement term referring to forcibly taking possession of evidence, illegal goods, or documents during an investigation.",
        components: [
          { kanji: "押", meaning: "Push" },
          { kanji: "収", meaning: "Obtain" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 555,
        wordRuby: "吸{きゅう}収{しゅう}",
        meaning: "Absorption・Assimilation・Merger",
        connector: "する",
        info: "Refers to soaking up liquids, nutrients, or light, mentally taking in new knowledge or culture, or one company absorbing another in a merger (吸収合併).",
        components: [
          { kanji: "吸", meaning: "Absorb" },
          { kanji: "収", meaning: "Obtain" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "器": {
    meaning: "Tool・Vessel・Container・Instrument",
    words: [
      {
        id: 556,
        wordRuby: "器{うつわ}",
        meaning: "Vessel・Bowl・Container・Caliber",
        info: "Refers to tableware, bowls, or containers for food and drink, as well as a person's capacity, caliber, or leadership stature.",
        components: [
          { kanji: "器", meaning: "Tool" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 557,
        wordRuby: "機{き}器{き}",
        meaning: "Device・Equipment・Apparatus・Appliance",
        info: "Refers to mechanical, electronic, or precision devices and equipment used in homes, offices, hospitals, or factories, such as 医療機器 (medical equipment).",
        components: [
          { kanji: "機", meaning: "Machine" },
          { kanji: "器", meaning: "Tool" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 558,
        wordRuby: "武{ぶ}器{き}",
        meaning: "Weapon・Arms・Asset・Strength",
        info: "Refers to physical weapons used in combat, as well as a skill, strength, or advantage used to compete effectively in work or sports.",
        components: [
          { kanji: "武", meaning: "Military" },
          { kanji: "器", meaning: "Tool" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "写": {
    meaning: "Copy・Photograph",
    words: [
      {
        id: 559,
        wordRuby: "描{びょう}写{しゃ}",
        meaning: "Depiction・Description・Portrayal",
        connector: "する",
        info: "Refers to vividly portraying scenes, emotions, or characters through writing, painting, film, or computer graphics rendering.",
        components: [
          { kanji: "描", meaning: "Sketch" },
          { kanji: "写", meaning: "Copy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 560,
        wordRuby: "複{ふく}写{しゃ}",
        meaning: "Copy・Duplication・Reproduction",
        connector: "する",
        info: "Refers to duplicating documents, drawings, or text by photocopying, tracing, or carbon paper, as in 複写伝票 (carbon-copy slip).",
        components: [
          { kanji: "複", meaning: "Multiple" },
          { kanji: "写", meaning: "Copy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 561,
        wordRuby: "複{ふく}写{しゃ}機{き}",
        meaning: "Copy machine",
        info: "A formal term for a copying machine used in offices and convenience stores to duplicate paper documents.",
        components: [
          { kanji: "複写", meaning: "Copy" },
          { kanji: "機", meaning: "Machine" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "責": {
    meaning: "Duty・Responsibility・Blame",
    words: [
      {
        id: 562,
        wordRuby: "責{せ}める",
        meaning: "To blame・To reproach・To criticize・To torture",
        info: "Refers to criticizing, scolding, or holding someone accountable for a mistake or fault, including blaming oneself (自分を責める).",
        components: [
          { kanji: "責", meaning: "Blame" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 563,
        wordRuby: "責{せき}任{にん}者{しゃ}",
        meaning: "Person in charge・Supervisor・Manager・Responsible party",
        info: "Refers to the individual officially designated to oversee, manage, and bear accountability for a team, department, project, or venue.",
        components: [
          { kanji: "責任", meaning: "Responsibility" },
          { kanji: "者", meaning: "Person" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 564,
        wordRuby: "責{せき}任{にん}感{かん}",
        meaning: "Sense of responsibility・Sense of duty",
        info: "Refers to a conscientious attitude of taking one's duties seriously and seeing tasks through reliably, commonly used in 責任感が強い (strong sense of responsibility).",
        components: [
          { kanji: "責任", meaning: "Responsibility" },
          { kanji: "感", meaning: "Feeling" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "資": {
    meaning: "Asset・Resources・Capital",
    words: [
      {
        id: 565,
        wordRuby: "資{し}金{きん}",
        meaning: "Funds・Capital・Financing",
        info: "Refers to money raised or set aside for operating a business, launching a project, buying a home, or covering living expenses, as in 資金調達 (fundraising).",
        components: [
          { kanji: "資", meaning: "Asset" },
          { kanji: "金", meaning: "Money" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 566,
        wordRuby: "資{し}本{ほん}金{きん}",
        meaning: "Capital・Share capital・Capital stock",
        info: "A corporate accounting and legal term referring to the baseline equity funds invested by shareholders when establishing or expanding a company.",
        components: [
          { kanji: "資", meaning: "Asset" },
          { kanji: "本", meaning: "Original" },
          { kanji: "金", meaning: "Money" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 567,
        wordRuby: "投{とう}資{し}",
        meaning: "Investment",
        connector: "する",
        info: "Refers to putting money, time, or resources into stocks, real estate, businesses, or education with the expectation of future profit or growth.",
        components: [
          { kanji: "投", meaning: "Throw" },
          { kanji: "資", meaning: "Asset" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "派": {
    meaning: "Split off・Faction・Group",
    words: [
      {
        id: 568,
        wordRuby: "～派{は}",
        meaning: "Faction・School・Group・Camp・Person who prefers",
        info: "A suffix attaching to nouns to denote a political faction, artistic school, or a person's lifestyle preference, such as ご飯派 (rice lover) or インドア派 (indoorsy person).",
        components: [
          { kanji: "派", meaning: "Faction" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 569,
        wordRuby: "派{は}生{せい}",
        meaning: "Derivation・Branching off・Spin-off・Derivative",
        connector: "する",
        info: "Refers to a new word, product, problem, or phenomenon branching out and developing from an original source, as in 派生語 (derived word).",
        components: [
          { kanji: "派", meaning: "Split off" },
          { kanji: "生", meaning: "Live" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 570,
        wordRuby: "派{は}遣{けん}",
        meaning: "Dispatch・Deployment・Temporary staffing",
        connector: "する",
        info: "Refers to sending personnel, experts, or troops to a location for a specific mission, as well as temp-agency employment (派遣社員).",
        components: [
          { kanji: "派", meaning: "Split off" },
          { kanji: "遣", meaning: "Dispatch" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      }
    ],
  },
  "寄": {
    meaning: "Contribute・Approach・Draw near",
    words: [
      {
        id: 571,
        wordRuby: "寄{よ}せる",
        meaning: "To bring near・To gather・To contribute・To place trust in",
        info: "A transitive verb meaning to move something closer, gather people or items together, send in comments or contributions, or place trust and expectations in someone (期待を寄せる).",
        components: [
          { kanji: "寄", meaning: "Contribute" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 572,
        wordRuby: "寄{き}与{よ}",
        meaning: "Contribution・Service",
        connector: "する",
        info: "A formal term referring to playing a meaningful role in advancing science, society, peace, or an organization's success, typically used as ～に寄与する.",
        components: [
          { kanji: "寄", meaning: "Contribute" },
          { kanji: "与", meaning: "Give" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 573,
        wordRuby: "寄{き}付{ふ}",
        meaning: "Donation・Contribution・Endowment",
        connector: "する",
        info: "Refers to voluntarily giving money, goods, or property to charities, schools, disaster relief, or public causes, as in 寄付金 (donation money).",
        components: [
          { kanji: "寄", meaning: "Contribute" },
          { kanji: "付", meaning: "Attach" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "結": {
    meaning: "Tied together・Bind・Knot・Result",
    words: [
      {
        id: 574,
        wordRuby: "結{むす}び付{つ}ける",
        meaning: "To tie together・To connect・To associate・To link",
        info: "Refers to physically tying two objects together, or mentally and logically linking two concepts, events, or results in a cause-and-effect relationship.",
        components: [
          { kanji: "結ぶ", meaning: "Tie together" },
          { kanji: "付ける", meaning: "Attach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 575,
        wordRuby: "団{だん}結{けつ}",
        meaning: "Unity・Solidarity・Cohesion・Uniting",
        connector: "する",
        info: "Refers to members of a team, union, or community coming together in spirit and action to pursue a common goal or overcome hardship.",
        components: [
          { kanji: "団", meaning: "Group" },
          { kanji: "結", meaning: "Tied together" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 576,
        wordRuby: "完{かん}結{けつ}",
        meaning: "Completion・Conclusion・Coming to an end",
        connector: "する",
        info: "Refers to a multi-part story, manga, drama series, investigation, or long-running project reaching its final conclusion.",
        components: [
          { kanji: "完", meaning: "Complete" },
          { kanji: "結", meaning: "Tied together" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "承": {
    meaning: "Accept・Hear・Receive・Understand",
    words: [
      {
        id: 577,
        wordRuby: "承{しょう}認{にん}",
        meaning: "Approval・Authorization・Recognition・Acknowledgment",
        connector: "する",
        info: "Refers to formally approving a proposal, budget, expense, or application, or officially recognizing a state or qualification, as in 承認欲求 (desire for approval).",
        components: [
          { kanji: "承", meaning: "Accept" },
          { kanji: "認", meaning: "Acknowledge" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 578,
        wordRuby: "承{しょう}諾{だく}",
        meaning: "Consent・Agreement・Acceptance・Assent",
        connector: "する",
        info: "Refers to agreeing to a request, offer, proposal, or terms from another party, commonly seen in 承諾書 (letter of consent).",
        components: [
          { kanji: "承", meaning: "Accept" },
          { kanji: "諾", meaning: "Accept" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 579,
        wordRuby: "了{りょう}承{しょう}",
        meaning: "Understanding・Acceptance・Acknowledgment・Roger・Noted",
        connector: "する",
        info: "Refers to understanding and accepting a situation, instruction, or message; widely used in business as 了承しました (understood / noted), though ご承知おきください is preferred toward superiors.",
        components: [
          { kanji: "了", meaning: "End" },
          { kanji: "承", meaning: "Accept" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "識": {
    meaning: "Awareness・Knowledge・Consciousness",
    words: [
      {
        id: 580,
        wordRuby: "標{ひょう}識{しき}",
        meaning: "Sign・Marker・Traffic sign・Landmark",
        info: "Refers to physical signs, posts, or markers installed along roads, trails, or waterways to guide traffic and warn of hazards, such as 道路標識 (road sign).",
        components: [
          { kanji: "標", meaning: "Mark" },
          { kanji: "識", meaning: "Aware" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 581,
        wordRuby: "見{けん}識{しき}",
        meaning: "Insight・Discernment・Knowledge・Judgment",
        info: "Refers to deep, well-founded judgment and informed perspective on complex matters, often used in 高い見識を持つ (to possess deep insight).",
        components: [
          { kanji: "見", meaning: "Look" },
          { kanji: "識", meaning: "Aware" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 582,
        wordRuby: "認{にん}識{しき}",
        meaning: "Recognition・Awareness・Perception・Understanding",
        connector: "する",
        info: "Refers to correctly grasping the nature, significance, or reality of a situation or fact, as in 認識を改める (to reconsider one's perception) or 音声認識 (voice recognition).",
        components: [
          { kanji: "認", meaning: "Acknowledge" },
          { kanji: "識", meaning: "Aware" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
    ],
  },
  "改": {
    meaning: "Renew・Change・Reform・Alter",
    words: [
      {
        id: 583,
        wordRuby: "改{あらた}める",
        meaning: "To change・To reform・To revise・To mend",
        info: "A transitive verb meaning to replace an old attitude, rule, or habit with a better one, or to formally inspect and examine tickets or records.",
        components: [
          { kanji: "改", meaning: "Renew" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 584,
        wordRuby: "改{かい}修{しゅう}",
        meaning: "Renovation・Repair・Refurbishment・Improvement",
        connector: "する",
        info: "Refers to repairing, upgrading, or renovating aging buildings, roads, rivers, or software systems to restore or improve functionality, as in 改修工事 (renovation work).",
        components: [
          { kanji: "改", meaning: "Renew" },
          { kanji: "修", meaning: "Repair" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 585,
        wordRuby: "改{かい}変{へん}",
        meaning: "Alteration・Modification・Tampering・Revision",
        connector: "する",
        info: "Refers to changing the original form, text, data, or system, often carrying a nuance of unauthorized tampering or unfavorable alteration (データ改変).",
        components: [
          { kanji: "改", meaning: "Renew" },
          { kanji: "変", meaning: "Change" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "容": {
    meaning: "Take in・Contain・Appearance・Capacity",
    words: [
      {
        id: 586,
        wordRuby: "変{へん}容{よう}",
        meaning: "Transformation・Transfiguration・Change in appearance",
        connector: "する",
        info: "Refers to a marked change in the outward appearance, character, or structure of a society, city, or phenomenon over time.",
        components: [
          { kanji: "変", meaning: "Change" },
          { kanji: "容", meaning: "Take in" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 587,
        wordRuby: "許{きょ}容{よう}",
        meaning: "Acceptance・Tolerance・Allowance・Permissible",
        connector: "する",
        info: "Refers to permitting or accepting something within acceptable limits, such as errors, delays, or differing opinions, as in 許容範囲 (permissible range).",
        components: [
          { kanji: "許", meaning: "Permit" },
          { kanji: "容", meaning: "Take in" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 588,
        wordRuby: "寛{かん}容{よう}な",
        meaning: "Tolerant・Generous・Magnanimous・Broad-minded",
        info: "Describes a forgiving, open-minded attitude that accepts others' mistakes, shortcomings, or differing views without harsh criticism.",
        components: [
          { kanji: "寛", meaning: "Tolerant" },
          { kanji: "容", meaning: "Take in" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "対": {
    meaning: "Versus・Opposite・Against・Pair",
    words: [
      {
        id: 589,
        wordRuby: "対{たい}処{しょ}",
        meaning: "Dealing with・Coping・Handling・Measure",
        connector: "する",
        info: "Refers to taking appropriate measures to handle a problem, emergency, complaint, or difficult situation.",
        components: [
          { kanji: "対", meaning: "Versus" },
          { kanji: "処", meaning: "Deal with" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 590,
        wordRuby: "対{たい}戦{せん}",
        meaning: "Competition against・Match・Game・Head-to-head",
        connector: "する",
        info: "Refers to competing or playing against an opponent in sports, board games, video games, or business rivalries, as in 対戦相手 (opponent).",
        components: [
          { kanji: "対", meaning: "Versus" },
          { kanji: "戦", meaning: "Fight" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "反": {
    meaning: "Oppose・Anti-・Counter-・Against",
    words: [
      {
        id: 591,
        wordRuby: "反{はん}映{えい}",
        meaning: "Reflection・Influence・Application",
        connector: "する",
        info: "Refers to light or images bouncing off a surface, or opinions, trends, and changes being expressed and incorporated into policies, systems, or results.",
        components: [
          { kanji: "反", meaning: "Oppose" },
          { kanji: "映", meaning: "Reflect" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 592,
        wordRuby: "反{はん}響{きょう}",
        meaning: "Public response・Echo・Reverberation・Repercussion",
        connector: "する",
        info: "Refers to sound bouncing back as an echo, or a strong reaction, feedback, and buzz generated among the public after an announcement, broadcast, or event.",
        components: [
          { kanji: "反", meaning: "Oppose" },
          { kanji: "響", meaning: "Echo" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "連": {
    meaning: "Connect・Link・Join・Group",
    words: [
      {
        id: 593,
        wordRuby: "連{れん}携{けい}",
        meaning: "Coordination・Cooperation・Collaboration・Linkage",
        connector: "する",
        info: "Refers to multiple people, departments, organizations, or systems working closely together in sync toward a shared objective.",
        components: [
          { kanji: "連", meaning: "Connect" },
          { kanji: "携", meaning: "Carry" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 594,
        wordRuby: "連{れん}想{そう}",
        meaning: "Think of・Association of ideas・Mental connection・Evoking",
        connector: "する",
        info: "Refers to one word, image, scent, or event naturally bringing another related thought or memory to mind, as in 連想ゲーム (word association game).",
        components: [
          { kanji: "連", meaning: "Connect" },
          { kanji: "想", meaning: "Think" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "増": {
    meaning: "Increase・Add・Raise・Augment",
    words: [
      {
        id: 595,
        wordRuby: "増{ぞう}員{いん}",
        meaning: "Staff increase・Reinforcement・Hiring additional personnel",
        connector: "する",
        info: "Refers to increasing the number of employees, team members, or personnel assigned to a workplace, project, or operation.",
        components: [
          { kanji: "増", meaning: "Increase" },
          { kanji: "員", meaning: "Member" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 596,
        wordRuby: "増{ぞう}殖{しょく}",
        meaning: "Multiplication・Proliferation・Reproduction・Propagation",
        connector: "する",
        info: "Refers to rapid increase in number through cell division, reproduction of bacteria or viruses, or spreading of invasive species and rumors.",
        components: [
          { kanji: "増", meaning: "Increase" },
          { kanji: "殖", meaning: "Multiply" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "操": {
    meaning: "Operate・Manipulate・Control・Steer",
    words: [
      {
        id: 597,
        wordRuby: "操{そう}縦{じゅう}",
        meaning: "Piloting・Steering・Maneuvering・Manipulation",
        connector: "する",
        info: "Refers to controlling the movement of an aircraft, ship, crane, or robot, as well as secretly manipulating people or public opinion behind the scenes.",
        components: [
          { kanji: "操", meaning: "Operate" },
          { kanji: "縦", meaning: "Vertical" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 598,
        wordRuby: "操{そう}作{さ}",
        meaning: "Operation・Handling・Control・Manipulation",
        connector: "する",
        info: "Refers to operating machines, computers, or software interfaces, as well as artificially tampering with data, prices, or information (情報操作).",
        components: [
          { kanji: "操", meaning: "Operate" },
          { kanji: "作", meaning: "Make" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "拡": {
    meaning: "Expand・Enlarge・Magnify・Broaden",
    words: [
      {
        id: 599,
        wordRuby: "拡{かく}大{だい}",
        meaning: "Expansion・Enlargement・Magnification・Escalation",
        connector: "する",
        info: "Refers to zooming in on an image, expanding business scale or market share, or the widening spread of an infection or conflict.",
        components: [
          { kanji: "拡", meaning: "Broaden" },
          { kanji: "大", meaning: "Large" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 600,
        wordRuby: "拡{かく}散{さん}",
        meaning: "Spread・Diffusion・Dissemination・Sharing",
        connector: "する",
        info: "Refers to light, gas, or particles scattering outward, or information, rumors, and social media posts spreading rapidly across a wide audience.",
        components: [
          { kanji: "拡", meaning: "Expand" },
          { kanji: "散", meaning: "Scatter" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "復": {
    meaning: "Return・Restore・Resume・Recur",
    words: [
      {
        id: 601,
        wordRuby: "復{ふっ}帰{き}",
        meaning: "Return・Reinstatement・Comeback・Recovery",
        connector: "する",
        info: "Refers to returning to one's former job, sport, or normal daily routine after an absence, illness, injury, or parental leave (職場復帰).",
        components: [
          { kanji: "復", meaning: "Return" },
          { kanji: "帰", meaning: "Return" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 602,
        wordRuby: "復{ふっ}活{かつ}",
        meaning: "Make a comeback・Revival・Resurrection・Restoration",
        connector: "する",
        info: "Refers to something discontinued, broken, or forgotten coming back to life or active use, such as a discontinued product returning or system recovery.",
        components: [
          { kanji: "復", meaning: "Return" },
          { kanji: "活", meaning: "Lively" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "消": {
    meaning: "Disappear・Extinguish・Turn off・Eliminate",
    words: [
      {
        id: 603,
        wordRuby: "消{しょう}去{きょ}",
        meaning: "Deletion・Erasure・Elimination・Wiping out",
        connector: "する",
        info: "Refers to deleting files or data, erasing writing, or eliminating possibilities one by one, as in 消去法 (process of elimination).",
        components: [
          { kanji: "消", meaning: "Disappear" },
          { kanji: "去", meaning: "Leave" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 604,
        wordRuby: "消{しょう}耗{もう}",
        meaning: "Drain・Consumption・Exhaustion・Depletion・Wear and tear",
        connector: "する",
        info: "Refers to gradually using up physical energy, mental stamina, supplies, or parts over time, as in 消耗品 (consumable supplies); historically read しょうこう.",
        components: [
          { kanji: "消", meaning: "Disappear" },
          { kanji: "耗", meaning: "Wear out" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "確": {
    meaning: "Certain・Assurance・Affirm・Confirm",
    words: [
      {
        id: 605,
        wordRuby: "確{かく}信{しん}",
        meaning: "Conviction・Firm belief・Confidence・Certainty",
        connector: "する",
        info: "Refers to a strong, unshakable belief or certainty that something is true or will succeed, such as 勝利を確信する (to be certain of victory).",
        components: [
          { kanji: "確", meaning: "Certain" },
          { kanji: "信", meaning: "Believe" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 606,
        wordRuby: "確{かく}定{てい}",
        meaning: "Confirmation・Decision・Finalization・Settlement",
        connector: "する",
        info: "Refers to a matter, schedule, result, or tax amount becoming officially finalized and no longer subject to change, as in 確定申告 (final tax return).",
        components: [
          { kanji: "確", meaning: "Certain" },
          { kanji: "定", meaning: "Determine" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "執": {
    meaning: "Hold・Take charge・Persist・Engage",
    words: [
      {
        id: 607,
        wordRuby: "執{しゅう}着{ちゃく}",
        meaning: "Be obsessed with・Attachment・Obsession・Fixation・Clinging",
        connector: "する",
        info: "Refers to clinging stubbornly to a person, possession, past event, or idea and being unable to let go; occasionally read しっちゃく in Buddhist contexts.",
        components: [
          { kanji: "執", meaning: "Hold" },
          { kanji: "着", meaning: "Attach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 608,
        wordRuby: "執{しっ}筆{ぴつ}",
        meaning: "Writing・Authoring・Drafting",
        connector: "する",
        info: "A formal term referring to writing an article, book, essay, paper, or script for publication.",
        components: [
          { kanji: "執", meaning: "Hold" },
          { kanji: "筆", meaning: "Ink brush" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "開": {
    meaning: "Open・Unfold・Spread・Develop",
    words: [
      {
        id: 609,
        wordRuby: "開{かい}拓{たく}",
        meaning: "Development・Cultivation・Reclamation・Pioneering",
        connector: "する",
        info: "Refers to clearing wild land for farming or settlement, as well as opening up new markets, customers, or academic fields (新規顧客の開拓).",
        components: [
          { kanji: "開", meaning: "Open" },
          { kanji: "拓", meaning: "Pioneer" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 610,
        wordRuby: "開{かい}講{こう}",
        meaning: "Starting a course・Opening a lecture・Beginning classes",
        connector: "する",
        info: "Refers to a university class, seminar, workshop, or language course beginning its term or session.",
        components: [
          { kanji: "開", meaning: "Open" },
          { kanji: "講", meaning: "Lecture" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "閉": {
    meaning: "Close・Shut・Seal・Lock",
    words: [
      {
        id: 611,
        wordRuby: "閉{へい}口{こう}",
        meaning: "Being fed up・Being at a loss・Being dumbfounded",
        connector: "する",
        info: "Refers to being speechless, annoyed, or unable to deal with someone's persistent behavior, complaints, or unreasonable demands, typically used as ～に閉口する.",
        components: [
          { kanji: "閉", meaning: "Close" },
          { kanji: "口", meaning: "Mouth" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 612,
        wordRuby: "閉{へい}鎖{さ}",
        meaning: "Shutdown・Closure・Lockdown・Blockade",
        connector: "する",
        info: "Refers to shutting down a facility, store, factory, website, or border, as well as a closed-off mental attitude (閉鎖的).",
        components: [
          { kanji: "閉", meaning: "Close" },
          { kanji: "鎖", meaning: "Chain" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "審": {
    meaning: "Examine・Judge・Trial・Deliberation",
    words: [
      {
        id: 613,
        wordRuby: "審{しん}議{ぎ}",
        meaning: "Deliberation・Discussion・Consideration・Debate",
        connector: "する",
        info: "Refers to formally discussing and debating a bill, policy, proposal, or ruling in a committee, parliament, or panel (審議会).",
        components: [
          { kanji: "審", meaning: "Examine" },
          { kanji: "議", meaning: "Discussion" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 614,
        wordRuby: "審{しん}査{さ}",
        meaning: "Examination・Screening・Inspection・Judging",
        connector: "する",
        info: "Refers to carefully evaluating applications, documents, loans, visas, or contest entries against official criteria to determine approval or ranking.",
        components: [
          { kanji: "審", meaning: "Examine" },
          { kanji: "査", meaning: "Investigate" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "混": {
    meaning: "Mix・Blend・Confuse・Crowding",
    words: [
      {
        id: 615,
        wordRuby: "混{こん}同{どう}",
        meaning: "Confusion・Mixing up・Conflation",
        connector: "する",
        info: "Refers to mistakenly treating two distinct concepts, facts, or roles as the same thing, such as 公私混同 (mixing personal and official matters).",
        components: [
          { kanji: "混", meaning: "Crowding" },
          { kanji: "同", meaning: "Same" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 616,
        wordRuby: "混{こん}乱{らん}",
        meaning: "Chaos・Confusion・Disorder・Turmoil",
        connector: "する",
        info: "Refers to a state of disorder, panic, or disruption in traffic, schedules, public order, or a person's thoughts.",
        components: [
          { kanji: "混", meaning: "Crowding" },
          { kanji: "乱", meaning: "Disorder" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "運": {
    meaning: "Carry・Luck・Transport・Move",
    words: [
      {
        id: 617,
        wordRuby: "運{うん}送{そう}",
        meaning: "Transport・Freight・Shipping・Haulage",
        connector: "する",
        info: "Refers to transporting cargo, goods, or parcels by truck, rail, ship, or aircraft, commonly seen in 運送会社 (trucking / shipping company).",
        components: [
          { kanji: "運", meaning: "Carry" },
          { kanji: "送", meaning: "Send" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 618,
        wordRuby: "運{うん}搬{ぱん}",
        meaning: "Transportation・Conveyance・Carrying・Hauling",
        connector: "する",
        info: "Refers to carrying and moving heavy materials, soil, equipment, or goods from one site to another, often by vehicle or machinery (note: 連搬 in the prompt is an OCR typo for 運搬).",
        components: [
          { kanji: "運", meaning: "Carry" },
          { kanji: "搬", meaning: "Transport" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "破": {
    meaning: "Break・Tear・Rupture・Destroy",
    words: [
      {
        id: 619,
        wordRuby: "破{は}壊{かい}",
        meaning: "Destruction・Demolition・Devastation",
        connector: "する",
        info: "Refers to breaking, demolishing, or ruining buildings, systems, ecosystems, or relationships, as in 環境破壊 (environmental destruction).",
        components: [
          { kanji: "破", meaning: "Break" },
          { kanji: "壊", meaning: "Destroy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 620,
        wordRuby: "破{は}棄{き}",
        meaning: "Discarding・Disposal・Destruction・Annulment",
        connector: "する",
        info: "Refers to throwing away or shredding documents and data, discarding waste, or canceling a treaty, contract, or engagement (婚約破棄).",
        components: [
          { kanji: "破", meaning: "Break" },
          { kanji: "棄", meaning: "Abandon" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "両": {
    meaning: "Both・All・Every",
    words: [
      {
        id: 621,
        wordRuby: "両{りょう}立{りつ}",
        connector: "する",
        meaning: "Manage both・Coexistence・Compatibility・Balancing two things",
        info: "Refers to successfully maintaining or pursuing two demanding roles or goals at the same time, such as 仕事と育児の両立 (balancing work and childcare).",
        components: [
          { kanji: "両", meaning: "Both" },
          { kanji: "立", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 622,
        wordRuby: "両{りょう}面{めん}",
        meaning: "Both sides・Double-sided・Two aspects",
        info: "Refers to the front and back surfaces of paper or a recording medium, as well as both positive and negative aspects of a matter, as in 両面コピー (double-sided copy).",
        components: [
          { kanji: "両", meaning: "Both" },
          { kanji: "面", meaning: "Face" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "採": {
    meaning: "Pick out・Take・Adopt・Harvest",
    words: [
      {
        id: 623,
        wordRuby: "採{さい}集{しゅう}",
        meaning: "Collecting・Gathering・Harvesting",
        connector: "する",
        info: "Refers to gathering natural specimens, plants, insects, minerals, or wild foods from nature for study or consumption, as in 昆虫採集 (insect collecting).",
        components: [
          { kanji: "採", meaning: "Pick out" },
          { kanji: "集", meaning: "Gather" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 624,
        wordRuby: "採{さい}算{さん}",
        meaning: "Profitability・Commercial viability・Breaking even",
        info: "Refers to whether revenues cover costs and generate profit in a business or project, commonly used in 採算が合う (to be profitable / break even).",
        components: [
          { kanji: "採", meaning: "Pick out" },
          { kanji: "算", meaning: "Calculate" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "暗": {
    meaning: "Dark・Dim・Obscure",
    words: [
      {
        id: 625,
        wordRuby: "暗{あん}示{じ}",
        meaning: "Hint・Suggestion・Allusion・Implication",
        connector: "する",
        info: "Refers to conveying an idea, warning, or intention indirectly without stating it explicitly, or psychological suggestion (自己暗示).",
        components: [
          { kanji: "暗", meaning: "Dark" },
          { kanji: "示", meaning: "Show" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 626,
        wordRuby: "暗{あん}黙{もく}",
        meaning: "Unspoken・Implicit",
        info: "Refers to mutual understanding or agreement reached without explicit words, almost always used in set phrases like 暗黙の了解 (tacit understanding).",
        components: [
          { kanji: "暗", meaning: "Dark" },
          { kanji: "黙", meaning: "Silence" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "媒": {
    meaning: "Go between・Mediating・Intermediary・Medium",
    words: [
      {
        id: 627,
        wordRuby: "媒{ばい}介{かい}",
        meaning: "Mediation・Intermediary・Transmission・Vector",
        connector: "する",
        info: "Refers to acting as a go-between that connects two parties or transmits diseases, heat, or waves, such as 蚊が媒介する感染症 (mosquito-borne infectious disease).",
        components: [
          { kanji: "媒", meaning: "Go between" },
          { kanji: "介", meaning: "Mediate" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 628,
        wordRuby: "媒{ばい}体{たい}",
        meaning: "Medium・Media・Carrier・Vehicle",
        info: "Refers to the channel or physical carrier used to transmit information, advertisements, or data, such as 広告媒体 (advertising medium) or 記憶媒体 (storage medium).",
        components: [
          { kanji: "媒", meaning: "Go between" },
          { kanji: "体", meaning: "Body" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "模": {
    meaning: "Copy・Imitation・Model・Pattern・Mold",
    words: [
      {
        id: 629,
        wordRuby: "模{も}倣{ほう}",
        meaning: "Copying・Imitation・Mimicry・Emulation",
        connector: "する",
        info: "Refers to imitating another's style, behavior, artwork, or product, ranging from natural developmental learning to unoriginal copying.",
        components: [
          { kanji: "模", meaning: "Copy" },
          { kanji: "倣", meaning: "Imitate" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 630,
        wordRuby: "模{も}型{けい}",
        meaning: "Model・Scale model・Mock-up・Replica",
        info: "Refers to a miniature or three-dimensional physical replica of an airplane, building, train, or anatomical structure used for hobby building, display, or testing.",
        components: [
          { kanji: "模", meaning: "Copy" },
          { kanji: "型", meaning: "Form" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "汚": {
    meaning: "Dirty・Filthy・Tarnished",
    words: [
      {
        id: 631,
        wordRuby: "汚{お}染{せん}",
        meaning: "Pollution・Contamination・Taint",
        connector: "する",
        info: "Refers to air, water, soil, or food becoming dirty or harmful due to toxic chemicals, waste, or radiation, as in 大気汚染 (air pollution) or 海洋汚染 (marine pollution).",
        components: [
          { kanji: "汚", meaning: "Dirty" },
          { kanji: "染", meaning: "Dye" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 632,
        wordRuby: "汚{お}職{しょく}",
        meaning: "Corruption・Bribery・Graft・Official misconduct",
        info: "Refers to public officials or politicians abusing their authority for personal gain, such as accepting bribes, as in 汚職事件 (corruption scandal).",
        components: [
          { kanji: "汚", meaning: "Dirty" },
          { kanji: "職", meaning: "Job" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "先": {
    meaning: "Ahead・Prior・Previous・Future",
    words: [
      {
        id: 633,
        wordRuby: "先{せん}端{たん}",
        meaning: "Cutting edge・Tip・Point・Forefront",
        info: "Refers to the pointed tip of an object like a needle or pencil, as well as the forefront of technology, science, or fashion, as in 最先端 (cutting-edge).",
        components: [
          { kanji: "先", meaning: "Ahead" },
          { kanji: "端", meaning: "End" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 634,
        wordRuby: "先{せん}行{こう}",
        meaning: "Preceding・Take over・Going ahead・Leading・Prior",
        connector: "する",
        info: "Refers to going ahead of others in movement, launching a product or ticket sale early (先行発売), or emotion running ahead of reason.",
        components: [
          { kanji: "先", meaning: "Ahead" },
          { kanji: "行", meaning: "Go" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "記": {
    meaning: "Record・Write down・Account・Chronicle",
    words: [
      {
        id: 635,
        wordRuby: "記{き}号{ごう}",
        meaning: "Symbol・Sign・Mark・Code",
        info: "Refers to graphic marks, characters, or codes used to represent concepts, numbers, music notes, or map features, as in 地図記号 (map symbol).",
        components: [
          { kanji: "記", meaning: "Record" },
          { kanji: "号", meaning: "Mark" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 636,
        wordRuby: "記{き}述{じゅつ}",
        meaning: "Description in writing・Account・Statement・Recording",
        connector: "する",
        info: "Refers to writing down facts, observations, or explanations clearly and systematically in a report, document, or specification.",
        components: [
          { kanji: "記", meaning: "Record" },
          { kanji: "述", meaning: "Mention" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "防": {
    meaning: "Prevent・Defend・Guard・Protect",
    words: [
      {
        id: 637,
        wordRuby: "防{ぼう}犯{はん}",
        meaning: "Crime prevention・Security",
        info: "Refers to measures, devices, or patrols aimed at deterring and preventing theft, burglary, and other crimes, as in 防犯カメラ (security camera).",
        components: [
          { kanji: "防", meaning: "Prevent" },
          { kanji: "犯", meaning: "Violation" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 638,
        wordRuby: "防{ぼう}衛{えい}",
        meaning: "Defense・Protection・Self-defense",
        connector: "する",
        info: "Refers to defending a nation against external aggression or protecting territory and interests, as in 防衛省 (Ministry of Defense) or 正当防衛 (self-defense).",
        components: [
          { kanji: "防", meaning: "Prevent" },
          { kanji: "衛", meaning: "Guard" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
    ],
  },
  "指": {
    meaning: "Finger・Point・Indicate・Show",
    words: [
      {
        id: 639,
        wordRuby: "指{ゆび}先{さき}",
        meaning: "Fingertip",
        info: "Refers to the tip of a finger, frequently used when describing fine manual dexterity or cold extremities, as in 指先が器用だ (to be dexterous).",
        components: [
          { kanji: "指", meaning: "Finger" },
          { kanji: "先", meaning: "Ahead" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 640,
        wordRuby: "指{し}揮{き}",
        meaning: "Command・Direction・Conducting・Leadership",
        connector: "する",
        info: "Refers to directing troops, teams, or operations from a leadership position, as well as conducting an orchestra or choir (指揮者).",
        components: [
          { kanji: "指", meaning: "Finger" },
          { kanji: "揮", meaning: "Wave" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "原": {
    meaning: "Original・Source・Base",
    words: [
      {
        id: 641,
        wordRuby: "原{げん}価{か}",
        meaning: "Cost price・Prime cost・Manufacturing cost",
        info: "An accounting and business term referring to the direct cost incurred to produce or purchase a product before adding profit margin, as in 原価率 (cost ratio).",
        components: [
          { kanji: "原", meaning: "Original" },
          { kanji: "価", meaning: "Value" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 642,
        wordRuby: "原{げん}油{ゆ}",
        meaning: "Crude oil・Petroleum",
        info: "Refers to unrefined petroleum extracted directly from the ground before being processed into gasoline, kerosene, or plastics, as in 原油価格 (crude oil price).",
        components: [
          { kanji: "原", meaning: "Original" },
          { kanji: "油", meaning: "Oil" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "河": {
    meaning: "River・Stream・Watercourse",
    words: [
      {
        id: 643,
        wordRuby: "河{か}原{わら}",
        meaning: "Riverbed・Dry riverbed・Riverbank",
        info: "Refers to the sandy or gravelly flatland along a river that is exposed when water levels are low, commonly used for barbecues, sports, or walking (also read かわら).",
        components: [
          { kanji: "河", meaning: "River" },
          { kanji: "原", meaning: "Field" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 644,
        wordRuby: "河{か}川{せん}",
        meaning: "Rivers・Waterways",
        info: "A formal, administrative, and geographical term referring collectively to rivers and streams, frequently seen in 河川敷 (riverbed park) or 河川の氾濫 (river flooding).",
        components: [
          { kanji: "河", meaning: "River" },
          { kanji: "川", meaning: "Stream" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "農": {
    meaning: "Farming・Agriculture",
    words: [
      {
        id: 645,
        wordRuby: "農{のう}園{えん}",
        meaning: "Orchard・Plantation・Farm・Garden",
        info: "Refers to a farm specializing in growing fruits, vegetables, flowers, or tea, often open to visitors for fruit picking, as in 観光農園 (tourist farm).",
        components: [
          { kanji: "農", meaning: "Farm" },
          { kanji: "園", meaning: "Garden" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 646,
        wordRuby: "農{のう}場{じょう}",
        meaning: "Farm・Ranch・Agricultural estate",
        info: "Refers to a large agricultural facility or land area dedicated to raising livestock, dairy cattle, or large-scale crops, as in 酪農場 (dairy farm).",
        components: [
          { kanji: "農", meaning: "Farm" },
          { kanji: "場", meaning: "Place" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "何": {
    meaning: "What・How many・Why",
    words: [
      {
        id: 647,
        wordRuby: "何{なに}事{ごと}",
        meaning: "Anything・What is going on・Everything",
        info: "Used in questions to ask what has happened during a commotion (何事だ), or with negative verbs to mean everything or anything, as in 何事も経験だ (everything is experience).",
        components: [
          { kanji: "何", meaning: "What" },
          { kanji: "事", meaning: "Thing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 648,
        wordRuby: "何{なに}卒{とぞ}",
        meaning: "Kindly・Please・By all means・Humbly",
        info: "A polite, formal adverb used in business emails, requests, and apologies to earnestly ask for someone's understanding or cooperation, such as 何卒よろしくお願いいたします.",
        components: [
          { kanji: "何", meaning: "What" },
          { kanji: "卒", meaning: "End" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "理": {
    meaning: "Logic・Reason・Principle",
    words: [
      {
        id: 649,
        wordRuby: "理{り}屈{くつ}",
        meaning: "Logic・Reason・Theory・Excuse",
        info: "Refers to logical reasoning or theoretical principles, though it often carries a negative nuance of overly nitpicky argument or forced excuses, as in 理屈っぽい (argumentative).",
        components: [
          { kanji: "理", meaning: "Logic" },
          { kanji: "屈", meaning: "Bend" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 650,
        wordRuby: "理{り}性{せい}",
        meaning: "Reason・Rationality・Sense",
        info: "Refers to the human capacity for rational thought, sound judgment, and self-control over impulse or emotion, contrasted with 感性 (sensibility) or 本能 (instinct).",
        components: [
          { kanji: "理", meaning: "Logic" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "背": {
    meaning: "Back・Height・Stature",
    words: [
      {
        id: 651,
        wordRuby: "背{はい}後{ご}",
        meaning: "Behind・Back・Rear・Background",
        info: "Refers to the physical space directly behind someone or something, as well as hidden forces, organizations, or motives operating behind an event (背後関係).",
        components: [
          { kanji: "背", meaning: "Back" },
          { kanji: "後", meaning: "Back" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 652,
        wordRuby: "背{はい}景{けい}",
        meaning: "Background・Scenery・Backdrop・Context",
        info: "Refers to the scenery behind the main subject in a photo or painting, as well as the historical, social, or personal circumstances behind a situation.",
        components: [
          { kanji: "背", meaning: "Back" },
          { kanji: "景", meaning: "Scenery" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "軌": {
    meaning: "Track・Orbit・Path・Trajectory",
    words: [
      {
        id: 653,
        wordRuby: "軌{き}跡{せき}",
        meaning: "Path・Tracks・Trail・Locus・Footsteps",
        info: "Refers to physical wheel tracks or the path traced by a moving object, and figuratively to the history and achievements of a person's life or career.",
        components: [
          { kanji: "軌", meaning: "Track" },
          { kanji: "跡", meaning: "Trace" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 654,
        wordRuby: "軌{き}道{どう}",
        meaning: "Track・Orbit・Trajectory・Rails",
        info: "Refers to railway tracks, the curved path of a planet or satellite (軌道に乗せる to put into orbit), or a project getting smoothly on track.",
        components: [
          { kanji: "軌", meaning: "Track" },
          { kanji: "道", meaning: "Way" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "衣": {
    meaning: "Clothing・Garment・Dress",
    words: [
      {
        id: 655,
        wordRuby: "衣{い}類{るい}",
        meaning: "Clothing・Garments・Apparel",
        info: "A practical collective noun referring to clothes in general, commonly seen on laundry labels, storage boxes, and donation bins (衣類乾燥機 clothes dryer).",
        components: [
          { kanji: "衣", meaning: "Clothing" },
          { kanji: "類", meaning: "Category" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 656,
        wordRuby: "衣{い}服{ふく}",
        meaning: "Clothes・Clothing・Attire・Dress",
        info: "A general, slightly formal noun referring to garments worn to cover and protect the body, often used in cultural, historical, or health contexts.",
        components: [
          { kanji: "衣", meaning: "Clothing" },
          { kanji: "服", meaning: "Clothes" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "土": {
    meaning: "Soil・Earth・Ground",
    words: [
      {
        id: 657,
        wordRuby: "土{ど}台{だい}",
        meaning: "Foundation・Base・Groundwork・Sill",
        info: "Refers to the wooden or concrete sill supporting a building, as well as the fundamental knowledge, skills, or trust on which something is built.",
        components: [
          { kanji: "土", meaning: "Soil" },
          { kanji: "台", meaning: "Platform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 658,
        wordRuby: "土{ど}壌{じょう}",
        meaning: "Soil・Earth・Ground・Breeding ground",
        info: "Refers to the upper layer of earth in which plants grow (土壌汚染 soil contamination), and figuratively to the social or cultural environment that nurtures ideas or talent.",
        components: [
          { kanji: "土", meaning: "Soil" },
          { kanji: "壌", meaning: "Ground" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "近": {
    meaning: "Near・Close・Recent・Approach",
    words: [
      {
        id: 659,
        wordRuby: "近{ちか}々{ぢか}",
        meaning: "Soon・Shortly・In the near future・Before long",
        info: "An adverb indicating that an event, announcement, or visit will take place within the next few days or weeks.",
        components: [
          { kanji: "近", meaning: "Near" },
          { kanji: "々", meaning: "Iteration mark" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 660,
        wordRuby: "近{きん}郊{こう}",
        meaning: "Suburbs・Outskirts・Environs",
        info: "Refers to residential or agricultural areas located immediately outside a major city and closely connected to it by commuter transit, as in 東京近郊 (Tokyo suburbs).",
        components: [
          { kanji: "近", meaning: "Near" },
          { kanji: "郊", meaning: "Suburb" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "真": {
    meaning: "True・Reality・Genuine・Pure",
    words: [
      {
        id: 661,
        wordRuby: "真{しん}",
        meaning: "Truth・Reality・Genuineness・True",
        connector: "に",
        info: "Refers to objective truth or the genuine essence of something, contrasted with 偽 (falsehood), as in 真の友人 (true friend) or 真偽 (truth or falsehood).",
        components: [
          { kanji: "真", meaning: "True" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 662,
        wordRuby: "真{ま}似{ね}",
        meaning: "Imitation・Mimicry・Copying・Pretense",
        connector: "する",
        info: "Refers to copying someone's speech, gestures, or behavior (真似をする), or reckless acts that invite danger, as in 無謀な真似はよせ (stop doing reckless things).",
        components: [
          { kanji: "真", meaning: "True" },
          { kanji: "似", meaning: "Resemble" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "恥": {
    meaning: "Shame・Embarrassment",
    words: [
      {
        id: 663,
        wordRuby: "恥{はじ}",
        meaning: "Shame・Embarrassment・Disgrace・Dishonor",
        info: "Refers to a painful feeling of humiliation or loss of dignity caused by failure or impropriety, as in 恥をかく (to suffer embarrassment).",
        components: [
          { kanji: "恥", meaning: "Shame" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 664,
        wordRuby: "恥{は}じる",
        meaning: "To feel ashamed・To be embarrassed・To be shy",
        info: "A verb meaning to feel deep regret or shame over one's own conduct or shortcomings, often used in the literary phrase 恥じるところがない (to have nothing to be ashamed of).",
        components: [
          { kanji: "恥", meaning: "Shame" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "身": {
    meaning: "Body・Oneself・Position・Status",
    words: [
      {
        id: 665,
        wordRuby: "身{み}",
        meaning: "Body・Oneself・Position・Social standing",
        info: "Refers to the physical body, one's own person, social status, or the edible flesh of fish and fruit, appearing in many idioms such as 身を守る (to protect oneself).",
        components: [
          { kanji: "身", meaning: "Body" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 666,
        wordRuby: "身{み}の回{まわ}り",
        meaning: "One's immediate surroundings・Personal belongings・Everyday affairs",
        info: "Refers to everyday personal items kept close at hand or basic daily self-care tasks, as in 身の回りの世話 (taking care of someone's daily needs).",
        components: [
          { kanji: "身", meaning: "Body" },
          { kanji: "回", meaning: "Around" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "公": {
    meaning: "Public・Official・Governmental",
    words: [
      {
        id: 667,
        wordRuby: "公{おおやけ}",
        meaning: "Public・Official・Government・Open",
        info: "Refers to the public sphere, government or official authorities, and openness rather than private secrecy, commonly used in 公になる (to become public).",
        components: [
          { kanji: "公", meaning: "Public" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 668,
        wordRuby: "公{こう}的{てき}な",
        meaning: "Official・Public・Governmental・Formal",
        info: "Describes institutions, funds, documents, or roles operated or recognized by the government or public sector, such as 公的機関 (public institution).",
        components: [
          { kanji: "公", meaning: "Public" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "技": {
    meaning: "Skill・Technique・Art・Craft",
    words: [
      {
        id: 669,
        wordRuby: "技{わざ}",
        meaning: "Skill・Technique・Craft・Move",
        info: "Refers to practical technique, artistic craftsmanship, or a specific move in martial arts and sports, as in 技を磨く (to hone one's skill).",
        components: [
          { kanji: "技", meaning: "Skill" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 670,
        wordRuby: "技{ぎ}能{のう}",
        meaning: "Technical skill・Ability・Craftsmanship・Competence",
        info: "Refers to specialized practical ability acquired through training and experience, frequently seen in 技能実習生 (technical intern trainee) or 言語技能 (language skills).",
        components: [
          { kanji: "技", meaning: "Skill" },
          { kanji: "能", meaning: "Ability" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "知": {
    meaning: "Knowledge・Wisdom・Awareness",
    words: [
      {
        id: 671,
        wordRuby: "知{ち}",
        meaning: "Knowledge・Wisdom・Intellect・Intelligence",
        info: "A concise noun referring to intellectual knowledge, wisdom, and rational understanding, often paired with 情 (emotion) and 意 (will) in 知・情・意.",
        components: [
          { kanji: "知", meaning: "Know" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 672,
        wordRuby: "知{ち}的{てき}な",
        meaning: "Intellectual・Intelligent・Smart・Cerebral",
        info: "Describes a person who appears well-read, thoughtful, and articulate, or activities involving mental effort, such as 知的財産 (intellectual property).",
        components: [
          { kanji: "知", meaning: "Know" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "初": {
    meaning: "Beginning・First・Initial・Primary",
    words: [
      {
        id: 673,
        wordRuby: "初{はつ}出{しゅつ}場{じょう}",
        meaning: "First appearance・Debut・First participation",
        connector: "する",
        info: "Refers to participating for the first time in a tournament, championship, Olympic Games, or major broadcast event such as the Kohaku Uta Gassen.",
        components: [
          { kanji: "初", meaning: "Beginning" },
          { kanji: "出場", meaning: "Appearance" },
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 674,
        wordRuby: "初{しょ}対{たい}面{めん}",
        meaning: "First meeting・Meeting for the first time",
        info: "Refers to meeting someone face-to-face for the very first time, commonly used in 初対面の相手 (someone one meets for the first time).",
        components: [
          { kanji: "初", meaning: "Beginning" },
          { kanji: "対", meaning: "Versus" },
          { kanji: "面", meaning: "Face" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "電": {
    meaning: "Electricity・Electric",
    words: [
      {
        id: 675,
        wordRuby: "電{でん}子{し}辞{じ}書{しょ}",
        meaning: "Electronic dictionary",
        info: "Refers to a handheld digital device or software application containing multiple reference dictionaries, encyclopedias, and audio pronunciation guides.",
        components: [
          { kanji: "電子", meaning: "Electricity" },
          { kanji: "辞書", meaning: "Dictionary" },
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 676,
        wordRuby: "電{でん}子{し}書{しょ}籍{せき}",
        meaning: "E-book・Electronic book・Digital book",
        info: "Refers to books, manga, and magazines published in digital format for reading on e-readers, tablets, smartphones, or computers.",
        components: [
          { kanji: "電子", meaning: "Electricity" },
          { kanji: "書籍", meaning: "Book" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "拒": {
    meaning: "Refuse・Reject・Resist・Repel",
    words: [
      {
        id: 677,
        wordRuby: "拒{こば}む",
        meaning: "To refuse・To reject・To decline・To resist",
        info: "A transitive verb meaning to firmly turn down a request, offer, or entry, or to resist something unwelcome, as in 入店を拒む (to refuse entry).",
        components: [
          { kanji: "拒", meaning: "Refuse" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 678,
        wordRuby: "拒{きょ}否{ひ}",
        meaning: "Refusal・Rejection・Denial・Veto",
        connector: "する",
        info: "A formal term referring to turning down an offer, request, payment, or organ transplant, as in 拒否権 (veto power) or 拒否反応 (rejection reaction).",
        components: [
          { kanji: "拒", meaning: "Refuse" },
          { kanji: "否", meaning: "Negate" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "粘": {
    meaning: "Sticky・Viscous・Tenacious",
    words: [
      {
        id: 679,
        wordRuby: "粘{ねば}る",
        meaning: "To be sticky・To persevere・To hang on・To persist",
        info: "Refers physically to thick, sticky substances like natto or dough, and figuratively to refusing to give up under pressure and holding out until the end.",
        components: [
          { kanji: "粘", meaning: "Sticky" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 680,
        wordRuby: "粘{ねん}膜{まく}",
        meaning: "Mucous membrane・Mucosa",
        info: "An anatomical term referring to the moist inner lining of body cavities and passages exposed to the outside, such as the nose, mouth, throat, and stomach.",
        components: [
          { kanji: "粘", meaning: "Sticky" },
          { kanji: "膜", meaning: "Membrane" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "図": {
    meaning: "Diagram・Picture・Chart",
    words: [
      {
        id: 681,
        wordRuby: "図{はか}る",
        meaning: "To plan・To attempt・To aim for・To strive for",
        info: "A transitive verb meaning to devise measures or work toward achieving a specific goal, such as 効率化を図る (to aim for greater efficiency) or 解決を図る (to seek a resolution).",
        components: [
          { kanji: "図", meaning: "Diagram" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 682,
        wordRuby: "図{ず}鑑{かん}",
        meaning: "Illustrated reference book・Field guide・Encyclopedia",
        info: "Refers to a book filled with photographs, illustrations, and classifications of plants, animals, insects, dinosaurs, or vehicles, as in 植物図鑑 (illustrated plant guide).",
        components: [
          { kanji: "図", meaning: "Diagram" },
          { kanji: "鑑", meaning: "Consider" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "挑": {
    meaning: "Challenge・Defy・Attempt",
    words: [
      {
        id: 683,
        wordRuby: "挑{いど}む",
        meaning: "To challenge・To take on・To attempt・To contend for",
        info: "A verb meaning to boldly confront a difficult task, rival, or record, typically marked with に, as in 難問に挑む (to take on a difficult problem).",
        components: [
          { kanji: "挑", meaning: "Challenge" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 684,
        wordRuby: "挑{ちょう}戦{せん}",
        meaning: "Challenge・Attempt・Defiance・Try",
        connector: "する",
        info: "Refers to taking on a new or difficult endeavor, competing for a title, or testing one's limits, as in 記録に挑戦する (to challenge a record).",
        components: [
          { kanji: "挑", meaning: "Challenge" },
          { kanji: "戦", meaning: "Fight" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "施": {
    meaning: "Take action・Carry out・Perform・Execute",
    words: [
      {
        id: 685,
        wordRuby: "施{ほどこ}す",
        meaning: "To apply・To carry out・To bestow・To give charity",
        info: "A transitive verb meaning to apply a treatment, decoration, or measure (対策を施す to take measures), as well as to give money or goods to the needy.",
        components: [
          { kanji: "施", meaning: "Take action" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 686,
        wordRuby: "施{せ}錠{じょう}",
        meaning: "Locking・Fastening a lock",
        connector: "する",
        info: "A formal term referring to locking a door, window, or facility, commonly seen on signs and notices such as 施錠確認 (check that doors are locked).",
        components: [
          { kanji: "施", meaning: "Take action" },
          { kanji: "錠", meaning: "Lock" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "熟": {
    meaning: "Ripen・Mature・Skillful・Experienced",
    words: [
      {
        id: 687,
        wordRuby: "熟{じゅく}す",
        meaning: "To ripen・To mature・To mellow",
        info: "An intransitive verb meaning for fruit to become ripe and ready to eat, or figuratively for plans, conditions, or a person's skills to reach full maturity (also written 熟する).",
        components: [
          { kanji: "熟", meaning: "Ripen" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 688,
        wordRuby: "熟{じゅく}知{ち}",
        meaning: "Full knowledge・Thorough familiarity・Have a thorough knowledge of・Being well-versed",
        connector: "する",
        info: "A suru-verb and noun referring to knowing a subject, situation, or system thoroughly inside and out, as in 事情を熟知している (to know the circumstances well).",
        components: [
          { kanji: "熟", meaning: "Ripen" },
          { kanji: "知", meaning: "Know" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "誇": {
    meaning: "Pride・Boast・Brag・Show off",
    words: [
      {
        id: 689,
        wordRuby: "誇{ほこ}る",
        meaning: "To boast・To take pride in・To be proud of",
        info: "A transitive verb meaning to feel proud of an achievement, quality, or heritage, or to possess something remarkable, as in 伝統を誇る (to boast a proud tradition).",
        components: [
          { kanji: "誇", meaning: "Boast" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 690,
        wordRuby: "誇{こ}張{ちょう}",
        meaning: "Exaggeration・Overstatement・Hyperbole",
        connector: "する",
        info: "A noun and suru-verb referring to making something sound larger, better, or worse than it actually is, as in 誇張表現 (exaggerated expression).",
        components: [
          { kanji: "誇", meaning: "Boast" },
          { kanji: "張", meaning: "Stretch" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "遮": {
    meaning: "Block・Interrupt・Obstruct・Cut off",
    words: [
      {
        id: 691,
        wordRuby: "遮{さえぎ}る",
        meaning: "To interrupt・To block・To obstruct・To cut off",
        info: "A transitive verb meaning to block light, view, or passage, or to cut someone off mid-sentence during a conversation, as in 話を遮る (to interrupt someone's talk).",
        components: [
          { kanji: "遮", meaning: "Block" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 692,
        wordRuby: "遮{しゃ}断{だん}",
        meaning: "Cutoff・Interruption・Blocking・Isolation",
        connector: "する",
        info: "A formal noun and suru-verb referring to completely shutting off electricity, water, communication, traffic, or sunlight, as in 遮断機 (railroad crossing gate).",
        components: [
          { kanji: "遮", meaning: "Block" },
          { kanji: "断", meaning: "Cut off" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "養": {
    meaning: "Nurture・Foster・Raise・Cultivate",
    words: [
      {
        id: 693,
        wordRuby: "養{やしな}う",
        meaning: "To support・To raise・To cultivate・To nourish",
        info: "A transitive verb meaning to financially provide for a family (家族を養う), rear children or animals, or gradually build up strength, taste, or judgment.",
        components: [
          { kanji: "養", meaning: "Nurture" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 694,
        wordRuby: "養{よう}成{せい}",
        meaning: "Training・Development・Cultivation・Nurturing",
        connector: "する",
        info: "A formal noun and suru-verb referring to systematically training specialists, teachers, athletes, or personnel over time, as in 人材養成 (human resource development).",
        components: [
          { kanji: "養", meaning: "Nurture" },
          { kanji: "成", meaning: "Become" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "演": {
    meaning: "Performance・Act・Play・Perform",
    words: [
      {
        id: 695,
        wordRuby: "演{えん}じる",
        meaning: "To play a role・To act・To perform・To stage",
        info: "A transitive verb meaning to portray a character in a play, film, or drama, or to put on a notable performance or blunder in real life (also written 演ずる).",
        components: [
          { kanji: "演", meaning: "Perform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 696,
        wordRuby: "演{えん}出{しゅつ}",
        meaning: "Direction・Production・Staging・Effect",
        connector: "する",
        info: "Refers to directing a play, film, or television show (演出家), as well as creating an intentional atmosphere or dramatic effect in events and spaces.",
        components: [
          { kanji: "演", meaning: "Perform" },
          { kanji: "出", meaning: "Out" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "抜": {
    meaning: "Pull out・Extract・Omit・Remove",
    words: [
      {
        id: 697,
        wordRuby: "抜{ぬ}ける",
        meaning: "To miss・To fall out・To come out・To be omitted・To pass through",
        info: "An intransitive verb with broad meanings including hair or teeth falling out, items being left out of a list, fatigue wearing off, or passing through a tunnel.",
        components: [
          { kanji: "抜", meaning: "Pull out" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 698,
        wordRuby: "抜{ばつ}群{ぐん}な",
        meaning: "Outstanding・Preeminent・Extraordinary・Exceptional",
        info: "A na-adjective (also used as a no-adjective 抜群の) meaning standing far above all others in ability, grades, popularity, or effectiveness.",
        components: [
          { kanji: "抜", meaning: "Pull out" },
          { kanji: "群", meaning: "Group" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "熱": {
    meaning: "Heat・Fever・Passion・Enthusiasm",
    words: [
      {
        id: 699,
        wordRuby: "熱{ねっ}する",
        meaning: "To heat・To grow hot・To become passionate",
        info: "A verb used both transitively to heat up a substance or object (鍋を熱する to heat a pan) and intransitively to become heated or deeply absorbed in a debate or topic.",
        components: [
          { kanji: "熱", meaning: "Heat" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 700,
        wordRuby: "熱{ねっ}中{ちゅう}",
        meaning: "Enthusiasm・Absorption・Being engrossed・Craze",
        connector: "する",
        info: "A noun and suru-verb meaning to become completely absorbed in a hobby, sport, study, or game to the point of losing track of time, as in ゲームに熱中する.",
        components: [
          { kanji: "熱", meaning: "Heat" },
          { kanji: "中", meaning: "Inside" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "試": {
    meaning: "Try・Test・Attempt・Experiment",
    words: [
      {
        id: 701,
        wordRuby: "試{こころ}みる",
        meaning: "To try・To attempt・To test・To endeavor",
        info: "A transitive verb meaning to make a deliberate attempt at something new or challenging, slightly more formal than 試す, as in 脱出を試みる (to attempt an escape).",
        components: [
          { kanji: "試", meaning: "Try" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 702,
        wordRuby: "試{し}行{こう}錯{さく}誤{ご}",
        meaning: "Trial and error",
        connector: "する",
        info: "A yojijukugo referring to the process of testing various methods, learning from mistakes, and adjusting repeatedly until finding what works.",
        components: [
          { kanji: "試行", meaning: "Trial" },
          { kanji: "錯誤", meaning: "Mistake" },
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "老": {
    meaning: "Old・Aged・Elderly",
    words: [
      {
        id: 703,
        wordRuby: "老{お}いる",
        meaning: "To grow old・To age",
        info: "An intransitive kami-ichidan verb meaning for a person or living creature to advance in age and lose youthful vigor, often seen in 老いて益々盛ん (growing ever more vigorous with age).",
        components: [
          { kanji: "老", meaning: "Old" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 704,
        wordRuby: "老{ろう}朽{きゅう}化{か}",
        meaning: "Deterioration・Aging・Dilapidation",
        connector: "する",
        info: "Refers to buildings, bridges, pipes, or machinery becoming worn down, unsafe, or obsolete over long years of use, as in インフラの老朽化 (aging infrastructure).",
        components: [
          { kanji: "老", meaning: "Old" },
          { kanji: "朽", meaning: "Decay" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "占": {
    meaning: "Occupy・Divination・Fortune-telling・Hold",
    words: [
      {
        id: 705,
        wordRuby: "占{し}める",
        meaning: "To occupy・To account for・To hold・To take up",
        info: "A transitive verb meaning to take up physical space, hold a seat or position, or make up a specific percentage or share of a total (全体の半分を占める).",
        components: [
          { kanji: "占", meaning: "Occupy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 706,
        wordRuby: "占{せん}領{りょう}",
        meaning: "Occupation・Capture・Possession・Taking over",
        connector: "する",
        info: "Refers to military forces seizing and controlling foreign territory (占領軍 occupation forces), or colloquially taking over an entire room, sofa, or table for oneself.",
        components: [
          { kanji: "占", meaning: "Occupy" },
          { kanji: "領", meaning: "Territory" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "危": {
    meaning: "Danger・Risk・Peril・Threat",
    words: [
      {
        id: 707,
        wordRuby: "危{あや}ぶむ",
        meaning: "To fear・To have misgivings about・To doubt・To be apprehensive about",
        info: "A transitive verb meaning to feel anxious or doubtful about the safety, feasibility, or future success of something, as in 将来を危ぶむ (to fear for the future).",
        components: [
          { kanji: "危", meaning: "Danger" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 708,
        wordRuby: "危{き}険{けん}性{せい}",
        meaning: "Risk・Danger・Hazard・Peril",
        info: "Refers to the degree or likelihood of danger or harm occurring in a given situation, substance, or action, as in 危険性が高い (to carry a high risk).",
        components: [
          { kanji: "危険", meaning: "Danger" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "再": {
    meaning: "Again・Re-・Twice・Second time",
    words: [
      {
        id: 709,
        wordRuby: "再{ふたた}び",
        meaning: "Again・Once more・A second time",
        info: "A formal, written adverb meaning once again or a second time, slightly more literary than もう一度 or また.",
        components: [
          { kanji: "再", meaning: "Again" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 710,
        wordRuby: "再{さい}現{げん}",
        meaning: "Recreation・Reproduction・Reenactment・Replay",
        connector: "する",
        info: "A noun and suru-verb referring to recreating a past event, scene, flavor, or experimental result accurately, as in 現場を再現する (to reenact the scene).",
        components: [
          { kanji: "再", meaning: "Again" },
          { kanji: "現", meaning: "Appear" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "主": {
    meaning: "Main・Primary・Principal",
    words: [
      {
        id: 711,
        wordRuby: "主{しゅ}たる",
        meaning: "Main・Principal・Chief・Primary",
        info: "A formal pre-noun adjectival (連体詞) used in written or official contexts to modify nouns, as in 主たる目的 (main objective) or 主たる原因 (primary cause).",
        components: [
          { kanji: "主", meaning: "Main" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 712,
        wordRuby: "主{しゅ}催{さい}",
        meaning: "Hosting・Sponsorship・Organization",
        connector: "する",
        info: "Refers to organizing, hosting, and taking primary responsibility for an event, tournament, or exhibition, as in 主催者 (organizer / host) (note: 王催 in the prompt is an OCR typo for 主催).",
        components: [
          { kanji: "主", meaning: "Main" },
          { kanji: "催", meaning: "Hold an event" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "雑": {
    meaning: "Messy・Miscellaneous・Mixed・Various",
    words: [
      {
        id: 713,
        wordRuby: "雑{ざつ}な",
        meaning: "Rough・Sloppy・Careless・Crude",
        info: "A na-adjective describing work, handling, or speech done hastily without care, precision, or delicacy, as in 作りが雑だ (poorly made).",
        components: [
          { kanji: "雑", meaning: "Messy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 714,
        wordRuby: "雑{ざつ}談{だん}",
        meaning: "Small talk・Chat・Casual conversation",
        connector: "する",
        info: "A noun and suru-verb referring to relaxed, light conversation about everyday topics without a serious agenda, common during breaks or before meetings.",
        components: [
          { kanji: "雑", meaning: "Messy" },
          { kanji: "談", meaning: "Talk" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "好": {
    meaning: "Like・Fond of・Preference・Good",
    words: [
      {
        id: 715,
        wordRuby: "好{この}ましい",
        meaning: "Preferable・Desirable・Favorable・Pleasant",
        info: "An i-adjective describing a situation, behavior, or outcome that is welcome, appropriate, and pleasant to see, often used in formal or evaluative contexts.",
        components: [
          { kanji: "好", meaning: "Like" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 716,
        wordRuby: "好{こう}評{ひょう}",
        meaning: "Well received・Favorable reception・Good reputation・Popularity",
        connector: "な",
        info: "A noun and na-adjective describing a product, event, or work that receives widespread praise and positive reviews, commonly seen in 好評発売中 (now on sale to great acclaim).",
        components: [
          { kanji: "好", meaning: "Like" },
          { kanji: "評", meaning: "Evaluate" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "巧": {
    meaning: "Skillful・Clever・Adroit・Ingenious",
    words: [
      {
        id: 717,
        wordRuby: "巧{たく}みな",
        meaning: "Skillful・Deft・Clever・Adroit",
        info: "A na-adjective praising high technical skill, artistry, or clever handling of tools, words, or tactics, as in 巧みな話術 (skillful rhetoric).",
        components: [
          { kanji: "巧", meaning: "Skillful" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 718,
        wordRuby: "巧{こう}妙{みょう}な",
        meaning: "Clever・Ingenious・Cunning・Artful",
        info: "A na-adjective describing a design, plan, or trick crafted with remarkable intricacy or subtlety, often carrying a nuance of craftiness, as in 巧妙な手口 (clever modus operandi).",
        components: [
          { kanji: "巧", meaning: "Skillful" },
          { kanji: "妙", meaning: "Strange" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "安": {
    meaning: "Peaceful・Cheap・Safe・Secure",
    words: [
      {
        id: 719,
        wordRuby: "安{やす}らかな",
        meaning: "Peaceful・Tranquil・Calm・Serene",
        info: "A na-adjective describing a state of deep calm and freedom from pain, worry, or disturbance, frequently used for peaceful sleep or passing away peacefully (安らかな眠り).",
        components: [
          { kanji: "安", meaning: "Peaceful" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 720,
        wordRuby: "安{あん}全{ぜん}性{せい}",
        meaning: "Safety・Security・Reliability",
        info: "Refers to the degree or quality of being safe from harm, accidents, or defects in products, vehicles, systems, or foods, as in 安全性を確保する (to ensure safety).",
        components: [
          { kanji: "安全", meaning: "Safety" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "住": {
    meaning: "Reside・Live・Dwell・Inhabit",
    words: [
      {
        id: 721,
        wordRuby: "住{す}まい",
        meaning: "Place to live・Residence・Dwelling・Home・Living",
        info: "A slightly refined everyday noun referring to the house or place where a person lives, frequently used in real estate, interior design, and polite inquiries about where someone lives.",
        components: [
          { kanji: "住", meaning: "Reside" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 722,
        wordRuby: "住{じゅう}宅{たく}",
        meaning: "Housing・Residence・House・Dwelling",
        info: "A formal, administrative, and architectural term referring to residential buildings and housing facilities, as in 住宅街 (residential area) or 集合住宅 (apartment complex).",
        components: [
          { kanji: "住", meaning: "Reside" },
          { kanji: "宅", meaning: "Home" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "克": {
    meaning: "Overcome・Conquer・Subdue・Win",
    words: [
      {
        id: 723,
        wordRuby: "克{こく}服{ふく}",
        meaning: "Overcoming・Conquering・Subjugation・Surmounting",
        connector: "する",
        info: "A noun and suru-verb meaning to endure and defeat a major hardship, illness, weakness, or obstacle through sustained effort, as in 弱点を克服する (to overcome a weakness).",
        components: [
          { kanji: "克", meaning: "Overcome" },
          { kanji: "服", meaning: "Clothing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 724,
        wordRuby: "克{こく}明{めい}な",
        meaning: "Detailed・Meticulous・Vivid・Scrupulous",
        info: "A na-adjective describing records, memories, accounts, or depictions that capture every fine detail accurately without omission, as in 克明に記録する (to record in meticulous detail).",
        components: [
          { kanji: "克", meaning: "Overcome" },
          { kanji: "明", meaning: "Clear" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "振": {
    meaning: "Wave・Shake・Swing・Vibrate",
    words: [
      {
        id: 725,
        wordRuby: "振{しん}興{こう}",
        meaning: "Promotion・Encouragement・Development・Revitalization",
        connector: "する",
        info: "A formal noun and suru-verb referring to actively supporting and stimulating growth in an industry, region, culture, or sport, as in 地域振興 (regional revitalization).",
        components: [
          { kanji: "振", meaning: "Wave" },
          { kanji: "興", meaning: "Interest" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 726,
        wordRuby: "振{ふ}る舞{ま}う",
        meaning: "To behave・To conduct oneself・To treat・To serve",
        info: "A godan verb meaning to act or conduct oneself in a particular way (堂々と振る舞う to act confidently), as well as to generously serve food or drinks to guests.",
        components: [
          { kanji: "振る", meaning: "Wave" },
          { kanji: "舞う", meaning: "Dance" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "勝": {
    meaning: "Win・Victory・Defeat・Overcome",
    words: [
      {
        id: 727,
        wordRuby: "勝{しょう}利{り}",
        meaning: "Victory・Triumph・Win・Conquest",
        connector: "する",
        info: "A formal noun and suru-verb referring to winning a match, battle, election, or legal case, contrasted with 敗北 (defeat), as in 勝利を収める (to achieve victory).",
        components: [
          { kanji: "勝", meaning: "Win" },
          { kanji: "利", meaning: "Advantage" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 728,
        wordRuby: "勝{か}ち抜{ぬ}く",
        meaning: "To win through・To advance by winning・To survive competition",
        info: "A compound godan verb meaning to defeat consecutive opponents in a tournament or fierce competition and advance to the next stage or final.",
        components: [
          { kanji: "勝", meaning: "Win" },
          { kanji: "抜", meaning: "Pull out" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "創": {
    meaning: "Create・Establish・Found・Inaugurate",
    words: [
      {
        id: 729,
        wordRuby: "創{そう}立{りつ}",
        meaning: "Establishment・Founding・Creation",
        connector: "する",
        info: "A formal noun and suru-verb referring to founding a school, company, organization, or institution for the first time, as in 創立記念日 (anniversary of founding).",
        components: [
          { kanji: "創", meaning: "Create" },
          { kanji: "立", meaning: "Stand" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 730,
        wordRuby: "創{そう}造{ぞう}的{てき}な",
        meaning: "Creative・Inventive・Original・Imaginative",
        info: "A na-adjective describing work, thinking, or people capable of generating original ideas, art, or solutions rather than merely imitating existing ones.",
        components: [
          { kanji: "創造", meaning: "Creation" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      }
    ],
  },
  "無": {
    meaning: "No・Nothing・None・Without・Negate",
    words: [
      {
        id: 731,
        wordRuby: "無{む}知{ち}",
        meaning: "Ignorance・Lack of knowledge・Illiteracy",
        info: "A noun and na-adjective referring to lacking basic knowledge, awareness, or education about a subject, as in 無知を恥じる (to be ashamed of one's ignorance).",
        components: [
          { kanji: "無", meaning: "No" },
          { kanji: "知", meaning: "Know" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 732,
        wordRuby: "無{む}理{り}やり",
        meaning: "Forcibly・Against one's will・By force・Compulsorily",
        connector: "に",
        info: "An adverb meaning to force someone or something into action despite resistance, unreasonable conditions, or lack of consent (also written 無理矢理).",
        components: [
          { kanji: "無理", meaning: "Push oneself" },
          { kanji: "やる", meaning: "Do" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "規": {
    meaning: "Standard・Rule・Standard・Regulation・Norm",
    words: [
      {
        id: 733,
        wordRuby: "規{き}範{はん}",
        meaning: "Norm・Standard・Model・Criterion",
        info: "Refers to established rules, moral standards, or exemplary models that guide human behavior and judgment in society, as in 社会規範 (social norms).",
        components: [
          { kanji: "規", meaning: "Standard" },
          { kanji: "範", meaning: "Model" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 734,
        wordRuby: "規{き}格{かく}外{がい}",
        meaning: "Non-standard・Off-spec・Extraordinary・Outsized",
        info: "Refers to goods or produce that fall outside official size, weight, or quality standards (規格外野菜 irregular vegetables), and colloquially to people with extraordinary ability.",
        components: [
          { kanji: "規", meaning: "Standard" },
          { kanji: "格", meaning: "Form" },
          { kanji: "外", meaning: "Outside" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "中": {
    meaning: "Inside・Middle・Center・During",
    words: [
      {
        id: 735,
        wordRuby: "中{ちゅう}傷{しょう}",
        meaning: "Slander・Defamation・Calumny・Smear",
        connector: "する",
        info: "A noun and suru-verb referring to making groundless, malicious remarks to damage someone's reputation, frequently paired with 誹謗 in 誹謗中傷 (online slander and abuse).",
        components: [
          { kanji: "中", meaning: "Inside" },
          { kanji: "傷", meaning: "Wound" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 736,
        wordRuby: "中{ちゅう}心{しん}的{てき}な",
        meaning: "Central・Core・Key・Pivotal",
        info: "A na-adjective describing the person, role, or element playing the most important, leading part in a group, project, or event, as in 中心的な役割 (central role).",
        components: [
          { kanji: "中心", meaning: "Center" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "個": {
    meaning: "Individual・Counter for small objects・Piece",
    words: [
      {
        id: 737,
        wordRuby: "個{こ}々{こ}",
        meaning: "Individual・Each・One by one・Separate",
        info: "A noun and no-adjective (個々の) referring to each separate person, item, or case considered individually rather than as a collective whole, as in 個々の事情 (individual circumstances).",
        components: [
          { kanji: "個", meaning: "Individual" },
          { kanji: "々", meaning: "Iteration mark" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 738,
        wordRuby: "個{こ}別{べつ}性{せい}",
        meaning: "Individuality・Particularity・Specificity",
        info: "Refers to the unique characteristics or specific conditions that distinguish one individual, case, or patient from others, contrasted with 一般性 (generality).",
        components: [
          { kanji: "個別", meaning: "Individual" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "妥": {
    meaning: "Calm・Appropriate・Reasonable・Proper・Acceptable",
    words: [
      {
        id: 739,
        wordRuby: "妥{だ}協{きょう}",
        meaning: "Compromise・Concession・Settlement",
        connector: "する",
        info: "A noun and suru-verb meaning to reach an agreement by both sides lowering their demands, or settling for less than one's ideal standard, as in 妥協を許さない (uncompromising).",
        components: [
          { kanji: "妥", meaning: "Calm" },
          { kanji: "協", meaning: "Cooperation" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 740,
        wordRuby: "妥{だ}当{とう}な",
        meaning: "Reasonable・Valid・Appropriate・Sound",
        info: "A na-adjective describing a judgment, price, conclusion, or measure that fits the facts and standards fairly and logically, as in 妥当な判断 (sound judgment).",
        components: [
          { kanji: "妥", meaning: "Calm" },
          { kanji: "当", meaning: "Hit" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "徹": {
    meaning: "Thorough・Penetrate・Carry out・Devote oneself",
    words: [
      {
        id: 741,
        wordRuby: "徹{てっ}底{てい}",
        meaning: "Thoroughly・Completeness・Enforcement",
        connector: "する",
        info: "A noun and suru-verb referring to carrying out a rule, policy, or cleanup completely down to the finest detail without exception, as in 安全管理を徹底する (to enforce thorough safety management).",
        components: [
          { kanji: "徹", meaning: "Thorough" },
          { kanji: "底", meaning: "Bottom" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 742,
        wordRuby: "徹{てっ}底{てい}的{てき}な",
        meaning: "Thorough・Exhaustive・Complete・Sweeping",
        info: "A na-adjective describing an investigation, reform, or preparation conducted completely and leaving no stone unturned, as in 徹底的な調査 (exhaustive investigation).",
        components: [
          { kanji: "徹底", meaning: "Thorough" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "忠": {
    meaning: "Sincerity・Loyal・Devoted・Faithful",
    words: [
      {
        id: 743,
        wordRuby: "忠{ちゅう}告{こく}",
        meaning: "Advice・Warning・Counsel・Admonition",
        connector: "する",
        info: "A noun and suru-verb referring to sincerely advising or warning someone against a mistake or danger out of genuine concern, as in 忠告に耳を傾ける (to listen to good advice).",
        components: [
          { kanji: "忠", meaning: "Sincerity" },
          { kanji: "告", meaning: "Notify" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 744,
        wordRuby: "忠{ちゅう}実{じつ}な",
        meaning: "Faithful・Loyal・Devoted・True",
        info: "A na-adjective describing a person who serves with steadfast loyalty (忠実な部下), or a reproduction or translation that adheres closely to the original (原作に忠実な).",
        components: [
          { kanji: "忠", meaning: "Sincerity" },
          { kanji: "実", meaning: "Actual" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "情": {
    meaning: "Emotion・Compassion・Feeling・Circumstance",
    words: [
      {
        id: 745,
        wordRuby: "情{じょう}熱{ねつ}",
        meaning: "Passion・Enthusiasm・Zeal・Ardor",
        info: "Refers to intense emotional energy, devotion, and drive poured into work, art, sports, or love, as in 情熱を注ぐ (to pour one's passion into something).",
        components: [
          { kanji: "情", meaning: "Emotion" },
          { kanji: "熱", meaning: "Heat" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 746,
        wordRuby: "情{なさ}けない",
        meaning: "Pathetic・Pitiful・Shameful・Deplorable",
        info: "An i-adjective expressing disappointment or pity toward oneself or others for acting cowardly, weakly, or incompetently, as in 情けない結果 (a pathetic result).",
        components: [
          { kanji: "情け", meaning: "Compassion" },
          { kanji: "ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "活": {
    meaning: "Lively・Active・Living・Work",
    words: [
      {
        id: 747,
        wordRuby: "活{かつ}字{じ}",
        meaning: "Printed text・Movable type・Print",
        info: "Refers to printed letters in books, newspapers, and magazines as opposed to digital screens or video, commonly seen in 活字離れ (decline in reading printed books).",
        components: [
          { kanji: "活", meaning: "Lively" },
          { kanji: "字", meaning: "Character" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 748,
        wordRuby: "活{かっ}性{せい}化{か}",
        meaning: "Revitalization・Activation・Stimulation・Invigoration",
        connector: "する",
        info: "A noun and suru-verb referring to energizing an economy, local community, organization, or biological function, as in 地域の活性化 (regional revitalization).",
        components: [
          { kanji: "活", meaning: "Lively" },
          { kanji: "性", meaning: "Nature" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "異": {
    meaning: "Different・Unusual・Strange・Abnormal",
    words: [
      {
        id: 749,
        wordRuby: "異{い}動{どう}",
        meaning: "Personnel transfer・Reassignment・Change of post",
        connector: "する",
        info: "A formal noun and suru-verb referring to changes in an employee's department, branch, or position within an organization, commonly occurring in spring in Japan (人事異動).",
        components: [
          { kanji: "異", meaning: "Different" },
          { kanji: "動", meaning: "Move" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 750,
        wordRuby: "異{い}文{ぶん}化{か}",
        meaning: "Different culture・Foreign culture・Cross-cultural",
        info: "Refers to cultures distinct from one's own, frequently used in compounds such as 異文化交流 (cross-cultural exchange) and 異文化理解 (intercultural understanding).",
        components: [
          { kanji: "異", meaning: "Different" },
          { kanji: "文化", meaning: "Culture" },
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "私": {
    meaning: "I・Me・Myself・Private",
    words: [
      {
        id: 751,
        wordRuby: "私{わたくし}共{ども}",
        meaning: "We・Us (humble)",
        info: "A very polite, humble first-person plural pronoun used in business correspondence, customer service, and formal speeches when representing one's company or group.",
        components: [
          { kanji: "私", meaning: "I" },
          { kanji: "共", meaning: "Together" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 752,
        wordRuby: "私{し}的{てき}な",
        meaning: "Personal・Private・Unofficial",
        info: "A na-adjective describing matters, spaces, time, or opinions belonging to an individual rather than the public or an organization, contrasted with 公的な (public).",
        components: [
          { kanji: "私", meaning: "I" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "遺": {
    meaning: "Leave behind・Inheritance・Legacy",
    words: [
      {
        id: 753,
        wordRuby: "遺{い}跡{せき}",
        meaning: "Ruins・Archaeological site・Remains・Relics",
        info: "Refers to historical remains of ancient buildings, settlements, or monuments preserved underground or above ground, as in 世界遺産に登録された遺跡 (ruins registered as a World Heritage site).",
        components: [
          { kanji: "遺", meaning: "Leave behind" },
          { kanji: "跡", meaning: "Trace" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 754,
        wordRuby: "遺{い}憾{かん}な",
        meaning: "Regrettable・Deplorable・Unfortunate・Disappointing",
        info: "A formal na-adjective frequently used by politicians, officials, and organizations in public statements to express strong regret or disapproval, as in 誠に遺憾である (truly regrettable).",
        components: [
          { kanji: "遺", meaning: "Leave behind" },
          { kanji: "憾", meaning: "Remorse" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "専": {
    meaning: "Exclusive・Specialized・Concentrated・Dedicated",
    words: [
      {
        id: 755,
        wordRuby: "専{せん}念{ねん}",
        meaning: "Devotion・Focus on・Concentration・Dedication・Application",
        connector: "する",
        info: "A noun and suru-verb meaning to devote one's full time, energy, and attention exclusively to a single task, study, or recovery, as in 治療に専念する (to devote oneself to medical treatment).",
        components: [
          { kanji: "専", meaning: "Exclusive" },
          { kanji: "念", meaning: "Thought" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 756,
        wordRuby: "専{せん}門{もん}性{せい}",
        meaning: "Expertise・Specialization・Professionalism",
        info: "Refers to a high level of specialized knowledge or technical skill required in a particular academic field or profession, as in 専門性が高い仕事 (highly specialized work).",
        components: [
          { kanji: "専門", meaning: "Specialty" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "自": {
    meaning: "Self・Oneself・Automatic・Naturally",
    words: [
      {
        id: 757,
        wordRuby: "自{じ}己{こ}",
        meaning: "Self・Oneself・Ego",
        info: "A formal noun referring to one's own person or identity, frequently forming compounds such as 自己紹介 (self-introduction), 自己責任 (self-responsibility), and 自己管理 (self-management).",
        components: [
          { kanji: "自", meaning: "Self" },
          { kanji: "己", meaning: "Self" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 758,
        wordRuby: "自{じ}主{しゅ}的{てき}な",
        meaning: "Self-directed・Voluntary・Independent・Proactive・Autonomous",
        info: "A na-adjective describing actions taken on one's own initiative without being told or forced by others, as in 自主的に勉強する (to study proactively on one's own).",
        components: [
          { kanji: "自", meaning: "Self" },
          { kanji: "主", meaning: "Main" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "繊": {
    meaning: "Delicate・Elegant・Graceful",
    words: [
      {
        id: 759,
        wordRuby: "繊{せん}細{さい}な",
        meaning: "Sensitive・Delicate・Subtle・Fine",
        info: "A na-adjective describing intricate craftsmanship, subtle flavors or expressions, or a person with keen emotional sensitivity who notices fine nuances and is easily hurt.",
        components: [
          { kanji: "繊", meaning: "Delicate" },
          { kanji: "細", meaning: "Fine" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 760,
        wordRuby: "繊{せん}維{い}",
        meaning: "Fiber・Textile・Thread",
        info: "Refers to thin thread-like strands used to make cloth and paper (化学繊維 synthetic fiber), as well as dietary fiber found in vegetables and grains (食物繊維).",
        components: [
          { kanji: "繊", meaning: "Delicate" },
          { kanji: "維", meaning: "Tie together" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "万": {
    meaning: "10.000",
    words: [
      {
        id: 761,
        wordRuby: "万{まん}が一{いち}",
        meaning: "In case・By any chance・In the unlikely event・Emergency",
        info: "An adverb and noun referring to an extremely unlikely accident, disaster, or contingency, often paired with に備える (to prepare for emergencies) or conditional forms.",
        components: [
          { kanji: "万", meaning: "10.000" },
          { kanji: "一", meaning: "One" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 762,
        wordRuby: "万{ばん}全{ぜん}な",
        meaning: "Fully prepared・Flawless・Foolproof・Thorough・Perfect",
        info: "A na-adjective (also used as a no-adjective 万全の) describing preparations, security, or health conditions that are completely ready with no gaps or weaknesses, as in 万全の態勢 (full readiness).",
        components: [
          { kanji: "万", meaning: "10.000" },
          { kanji: "全", meaning: "Whole" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "色": {
    meaning: "Color・Appearance・Aspect・Sexual desire",
    words: [
      {
        id: 763,
        wordRuby: "色{いろ}合{あ}い",
        meaning: "Color balance・Hue・Color tone",
        info: "Refers to the subtle tone, shade, or overall color balance of clothing, paintings, interiors, or autumn leaves, as in 落ち着いた色合い (calm, subdued color tone).",
        components: [
          { kanji: "色", meaning: "Color" },
          { kanji: "合う", meaning: "Match" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 764,
        wordRuby: "色{しき}彩{さい}",
        meaning: "Coloring・Coloration・Hue",
        info: "A formal noun referring to colors in art, nature, design, or photography, and figuratively to the distinctive tone or flavor of a work or movement, as in 色彩豊かな (richly colorful).",
        components: [
          { kanji: "色", meaning: "Color" },
          { kanji: "彩", meaning: "Coloring" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "踏": {
    meaning: "Step on・Tread・Stomp・Press",
    words: [
      {
        id: 765,
        wordRuby: "踏{ふ}み込{こ}む",
        meaning: "To step into・To venture into・To delve into・To raid",
        info: "A compound godan verb meaning to step onto a surface or into someone's territory, delve deeply into a sensitive topic, or conduct a police raid.",
        components: [
          { kanji: "踏む", meaning: "Step on" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 766,
        wordRuby: "踏{ふ}み切{き}る",
        meaning: "To take the plunge・To make a bold decision・To step off",
        info: "A compound godan verb meaning to finally decide to take a major or risky action after hesitation, such as 実行に踏み切る (to go ahead with implementation), or to push off the takeoff board in jumping.",
        components: [
          { kanji: "踏む", meaning: "Step on" },
          { kanji: "切る", meaning: "Cut" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "呼": {
    meaning: "Call・Shout・Invite",
    words: [
      {
        id: 767,
        wordRuby: "呼{よ}び起{お}こす",
        meaning: "To evoke・To awaken・To arouse・To stir up",
        info: "A transitive compound verb meaning to wake someone up, or figuratively to bring back memories, emotions, or public attention, as in 記憶を呼び起こす (to evoke memories).",
        components: [
          { kanji: "呼ぶ", meaning: "Call" },
          { kanji: "起こす", meaning: "Cause" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 768,
        wordRuby: "呼{よ}びかける",
        meaning: "To call out to・To appeal to・To urge・To address",
        info: "A transitive ichidan verb meaning to call out to get someone's attention, or to publicly appeal to people for cooperation, donations, or action, as in 協力を呼びかける (to call for cooperation).",
        components: [
          { kanji: "呼ぶ", meaning: "Call" },
          { kanji: "かける", meaning: "Hang" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "打": {
    meaning: "Hit・Beat・Strike・Knock",
    words: [
      {
        id: 769,
        wordRuby: "打{う}ち込{こ}む",
        meaning: "To devote oneself to・To drive in・To input・To hit into",
        info: "A compound godan verb meaning to throw oneself wholeheartedly into a sport or study (練習に打ち込む), hammer in a nail, or type text into a computer.",
        components: [
          { kanji: "打つ", meaning: "Hit" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 770,
        wordRuby: "打{う}ち上{あ}げる",
        meaning: "To launch・To shoot up・To wash ashore・To wrap up",
        info: "A transitive ichidan verb meaning to launch a rocket or fireworks (花火を打ち上げる), for waves to wash something onto the shore, or to hold a wrap-up party after a project.",
        components: [
          { kanji: "打つ", meaning: "Hit" },
          { kanji: "上げる", meaning: "Rise" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "値": {
    meaning: "Value・Price・Cost・Worth",
    words: [
      {
        id: 771,
        wordRuby: "値{あたい}する",
        meaning: "To be worthy of・To deserve・To merit",
        info: "A formal verb marked with に meaning to have enough value or quality to justify praise, trust, attention, or punishment, as in 賞賛に値する (worthy of praise).",
        components: [
          { kanji: "値", meaning: "Value" },
          { kanji: "する", meaning: "Do" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 772,
        wordRuby: "値{ね}打{う}ち",
        meaning: "Value・Worth・Merit・Dignity",
        info: "Refers to the intrinsic worth, usefulness, or quality of an object, experience, or effort, commonly seen in 値打ちがある (to be worthwhile / valuable).",
        components: [
          { kanji: "値", meaning: "Value" },
          { kanji: "打つ", meaning: "Hit" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "割": {
    meaning: "Divide・Split・Cut・Discount",
    words: [
      {
        id: 773,
        wordRuby: "割{わ}り振{ふ}る",
        meaning: "To assign・To allocate・To allot・To apportion",
        info: "A compound godan verb meaning to divide tasks, roles, budgets, or seats and distribute them among people or groups, as in 仕事を割り振る (to assign tasks).",
        components: [
          { kanji: "割る", meaning: "Divide" },
          { kanji: "振る", meaning: "Wave" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 774,
        wordRuby: "割{わ}り切{き}る",
        meaning: "To accept as it is・To divide cleanly・To compartmentalize",
        info: "In math, means a number divides with no remainder; in daily life, means accepting a situation unsentimentally or drawing a clear line between work and private life.",
        components: [
          { kanji: "割る", meaning: "Divide" },
          { kanji: "切る", meaning: "Cut" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "思": {
    meaning: "Think・Consider・Feel・Wish",
    words: [
      {
        id: 775,
        wordRuby: "思{おも}い知{し}る",
        meaning: "To realize keenly・To learn the hard way・To be brought home to one",
        info: "A compound godan verb meaning to deeply understand a harsh reality, weakness, or consequence through direct personal experience, as in 自分の無力さを思い知る.",
        components: [
          { kanji: "思う", meaning: "Think" },
          { kanji: "知る", meaning: "Know" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 776,
        wordRuby: "思{おも}いがけない",
        meaning: "Unexpected・Unforeseen・Surprising・Accidental",
        info: "An i-adjective describing an event, encounter, or outcome that happens completely contrary to what one anticipated, as in 思いがけない幸運 (unexpected good fortune).",
        components: [
          { kanji: "思う", meaning: "Think" },
          { kanji: "かける", meaning: "Hang" },
          { kanji: "ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "損": {
    meaning: "Damage・Loss・Disadvantage・Harm",
    words: [
      {
        id: 777,
        wordRuby: "損{そこ}なう",
        meaning: "To harm・To hurt・To damage・To impair",
        info: "A transitive godan verb meaning to injure health, spoil a mood, or damage trust and reputation, as in 健康を損なう (to harm one's health) or 機嫌を損なう (to put someone in a bad mood).",
        components: [
          { kanji: "損", meaning: "Damage" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 778,
        wordRuby: "損{そこ}ねる",
        meaning: "To harm・To fail to・To miss doing・To spoil",
        info: "Attachable to verb stems to mean missing an opportunity to do something (言い損ねる to miss a chance to say, 乗り損ねる to miss a train), and also used like 損なう to mean harming or spoiling.",
        components: [
          { kanji: "損", meaning: "Damage" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "埋": {
    meaning: "Bury・Fill in・Embed・Plug",
    words: [
      {
        id: 779,
        wordRuby: "埋{う}める",
        meaning: "To fill up・To bury・To cover・To make up for",
        info: "A transitive ichidan verb meaning to put something underground, fill in a hole or blank space (空欄を埋める), or compensate for a deficit or loss (赤字を埋める).",
        components: [
          { kanji: "埋", meaning: "Bury" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 780,
        wordRuby: "埋{う}もれる",
        meaning: "To be buried・To be covered・To remain hidden・To go unnoticed",
        info: "An intransitive ichidan verb meaning to be covered under snow, ash, or debris, or figuratively for talent or masterpieces to remain unrecognized in obscurity, as in 歴史に埋もれる.",
        components: [
          { kanji: "埋", meaning: "Bury" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "滅": {
    meaning: "Perish・Destroy・Extinguish・Exterminate",
    words: [
      {
        id: 781,
        wordRuby: "滅{ほろ}びる",
        meaning: "To perish・To fall・To be ruined・To go extinct",
        info: "An intransitive kami-ichidan verb meaning for a civilization, dynasty, nation, or species to decline completely and cease to exist, as in 帝国が滅びる (an empire falls).",
        components: [
          { kanji: "滅", meaning: "Perish" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 782,
        wordRuby: "滅{ほろ}ぼす",
        meaning: "To destroy・To overthrow・To ruin・To wipe out",
        info: "A transitive godan verb (the transitive counterpart to 滅びる) meaning to bring down a nation, enemy, or oneself, as in 国を滅ぼす (to destroy a country).",
        components: [
          { kanji: "滅", meaning: "Perish" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "励": {
    meaning: "Encourage・Inspire・Exhort・Stimulate",
    words: [
      {
        id: 783,
        wordRuby: "励{はげ}ます",
        meaning: "To encourage・To cheer up・To urge・To comfort",
        info: "A transitive godan verb meaning to give emotional support, confidence, or motivation to someone facing hardship or a challenge, as in 落ち込んだ友人を励ます.",
        components: [
          { kanji: "励", meaning: "Encourage" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 784,
        wordRuby: "励{はげ}む",
        meaning: "To work hard at・To strive・To apply oneself to",
        info: "An intransitive godan verb marked with に meaning to devote diligent, sustained effort to study, work, or training, as in 勉強に励む (to study diligently).",
        components: [
          { kanji: "励", meaning: "Encourage" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "及": {
    meaning: "Reach・Extend・Befall・Affect",
    words: [
      {
        id: 785,
        wordRuby: "及{およ}び",
        meaning: "And・As well as・Together with",
        info: "A formal conjunction used in legal, academic, and official writing to connect two nouns or noun phrases, functioning as a formal equivalent of と or そして.",
        components: [
          { kanji: "及", meaning: "Reach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 786,
        wordRuby: "及{およ}ぼす",
        meaning: "To affect・To cause・To exercise・To bring about",
        info: "A transitive godan verb meaning to have an effect, influence, or impact on something, almost always paired with 影響 or 被害, as in 悪影響を及ぼす (to exert a bad influence).",
        components: [
          { kanji: "及", meaning: "Reach" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "怠": {
    meaning: "Neglect・Laziness・Carelessness・Negligence",
    words: [
      {
        id: 787,
        wordRuby: "怠{なま}ける",
        meaning: "To slack off・To be lazy・To neglect・To skip",
        info: "An ichidan verb used both intransitively (to be idle or lazy) and transitively (to skip or slack off on work, study, or exercise, as in 練習を怠ける).",
        components: [
          { kanji: "怠", meaning: "Neglect" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 788,
        wordRuby: "怠{おこた}る",
        meaning: "To neglect・To fail to do・To be negligent in",
        info: "A formal transitive godan verb meaning to fail to carry out a duty, preparation, or precaution that ought to be done, as in 注意を怠る (to neglect caution) or 努力を怠らない (to spare no effort).",
        components: [
          { kanji: "怠", meaning: "Neglect" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "鈍": {
    meaning: "Dull・Slow・Blunt・Stupid",
    words: [
      {
        id: 789,
        wordRuby: "鈍{にぶ}る",
        meaning: "To become dull・To blunt・To weaken・To slow down",
        info: "An intransitive godan verb meaning for a blade to lose sharpness, senses or reflexes to dull, or economic growth and momentum to slow down, as in 動きが鈍る.",
        components: [
          { kanji: "鈍", meaning: "Dull" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 790,
        wordRuby: "鈍{にぶ}い",
        meaning: "Dull・Slow・Blunt・Obtuse",
        info: "An i-adjective describing a blunt blade, slow physical movement, heavy or dull pain (鈍い痛み), or someone slow to notice subtle social cues or feelings.",
        components: [
          { kanji: "鈍", meaning: "Dull" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "控": {
    meaning: "Hold back・Restraint・Refrain・Reserve",
    words: [
      {
        id: 791,
        wordRuby: "控{ひか}える",
        meaning: "Coming up・To be imminent・To lie ahead・To await",
        info: "An intransitive ichidan verb meaning for an important event, deadline, exam, or season to be right around the corner, typically used in the 控えている or 控えた form, as in 試験を控えている (having an exam coming up).",
        components: [
          { kanji: "控", meaning: "Hold back" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 792,
        wordRuby: "控{ひか}える",
        meaning: "To refrain from・To abstain from・To hold back・To moderate",
        info: "A transitive ichidan verb meaning to voluntarily limit or avoid food, drink, speech, or actions for health, manners, or caution, as in 甘いものを控える (to cut back on sweets).",
        components: [
          { kanji: "控", meaning: "Hold back" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "展": {
    meaning: "Expand・Develop・Exhibit・Display",
    words: [
      {
        id: 793,
        wordRuby: "展{てん}望{ぼう}",
        meaning: "Prospect・Outlook・View・Panorama",
        connector: "する",
        info: "Refers both to a wide physical view from a high place (展望台 observation deck) and to future projections or prospects for a project, industry, or society (将来の展望).",
        components: [
          { kanji: "展", meaning: "Expand" },
          { kanji: "望", meaning: "Hope" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 794,
        wordRuby: "進{しん}展{てん}",
        meaning: "Progress・Development・Advancement・Headway",
        connector: "する",
        info: "A formal noun and suru-verb referring to meaningful forward movement in negotiations, investigations, research, or relationships, as in 事態が進展する (the situation progresses).",
        components: [
          { kanji: "進", meaning: "Advance" },
          { kanji: "展", meaning: "Expand" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "複": {
    meaning: "Multiple・Double・Compound・Complex",
    words: [
      {
        id: 795,
        wordRuby: "複{ふく}製{せい}",
        meaning: "Duplication・Reproduction・Copy・Replica",
        connector: "する",
        info: "A formal noun and suru-verb referring to making an exact copy of a document, artwork, key, or data, as in 無断複製禁止 (unauthorized duplication prohibited).",
        components: [
          { kanji: "複", meaning: "Multiple" },
          { kanji: "製", meaning: "Manufacture" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 796,
        wordRuby: "重{ちょう}複{ふく}",
        meaning: "Duplication・Overlap・Redundancy・Repetition",
        connector: "する",
        info: "A noun and suru-verb meaning for two or more items, schedules, or applications to overlap unnecessarily; traditionally read ちょうふく, though じゅうふく is also widely used in speech.",
        components: [
          { kanji: "重", meaning: "Weight" },
          { kanji: "複", meaning: "Multiple" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "名": {
    meaning: "Outstanding・Famous・Name・Reputation",
    words: [
      {
        id: 797,
        wordRuby: "名{めい}産{さん}",
        meaning: "Local specialty・Famous local product",
        info: "Refers to a food, craft, or agricultural product that a particular region is famous for producing, as in 名産品 (local specialty product) (note: 名產 in the prompt uses the traditional character 產 for 産).",
        components: [
          { kanji: "名", meaning: "Outstanding" },
          { kanji: "産", meaning: "Produce" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 798,
        wordRuby: "匿{とく}名{めい}",
        meaning: "Anonymity・Anonymous・Pseudonym",
        info: "A noun and no-adjective referring to concealing one's real name when posting, reporting, donating, or publishing something, as in 匿名希望 (wishing to remain anonymous).",
        components: [
          { kanji: "匿", meaning: "Hide" },
          { kanji: "名", meaning: "Name" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "上": {
    meaning: "Above・Up・Superior・Top",
    words: [
      {
        id: 799,
        wordRuby: "上{じょう}限{げん}",
        meaning: "Upper limit・Maximum・Ceiling・Cap",
        info: "Refers to the highest permissible amount, price, age, or capacity in a system or rule, contrasted with 下限 (lower limit), as in 上限を設ける (to set an upper limit).",
        components: [
          { kanji: "上", meaning: "Above" },
          { kanji: "限", meaning: "Limit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 800,
        wordRuby: "陸{りく}上{じょう}",
        meaning: "On land・Shore・Track and field",
        info: "Refers both to being on dry land as opposed to sea or air (陸上交通 land transport) and as a common abbreviation for 陸上競技 (track and field athletics).",
        components: [
          { kanji: "陸", meaning: "Land" },
          { kanji: "上", meaning: "Above" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "加": {
    meaning: "Add・Increase・Join・Participate",
    words: [
      {
        id: 801,
        wordRuby: "加{か}工{こう}",
        meaning: "Processing・Manufacturing・Editing・Treatment",
        connector: "する",
        info: "A noun and suru-verb referring to shaping raw materials or food into finished goods (加工食品 processed food), as well as editing or retouching photos (写真加工).",
        components: [
          { kanji: "加", meaning: "Add" },
          { kanji: "工", meaning: "Craft" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 802,
        wordRuby: "付{ふ}加{か}",
        meaning: "Addition・Supplement・Attachment・Adding",
        connector: "する",
        info: "A formal noun and suru-verb referring to adding extra features, value, or information onto something existing, most commonly seen in 付加価値 (added value).",
        components: [
          { kanji: "付", meaning: "Attach" },
          { kanji: "加", meaning: "Add" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "代": {
    meaning: "Replace・Substitute・Generation・Era・Price",
    words: [
      {
        id: 803,
        wordRuby: "代{だい}行{こう}",
        meaning: "Acting on behalf of・Proxy・Agency・Substitute service",
        connector: "する",
        info: "A formal noun and suru-verb referring to performing a task, procedure, or driving on someone else's behalf, as in 運転代行 (designated driver service) or 手続きの代行 (agency handling of procedures).",
        components: [
          { kanji: "代", meaning: "Replace" },
          { kanji: "行", meaning: "Go" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 804,
        wordRuby: "古{こ}代{だい}",
        meaning: "Ancient times・Antiquity・Ancient era",
        info: "Refers to the distant historical past such as ancient civilizations in Greece, Egypt, or early Japan, commonly seen in 古代文明 (ancient civilization) and 古代史 (ancient history).",
        components: [
          { kanji: "古", meaning: "Old" },
          { kanji: "代", meaning: "Era" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "通": {
    meaning: "Through・Communicate・Traffic・Expert",
    words: [
      {
        id: 805,
        wordRuby: "通{つう}用{よう}",
        meaning: "Beingg accepted・Validity・Currency・Working",
        connector: "する",
        info: "A noun and suru-verb meaning to be accepted as valid currency or rules, or for an excuse, skill, or approach to work effectively in a given setting, as in 言い訳が通用しない (excuses do not work).",
        components: [
          { kanji: "通", meaning: "Through" },
          { kanji: "用", meaning: "Use" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 806,
        wordRuby: "流{りゅう}通{つう}",
        meaning: "Be distributed・Circulation・Distribution・Flow",
        connector: "する",
        info: "A noun and suru-verb referring to the movement of goods from producers to consumers (流通経路 distribution channel) as well as the circulation of money or information.",
        components: [
          { kanji: "流", meaning: "Flow" },
          { kanji: "通", meaning: "Through" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "習": {
    meaning: "Learn・Practice・Custom・Habit",
    words: [
      {
        id: 807,
        wordRuby: "習{しゅう}性{せい}",
        meaning: "Habit・Characteristic・Instinct・Trait",
        info: "Refers to ingrained behavioral tendencies, especially innate habits of animals or deeply rooted personal patterns in humans, as in 動物の習性 (animal instincts/habits).",
        components: [
          { kanji: "習", meaning: "Learn" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 808,
        wordRuby: "慣{かん}習{しゅう}",
        meaning: "Custom・Convention・Traditional practice",
        info: "Refers to practices, rules, or manners long established and followed within a society, region, or industry, often more formal than 習慣, as in 古い慣習 (old custom).",
        components: [
          { kanji: "慣", meaning: "Accustomed" },
          { kanji: "習", meaning: "Learn" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "外": {
    meaning: "Outside・Foreign・Exterior",
    words: [
      {
        id: 809,
        wordRuby: "外{がい}部{ぶ}",
        meaning: "External・Outside・Exterior",
        info: "Refers to the outer side or people and organizations outside a company, system, or building, contrasted with 内部 (interior/internal), as in 外部からの影響 (external influence).",
        components: [
          { kanji: "外", meaning: "Outside" },
          { kanji: "部", meaning: "Department" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 810,
        wordRuby: "野{や}外{がい}",
        meaning: "Outdoors・Open air・Field",
        info: "Refers to open-air spaces outside buildings, commonly used in compounds such as 野外ライブ (outdoor concert) and 野外活動 (outdoor activities).",
        components: [
          { kanji: "野", meaning: "Field" },
          { kanji: "外", meaning: "Outside" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "装": {
    meaning: "Dress・Equip・Pretend・Decorate",
    words: [
      {
        id: 811,
        wordRuby: "装{そう}飾{しょく}",
        meaning: "Decoration・Ornamentation・Adornment・Embellishment",
        connector: "する",
        info: "A noun and suru-verb referring to decorating rooms, buildings, clothing, or items to make them more attractive, as in 装飾品 (ornaments / accessories) or 店内を装飾する (to decorate the inside of a store).",
        components: [
          { kanji: "装", meaning: "Dress" },
          { kanji: "飾", meaning: "Decorate" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 812,
        wordRuby: "改{かい}装{そう}",
        meaning: "Remodeling・Renovation・Refurbishment・Redecoration",
        connector: "する",
        info: "A noun and suru-verb referring to renovating or remodeling the interior or exterior of a shop, restaurant, or building, commonly seen in 改装中 (under renovation) and 改装オープン (reopening after renovation).",
        components: [
          { kanji: "改", meaning: "Renew" },
          { kanji: "装", meaning: "Dress" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "星": {
    meaning: "Star",
    words: [
      {
        id: 813,
        wordRuby: "星{せい}座{ざ}",
        meaning: "Constellation・Star sign・Zodiac sign",
        info: "Refers to both astronomical groupings of stars in the night sky and astrological birth signs used in horoscopes, as in 星座占い (horoscope / astrology).",
        components: [
          { kanji: "星", meaning: "Star" },
          { kanji: "座", meaning: "Position" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 814,
        wordRuby: "衛{えい}星{せい}",
        meaning: "Satellite・Moon",
        info: "Refers both to natural satellites orbiting planets (like Earth's moon) and artificial satellites launched for communications, GPS, or weather monitoring (人工衛星), as in 衛星放送 (satellite broadcasting).",
        components: [
          { kanji: "衛", meaning: "Guard" },
          { kanji: "星", meaning: "Star" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "失": {
    meaning: "Lose・Miss・Error・Mistake",
    words: [
      {
        id: 815,
        wordRuby: "失{しっ}格{かく}",
        meaning: "Disqualification・Elimination・Unqualification",
        connector: "する",
        info: "A noun and suru-verb meaning to lose the qualification or right to compete or hold a position due to a rule violation or failure, as in 失格になる (to be disqualified) or 親失格 (unfit as a parent).",
        components: [
          { kanji: "失", meaning: "Lose" },
          { kanji: "格", meaning: "Status" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 816,
        wordRuby: "喪{そう}失{しつ}",
        meaning: "Loss・Forfeiture・Deprivation",
        connector: "する",
        info: "A formal noun and suru-verb referring to completely losing something vital such as memory, consciousness, confidence, or legal rights, as in 記憶喪失 (amnesia) or 意欲を喪失する (to lose motivation).",
        components: [
          { kanji: "喪", meaning: "Lose" },
          { kanji: "失", meaning: "Lose" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "持": {
    meaning: "Hold・Have・Possess・Maintain",
    words: [
      {
        id: 817,
        wordRuby: "持{じ}続{ぞく}",
        meaning: "Sustainment・Continuation・Persistence・Durability",
        connector: "する",
        info: "A noun and suru-verb referring to maintaining a state, effort, or effect continuously over a long period of time, commonly seen in 持続可能な (sustainable) and 持続力 (endurance).",
        components: [
          { kanji: "持", meaning: "Hold" },
          { kanji: "続", meaning: "Continue" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 818,
        wordRuby: "支{し}持{じ}",
        meaning: "Support・Backing・Endorsement・Approval",
        connector: "する",
        info: "A noun and suru-verb referring to approving of and backing a person, political party, policy, or opinion, as in 支持率 (approval rating) and 多くの支持を集める (to gather widespread support).",
        components: [
          { kanji: "支", meaning: "Support" },
          { kanji: "持", meaning: "Hold" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "互": {
    meaning: "Mutual・Reciprocal・Each other・Together",
    words: [
      {
        id: 819,
        wordRuby: "互{ご}角{かく}",
        meaning: "Evenly matched・Equal・Neck and neck・Evenly matched",
        info: "A noun and na-adjective describing two competitors, teams, or sides that are equal in strength, skill, or standing, as in 互角の勝負 (an evenly matched contest) or 互角に戦う (to fight on equal terms).",
        components: [
          { kanji: "互", meaning: "Mutual" },
          { kanji: "角", meaning: "Angle" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 820,
        wordRuby: "相{そう}互{ご}",
        meaning: "With each other・Mutual・Reciprocal",
        connector: "に",
        info: "A formal noun and prefix used to describe actions, benefits, or understanding shared back and forth between two parties, commonly seen in 相互理解 (mutual understanding) and 相互作用 (interaction).",
        components: [
          { kanji: "相", meaning: "Each other" },
          { kanji: "互", meaning: "Mutual" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "児": {
    meaning: "Child・Young・Offspring・Juvenile",
    words: [
      {
        id: 821,
        wordRuby: "児{じ}童{どう}",
        meaning: "Children・Juvenile・Elementary school pupil",
        info: "A formal, administrative, and educational term referring to children (legally under 18 under Japan's Child Welfare Act, and commonly elementary school students in school contexts), as in 児童文学 (children's literature) and 児童手当 (child allowance).",
        components: [
          { kanji: "児", meaning: "Child" },
          { kanji: "童", meaning: "Child" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 822,
        wordRuby: "育{いく}児{じ}",
        meaning: "Childcare・Raise children・Parenting",
        info: "A noun and suru-verb referring to raising and caring for infants and young children, commonly seen in 育児休暇 (childcare leave) and 育児に専念する (to devote oneself to raising children).",
        components: [
          { kanji: "育", meaning: "Raise" },
          { kanji: "児", meaning: "Child" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "小": {
    meaning: "Small・Little・Insignificant",
    words: [
      {
        id: 823,
        wordRuby: "小{こ}屋{や}",
        meaning: "Hut・Shed・Cabin・Shack",
        info: "Refers to a small, simple wooden or metal building used for storage, animals, or temporary shelter, such as 物置小屋 (storage shed), 犬小屋 (doghouse), and 山小屋 (mountain hut).",
        components: [
          { kanji: "小", meaning: "Small" },
          { kanji: "屋", meaning: "House" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 824,
        wordRuby: "縮{しゅく}小{しょう}",
        meaning: "Shrinking・Reduction・Downsizing・Curtailment",
        connector: "する",
        info: "A noun and suru-verb meaning to make something smaller in size, scale, budget, or scope, contrasted with 拡大 (expansion), as in 規模を縮小する (to scale down) or 画像を縮小する (to resize an image down).",
        components: [
          { kanji: "縮", meaning: "Shrink" },
          { kanji: "小", meaning: "Small" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "干": {
    meaning: "Interfere・Dry・Desiccate・Shield",
    words: [
      {
        id: 825,
        wordRuby: "干{かん}渉{しょう}",
        meaning: "Interference・Intervention・Meddling",
        connector: "する",
        info: "A noun and suru-verb referring to intruding uninvited into another person's private matters, another country's affairs, or a physical signal/wave, as in 内政干渉 (interference in internal affairs) or 過干渉 (over-interference).",
        components: [
          { kanji: "干", meaning: "Interfere" },
          { kanji: "渉", meaning: "Cross" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 826,
        wordRuby: "若{じゃっ}干{かん}",
        meaning: "Slightly・Somewhat・A little・Some",
        info: "A formal adverb and noun meaning a small amount or degree, slightly more polished than 少し or 多少, as in 若干の遅れ (a slight delay) or 若干名 (a few people).",
        components: [
          { kanji: "若", meaning: "Young" },
          { kanji: "干", meaning: "Interfere" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "店": {
    meaning: "Shop・Store・Inn・Stall",
    words: [
      {
        id: 827,
        wordRuby: "店{てん}舗{ぽ}",
        meaning: "Store・Shop・Retail outlet・Branch",
        info: "A formal and business term referring to a physical shop or retail location, commonly used in compounds such as 店舗販売 (in-store sales) and 実店舗 (brick-and-mortar store).",
        components: [
          { kanji: "店", meaning: "Shop" },
          { kanji: "舗", meaning: "Store" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 828,
        wordRuby: "出{しゅっ}店{てん}",
        meaning: "Opening a store・Setting up a branch・Exhibition stall",
        connector: "する",
        info: "A noun and suru-verb referring to opening a new shop, branch, or online marketplace storefront (also read でみせ when referring to a temporary festival stall or booth).",
        components: [
          { kanji: "出", meaning: "Out" },
          { kanji: "店", meaning: "Shop" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "役": {
    meaning: "Role・Duty・Service・Position",
    words: [
      {
        id: 829,
        wordRuby: "役{やく}員{いん}",
        meaning: "Executive・Board member・Officer・Official",
        info: "Refers to a person holding an executive or leadership position in a company, association, or committee, as in 役員会議 (board meeting) and 会社役員 (corporate executive).",
        components: [
          { kanji: "役", meaning: "Role" },
          { kanji: "員", meaning: "Member" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 830,
        wordRuby: "現{げん}役{えき}",
        meaning: "Active duty・Current・In office・On the first attempt",
        info: "Refers to someone still actively working, playing sports, or serving rather than retired (現役引退 retirement from active duty), and in education to a student passing university entrance exams straight out of high school (現役合格).",
        components: [
          { kanji: "現", meaning: "Appear" },
          { kanji: "役", meaning: "Role" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "教": {
    meaning: "Teach・Faith・Doctrine・Religion",
    words: [
      {
        id: 831,
        wordRuby: "教{きょう}員{いん}",
        meaning: "Teacher・Educator・Instructor・Faculty member・Teaching staff",
        info: "A formal and administrative term referring to school teachers and university instructors collectively, commonly seen in 教員免許 (teaching license) and 教員採用試験 (teacher recruitment exam).",
        components: [
          { kanji: "教", meaning: "Teach" },
          { kanji: "員", meaning: "Member" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 832,
        wordRuby: "宗{しゅう}教{きょう}",
        meaning: "Religion・Religious belief・Faith",
        info: "Refers to organized systems of faith and worship such as Buddhism, Christianity, or Islam, commonly seen in 宗教法人 (religious corporation) and 宗教上の理由 (religious reasons).",
        components: [
          { kanji: "宗", meaning: "Religion" },
          { kanji: "教", meaning: "Teach" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "棄": {
    meaning: "Abandon・Discard・Throw away",
    words: [
      {
        id: 833,
        wordRuby: "廃{はい}棄{き}",
        meaning: "Disposal・Discarding・Scrapping・Abrogation",
        connector: "する",
        info: "A noun and suru-verb meaning to throw away, destroy, or scrap unusable goods, waste, or data, as in 廃棄物 (waste material) and 食品廃棄 (food waste).",
        components: [
          { kanji: "廃", meaning: "Abolish" },
          { kanji: "棄", meaning: "Abandon" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 834,
        wordRuby: "放{ほう}棄{き}",
        meaning: "Abandonment・Renunciation・Giving up・Forfeiture",
        connector: "する",
        info: "A noun and suru-verb meaning to willingly give up or neglect a right, duty, responsibility, or match, as in 権利を放棄する (to waive a right) and 育児放棄 (child neglect).",
        components: [
          { kanji: "放", meaning: "Release" },
          { kanji: "棄", meaning: "Abandon" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "楽": {
    meaning: "Ease・Comfort・Music・Pleasure",
    words: [
      {
        id: 835,
        wordRuby: "楽{がく}譜{ふ}",
        meaning: "Sheet music・Musical score・Music notes",
        info: "Refers to written or printed notation representing musical notes and instructions for playing an instrument or singing, as in 楽譜を読む (to read sheet music).",
        components: [
          { kanji: "楽", meaning: "Ease" },
          { kanji: "譜", meaning: "Musical score" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 836,
        wordRuby: "娯{ご}楽{らく}",
        meaning: "Entertainment・Amusement・Recreation・Pastime",
        info: "Refers to activities, media, or facilities enjoyed for fun and relaxation in one's free time, commonly seen in 娯楽施設 (entertainment facility) and 大衆娯楽 (mass entertainment).",
        components: [
          { kanji: "娯", meaning: "Amuse" },
          { kanji: "楽", meaning: "Ease" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "照": {
    meaning: "Shine・Illuminate・Compare・Refer to",
    words: [
      {
        id: 837,
        wordRuby: "照{しょう}合{ごう}",
        meaning: "Cross-checking・Verification・Comparison・Matching",
        connector: "する",
        info: "A formal noun and suru-verb meaning to check two sets of data, records, or signatures against each other to confirm they match, as in 本人確認の照合 (identity verification check).",
        components: [
          { kanji: "照", meaning: "Shine" },
          { kanji: "合", meaning: "Match" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 838,
        wordRuby: "参{さん}照{しょう}",
        meaning: "Reference to・Consultation・Cross-reference",
        connector: "する",
        info: "A formal noun and suru-verb meaning to look up or refer to a document, chart, link, or source for additional information, commonly seen in 資料を参照する (to refer to the materials).",
        components: [
          { kanji: "参", meaning: "Refer to" },
          { kanji: "照", meaning: "Shine" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "産": {
    meaning: "Produce・Generate・Give birth",
    words: [
      {
        id: 839,
        wordRuby: "産{さん}卵{らん}",
        meaning: "Egg-laying・Spawning",
        connector: "する",
        info: "A noun and suru-verb referring to fish, turtles, amphibians, or insects laying eggs, commonly seen in 産卵期 (spawning season) and 産卵場所 (spawning ground).",
        components: [
          { kanji: "産", meaning: "Produce" },
          { kanji: "卵", meaning: "Egg" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 840,
        wordRuby: "特{とく}産{さん}",
        meaning: "Local specialty・Regional product・Special product",
        info: "Refers to agricultural produce, seafood, or crafts that are uniquely produced in a particular region, commonly seen in 特産品 (regional specialty product).",
        components: [
          { kanji: "特", meaning: "Special" },
          { kanji: "産", meaning: "Produce" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "給": {
    meaning: "Provide・Supply・Salary・Wage",
    words: [
      {
        id: 841,
        wordRuby: "給{きゅう}与{よ}",
        meaning: "Salary・Pay・Wages・Allowance",
        info: "A formal and administrative term referring to total compensation paid by an employer, including base salary and allowances, commonly seen in 給与明細 (pay slip).",
        components: [
          { kanji: "給", meaning: "Provide" },
          { kanji: "与", meaning: "Give" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 842,
        wordRuby: "供{きょう}給{きゅう}",
        meaning: "Supply・Provision・Furnishing",
        connector: "する",
        info: "A noun and suru-verb referring to providing goods, energy, water, or labor to meet demand, contrasted with 需要 (demand), as in 需要と供給 (supply and demand).",
        components: [
          { kanji: "供", meaning: "Offer" },
          { kanji: "給", meaning: "Provide" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "迫": {
    meaning: "Press・Force・Threaten・Urgent",
    words: [
      {
        id: 843,
        wordRuby: "迫{はく}力{りょく}",
        meaning: "Impact・Power・Force・Intensity",
        info: "Refers to the overwhelming intensity, energy, or compelling presence of a performance, movie scene, landscape, or speech, as in 迫力がある (powerful / impressive).",
        components: [
          { kanji: "迫", meaning: "Press" },
          { kanji: "力", meaning: "Power" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 844,
        wordRuby: "緊{きん}迫{ぱく}",
        meaning: "Tension・Strain・Urgency・Critical state",
        connector: "する",
        info: "A formal noun and suru-verb referring to a tense, urgent, or precarious situation where conflict or crisis feels imminent, as in 緊迫した状況 (a tense situation).",
        components: [
          { kanji: "緊", meaning: "Tense" },
          { kanji: "迫", meaning: "Press" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "抱": {
    meaning: "Hold・Embrace・Carry・Contain",
    words: [
      {
        id: 845,
        wordRuby: "抱{ほう}負{ふ}",
        meaning: "Aspiration・Ambition・Hope・Determination",
        info: "Refers to one's goals, resolutions, or hopes held for the future, commonly used at the start of a new year, job, or project, as in 新年の抱負 (New Year's resolution).",
        components: [
          { kanji: "抱", meaning: "Hold" },
          { kanji: "負", meaning: "Lose" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 846,
        wordRuby: "辛{しん}抱{ぼう}",
        meaning: "Endurance・Patience・Perseverance",
        connector: "する",
        info: "A noun and suru-verb meaning to quietly endure hardship, pain, or frustration without giving up, as in 辛抱強い (patient / persevering).",
        components: [
          { kanji: "辛", meaning: "Tough" },
          { kanji: "抱", meaning: "Hold" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "融": {
    meaning: "Dissolve・Melt・Blend・Harmonize・Finance",
    words: [
      {
        id: 847,
        wordRuby: "融{ゆう}資{し}",
        meaning: "Loan・Financing・Accommodating funds",
        connector: "する",
        info: "A noun and suru-verb referring to banks or financial institutions lending money to individuals or businesses, commonly seen in 住宅融資 (housing loan) and 融資を受ける (to receive a loan).",
        components: [
          { kanji: "融", meaning: "Dissolve" },
          { kanji: "資", meaning: "Asset" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 848,
        wordRuby: "金{きん}融{ゆう}",
        meaning: "Finance・Banking・Money circulation",
        info: "Refers to the overall system of lending, borrowing, banking, and circulating money within an economy, commonly seen in 金融機関 (financial institution) and 金融政策 (monetary policy).",
        components: [
          { kanji: "金", meaning: "Money" },
          { kanji: "融", meaning: "Dissolve" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "脚": {
    meaning: "Leg・Base・Stage",
    words: [
      {
        id: 849,
        wordRuby: "脚{あし}",
        meaning: "Leg・Support・Stand",
        info: "Refers specifically to the leg from thigh to ankle (contrasted with 足 for the foot), and is also used as a counter for chairs, tables, and other legged furniture.",
        components: [
          { kanji: "脚", meaning: "Leg" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 850,
        wordRuby: "失{しっ}脚{きゃく}",
        meaning: "Fall from power・Downfall・Losing position",
        connector: "する",
        info: "A formal noun and suru-verb referring to a politician, executive, or public figure losing their status and authority due to scandal, failure, or opposition.",
        components: [
          { kanji: "失", meaning: "Lose" },
          { kanji: "脚", meaning: "Leg" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "折": {
    meaning: "Fold・Break・Bend・Opportunity",
    words: [
      {
        id: 851,
        wordRuby: "折{おり}",
        meaning: "Occasion・Time・Opportunity・Chance",
        info: "A formal noun referring to a particular time, season, or opportunity, commonly seen in この折に (on this occasion), 折に触れて (from time to time), and 折を見て (when the chance arises).",
        components: [
          { kanji: "折", meaning: "Fold" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 852,
        wordRuby: "挫{ざ}折{せつ}",
        meaning: "Setback・Frustration・Discouragement・Breakdown",
        connector: "する",
        info: "A noun and suru-verb meaning to suffer a major failure or defeat that breaks one's spirit or forces one to abandon a goal or plan, as in 挫折を味わう (to experience a setback).",
        components: [
          { kanji: "挫", meaning: "Crush" },
          { kanji: "折", meaning: "Fold" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "繁": {
    meaning: "Complexity・Complicated",
    words: [
      {
        id: 853,
        wordRuby: "繁{はん}盛{じょう}",
        meaning: "Thrive・Prosperity・Flourishing",
        connector: "する",
        info: "A noun and suru-verb referring specifically to a shop, restaurant, or business attracting many customers and doing very well, as in 商売繁盛 (prosperous business).",
        components: [
          { kanji: "繁", meaning: "Complexity" },
          { kanji: "盛", meaning: "Prosperity" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 854,
        wordRuby: "頻{ひん}繁{ぱん}な",
        meaning: "Frequent・Incessant・Repeated",
        info: "A na-adjective describing events, visits, or errors that occur repeatedly at short intervals, commonly used as an adverb in 頻繁に (frequently).",
        components: [
          { kanji: "頻", meaning: "Repeatedly" },
          { kanji: "繁", meaning: "Complexity" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "著": {
    meaning: "Well-known・Notable・Famous",
    words: [
      {
        id: 855,
        wordRuby: "著{ちょ}書{しょ}",
        meaning: "One's book・Written work・Book・Publication",
        info: "A formal noun referring to a book written by a specific author, commonly used in biographies, news articles, and academic introductions, as in 彼の著書 (his book).",
        components: [
          { kanji: "著", meaning: "Renowned" },
          { kanji: "書", meaning: "Write" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 856,
        wordRuby: "顕{けん}著{ちょ}な",
        meaning: "Remarkable・Noticeable・Conspicuous・Pronounced",
        info: "A formal na-adjective describing a difference, trend, increase, or effect that is unmistakably clear and prominent, as in 顕著な違い (a striking difference).",
        components: [
          { kanji: "顕", meaning: "Evident" },
          { kanji: "著", meaning: "Renowned" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "固": {
    meaning: "Firm・Hard・Solid",
    words: [
      {
        id: 857,
        wordRuby: "固{こ}有{ゆう}",
        meaning: "Unique・Characteristic・Inherent・Peculiar",
        info: "A noun and na-adjective describing a trait, culture, or property that belongs exclusively to a particular person, place, species, or thing, as in 固有の文化 (unique culture).",
        components: [
          { kanji: "固", meaning: "Firm" },
          { kanji: "有", meaning: "Have" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 858,
        wordRuby: "強{きょう}固{こ}な",
        meaning: "Solid・Firm・Strong・Unshakable",
        info: "A formal na-adjective describing a solid physical structure, defense, or an unwavering will, belief, or alliance, as in 強固な意志 (unshakable will).",
        components: [
          { kanji: "強", meaning: "Strong" },
          { kanji: "固", meaning: "Firm" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "力": {
    meaning: "Power・Strength・Ability・Force",
    words: [
      {
        id: 859,
        wordRuby: "電{でん}力{りょく}",
        meaning: "Electric power・Electricity・Power",
        info: "Refers to electricity generated and supplied as a power source for homes, factories, and infrastructure, commonly seen in 電力会社 (electric power company) and 電力不足 (power shortage).",
        components: [
          { kanji: "電", meaning: "Electricity" },
          { kanji: "力", meaning: "Power" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 860,
        wordRuby: "精{せい}力{りょく}的{てき}な",
        meaning: "Energetic・Vigorous・Tireless・Active",
        info: "A na-adjective describing someone working, campaigning, or pursuing a goal with high energy and relentless enthusiasm, as in 精力的に活動する (to work energetically).",
        components: [
          { kanji: "精", meaning: "Energy" },
          { kanji: "力", meaning: "Power" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "組": {
    meaning: "Combine・Group・Team・Class・Set",
    words: [
      {
        id: 861,
        wordRuby: "組{くみ}合{あい}",
        meaning: "Association・Union・Guild・Cooperative",
        info: "Refers to an organization formed by workers, farmers, or businesses to protect shared interests, most commonly seen in 労働組合 (labor union) and 生活協同組合 (consumer cooperative).",
        components: [
          { kanji: "組", meaning: "Combine" },
          { kanji: "合", meaning: "Match" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 862,
        wordRuby: "枠{わく}組{ぐ}み",
        meaning: "Framework・Structure・Frame",
        info: "Refers both to a physical wooden or metal frame and figuratively to the foundational system, rules, or structure of a law, agreement, or organization, as in 法的な枠組み (legal framework).",
        components: [
          { kanji: "枠", meaning: "Frame" },
          { kanji: "組", meaning: "Combine" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "助": {
    meaning: "Help・Assist・Rescue・Save",
    words: [
      {
        id: 863,
        wordRuby: "助{じょ}長{ちょう}",
        meaning: "Fuel・Encouragement・Fostering・Promoting・Aggravating",
        connector: "する",
        info: "A formal noun and suru-verb meaning to encourage or accelerate a trend or behavior, very often used in a negative sense such as 対立を助長する (to fuel conflict) or 偏見を助長する (to foster prejudice).",
        components: [
          { kanji: "助", meaning: "Help" },
          { kanji: "長", meaning: "Long" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 864,
        wordRuby: "補{ほ}助{じょ}金{きん}",
        meaning: "Subsidy・Grant・Financial aid",
        info: "Refers to money provided by national or local governments to support businesses, research, renovations, or public welfare projects, as in 補助金を申請する (to apply for a subsidy).",
        components: [
          { kanji: "補助", meaning: "Assistance" },
          { kanji: "金", meaning: "Money" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "調": {
    meaning: "Harmony・Tone",
    words: [
      {
        id: 865,
        wordRuby: "調{ちょう}節{せつ}",
        meaning: "Adjustment・Regulation・Control・Moderation",
        connector: "する",
        info: "A noun and suru-verb referring to fine-tuning physical levels such as temperature, volume, humidity, or body functions, as in 温度を調節する (to adjust the temperature).",
        components: [
          { kanji: "調", meaning: "Harmony" },
          { kanji: "節", meaning: "Section" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 866,
        wordRuby: "協{きょう}調{ちょう}性{せい}",
        meaning: "Cooperativeness・Team spirit・Harmony",
        info: "Refers to the ability and willingness to work smoothly with others while valuing group harmony, a frequently sought trait in Japanese workplaces, as in 協調性がある (to be cooperative).",
        components: [
          { kanji: "協", meaning: "Cooperation" },
          { kanji: "調", meaning: "Harmony" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "部": {
    meaning: "Department・Section・Part",
    words: [
      {
        id: 867,
        wordRuby: "部{ぶ}署{しょ}",
        meaning: "Department・Division・Section・Post",
        info: "Refers to a specific department, division, or assigned unit within a company or organization, commonly seen in 営業部署 (sales department) and 部署異動 (departmental transfer).",
        components: [
          { kanji: "部", meaning: "Department" },
          { kanji: "署", meaning: "Office" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 868,
        wordRuby: "学{がく}部{ぶ}生{せい}",
        meaning: "Undergraduate student・Undergrad",
        info: "Refers to a university student enrolled in an undergraduate faculty pursuing a bachelor's degree, contrasted with 大学院生 (graduate student).",
        components: [
          { kanji: "学部", meaning: "Faculty" },
          { kanji: "生", meaning: "Live" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "望": {
    meaning: "Hope・Desire・Wish・Expectation",
    words: [
      {
        id: 869,
        wordRuby: "望{のぞ}ましい",
        meaning: "Desirable・Favorable・Preferable・Hoped for",
        info: "An i-adjective describing an outcome, condition, or behavior that is considered ideal or strongly recommended, as in 望ましい結果 (a desirable result).",
        components: [
          { kanji: "望", meaning: "Hope" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 870,
        wordRuby: "欲{よく}望{ぼう}",
        meaning: "Desire・Ambition・Appetite・Lust",
        info: "Refers to a strong inner craving or wish for wealth, power, pleasure, or success, commonly seen in 欲望を満たす (to satisfy one's desires).",
        components: [
          { kanji: "欲", meaning: "Desire" },
          { kanji: "望", meaning: "Ambition" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "導": {
    meaning: "Guidance・Lead・Conduct・Induce",
    words: [
      {
        id: 871,
        wordRuby: "導{みちび}く",
        meaning: "To guide・To lead・To conduct・To derive",
        info: "A transitive godan verb meaning to guide someone along a path, mentor others toward success, or logically reach a conclusion or mathematical result, as in 結論を導く (to reach a conclusion).",
        components: [
          { kanji: "導", meaning: "Guidance" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 872,
        wordRuby: "誘{ゆう}導{どう}",
        meaning: "Guidance・Leading・Induction・Steering",
        connector: "する",
        info: "A noun and suru-verb meaning to physically direct crowds or traffic to a destination (避難誘導 evacuation guidance), or to steer a conversation or decision in a particular direction.",
        components: [
          { kanji: "誘", meaning: "Invite" },
          { kanji: "導", meaning: "Guidance" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "育": {
    meaning: "Raise・Develop",
    words: [
      {
        id: 873,
        wordRuby: "育{はぐく}む",
        meaning: "To foster・To nurture・To cultivate・To raise",
        info: "A literary and formal transitive godan verb meaning to gently nurture growth over time, commonly used for abstract things like love, trust, or culture, as in 友情を育む (to foster friendship).",
        components: [
          { kanji: "育", meaning: "Raise" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 874,
        wordRuby: "生{せい}育{いく}",
        meaning: "Growth・Development・Breeding・Cultivation",
        connector: "する",
        info: "A noun and suru-verb referring primarily to the physical growth and development of plants, crops, or animals, as in 生育環境 (growing environment) and 生育不良 (poor growth).",
        components: [
          { kanji: "生", meaning: "Live" },
          { kanji: "育", meaning: "Raise" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "襲": {
    meaning: "Attack・Assault・Inherit・Succession",
    words: [
      {
        id: 875,
        wordRuby: "襲{おそ}う",
        meaning: "To attack・Overwhelm・To assault・To strike",
        info: "A transitive godan verb meaning to suddenly attack a person or animal, or for a natural disaster, illness, or strong emotion to strike unexpectedly, as in 台風が襲う (a typhoon strikes).",
        components: [
          { kanji: "襲", meaning: "Attack" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 876,
        wordRuby: "踏{とう}襲{しゅう}",
        meaning: "Following・Adhering to・Inheriting・Imitating",
        connector: "する",
        info: "A formal noun and suru-verb meaning to follow or carry on an established method, tradition, policy, or precedent without changing it, as in 前例を踏襲する (to follow precedent).",
        components: [
          { kanji: "踏", meaning: "Step on" },
          { kanji: "襲", meaning: "Attack" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "歩": {
    meaning: "Walk・Step・Pace",
    words: [
      {
        id: 877,
        wordRuby: "歩{あゆ}む",
        meaning: "To walk・To tread・To advance・To follow a path",
        info: "A literary godan verb meaning to walk forward, and very commonly used figuratively to describe progressing through life, a career, or history, as in 別の道を歩む (to walk a different path).",
        components: [
          { kanji: "歩", meaning: "Walk" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 878,
        wordRuby: "持{も}ち歩{ある}く",
        meaning: "To carry around・To take with oneself",
        info: "A compound godan verb meaning to keep an item such as a smartphone, umbrella, or charger on one's person wherever one goes, as in 常に持ち歩く (to always carry around).",
        components: [
          { kanji: "持つ", meaning: "Hold" },
          { kanji: "歩く", meaning: "Walk" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
    ],
  },
  "利": {
    meaning: "Advantage・Profit・Benefit・Interest",
    words: [
      {
        id: 879,
        wordRuby: "利{き}く",
        meaning: "To work・To be effective・To function well・To take effect",
        info: "An intransitive godan verb used when brakes, air conditioning, senses, or quick wit function properly, as in エアコンが利く (the air conditioning works) or 気が利く (to be considerate).",
        components: [
          { kanji: "利", meaning: "Advantage" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 880,
        wordRuby: "有{ゆう}利{り}な",
        meaning: "Advantageous・Favorable・Profitable・Beneficial",
        info: "A na-adjective describing a position, condition, or deal that gives someone an edge or benefit over others, contrasted with 不利な (disadvantageous), as in 有利な立場 (an advantageous position).",
        components: [
          { kanji: "有", meaning: "Have" },
          { kanji: "利", meaning: "Advantage" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "富": {
    meaning: "Wealth・Riches・Abundance",
    words: [
      {
        id: 881,
        wordRuby: "富{と}む",
        meaning: "To be rich in・To abound in・To be wealthy",
        info: "An intransitive godan verb marked with に meaning to possess an abundance of resources, talent, nutrients, or humor, as in 資源に富む (rich in natural resources).",
        components: [
          { kanji: "富", meaning: "Wealth" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 882,
        wordRuby: "貧{ひん}富{ぷ}",
        meaning: "Wealth and poverty・Rich and poor",
        info: "A formal noun pairing the opposites of poverty and wealth, most commonly seen in 貧富の差 (the gap between rich and poor).",
        components: [
          { kanji: "貧", meaning: "Poverty" },
          { kanji: "富", meaning: "Wealth" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "恵": {
    meaning: "Blessing・Favor・Grace・Benefit",
    words: [
      {
        id: 883,
        wordRuby: "恵{めぐ}む",
        meaning: "To bless・To favor・To give charity・To grant",
        info: "A transitive godan verb meaning to bestow kindness, money, or good fortune on someone, often used in the passive form 恵まれる (to be blessed with), as in 天候に恵まれる (to be blessed with good weather).",
        components: [
          { kanji: "恵", meaning: "Blessing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 884,
        wordRuby: "恩{おん}恵{けい}",
        meaning: "Benefit・Blessing・Favor・Grace",
        info: "A formal noun referring to advantages, blessings, or help received from technology, nature, policies, or others, as in 恩恵を受ける (to receive benefits).",
        components: [
          { kanji: "恩", meaning: "Favor" },
          { kanji: "恵", meaning: "Blessing" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "促": {
    meaning: "Urge・Encourage・Stimulate・Accelerate",
    words: [
      {
        id: 885,
        wordRuby: "促{うなが}す",
        meaning: "To urge・To encourage・To prompt・To stimulate",
        info: "A transitive godan verb meaning to encourage someone to take action, or to stimulate physical or economic activity, as in 成長を促す (to stimulate growth) and 注意を促す (to call attention to).",
        components: [
          { kanji: "促", meaning: "Urge" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 886,
        wordRuby: "催{さい}促{そく}",
        meaning: "Urging・Pressing・Demand・Reminder",
        connector: "する",
        info: "A noun and suru-verb meaning to press or remind someone repeatedly to finish a task, reply, or pay a bill, as in 支払いを催促する (to press for payment).",
        components: [
          { kanji: "催", meaning: "Hold an event" },
          { kanji: "促", meaning: "Urge" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "癒": {
    meaning: "Heal・Cure・Soothe・Comfort",
    words: [
      {
        id: 887,
        wordRuby: "癒{いや}す",
        meaning: "To heal・To cure・To soothe・To comfort",
        info: "A transitive godan verb meaning to relieve physical fatigue, emotional pain, or stress, as in 心を癒やす (to soothe the mind) and 疲れを癒やす (to relieve fatigue).",
        components: [
          { kanji: "癒", meaning: "Heal" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 888,
        wordRuby: "治{ち}癒{ゆ}",
        meaning: "Recovery・Healing・Cure",
        connector: "する",
        info: "A formal medical noun and suru-verb referring to an illness, wound, or injury completely healing and returning to normal, as in 自然治癒 (natural healing).",
        components: [
          { kanji: "治", meaning: "Calm" },
          { kanji: "癒", meaning: "Heal" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "託": {
    meaning: "Entrust・Consign・Request・Commission",
    words: [
      {
        id: 889,
        wordRuby: "託{たく}す",
        meaning: "To entrust・To confide in・To leave in care of",
        info: "A transitive godan verb meaning to place a task, dream, message, or person in someone else's care, as in 将来を託す (to entrust the future).",
        components: [
          { kanji: "託", meaning: "Entrust" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 890,
        wordRuby: "委{い}託{たく}",
        meaning: "Outsourcing・Entrustment・Consignment・Commission",
        connector: "する",
        info: "A formal noun and suru-verb meaning to officially delegate or outsource work, management, or operations to another person or company, as in 業務委託 (outsourcing of work).",
        components: [
          { kanji: "委", meaning: "Entrust" },
          { kanji: "託", meaning: "Entrust" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "悟": {
    meaning: "Realize・Understand・Awaken",
    words: [
      {
        id: 891,
        wordRuby: "悟{さと}る",
        meaning: "To realize・To perceive・To comprehend・To attain enlightenment",
        info: "A transitive godan verb meaning to come to a deep realization or intuition about the truth of a situation, someone's feelings, or spiritual enlightenment in Buddhism, as in 危険を悟る (to sense danger).",
        components: [
          { kanji: "悟", meaning: "Realize" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 892,
        wordRuby: "覚{かく}悟{ご}",
        meaning: "Be prepare for・Resolution・Readiness・Preparedness・Determination",
        info: "A noun and suru-verb meaning to mentally prepare oneself to accept difficulty, danger, or the worst possible outcome, as in 覚悟を決める (to steel oneself) or 覚悟する (to be prepared for).",
        components: [
          { kanji: "覚", meaning: "Awareness" },
          { kanji: "悟", meaning: "Realize" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "刻": {
    meaning: "Engrave・Carve・Cut・Time・Moment",
    words: [
      {
        id: 893,
        wordRuby: "刻{きざ}む",
        meaning: "To carve・To engrave・To chop finely",
        info: "A transitive godan verb used for finely chopping vegetables (野菜を刻む), carving letters or designs into stone or wood (名前を刻む), and figuratively for marking time or imprinting memories deeply into one's mind.",
        components: [
          { kanji: "刻", meaning: "Carve" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 894,
        wordRuby: "彫{ちょう}刻{こく}",
        meaning: "Sculpture・Carving・Engraving",
        connector: "する",
        info: "A noun and suru-verb referring to the art or act of carving shapes out of wood, stone, or metal, as well as the finished statue or artwork itself, as in 彫刻作品 (sculptural work).",
        components: [
          { kanji: "彫", meaning: "Carve" },
          { kanji: "刻", meaning: "Carve" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "栄": {
    meaning: "Prosperity・Flourish・Glory・Honor",
    words: [
      {
        id: 895,
        wordRuby: "栄{さか}える",
        meaning: "To prosper・To flourish・To thrive",
        info: "An intransitive ichidan verb describing a town, civilization, industry, or family becoming wealthy, lively, and successful over time, as in 貿易で栄えた港町 (a port town that flourished through trade).",
        components: [
          { kanji: "栄", meaning: "Prosperity" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 896,
        wordRuby: "繁{はん}栄{えい}",
        meaning: "Prosperity・Flourishing・Thriving",
        connector: "する",
        info: "A formal noun and suru-verb referring to widespread economic, social, or cultural prosperity of a nation, city, or business, as in 経済の繁栄 (economic prosperity).",
        components: [
          { kanji: "繁", meaning: "Complexity" },
          { kanji: "栄", meaning: "Prosperity" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "設": {
    meaning: "Establish・Set up・Install",
    words: [
      {
        id: 897,
        wordRuby: "設{もう}ける",
        meaning: "To establish・To set up・To create・To stipulate",
        info: "A transitive ichidan verb meaning to formally establish a rule, limit, opportunity, facility, or organization, as in 制限を設ける (to set a limit) or 相談窓口を設ける (to set up a consultation desk).",
        components: [
          { kanji: "設", meaning: "Establish" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 898,
        wordRuby: "開{かい}設{せつ}",
        meaning: "Establishment・Opening・Setting up",
        connector: "する",
        info: "A formal noun and suru-verb referring to opening or launching a bank account, website, facility, course, or branch office, as in 口座を開設する (to open an account) or サイトを開設する (to launch a website).",
        components: [
          { kanji: "開", meaning: "Open" },
          { kanji: "設", meaning: "Establish" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "備": {
    meaning: "Prepare・Equip・Provide",
    words: [
      {
        id: 899,
        wordRuby: "備{そな}わる",
        meaning: "To be equipped with・To be furnished with・To possess・To be naturally endowed with",
        info: "An intransitive godan verb meaning for a facility, device, or person to be equipped with a feature, function, or innate quality, as in 安全機能が備わる (to be equipped with safety features) or 指導力が備わる (to possess leadership).",
        components: [
          { kanji: "備", meaning: "Prepare" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 900,
        wordRuby: "不{ふ}備{び}",
        meaning: "Error・Defect・Deficiency・Inadequacy・Flaw",
        info: "A formal noun and na-adjective referring to a missing requirement, error, or flaw in documents, procedures, equipment, or facilities, as in 書類の不備 (incomplete or defective documents).",
        components: [
          { kanji: "不", meaning: "Not" },
          { kanji: "備", meaning: "Prepare" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "構": {
    meaning: "Structure・Build・Frame・Form",
    words: [
      {
        id: 901,
        wordRuby: "構{かま}える",
        meaning: "To position oneself・To set up・To establish・To take a stance・To brace oneself",
        info: "A transitive and intransitive ichidan verb meaning to set up a house or office (店を構える), take a defensive or ready posture in sports or martial arts, or mentally brace oneself for a challenge.",
        components: [
          { kanji: "構", meaning: "Structure" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 902,
        wordRuby: "機{き}構{こう}",
        meaning: "Mechanism・Structure・Organization・Agency",
        info: "Refers both to the internal mechanical structure of a machine (安全機構 safety mechanism) and to a large institutional body or international agency (国際機構 international organization).",
        components: [
          { kanji: "機", meaning: "Machine" },
          { kanji: "構", meaning: "Structure" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "脱": {
    meaning: "Escape・Take off・Remove・Get out of",
    words: [
      {
        id: 903,
        wordRuby: "脱{だっ}する",
        meaning: "To escape from・To break free from・To leave・To emerge from",
        info: "A formal transitive suru-verb meaning to break out of a difficult situation, crisis, or organization, as in 危機を脱する (to escape a crisis) or 貧困から脱する (to escape from poverty).",
        components: [
          { kanji: "脱", meaning: "Escape" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 904,
        wordRuby: "逸{いつ}脱{だつ}",
        meaning: "Deviation・Digression・Departure・Exceeding bounds",
        connector: "する",
        info: "A formal noun and suru-verb meaning to stray or go beyond normal rules, standards, or expectations, as in 常識を逸脱する (to deviate from common sense) or 権限の逸脱 (exceeding one's authority).",
        components: [
          { kanji: "逸", meaning: "Escape" },
          { kanji: "脱", meaning: "Escape" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "透": {
    meaning: "Transparent・See-through・Penetrate・Permeate",
    words: [
      {
        id: 905,
        wordRuby: "透{す}ける",
        meaning: "To be transparent・To show through・To be see-through",
        info: "An intransitive ichidan verb describing light, skin, or undergarments being visible through thin fabric, paper, or frosted glass, as in 白いシャツが透ける (a white shirt is see-through).",
        components: [
          { kanji: "透", meaning: "Transparent" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 906,
        wordRuby: "浸{しん}透{とう}",
        meaning: "Permeation・Penetration・Infiltration・Spreading widely",
        connector: "する",
        info: "A noun and suru-verb referring to liquid soaking into a material, as well as ideas, trends, brands, or customs gradually spreading deeply throughout society, as in 社会に浸透する (to permeate society).",
        components: [
          { kanji: "浸", meaning: "Soak" },
          { kanji: "透", meaning: "Transparent" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "携": {
    meaning: "Carry・Bring・Take along",
    words: [
      {
        id: 907,
        wordRuby: "携{たずさ}わる",
        meaning: "To participate in・To be engaged in・To be involved in・To take part in",
        info: "A formal intransitive godan verb marked with に meaning to work on or be directly involved in a project, field, or profession, as in 開発に携わる (to be involved in development) or 教育に携わる (to work in education).",
        components: [
          { kanji: "携", meaning: "Carry" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 908,
        wordRuby: "提{てい}携{けい}",
        meaning: "Partened with・Partnership・Tie-up・Cooperation・Alliance",
        connector: "する",
        info: "A formal business noun and suru-verb referring to two companies or organizations officially joining forces for mutual benefit, as in 業務提携 (business alliance) and 提携先 (partner company).",
        components: [
          { kanji: "提", meaning: "Propose" },
          { kanji: "携", meaning: "Carry" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "転": {
    meaning: "Change・Shift・Revolve・Turn",
    words: [
      {
        id: 909,
        wordRuby: "転{てん}じる",
        meaning: "To turn into・To shift・To change・To transform",
        info: "A formal intransitive and transitive ichidan verb (also conjugated as 転ずる) meaning for a situation, trend, or attack to shift into another state, as in 好転する or 攻守が転じる (offense and defense switch).",
        components: [
          { kanji: "転", meaning: "Change" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 910,
        wordRuby: "逆{ぎゃく}転{てん}",
        meaning: "Reversal・Turnaround・Upside down・Comeback",
        connector: "する",
        info: "A noun and suru-verb describing a complete flip in position, score, advantage, or trend, commonly seen in 逆転勝ち (come-from-behind victory) and 形勢が逆転する (the tide turns).",
        components: [
          { kanji: "逆", meaning: "Reverse" },
          { kanji: "転", meaning: "Change" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "鳴": {
    meaning: "Sound・Ring",
    words: [
      {
        id: 911,
        wordRuby: "鳴{な}らす",
        meaning: "To ring・To sound・To honk・To make a noise",
        info: "A transitive godan verb meaning to cause a bell, alarm, horn, whistle, or knuckles to produce a sound, as in クラクションを鳴らす (to honk a horn) or アラームを鳴らす (to set off an alarm).",
        components: [
          { kanji: "鳴", meaning: "Sound" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 912,
        wordRuby: "悲{ひ}鳴{めい}",
        meaning: "Scream・Shriek・Cry of pain・Outcry",
        info: "Refers to a sharp cry of fear, shock, or pain, and is also used figuratively when a body or organization is pushed to its limit, as in 悲鳴を上げる (to let out a scream).",
        components: [
          { kanji: "悲", meaning: "Sad" },
          { kanji: "鳴", meaning: "Sound" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "半": {
    meaning: "Half・Semi・Middle",
    words: [
      {
        id: 913,
        wordRuby: "半{なか}ば",
        meaning: "Halfway・Middle・Midst・Partly",
        info: "A noun and adverb referring to the middle point of a period of time, century, or process (1990年代半ば mid-1990s), or meaning halfway/partially (半ば諦める to half give up).",
        components: [
          { kanji: "半", meaning: "Half" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 914,
        wordRuby: "大{たい}半{はん}",
        meaning: "Majority・Most・Greater part・Bulk",
        info: "A formal noun referring to more than half or nearly all of a group, amount, or time, as in 大半を占める (to make up the majority) or 参加者の大半 (most of the participants).",
        components: [
          { kanji: "大", meaning: "Big" },
          { kanji: "半", meaning: "Half" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "勢": {
    meaning: "Force・Energy・Momentum・Power",
    words: [
      {
        id: 915,
        wordRuby: "勢{いきお}い",
        meaning: "Energy・Force・Momentum・Vigor",
        info: "Refers to physical force, speed, or driving momentum (水の勢い force of water), and is also used adverbially to describe doing something in the heat of the moment, as in 勢いで買う (to buy on impulse).",
        components: [
          { kanji: "勢", meaning: "Force" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 916,
        wordRuby: "情{じょう}勢{せい}",
        meaning: "State of affairs・Situation・Circumstances・Trend",
        info: "A formal noun referring to the broader political, economic, or social conditions of a country or the world, commonly seen in 国際情勢 (international affairs) and 情勢を見守る (to monitor the situation).",
        components: [
          { kanji: "情", meaning: "Situation" },
          { kanji: "勢", meaning: "Force" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "潔": {
    meaning: "Clean・Pure・Innocent・Virtuous",
    words: [
      {
        id: 917,
        wordRuby: "潔{いさぎよ}い",
        meaning: "Without hesitation・Graceful・Manly・Sportsmanlike・Unhesitating",
        info: "An i-adjective praising someone who accepts defeat, blame, or responsibility cleanly without making excuses or clinging on, as in 潔く認める (to admit gracefully).",
        components: [
          { kanji: "潔", meaning: "Clean" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 918,
        wordRuby: "清{せい}潔{けつ}な",
        meaning: "Clean・Hygienic・Sanitary・Pure",
        info: "A na-adjective describing places, clothing, hands, or appearances that are free from dirt and germs, contrasted with 不潔な (dirty / unsanitary), as in 清潔に保つ (to keep clean).",
        components: [
          { kanji: "清", meaning: "Pure" },
          { kanji: "潔", meaning: "Clean" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "尊": {
    meaning: "Respect・Reverence・Honor",
    words: [
      {
        id: 919,
        wordRuby: "尊{とうと}い",
        meaning: "Precious・Valuable・Noble・Sacred",
        info: "An i-adjective describing something of great moral, spiritual, or irreplaceable value such as life, peace, or sacrifice, as in 尊い命 (precious life) and 尊い経験 (invaluable experience).",
        components: [
          { kanji: "尊", meaning: "Respect" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 920,
        wordRuby: "自{じ}尊{そん}心{しん}",
        meaning: "Self-esteem・Self-respect・Pride",
        info: "Refers to a person's sense of self-worth, dignity, and pride, commonly seen in 自尊心が高い (having high self-esteem) and 自尊心を傷つける (to hurt someone's pride).",
        components: [
          { kanji: "自", meaning: "Self" },
          { kanji: "尊", meaning: "Respect" },
          { kanji: "心", meaning: "Heart" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "使": {
    meaning: "Use",
    words: [
      {
        id: 921,
        wordRuby: "使{つか}いこなす",
        meaning: "To handle skillfully・To master・To make full use of",
        info: "A compound transitive godan verb meaning to become fully proficient in using a tool, software, language, or piece of equipment, as in パソコンを使いこなす (to master using a computer).",
        components: [
          { kanji: "使う", meaning: "Use" },
          { kanji: "こなす", meaning: "Handle" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 922,
        wordRuby: "駆{く}使{し}",
        meaning: "Making full use of・Full command・Utilizing freely",
        connector: "する",
        info: "A formal noun and suru-verb meaning to skillfully employ advanced technology, skills, or languages to achieve a goal, as in 最新技術を駆使する (to make full use of cutting-edge technology).",
        components: [
          { kanji: "駆", meaning: "Drive" },
          { kanji: "使", meaning: "Use" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "盛": {
    meaning: "Pile up・Prosper",
    words: [
      {
        id: 923,
        wordRuby: "盛{も}り込{こ}む",
        meaning: "To include・To incorporate・To build in",
        info: "A compound transitive godan verb meaning to include specific ideas, opinions, or clauses into a plan, speech, law, or report, as in 要望を計画に盛り込む (to incorporate requests into a plan) (note: 盛り込 in the prompt is missing the final む).",
        components: [
          { kanji: "盛る", meaning: "Pile up" },
          { kanji: "込む", meaning: "Into" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 924,
        wordRuby: "旺{おう}盛{せい}な",
        meaning: "Strong・Energetic・Vigorous・Voracious",
        info: "A na-adjective describing high vitality, appetite, curiosity, or demand, commonly seen in 食欲旺盛な (having a hearty appetite) and 好奇心旺盛な (full of curiosity).",
        components: [
          { kanji: "旺", meaning: "Vigorous" },
          { kanji: "盛", meaning: "Prosper" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "意": {
    meaning: "Thought・Mind・Intention・Meaning",
    words: [
      {
        id: 925,
        wordRuby: "意{い}図{と}的{てき}な",
        meaning: "Intentional・Deliberate・Purposeful",
        info: "A na-adjective describing an action done on purpose with a specific aim in mind, contrasted with 偶発的な (accidental), as in 意図的に無視する (to deliberately ignore).",
        components: [
          { kanji: "意図", meaning: "Intention" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 926,
        wordRuby: "留{りゅう}意{い}",
        meaning: "Keep in mind・Attention・Heed・Bearing in mind",
        connector: "する",
        info: "A formal noun and suru-verb meaning to pay careful attention to or keep a point in mind, commonly seen in 留意点 (point to note) and 健康に留意する (to take care of one's health).",
        components: [
          { kanji: "留", meaning: "Stay" },
          { kanji: "意", meaning: "Thought" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "到": {
    meaning: "Arrive・Reach",
    words: [
      {
        id: 927,
        wordRuby: "到{とう}底{てい}～ない",
        meaning: "Impossible to・Cannot possibly・By no means・Not at all",
        info: "A formal adverb paired with a negative verb to emphasize that something is completely impossible or unimaginable, as in 到底理解できない (cannot possibly understand).",
        components: [
          { kanji: "到", meaning: "Arrival" },
          { kanji: "底", meaning: "Bottom" },
          { kanji: "ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 928,
        wordRuby: "殺{さっ}到{とう}",
        meaning: "Rushing in・Flooding in・Pouring in",
        connector: "する",
        info: "A noun and suru-verb describing a huge number of orders, inquiries, complaints, or people rushing into one place all at once, as in 申し込みが殺到する (applications flood in).",
        components: [
          { kanji: "殺", meaning: "Murder" },
          { kanji: "到", meaning: "Arrive" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "味": {
    meaning: "Taste・Flavor",
    words: [
      {
        id: 929,
        wordRuby: "味{あじ}気{け}ない",
        meaning: "Plain and uninteresting・Dull・Dry・Bland・Uninteresting・Drab",
        info: "An i-adjective describing a room, routine, lifestyle, or conversation that feels bleak, lifeless, or lacking warmth and charm, as in 味気ない生活 (a dreary life).",
        components: [
          { kanji: "味", meaning: "Taste" },
          { kanji: "気", meaning: "Feeling" },
          { kanji: "ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 930,
        wordRuby: "吟{ぎん}味{み}",
        meaning: "Careful examination・Careful selection・Scrutiny・Savoring",
        info: "A formal noun and suru-verb meaning to carefully inspect, test, or select ingredients, words, or options for quality, as in 素材を吟味する (to carefully select ingredients).",
        components: [
          { kanji: "吟", meaning: "Recite" },
          { kanji: "味", meaning: "Taste" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "幅": {
    meaning: "Width・Breadth・Range・Scope",
    words: [
      {
        id: 931,
        wordRuby: "幅{はば}広{ひろ}い",
        meaning: "Wide・Broad・Extensive・Wide-ranging",
        info: "An i-adjective describing knowledge, experience, age groups, or genres that cover a broad spectrum, as in 幅広い知識 (broad knowledge) and 幅広い世代 (a wide range of generations).",
        components: [
          { kanji: "幅", meaning: "Width" },
          { kanji: "広い", meaning: "Wide" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 932,
        wordRuby: "大{おお}幅{はば}な",
        meaning: "Significant・Sharp・Substantial・Drastic",
        info: "A na-adjective describing a large increase, decrease, delay, or revision in numbers, prices, or plans, commonly seen in 大幅な値上げ (sharp price hike) and 大幅に減らす (to cut drastically).",
        components: [
          { kanji: "大", meaning: "Large" },
          { kanji: "幅", meaning: "Width" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "張": {
    meaning: "Stretch・Spread・Tension・Strain",
    words: [
      {
        id: 933,
        wordRuby: "張{は}り切{き}る",
        meaning: "To be enthusiastic・To be eager・To be full of spirit",
        info: "An intransitive godan verb describing someone feeling fired up and ready to give their full effort for an event, match, or new challenge, as in 張り切って参加する (to participate enthusiastically).",
        components: [
          { kanji: "張る", meaning: "Stretch" },
          { kanji: "切る", meaning: "Cut" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 934,
        wordRuby: "踏{ふ}ん張{ば}る",
        meaning: "To hang in there・To stand firm・To brace oneself・To persevere",
        info: "An intransitive godan verb meaning to plant one's feet firmly to resist being pushed, and figuratively to hold out and refuse to give up in a tough situation, as in 最後まで踏ん張る (to hang in there until the end).",
        components: [
          { kanji: "踏む", meaning: "Step on" },
          { kanji: "張る", meaning: "Stretch" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "断": {
    meaning: "Cut off・Refuse・Decline",
    words: [
      {
        id: 935,
        wordRuby: "断{だん}じて～ない",
        meaning: "By no means・Absolutely not・Never",
        info: "A strong, formal adverb paired with a negative verb to emphatically deny or refuse something, as in 断じて許せない (unforgivable under any circumstances) or 断じて認めない (absolutely refuse to admit).",
        components: [
          { kanji: "断じる", meaning: "Cut off" },
          { kanji: "ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 936,
        wordRuby: "油{ゆ}断{だん}",
        meaning: "Letting one's guard down・Negligence・Carelessness",
        connector: "する",
        info: "A noun and suru-verb meaning to relax one's vigilance when danger or competition is still present, commonly seen in 油断大敵 (carelessness is one's greatest enemy) and 油断する (to let one's guard down).",
        components: [
          { kanji: "油", meaning: "Oil" },
          { kanji: "断", meaning: "Sever" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "荷": {
    meaning: "Cargo・Load・Baggage",
    words: [
      {
        id: 937,
        wordRuby: "荷{に}造{づく}り",
        meaning: "Packing a luggage・Packaging",
        connector: "する",
        info: "A noun and suru-verb referring to packing belongings, boxes, or goods for moving, shipping, or travel, as in 引っ越しの荷造り (packing for a move).",
        components: [
          { kanji: "荷", meaning: "Cargo" },
          { kanji: "造", meaning: "Make" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 938,
        wordRuby: "出{しゅっ}荷{か}",
        meaning: "Shipping・Dispatch・Forwarding goods",
        connector: "する",
        info: "A noun and suru-verb referring to sending manufactured products, agricultural produce, or orders out from a factory, warehouse, or farm to stores or customers, as in 出荷作業 (shipping operations).",
        components: [
          { kanji: "出", meaning: "Out" },
          { kanji: "荷", meaning: "Cargo" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "植": {
    meaning: "Plant・Grow・Set up",
    words: [
      {
        id: 939,
        wordRuby: "植{うえ}木{き}鉢{ばち}",
        meaning: "Flowerpot・Planter",
        info: "Refers to a clay, plastic, or ceramic pot used for growing flowers, herbs, or small ornamental trees indoors or outdoors, as in 植木鉢に植え替える (to repot into a flowerpot).",
        components: [
          { kanji: "植", meaning: "Plant" },
          { kanji: "木", meaning: "Wood" },
          { kanji: "鉢", meaning: "Bowl" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 940,
        wordRuby: "田{た}植{う}え",
        meaning: "Rice planting・Transplanting rice seedlings",
        info: "A noun and suru-verb referring to the seasonal agricultural work of transplanting young rice seedlings into flooded paddy fields, typically performed in spring in Japan.",
        components: [
          { kanji: "田", meaning: "Rice field" },
          { kanji: "植", meaning: "Plant" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "息": {
    meaning: "Breath・Rest・Interest・Profit",
    words: [
      {
        id: 941,
        wordRuby: "息{いき}苦{ぐる}しい",
        meaning: "Suffocating・Hard to breathe・Oppressive",
        info: "An i-adjective describing physical difficulty breathing due to humidity, smoke, or tight clothing, and figuratively an oppressive atmosphere or overly strict environment, as in 息苦しい空気 (a stifling atmosphere).",
        components: [
          { kanji: "息", meaning: "Breath" },
          { kanji: "苦しい", meaning: "Painful" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 942,
        wordRuby: "一{ひと}息{いき}つく",
        meaning: "To take a break・To catch one's breath・To pause and rest",
        info: "An idiomatic expression meaning to take a short break to relax and recover one's energy after intense work, tension, or rushing, as in 仕事が一段落して一息つく (to take a breather once work settles down).",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "息", meaning: "Breath" },
          { kanji: "つく", meaning: "To take" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "義": {
    meaning: "Justice・Righteousness・Duty・Meaning",
    words: [
      {
        id: 943,
        wordRuby: "意{い}義{ぎ}",
        meaning: "Significance・Meaning・Value・Purpose",
        info: "A formal noun referring to the deeper value, importance, or justification of an action, event, or existence (unlike 意味, which refers to linguistic definition), as in 意義がある (meaningful / significant).",
        components: [
          { kanji: "意", meaning: "Thought" },
          { kanji: "義", meaning: "Justice" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 944,
        wordRuby: "～主{しゅ}義{ぎ}",
        meaning: "-ism・Principle・Doctrine・Policy",
        info: "A suffix attached to nouns to form philosophies, political ideologies, or personal principles, as in 個人主義 (individualism), 現実主義 (realism), and 完璧主義 (perfectionism).",
        components: [
          { kanji: "主", meaning: "Main" },
          { kanji: "義", meaning: "Justice" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "質": {
    meaning: "Quality・Nature・Essence",
    words: [
      {
        id: 945,
        wordRuby: "素{そ}質{しつ}",
        meaning: "Potential・Talent・Aptitude・Makings・Innate quality",
        info: "Refers to a person's natural, inborn potential or aptitude for mastering a skill, sport, or art, as in 音楽の素質がある (to have a natural talent for music).",
        components: [
          { kanji: "素", meaning: "Simple" },
          { kanji: "質", meaning: "Quality" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 946,
        wordRuby: "資{し}質{しつ}",
        meaning: "Qualities・Attributes・Nature・Aptitude",
        info: "A formal noun referring to the underlying character, competence, and qualities required for a specific role or profession such as a leader or teacher, as in リーダーとしての資質 (qualities of a leader).",
        components: [
          { kanji: "資", meaning: "Asset" },
          { kanji: "質", meaning: "Quality" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "元": {
    meaning: "Origin・Source・Former",
    words: [
      {
        id: 947,
        wordRuby: "次{じ}元{げん}",
        meaning: "Dimension・Level・Perspective・Scale",
        info: "Refers to mathematical or spatial dimensions (三次元 three-dimensional), and is also used figuratively to describe a level of quality, thought, or complexity, as in 次元が違う (on another level).",
        components: [
          { kanji: "次", meaning: "Next" },
          { kanji: "元", meaning: "Origin" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 948,
        wordRuby: "還{かん}元{げん}",
        meaning: "Return・Restoration・Giving back・Reduction",
        connector: "する",
        info: "A formal noun and suru-verb meaning to return profits or benefits to consumers or society (利益を還元する), and in chemistry refers to the process of chemical reduction.",
        components: [
          { kanji: "還", meaning: "Return" },
          { kanji: "元", meaning: "Origin" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "約": {
    meaning: "Promise・Approximately・Shrink・Contract",
    words: [
      {
        id: 949,
        wordRuby: "契{けい}約{やく}",
        meaning: "Contract・Agreement・Pact",
        connector: "する",
        info: "A noun and suru-verb referring to a legally binding agreement between parties regarding employment, housing, services, or business, as in 契約を結ぶ (to conclude a contract) and 契約更新 (contract renewal).",
        components: [
          { kanji: "契", meaning: "Pledge" },
          { kanji: "約", meaning: "Promise" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 950,
        wordRuby: "条{じょう}約{やく}",
        meaning: "Treaty・Pact・Convention",
        info: "A formal noun referring to an official international agreement signed between nations or governments, commonly seen in 平和条約 (peace treaty) and 条約を結ぶ (to conclude a treaty).",
        components: [
          { kanji: "条", meaning: "Clause" },
          { kanji: "約", meaning: "Promise" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "下": {
    meaning: "Down・Below・Under・Inferior",
    words: [
      {
        id: 951,
        wordRuby: "却{きゃっ}下{か}",
        meaning: "Rejection・Dismissal・Turning down",
        connector: "する",
        info: "A formal legal and business noun and suru-verb meaning to officially refuse or dismiss an application, proposal, claim, or appeal, as in 提案を却下する (to reject a proposal).",
        components: [
          { kanji: "却", meaning: "Push back" },
          { kanji: "下", meaning: "Down" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 952,
        wordRuby: "沈{ちん}下{か}",
        meaning: "Sinking・Subsidence・Settling・Submerging",
        connector: "する",
        info: "A formal noun and suru-verb referring to land, ground, or a structure gradually sinking downward, most commonly seen in 地盤沈下 (ground subsidence).",
        components: [
          { kanji: "沈", meaning: "Sink" },
          { kanji: "下", meaning: "Down" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "足": {
    meaning: "Step・Enough・Leg",
    words: [
      {
        id: 953,
        wordRuby: "発{ほっ}足{そく}",
        meaning: "Launch・Inauguration・Establishment・Starting",
        connector: "する",
        info: "A formal noun and suru-verb referring to a new government, committee, project, or organization officially beginning operations, as in 新政権が発足する (a new administration is inaugurated).",
        components: [
          { kanji: "発", meaning: "Out" },
          { kanji: "足", meaning: "Step" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 954,
        wordRuby: "補{ほ}足{そく}",
        meaning: "Supplement・Complement・Additional explanation",
        connector: "する",
        info: "A noun and suru-verb meaning to add missing details, context, or remarks to clarify a prior statement or document, as in 補足説明 (supplementary explanation).",
        components: [
          { kanji: "補", meaning: "Supply" },
          { kanji: "足", meaning: "Enough" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "致": {
    meaning: "Reach・Cause・Do・Send",
    words: [
      {
        id: 955,
        wordRuby: "一{いっ}致{ち}",
        meaning: "Agreement・Match・Coincidence・Consistency",
        connector: "する",
        info: "A noun and suru-verb meaning for two opinions, statements, figures, or facts to match completely or align harmoniously, as in 意見が一致する (opinions agree) or データと一致する (matches the data).",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "致", meaning: "Reach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 956,
        wordRuby: "誘{ゆう}致{ち}",
        meaning: "Attracting・Luring・Inviting・Recruiting",
        connector: "する",
        info: "A formal noun and suru-verb referring to actively attracting businesses, factories, tourists, or international events to a city or region, as in 企業誘致 (attracting companies) and 五輪誘致 (Olympic bid).",
        components: [
          { kanji: "誘", meaning: "Invite" },
          { kanji: "致", meaning: "Reach" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "盤": {
    meaning: "Base",
    words: [
      {
        id: 957,
        wordRuby: "基{き}盤{ばん}",
        meaning: "Foundation・Base・Infrastructure・Basis",
        info: "Refers to the essential underlying foundation of an economy, society, technology, or organization, commonly seen in 経済基盤 (economic foundation) and 基盤を固める (to solidify the foundation).",
        components: [
          { kanji: "基", meaning: "Base" },
          { kanji: "盤", meaning: "Base" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 958,
        wordRuby: "終{しゅう}盤{ばん}",
        meaning: "Final stage・Endgame・Closing phase",
        info: "Refers to the final phase of a sports match, board game, election campaign, or project, contrasted with 序盤 (opening stage) and 中盤 (middle stage), as in 試合の終盤 (late in the game).",
        components: [
          { kanji: "終", meaning: "Finish" },
          { kanji: "盤", meaning: "Base" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "着": {
    meaning: "Attach・Arrive・Wear・Put on",
    words: [
      {
        id: 959,
        wordRuby: "密{みっ}着{ちゃく}",
        meaning: "Very close・Shadow・Close contact・Adhesion・Sticking closely",
        connector: "する",
        info: "A noun and suru-verb meaning to adhere tightly to a surface, or figuratively to stay closely connected to a community or shadow someone closely for a documentary, as in 密着取材 (close-up coverage).",
        components: [
          { kanji: "密", meaning: "Dense" },
          { kanji: "着", meaning: "Attach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 960,
        wordRuby: "愛{あい}着{ちゃく}",
        meaning: "Attachment・Affection・Fondness",
        info: "Refers to a warm emotional attachment developed over time toward a familiar place, object, hometown, or tool, as in 愛着がわく (to grow attached to).",
        components: [
          { kanji: "愛", meaning: "Love" },
          { kanji: "着", meaning: "Attach" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "末": {
    meaning: "End・Tip・Future",
    words: [
      {
        id: 961,
        wordRuby: "結{けつ}末{まつ}",
        meaning: "Ending・Conclusion・Outcome・Result",
        info: "Refers to the final outcome or ending of a story, movie, incident, or series of events, often carrying a sense of inevitability or surprise, as in 意外な結末 (an unexpected ending).",
        components: [
          { kanji: "結", meaning: "Tied together" },
          { kanji: "末", meaning: "End" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 962,
        wordRuby: "粉{ふん}末{まつ}",
        meaning: "Powder・Fine dust",
        info: "Refers to a substance ground into very fine dry particles, commonly seen on food and medicine packaging such as 粉末コーヒー (instant coffee powder) and 粉末状 (powdered form).",
        components: [
          { kanji: "粉", meaning: "Powder" },
          { kanji: "末", meaning: "End" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "索": {
    meaning: "Search・Cord・Rope",
    words: [
      {
        id: 963,
        wordRuby: "探{たん}索{さく}",
        meaning: "Exploration・Search・Investigation",
        connector: "する",
        info: "A formal noun and suru-verb meaning to carefully search an area, database, or topic for information, clues, or missing items, as in データを探索する (to search data) and 原因を探索する (to investigate the cause).",
        components: [
          { kanji: "探", meaning: "Search" },
          { kanji: "索", meaning: "Search" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 964,
        wordRuby: "模{も}索{さく}",
        meaning: "Searching for a way・Groping・Exploring options",
        connector: "する",
        info: "A formal noun and suru-verb meaning to feel around or search carefully for a solution, method, or new direction when the right path is still unclear, as in 解決策を模索する (to search for a solution).",
        components: [
          { kanji: "模", meaning: "Copy" },
          { kanji: "索", meaning: "Search" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "置": {
    meaning: "Put・Place・Set・Install",
    words: [
      {
        id: 965,
        wordRuby: "措{そ}置{ち}",
        meaning: "Action・Measure・Step・Handling",
        info: "A formal noun and suru-verb referring to official actions or steps taken by a government, company, or institution to respond to a problem or emergency, as in 緊急措置 (emergency measure) and 措置を講じる (to take measures).",
        components: [
          { kanji: "措", meaning: "Set down" },
          { kanji: "置", meaning: "Put" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 966,
        wordRuby: "装{そう}置{ち}",
        meaning: "Device・Equipment・Apparatus・System",
        info: "Refers to a mechanical, electrical, or safety apparatus built to perform a specific function, commonly seen in 安全装置 (safety device) and 冷房装置 (cooling equipment).",
        components: [
          { kanji: "装", meaning: "Dress" },
          { kanji: "置", meaning: "Put" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "虫": {
    meaning: "Bug・Insect・Worm",
    words: [
      {
        id: 967,
        wordRuby: "幼{よう}虫{ちゅう}",
        meaning: "Larva・Caterpillar・Grub・Maggot",
        info: "Refers to the immature, worm-like developmental stage of an insect before it becomes a pupa or adult, as in チョウの幼虫 (butterfly larva / caterpillar).",
        components: [
          { kanji: "幼", meaning: "Young" },
          { kanji: "虫", meaning: "Bug" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 968,
        wordRuby: "昆{こん}虫{ちゅう}",
        meaning: "Insect・Bug",
        info: "A standard biological and everyday term referring to six-legged arthropods such as beetles, butterflies, ants, and bees, commonly seen in 昆虫採集 (insect collecting).",
        components: [
          { kanji: "昆", meaning: "Insect" },
          { kanji: "虫", meaning: "Bug" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "想": {
    meaning: "Think・Concept・Idea・Assumption",
    words: [
      {
        id: 969,
        wordRuby: "幻{げん}想{そう}",
        meaning: "Illusion・Fantasy・Delusion・Hallucination",
        info: "Refers to an unreal image, idealized belief, or fantasy that does not match reality, commonly seen in 幻想を抱く (to harbor an illusion) and 幻想的な風景 (a fantastical landscape).",
        components: [
          { kanji: "幻", meaning: "Illusion" },
          { kanji: "想", meaning: "Think" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 970,
        wordRuby: "思{し}想{そう}",
        meaning: "Ideology・Thought・Idea・Philosophy",
        info: "Refers to a systematic way of thinking, philosophy, or political and social belief system held by a person, movement, or era, as in 政治思想 (political ideology) and 思想の自由 (freedom of thought).",
        components: [
          { kanji: "思", meaning: "Think" },
          { kanji: "想", meaning: "Think" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "革": {
    meaning: "Reform・Change・Leather",
    words: [
      {
        id: 971,
        wordRuby: "変{へん}革{かく}",
        meaning: "Transformation・Change・Revolution・Innovation",
        connector: "する",
        info: "A formal noun and suru-verb referring to a fundamental change or transformation in a system, society, industry, or mindset, as in 社会の変革 (social transformation) and 意識の変革 (shift in mindset).",
        components: [
          { kanji: "変", meaning: "Change" },
          { kanji: "革", meaning: "Reform" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 972,
        wordRuby: "改{かい}革{かく}",
        meaning: "Reform・Reorganization・Overhaul",
        connector: "する",
        info: "A formal noun and suru-verb referring to actively revising and improving established systems, laws, politics, or structures, commonly seen in 構造改革 (structural reform) and 税制改革 (tax reform).",
        components: [
          { kanji: "改", meaning: "Renew" },
          { kanji: "革", meaning: "Reform" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "頭": {
    meaning: "Head",
    words: [
      {
        id: 973,
        wordRuby: "店{てん}頭{とう}",
        meaning: "In-store・Storefront・Shopfront・Over the counter",
        info: "Refers to the front area of a shop or physical retail location, often contrasted with online sales, as in 店頭販売 (in-store sales) and 店頭に並ぶ (to be lined up on store shelves).",
        components: [
          { kanji: "店", meaning: "Shop" },
          { kanji: "頭", meaning: "Head" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 974,
        wordRuby: "冒{ぼう}頭{とう}",
        meaning: "Beginning・Opening・Start・Outset",
        info: "A formal noun referring to the very beginning of a speech, book, meeting, movie, or article, as in 会議の冒頭で (at the start of the meeting) and 冒頭のあいさつ (opening remarks).",
        components: [
          { kanji: "冒", meaning: "Beginning" },
          { kanji: "頭", meaning: "Head" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "政": {
    meaning: "Govern・Politics",
    words: [
      {
        id: 975,
        wordRuby: "財{ざい}政{せい}",
        meaning: "Public finance・Fiscal affairs・Government budget",
        info: "Refers to the financial management, revenue, and spending of a national or local government, commonly seen in 財政難 (financial difficulties) and 財政再建 (fiscal reconstruction).",
        components: [
          { kanji: "財", meaning: "Asset" },
          { kanji: "政", meaning: "Govern" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 976,
        wordRuby: "行{ぎょう}政{せい}",
        meaning: "Administration・Public administration・Government",
        info: "Refers to the executive branch and practical operations of national or local governments carrying out laws and public services, commonly seen in 行政機関 (government agency) and 行政サービス (public services).",
        components: [
          { kanji: "行", meaning: "Go" },
          { kanji: "政", meaning: "Govern" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "計": {
    meaning: "Calculate・Plan・Measure",
    words: [
      {
        id: 977,
        wordRuby: "家{か}計{けい}",
        meaning: "Household budget・Family finances・Household economy",
        info: "Refers to the income, expenses, and financial management of a household, commonly seen in 家計簿 (household account book) and 家計を助ける (to help support the family budget).",
        components: [
          { kanji: "家", meaning: "House" },
          { kanji: "計", meaning: "Calculate" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 978,
        wordRuby: "生{せい}計{けい}",
        meaning: "Livelihood・Living・Means of support",
        info: "Refers to the way a person or family earns money to cover daily living expenses and survive, commonly seen in 生計を立てる (to make a living) and 同一生計 (sharing the same household finances).",
        components: [
          { kanji: "生", meaning: "Life" },
          { kanji: "計", meaning: "Calculate" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "来": {
    meaning: "Come・Next・Future",
    words: [
      {
        id: 979,
        wordRuby: "従{じゅう}来{らい}",
        meaning: "Traditional・Conventional・Previous・Up to now",
        info: "Refers to methods, products, systems, or ways of thinking that have existed up until now, commonly seen in 従来の方法 (conventional method) and 従来通り (as before).",
        components: [
          { kanji: "従", meaning: "Obey" },
          { kanji: "来", meaning: "Come" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 980,
        wordRuby: "元{がん}来{らい}",
        meaning: "Originally・By nature・Essentially・From the start",
        info: "A formal noun and adverb meaning originally or intrinsically, describing the inherent nature of a person or thing, as in 元来丈夫な体 (naturally strong constitution).",
        components: [
          { kanji: "元", meaning: "Origin" },
          { kanji: "来", meaning: "Come" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "任": {
    meaning: "Entrust・Duty・Responsibility",
    words: [
      {
        id: 981,
        wordRuby: "就{しゅう}任{にん}",
        meaning: "Be appointed・Assumption of office・Inauguration・Taking up a post",
        connector: "する",
        info: "A formal noun and suru-verb referring to officially stepping into a high-level position such as president, mayor, director, or minister, as in 社長に就任する (to assume the office of president).",
        components: [
          { kanji: "就", meaning: "Get a job" },
          { kanji: "任", meaning: "Entrust" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 982,
        wordRuby: "赴{ふ}任{にん}",
        meaning: "Transferring to a new assignment・Proceeding to a new post",
        connector: "する",
        info: "A formal noun and suru-verb referring to moving to a new location or branch to start a job transfer, commonly seen in 単身赴任 (living away from one's family due to a job transfer).",
        components: [
          { kanji: "赴", meaning: "Proceed" },
          { kanji: "任", meaning: "Entrust" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "種": {
    meaning: "Species・Seed・Kind・Type",
    words: [
      {
        id: 983,
        wordRuby: "品{ひん}種{しゅ}",
        meaning: "Variety・Breed・Kind・Brand",
        info: "Refers to a specific variety or strain of crops, plants, or animals, as well as types of goods, commonly seen in 品種改良 (selective breeding) and 新しい品種 (a new variety).",
        components: [
          { kanji: "品", meaning: "Goods" },
          { kanji: "種", meaning: "Species" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 984,
        wordRuby: "機{き}種{しゅ}",
        meaning: "Model・Type of machine・Device model",
        info: "Refers to the specific model or type of an electronic device, smartphone, computer, or aircraft, commonly seen in 機種変更 (changing phone models) and 最新機種 (the latest model).",
        components: [
          { kanji: "機", meaning: "Machine" },
          { kanji: "種", meaning: "Species" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "務": {
    meaning: "Duty・Responsibility",
    words: [
      {
        id: 985,
        wordRuby: "業{ぎょう}務{む}",
        meaning: "Work duties・Business・Operations",
        info: "A formal business term referring to the regular duties, tasks, and operations performed as part of a job or company, as in 業務内容 (job duties) and 業務委託 (outsourcing).",
        components: [
          { kanji: "業", meaning: "Work" },
          { kanji: "務", meaning: "Duty" }
        ],
        example: "",
        exampleMeaning: "",
        important: true,
      },
      {
        id: 986,
        wordRuby: "債{さい}務{む}",
        meaning: "Debt・Liability・Financial obligation",
        info: "A formal financial and legal noun referring to a legal obligation to pay money owed to a creditor, contrasted with 債権 (credit / claim), as in 債務を負う (to incur debt).",
        components: [
          { kanji: "債", meaning: "Debt" },
          { kanji: "務", meaning: "Duty" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "則": {
    meaning: "Rule・Law・Principle",
    words: [
      {
        id: 987,
        wordRuby: "法{ほう}則{そく}",
        meaning: "Law・Rule・Principle",
        info: "Refers to a consistent law or pattern governing nature, science, mathematics, or human behavior, as in 物理の法則 (laws of physics) and マーフィーの法則 (Murphy's law).",
        components: [
          { kanji: "法", meaning: "Method" },
          { kanji: "則", meaning: "Rule" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 988,
        wordRuby: "原{げん}則{そく}",
        meaning: "In principle・General rule・Fundamental rule",
        info: "Refers to a basic rule or standard that generally applies unless there is an exception, commonly seen in 原則として (as a general rule / in principle) and 基本原則 (basic principle).",
        components: [
          { kanji: "原", meaning: "Original" },
          { kanji: "則", meaning: "Rule" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "材": {
    meaning: "Resource・Material・Timber",
    words: [
      {
        id: 989,
        wordRuby: "取{しゅ}材{ざい}",
        meaning: "Interviewing・Coverage・News gathering・Reporting",
        connector: "する",
        info: "A noun and suru-verb referring to journalists, writers, or TV crews gathering information, footage, or interviews for an article or broadcast, as in 取材を受ける (to be interviewed) and 現地取材 (on-site reporting).",
        components: [
          { kanji: "取", meaning: "Take" },
          { kanji: "材", meaning: "Resource" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 990,
        wordRuby: "食{しょく}材{ざい}",
        meaning: "Ingredients・Foodstuffs",
        info: "Refers to raw foods and materials used for cooking, commonly seen in 新鮮な食材 (fresh ingredients) and 旬の食材 (seasonal ingredients).",
        components: [
          { kanji: "食", meaning: "Food" },
          { kanji: "材", meaning: "Resource" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "献": {
    meaning: "Offer・Present・Donate・Contribute",
    words: [
      {
        id: 991,
        wordRuby: "貢{こう}献{けん}",
        meaning: "Contribution・Service",
        connector: "する",
        info: "A formal noun and suru-verb meaning to make a positive, meaningful contribution to society, a company, science, or a team, as in 社会に貢献する (to contribute to society) and 地域貢献 (community contribution).",
        components: [
          { kanji: "貢", meaning: "Offer" },
          { kanji: "献", meaning: "Offer" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 992,
        wordRuby: "文{ぶん}献{けん}",
        meaning: "Literature・Document・Reference material・Source",
        info: "Refers to written works, academic papers, books, or historical records consulted for research, commonly seen in 参考文献 (references / bibliography) and 文献を調べる (to check literature).",
        components: [
          { kanji: "文", meaning: "Text" },
          { kanji: "献", meaning: "Offer" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "命": {
    meaning: "Life・Fate・Destiny",
    words: [
      {
        id: 993,
        wordRuby: "運{うん}命{めい}",
        meaning: "Fate・Destiny・Fortune",
        info: "Refers to the course of events beyond human control that shapes a person's life, often used in both dramatic and romantic contexts, as in 運命の出会い (a fateful encounter) and 運命を感じる (to feel destiny).",
        components: [
          { kanji: "運", meaning: "Carry" },
          { kanji: "命", meaning: "Life" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 994,
        wordRuby: "宿{しゅく}命{めい}",
        meaning: "Destiny・Karma・Predestined fate",
        info: "A heavier, more fatalistic noun than 運命, referring to an inescapable fate or rivalry predetermined from birth or the distant past, as in 宿命のライバル (a fated rival) and 宿命を背負う (to carry one's destiny).",
        components: [
          { kanji: "宿", meaning: "Inn" },
          { kanji: "命", meaning: "Life" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "抗": {
    meaning: "Oppose・Resist・Fight against",
    words: [
      {
        id: 995,
        wordRuby: "抵{てい}抗{こう}",
        meaning: "Resistance・Opposition・Reluctance・Hesitation",
        connector: "する",
        info: "A noun and suru-verb referring to physical or political resistance against force or authority, as well as emotional reluctance or discomfort toward doing something, as in 抵抗がある (to feel reluctant).",
        components: [
          { kanji: "抵", meaning: "Resist" },
          { kanji: "抗", meaning: "Oppose" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 996,
        wordRuby: "きっ抗{こう}",
        meaning: "Being evenly matched・Rivalry・Neck and neck・Balance of power",
        connector: "する",
        info: "A formal noun and suru-verb (also written 拮抗) describing two opposing forces, teams, or arguments that are equal in strength and closely matched, as in 勢力がきっ抗する (forces are evenly balanced).",
        components: [
          { kanji: "きっ", meaning: "Tight" },
          { kanji: "抗", meaning: "Oppose" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "限": {
    meaning: "Limit・Restrict・Bound",
    words: [
      {
        id: 997,
        wordRuby: "最{さい}低{てい}限{げん}",
        meaning: "Minimum・Lowest limit・At the very least",
        info: "A noun and adverb referring to the bare minimum amount, standard, or requirement needed, commonly seen in 最低限のルール (minimum rules) and 最低限必要なもの (bare essentials).",
        components: [
          { kanji: "最低", meaning: "Lowest" },
          { kanji: "限", meaning: "Limit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 998,
        wordRuby: "最{さい}大{だい}限{げん}",
        meaning: "Maximum・Utmost・To the greatest extent",
        info: "A noun and adverb referring to the highest possible limit or doing something to the fullest degree, commonly seen in 最大限に活用する (to make maximum use of) and 最大限の努力 (utmost effort).",
        components: [
          { kanji: "最大", meaning: "Largest" },
          { kanji: "限", meaning: "Limit" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "病": {
    meaning: "Illness・Disease",
    words: [
      {
        id: 999,
        wordRuby: "発{はつ}病{びょう}",
        meaning: "Development of illness・Contracting a disease・Falling ill",
        connector: "する",
        info: "A formal medical noun and suru-verb meaning for symptoms of a disease or condition to actually appear and develop, as in 感染症を発病する (to develop an infectious disease) and 発病リスク (risk of onset).",
        components: [
          { kanji: "発", meaning: "Out" },
          { kanji: "病", meaning: "Illness" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1000,
        wordRuby: "臆{おく}病{びょう}な",
        meaning: "Timid・Cowardly・Faint-hearted・Chicken",
        info: "A na-adjective describing someone who easily feels fear, lacks courage, or avoids taking risks due to anxiety, as in 臆病な性格 (a timid personality) and 臆病者 (a coward).",
        components: [
          { kanji: "臆", meaning: "Fear" },
          { kanji: "病", meaning: "Illness" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "益": {
    meaning: "Benefit・Advantage",
    words: [
      {
        id: 1001,
        wordRuby: "有{ゆう}益{えき}な",
        meaning: "Beneficial・Useful・Profitable・Valuable",
        info: "A formal na-adjective describing information, advice, experience, or time that brings clear practical value or benefit, as in 有益な情報 (useful information) and 有益な時間 (productive time).",
        components: [
          { kanji: "有", meaning: "Have" },
          { kanji: "益", meaning: "Benefit" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1002,
        wordRuby: "収{しゅう}益{えき}",
        meaning: "Profit・Earnings・Revenue・Proceeds",
        info: "A formal business and accounting noun referring to income generated from sales, investments, or operations, commonly seen in 収益を上げる (to generate revenue) and 収益性 (profitability).",
        components: [
          { kanji: "収", meaning: "Obtain" },
          { kanji: "益", meaning: "Benefit" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "額": {
    meaning: "Amount・Sum・Forehead",
    words: [
      {
        id: 1003,
        wordRuby: "高{こう}額{がく}な",
        meaning: "Expensive・High-priced・Large sum・Costly",
        info: "A na-adjective describing a very high price, fee, salary, or amount of money, commonly seen in 高額な費用 (high costs) and 高額当選 (winning a huge cash prize).",
        components: [
          { kanji: "高", meaning: "High" },
          { kanji: "額", meaning: "Amount" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1004,
        wordRuby: "差{さ}額{がく}",
        meaning: "Price difference・Balance・Margin・Price gap",
        info: "Refers to the monetary difference between two amounts, prices, fees, or estimates, commonly seen in 差額を支払う (to pay the difference) and 差額ベッド代 (extra hospital room fee).",
        components: [
          { kanji: "差", meaning: "Difference" },
          { kanji: "額", meaning: "Amount" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "密": {
    meaning: "Dense・Close・Secret",
    words: [
      {
        id: 1005,
        wordRuby: "厳{げん}密{みつ}な",
        meaning: "Strict・Rigorous・Exact・Precise",
        info: "A na-adjective describing definitions, rules, tests, or distinctions that allow zero room for looseness or error, commonly seen in 厳密に言うと (strictly speaking) and 厳密な検査 (rigorous inspection).",
        components: [
          { kanji: "厳", meaning: "Strict" },
          { kanji: "密", meaning: "Dense" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1006,
        wordRuby: "緻{ち}密{みつ}な",
        meaning: "Meticulous・Elaborate・Intricate",
        info: "A na-adjective describing a plan, calculation, painting, or investigation that is worked out down to the finest detail, commonly seen in 緻密な計算 (meticulous calculation) and 緻密な計画 (elaborate plan).",
        components: [
          { kanji: "緻", meaning: "Fine" },
          { kanji: "密", meaning: "Dense" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "烈": {
    meaning: "Intense・Fierce・Severe",
    words: [
      {
        id: 1007,
        wordRuby: "強{きょう}烈{れつ}な",
        meaning: "Intense・Strong・Severe・Powerful",
        info: "A na-adjective describing something that hits the senses or emotions with extreme force, such as smell, light, impression, or shock, as in 強烈な印象 (a powerful impression) and 強烈な匂い (an intense odor).",
        components: [
          { kanji: "強", meaning: "Strong" },
          { kanji: "烈", meaning: "Intense" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1008,
        wordRuby: "痛{つう}烈{れつ}な",
        meaning: "Sharp・Scathing・Bitter・Stinging",
        info: "A na-adjective describing fierce, biting criticism, satire, or defeat that strikes painfully, commonly seen in 痛烈な批判 (scathing criticism) and 痛烈な皮肉 (biting sarcasm).",
        components: [
          { kanji: "痛", meaning: "Pain" },
          { kanji: "烈", meaning: "Intense" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "策": {
    meaning: "Strategy・Plan・Measure",
    words: [
      {
        id: 1009,
        wordRuby: "政{せい}策{さく}",
        meaning: "Policy・Political measure・Public policy",
        info: "Refers to an official plan, strategy, or course of action adopted by a government or political party to solve societal issues, commonly seen in 経済政策 (economic policy) and 政策を掲げる (to put forward a policy).",
        components: [
          { kanji: "政", meaning: "Govern" },
          { kanji: "策", meaning: "Strategy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1010,
        wordRuby: "対{たい}応{おう}策{さく}",
        meaning: "Countermeasure・Response measure・Action plan",
        info: "Refers to concrete steps or plans prepared to handle a problem, crisis, complaint, or unexpected situation, commonly seen in 対応策を講じる (to take countermeasures) and 対応策を検討する (to consider response measures).",
        components: [
          { kanji: "対応", meaning: "Response" },
          { kanji: "策", meaning: "Strategy" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "年": {
    meaning: "Year・Age",
    words: [
      {
        id: 1011,
        wordRuby: "例{れい}年{ねん}",
        meaning: "As usual",
        info: "Refers to the usual pattern or average conditions seen every year, commonly used when comparing weather, events, or sales against past years, as in 例年通り (as in a normal year) and 例年より早い (earlier than usual).",
        components: [
          { kanji: "例", meaning: "Example" },
          { kanji: "年", meaning: "Year" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1012,
        wordRuby: "～周{しゅう}年{ねん}",
        meaning: "-th anniversary・Whole year",
        info: "A counter suffix attached to numbers to celebrate annual milestones since a founding, opening, or release, commonly seen in 創立10周年 (10th anniversary of founding) and 周年記念イベント (anniversary event).",
        components: [
          { kanji: "周", meaning: "Round" },
          { kanji: "年", meaning: "Year" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "去": {
    meaning: "Leave・Go away・Pass・Elapse",
    words: [
      {
        id: 1013,
        wordRuby: "撤{てっ}去{きょ}",
        meaning: "Removal・Dismantling・Clearing away",
        connector: "する",
        info: "A formal noun and suru-verb referring to officially removing or tearing down structures, signs, illegally parked bicycles, or temporary facilities, as in 放置自転車の撤去 (removal of abandoned bicycles).",
        components: [
          { kanji: "撤", meaning: "Withdraw" },
          { kanji: "去", meaning: "Leave" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1014,
        wordRuby: "捨{す}て去{さ}る",
        meaning: "To throw away completely・To discard・To abandon・To cast aside",
        info: "A compound transitive godan verb emphasizing completely discarding or letting go of something such as pride, past habits, or hopes, as in プライドを捨て去る (to cast aside one's pride).",
        components: [
          { kanji: "捨てる", meaning: "Throw away" },
          { kanji: "去る", meaning: "Leave" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "訳": {
    meaning: "Reason・Translation・Interpretation",
    words: [
      {
        id: 1015,
        wordRuby: "内{うち}訳{わけ}",
        meaning: "Breakdown・Itemization・Details of an amount",
        info: "Refers to the detailed list of individual items that make up a total cost, budget, score, or demographic figure, commonly seen in 費用の内訳 (cost breakdown) and 内訳を確認する (to check the itemization).",
        components: [
          { kanji: "内", meaning: "Inside" },
          { kanji: "訳", meaning: "Reason" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1016,
        wordRuby: "言{い}い訳{わけ}",
        meaning: "Excuse・Justification・Apology",
        info: "A noun and suru-verb referring to an explanation given to defend a mistake, delay, or failure, often carrying a negative nuance of dodging responsibility, as in 言い訳をする (to make an excuse).",
        components: [
          { kanji: "言う", meaning: "Speak" },
          { kanji: "訳", meaning: "Reason" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "働": {
    meaning: "Work・Operate",
    words: [
      {
        id: 1017,
        wordRuby: "稼{か}働{どう}",
        meaning: "Operation・Running・Working",
        connector: "する",
        info: "A formal noun and suru-verb referring to machines, factories, servers, or staff actively operating and performing work, commonly seen in 稼働率 (operating rate) and 工場が稼働する (a factory is in operation).",
        components: [
          { kanji: "稼", meaning: "Earn" },
          { kanji: "働", meaning: "Work" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1018,
        wordRuby: "共{とも}働{ばたら}き",
        meaning: "Dual income・Both spouses working",
        connector: "する",
        info: "A noun and suru-verb referring to a household in which both a husband and wife hold jobs and earn an income, commonly seen in 共働き世帯 (dual-income household) and 共働き夫婦 (working couple).",
        components: [
          { kanji: "共", meaning: "Together" },
          { kanji: "働", meaning: "Work" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "法": {
    meaning: "Method・Law・Rule",
    words: [
      {
        id: 1019,
        wordRuby: "手{しゅ}法{ほう}",
        meaning: "Method・Technique・Approach・Device",
        info: "A formal noun referring to a specific technique, style, or approach used in art, marketing, business, or crime, as in マーケティング手法 (marketing technique) and 表現手法 (method of expression).",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "法", meaning: "Method" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1020,
        wordRuby: "治{ち}療{りょう}法{ほう}",
        meaning: "Treatment method・Therapy・Cure・Medical procedure",
        info: "Refers to a medical method or regimen used to treat an illness or injury, commonly seen in 新しい治療法 (a new treatment) and 治療法を確立する (to establish a treatment).",
        components: [
          { kanji: "治療", meaning: "Treatment" },
          { kanji: "法", meaning: "Method" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "別": {
    meaning: "Separate・Different・Distinction",
    words: [
      {
        id: 1021,
        wordRuby: "分{ぶん}別{べつ}",
        meaning: "Sorting・Separation・Classification",
        connector: "する",
        info: "A noun and suru-verb referring to separating items into categories, most commonly used for trash recycling in Japan, as in ゴミの分別 (garbage sorting) and 分別収集 (separate collection). Note that when read ふんべつ, it means good judgment or discretion.",
        components: [
          { kanji: "分", meaning: "Divide" },
          { kanji: "別", meaning: "Separate" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1022,
        wordRuby: "差{さ}別{べつ}化{か}",
        meaning: "Differentiation・Setting apart",
        connector: "する",
        info: "A business and marketing noun and suru-verb meaning to make a product, brand, or service stand out clearly from competitors, as in 他社との差別化 (differentiation from other companies) and 差別化を図る (to aim for differentiation).",
        components: [
          { kanji: "差", meaning: "Difference" },
          { kanji: "別", meaning: "Separate" },
          { kanji: "化", meaning: "Transform" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "詞": {
    meaning: "Words・Lyrics・Poetry",
    words: [
      {
        id: 1023,
        wordRuby: "作{さく}詞{し}",
        meaning: "Songwriting・Writing lyrics",
        connector: "する",
        info: "A noun and suru-verb referring to the act of writing the words or lyrics for a song, often paired with 作曲 (composing music), as in 作詞を担当する (to be in charge of writing the lyrics).",
        components: [
          { kanji: "作", meaning: "Make" },
          { kanji: "詞", meaning: "Words" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1024,
        wordRuby: "作{さく}詞{し}家{か}",
        meaning: "Lyricist・Songwriter",
        info: "Refers to a professional or person who writes lyrics for songs, commonly paired with 作曲家 (composer), as in 有名な作詞家 (a famous lyricist).",
        components: [
          { kanji: "作詞", meaning: "Write lyrics" },
          { kanji: "家", meaning: "Professional" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "題": {
    meaning: "Topic・Subject・Title",
    words: [
      {
        id: 1025,
        wordRuby: "議{ぎ}題{だい}",
        meaning: "Agenda item・Topic of discussion・Subject",
        info: "A formal noun referring to an official topic or item put forward to be discussed at a meeting or conference, commonly seen in 議題に上がる (to come up on the agenda) and 本日の議題 (today's agenda).",
        components: [
          { kanji: "議", meaning: "Discussion" },
          { kanji: "題", meaning: "Subject" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1026,
        wordRuby: "話{わ}題{だい}性{せい}",
        meaning: "Buzz・Newsworthiness・Topicality・Talking point",
        info: "Refers to the quality of a product, event, movie, or news item that attracts public attention and gets people talking, commonly seen in 話題性がある (to have buzz / be newsworthy) and 話題性抜群 (guaranteed to get people talking).",
        components: [
          { kanji: "話題", meaning: "Topic" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "象": {
    meaning: "Image・Phenomenon・Elephant",
    words: [
      {
        id: 1027,
        wordRuby: "現{げん}象{しょう}",
        meaning: "Phenomenon・Occurrence・Event",
        info: "A formal noun referring to an observable fact, event, or trend in nature, science, or society, commonly seen in 自然現象 (natural phenomenon) and 社会現象 (social phenomenon).",
        components: [
          { kanji: "現", meaning: "Appear" },
          { kanji: "象", meaning: "Image" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1028,
        wordRuby: "抽{ちゅう}象{しょう}的{てき}な",
        meaning: "Abstract・Theoretical・Vague",
        info: "A na-adjective describing concepts, art, or explanations that lack concrete, tangible form, contrasted with 具体的な (concrete), as in 抽象的な表現 (an abstract expression).",
        components: [
          { kanji: "抽", meaning: "Pull out" },
          { kanji: "象", meaning: "Image" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "界": {
    meaning: "Boundary",
    words: [
      {
        id: 1029,
        wordRuby: "業{ぎょう}界{かい}",
        meaning: "Industry・Business world・Sector・Field",
        info: "Refers to a specific commercial or professional sector as a whole, commonly seen in IT業界 (IT industry), 出版業界 (publishing industry), and 業界関係者 (industry insiders).",
        components: [
          { kanji: "業", meaning: "Work" },
          { kanji: "界", meaning: "Boundary" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1030,
        wordRuby: "世{せ}界{かい}的{てき}な",
        meaning: "Worldwide・Global・International・World-famous",
        info: "A na-adjective describing something that spans the entire globe or enjoys international renown, as in 世界的な流行 (a global trend) and 世界的に有名な (world-famous).",
        components: [
          { kanji: "世界", meaning: "World" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "様": {
    meaning: "Condition・Appearance・Mr./Ms.",
    words: [
      {
        id: 1031,
        wordRuby: "一{いち}様{よう}な",
        meaning: "All the same・Uniform・Identical・Even・Consistent",
        info: "A formal na-adjective describing conditions, distributions, or reactions that are the same throughout without variation, as in 一様な結果 (uniform results) and 一様に賛成する (to agree unanimously).",
        components: [
          { kanji: "一", meaning: "One" },
          { kanji: "様", meaning: "Condition" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1032,
        wordRuby: "多{た}様{よう}性{せい}",
        meaning: "Diversity・Variety・Multiplicity",
        info: "A formal noun referring to the presence of many different types, backgrounds, cultures, or viewpoints within a group or ecosystem, commonly seen in 多様性を認める (to accept diversity).",
        components: [
          { kanji: "多様", meaning: "Diverse" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "重": {
    meaning: "Weight・Overlap・Heaviness・Important",
    words: [
      {
        id: 1033,
        wordRuby: "慎{しん}重{ちょう}な",
        meaning: "Carefully・Cautious・Prudent・Discreet",
        info: "A na-adjective describing someone who acts or decides carefully to avoid mistakes or risks, as in 慎重に検討する (to consider carefully) and 慎重な態度 (a cautious attitude).",
        components: [
          { kanji: "慎", meaning: "Careful" },
          { kanji: "重", meaning: "Weight" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1034,
        wordRuby: "積{つ}み重{かさ}ねる",
        meaning: "To pile up・To accumulate・To build up",
        info: "A compound transitive ichidan verb meaning to stack physical objects, or figuratively to steadily build up effort, experience, or achievements over time, as in 経験を積み重ねる (to accumulate experience).",
        components: [
          { kanji: "積む", meaning: "Pile up" },
          { kanji: "重ねる", meaning: "Overlap" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "並": {
    meaning: "Row・Line up・Arrange・Ordinary",
    words: [
      {
        id: 1035,
        wordRuby: "人{ひと}並{な}み",
        meaning: "Ordinary level of・Average・Like everyone else・Crowd",
        connector: "な",
        info: "Refers to being average or on par with ordinary people in ability, lifestyle, or happiness (人並みの生活 an ordinary life), and can also mean a stream or crowd of people when written with the same kanji.",
        components: [
          { kanji: "人", meaning: "Human" },
          { kanji: "並", meaning: "Row" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1036,
        wordRuby: "町{まち}並{な}み・街{まち}並{な}み",
        meaning: "Townscape・Streetscape・Row of houses・Cityscape",
        info: "Refers to the overall appearance and atmosphere of buildings, houses, and shops lining a street or district, as in 古い町並み (old townscape) and 美しい街並み (beautiful streetscape).",
        components: [
          { kanji: "町・街", meaning: "Town" },
          { kanji: "並", meaning: "Row" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "渡": {
    meaning: "Cross・Hand to・Deliver",
    words: [
      {
        id: 1037,
        wordRuby: "手{て}渡{わた}す",
        meaning: "To hand over・To pass directly・To deliver in person",
        info: "A compound transitive godan verb meaning to give an object, document, or gift directly into someone else's hands, as in 資料を手渡す (to hand over documents) and 直接手渡す (to hand over in person).",
        components: [
          { kanji: "手", meaning: "Hand" },
          { kanji: "渡す", meaning: "Hand to" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1038,
        wordRuby: "見{み}渡{わた}す",
        meaning: "To look out over・To survey・To look around",
        info: "A compound transitive godan verb meaning to sweep one's gaze across a wide area, crowd, or landscape, commonly seen in 部屋を見渡す (to look around the room) and 見渡す限り (as far as the eye can see).",
        components: [
          { kanji: "見る", meaning: "Look" },
          { kanji: "渡す", meaning: "Cross" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "切": {
    meaning: "Cut・End・Be sharp",
    words: [
      {
        id: 1039,
        wordRuby: "仕{し}切{き}る",
        meaning: "To facilitate・To divide・To run・To take charge of",
        info: "A compound transitive godan verb meaning to separate a space with a wall or curtain (部屋を仕切る), and figuratively to manage, moderate, or take the lead in a meeting, event, or group (場を仕切る to take charge of the room).",
        components: [
          { kanji: "仕", meaning: "Work" },
          { kanji: "切る", meaning: "Cut" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1040,
        wordRuby: "途{と}切{ぎ}れる",
        meaning: "To be interrupted・To pause・To break off・To cease",
        info: "An intransitive ichidan verb describing something continuous such as a conversation, phone call, traffic, or line of people briefly stopping or breaking off, as in 会話が途切れる (the conversation lapses).",
        components: [
          { kanji: "途", meaning: "Way" },
          { kanji: "切れる", meaning: "Cut" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "詰": {
    meaning: "Pack・Stuffed・Tight",
    words: [
      {
        id: 1041,
        wordRuby: "問{と}い詰{つ}める",
        meaning: "To press someone for an answer・To question closely・To grill・To cross-examine",
        info: "A compound transitive ichidan verb meaning to relentlessly interrogate or corner someone with tough questions until they confess or explain, as in 犯人を問い詰める (to grill the culprit).",
        components: [
          { kanji: "問う", meaning: "Question" },
          { kanji: "詰める", meaning: "Pack" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1042,
        wordRuby: "行{い・ゆ}き詰{づ}まる",
        meaning: "To hit a dead end・To reach a deadlock・To get stuck",
        info: "An intransitive godan verb meaning for negotiations, research, work, or a relationship to stall completely with no clear way forward, as in 交渉が行き詰まる (negotiations hit a deadlock).",
        components: [
          { kanji: "行く", meaning: "Go" },
          { kanji: "詰まる", meaning: "Pack" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ]
  },
  "得": {
    meaning: "Gain・Acquire・Benefit",
    words: [
      {
        id: 1043,
        wordRuby: "あり得{え}ない",
        meaning: "Impossible・Unbelievable・Unthinkable・Out of the question",
        info: "An expression used to state that something cannot possibly happen or is completely unacceptable in common sense, as in あり得ない話 (an unbelievable story) and 遅刻はあり得ない (being late is out of the question).",
        components: [
          { kanji: "ある", meaning: "Exist" },
          { kanji: "得る", meaning: "Gain" },
          { kanji: "ない", meaning: "Not" },
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1044,
        wordRuby: "やむを得{え}ない",
        meaning: "Unavoidable・Inevitable・Cannot be helped",
        info: "A formal expression meaning there is no choice or alternative left given the circumstances, commonly seen in やむを得ない事情 (unavoidable circumstances) and やむを得ず中止する (to be forced to cancel).",
        components: [
          { kanji: "やむ", meaning: "Stop" },
          { kanji: "得る", meaning: "Gain" },
          { kanji: "ない", meaning: "Not" },
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "急": {
    meaning: "Hurry・Sudden・Steep",
    words: [
      {
        id: 1045,
        wordRuby: "急{せ}かす",
        meaning: "To hurry someone・To rush・To urge on",
        info: "A transitive godan verb meaning to pressure someone to move, act, or decide faster than their natural pace, as in 子どもを急かす (to rush a child) and 返事を急かす (to press someone for a reply).",
        components: [
          { kanji: "急", meaning: "Hurry" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1046,
        wordRuby: "急{きゅう}激{げき}な",
        meaning: "Rapid・Sudden・Sharp・Drastic・Steep",
        info: "A na-adjective describing a dramatic, abrupt change in numbers, temperature, prices, or health, commonly seen in 急激な変化 (sudden change) and 急激に増える (to increase sharply).",
        components: [
          { kanji: "急", meaning: "Hurry" },
          { kanji: "激", meaning: "Intense" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "速": {
    meaning: "Fast・Quick・Speed",
    words: [
      {
        id: 1047,
        wordRuby: "加{か}速{そく}",
        meaning: "Acceleration・Speeding up・Gaining momentum",
        connector: "する",
        info: "A noun and suru-verb referring to increasing physical speed (車が加速する), and figuratively to trends, growth, or deterioration happening faster and faster, as in 少子化が加速する (the declining birthrate accelerates).",
        components: [
          { kanji: "加", meaning: "Add" },
          { kanji: "速", meaning: "Fast" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1048,
        wordRuby: "急{きゅう}速{そく}な",
        meaning: "Rapid・Swift・Fast",
        info: "A na-adjective describing development, recovery, expansion, or spread occurring at a very fast pace, commonly seen in 急速な発展 (rapid development) and 急速に広がる (to spread rapidly).",
        components: [
          { kanji: "急", meaning: "Hurry" },
          { kanji: "速", meaning: "Fast" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "紛": {
    meaning: "Confuse・Mistake・Mix up",
    words: [
      {
        id: 1049,
        wordRuby: "紛{ふん}失{しつ}",
        meaning: "Loss・Misplacing・Going missing",
        connector: "する",
        info: "A formal noun and suru-verb meaning to lose an important document, card, key, or belonging, commonly seen in パスポートの紛失 (loss of a passport) and 紛失届 (lost item report).",
        components: [
          { kanji: "紛", meaning: "Confuse" },
          { kanji: "失", meaning: "Lose" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1050,
        wordRuby: "紛{ふん}糾{きゅう}",
        meaning: "Become heated・Complication・Confusion・Heated dispute・Uproar",
        connector: "する",
        info: "A formal noun and suru-verb referring to a meeting, negotiation, or parliament falling into chaos and bitter argument without reaching an agreement, as in 議論が紛糾する (the debate gets bogged down in heated dispute).",
        components: [
          { kanji: "紛", meaning: "Confuse" },
          { kanji: "糾", meaning: "Tangle" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ]
  },
  "争": {
    meaning: "Compete・Conflict・Dispute・Contend",
    words: [
      {
        id: 1051,
        wordRuby: "紛{ふん}争{そう}",
        meaning: "Conflict・Dispute・Strife",
        info: "A formal noun referring to serious conflicts or clashes between nations, ethnic groups, or opposing parties, commonly seen in 国際紛争 (international conflict) and 領土紛争 (territorial dispute).",
        components: [
          { kanji: "紛", meaning: "Confuse" },
          { kanji: "争", meaning: "Compete" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1052,
        wordRuby: "論{ろん}争{そう}",
        meaning: "Controversy・Debate・Dispute・Argument",
        connector: "する",
        info: "A noun and suru-verb referring to a heated public or academic debate over differing theories, policies, or opinions, commonly seen in 激しい論争 (fierce debate) and 論争を巻き起こす (to spark controversy).",
        components: [
          { kanji: "論", meaning: "Argument" },
          { kanji: "争", meaning: "Compete" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "期": {
    meaning: "Period・Term・Time・Date",
    words: [
      {
        id: 1053,
        wordRuby: "納{のう}期{き}",
        meaning: "Delivery date・Deadline・Due date for payment",
        info: "A business and administrative noun referring to the scheduled deadline for delivering goods or completed work, or for paying taxes and fees, as in 納期を守る (to meet the deadline) and 納期の延長 (extension of the delivery date).",
        components: [
          { kanji: "納", meaning: "Put away" },
          { kanji: "期", meaning: "Period" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1054,
        wordRuby: "予{よ}期{き}",
        meaning: "Expectation・Anticipation・Foreseeing",
        connector: "する",
        info: "A formal noun and suru-verb meaning to expect or anticipate something in advance, often used in negative contexts when things happen unexpectedly, as in 予期せぬ事態 (an unexpected situation) and 予期していなかった (had not expected).",
        components: [
          { kanji: "予", meaning: "Advance" },
          { kanji: "期", meaning: "Period" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "青": {
    meaning: "Blue",
    words: [
      {
        id: 1055,
        wordRuby: "青{せい}春{しゅん}",
        meaning: "Youth・Springtime of life・Adolescence",
        info: "Refers to the energetic, nostalgic period of youth, especially high school and university years filled with friendship, romance, and dreams, as in 青春時代 (one's youth) and 青春映画 (coming-of-age movie).",
        components: [
          { kanji: "青", meaning: "Blue" },
          { kanji: "春", meaning: "Spring" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1056,
        wordRuby: "青{せい}年{ねん}期{き}",
        meaning: "Adolescence・Youth・Young adulthood",
        info: "A more formal, developmental term than 青春 referring to the stage of life transitioning from childhood to adulthood, commonly used in psychology and education, as in 青年期の悩み (adolescent worries).",
        components: [
          { kanji: "青", meaning: "Blue" },
          { kanji: "年", meaning: "Year" },
          { kanji: "期", meaning: "Period" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "今": {
    meaning: "Now・Current",
    words: [
      {
        id: 1057,
        wordRuby: "今{いま}や",
        meaning: "Now・Nowadays・At present",
        info: "A formal, emphatic adverb emphasizing how much things have changed compared to the past, as in 今や常識 (now common sense) and 今や世界中に知られている (now known all over the world).",
        components: [
          { kanji: "今", meaning: "Now" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1058,
        wordRuby: "昨{さっ}今{こん}",
        meaning: "Recently・Nowadays・These days",
        info: "A formal, written noun and adverb referring to the current times or recent trends in society, commonly seen in 昨今の状況 (the current situation) and 昨今の物価高 (recent rising prices).",
        components: [
          { kanji: "昨", meaning: "Before" },
          { kanji: "今", meaning: "Now" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "更": {
    meaning: "Renew・Change",
    words: [
      {
        id: 1059,
        wordRuby: "更{こう}新{しん}",
        meaning: "Renewal・Update・Breaking a record",
        connector: "する",
        info: "A noun and suru-verb meaning to renew a contract or license (契約を更新する), update data or software (サイトを更新する), or set a new record (記録を更新する).",
        components: [
          { kanji: "更", meaning: "Renew" },
          { kanji: "新", meaning: "New" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1060,
        wordRuby: "今{いま}更{さら}",
        meaning: "At tgis point・At this late stage・After all this time",
        info: "An adverb used with a nuance of regret, resignation, or absurdity to say it is too late to change, ask, or worry about something, as in 今更遅い (it is too late now) and 今更聞けない (cannot ask at this point).",
        components: [
          { kanji: "今", meaning: "Now" },
          { kanji: "更", meaning: "Renew" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "応": {
    meaning: "Respond・Answer・Accept",
    words: [
      {
        id: 1061,
        wordRuby: "応{こた}える",
        meaning: "To respond to・To meet expectations・To fulfill・To take a toll",
        info: "An intransitive ichidan verb meaning to live up to expectations or requests (期待に応える), as well as to have a harsh physical or emotional effect (寒さが身に応える the cold really gets to me).",
        components: [
          { kanji: "応", meaning: "Respond" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1062,
        wordRuby: "質{しつ}疑{ぎ}応{おう}答{とう}",
        meaning: "Question and answer・Q&A session",
        info: "A formal four-character compound noun referring to a dedicated period for questions and answers following a presentation, lecture, or press conference, as in 質疑応答の時間 (Q&A session).",
        components: [
          { kanji: "質疑", meaning: "Question" },
          { kanji: "応答", meaning: "Response" },
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "適": {
    meaning: "Suitable・Appropriate・Fit",
    words: [
      {
        id: 1063,
        wordRuby: "適{てき}性{せい}",
        meaning: "Aptitude・Suitability・Fitness",
        info: "Refers to a person's natural suitability or compatibility for a specific job, role, or field, commonly seen in 適性検査 (aptitude test) and 仕事への適性 (suitability for a job).",
        components: [
          { kanji: "適", meaning: "Suitable" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1064,
        wordRuby: "適{てき}応{おう}",
        meaning: "Adaptation・Adjustment・Acclimatization",
        connector: "する",
        info: "A formal noun and suru-verb meaning to adjust smoothly to a new environment, culture, climate, or situation, commonly seen in 環境に適応する (to adapt to the environment) and 適応力 (adaptability).",
        components: [
          { kanji: "適", meaning: "Suitable" },
          { kanji: "応", meaning: "Respond" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
    ],
  },
  "客": {
    meaning: "Customer・Guest",
    words: [
      {
        id: 1065,
        wordRuby: "来{らい}客{きゃく}",
        meaning: "Visitor・Guest・Caller",
        info: "A noun and suru-verb referring to a guest or client who visits a home, office, or company, commonly seen in 来客対応 (handling visitors) and 急な来客 (an unexpected guest).",
        components: [
          { kanji: "来", meaning: "Come" },
          { kanji: "客", meaning: "Guest" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1066,
        wordRuby: "顧{こ}客{きゃく}",
        meaning: "Customer・Client・Patron",
        info: "A formal business noun referring to regular customers or corporate clients of a company or service, commonly seen in 顧客満足度 (customer satisfaction) and 新規顧客 (new client).",
        components: [
          { kanji: "顧", meaning: "Look back" },
          { kanji: "客", meaning: "Guest" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "接": {
    meaning: "Attach・Connect・Touch・Contact",
    words: [
      {
        id: 1067,
        wordRuby: "接{せっ}客{きゃく}",
        meaning: "Customer service・Serving customers・Reception",
        connector: "する",
        info: "A noun and suru-verb referring to attending to and serving customers directly in retail, hospitality, or dining, commonly seen in 接客業 (service industry) and 接客態度 (customer service attitude).",
        components: [
          { kanji: "接", meaning: "Attach" },
          { kanji: "客", meaning: "Guest" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1068,
        wordRuby: "接{せっ}触{しょく}",
        meaning: "Contact・Touch・Interaction・Collision",
        connector: "する",
        info: "A formal noun and suru-verb referring to physical contact, social interaction, or minor collisions, commonly seen in 濃厚接触 (close contact), 接触事故 (fender-bender), and 接触を避ける (to avoid contact).",
        components: [
          { kanji: "接", meaning: "Attach" },
          { kanji: "触", meaning: "Touch" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "遠": {
    meaning: "Far・Distant・Remote",
    words: [
      {
        id: 1069,
        wordRuby: "遠{とお}ざける",
        meaning: "To keep at a distance・To push away・To avoid・To alienate",
        info: "A transitive ichidan verb meaning to deliberately keep someone or something away from oneself, either physically or emotionally, as in 悪い習慣を遠ざける (to keep bad habits away) and 人を遠ざける (to keep people at arm's length).",
        components: [
          { kanji: "遠", meaning: "Far" },
          { kanji: "さける", meaning: "Avoid" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1070,
        wordRuby: "敬{けい}遠{えん}",
        meaning: "Shy away from・Avoidance・Shunning・Keeping at arm's length",
        connector: "する",
        info: "A formal noun and suru-verb meaning to politely avoid or stay away from someone or something out of wariness or reluctance, as in 若者に敬遠される (to be avoided by young people).",
        components: [
          { kanji: "敬", meaning: "Respect" },
          { kanji: "遠", meaning: "Far" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "待": {
    meaning: "Wait・Expect",
    words: [
      {
        id: 1071,
        wordRuby: "待{たい}遇{ぐう}",
        meaning: "Treatment・Reception・Working conditions・Compensation",
        info: "Refers to how a person is treated or welcomed, and in business contexts specifically refers to salary, benefits, and working conditions, as in 待遇が良い (good working conditions) and 待遇改善 (improving working conditions).",
        components: [
          { kanji: "待", meaning: "Wait" },
          { kanji: "遇", meaning: "Deal with" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1072,
        wordRuby: "待{ま}ち遠{どお}しい",
        meaning: "Can't wait to do something・Looking forward to・Impatiently awaiting・Long-awaited",
        info: "An i-adjective expressing eager anticipation when something pleasant feels like it is taking a long time to arrive, as in 夏休みが待ち遠しい (cannot wait for summer vacation).",
        components: [
          { kanji: "待つ", meaning: "Wait" },
          { kanji: "遠い", meaning: "Far" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "未": {
    meaning: "Not yet・Unfinished",
    words: [
      {
        id: 1073,
        wordRuby: "未{いま}だに",
        meaning: "Still・Even now・Not yet",
        info: "An adverb emphasizing that a situation has remained unchanged up to the present moment, often paired with negative verbs and a nuance of surprise or frustration, as in 未だに解決していない (still not resolved).",
        components: [
          { kanji: "未", meaning: "Not yet" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1074,
        wordRuby: "未{み}熟{じゅく}な",
        meaning: "Immature・Inexperienced・Unripe・Raw",
        info: "A na-adjective describing someone whose skills, judgment, or personality are not yet fully developed, as well as unripe fruit, as in まだ未熟な点が多い (still have many areas to improve).",
        components: [
          { kanji: "未", meaning: "Not yet" },
          { kanji: "熟", meaning: "Ripen" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "満": {
    meaning: "Full",
    words: [
      {
        id: 1075,
        wordRuby: "満{み}たす",
        meaning: "To satisfy・To fulfill・To meet・To fill up",
        info: "A transitive godan verb meaning to meet a condition, requirement, or expectation (条件を満たす to meet the conditions), as well as to physically fill a container or satisfy hunger and desires (空腹を満たす).",
        components: [
          { kanji: "満", meaning: "Full" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1076,
        wordRuby: "〜未{み}満{まん}",
        meaning: "Under ~・Less than・Below ~",
        info: "A formal suffix attached to numbers or ages indicating a value strictly below the stated threshold, not including the number itself, as in 20歳未満 (under 20 years old) and 1000円未満 (less than 1,000 yen).",
        components: [
          { kanji: "未", meaning: "Not yet" },
          { kanji: "満", meaning: "Full" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "根": {
    meaning: "Root・Basis・Origin",
    words: [
      {
        id: 1077,
        wordRuby: "根{こん}底{てい}",
        meaning: "Foundation・Root・Base・Underlying basis",
        info: "A formal noun referring to the deepest underlying cause, mindset, or foundation behind a feeling, problem, or idea, commonly seen in 根底にある (to lie at the root of) and 根底から覆す (to overturn from the very foundation).",
        components: [
          { kanji: "根", meaning: "Root" },
          { kanji: "底", meaning: "Bottom" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1078,
        wordRuby: "根{こん}本{ぽん}",
        meaning: "Fundamental・Essence・Origin・Root・Basis",
        info: "Refers to the core origin or fundamental nature of a problem, system, or principle, commonly seen in 根本的な解決 (a fundamental solution) and 根本から見直す (to review from the ground up).",
        components: [
          { kanji: "根", meaning: "Root" },
          { kanji: "本", meaning: "Original" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "拠": {
    meaning: "Basis・Foundation・Reliance",
    words: [
      {
        id: 1079,
        wordRuby: "根{こん}拠{きょ}",
        meaning: "Basis・Grounds・Rationale・Evidence",
        info: "A formal noun referring to the logical reason, data, or justification supporting an opinion, theory, or claim, commonly seen in 根拠のない噂 (a groundless rumor) and 科学的根拠 (scientific basis).",
        components: [
          { kanji: "根", meaning: "Root" },
          { kanji: "拠", meaning: "Basis" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1080,
        wordRuby: "証{しょう}拠{こ}",
        meaning: "Evidence・Proof",
        info: "Refers to concrete physical facts, records, or testimony that prove something happened or is true, commonly seen in 証拠を集める (to gather evidence) and 決定的な証拠 (decisive proof).",
        components: [
          { kanji: "証", meaning: "Proof" },
          { kanji: "拠", meaning: "Basis" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ]
  },
  "点": {
    meaning: "Point・Spot・Mark",
    words: [
      {
        id: 1081,
        wordRuby: "拠{きょ}点{てん}",
        meaning: "Base・Hub・Position・Foothold",
        info: "A formal noun referring to a central location or operational base for business, logistics, research, or daily activities, commonly seen in 活動拠点 (base of operations) and 海外拠点 (overseas base).",
        components: [
          { kanji: "拠", meaning: "Basis" },
          { kanji: "点", meaning: "Point" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1082,
        wordRuby: "焦{しょう}点{てん}",
        meaning: "Focus・Focal point・Central issue",
        info: "Refers to the optical focal point of a lens or camera, and figuratively to the main point of attention in a discussion, news story, or problem, as in 議論の焦点 (the focus of the debate) and 焦点を絞る (to narrow the focus).",
        components: [
          { kanji: "焦", meaning: "Irritation" },
          { kanji: "点", meaning: "Point" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ]
  },
  "難": {
    meaning: "Difficult・Trouble・Disaster",
    words: [
      {
        id: 1083,
        wordRuby: "難{なん}点{てん}",
        meaning: "Drawback・Weak point・Shortcoming・Flaw・Difficulty",
        info: "A formal noun referring to a specific flaw, disadvantage, or problematic aspect of a plan, product, or situation, as in 唯一の難点 (the only drawback) and 価格が難点だ (the price is the downside).",
        components: [
          { kanji: "難", meaning: "Difficult" },
          { kanji: "点", meaning: "Point" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1084,
        wordRuby: "難{なん}解{かい}な",
        meaning: "Difficult to understand・Abstruse・Esoteric・Cryptic",
        info: "A formal na-adjective describing texts, theories, explanations, or vocabulary that are hard to comprehend due to complexity or specialized language, as in 難解な論文 (a hard-to-read paper) and 難解な専門用語 (esoteric jargon).",
        components: [
          { kanji: "難", meaning: "Difficult" },
          { kanji: "解", meaning: "Break into parts" }
        ],
        example: "",
        exampleMeaning: ""
      },
    ],
  },
  "解": {
    meaning: "Break into parts・Solve・Untie・Understand",
    words: [
      {
        id: 1085,
        wordRuby: "見{けん}解{かい}",
        meaning: "View・Opinion・Interpretation・Stance",
        info: "A formal noun referring to a considered opinion or official interpretation of an issue, commonly used in news, politics, and business, as in 見解を示す (to express one's view) and 見解が分かれる (opinions are divided).",
        components: [
          { kanji: "見", meaning: "Look" },
          { kanji: "解", meaning: "Break into parts" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1086,
        wordRuby: "打{う}ち解{と}ける",
        meaning: "To open up to someone・To become friendly・To drop one's guard・To hit it off",
        info: "A compound intransitive ichidan verb meaning to relax emotional barriers and speak freely and warmly with someone you were previously shy or formal around, as in すぐに打ち解ける (to hit it off right away).",
        components: [
          { kanji: "打つ", meaning: "Hit" },
          { kanji: "解ける", meaning: "Solve" }
        ],
        example: "",
        exampleMeaning: ""
      }
    ],
  },
  "Unrelated kanji words" : {
    meaning: "",
    words: [
      {
        id: 1087,
        wordRuby: "あいにく",
        meaning: "Unfortunately・Unluckily・Regrettably",
        info: "An adverb and na-adjective used politely when declining a request or reporting an inconvenient fact, commonly seen in あいにくの雨 (unfortunate rain) and あいにく席を外しております (unfortunately they are away from their desk).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1088,
        wordRuby: "あくまで",
        meaning: "Just・Only・Strictly・To the very end・Persistently",
        info: "An adverb meaning strictly within a certain limit (あくまで予定 just a plan / あくまで個人的な意見 strictly a personal opinion), and can also mean stubbornly persisting to the very end (あくまで戦う to fight to the bitter end).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1089,
        wordRuby: "欺{あざむ}く",
        meaning: "To deceive・To delude・To trick・To cheat",
        info: "A formal transitive godan verb meaning to cleverly mislead or betray someone's trust, often carrying a heavier, more literary tone than 騙す, as in 世間を欺く (to deceive the public) and 目を欺く (to fool the eye).",
        components: [
          { kanji: "欺", meaning: "Deceive" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1090,
        wordRuby: "あたかも",
        meaning: "As though・As if・Just like",
        info: "A formal, literary adverb used to liken a situation to something it is not, almost always paired with ～かのように or ～ごとし at the end of the clause, as in あたかも自分のことのように喜ぶ (to rejoice as if it were about oneself).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1091,
        wordRuby: "侮{あなど}る",
        meaning: "To underestimate・To look down on・To make light of・To despise",
        info: "A transitive godan verb meaning to treat an opponent, danger, or task as weaker or easier than it truly is, commonly seen in 敵を侮る (to underestimate the enemy) and 侮れない (cannot be underestimated).",
        components: [
          { kanji: "侮", meaning: "Despise" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1092,
        wordRuby: "あやふやな",
        meaning: "Vague・Ambiguous・Indefinite・Shaky",
        info: "A na-adjective describing memories, answers, promises, or plans that are unclear, unreliable, or noncommittal, commonly seen in あやふやな返事 (a vague reply) and 記憶があやふやだ (one's memory is hazy).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1093,
        wordRuby: "粗{あら}い",
        meaning: "Rough・Crude・Coarse・Sloppy",
        info: "An i-adjective describing coarse texture or grain (網目が粗い coarse mesh), as well as sloppy, unrefined work or rough brushwork (作りが粗い poorly made). Distinct from 荒い, which emphasizes wildness or violence.",
        components: [
          { kanji: "粗", meaning: "Coarse" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1094,
        wordRuby: "あらかじめ",
        meaning: "In advance・Beforehand・Previously",
        info: "A formal adverb equivalent to 事前に, commonly used in business emails, notices, and instructions, as in あらかじめご了承ください (thank you for your understanding in advance) and あらかじめ予約する (to book in advance).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1095,
        wordRuby: "ありきたりな",
        meaning: "Ordinary・Commonplace・Run-of-the-mill・Cliche",
        info: "A na-adjective describing ideas, stories, expressions, or designs that lack originality because they have been seen or heard many times before, as in ありきたりな言葉 (cliche words) and ありきたりな展開 (a predictable plot).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1096,
        wordRuby: "ありのまま",
        meaning: "As it is・As things really are・Unvarnished・True",
        info: "A noun and adverb describing truth, feelings, or facts exactly as they exist without exaggeration or concealment, commonly seen in ありのままの姿 (one's true self) and ありのままを話す (to tell the plain truth).",
        components: [
          { kanji: "ある", meaning: "Exist" },
          { kanji: "まま", meaning: "As it is" },
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1097,
        wordRuby: "いかに",
        meaning: "How・In what way・No matter how",
        info: "A formal adverb used to ask how something is done or to emphasize degree in clauses like いかに重要か (how important it is) and いかに努力しても (no matter how hard one tries).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1098,
        wordRuby: "いかにも",
        meaning: "Obviously・Indeed・Just as expected・Truly・Fittingly",
        info: "An adverb expressing strong agreement or that something looks completely typical of its kind, as in いかにも彼らしい (just like him) and いかにもおいしそうな料理 (food that looks genuinely delicious).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1099,
        wordRuby: "憤{いきどお}る",
        meaning: "To be outraged・To be indignant・To feel resentful",
        info: "An intransitive godan verb expressing deep, righteous anger over injustice, rudeness, or betrayal, as in 不正に憤る (to feel indignant at injustice).",
        components: [
          { kanji: "憤", meaning: "Anger" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1100,
        wordRuby: "いきなり",
        meaning: "Suddenly・Abruptly・All at once・Without warning",
        info: "A colloquial adverb describing an action or event that happens out of nowhere without preparation, as in いきなり質問する (to ask a question out of the blue).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1101,
        wordRuby: "至{いた}る",
        meaning: "To arrive at・To reach・To lead to・To result in",
        info: "A formal intransitive godan verb indicating reaching a destination, conclusion, or extreme state, commonly seen in 結論に至る (to reach a conclusion) and 隅々に至るまで (down to every corner).",
        components: [
          { kanji: "至", meaning: "Reach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1102,
        wordRuby: "いたわる",
        meaning: "To care for・To show affection・To be tender toward・To treat gently",
        info: "A transitive godan verb meaning to treat someone who is tired, sick, elderly, or injured with gentleness and consideration, as in 体をいたわる (to take care of one's body).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1103,
        wordRuby: "営{いとな}む",
        meaning: "To live・To run・To operate・To conduct・To lead",
        info: "A formal transitive godan verb used for running a business, shop, or farm (店を営む), as well as carrying out ceremonies or a life (生活を営む to lead a life).",
        components: [
          { kanji: "営", meaning: "Business" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1104,
        wordRuby: "否{いな}めない",
        meaning: "Undeniable・Cannot be denied・Hard to dispute",
        info: "A fixed negative expression used in formal speech and writing to admit an uncomfortable or obvious fact, as in 事実であることは否めない (it cannot be denied that it is a fact).",
        components: [
          { kanji: "否む", meaning: "Refuse" },
          { kanji: "ない", meaning: "Not" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1105,
        wordRuby: "稲{いね}",
        meaning: "Rice plant・Rice stalk",
        info: "Refers to the cultivated rice plant growing in paddies before harvest, distinguished from 米 (hulled/uncooked rice grains) and ご飯 (cooked rice), as in 稲を刈る (to harvest rice).",
        components: [
          { kanji: "稲", meaning: "Rice plant" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1106,
        wordRuby: "戒{いまし}める",
        meaning: "To discipline・To warn・To admonish・To caution",
        info: "A transitive ichidan verb meaning to give a serious warning or moral advice to prevent mistakes or misconduct, as in 軽率な行動を戒める (to caution against rash actions).",
        components: [
          { kanji: "戒", meaning: "Warn" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1107,
        wordRuby: "いまひとつ",
        meaning: "Not quite・Not really・Lacking・Unsatisfactory",
        info: "An adverb and na-adjective expressing that something falls slightly short of expectations or is missing that final touch, as in いまひとつピンとこない (it doesn't quite click) and 調子がいまひとつだ (not feeling quite at one's best).",
        components: [
          { kanji: "いま", meaning: "Now" },
          { kanji: "ひとつ", meaning: "One" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1108,
        wordRuby: "いわば",
        meaning: "So to speak・As it were・In a way",
        info: "An adverb used to introduce a figurative comparison or metaphor to explain an abstract concept more vividly, as in 彼はいわばチームの心臓だ (he is, so to speak, the heart of the team).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1109,
        wordRuby: "いわゆる",
        meaning: "So-called・What is called・As is commonly known",
        info: "A pre-noun adjectival referring to a term, concept, or phenomenon that is generally labeled a certain way by society, as in いわゆる現代病 (so-called modern-day illnesses).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1110,
        wordRuby: "うずうず",
        connector: "する",
        meaning: "Itching to・Restless・Eagerly impatient",
        info: "An onomatopoeic adverb and suru-verb describing the restless feeling of being eager to start doing something, as in 早く話したくてうずうずする (itching to tell someone right away).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1111,
        wordRuby: "うなる",
        meaning: "To groan・To moan・To roar・To hum with admiration",
        info: "An intransitive godan verb meaning to let out a low sound from pain or frustration (痛みでうなる), and figuratively to be deeply impressed by something brilliant (思わずうなるほどの名作 a masterpiece that makes you marvel).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1112,
        wordRuby: "羨{うらや}ましい",
        meaning: "Envious・Jealous・Enviable",
        info: "An i-adjective describing the feeling of wishing you had someone else's luck, talent, or circumstances, commonly seen in 羨ましい限りだ (truly enviable) and 彼が羨ましい (I envy him).",
        components: [
          { kanji: "羨", meaning: "Envy" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1113,
        wordRuby: "円{えん}滑{かつ}な",
        meaning: "Smooth・Harmonious・Frictionless・Well-oiled",
        info: "A formal na-adjective describing relationships, communication, negotiations, or operations progressing smoothly without conflict or trouble, as in 円滑なコミュニケーション (smooth communication) and 円滑に進める (to carry out smoothly).",
        components: [
          { kanji: "円", meaning: "Circle" },
          { kanji: "滑", meaning: "Slip" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1114,
        wordRuby: "惜{お}しい",
        meaning: "Regrettable・Too bad・Close・Too valuable to waste",
        info: "An i-adjective expressing regret over a missed opportunity or narrow defeat (あと少しで勝てたのに惜しい so close to winning, what a shame), as well as reluctance to waste or part with something precious (捨てるのは惜しい too good to throw away / 時間が惜しい time is too precious to waste).",
        components: [
          { kanji: "惜", meaning: "Regret" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1115,
        wordRuby: "陥{おちい}る",
        meaning: "To fall into・To lapse into・To be trapped in",
        info: "A formal intransitive godan verb meaning to fall into a negative or undesirable state such as confusion, debt, a slump, or a trap, as in パニックに陥る (to fall into a panic) and スランプに陥る (to fall into a slump).",
        components: [
          { kanji: "陥", meaning: "Collapse" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1116,
        wordRuby: "おどおど",
        meaning: "Timidly・Nervously・Cowering・Frightenedly",
        connector: "する",
        info: "An onomatopoeic adverb and suru-verb describing someone acting shy, fearful, or unsure of themselves around others, as in おどおどしながら話す (to speak timidly).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1117,
        wordRuby: "おろそかな",
        meaning: "Neglectful・Remiss・Sloppy・Careless",
        info: "A na-adjective describing failing to give proper attention, care, or effort to something important, commonly seen in 勉強をおろそかにする (to neglect one's studies) and 健康管理をおろそかにする (to neglect one's health).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1118,
        wordRuby: "省{かえり}みる",
        meaning: "To reflect upon・To look back on・To examine oneself",
        info: "A formal transitive ichidan verb meaning to objectively review one's past actions, mistakes, or behavior for self-improvement, as in 過去の行いを省みる (to reflect on one's past deeds) and 我が身を省みる (to examine oneself).",
        components: [
          { kanji: "省", meaning: "Reflect" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1119,
        wordRuby: "掲{かか}げる",
        meaning: "To put up・To hold up as a goal・To display",
        info: "A transitive ichidan verb meaning to raise or display a flag, sign, or banner (旗を掲げる), and figuratively to set forth a slogan, ideal, or target (高い目標を掲げる to set a high goal).",
        components: [
          { kanji: "掲", meaning: "Display" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1120,
        wordRuby: "かくして",
        meaning: "Thus・In this way・And so",
        info: "A formal, literary conjunction used to introduce the result or next development following previously described events, commonly seen in narratives and essays, as in かくして計画は成功した (thus the plan succeeded).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1121,
        wordRuby: "かさむ",
        meaning: "To mount up・To pile up・To increase・To become bulky",
        info: "An intransitive godan verb describing expenses, debts, work, or luggage growing larger and heavier over time, commonly seen in 出費がかさむ (expenses mount up) and 荷物がかさむ (luggage becomes bulky).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1122,
        wordRuby: "化{か}石{せき}",
        meaning: "Fossil・Petrified remains",
        info: "Refers to the preserved remains or traces of ancient organisms turned to stone, and figuratively to outdated ideas or equipment, as in 恐竜の化石 (dinosaur fossil) and 化石燃料 (fossil fuel).",
        components: [
          { kanji: "化", meaning: "Transform" },
          { kanji: "石", meaning: "Stone" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1123,
        wordRuby: "かたくなな",
        meaning: "Stubborn・Obstinate・Unyielding・Rigid",
        info: "A na-adjective describing someone who refuses to change their attitude, opinion, or stance even when persuaded or presented with facts, as in かたくなに拒む (to stubbornly refuse) and かたくなな態度 (an unyielding attitude).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1124,
        wordRuby: "堅{かた}苦{くる}しい",
        meaning: "Stiff・Overly formal",
        info: "An i-adjective describing an atmosphere, speech, writing style, or person that feels overly formal, strict, and hard to relax around, as in 堅苦しい挨拶 (a stiff greeting) and 堅苦しい雰囲気 (a rigid atmosphere).",
        components: [
          { kanji: "堅い", meaning: "Hard" },
          { kanji: "苦しい", meaning: "Painful" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1125,
        wordRuby: "かて",
        meaning: "Stepping stone・Sustenance・Food for thought・Fuel",
        info: "Literally means food or provisions, and is widely used figuratively for experiences, hardships, or memories that nourish personal growth and motivate future effort, as in 将来のかてにする (to make it a stepping stone for the future).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1126,
        wordRuby: "かなう",
        meaning: "To be a match for・To rival・To come true・To be fulfilled",
        info: "An intransitive godan verb meaning to measure up to or compete with someone (彼にはかなわない I am no match for him), and when written with 叶う, to be fulfilled or granted (夢がかなう a dream comes true).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1127,
        wordRuby: "金{かな}づち",
        meaning: "Hammer・Poor swimmer",
        info: "Refers literally to a metal hammer (金づちで釘を打つ to drive a nail with a hammer), and idiomatically to someone who cannot swim at all and sinks like a hammer, as in 私は金づちだ (I can't swim a stroke).",
        components: [
          { kanji: "金", meaning: "Metal" },
          { kanji: "づち", meaning: "Hammer" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1128,
        wordRuby: "かねがね",
        meaning: "For a long time・All along・Previously",
        info: "A formal adverb often used in polite or business speech to express that one has heard about, admired, or wished something for quite some time, as in かねがねお噂は伺っております (I have long heard good things about you).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1129,
        wordRuby: "かばう",
        meaning: "To cover for・To defend・To protect・To shield",
        info: "A transitive godan verb meaning to shield someone from blame, criticism, or physical harm, or to favor an injured body part, as in 友達をかばう (to defend a friend) and 痛い足をかばう (to favor a sore leg).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1130,
        wordRuby: "貨{か}幣{へい}",
        meaning: "Currency・Coinage・Money",
        info: "A formal noun referring to currency in general, especially metal coins or a nation's monetary system, commonly seen in 貨幣価値 (value of currency) and 貨幣制度 (monetary system).",
        components: [
          { kanji: "貨", meaning: "Currency" },
          { kanji: "幣", meaning: "Currency" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1131,
        wordRuby: "絡{から}む",
        meaning: "To get entangled・To be involved with・To pick a fight",
        info: "An intransitive godan verb meaning to wrap around or tangle (糸が絡む), to be closely connected to a situation (利害が絡む), or colloquially to pester or pick a fight with someone (酔っぱらいに絡まれる).",
        components: [
          { kanji: "絡", meaning: "Tangle" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1132,
        wordRuby: "関{かん}係{けい}性{せい}",
        meaning: "Relationship・Connection・Correlation",
        info: "A formal noun referring to the nature, quality, or interrelation between people, concepts, or variables, as in 二人の関係性 (the dynamic between the two) and 因果関係性 (causal relationship).",
        components: [
          { kanji: "関係", meaning: "Relationship" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1133,
        wordRuby: "歓{かん}声{せい}",
        meaning: "Cheer・Shout of joy・Exultation",
        info: "Refers to loud cheers or cries of delight erupted by a crowd at a concert, sports game, or celebration, commonly seen in 歓声が上がる (cheers erupt) and 歓声を浴びる (to be showered with cheers).",
        components: [
          { kanji: "歓", meaning: "Delight" },
          { kanji: "声", meaning: "Voice" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1134,
        wordRuby: "館{かん}長{ちょう}",
        meaning: "Director・Head・Chief of a facility",
        info: "Refers to the top administrator or director of a public or cultural building such as a museum, library, aquarium, or inn, as in 図書館長 (library director) and 美術館長 (museum director).",
        components: [
          { kanji: "館", meaning: "Building" },
          { kanji: "長", meaning: "Head" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1135,
        wordRuby: "木{き}々{ぎ}",
        meaning: "Trees・Many trees",
        info: "The reduplicated plural form of 木 emphasizing a dense or scenic collection of trees, as in 木々が色づく (the trees turn autumn colors) and 森の木々 (the trees of the forest).",
        components: [
          { kanji: "木", meaning: "Tree" },
          { kanji: "々", meaning: "Iteration mark" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1136,
        wordRuby: "ぎくしゃく",
        meaning: "Awkward・Strained・Jerky・Uneasy",
        connector: "する",
        info: "An onomatopoeic adverb and suru-verb describing an awkward, tense, or strained interpersonal relationship, or jerky physical movement, as in 人間関係がぎくしゃくする (relationships become strained).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1137,
        wordRuby: "喜{き}劇{げき}",
        meaning: "Comedy・Comic play",
        info: "Refers to a humorous theatrical play, film, or funny real-life situation, directly contrasted with 悲劇 (tragedy), as in 喜劇役者 (comic actor) and 喜劇映画 (comedy film).",
        components: [
          { kanji: "喜", meaning: "Joy" },
          { kanji: "劇", meaning: "Drama" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1138,
        wordRuby: "ぎこちない",
        meaning: "Awkward・Stiff・Clumsy・Unnatural",
        info: "An i-adjective describing speech, smiles, movements, or interactions that feel stiff, unnatural, or lacking ease, commonly seen in ぎこちない笑顔 (a stiff smile) and 動きがぎこちない (movements are awkward).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1139,
        wordRuby: "兆{きざ}し",
        meaning: "Sign・Omen・Indication・Symptom",
        info: "A formal noun referring to an early hint or foreshadowing of an upcoming change, trend, or event, commonly seen in 回復の兆し (signs of recovery) and 好転の兆し (signs of improvement).",
        components: [
          { kanji: "兆", meaning: "Sign" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1140,
        wordRuby: "犠{ぎ}牲{せい}",
        meaning: "Sacrifice・Victim・Casualty",
        info: "A formal noun referring to giving up something valuable for a greater cause or suffering loss due to an accident or conflict, as in 犠牲を払う (to make a sacrifice) and 犠牲者 (victim/casualty).",
        components: [
          { kanji: "犠", meaning: "Sacrifice" },
          { kanji: "牲", meaning: "Offering" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1141,
        wordRuby: "きっかり",
        meaning: "Exactly・Precisely・Sharp",
        info: "An adverb indicating an exact time, duration, or numerical amount with zero excess or shortage, as in 3時きっかり (3 o'clock sharp) and 1万円きっかり (exactly 10,000 yen).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1142,
        wordRuby: "きりがない",
        meaning: "Endless・Never-ending・Have no limit",
        info: "An expression used when something goes on infinitely without a natural stopping point, often with a nuance of exasperation, as in 言い出したらきりがない (if you start talking about it, there's no end).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1143,
        wordRuby: "具{ぐ}",
        meaning: "Ingredient・Filling・Topping",
        info: "Refers to the solid ingredients or fillings inside a dish such as soup, rice balls, sandwiches, or ramen, as in おにぎりの具 (rice ball filling) and 具だくさんの味噌汁 (miso soup packed with ingredients).",
        components: [
          { kanji: "具", meaning: "Supplies" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1144,
        wordRuby: "くぎ",
        meaning: "Nail",
        info: "Refers to a thin metal spike driven into wood or walls to fasten things together (くぎを打つ to hammer a nail), and also appears in the idiom くぎを刺す (to give a strict warning in advance).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1145,
        wordRuby: "くじける",
        meaning: "To lose heart・To be discouraged・To give up",
        info: "An intransitive ichidan verb describing one's spirit, motivation, or determination breaking under hardship or failure, as in 失敗にくじける (to be discouraged by failure) and くじけずに頑張る (to keep trying without losing heart).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1146,
        wordRuby: "ぐずぐず",
        meaning: "Hesitating・Slowly・Tardily・Dilly-dallying",
        connector: "する",
        info: "An onomatopoeic adverb and suru-verb describing someone stalling, hesitating, or moving sluggishly when they should act promptly, as in ぐずぐずしないで早く行く (stop stalling and go quickly).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1147,
        wordRuby: "砕{くだ}ける",
        meaning: "To break into pieces・To shatter・To smash・To become informal・To become friendly",
        info: "An intransitive ichidan verb meaning to shatter physically (ガラスが砕ける), and figuratively for speech, writing, or a person's manner to become relaxed and casual, as in 砕けた表現 (casual expression).",
        components: [
          { kanji: "砕", meaning: "Shatter" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1148,
        wordRuby: "くだらない",
        meaning: "Silly・Pointless・Ridiculous・Trivial・Worthless",
        info: "An i-adjective describing something foolish, meaningless, or a waste of time, commonly seen in くだらない話 (silly talk) and くだらないことでケンカする (to argue over trivial things).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1149,
        wordRuby: "愚{ぐ}痴{ち}",
        meaning: "Grumble・Complaint・Whining",
        info: "Refers to pointless complaints or venting about things that cannot easily be changed, commonly seen in 愚痴をこぼす (to grumble/complain) and 愚痴を聞く (to listen to someone vent).",
        components: [
          { kanji: "愚", meaning: "Foolish" },
          { kanji: "痴", meaning: "Stupid" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1150,
        wordRuby: "覆{くつがえ}す",
        meaning: "To overturn・To capsize・To reverse・To refute",
        info: "A formal transitive godan verb meaning to turn something upside down physically (船を覆す), or figuratively to completely reverse a verdict, theory, or expectation, as in 常識を覆す (to overturn common sense).",
        components: [
          { kanji: "覆", meaning: "Cover" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1151,
        wordRuby: "くっきり",
        meaning: "Clearly・Distinctly・Sharply・Crisply",
        info: "An onomatopoeic adverb describing outlines, colors, memories, or images standing out with sharp contrast and clarity, as in 輪郭がくっきり見える (the outline is clearly visible).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1152,
        wordRuby: "ぐったり",
        connector: "と",
        meaning: "Completely exhausted・Limp・Completely worn out",
        info: "An onomatopoeic adverb and suru-verb describing the state of being drained of energy and physically limp from fatigue, heat, or illness, as in 暑さでぐったりする (to be wiped out by the heat).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1153,
        wordRuby: "ぐっと",
        meaning: "Sharply・Dramatically・Deeply・With a gulp・Firmly",
        info: "An onomatopoeic adverb expressing a sudden, notable change in degree (値段がぐっと下がる prices drop sharply), emotional impact (胸にぐっとくる hits right in the heart), or holding back (ぐっとこらえる).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1154,
        wordRuby: "くつろぐ",
        meaning: "To relax・To feel at home・To unwind",
        info: "An intransitive godan verb meaning to sit back and rest comfortably in a cozy environment without tension, commonly seen in 家でくつろぐ (to relax at home) and どうぞおくつろぎください (please make yourself comfortable).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1155,
        wordRuby: "悔{く}やむ",
        meaning: "To regret・To mourn・To lament・To feel remorse",
        info: "A formal transitive godan verb meaning to feel deep regret over a past mistake or missed opportunity (失敗を悔やむ), as well as to mourn someone's death (死を悔やむ).",
        components: [
          { kanji: "悔", meaning: "Regret" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1156,
        wordRuby: "企{くわだ}てる",
        meaning: "To plan・To plot・To scheme・To attempt",
        info: "A formal transitive ichidan verb meaning to devise a plan or scheme, often carrying a secretive or mischievous nuance, as in 脱出を企てる (to plot an escape) and 新事業を企てる (to plan a new venture).",
        components: [
          { kanji: "企", meaning: "Plan" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1157,
        wordRuby: "系{けい}統{とう}",
        meaning: "System・Lineage・Descent・Group・Strain",
        info: "A formal noun referring to an organized network, route, or hereditary lineage, commonly seen in 神経系統 (nervous system), バス系統 (bus route), and 似た系統のデザイン (a similar style/line of design).",
        components: [
          { kanji: "系", meaning: "Lineage" },
          { kanji: "統", meaning: "Overall" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1158,
        wordRuby: "獣{けもの}",
        meaning: "Beast・Wild animal・Brute",
        info: "Refers to four-legged wild animals or beasts, often used in literary or dramatic contexts, as in 獣道 (animal trail) and 野生の獣 (wild beast).",
        components: [
          { kanji: "獣", meaning: "Beast" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1159,
        wordRuby: "権{けん}威{い}",
        meaning: "Authority・Power・Prestige・Leading expert",
        info: "A formal noun referring to institutional power and prestige, or a highly respected specialist in a field, commonly seen in 権威がある (to have authority) and 医学界の権威 (an authority in medicine).",
        components: [
          { kanji: "権", meaning: "Authority" },
          { kanji: "威", meaning: "Intimidate" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1160,
        wordRuby: "高{こう}騰{とう}",
        meaning: "Soaring・Spiking・Steep price rise",
        connector: "する",
        info: "A formal noun and suru-verb used in economics and news to describe prices, costs, or stocks surging sharply, commonly seen in 原油価格の高騰 (soaring crude oil prices) and 物価が高騰する (prices spike).",
        components: [
          { kanji: "高", meaning: "High" },
          { kanji: "騰", meaning: "Soar" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1161,
        wordRuby: "購{こう}買{ばい}",
        meaning: "Purchasing・Buying・Procurement",
        connector: "する",
        info: "A formal business and economic noun and suru-verb referring to buying goods or services, commonly seen in 購買意欲 (desire to purchase), 購買力 (purchasing power), and 購買部 (purchasing department).",
        components: [
          { kanji: "購", meaning: "Buy" },
          { kanji: "買", meaning: "Buy" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1162,
        wordRuby: "枯{こ}渇{かつ}",
        meaning: "Run out of・Drying up・Depletion・Exhaustion・Running dry",
        connector: "する",
        info: "A formal noun and suru-verb referring to water, resources, funds, or creative ideas running completely dry, commonly seen in 資源が枯渇する (resources are depleted) and アイデアの枯渇 (running out of ideas).",
        components: [
          { kanji: "枯", meaning: "Wither" },
          { kanji: "渇", meaning: "Thirst" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1163,
        wordRuby: "ごく",
        meaning: "Very・Extremely・Quite",
        info: "A formal adverb equivalent to 非常に or とても, placed directly before adjectives or adverbs to emphasize degree, as in ごくわずか (very little), ごく普通 (completely ordinary), and ごく一部 (only a tiny part).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1164,
        wordRuby: "志{こころざし}",
        meaning: "Aspiration・Ambition・Resolve・Will・Goodwill",
        info: "A formal, noble noun referring to a lofty life goal, determination, or heartfelt intention, commonly seen in 高い志を持つ (to hold high aspirations) and 志を同じくする (to share the same ideals).",
        components: [
          { kanji: "志", meaning: "Intention" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1165,
        wordRuby: "こじれる",
        meaning: "To get complicated・To worsen・To drag on・To turn sour",
        info: "An intransitive ichidan verb describing negotiations, relationships, disputes, or illnesses becoming tangled, difficult to resolve, or worse over time, as in 問題がこじれる (the problem gets complicated).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1166,
        wordRuby: "こつこつ",
        meaning: "Steadily・Tirelessly・Diligently・Tap-tap",
        connector: "と",
        info: "An onomatopoeic adverb describing making consistent, patient effort bit by bit over time (こつこつ勉強する to study steadily), as well as the light tapping sound of heels or knocking.",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1167,
        wordRuby: "こなす",
        meaning: "To handle efficiently・To digest・To master・To get through",
        info: "A transitive godan verb meaning to skillfully manage or complete a large volume of tasks (仕事をこなす to handle work smoothly), as well as to master a skill or language (日本語を使いこなす to command Japanese fluently).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1168,
        wordRuby: "ごまかす",
        meaning: "To cover up・To fudge・To deceive・To brush off・To cheat",
        info: "A transitive godan verb meaning to conceal a mistake, hide one's true feelings, or manipulate numbers to avoid blame, as in 嘘をごまかす (to cover up a lie) and 笑ってごまかす (to laugh it off).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1169,
        wordRuby: "細{こま}やかな",
        meaning: "Attentive・Thoughtful・Delicate・Fine・Warm",
        info: "A na-adjective describing careful, warm-hearted attention to detail, feelings, or hospitality, commonly seen in 細やかな気配り (thoughtful attentiveness) and 細やかな配慮 (delicate consideration).",
        components: [
          { kanji: "細", meaning: "Fine" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1170,
        wordRuby: "凝{こ}る",
        meaning: "To be elaborate・To be absorbed in・To obsess over・To become stiff",
        info: "An intransitive godan verb meaning for muscles to stiffen (肩が凝る stiff shoulders), as well as to devote intense effort and passion to a hobby or detail (料理に凝る to be passionate about cooking).",
        components: [
          { kanji: "凝", meaning: "Congeal" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1171,
        wordRuby: "最{さい}優{ゆう}先{せん}",
        meaning: "Top priority・Highest priority",
        connector: "する",
        info: "A noun and suru-verb referring to the single most important task or matter that must be addressed before anything else, commonly seen in 安全を最優先する (to put safety first) and 最優先事項 (top priority item).",
        components: [
          { kanji: "最", meaning: "Utmost" },
          { kanji: "優先", meaning: "Priority" },
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1172,
        wordRuby: "さえる",
        meaning: "To be wide awake・To be clear・To be sharp・To be lucid",
        info: "An intransitive ichidan verb describing the mind, sky, colors, or wits being crisp and sharp (頭がさえる one's mind is sharp / 空がさえわたる the sky is crystal clear), and commonly used for being completely alert or unable to sleep (目がさえる to become wide awake).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1173,
        wordRuby: "さかのぼる",
        meaning: "To go back in time・To trace back・To go upstream・To apply retroactively",
        info: "An intransitive godan verb meaning to move against a river's current (川をさかのぼる), or figuratively to trace history or records backward (歴史をさかのぼる to trace back through history).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1174,
        wordRuby: "柵{さく}",
        meaning: "Fence・Railing・Paling",
        info: "Refers to a barrier made of wooden posts, metal bars, or wire built to enclose an area or keep people and animals out, commonly seen in 柵を越える (to climb over a fence) and 牧場の柵 (ranch fence).",
        components: [
          { kanji: "柵", meaning: "Fence" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1175,
        wordRuby: "ささいな",
        meaning: "Minor・Trivial・Trifling・Insignificant",
        info: "A na-adjective describing very small mistakes, disagreements, or matters that are hardly worth worrying about, commonly seen in ささいなミス (a minor mistake) and ささいなことでケンカする (to argue over something trivial).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1176,
        wordRuby: "さすが",
        meaning: "As expected of・True to one's reputation・Impressive",
        info: "An adverb and na-adjective expressing genuine admiration when someone lives up to their reputation or skill, as in さすがプロだ (as expected of a pro) and さすがにうまい (impressive as always).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1177,
        wordRuby: "さすがに",
        meaning: "Even so・Even for・As one might expect・Understandably・Truly",
        info: "An adverb acknowledging that even under exceptional circumstances, a limit has been reached or a reaction is completely natural, as in さすがに疲れた (even I am tired now) and さすがにそれは無理だ (that really is impossible).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1178,
        wordRuby: "さっぱり",
        meaning: "Light and refreshing・Clean・Not at all・Completely",
        connector: "と・する",
        info: "An onomatopoeic adverb meaning refreshed and clean (シャワーを浴びてさっぱりした), light and non-greasy in flavor (さっぱりした味), or paired with negative verbs to mean not at all (さっぱりわからない have no idea).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1179,
        wordRuby: "諭{さと}す",
        meaning: "To reason with・To counsel gently・To persuade",
        info: "A formal transitive godan verb meaning to calmly and kindly guide someone to understand their mistake or what is right without yelling, as in 子どもを諭す (to gently reason with a child).",
        components: [
          { kanji: "諭", meaning: "Admonish" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1180,
        wordRuby: "山{さん}岳{がく}",
        meaning: "Mountains・Mountain range・Alpine",
        info: "A formal noun referring to rugged mountains and mountain ranges in general, commonly used in compounds such as 山岳地帯 (mountainous region), 山岳部 (mountaineering club), and 山岳救助 (mountain rescue).",
        components: [
          { kanji: "山", meaning: "Mountain" },
          { kanji: "岳", meaning: "Peak" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1181,
        wordRuby: "しかしながら",
        meaning: "However・Nevertheless・Nonetheless",
        info: "A formal, written conjunction equivalent to しかし or けれども, frequently used in essays, business emails, and official statements to introduce a contrasting point.",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1182,
        wordRuby: "しきたり",
        meaning: "Custom・Tradition・Convention・Established practice",
        info: "Refers to long-standing social customs, family rules, or local traditions passed down through generations, commonly seen in 古いしきたり (old traditions) and しきたりに従う (to follow custom).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1183,
        wordRuby: "じきに",
        meaning: "Soon・Before long・Presently",
        info: "An adverb indicating that something will happen in the very near future, similar in meaning to もうすぐ or まもなく, as in じきに雨がやむだろう (the rain will probably stop soon).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1184,
        wordRuby: "慕{した}う",
        meaning: "To look up to・To yearn for・To adore・To cherish",
        info: "A transitive godan verb expressing deep affection, admiration, or longing for a mentor, parent, or loved one, as in 先生を慕う (to look up to a teacher) and 亡き母を慕う (to long for one's late mother).",
        components: [
          { kanji: "慕", meaning: "Admire" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1185,
        wordRuby: "したがって",
        meaning: "Therefore・Consequently・Accordingly・Thus",
        info: "A formal logical conjunction used in writing, presentations, and news to introduce a conclusion drawn directly from the preceding reason or fact.",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1186,
        wordRuby: "脂{し}肪{ぼう}",
        meaning: "Fat・Body fat・Grease・Adipose",
        info: "Refers to biological fat stored in the body or found in food, commonly seen in 体脂肪 (body fat), 内臓脂肪 (visceral fat), and 脂肪を燃やす (to burn fat).",
        components: [
          { kanji: "脂", meaning: "Fat" },
          { kanji: "肪", meaning: "Fat" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1187,
        wordRuby: "謝{しゃ}罪{ざい}",
        meaning: "Apology・Apologizing",
        info: "A formal noun and suru-verb referring to formally apologizing for a mistake, misconduct, or inconvenience, commonly seen in 謝罪会見 (apology press conference) and 心より謝罪する (to apologize sincerely).",
        components: [
          { kanji: "謝", meaning: "Apologize" },
          { kanji: "罪", meaning: "Guilt" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1188,
        wordRuby: "終{しゅう}始{し}",
        meaning: "From beginning to end・Throughout・All along",
        info: "A formal noun and adverb meaning continuously from start to finish, as in 終始無言だった (remained silent the entire time) and 終始一貫して (consistently from beginning to end).",
        components: [
          { kanji: "終", meaning: "End" },
          { kanji: "始", meaning: "Begin" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1189,
        wordRuby: "柔{じゅう}軟{なん}性{せい}",
        meaning: "Flexibility・Adaptability・Suppleness",
        info: "Refers both to physical flexibility (体の柔軟性) and the mental or organizational ability to adapt smoothly to changing situations, as in 柔軟性がある (to be flexible) and 柔軟性に富む (to be highly adaptable).",
        components: [
          { kanji: "柔軟", meaning: "Flexible" },
          { kanji: "性", meaning: "Nature" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1190,
        wordRuby: "趣{しゅ}旨{し}",
        meaning: "Main point・Purpose・Intent",
        info: "A formal noun referring to the core meaning, aim, or underlying intention of a speech, policy, rule, or event, commonly seen in 趣旨を説明する (to explain the purpose) and 趣旨に賛同する (to agree with the intent).",
        components: [
          { kanji: "趣", meaning: "Interest" },
          { kanji: "旨", meaning: "Intention" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1191,
        wordRuby: "純{じゅん}粋{すい}な",
        meaning: "Pure・Genuine・Innocent・Unadulterated",
        info: "A na-adjective describing feelings, motives, or substances free from impurities or ulterior motives, commonly seen in 純粋な気持ち (pure feelings) and 純粋に楽しむ (to enjoy purely).",
        components: [
          { kanji: "純", meaning: "Pure" },
          { kanji: "粋", meaning: "Essence" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1192,
        wordRuby: "衝{しょう}撃{げき}",
        meaning: "Shock・Impact・Blow",
        info: "Refers to both physical collision impact (衝撃を吸収する to absorb shock) and intense emotional surprise or devastation, as in 衝撃を受ける (to be shocked) and 衝撃的なニュース (shocking news).",
        components: [
          { kanji: "衝", meaning: "Collide" },
          { kanji: "撃", meaning: "Strike" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1193,
        wordRuby: "称{しょう}する",
        meaning: "To call oneself・To claim to be・To pretend to be・Under the pretense of・To name",
        info: "A formal suru-verb meaning to call something by a name, or to claim a title or excuse (often with doubt or skepticism). Frequently used as と称して meaning under the pretense of, as in 病気と称して休む (to take a day off under the pretense of being sick).",
        components: [
          { kanji: "称", meaning: "Appellation" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1194,
        wordRuby: "徐{じょ}々{じょ}に",
        meaning: "Gradually・Little by little・Slowly・Steadily",
        info: "A formal adverb describing a steady, progressive change over time, similar to だんだん or 少しずつ, as in 徐々に回復する (to recover gradually) and 徐々に気温が上がる (the temperature rises gradually).",
        components: [
          { kanji: "徐", meaning: "Slow" },
          { kanji: "々", meaning: "Iteration mark" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1195,
        wordRuby: "しわざ",
        meaning: "Doing・Act・Deed・Work",
        info: "A noun referring to someone's act or deed, almost always carrying a negative nuance of mischief, blame, or wrongdoing, as in あいつのしわざだ (that's his doing) and 犯人のしわざ (the culprit's work).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1196,
        wordRuby: "巣{す}",
        meaning: "Nest・Lair・Hive・Web",
        info: "Refers to a home built by birds, insects, or animals such as a bird's nest (鳥の巣), beehive (蜂の巣), or spider web (クモの巣).",
        components: [
          { kanji: "巣", meaning: "Nest" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1197,
        wordRuby: "衰{すい}退{たい}",
        meaning: "Decline・Decay・Deterioration・Weakening",
        connector: "する",
        info: "A formal noun and suru-verb describing the gradual weakening of a civilization, economy, industry, or physical function, as in 経済が衰退する (the economy declines) and 筋力の衰退 (decline in muscle strength).",
        components: [
          { kanji: "衰", meaning: "Decline" },
          { kanji: "退", meaning: "Retreat" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1198,
        wordRuby: "すがすがしい",
        meaning: "Refreshing・Fresh・Crisp・Invigorating",
        info: "An i-adjective describing crisp morning air, a clean atmosphere, or a revitalized mood after resting or resolving a problem, as in すがすがしい朝 (a refreshing morning) and すがすがしい気分 (a refreshed feeling).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1199,
        wordRuby: "すくう",
        meaning: "To scoop up・To ladle・To skim",
        info: "A transitive godan verb meaning to lift liquid, grains, or small objects using a spoon, ladle, net, or cupped hands, as in 水を手ですくう (to scoop up water with one's hands) and スープをすくう (to ladle soup).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1200,
        wordRuby: "ずっしり",
        meaning: "Heavily・Weightily・Substantially",
        connector: "と",
        info: "An onomatopoeic adverb describing feeling a solid, noticeable weight in one's hands or stomach, as in ずっしり重い (heavily weighty) and ずっしりと手応えがある (to feel a solid heft or response).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1201,
        wordRuby: "すべすべな",
        meaning: "Smooth・Silky・Velvety",
        info: "An onomatopoeic na-adjective describing a pleasant, sleek surface texture such as soft skin or polished wood, commonly seen in すべすべな肌 (smooth skin).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1202,
        wordRuby: "澄{す}む",
        meaning: "To become clear・To become transparent・To be lucid",
        info: "An intransitive godan verb describing water, air, the sky, eyes, or a voice becoming pure, clear, and free of cloudiness or noise, as in 空気が澄んでいる (the air is crisp and clear) and 澄んだ声 (a clear voice).",
        components: [
          { kanji: "澄", meaning: "Clear" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1203,
        wordRuby: "ずれ",
        meaning: "Gap・Lag・Discrepancy・Misalignment・Shift",
        info: "A noun referring to a physical misalignment, time lag, or difference in opinion, perception, or timing, commonly seen in 意見のずれ (difference in opinion) and 時間のずれ (time lag).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1204,
        wordRuby: "せいぜい",
        meaning: "At most・At best・To the utmost",
        info: "An adverb used to emphasize a disappointing upper limit (せいぜい3人だろう at most probably three people), or sarcastically to tell someone to do their best (せいぜい頑張れ good luck trying).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1205,
        wordRuby: "ぜい沢{たく}な",
        meaning: "Luxurious・Extravagant・Lavish・Picky",
        info: "A na-adjective describing expensive, indulgent goods or lifestyles (ぜい沢な食事 a lavish meal), as well as being overly demanding or spoiled (ぜい沢な悩み a luxury problem).",
        components: [
          { kanji: "ぜい", meaning: "Excessive" },
          { kanji: "沢", meaning: "Abundance" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1206,
        wordRuby: "せっぱつまる",
        meaning: "To feel pressed・To be driven into a corner・To be desperate",
        info: "An intransitive godan verb describing a situation where a deadline is imminent or one has no room left to maneuver, commonly seen in せっぱつまった状況 (a desperate situation) and 締め切りにせっぱつまる (pressed by a deadline).",
        components: [
          { kanji: "せっぱ", meaning: "Spacer" },
          { kanji: "つまる", meaning: "Stuck" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1207,
        wordRuby: "潜{せん}伏{ぷく}",
        meaning: "Hiding・Concealment・Incubation・Lying low",
        connector: "する",
        info: "A formal noun and suru-verb referring to hiding from authorities or staying out of sight (犯人が潜伏する the culprit lies low), as well as a disease remaining dormant before symptoms appear (潜伏期間 incubation period).",
        components: [
          { kanji: "潜", meaning: "Submerge" },
          { kanji: "伏", meaning: "Face down" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1208,
        wordRuby: "捜{そう}査{さ}",
        meaning: "Criminal investigation・Investigation",
        connector: "する",
        info: "A formal noun and suru-verb used specifically for police or authorities investigating a crime to gather evidence and find a suspect, commonly seen in 警察の捜査 (police investigation) and 捜査を進める (to proceed with an investigation).",
        components: [
          { kanji: "捜", meaning: "Search" },
          { kanji: "査", meaning: "Investigate" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1209,
        wordRuby: "そこそこ",
        meaning: "Reasonably・Fairly・Decently・Moderately",
        info: "An adverb and na-adjective describing something that is passable, decent, or average without being exceptional, commonly seen in そこそこ美味しい (fairly tasty) and そこそこの結果 (a decent result).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1210,
        wordRuby: "そそる",
        meaning: "To tempt・To stimulate・To arouse・To whet",
        info: "A transitive godan verb meaning to stimulate curiosity, appetite, or desire, commonly seen in 食欲をそそる (to whet the appetite) and 興味をそそる (to pique one's curiosity).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1211,
        wordRuby: "そもそも",
        meaning: "In the first place・To begin with・Originally",
        info: "An adverb and conjunction used to return to the fundamental premise, origin, or root of a matter, often to question an assumption, as in そもそもなぜそうしたのか (why did you do that in the first place?).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1212,
        wordRuby: "耕{たがや}す",
        meaning: "To till・To plow・To cultivate",
        info: "A transitive godan verb meaning to turn and prepare soil for planting crops, commonly seen in 畑を耕す (to plow a field) and 田を耕す (to till a rice paddy).",
        components: [
          { kanji: "耕", meaning: "Till" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1213,
        wordRuby: "蓄{たくわ}える",
        meaning: "To store・To save up・To accumulate・To amass",
        info: "A transitive ichidan verb meaning to put away money, food, energy, or knowledge for future use, commonly seen in お金を蓄える (to save up money) and 知識を蓄える (to accumulate knowledge).",
        components: [
          { kanji: "蓄", meaning: "Store" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1214,
        wordRuby: "漂{ただよ}う",
        meaning: "To drift・To float・To waft・To hang in the air",
        info: "An intransitive godan verb describing objects drifting in water or air (雲が漂う), as well as scents or atmospheres filling a space (いい香りが漂う a nice aroma wafts / 不安な空気が漂う an uneasy atmosphere hangs in the air).",
        components: [
          { kanji: "漂", meaning: "Drift" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1215,
        wordRuby: "たちまち",
        meaning: "In an instant・Immediately・All of a sudden・Quickly",
        info: "An adverb describing a change or event happening remarkably fast, commonly seen in たちまち広がる (to spread in no time) and たちまち人気になる (to become popular overnight).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1216,
        wordRuby: "たどる",
        meaning: "To follow・To trace・To track・To head toward",
        info: "A transitive godan verb meaning to follow a path, clues, or memories (足跡をたどる to trace footprints / 記憶をたどる to search one's memory), or to progress toward a certain fate (悪化の一途をたどる to keep getting worse).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1217,
        wordRuby: "だます",
        meaning: "To deceive・To trick・To cheat・To fool",
        info: "A transitive godan verb meaning to deliberately mislead someone into believing something false, as in 嘘をついてだます (to deceive with a lie) and だまされたと思って (just try it and see).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1218,
        wordRuby: "賜{たまわ}る",
        meaning: "To be granted・To be bestowed・To receive (humble)・To give (respect)",
        info: "A very formal humble godan verb meaning to receive something from someone of much higher status, widely used in business correspondence and ceremonies, as in ご指導を賜る (to receive your guidance) and ご愛顧を賜り (thank you for your patronage).",
        components: [
          { kanji: "賜", meaning: "Grant" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1219,
        wordRuby: "秩{ちつ}序{じょ}",
        meaning: "Order・Public order・Discipline・System",
        info: "A formal noun referring to organized structure and rules within society or a group, commonly seen in 秩序を守る (to maintain order) and 秩序が乱れる (order breaks down).",
        components: [
          { kanji: "秩", meaning: "Regularity" },
          { kanji: "序", meaning: "Order" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1220,
        wordRuby: "仲{ちゅう}裁{さい}",
        meaning: "Arbitration・Mediation・Intervention",
        connector: "する",
        info: "A formal noun and suru-verb referring to stepping in as a neutral third party to settle a dispute or argument, commonly seen in 仲裁に入る (to step in to mediate) and 争いを仲裁する (to arbitrate a conflict).",
        components: [
          { kanji: "仲", meaning: "Fellow" },
          { kanji: "裁", meaning: "Judgment" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1221,
        wordRuby: "ちょくちょく",
        meaning: "Frequently・Often・Every now and then",
        info: "A casual adverb describing something that happens repeatedly or fairly often, similar in meaning to たびたび or しょっちゅう, as in ちょくちょく顔を出す (to drop by frequently).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1222,
        wordRuby: "ちょっとした",
        meaning: "Slight・Minor・Small・Little・Casual",
        info: "A pre-noun adjectival referring to a small mistake, casual gift, or minor event, commonly seen in ちょっとしたミス (a minor mistake) and ちょっとしたお礼 (a small token of thanks).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1223,
        wordRuby: "尽{つ}きる",
        meaning: "To be used up・To run out・To be exhausted・To come to an end",
        info: "An intransitive ichidan verb meaning for resources, strength, patience, or topics to run completely dry, commonly seen in 体力が尽きる (to run out of stamina) and 話が尽きない (to never run out of things to talk about).",
        components: [
          { kanji: "尽", meaning: "Exhaust" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1224,
        wordRuby: "つくづく",
        meaning: "Deeply・Keenly・Thoroughly・Really",
        info: "An adverb expressing deep reflection or strongly realizing something from the bottom of one's heart, commonly paired with 思う or 感じる, as in つくづく思う (to deeply feel) and つくづく嫌になる (to get thoroughly fed up).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1225,
        wordRuby: "努{つと}める",
        meaning: "To make an effort・To endeavor・To strive・To try",
        info: "An intransitive ichidan verb used with に to mean making a conscious effort toward a goal, as in 解決に努める (to strive for a resolution) and 健康維持に努める (to make an effort to stay healthy). Distinct from 勤める (to be employed at).",
        components: [
          { kanji: "努", meaning: "Toil" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1226,
        wordRuby: "つなげる",
        meaning: "To connect・To link・To tie together・To lead to",
        info: "A transitive ichidan verb meaning to physically join things together (線をつなげる to connect a wire), or figuratively to link efforts to results or people to opportunities (次のチャンスにつなげる to lead to the next opportunity).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1227,
        wordRuby: "募{つの}る",
        meaning: "To grow stronger・To intensify・To recruit・To invite",
        info: "An intransitive godan verb meaning for feelings or conditions to intensify (不安が募る anxiety grows / 寒さが募る the cold intensifies), and a transitive verb meaning to invite or solicit applications and contributions (参加者を募る to recruit participants).",
        components: [
          { kanji: "募", meaning: "Gather" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1228,
        wordRuby: "潰{つぶ}す",
        meaning: "To crush・To smash・To squash・To kill time・To bankrupt",
        info: "A transitive godan verb meaning to physically crush or flatten something (空き缶を潰す to crush an empty can), as well as figuratively to pass time (時間をつぶす to kill time) or drive a business to ruin (会社を潰す).",
        components: [
          { kanji: "潰", meaning: "Crush" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1229,
        wordRuby: "つまずく",
        meaning: "To stumble・To trip・To suffer a setback・To fail",
        info: "An intransitive godan verb meaning to catch one's foot and trip physically (石につまずく to trip on a stone), and figuratively to hit a snag or fail early in a project or career (計画の最初でつまずく to stumble at the start of a plan).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1230,
        wordRuby: "つまむ",
        meaning: "To pinch・To pick up with fingers・To nibble・To summarize",
        info: "A transitive godan verb meaning to hold or pick up something small between one's fingertips (鼻をつまむ to pinch one's nose / 豆をつまむ to pick up beans), or to eat lightly as a snack (おつまみ snacks).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1231,
        wordRuby: "貫{つらぬ}く",
        meaning: "To penetrate・To stick to・To uphold",
        info: "A formal transitive godan verb meaning to pass straight through something (矢が的を貫く an arrow pierces the target), and figuratively to maintain one's beliefs, attitude, or policy to the very end (信念を貫く to stick to one's convictions).",
        components: [
          { kanji: "貫", meaning: "Go through" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1232,
        wordRuby: "停{てい}滞{たい}",
        meaning: "Stagnation・Gridlock・Standstill・Stalling",
        connector: "する",
        info: "A formal noun and suru-verb referring to progress, traffic, air, or an economy slowing down or stopping completely, commonly seen in 経済の停滞 (economic stagnation) and 議論が停滞する (the discussion stalls).",
        components: [
          { kanji: "停", meaning: "Halt" },
          { kanji: "滞", meaning: "Delayed" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1233,
        wordRuby: "敵{てき}",
        meaning: "Enemy・Opponent・Rival・Foe",
        info: "Refers to an adversary in war, sports, business, or everyday rivalry, commonly seen in 敵を倒す (to defeat an enemy) and 敵に回す (to make an enemy of someone).",
        components: [
          { kanji: "敵", meaning: "Enemy" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1234,
        wordRuby: "てきぱき",
        meaning: "Efficiently・Promptly・Crisply",
        connector: "と",
        info: "An onomatopoeic adverb and suru-verb describing handling tasks, answering questions, or moving with swift, decisive efficiency, commonly seen in てきぱきと仕事をこなす (to handle work briskly).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1235,
        wordRuby: "てっきり",
        meaning: "Surely・Certainly・I was sure",
        info: "An adverb used when expressing a strong assumption that turned out to be completely wrong, almost always paired with ～と思った or ～かと思った, as in てっきり今日が締め切りだと思った (I was sure today was the deadline).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1236,
        wordRuby: "堂{どう}々{どう}",
        meaning: "Confidently・Dignified・Openly・Imposing・Grand",
        connector: "と",
        info: "A formal taru-adjective and adverb describing acting with bold confidence and composure (堂々と話す to speak confidently) or appearing grand and impressive (堂々とした態度 a dignified attitude).",
        components: [
          { kanji: "堂", meaning: "Hall" },
          { kanji: "々", meaning: "Iteration mark" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1237,
        wordRuby: "とがめる",
        meaning: "To blame・To reprimand・To reproach・To scold・To prick one's conscience",
        info: "A transitive ichidan verb meaning to criticize, reprimand, or question someone's wrongdoing or mistake (遅刻をとがめる to reprimand someone for being late), as well as feeling guilty (良心がとがめる one's conscience bothers them).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1238,
        wordRuby: "研{と}ぐ",
        meaning: "To sharpen・To hone・To polish・To wash rice",
        info: "A transitive godan verb meaning to sharpen blades on a whetstone (包丁を研ぐ to sharpen a kitchen knife), as well as to wash uncooked rice grains by rubbing them gently in water (米を研ぐ).",
        components: [
          { kanji: "研", meaning: "Polish" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1239,
        wordRuby: "毒{どく}",
        meaning: "Poison・Venom・Harm・Spite",
        info: "Refers literally to toxic substances that harm or kill (毒を盛る to poison), and figuratively to spiteful words or harmful habits (口に毒がある to have a sharp tongue / 目に毒だ harmful to the eyes).",
        components: [
          { kanji: "毒", meaning: "Poison" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1240,
        wordRuby: "とげ",
        meaning: "Thorn・Splinter・Spine・Bite",
        info: "Refers to sharp points on plants or wood (バラのとげ rose thorn / 指にとげが刺さる to get a splinter in one's finger), and figuratively to sharp, cutting sarcasm in speech (言葉にとげがある to have a sting in one's words).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1241,
        wordRuby: "とっさに",
        meaning: "Instinctively・At once・Instantly・On the spur of the moment・Reflexively",
        info: "An adverb describing an immediate, split-second reaction or reply without time to think, commonly seen in とっさに判断する (to make a snap judgment) and とっさに避ける (to dodge instinctively).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1242,
        wordRuby: "唱{とな}える",
        meaning: "To advocate・To chant・To recite・To put forward",
        info: "A transitive ichidan verb meaning to read aloud or chant prayers and spells (お経を唱える to chant sutras), and formally to advocate a theory, principle, or objection (反対を唱える to voice opposition / 新説を唱える to put forward a new theory).",
        components: [
          { kanji: "唱", meaning: "Sing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1243,
        wordRuby: "扉{とびら}",
        meaning: "Door・Gate・Front page・Title page",
        info: "Refers to a hinged or sliding door of a building, room, or cabinet (心の扉を開く to open one's heart), and in publishing to the title or front page of a book or chapter.",
        components: [
          { kanji: "扉", meaning: "Front door" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1244,
        wordRuby: "戸{と}惑{まど}う",
        meaning: "To be confused・To be perplexed・To be at a loss・To hesitate",
        info: "An intransitive godan verb describing feeling confused or unsure how to react in an unexpected or unfamiliar situation, commonly seen in 突然の変化に戸惑う (to be bewildered by a sudden change).",
        components: [
          { kanji: "戸", meaning: "Door" },
          { kanji: "惑う", meaning: "Confuse" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1245,
        wordRuby: "とりわけ",
        meaning: "Especially・Above all・In particular",
        info: "A formal adverb equivalent to 特に, used to single out one item or example from a group for emphasis, commonly seen in とりわけ重要だ (especially important) and とりわけ寒い (particularly cold).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1246,
        wordRuby: "どろどろ",
        connector: "な・する",
        meaning: "Muddy・Sludgy・Thick・Syrupy・Messy",
        info: "An onomatopoeic adverb, na-adjective, and suru-verb describing muddy soil, thick viscous liquids, or messy, tangled human drama and scandals, as in どろどろの道 (muddy road) and どろどろの人間関係 (messy relationships).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1247,
        wordRuby: "とんでもない",
        meaning: "Incredible・Unthinkable・Outrageous・Absurd・Not at all",
        info: "An i-adjective expressing shock at something unbelievable, absurd, or awful (とんでもないミス an outrageous mistake / とんでもない話 an absurd story), and also used politely to deny a compliment or apology (とんでもないです not at all).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1248,
        wordRuby: "どんより",
        meaning: "Gloomy・Overcast・Dull・Murky・Cloudy",
        connector: "と・する",
        info: "An onomatopoeic adverb and suru-verb describing heavily overcast skies, sluggish air, or dull, lifeless eyes, commonly seen in 空がどんより曇っている (the sky is heavily overcast) and どんよりした空気 (a gloomy atmosphere).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1249,
        wordRuby: "なおさら",
        meaning: "Even more・Even less・All the more・Still more",
        info: "An adverb emphasizing that an already existing state, feeling, or degree becomes even stronger under a certain condition, as in 雨の日はなおさら寒い (it is even colder on rainy days) and なおさら分からない (I understand even less).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1250,
        wordRuby: "嘆{なげ}く",
        meaning: "To lament・To grieve・To bemoan・To deplore",
        info: "A formal transitive godan verb expressing deep sorrow, regret, or frustration over a loss, decline, or unfortunate situation, commonly seen in 世の中を嘆く (to lament the state of the world) and 不運を嘆く (to bemoan one's bad luck).",
        components: [
          { kanji: "嘆", meaning: "Lament" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1251,
        wordRuby: "なじむ",
        meaning: "To fit in・To become familiar with・To blend in・To get used to",
        info: "An intransitive godan verb describing gradually feeling comfortable in a new environment, group, or routine (職場になじむ to fit in at the workplace), as well as colors or flavors harmonizing nicely (肌になじむ to blend into the skin).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1252,
        wordRuby: "為{な}す",
        meaning: "To do・To accomplish・To form・To constitute",
        info: "A formal literary transitive godan verb meaning to achieve a feat or form a state or structure, commonly seen in 偉業を為す (to accomplish a great feat) and 列を為す (to form a line).",
        components: [
          { kanji: "為", meaning: "Do" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1253,
        wordRuby: "謎{なぞ}",
        meaning: "Mystery・Riddle・Enigma・Puzzle",
        info: "Refers to an unexplained event, secret, or riddle, commonly seen in 謎を解く (to solve a mystery) and 謎に包まれた (shrouded in mystery).",
        components: [
          { kanji: "謎", meaning: "Mystery" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1254,
        wordRuby: "なつく",
        meaning: "To become attached to・To grow fond of・To become tame",
        info: "An intransitive godan verb used when animals or young children warm up to a person and become affectionate, as in 犬が私になつく (the dog grows attached to me) and 人になつきやすい (friendly and quick to warm up).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1255,
        wordRuby: "なれなれしい",
        meaning: "Overly familiar・Presumptuous・Too chummy",
        info: "An i-adjective with a negative nuance describing someone who acts overly casual or intimate without proper respect or closeness, as in なれなれしい態度 (an overly familiar attitude).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1256,
        wordRuby: "にぎわう",
        meaning: "To be crowded with・To bustle with・To flourish",
        info: "An intransitive godan verb describing a place lively and bustling with visitors, shoppers, or events, commonly seen in 観光客でにぎわう (to be bustling with tourists).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1257,
        wordRuby: "担{にな}う",
        meaning: "To bear・To carry on one's shoulders・To take charge of",
        info: "A formal transitive godan verb meaning to carry a heavy responsibility, role, or future expectation, commonly seen in 責任を担う (to bear responsibility) and 将来を担う若者 (young people who carry the future).",
        components: [
          { kanji: "担", meaning: "Shouldering" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1258,
        wordRuby: "忍{にん}耐{たい}",
        meaning: "Patience・Perseverance・Endurance",
        connector: "する",
        info: "A formal noun and suru-verb referring to the ability to endure hardship, pain, or frustration calmly without giving up, commonly seen in 忍耐力 (perseverance/patience) and 忍耐強い (patient and persevering).",
        components: [
          { kanji: "忍", meaning: "Endure" },
          { kanji: "耐", meaning: "Endure" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1259,
        wordRuby: "ねだる",
        meaning: "To beg for・To pester for・To coax・To wheedle",
        info: "A transitive godan verb describing persistently asking someone close (often a child to a parent) for a gift, treat, or favor, as in おもちゃをねだる (to pester for a toy).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1260,
        wordRuby: "練{ね}る",
        meaning: "To work out・To knead・To refine・To polish",
        info: "A transitive godan verb meaning to knead dough or clay (生地を練る), and figuratively to carefully develop and refine a plan, strategy, or draft (計画を練る to work out a plan).",
        components: [
          { kanji: "練", meaning: "Practice" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1261,
        wordRuby: "逃{のが}れる",
        meaning: "To escape・To evade・To avoid・To get away from",
        info: "A formal intransitive ichidan verb meaning to slip away from danger, punishment, or responsibility, commonly seen in 責任から逃れる (to evade responsibility) and 危機を逃れる (to escape a crisis).",
        components: [
          { kanji: "逃", meaning: "Escape" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1262,
        wordRuby: "臨{のぞ}む",
        meaning: "To face・To attend・To approach・To take part in",
        info: "A formal intransitive godan verb meaning to overlook a place (海に臨む to face the sea), or to step into an important event, test, or negotiation with a prepared mindset (試験に臨む to sit for an exam).",
        components: [
          { kanji: "臨", meaning: "Look to" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1263,
        wordRuby: "のどかな",
        meaning: "Peaceful・Tranquil・Calm・Idyllic",
        info: "A na-adjective describing quiet, gentle, and pleasant weather, countryside scenery, or a slow-paced atmosphere, commonly seen in のどかな風景 (an idyllic landscape) and のどかな春の日 (a tranquil spring day).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1264,
        wordRuby: "ののしる",
        meaning: "To verbally abuse・To hurl insults at・To curse・To revile",
        info: "A transitive godan verb meaning to scold or attack someone loudly using harsh, insulting language, as in 相手をののしる (to verbally abuse the other person).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1265,
        wordRuby: "把{は}握{あく}",
        meaning: "Grasp・Comprehension・Understanding・Control",
        connector: "する",
        info: "A formal noun and suru-verb meaning to thoroughly understand and keep track of facts, conditions, or a situation, commonly seen in 現状を把握する (to grasp the current situation) and 状況を把握する (to understand the circumstances).",
        components: [
          { kanji: "把", meaning: "Hold" },
          { kanji: "握", meaning: "Grip" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1266,
        wordRuby: "はかどる",
        meaning: "To go smoothly・To make good progress・To move along well",
        info: "An intransitive godan verb describing work, studying, or tasks proceeding efficiently and smoothly, commonly seen in 仕事がはかどる (work progresses smoothly) and 勉強がはかどらない (not making much progress studying).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1267,
        wordRuby: "拍{はく}車{しゃ}をかける",
        meaning: "To accelerate・To spur on・To speed up・To push forward",
        info: "An idiomatic expression originally referring to using riding spurs on a horse, now widely used to mean intensifying or accelerating a trend, development, or decline, as in 少子化に拍車をかける (to accelerate the declining birthrate).",
        components: [
          { kanji: "拍", meaning: "Beat" },
          { kanji: "車", meaning: "Car" },
          { kanji: "かける", meaning: "Hang" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1268,
        wordRuby: "はじく",
        meaning: "To repel・To flick・To snap・To reject",
        info: "A transitive godan verb meaning to snap or flick with fingers (指ではじく), repel water or oil (水をはじく), or move abacus beads (そろばんをはじく).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1269,
        wordRuby: "はじける",
        meaning: "To pop・To burst open・To split open・To be full of energy",
        info: "An intransitive ichidan verb meaning to burst or pop open from internal pressure (ポップコーンがはじける popcorn pops), and figuratively to radiate lively energy (はじける笑顔 a bursting smile).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1270,
        wordRuby: "羽{はね}",
        meaning: "Feather・Wing・Shuttlecock",
        info: "Refers to the feathers or wings of a bird or insect (羽を広げる to spread wings), and also appears in idioms like 羽を伸ばす (to relax and let loose).",
        components: [
          { kanji: "羽", meaning: "Wing" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1271,
        wordRuby: "阻{はば}む",
        meaning: "To block・To obstruct・To hinder・To prevent",
        info: "A formal transitive godan verb meaning to stand in the way of progress, entry, or achievement, commonly seen in 行く手を阻む (to block the way) and 成長を阻む (to hinder growth).",
        components: [
          { kanji: "阻", meaning: "Block" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1272,
        wordRuby: "浜{はま}辺{べ}",
        meaning: "Beach・Seashore・Seaside",
        info: "Refers to the sandy shoreline beside the sea, commonly used in scenic or literary contexts, as in 浜辺を歩く (to walk along the beach) and 静かな浜辺 (a quiet seashore).",
        components: [
          { kanji: "浜", meaning: "Beach" },
          { kanji: "辺", meaning: "Area" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1273,
        wordRuby: "ハマる",
        meaning: "To be really into・To get hooked on・To be obsessed with・To fit snugly",
        info: "A casual intransitive godan verb widely used to mean getting completely absorbed in a hobby, game, or show (ゲームにハマる to get hooked on a game), as well as fitting tightly into place.",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1274,
        wordRuby: "はらはら",
        meaning: "On edge・Anxiously・Fluttering・Nervously",
        connector: "する",
        info: "An onomatopoeic adverb and suru-verb describing watching something dangerous with breathless anxiety (はらはらしながら見守る), as well as light things like petals or tears falling gently (花びらがはらはら舞う).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1275,
        wordRuby: "はるか",
        meaning: "Distant・Far away・Far more・Long ago",
        connector: "な",
        info: "A formal na-adjective and adverb expressing vast distance in space, time, or degree, commonly seen in はるか遠く (far in the distance) and はるかに優れている (far superior).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1276,
        wordRuby: "氾{はん}濫{らん}",
        meaning: "Flooding・Overflow・Inundation・Deluge",
        connector: "する",
        info: "A formal noun and suru-verb describing rivers overflowing their banks (川が氾濫する), and figuratively an overwhelming flood of information or goods (情報の氾濫 information overload).",
        components: [
          { kanji: "氾", meaning: "Flood" },
          { kanji: "濫", meaning: "Excessive" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1277,
        wordRuby: "ひきつける",
        meaning: "To attract・To fascinate・To draw in・To captivate",
        info: "A transitive ichidan verb meaning to draw people's attention, interest, or affection, commonly seen in 観客をひきつける (to captivate the audience) and 魅力でひきつける (to attract with charm).",
        components: [
          { kanji: "ひく", meaning: "Attract" },
          { kanji: "つける", meaning: "Attach" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1278,
        wordRuby: "びくびく",
        meaning: "Nervously・Timidly・Fearfully・On edge",
        connector: "する",
        info: "An onomatopoeic adverb and suru-verb describing acting nervously or trembling in constant fear of being scolded or failing, as in 怒られないかとびくびくする (to be nervously afraid of getting scolded).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1279,
        wordRuby: "久{ひさ}しい",
        meaning: "A long time since・Long-standing・Old",
        info: "A formal i-adjective expressing that a long period has passed since something last happened, commonly seen in 久しい間 (for a long time) and 日本を離れて久しい (it has been a long time since leaving Japan).",
        components: [
          { kanji: "久", meaning: "Long time" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1280,
        wordRuby: "ひたむきな",
        meaning: "Earnest・Single-minded・Devoted・Wholehearted",
        info: "A na-adjective describing someone pursuing a goal or person with pure, unwavering dedication and sincerity, commonly seen in ひたむきな努力 (earnest effort) and ひたむきな姿勢 (a single-minded attitude).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1281,
        wordRuby: "飛{ひ}躍{やく}",
        meaning: "Leap・Great progress・Rapid advance・Dramatic growth",
        connector: "する",
        info: "A formal noun and suru-verb referring to a dramatic jump in performance, growth, or development, commonly seen in 飛躍的な進歩 (rapid progress) and 世界へ飛躍する (to leap onto the global stage).",
        components: [
          { kanji: "飛", meaning: "Fly" },
          { kanji: "躍", meaning: "Leap" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1282,
        wordRuby: "ひらめき",
        meaning: "Sudden inspiration・Flash of insight・Bright idea",
        info: "A noun referring to a brilliant idea or solution that strikes unexpectedly in an instant, commonly seen in 突然のひらめき (a sudden flash of inspiration) and ひらめきが湧く (an idea sparks).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1283,
        wordRuby: "吹{ふ}く",
        meaning: "To blow・To play a wind instrument",
        info: "An intransitive godan verb for wind moving (風が吹く the wind blows), and a transitive verb for blowing air with the mouth or playing wind instruments (笛を吹く to play a flute).",
        components: [
          { kanji: "吹", meaning: "Blow" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1284,
        wordRuby: "ふさわしい",
        meaning: "Well suited・Appropriate・Fitting・Worthy of",
        info: "An i-adjective describing something that matches a role, occasion, or person perfectly, commonly used with に, as in リーダーにふさわしい (fitting for a leader) and 季節にふさわしい服 (clothes suited to the season).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1285,
        wordRuby: "払{ふっ}拭{しょく}",
        meaning: "Wiping out・Dispelling・Eliminating・Eradicating",
        connector: "する",
        info: "A formal noun and suru-verb meaning to completely clear away negative impressions, doubts, or bad habits, commonly seen in 不安を払拭する (to dispel anxiety) and 悪いイメージを払拭する (to wipe out a bad image).",
        components: [
          { kanji: "払", meaning: "Pay" },
          { kanji: "拭", meaning: "Wipe" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1286,
        wordRuby: "ふと",
        meaning: "Suddenly・Casually・By chance・Unexpectedly",
        info: "An adverb describing a thought, action, or glance occurring naturally and without deliberate intention, commonly seen in ふと思い出す (to suddenly recall) and ふと目をやる (to casually glance over).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1287,
        wordRuby: "腐{ふ}敗{はい}",
        meaning: "Spoil・Corruption・Decay・Decomposition・Rot",
        info: "A formal noun and suru-verb referring both to organic matter spoiling (食べ物が腐敗する food decays) and to moral or political corruption within organizations or governments (政治の腐敗 political corruption).",
        components: [
          { kanji: "腐", meaning: "Spoil" },
          { kanji: "敗", meaning: "Defeat" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1288,
        wordRuby: "普{ふ}遍{へん}的{てき}な",
        meaning: "Universal・General・Widespread・Ubiquitous",
        info: "A formal na-adjective describing values, truths, or rules that apply broadly across all times, cultures, or situations, commonly seen in 普遍的な価値 (universal values) and 普遍的な真理 (universal truth).",
        components: [
          { kanji: "普", meaning: "Normalized" },
          { kanji: "遍", meaning: "Everywhere" },
          { kanji: "的", meaning: "Adj. suffix" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1289,
        wordRuby: "ふわふわ",
        meaning: "Fluffy・Soft・Light・Airy・Floating",
        connector: "と",
        info: "An onomatopoeic adverb and suru-verb describing soft, light textures like bread, clouds, or fur (ふわふわのパン fluffy bread), as well as floating gently or feeling unfocused (地に足がつかずふわふわする).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1290,
        wordRuby: "へとへとな",
        meaning: "Exhausted・Worn out・Dead tired・Drained",
        info: "An onomatopoeic na-adjective describing being completely drained of physical or mental energy after intense effort or work, commonly seen in へとへとに疲れる (to be completely exhausted).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1291,
        wordRuby: "弁{べん}償{しょう}",
        meaning: "Compensation・Reimbursement・Restitution・Making up for",
        connector: "する",
        info: "A formal noun and suru-verb referring to paying money or providing compensation for damage, loss, or broken property, commonly seen in 損害を弁償する (to compensate for damages).",
        components: [
          { kanji: "弁", meaning: "Speech" },
          { kanji: "償", meaning: "Compensate" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1292,
        wordRuby: "報{ほう}酬{しゅう}",
        meaning: "Reward・Compensation・Remuneration・Pay・Fee",
        info: "A formal noun referring to money or payment given in return for work, services, or achievements, commonly seen in 報酬を受け取る (to receive compensation) and 成果に応じた報酬 (performance-based pay).",
        components: [
          { kanji: "報", meaning: "Return" },
          { kanji: "酬", meaning: "Recompense" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1293,
        wordRuby: "朗{ほが}らかな",
        meaning: "Cheerful・Sunny・Bright・Jolly・Merry",
        info: "A na-adjective describing a warm, bright, and pleasant personality, expression, or weather, commonly seen in 朗らかな性格 (a cheerful personality) and 朗らかな笑顔 (a bright smile).",
        components: [
          { kanji: "朗", meaning: "Clear" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1294,
        wordRuby: "ほぐれる",
        meaning: "To loosen・To relax・To untangle・To soften",
        info: "An intransitive ichidan verb meaning for knots or tight muscles to loosen (肩のこりがほぐれる shoulder stiffness eases), and figuratively for tension or nervousness to melt away (緊張がほぐれる tension eases).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1295,
        wordRuby: "ぼける",
        meaning: "To blur・To become forgetful・To be out of focus・To play the fool",
        info: "An intransitive ichidan verb describing a photo or vision losing sharpness (ピントがぼける to go out of focus), growing senile or forgetful, or intentionally saying something silly in comedy.",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1296,
        wordRuby: "母{ぼ}国{こく}",
        meaning: "Home country・Native land・Motherland",
        info: "A formal noun referring to the country where one was born or holds citizenship, commonly seen in 母国に帰る (to return to one's home country) and 母国語 (native language).",
        components: [
          { kanji: "母", meaning: "Mother" },
          { kanji: "国", meaning: "Country" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1297,
        wordRuby: "ほぼ",
        meaning: "Almost・Nearly・Roughly・For the most part",
        info: "An adverb indicating that something is very close to complete, exact, or universal, similar to ほとんど, as in ほぼ完了した (almost completed) and ほぼ毎日 (almost every day).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1298,
        wordRuby: "ぼやく",
        meaning: "To mutter・To grumble・To complain・To whine",
        info: "An intransitive and transitive godan verb describing quietly complaining or grumbling to oneself or others out of dissatisfaction, as in 不満をぼやく (to grumble about dissatisfaction).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1299,
        wordRuby: "ほんの",
        meaning: "Mere・Just・Only・A little",
        info: "A pre-noun adjectival used to emphasize how small, slight, or humble an amount, time, or gesture is, commonly seen in ほんの少し (just a little) and ほんの気持ち (just a small token of appreciation).",
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1300,
        wordRuby: "賄{まかな}う",
        meaning: "To cover・To finance・To supply・To provide meals",
        info: "A formal transitive godan verb meaning to cover expenses or supply necessary resources (費用を賄う to cover costs / 自給自足で賄う to supply oneself), as well as to cook and serve meals for a group.",
        components: [
          { kanji: "賄", meaning: "Provide" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1301,
        wordRuby: "まぎらわしい",
        meaning: "Confusing・Misleading・Ambiguous・Easy to mix up",
        info: "An i-adjective describing words, signs, appearances, or instructions that look or sound so similar they easily cause mistakes, commonly seen in まぎらわしい表現 (a confusing expression).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1302,
        wordRuby: "まく",
        meaning: "To sow・To scatter・To sprinkle・To spray",
        info: "A transitive godan verb meaning to disperse seeds over soil (種をまく to sow seeds), as well as sprinkling water, salt, or powder over an area (水をまく to sprinkle water).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1303,
        wordRuby: "まずい",
        meaning: "Bad-tasting・Awkward・Unfavorable・Bad・Clumsy",
        info: "An i-adjective meaning unpleasant in flavor (味がまずい), as well as colloquially describing a bad, awkward, or risky situation (このままではまずい this is bad / まずいタイミングで来た came at an awkward time).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1304,
        wordRuby: "招{まね}く",
        meaning: "To invite・To beckon・To cause・To bring about",
        info: "A transitive godan verb meaning to invite someone to an event or home (客を招く to invite guests), and formally to trigger an unwanted result (誤解を招く to invite misunderstanding / 事故を招く to cause an accident).",
        components: [
          { kanji: "招", meaning: "Invite" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1305,
        wordRuby: "丸{まる}ごと",
        meaning: "Whole・Entirely・Intact・As a whole",
        info: "An adverb and noun meaning completely intact without cutting, peeling, or omitting any part, commonly seen in りんごを丸ごと食べる (to eat an apple whole) and データが丸ごと消える (all data disappears completely).",
        components: [
          { kanji: "丸", meaning: "Round" },
          { kanji: "ごと", meaning: "Every" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1306,
        wordRuby: "惨{みじ}めな",
        meaning: "Miserable・Pathetic・Pitiful・Wretched",
        info: "A na-adjective describing a deeply sad, humiliating, or pitiful state, appearance, or feeling, commonly seen in 惨めな思いをする (to feel miserable/humiliated) and 惨めな姿 (a pathetic sight).",
        components: [
          { kanji: "惨", meaning: "Miserable" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1307,
        wordRuby: "みずみずしい",
        meaning: "Fresh and juicy・Vibrant・Youthful・Dewy",
        info: "An i-adjective describing fruits and vegetables brimming with moisture and freshness (みずみずしい野菜), as well as youthful skin, energy, or a fresh artistic sensibility (みずみずしい感性).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1308,
        wordRuby: "みっちり",
        meaning: "Intensively・Thoroughly・Packed tightly・Fully",
        info: "An adverb describing doing something thoroughly and intensely without slacking off (みっちり鍛える to train intensively), or a schedule being tightly packed (予定がみっちり詰まっている).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1309,
        wordRuby: "民{みん}宿{しゅく}",
        meaning: "Guesthouse・Private lodging・Family-run inn・Guesthouse",
        info: "Refers to a modest, home-style lodging run by a local family, typically offering home-cooked meals and a casual atmosphere, commonly found in rural or coastal tourist areas.",
        components: [
          { kanji: "民", meaning: "Citizen" },
          { kanji: "宿", meaning: "Inn" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1310,
        wordRuby: "矛{む}盾{じゅん}",
        meaning: "Contradiction・Inconsistency・Paradox",
        connector: "する",
        info: "A formal noun and suru-verb describing two statements, actions, or facts that directly conflict with each other, commonly seen in 矛盾が生じる (a contradiction arises) and 話が矛盾している (the story is inconsistent).",
        components: [
          { kanji: "矛", meaning: "Spear" },
          { kanji: "盾", meaning: "Shield" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1311,
        wordRuby: "むなしい",
        meaning: "Empty・Hollow・Futile・In vain・Meaningless",
        info: "An i-adjective expressing a deep sense of emptiness, loneliness, or feeling that one's effort amounted to nothing, commonly seen in むなしい気持ち (a hollow feeling) and むなしい努力 (effort in vain).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1312,
        wordRuby: "めきめき",
        meaning: "Remarkably・Rapidly・By leaps and bounds",
        connector: "と",
        info: "An onomatopoeic adverb describing rapid, noticeable improvement in ability, skill, or strength, commonly seen in めきめき上達する (to improve by leaps and bounds) and めきめき力をつける.",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1313,
        wordRuby: "めっきり",
        meaning: "Noticeably・Remarkably・Decidedly",
        info: "An adverb used to highlight a sudden, unmistakable change in weather, temperature, health, or frequency, commonly seen in めっきり寒くなった (it has gotten noticeably colder) and めっきり減る.",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1314,
        wordRuby: "めったに 〜 ない",
        meaning: "Rarely・Not very often",
        info: "An adverb always paired with a negative verb ending to indicate that something happens very infrequently, as in めったに外食しない (I rarely eat out) and めったにないチャンス (a rare opportunity).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1315,
        wordRuby: "もしくは",
        meaning: "Or・Otherwise・Alternatively",
        info: "A formal conjunction used in written documents, business emails, and legal text to connect two options or alternatives, more formal than または or あるいは.",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1316,
        wordRuby: "もたらす",
        meaning: "To bring about・To cause・To produce・To result in",
        info: "A formal transitive godan verb meaning to cause a significant result, benefit, or harm, commonly seen in 利益をもたらす (to bring profit) and 被害をもたらす (to cause damage).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1317,
        wordRuby: "もどかしい",
        meaning: "Frustrating・Irritating・Impatient・Tantalizing",
        info: "An i-adjective describing the frustrated feeling when something moves too slowly or you cannot express yourself or act as smoothly as you wish, as in うまく伝えられなくてもどかしい (frustrated at not being able to convey it well).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1318,
        wordRuby: "もはや",
        meaning: "Already・No longer・Now",
        info: "A formal adverb emphasizing that a situation has passed a point of no return or changed completely, often paired with negatives, as in もはや手遅れだ (it is already too late) and もはや限界だ (it is now at the limit).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1319,
        wordRuby: "もめる",
        meaning: "To argue・To quarrel・To dispute・To have trouble",
        info: "An intransitive ichidan verb describing people disagreeing, fighting, or getting into disputes over an issue, commonly seen in お金のことでもめる (to argue over money) and 意見がもめる.",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1320,
        wordRuby: "もろい",
        meaning: "Fragile・Brittle・Frail・Vulnerable",
        info: "An i-adjective describing materials that break or crumble easily (もろいガラス fragile glass), as well as mental fragility or emotional vulnerability (涙もろい easily moved to tears / 精神的にもろい).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1321,
        wordRuby: "屋{や}敷{しき}",
        meaning: "Mansion・Estate・Residence・Manor",
        info: "Refers to a large house with spacious grounds, historically belonging to samurai or wealthy families, and now also used for grand residences, as in 大きな屋敷 (a large mansion).",
        components: [
          { kanji: "屋", meaning: "House" },
          { kanji: "敷", meaning: "Spread" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1322,
        wordRuby: "やや",
        meaning: "Slightly・Somewhat・A little・Rather",
        info: "A formal adverb commonly used in writing, news, and weather reports to indicate a small degree, more formal than 少し or ちょっと, as in やや寒い (slightly cold) and やや遅れる (to be slightly delayed).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1323,
        wordRuby: "ややこしい",
        meaning: "Complicated・Confusing・Tangled・Convoluted",
        info: "An i-adjective describing procedures, rules, relationships, or explanations that are unnecessarily messy and hard to follow, commonly seen in ややこしい問題 (a complicated problem) and 話がややこしくなる.",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1324,
        wordRuby: "勇{ゆう}敢{かん}な",
        meaning: "Brave・Courageous・Bold・Heroic",
        info: "A na-adjective describing facing danger, fear, or difficult challenges without backing down, commonly seen in 勇敢に戦う (to fight bravely) and 勇敢な行動 (a courageous action).",
        components: [
          { kanji: "勇", meaning: "Courage" },
          { kanji: "敢", meaning: "Daring" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1325,
        wordRuby: "ゆがむ",
        meaning: "To become distorted・To warp・To bend・To twist",
        info: "An intransitive godan verb describing a shape, frame, or object losing its straight form (枠がゆがむ the frame warps), as well as figuratively for a personality or judgment to become twisted (性格がゆがむ).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1326,
        wordRuby: "ゆがめる",
        meaning: "To distort・To warp・To twist・To bend",
        info: "A transitive ichidan verb meaning to intentionally twist or deform a physical object, expression, or the truth, commonly seen in 顔をゆがめる (to grimace/contort one's face) and 事実をゆがめる (to distort the facts).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1327,
        wordRuby: "委{ゆだ}ねる",
        meaning: "To entrust・To leave to・To hand over・To commit",
        info: "A formal transitive ichidan verb meaning to leave a decision, judgment, or task entirely in someone else's hands, commonly seen in 判断を委ねる (to leave the judgment to someone) and 運命に身を委ねる (to surrender oneself to fate).",
        components: [
          { kanji: "委", meaning: "Entrust" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1328,
        wordRuby: "ゆったり",
        meaning: "Relaxed・Comfortable・Roomy・Leisurely",
        connector: "と・する",
        info: "An adverb and suru-verb describing having plenty of physical space or loose-fitting clothes (ゆったりした服 roomy clothes), as well as taking one's time calmly without rushing (ゆったりと過ごす to spend time leisurely).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1329,
        wordRuby: "ゆとり",
        meaning: "Room・Leeway・Margin・Composure・Flexibility",
        info: "A noun referring to having comfortable extra space in time, money, schedule, or one's mind, commonly seen in 時間にゆとりを持つ (to leave plenty of time) and 心のゆとり (peace of mind/emotional leeway).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1330,
        wordRuby: "緩{ゆる}やかな",
        meaning: "Gentle・Gradual・Mild・Loose・Lenient",
        info: "A na-adjective describing a gentle slope or curve (緩やかな坂 a gentle slope), a gradual pace of change (緩やかな回復 a gradual recovery), or rules and controls that are not overly strict (緩やかな規制).",
        components: [
          { kanji: "緩", meaning: "Loosen" }
        ],
        example: "",
        exampleMeaning: "",
        important: true
      },
      {
        id: 1331,
        wordRuby: "横{よこ}になる",
        meaning: "To lie down・To stretch out",
        info: "A common idiomatic expression meaning to lay one's body horizontally to rest or sleep, as in 少し横になる (to lie down for a bit) and ソファで横になる (to lie down on the sofa).",
        components: [
          { kanji: "横", meaning: "Sideways" },
          { kanji: "なる", meaning: "Become" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1332,
        wordRuby: "余{よ}波{は}",
        meaning: "Aftermath・Repercussion・Ripple effect・Secondary effect",
        info: "A formal noun referring to lingering effects or secondary impacts caused by a major event, disaster, or economic shift, commonly seen in 台風の余波 (aftermath of a typhoon) and 不況の余波を受ける (to suffer the ripple effects of a recession).",
        components: [
          { kanji: "余", meaning: "Extra" },
          { kanji: "波", meaning: "Waves" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1333,
        wordRuby: "よほど",
        meaning: "Very・Considerably・Extremely・Greatly",
        info: "An adverb emphasizing a remarkable or unusually high degree, often followed by a reason or consequence, as in よほど疲れていたらしい (must have been really tired) and よほどのことがない限り (unless something extraordinary happens).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1334,
        wordRuby: "よみがえる",
        meaning: "To revive・To come back to life・To resurface・To be restored",
        info: "An intransitive godan verb meaning to return from the dead in fantasy or metaphor, as well as for old memories, feelings, or vitality to come flooding back, commonly seen in 記憶がよみがえる (memories come flooding back).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1335,
        wordRuby: "冷{れい}静{せい}な",
        meaning: "Calm・Composed・Level-headed・Cool",
        info: "A na-adjective describing staying rational, quiet, and unshaken in an emergency or tense situation, commonly seen in 冷静な判断 (calm judgment) and 冷静に対応する (to respond calmly).",
        components: [
          { kanji: "冷", meaning: "Cold" },
          { kanji: "静", meaning: "Quiet" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1336,
        wordRuby: "ろくに〜ない",
        meaning: "Not ~ enough・Not properly・Hardly・Scarcely",
        info: "An adverb always paired with a negative verb ending to criticize or lament that an action was done insufficiently or not at all, as in ろくに寝ていない (haven't slept properly) and ろくに話も聞かない (hardly even listens).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1337,
        wordRuby: "わくわく",
        meaning: "Excited・Thrilled・Pumped・Expectant",
        connector: "する",
        info: "An onomatopoeic adverb and suru-verb expressing happy, fluttering anticipation before something fun or new, commonly seen in 旅行の前日はわくわくする (to feel excited the day before a trip).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1338,
        wordRuby: "災{わざわ}い",
        meaning: "Disaster・Calamity・Misfortune・Trouble",
        info: "A formal noun referring to great misfortune, natural disasters, or trouble brought upon oneself, commonly seen in the proverb 災い転じて福となす (turn a misfortune into a blessing).",
        components: [
          { kanji: "災", meaning: "Disaster" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1339,
        wordRuby: "わざわざ",
        meaning: "Going out of one's way・On purpose・Deliberately・Specially",
        info: "An adverb expressing taking extra effort or doing something on purpose that is not strictly necessary. Used to show appreciation (わざわざありがとうございます thank you for going out of your way) or to note unnecessary trouble (わざわざ行く必要はない there is no need to go out of your way). Distinct from わざと, which means on purpose with a mischievous or negative intent.",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1340,
        wordRuby: "わずか",
        connector: "な",
        meaning: "Only・Slightly・Merely・Slight・Tiny",
        info: "A na-adjective and adverb emphasizing how remarkably small an amount, duration, or difference is, commonly seen in わずか5分で (in just 5 minutes) and わずかな違い (a slight difference).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1341,
        wordRuby: "わな",
        meaning: "Trap・Snare・Trick",
        info: "Refers both to a physical device for catching animals (わなを仕掛ける to set a trap) and figuratively to a deceptive scheme or pitfall (わなにはまる to fall into a trap).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1342,
        wordRuby: "我{われ}々{われ}",
        meaning: "We・Us",
        info: "A formal first-person plural pronoun commonly used in speeches, essays, business presentations, and news to refer to a group, organization, or humanity as a whole, as in 我々の目標 (our goal).",
        components: [
          { kanji: "我", meaning: "I" },
          { kanji: "々", meaning: "Iteration mark" },
        ],
        example: "",
        exampleMeaning: "",
        important: true
      }
    ],
  },
  "Katakana Words": {
    meaning: "",
    words: [
      {
        id: 1357,
        wordRuby: "クレーム",
        meaning: "Complaint・Claim・Grievance",
        info: "Refers to a customer complaint, grievance, or formal objection regarding a product or service, commonly seen in クレームを入れる (to file a complaint) and クレーム対応 (complaint handling).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1380,
        wordRuby: "デマ",
        meaning: "False humor・Fake news・Misinformation・Disinformation",
        info: "Short for デマゴギー (demagogy), referring to baseless rumors or fabricated information spread to mislead or cause panic, commonly seen in デマを流す (to spread a false rumor) and デマに惑わされる (to be misled by misinformation).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1387,
        wordRuby: "バリアフリー",
        meaning: "Accessible・Wheelchair accessible・Barrier-free",
        info: "A wasei-eigo term describing facilities, buildings, or transit designed without physical obstacles so elderly people and people with disabilities can move freely, commonly seen in バリアフリー化 (making accessible).",
        components: [
          { kanji: "バリア", meaning: "Barrier" },
          { kanji: "フリー", meaning: "Free" }
        ],
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1388,
        wordRuby: "パンク",
        meaning: "Flat tire・Puncture",
        connector: "する",
        info: "A noun and suru-verb referring to a tire going flat (タイヤがパンクする), as well as figuratively when a system, schedule, or mind becomes completely overwhelmed and breaks down (頭がパンクしそう my brain is about to explode).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1389,
        wordRuby: "ピント",
        meaning: "Focus・Point of focus",
        info: "From the Dutch word for point, used primarily for camera lens focus (ピントを合わせる to adjust focus / ピントがぼける to go out of focus), and figuratively for staying on point in a conversation (ピントがずれている to be off the mark).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1394,
        wordRuby: "マスコミ",
        meaning: "Mass communication・Mass media",
        info: "Short for マスコミュニケーション (mass communication), referring collectively to television, newspapers, radio, and news outlets, commonly seen in マスコミに取り上げられる (to be covered by the media).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1399,
        wordRuby: "ヨット",
        meaning: "Yacht",
        info: "Refers to a sailing boat or pleasure craft powered by wind or engine, commonly used for racing or leisure cruising, as in ヨットに乗る (to ride a yacht) and ヨットハーバー (yacht harbor).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1403,
        wordRuby: "リストアップ",
        meaning: "List up・Make a list・Compiling a list",
        info: "A wasei-eigo noun and suru-verb meaning to compile names, items, or tasks into an organized list, commonly seen in 問題点をリストアップする (to list the issues).",
        connector: "する",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1406,
        wordRuby: "リフォーム",
        meaning: "Renovation・Remodeling・Refurbishing・Reform",
        info: "A noun and suru-verb referring specifically to repairing, updating, or remodeling a house, room, or clothing, as in 家をリフォームする (to renovate a house) and キッチンのリフォーム (kitchen remodel).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1409,
        wordRuby: "レース",
        meaning: "Race・Competition・Lace",
        info: "Refers to a speed competition (カーレース car race / 選挙レース election race), or delicate decorative fabric and curtains (レースのカーテン lace curtains).",
        example: "",
        exampleMeaning: ""
      },
      {
        id: 1411,
        wordRuby: "ロス",
        meaning: "Loss・Waste・Time loss",
        connector: "する",
        info: "A noun referring to wasted time, energy, money, or materials, commonly seen in タイムロス (time loss), フードロス (food waste), and ロスを減らす (to reduce waste).",
        example: "",
        exampleMeaning: ""
      },
    ],
  },
};