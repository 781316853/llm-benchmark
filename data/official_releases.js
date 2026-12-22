// 官方发布监听(由 scripts/lib/official-releases.js 生成)
// 来源:Qwen 官方博客 / 腾讯混元官方博客的公开列表 API、MiniMax 官方 Blog 列表页;只收录最近 120 天发布。
// 用途:models[] 供 scripts/lib/model-auto.js 自动建档;benchmarks[] 标记该发布提到的基准;
//       scores[] 为从发布页 HTML 表格自动抽取的 HLE / GPQA 成绩(scripts/lib/official-scores.js),
//       由 official-seeds.js 并入 HLE / GPQA 表(仅补缺失模型,不覆盖官方实测榜已有分数)。
// 口径:HLE 只收无工具行;GPQA 只认 GPQA(Diamond),SuperGPQA / MMLU 等不入。
// 注:图表为图片、或表格结构非常规的发布页无法解析,其分数仍按 official-seeds.js 人工转录(T2)补充。
window.OFFICIAL_RELEASES = {
  'updated': '2026-12-22',
  'refreshedAt': '2026-12-22 14:54',
  'sources': [
    'qwen-official',
    'tencent-official',
    'minimax-official'
  ],
  'stats': {
    'releases': 22,
    'models': 12,
    'gpqa': 40,
    'hle': 33
  },
  'models': [
    {
      'model': 'Hy4',
      'vendor': 'Tencent',
      'src': 'tencent-official',
      'date': '2026-11-04',
      'title': 'Introducing Hy4',
      'url': 'https://hy.tencent.com/research/hy4'
    },
    {
      'model': 'Hy4 flash',
      'vendor': 'Tencent',
      'src': 'tencent-official',
      'date': '2026-11-16',
      'title': 'Introducing Hy4 flash: Ultimate cost-efficiency for everyday productivity',
      'url': 'https://hy.tencent.com/research/hy4-flash'
    },
    {
      'model': 'Hy4 preview',
      'vendor': 'Tencent',
      'src': 'tencent-official',
      'date': '2026-08-28',
      'title': 'Introducing Hy4 preview',
      'url': 'https://hy.tencent.com/research/hy4-preview'
    },
    {
      'model': 'MiniMax H3-Image',
      'vendor': 'MiniMax',
      'src': 'minimax-official',
      'date': '2026-11-10',
      'title': 'MiniMax H3-Image: Bringing 4K Image Generation into the 10-Second Era',
      'url': 'https://www.minimax.io/blog/minimax-h3-image'
    },
    {
      'model': 'MiniMax M3.1 Flash',
      'vendor': 'MiniMax',
      'src': 'minimax-official',
      'date': '2026-10-19',
      'title': 'MiniMax M3.1 Flash: Redefining Agent Performance and Cost',
      'url': 'https://www.minimax.io/blog/minimax-m31f'
    },
    {
      'model': 'MiniMax M4',
      'vendor': 'MiniMax',
      'src': 'minimax-official',
      'date': '2026-12-03',
      'title': 'MiniMax M4: The Intelligence Frontier Under Compute Constraints',
      'url': 'https://www.minimax.io/blog/m4'
    },
    {
      'model': 'Qwen-Drive-1.0',
      'vendor': 'Alibaba',
      'src': 'qwen-official',
      'date': '2026-09-03',
      'title': 'Qwen-Drive-1.0：迈向自动驾驶视觉-语言基础模型的初步探索',
      'url': 'https://qwen.ai/blog?id=qwen-drive-1.0'
    },
    {
      'model': 'Qwen-Image-2.1',
      'vendor': 'Alibaba',
      'src': 'qwen-official',
      'date': '2026-09-20',
      'title': 'Qwen-Image-2.1：小模强效，创改一体',
      'url': 'https://qwen.ai/blog?id=qwen-image-2.1'
    },
    {
      'model': 'Qwen3.8-Flash-Next',
      'vendor': 'Alibaba',
      'src': 'qwen-official',
      'date': '2026-08-26',
      'title': 'Qwen3.8-Flash-Next：全新架构，迈向极致性价比',
      'url': 'https://qwen.ai/blog?id=qwen3.8-flash-next'
    },
    {
      'model': 'Qwen3.8-LiveTranslate',
      'vendor': 'Alibaba',
      'src': 'qwen-official',
      'date': '2026-09-18',
      'title': 'Qwen3.8-LiveTranslate：知其人，传其义',
      'url': 'https://qwen.ai/blog?id=qwen3.8-livetranslate'
    },
    {
      'model': 'Qwen3.8-Omni-Flash',
      'vendor': 'Alibaba',
      'src': 'qwen-official',
      'date': '2026-09-18',
      'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力',
      'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash'
    },
    {
      'model': 'Qwen4-Max',
      'vendor': 'Alibaba',
      'src': 'qwen-official',
      'date': '2026-11-16',
      'title': 'Qwen4-Max：新同事，已就位',
      'url': 'https://qwen.ai/blog?id=qwen4-max'
    }
  ],
  'releases': [
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'MiniMax Forms Strategic Partnerships with Four Leading EDA Companies to Advance AI-Powered Chip Design',
      'date': '2026-12-22',
      'url': 'https://www.minimax.io/blog/eda-chip-design',
      'models': [],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-20--blue.svg'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'Behind MiniMax M4’s RL and MOPD: Simple but Effective Algorithms at 3T Scale',
      'date': '2026-12-16',
      'url': 'https://www.minimax.io/blog/m4-rl-mopd',
      'models': [],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-06--red.svg'
      ],
      'scores': null
    },
    {
      'src': 'qwen-official',
      'vendor': 'Alibaba',
      'title': 'Qwen-SVG：以纯代码表示统一生成视觉、语言与音频',
      'date': '2026-12-10',
      'url': 'https://qwen.ai/blog?id=qwen-svg',
      'models': [],
      'benchmarks': [],
      'cover': 'https://img.alicdn.com/imgextra/i2/O1CN018bZj8KtxGpH29R4a_!!6000000003577-2-tps-1060-636.png',
      'images': [
        'https://ofasys-vgen-shanghai.oss-cn-shanghai.aliyuncs.com/qwen-svg/master/2b21ec2-20261209T183415Z/assets/Qwen-SVG-Banner-Loop_ZH.webp?OSSAccessKeyId=LTAI5t8TikiJXmb33ncSnHJz&amp;Expires=1828377255&amp;Signature=oSlkImHiD1Y3Ajbx4W1Y8b%2F2W9I%3D',
        'https://ofasys-vgen-shanghai.oss-cn-shanghai.aliyuncs.com/qwen-svg/blog/ae59879-20261208T181805Z/assets/tea-scene.gif?OSSAccessKeyId=LTAI5t8TikiJXmb33ncSnHJz&amp;Expires=1828296566&amp;Signature=B0vbPNUceazZ80IEqkWoKvRKPpU%3D',
        'https://ofasys-vgen-shanghai.oss-cn-shanghai.aliyuncs.com/qwen-svg/blog/b164b2e-20261208T191826Z/assets/PixelImage-CodeImage.gif?OSSAccessKeyId=LTAI5t8TikiJXmb33ncSnHJz&amp;Expires=1828296566&amp;Signature=dl7%2FQQkW%2BrkUz%2B2kM5hdulmdnUg%3D',
        'https://ofasys-vgen-shanghai.oss-cn-shanghai.aliyuncs.com/qwen-svg/master/2b21ec2-20261209T183415Z/assets/Qwen-SVG-p14-keyframe-corridor-EN.webp?OSSAccessKeyId=LTAI5t8TikiJXmb33ncSnHJz&amp;Expires=1828377255&amp;Signature=sSFwaDzYk1ylAQvQYDn1mVNFGLw%3D',
        'https://ofasys-vgen-shanghai.oss-cn-shanghai.aliyuncs.com/qwen-svg/blog/b164b2e-20261208T191826Z/assets/hope-and-spring-dawn.gif?OSSAccessKeyId=LTAI5t8TikiJXmb33ncSnHJz&amp;Expires=1828296566&amp;Signature=sbivjIfcpMfCcWRR5JKGEsv%2BMjg%3D',
        'https://ofasys-vgen-shanghai.oss-cn-shanghai.aliyuncs.com/qwen-svg/blog/b164b2e-20261208T191826Z/assets/codeaudio-reconstruction.gif?OSSAccessKeyId=LTAI5t8TikiJXmb33ncSnHJz&amp;Expires=1828296566&amp;Signature=CoWm1yvIVX3cIGwz95tLklNuS4w%3D',
        'https://ofasys-vgen-shanghai.oss-cn-shanghai.aliyuncs.com/qwen-svg/blog/b164b2e-20261208T191826Z/assets/bezier-and-cosine.gif?OSSAccessKeyId=LTAI5t8TikiJXmb33ncSnHJz&amp;Expires=1828296566&amp;Signature=esPd787QM2GXfqe48XO%2FPFJKxck%3D',
        'https://ofasys-vgen-shanghai.oss-cn-shanghai.aliyuncs.com/qwen-svg/blog/b164b2e-20261208T191826Z/assets/codeaudio-windowing.gif?OSSAccessKeyId=LTAI5t8TikiJXmb33ncSnHJz&amp;Expires=1828296566&amp;Signature=QIcrMa3WrsOYz5%2FytM4R8MdCHgE%3D'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'MiniMax Open-Sources MFlashKV: Chinese-Made SSDs Cut KV Cache Costs by About 99%',
      'date': '2026-12-07',
      'url': 'https://www.minimax.io/blog/mflashkv-open',
      'models': [],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-03--orange.svg'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'MiniMax Research: Finance Last Exam — Can Frontier AI Survive an MD’s Final Sign-Off?',
      'date': '2026-12-05',
      'url': 'https://www.minimax.io/blog/finance-last-exam',
      'models': [],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-27--blue.svg'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'Forge V2.0: Cluster-Scale Agentic RL Systems and Algorithms Behind MiniMax M4',
      'date': '2026-12-04',
      'url': 'https://www.minimax.io/blog/forge-v2',
      'models': [],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-07--red.svg'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'MiniMax M4: The Intelligence Frontier Under Compute Constraints',
      'date': '2026-12-03',
      'url': 'https://www.minimax.io/blog/m4',
      'models': [
        'MiniMax M4'
      ],
      'benchmarks': [],
      'cover': null,
      'images': [],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'The H3 Family: Models, Community, and What\'s Next',
      'date': '2026-11-26',
      'url': 'https://www.minimax.io/blog/minimax-h3-family',
      'models': [],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-05--purple.svg'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'Practical cryptanalysis with MiniMax\'s latest Internal Model',
      'date': '2026-11-20',
      'url': 'https://www.minimax.io/blog/practical-cryptanalysis-with-minimaxs-latest-internal-model',
      'models': [],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-14--red.svg'
      ],
      'scores': null
    },
    {
      'src': 'tencent-official',
      'vendor': 'Tencent',
      'title': 'Introducing Hy4 flash: Ultimate cost-efficiency for everyday productivity',
      'date': '2026-11-16',
      'url': 'https://hy.tencent.com/research/hy4-flash',
      'models': [
        'Hy4 flash'
      ],
      'benchmarks': [
        'DeepSWE',
        'Terminal-Bench 4.0',
        'ProgramBench',
        'HLE',
        'OSWorld',
        'APEX',
        'AutomationBench',
        'WorkIndex'
      ],
      'cover': 'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/9a5ea02f/2026111517490716_6d0b8dd02dcfff6174ba34e437a09247.png',
      'images': [
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/9a5ea02f/2026111517490716_6d0b8dd02dcfff6174ba34e437a09247.png'
      ],
      'scores': null
    },
    {
      'src': 'qwen-official',
      'vendor': 'Alibaba',
      'title': 'Qwen4-Max：新同事，已就位',
      'date': '2026-11-16',
      'url': 'https://qwen.ai/blog?id=qwen4-max',
      'models': [
        'Qwen4-Max'
      ],
      'benchmarks': [
        'Terminal-Bench 4.0',
        'APEX',
        'AutomationBench',
        'Code Arena · WebDev',
        'Agent Arena',
        'Chartography',
        'JobBench',
        'HLAB-Vals',
        'AA-Briefcase',
        'Work360'
      ],
      'cover': 'https://img.alicdn.com/imgextra/i1/O1CN01MbincoVLKeC29R4a_!!6000000005084-2-tps-1060-636.png',
      'images': [
        'https://img.alicdn.com/imgextra/i3/O1CN01d8WOyjWDWEKAxlwO_!!6000000007934-2-tps-5400-3600.png',
        'https://img.alicdn.com/imgextra/i1/O1CN010VgwbmS9yHH6DCXk_!!6000000004985-2-tps-3060-1440.png',
        'https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen4-Max/architecture.png#center',
        'https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen4-Max/training-loss.png#center',
        'https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen4-Max/pretraining-evaluation.png#center',
        'https://img.alicdn.com/imgextra/i3/O1CN01xc6uwQLYf2L5CGEC_!!6000000002565-0-tps-2560-1440.jpg',
        'https://img.alicdn.com/imgextra/i1/O1CN01dwb6hpx72DB5CGEC_!!6000000002777-0-tps-2560-1440.jpg',
        'https://img.alicdn.com/imgextra/i3/O1CN01UbfdH8wgPOD5CGEC_!!6000000000383-0-tps-2560-1440.jpg'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'MiniMax H3-Image: Bringing 4K Image Generation into the 10-Second Era',
      'date': '2026-11-10',
      'url': 'https://www.minimax.io/blog/minimax-h3-image',
      'models': [
        'MiniMax H3-Image'
      ],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-08--purple.svg'
      ],
      'scores': null
    },
    {
      'src': 'tencent-official',
      'vendor': 'Tencent',
      'title': 'Introducing Hy4',
      'date': '2026-11-04',
      'url': 'https://hy.tencent.com/research/hy4',
      'models': [
        'Hy4'
      ],
      'benchmarks': [],
      'cover': 'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110219294526_20bbdf2a313c4cad81b3fdb22932e7ff.mov',
      'images': [
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110219294526_20bbdf2a313c4cad81b3fdb22932e7ff.mov',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110412350446_2f755945ab99ef0048c13fe3df876f23.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110412392226_8c6cea5f8cc23b5d6912d4c49e7d4972.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110412411758_7325d50a2ba30f0bc3554f4072af3c0a.mov',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110412445566_0454178fc24779d62779d54189cc09b6.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110412465138_06a7dcecc91817b5110b719a51ad9721.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110412511919_f17bce0d9b1eeca86a7263a03ac20d93.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026110412525050_d5e4b6b53df1e281b054a61dffbbcb81.mp4'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'Introducing MiniMax Code Mini App',
      'date': '2026-10-22',
      'url': 'https://www.minimax.io/blog/minimax-code-mini-app-1792650729',
      'models': [],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-01--blue.svg'
      ],
      'scores': null
    },
    {
      'src': 'minimax-official',
      'vendor': 'MiniMax',
      'title': 'MiniMax M3.1 Flash: Redefining Agent Performance and Cost',
      'date': '2026-10-19',
      'url': 'https://www.minimax.io/blog/minimax-m31f',
      'models': [
        'MiniMax M3.1 Flash'
      ],
      'benchmarks': [],
      'cover': null,
      'images': [
        'https://file.cdn.minimax.io/public/illus-26--red.svg'
      ],
      'scores': null
    },
    {
      'src': 'qwen-official',
      'vendor': 'Alibaba',
      'title': 'Qwen-Image-2.1：小模强效，创改一体',
      'date': '2026-09-20',
      'url': 'https://qwen.ai/blog?id=qwen-image-2.1',
      'models': [
        'Qwen-Image-2.1'
      ],
      'benchmarks': [],
      'cover': 'https://img.alicdn.com/imgextra/i1/O1CN01XLHYPGwKvuI29R4a_!!6000000005961-2-tps-1060-636.png',
      'images': [
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen-Image/image2.1/banner_zh.jpg',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen-Image/image2.1/images/example-01.png',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen-Image/image2.1/images/example-03.png',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen-Image/image2.1/images/example-04.png',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen-Image/image2.1/images/example-05.png',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen-Image/image2.1/images/example-06.png',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen-Image/image2.1/images/example-07.png',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen-Image/image2.1/images/example-09.png?v=ee4de1b5241d'
      ],
      'scores': null
    },
    {
      'src': 'qwen-official',
      'vendor': 'Alibaba',
      'title': 'Qwen3.8-LiveTranslate：知其人，传其义',
      'date': '2026-09-18',
      'url': 'https://qwen.ai/blog?id=qwen3.8-livetranslate',
      'models': [
        'Qwen3.8-LiveTranslate'
      ],
      'benchmarks': [],
      'cover': 'https://img.alicdn.com/imgextra/i1/O1CN01WiBmdpYSfUD29R4a_!!6000000000594-2-tps-1060-636.png',
      'images': [
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-LiveTranslate/main_v3_zh.png',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-LiveTranslate/features-loop-hd.gif',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-LiveTranslate/architecture-loop-zh-2x.webp',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-LiveTranslate/multispk_zh.png',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-LiveTranslate/fleurs_zh.png'
      ],
      'scores': null
    },
    {
      'src': 'qwen-official',
      'vendor': 'Alibaba',
      'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力',
      'date': '2026-09-18',
      'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
      'models': [
        'Qwen3.8-Omni-Flash'
      ],
      'benchmarks': [
        'DeepSWE',
        'HLE',
        'OSWorld',
        'NL2Repo-Bench'
      ],
      'cover': 'https://img.alicdn.com/imgextra/i1/O1CN01OvSn2RXYZRD29R4a_!!6000000000892-2-tps-1060-636.png',
      'images': [
        'https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen3.8-Omni-Flash/banner-latest.png',
        'https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen3.8-Omni-Flash/production-overview-v2.png#center',
        'https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen3.8-Omni-Flash/performance-overview-v2.png?v=20260916-2204',
        'https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen3.8-Omni-Flash/mm-plugins-install-20260917.zh.png',
        'https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen3.8-Omni-Flash/fig3.png?v=20260916-2053#center'
      ],
      'scores': {
        'models': [
          'Qwen3.8-Omni-Flash',
          'Qwen3.8-Flash',
          'Qwen3.8-27B',
          'Qwen3.7-Plus',
          'DeepSeek-V4-Flash-0731',
          'Claude-Opus-4.6'
        ],
        'gpqa': {
          'Qwen3.8-Omni-Flash': 91,
          'Qwen3.8-Flash': 91.7,
          'Qwen3.8-27B': 89.2,
          'Qwen3.7-Plus': 90.3,
          'DeepSeek-V4-Flash-0731': 90.8,
          'Claude-Opus-4.6': 91.3
        },
        'hle': {
          'Qwen3.8-Omni-Flash': 36.5,
          'Qwen3.8-Flash': 35.9,
          'Qwen3.8-27B': 30.8,
          'Qwen3.7-Plus': 34.7,
          'DeepSeek-V4-Flash-0731': 33.8,
          'Claude-Opus-4.6': 40
        }
      }
    },
    {
      'src': 'qwen-official',
      'vendor': 'Alibaba',
      'title': 'E-Commerce Bench：长程经营，多维评估',
      'date': '2026-09-03',
      'url': 'https://qwen.ai/blog?id=e-commerce-bench',
      'models': [],
      'benchmarks': [],
      'cover': 'https://img.alicdn.com/imgextra/i1/O1CN01QlThshCJ7uE3E9bs_!!6000000000358-2-tps-1590-954.png',
      'images': [
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/EC-Bench/banner.jpg#center',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/EC-Bench/fig1_overview.png',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/EC-Bench/fig2_demand_model.png',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/EC-Bench/fig3_negotiation_kernel.png',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/EC-Bench/fig4_final_assets.png',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/EC-Bench/fig5_balance_all18.png',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/EC-Bench/fig6_bankruptcy.png',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/EC-Bench/fig7_seven_axes.png'
      ],
      'scores': null
    },
    {
      'src': 'qwen-official',
      'vendor': 'Alibaba',
      'title': 'Qwen-Drive-1.0：迈向自动驾驶视觉-语言基础模型的初步探索',
      'date': '2026-09-03',
      'url': 'https://qwen.ai/blog?id=qwen-drive-1.0',
      'models': [
        'Qwen-Drive-1.0'
      ],
      'benchmarks': [
        'MMMU-Pro'
      ],
      'cover': 'https://img.alicdn.com/imgextra/i2/O1CN01BEtEP74nVrF3E9bs_!!6000000002925-2-tps-1590-954.png',
      'images': [
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/Qwen-Drive/blog_banner.png',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/Qwen-Drive/qwendrive_overview.png',
        'https://qianwen-res.oss-accelerate-overseas.aliyuncs.com/Qwen-Drive/intro.png'
      ],
      'scores': null
    },
    {
      'src': 'tencent-official',
      'vendor': 'Tencent',
      'title': 'Introducing Hy4 preview',
      'date': '2026-08-28',
      'url': 'https://hy.tencent.com/research/hy4-preview',
      'models': [
        'Hy4 preview'
      ],
      'benchmarks': [],
      'cover': 'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/9a5ea02f/2026082716220649_1437ddb3b346a01a5e603f2a607d250c.png',
      'images': [
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/9a5ea02f/2026082716220649_1437ddb3b346a01a5e603f2a607d250c.png',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026082809243397_4ed20a20575db183c706008f94266b28.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026082809241621_2953ca509f52e49c51cbc85540a82a95.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026082809244419_ead3e2e5418d31da5ee183f0eeb78acd.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/9a5ea02f/2026082812461923_efb742fb48c26d7eaf5c5ad865fd3188.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/9a5ea02f/2026082812375712_4bc904523b8bcc37e67fdae6c401eb16.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026082809354790_6d512011649cd81abd12720eb8124af1.mp4',
        'https://hy-model-ap-prod-1258344703.cos.ap-guangzhou.myqcloud.com/llm-blog/default/a951c950/2026082809325931_2e3539f1d78f75568838c2a647a7e9ff.mp4'
      ],
      'scores': null
    },
    {
      'src': 'qwen-official',
      'vendor': 'Alibaba',
      'title': 'Qwen3.8-Flash-Next：全新架构，迈向极致性价比',
      'date': '2026-08-26',
      'url': 'https://qwen.ai/blog?id=qwen3.8-flash-next',
      'models': [
        'Qwen3.8-Flash-Next'
      ],
      'benchmarks': [
        'DeepSWE',
        'HLE',
        'OSWorld',
        'Agents\' Last Exam',
        'JobBench',
        'NL2Repo-Bench'
      ],
      'cover': 'https://img.alicdn.com/imgextra/i1/O1CN01ZxcR5nZsP9E3E9bs_!!6000000003536-2-tps-1590-954.png',
      'images': [
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-Flash-Next/Qwen3.8-flash_banner_zh.jpg#center',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-Flash-Next/architecture.png#center',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-Flash-Next/qsa_arch.png#center',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-Flash-Next/throughput.png#center',
        'https://qianwen-res.oss-accelerate.aliyuncs.com/Qwen3.8-Flash-Next/qwen-work-cn.png#center'
      ],
      'scores': null
    }
  ],
  'scores': {
    'gpqa': [
      {
        'model': 'GPT5.6 Sol',
        'score': 94.1,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'Fable5',
        'score': 92.6,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'Qwen3.8-Max',
        'score': 92.6,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'Qwen3.7-Max',
        'score': 92.4,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'GPT5.2',
        'score': 92.4,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'Opus4.8',
        'score': 92,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'Gemini-3 Pro',
        'score': 91.9,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'Qwen3.8-Flash',
        'score': 91.7,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'Claude-Opus-4.6',
        'score': 91.3,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'Opus-4.6 Max',
        'score': 91.3,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'Qwen3.8-Omni-Flash',
        'score': 91,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'DeepSeek-V4-Flash-0731',
        'score': 90.8,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'K2.6 Thinking',
        'score': 90.5,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'Qwen3.6-Plus',
        'score': 90.4,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'Qwen3.7-Plus',
        'score': 90.3,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'DeepSeek-V4-Pro Max',
        'score': 90.1,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'DS-V4-Pro Max',
        'score': 90.1,
        'date': '2026-05-20',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7',
        'title': 'Qwen3.7：智能体新前沿'
      },
      {
        'model': 'Qwen3.8-27B',
        'score': 89.2,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'Qwen3.5-397B-A17B',
        'score': 88.4,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Qwen3.6-27B',
        'score': 87.8,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Kimi-K2.5',
        'score': 87.6,
        'date': '2026-04-02',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6',
        'title': 'Qwen3.6-Plus：走向现实世界智能体'
      },
      {
        'model': 'K2.5-1T-A32B',
        'score': 87.6,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'Qwen3-Max-Thinking',
        'score': 87.4,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'Claude 4.5 Opus',
        'score': 87,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Claude Opus 4.5',
        'score': 87,
        'date': '2026-04-02',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6',
        'title': 'Qwen3.6-Plus：走向现实世界智能体'
      },
      {
        'model': 'GLM-5.1 Thinking',
        'score': 86.2,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'Qwen3.6-35B-A3B',
        'score': 86,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Qwen3.6-35BA3B',
        'score': 86,
        'date': '2026-04-15',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-35b-a3b',
        'title': 'Qwen3.6-35B-A3B：智能体编程利器，现已开源'
      },
      {
        'model': 'GLM5',
        'score': 86,
        'date': '2026-04-02',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6',
        'title': 'Qwen3.6-Plus：走向现实世界智能体'
      },
      {
        'model': 'Qwen3.5-Plus-NoThinking',
        'score': 85.9,
        'date': '2026-03-30',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5-omni',
        'title': 'Qwen3.5-Omni：新一代大规模原生全模态大模型'
      },
      {
        'model': 'Qwen3.5-27B',
        'score': 85.5,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Gemma4-31B',
        'score': 84.3,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Qwen3.5-35BA3B',
        'score': 84.2,
        'date': '2026-04-15',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-35b-a3b',
        'title': 'Qwen3.6-35B-A3B：智能体编程利器，现已开源'
      },
      {
        'model': 'Qwen3.5-Omni-Plus',
        'score': 83.9,
        'date': '2026-03-30',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5-omni',
        'title': 'Qwen3.5-Omni：新一代大规模原生全模态大模型'
      },
      {
        'model': 'Gemma4-26BA4B',
        'score': 82.3,
        'date': '2026-04-15',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-35b-a3b',
        'title': 'Qwen3.6-35B-A3B：智能体编程利器，现已开源'
      },
      {
        'model': 'Qwen3.5-Omni-Flash',
        'score': 76.4,
        'date': '2026-03-30',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5-omni',
        'title': 'Qwen3.5-Omni：新一代大规模原生全模态大模型'
      },
      {
        'model': 'Qwen3-235B-A22B',
        'score': 47.47,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'K2-1T-A32B',
        'score': 46.78,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'GLM-4.5-355B-A32B',
        'score': 44.63,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'DeepSeeK-V3.2-671B-A37B',
        'score': 44.16,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      }
    ],
    'hle': [
      {
        'model': 'Fable5',
        'score': 53.3,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'Gemini-3 Pro',
        'score': 48,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'GPT5.6 Sol',
        'score': 47.2,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'Opus4.8',
        'score': 45.7,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'Qwen3.8-Max',
        'score': 43.6,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'GPT5.2',
        'score': 43.3,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'Qwen3.7-Max',
        'score': 41.4,
        'date': '2026-08-03',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8',
        'title': 'Qwen3.8-Max：编程与办公，全面跃升'
      },
      {
        'model': 'Claude-Opus-4.6',
        'score': 40,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'Opus-4.6 Max',
        'score': 40,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'DeepSeek-V4-Pro Max',
        'score': 37.7,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'DS-V4-Pro Max',
        'score': 37.7,
        'date': '2026-05-20',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7',
        'title': 'Qwen3.7：智能体新前沿'
      },
      {
        'model': 'Qwen3-Max-Thinking',
        'score': 37.6,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'Qwen3.8-Omni-Flash',
        'score': 36.5,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'K2.6 Thinking',
        'score': 36.4,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'Qwen3.8-Flash',
        'score': 35.9,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'Qwen3.7-Plus',
        'score': 34.7,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'GLM-5.1 Thinking',
        'score': 34.7,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'DeepSeek-V4-Flash-0731',
        'score': 33.8,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'Qwen3.8-27B',
        'score': 30.8,
        'date': '2026-09-18',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.8-omni-flash',
        'title': 'Qwen3.8-Omni-Flash：耳聪目明，办事得力'
      },
      {
        'model': 'Claude 4.5 Opus',
        'score': 30.8,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Claude Opus 4.5',
        'score': 30.8,
        'date': '2026-04-02',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6',
        'title': 'Qwen3.6-Plus：走向现实世界智能体'
      },
      {
        'model': 'Kimi-K2.5',
        'score': 30.1,
        'date': '2026-04-02',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6',
        'title': 'Qwen3.6-Plus：走向现实世界智能体'
      },
      {
        'model': 'K2.5-1T-A32B',
        'score': 30.1,
        'date': '2026-02-16',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.5',
        'title': 'Qwen3.5：迈向原生多模态智能体'
      },
      {
        'model': 'Qwen3.6-Plus',
        'score': 28.8,
        'date': '2026-06-01',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.7-plus',
        'title': 'Qwen3.7-Plus：多模态智能体'
      },
      {
        'model': 'Qwen3.5-397B-A17B',
        'score': 28.7,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'GLM5',
        'score': 27.2,
        'date': '2026-04-02',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6',
        'title': 'Qwen3.6-Plus：走向现实世界智能体'
      },
      {
        'model': 'Qwen3.5-27B',
        'score': 24.3,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Qwen3.6-27B',
        'score': 24,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Qwen3.5-35BA3B',
        'score': 22.4,
        'date': '2026-04-15',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-35b-a3b',
        'title': 'Qwen3.6-35B-A3B：智能体编程利器，现已开源'
      },
      {
        'model': 'Qwen3.6-35B-A3B',
        'score': 21.4,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Qwen3.6-35BA3B',
        'score': 21.4,
        'date': '2026-04-15',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-35b-a3b',
        'title': 'Qwen3.6-35B-A3B：智能体编程利器，现已开源'
      },
      {
        'model': 'Gemma4-31B',
        'score': 19.5,
        'date': '2026-04-22',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-27b',
        'title': 'Qwen3.6-27B：270亿参数稠密模型，旗舰级编程能力'
      },
      {
        'model': 'Gemma4-26BA4B',
        'score': 8.7,
        'date': '2026-04-15',
        'src': 'qwen-official',
        'url': 'https://qwen.ai/blog?id=qwen3.6-35b-a3b',
        'title': 'Qwen3.6-35B-A3B：智能体编程利器，现已开源'
      }
    ]
  }
};
