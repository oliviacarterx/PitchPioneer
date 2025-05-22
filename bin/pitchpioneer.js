#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const args = process.argv.slice(2);

function parseArgs(argv){
  const out = { topic: '', audience: '', dir: 'pitches' };
  for(let i=0;i<argv.length;i++){
    const a = argv[i];
    if(a === 'new') out.cmd = 'new';
    else if(a === '--topic') out.topic = argv[++i] || '';
    else if(a === '--audience') out.audience = argv[++i] || '';
    else if(a === '--dir') out.dir = argv[++i] || 'pitches';
  }
  return out;
}

function sample(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

function genElevator(topic, audience){
  const hooks = [
    `我们在用${topic} 解决一个被忽视但常见的问题。`,
    `${topic} 帮助${audience} 在关键场景省时省心。`,
    `把复杂的 ${topic} 变成人人可用的按钮。`
  ];
  const proof = [
    '已有早期用户在私测中验证价值。',
    '纸面原型已跑通关键路径。',
    '开放候补名单，正在收集场景反馈。'
  ];
  const ask = [
    '寻求早期信任用户与产品建议。',
    '寻找渠道合作与种子用户。',
    '欢迎技术结对与场景共创。'
  ];
  return [sample(hooks), sample(proof), sample(ask)].join('\n');
}

function genQuestions(topic){
  const qs = [
    `为什么是现在做 ${topic}？`,
    '核心壁垒是什么？',
    '获取第一批用户的路径？',
    '如果巨头进入，如何应对？',
    '商业化最早从哪里开始？'
  ];
  return qs.map((q,i)=>`- Q${i+1}. ${q}`).join('\n');
}

function render(topic, audience){
  const title = `# Pitch: ${topic} for ${audience}`;
  const body = [
    title,
    '',
    '## Elevator',
    genElevator(topic, audience),
    '',
    '## Questions',
    genQuestions(topic),
    '',
    '## Competitors',
    '- 现有方案：价格高、学习曲线陡峭',
    '- 我们：聚焦单点刚需，体验优先',
  ].join('\n');
  return body;
}

function main(){
  const opts = parseArgs(args);
  if(opts.cmd !== 'new'){
    console.log('Usage: pitchpioneer new --topic "..." --audience "..." [--dir pitches]');
    process.exit(0);
  }
  const topic = opts.topic || 'Idea';
  const audience = opts.audience || 'General';
  const outDir = opts.dir;
  mkdirSync(outDir, { recursive: true });
  const ts = new Date().toISOString().split('T')[0];
  const fname = `${ts}-${topic.replace(/\s+/g,'_').toLowerCase()}.md`;
  const outPath = join(outDir, fname);
  const content = render(topic, audience);
  writeFileSync(outPath, content);
  console.log('Generated:', outPath);
}

main();

